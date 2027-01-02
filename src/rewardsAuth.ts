// E Play Rewards Hub auth seam (lane 1e, Jan 1, 2027): the client half of
// the lane 1d server auth (Google sign-in, magic link, 15-minute access
// token, rotating 30-day refresh token with family revocation on reuse).
//
// Plain rules, no exceptions:
// - Tokens live behind a TokenStore seam. Production needs secure storage
//   (expo-secure-store, gated: dependency + native rebuild + Aerick go).
//   Until then the Hub wires the unavailable store and sign-in stays gated
//   in plain words. A refresh token NEVER goes in the plain device-file
//   save (storage.ts) or EXPO_PUBLIC_* env; both are readable by anyone
//   holding the phone or the bundle.
// - The memory store exists for tests and session-only dev. It dies with
//   the app and says so; it is not secure storage and never labelled as it.
// - Refresh rotation is single-flight: ten callers at expiry make one
//   refresh request, because presenting a replaced refresh token twice is
//   exactly the theft signal that revokes the whole session family.
// - A 401 on refresh clears the session (expired, revoked, and reuse all
//   read the same plain way; the client is no oracle). Offline, timeout,
//   and 503 keep the stored session; a tunnel drop must not sign you out.
//   A malformed refresh response clears it: the server may have rotated
//   already, and presenting the old token again would trip reuse defence.
// - State handed to the UI never contains a token. Nothing here logs one.
//
// Lane 1g (Jan 1, 2027): stable install id + session generation, the
// client half of lane 1f refresh grace. The install id rides sign-in and
// refresh as `deviceId`; the server stores only its hash and binds the
// session family to it. It is a binding, not a secret and not proof of
// device integrity. It lives behind the same secure-store seam as the
// session (production: expo-secure-store, gated); the Hub ships the
// unavailable store, so no install id is minted or sent in this build
// and no family binds. Grace stays OFF server-side by default; flipping
// it is Aerick's call after this client ships. Session generation: the
// server increments it on every rotation; a refresh response carrying a
// generation at or below the one already held is a stale race loser and
// never overwrites the newer session. A fresh sign-in is a new family,
// so its generation legitimately resets and always adopts. Refresh is
// only ever retried with the old token when no response arrived
// (offline/timeout); any response that did arrive ends that token's
// story client-side (401 clears, malformed clears, 503 keeps unrotated).

import {
  RewardsClientConfig, RewardsFetchFn, RewardsResult, rewardsClientConfigFromEnv,
} from './rewardsClient';

export const ACCESS_REFRESH_SKEW_MS = 60_000; // refresh a minute before expiry
export const REWARDS_AUTH_TIMEOUT_MS = 8_000;
const MAX_TOKEN_CHARS = 4_096;

export interface RewardsSession {
  userId: string;
  accessToken: string;
  refreshToken: string;
  accessExpiresAtMs: number;
  /** Lane 1f/1g rotation counter. Null when an older server omits it;
   *  unknown reads as unknown, never as generation zero. */
  generation: number | null;
}

export interface RewardsTokenStore {
  kind: 'secure' | 'memory' | 'unavailable';
  load: () => Promise<RewardsSession | null>;
  save: (session: RewardsSession) => Promise<void>;
  clear: () => Promise<void>;
}

const isRec = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const tokenOk = (v: unknown): v is string =>
  typeof v === 'string' && v.length >= 8 && v.length <= MAX_TOKEN_CHARS && !/\s/.test(v);

/** Generation parse: absent = null (older server), present must be a
 *  positive integer or the whole session is malformed. */
const generationOf = (v: unknown): number | null | undefined =>
  v === undefined || v === null ? null
    : (typeof v === 'number' && Number.isInteger(v) && v >= 1 && v <= 1_000_000_000 ? v : undefined);

// ---- Install id (lane 1g): stable per install, bound at sign-in ----

/** `inst_` + 128 bits hex. Shape-checked everywhere; anything else in
 *  storage reads as corrupt and is replaced, never sent. */
export const INSTALL_ID_RE = /^inst_[0-9a-f]{32}$/;
export const isRewardsInstallId = (v: unknown): v is string =>
  typeof v === 'string' && INSTALL_ID_RE.test(v);

export type RewardsRandomBytes = (n: number) => Uint8Array;

/** Default randomness: WebCrypto where the runtime offers it. No
 *  Math.random fallback; a guessable install id would bind a family to
 *  a value an attacker can mint, so no crypto means no id, plain. */
export const defaultRandomBytes: RewardsRandomBytes | null =
  typeof globalThis !== 'undefined' &&
  typeof (globalThis as { crypto?: { getRandomValues?: unknown } }).crypto?.getRandomValues === 'function'
    ? (n) => (globalThis as { crypto: { getRandomValues: (a: Uint8Array) => Uint8Array } })
        .crypto.getRandomValues(new Uint8Array(n))
    : null;

export function generateRewardsInstallId(randomBytes: RewardsRandomBytes | null = defaultRandomBytes): string | null {
  if (!randomBytes) return null;
  let bytes: Uint8Array;
  try { bytes = randomBytes(16); } catch { return null; }
  if (!bytes || bytes.length !== 16) return null;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  const id = `inst_${hex}`;
  return isRewardsInstallId(id) ? id : null;
}

export interface RewardsInstallIdStore {
  kind: 'secure' | 'memory' | 'unavailable';
  load: () => Promise<string | null>;
  save: (installId: string) => Promise<void>;
}

/** Session-only install id for tests/dev. Dies with the app, so a family
 *  bound to it earns grace only inside that app session; labelled so. */
export function memoryInstallIdStore(initial: string | null = null): RewardsInstallIdStore {
  let held = initial;
  return { kind: 'memory', load: async () => held, save: async (id) => { held = id; } };
}

/** What the Hub ships until expo-secure-store lands: no id minted, none
 *  sent, families stay unbound and grace (off anyway) cannot apply. */
export function unavailableInstallIdStore(): RewardsInstallIdStore {
  return { kind: 'unavailable', load: async () => null,
    save: async () => { throw new Error('secure install-id storage is not in this build'); } };
}

/**
 * Resolve the stable install id, minting and persisting one on first
 * use. Returns null (send no deviceId, family unbound) when storage is
 * unavailable, randomness is missing, or the save fails: binding a
 * family to an id this device cannot keep would revoke it on the next
 * refresh, so an unsavable id is never sent. A corrupt stored value is
 * replaced the same way. The id itself is never logged.
 */
export async function ensureRewardsInstallId(
  store: RewardsInstallIdStore,
  randomBytes: RewardsRandomBytes | null = defaultRandomBytes,
): Promise<string | null> {
  if (store.kind === 'unavailable') return null;
  try {
    const held = await store.load();
    if (isRewardsInstallId(held)) return held;
  } catch { return null; }
  const minted = generateRewardsInstallId(randomBytes);
  if (!minted) return null;
  try { await store.save(minted); } catch { return null; }
  return minted;
}

/** Plain words for the server grace window, from health. Off is the
 *  default and stays off until Aerick flips it; unknown is an older
 *  server that does not report it, never read as on. */
export function refreshGracePlainCopy(graceMs: number | null): string {
  if (graceMs === null)
    return 'Refresh grace: unknown on this server build. A lost refresh response may sign this device out; sign in again and your server RP is untouched.';
  if (graceMs <= 0)
    return 'Refresh grace is off. If a refresh response is lost in bad signal, the retry can end the session; sign in again and your server RP is untouched. Turning grace on is a deliberate server switch, not a client one.';
  return `Refresh grace is on for ${Math.round(graceMs / 1000)} seconds: one retry from this same install after a lost refresh response keeps you signed in.`;
}

/** Strict shape check for a session coming out of storage. Corrupt or
 *  hand-edited state reads as signed out, never as a half session. */
export function normalizeRewardsSession(raw: unknown): RewardsSession | null {
  if (!isRec(raw) || typeof raw.userId !== 'string' || !raw.userId) return null;
  if (!tokenOk(raw.accessToken) || !tokenOk(raw.refreshToken)) return null;
  if (typeof raw.accessExpiresAtMs !== 'number' || !Number.isFinite(raw.accessExpiresAtMs)) return null;
  const generation = generationOf(raw.generation);
  if (generation === undefined) return null;
  return { userId: raw.userId, accessToken: raw.accessToken,
    refreshToken: raw.refreshToken, accessExpiresAtMs: raw.accessExpiresAtMs, generation };
}

/** Parse a server session response (sign-in, redeem, refresh all share
 *  the shape). Expiry is scheduled from the server's accessExpiresInSec;
 *  the JWT body is never decoded or trusted client-side. */
export function parseRewardsSession(raw: unknown, nowMs: number): RewardsSession | null {
  if (!isRec(raw) || raw.ok !== true || typeof raw.userId !== 'string' || !raw.userId) return null;
  if (!tokenOk(raw.accessToken) || !tokenOk(raw.refreshToken)) return null;
  const ttl = raw.accessExpiresInSec;
  if (typeof ttl !== 'number' || !Number.isFinite(ttl) || ttl <= 0 || ttl > 3_600) return null;
  const generation = generationOf(raw.generation);
  if (generation === undefined) return null;
  return { userId: raw.userId, accessToken: raw.accessToken,
    refreshToken: raw.refreshToken, accessExpiresAtMs: nowMs + ttl * 1_000, generation };
}

/** Session-only store for tests and dev. Not secure, not persistent. */
export function memoryTokenStore(): RewardsTokenStore {
  let held: RewardsSession | null = null;
  return {
    kind: 'memory',
    load: async () => held,
    save: async (s) => { held = s; },
    clear: async () => { held = null; },
  };
}

/** The store the Hub ships until expo-secure-store lands. Sign-in is not
 *  offered on top of it; the manager refuses before any request is made. */
export function unavailableTokenStore(): RewardsTokenStore {
  return {
    kind: 'unavailable',
    load: async () => null,
    save: async () => { throw new Error('secure token storage is not in this build'); },
    clear: async () => { /* nothing stored, nothing to clear */ },
  };
}

export type RewardsAuthMode =
  | 'signed-out' | 'signed-in' | 'auth-gated' | 'offline' | 'storage-unavailable';

/** UI-safe state: who and until when, never the tokens themselves. */
export interface RewardsAuthState {
  mode: RewardsAuthMode;
  userId: string | null;
  accessExpiresAtMs: number | null;
  persistent: boolean; // false = memory store, session dies with the app
  /** Rotation counter of the held session; null = server did not say. */
  generation: number | null;
  /** True when an install id is bound into sign-in/refresh bodies. The
   *  id itself never reaches UI state. */
  deviceBound: boolean;
  /** True after a refresh whose response never arrived: the server may
   *  have rotated. The old token is retried only on the next explicit
   *  token request, never in an automatic loop. */
  refreshOutcomeUnknown: boolean;
  error: string | null;
}

export function rewardsAuthPlainLabel(s: RewardsAuthState): string {
  switch (s.mode) {
    case 'signed-in':
      return s.persistent
        ? 'Signed in. Your server balance is the one that counts; local prototype RP stays separate.'
        : 'Signed in for this app session only. Secure storage is not in this build yet, so closing the app signs you out.';
    case 'signed-out':
      return 'Not signed in. Balance on this screen is the local prototype; sign-in is what makes a balance payout-grade.';
    case 'auth-gated':
      return 'Sign-in is not switched on yet. It opens after the Google and email providers plus secure storage are connected; nothing to tap through until then.';
    case 'offline':
      return 'Could not reach the rewards server to check your session. You stay signed in on this device; nothing credited or debited.';
    case 'storage-unavailable':
      return 'Sign-in needs secure storage, which is not in this build yet. Tokens never sit in plain files, so sign-in stays gated instead of unsafe.';
  }
}

const defaultFetch: RewardsFetchFn = (url, init) => fetch(url, init) as ReturnType<RewardsFetchFn>;

export interface RewardsAuthManager {
  init: () => Promise<RewardsAuthState>;
  getState: () => RewardsAuthState;
  /** Access token for the rewards client seam. Refreshes proactively
   *  inside the skew window; null means signed out or gated. */
  getAccessToken: () => Promise<string | null>;
  /** Force one rotation after a server 401 (revoked early, clock drift).
   *  Returns the fresh access token, or null when the session is done. */
  handleUnauthorized: () => Promise<string | null>;
  signInWithGoogle: (idToken: string) => Promise<RewardsResult<RewardsAuthState>>;
  requestMagicLink: (email: string) => Promise<RewardsResult<{ message: string }>>;
  redeemMagicLink: (token: string) => Promise<RewardsResult<RewardsAuthState>>;
  /** Best-effort server logout; local session always clears, even offline. */
  logout: () => Promise<RewardsAuthState>;
  /** Server account deletion (forfeits uncashed RP server-side). Clears
   *  the local session only when the server confirms. */
  deleteAccount: () => Promise<RewardsResult<RewardsAuthState>>;
}

export function createRewardsAuthManager(opts: {
  config?: RewardsClientConfig;
  store?: RewardsTokenStore;
  /** Lane 1g install-id seam. Defaults unavailable: no deviceId sent,
   *  family unbound, until secure storage lands in a rebuild. */
  installIdStore?: RewardsInstallIdStore;
  randomBytes?: RewardsRandomBytes | null;
  fetchFn?: RewardsFetchFn;
  timeoutMs?: number;
  nowMs?: () => number;
} = {}): RewardsAuthManager {
  const config = opts.config ?? rewardsClientConfigFromEnv();
  const store = opts.store ?? unavailableTokenStore();
  const installIdStore = opts.installIdStore ?? unavailableInstallIdStore();
  const randomBytes = opts.randomBytes === undefined ? defaultRandomBytes : opts.randomBytes;
  const fetchFn = opts.fetchFn ?? defaultFetch;
  const timeoutMs = opts.timeoutMs ?? REWARDS_AUTH_TIMEOUT_MS;
  const nowMs = opts.nowMs ?? (() => Date.now());

  let session: RewardsSession | null = null;
  let loaded = false;
  let mode: RewardsAuthMode = store.kind === 'unavailable' ? 'storage-unavailable' : 'signed-out';
  let lastError: string | null = null;
  let refreshInFlight: Promise<string | null> | null = null;
  let installId: string | null = null;
  let installIdResolved = false;
  let refreshOutcomeUnknown = false;

  const state = (): RewardsAuthState => ({
    mode, userId: session?.userId ?? null,
    accessExpiresAtMs: session?.accessExpiresAtMs ?? null,
    persistent: store.kind === 'secure',
    generation: session?.generation ?? null,
    deviceBound: installId !== null,
    refreshOutcomeUnknown, error: lastError,
  });

  /** Resolve once per manager; the id is stable for the install, so
   *  re-reading storage on every request buys nothing. */
  async function deviceIdField(): Promise<{ deviceId?: string }> {
    if (!installIdResolved) {
      installIdResolved = true;
      installId = await ensureRewardsInstallId(installIdStore, randomBytes);
    }
    return installId ? { deviceId: installId } : {};
  }

  async function ensureLoaded(): Promise<void> {
    if (loaded) return;
    loaded = true;
    try {
      session = normalizeRewardsSession(await store.load());
    } catch {
      session = null;
      mode = 'storage-unavailable';
      lastError = 'Secure storage could not be read; sign-in stays gated on this device.';
      return;
    }
    if (session && mode !== 'storage-unavailable') mode = 'signed-in';
  }

  async function persist(next: RewardsSession): Promise<boolean> {
    session = next;
    try {
      await store.save(next);
      return true;
    } catch {
      // Session works in memory; say plainly it will not survive restart.
      lastError = 'Session could not be saved to secure storage; it lasts until the app closes.';
      return false;
    }
  }

  async function clearSession(nextMode: RewardsAuthMode, error: string | null): Promise<void> {
    session = null;
    refreshOutcomeUnknown = false;
    mode = nextMode;
    lastError = error;
    try { await store.clear(); } catch { /* local state already cleared */ }
  }

  type RawResult = RewardsResult<unknown>;
  async function post(path: string, body: unknown, authToken?: string): Promise<RawResult> {
    if (!config.configured || !config.baseUrl)
      return { ok: false, kind: 'not-configured', status: null, gated: false, error: config.reason };
    const headers: Record<string, string> = { accept: 'application/json', 'content-type': 'application/json' };
    if (authToken) headers.authorization = `Bearer ${authToken}`;
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const res = await fetchFn(`${config.baseUrl}${path}`, {
        method: authToken && path === '/v1/me' ? 'DELETE' : 'POST', headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: controller?.signal,
      });
      let raw: unknown = null;
      try { raw = await res.json(); } catch { raw = null; }
      if (!res.ok) {
        const serverError = isRec(raw) && typeof raw.error === 'string' && raw.error
          ? raw.error : `Rewards server HTTP ${res.status}`;
        const gated = res.status === 503;
        return { ok: false, status: res.status, gated, error: serverError,
          kind: res.status === 401 ? 'unauthorized' : gated ? 'gated' : 'rejected' };
      }
      return { ok: true, data: raw, fetchedAtMs: nowMs() };
    } catch (err) {
      const aborted = controller?.signal.aborted || (err instanceof Error && err.name === 'AbortError');
      return aborted
        ? { ok: false, kind: 'timeout', status: null, gated: false, error: 'Rewards server timed out; session kept on this device.' }
        : { ok: false, kind: 'offline', status: null, gated: false, error: 'Rewards server unreachable; session kept on this device.' };
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  const gatedNoStore = (): RewardsResult<RewardsAuthState> => ({
    ok: false, kind: 'gated', status: null, gated: true,
    error: rewardsAuthPlainLabel({ ...state(), mode: 'storage-unavailable' }),
  });

  async function adoptSession(raw: unknown): Promise<RewardsResult<RewardsAuthState>> {
    const next = parseRewardsSession(raw, nowMs());
    if (!next)
      return { ok: false, kind: 'bad-response', status: 200, gated: false,
        error: 'Server sent a session this build cannot verify; not signed in, nothing credited.' };
    await persist(next);
    refreshOutcomeUnknown = false;
    mode = 'signed-in';
    if (!lastError) lastError = null;
    return { ok: true, data: state(), fetchedAtMs: nowMs() };
  }

  function refreshOnce(): Promise<string | null> {
    if (refreshInFlight) return refreshInFlight;
    refreshInFlight = (async () => {
      await ensureLoaded();
      if (!session) return null;
      const held = session;
      const r = await post('/v1/auth/refresh',
        { refreshToken: held.refreshToken, ...(await deviceIdField()) });
      if (r.ok) {
        refreshOutcomeUnknown = false;
        const next = parseRewardsSession(r.data, nowMs());
        if (!next) {
          // Rotation may already have happened server-side; the old token
          // is unsafe to present again, so the honest move is sign out.
          await clearSession('signed-out',
            'Session refresh came back unreadable, so this device signed out to stay safe. Sign in again to continue.');
          return null;
        }
        // Generation guard (lane 1g): a response at or below the held
        // generation lost the race; the newer session already in hand
        // wins and is never overwritten by the older pair. Same token
        // at same generation is a duplicate delivery, also kept as-is.
        if (next.generation !== null && held.generation !== null &&
            next.generation <= held.generation && session === held) {
          mode = 'signed-in';
          lastError = null;
          return held.accessToken;
        }
        // Older server omits generation: keep the known floor so the
        // guard never silently resets mid-family.
        if (next.generation === null && held.generation !== null)
          next.generation = held.generation;
        await persist(next);
        mode = 'signed-in';
        lastError = null;
        return next.accessToken;
      }
      if (r.kind === 'unauthorized') {
        await clearSession('signed-out',
          'Session ended (expired or revoked). Sign in again; your server RP is untouched.');
        return null;
      }
      if (r.kind === 'gated') {
        // 503 means auth is not configured server-side; nothing rotated,
        // the held token stays exactly as valid as it was.
        refreshOutcomeUnknown = false;
        mode = 'auth-gated'; lastError = r.error;
        return null;
      }
      // Offline / timeout: no response arrived, the server may or may
      // not have rotated. Keep the session; the old token is retried
      // only when a caller next asks for a token, never automatically.
      // With server grace on (Aerick flip, default off) that one retry
      // from this install redeems; with grace off it can end the
      // session, and the 401 path then signs out plain.
      refreshOutcomeUnknown = r.kind === 'offline' || r.kind === 'timeout';
      mode = 'offline'; lastError = r.error;
      return null;
    })().finally(() => { refreshInFlight = null; });
    return refreshInFlight;
  }

  return {
    init: async () => { await ensureLoaded(); return state(); },
    getState: state,

    getAccessToken: async () => {
      await ensureLoaded();
      if (!session) return null;
      if (session.accessExpiresAtMs - nowMs() > ACCESS_REFRESH_SKEW_MS)
        return session.accessToken;
      return refreshOnce();
    },

    handleUnauthorized: async () => {
      await ensureLoaded();
      if (!session) return null;
      return refreshOnce();
    },

    signInWithGoogle: async (idToken) => {
      if (store.kind === 'unavailable') return gatedNoStore();
      if (!idToken) return { ok: false, kind: 'rejected', status: null, gated: false,
        error: 'Google sign-in did not return a token; nothing signed in.' };
      const r = await post('/v1/auth/google', { idToken, ...(await deviceIdField()) });
      if (!r.ok) {
        if (r.kind === 'gated') { mode = 'auth-gated'; lastError = r.error; }
        return r;
      }
      return adoptSession(r.data);
    },

    requestMagicLink: async (email) => {
      if (store.kind === 'unavailable')
        return { ok: false, kind: 'gated', status: null, gated: true,
          error: rewardsAuthPlainLabel({ ...state(), mode: 'storage-unavailable' }) };
      const addr = String(email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr) || addr.length > 254)
        return { ok: false, kind: 'rejected', status: null, gated: false,
          error: 'That email shape does not look right; check it and try again.' };
      const r = await post('/v1/auth/magic-link', { email: addr });
      if (!r.ok) {
        if (r.kind === 'gated') { mode = 'auth-gated'; lastError = r.error; }
        return r;
      }
      // Same plain answer whether the email is known or not, by design.
      const message = isRec(r.data) && typeof r.data.message === 'string' && r.data.message
        ? r.data.message : 'If that email can sign in, a link is on its way.';
      return { ok: true, data: { message }, fetchedAtMs: nowMs() };
    },

    redeemMagicLink: async (token) => {
      if (store.kind === 'unavailable') return gatedNoStore();
      if (!token) return { ok: false, kind: 'rejected', status: null, gated: false,
        error: 'That sign-in link is missing its token; request a fresh link.' };
      const r = await post('/v1/auth/magic-link/redeem', { token, ...(await deviceIdField()) });
      if (!r.ok) {
        if (r.kind === 'gated') { mode = 'auth-gated'; lastError = r.error; }
        return r;
      }
      return adoptSession(r.data);
    },

    logout: async () => {
      await ensureLoaded();
      const refreshToken = session?.refreshToken;
      await clearSession(store.kind === 'unavailable' ? 'storage-unavailable' : 'signed-out', null);
      if (refreshToken) void post('/v1/auth/logout', { refreshToken }).catch(() => undefined);
      return state();
    },

    deleteAccount: async () => {
      await ensureLoaded();
      if (!session)
        return { ok: false, kind: 'unauthorized', status: null, gated: false,
          error: 'Not signed in, so there is no server account to delete from this device.' };
      const token = session.accessExpiresAtMs - nowMs() > ACCESS_REFRESH_SKEW_MS
        ? session.accessToken : await refreshOnce();
      if (!token)
        return { ok: false, kind: 'unauthorized', status: null, gated: false,
          error: 'Session could not be refreshed, so the account was not deleted. Sign in again to delete it.' };
      const r = await post('/v1/me', undefined, token);
      if (!r.ok) return r;
      await clearSession('signed-out',
        'Account deleted on the server. Uncashed RP was forfeited; records stay only where tax and fraud rules require.');
      return { ok: true, data: state(), fetchedAtMs: nowMs() };
    },
  };
}
