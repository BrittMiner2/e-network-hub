// E Play Rewards Hub client (lane 1c, Jan 1, 2027): wires the Rewards tab
// to the server prototype in ~/workspace/e-play-rewards-server
// (GET /health, GET /v1/pool, GET /v1/me/balance, POST /v1/ad-sessions,
// POST /v1/cashouts). Pure logic + injectable fetch, same pattern as
// liveData.ts, so every path is testable without a network.
//
// Honest fallback is the whole design:
// - No EXPO_PUBLIC_EPLAY_API_URL in the build = not configured. The tab
//   stays on the local prototype ledger and says so. No request is made.
// - Server unreachable / timeout / bad payload = offline or stale state
//   with the reason attached. Last real server data is kept and labelled
//   stale; a number is never invented and local RP is never added to
//   server RP (that would double-count and fake a payout-grade balance).
// - Auth token is supplied by a getter (secure storage after real sign-in,
//   gated work). It is never read from EXPO_PUBLIC_* env: anything public
//   in the bundle is public to everyone who downloads the app.
// - Provider callbacks and /v1/admin/* are never called from the client;
//   client quest claims credit nothing server-side by design, so there is
//   deliberately no claimQuest method here.
// - POSTs are never auto-retried: ad-session and cashout are not safe to
//   replay blind. The user taps again and sees the fresh result. A GET
//   that 401s may refresh the session once and retry once (lane 1e);
//   reads replay safe, writes do not.
// - Integrity verdicts surface in plain words (lane 1e): weak on earn
//   proceeds into hold review, weak on cashout holds the cashout, fail
//   stops the action. The token itself comes from a native-module seam
//   that is still gated; no seam answer means no token field is sent and
//   the server's skipped verdict is labelled as exactly that.

export const EPLAY_API_URL_ENV = 'EXPO_PUBLIC_EPLAY_API_URL';
export const REWARDS_CLIENT_TIMEOUT_MS = 8_000;
export const REWARDS_SYNC_STALE_MS = 5 * 60_000;

export interface RewardsClientConfig {
  baseUrl: string | null;
  configured: boolean;
  reason: string;
}

const LOCAL_HOSTS = /^(localhost|127\.0\.0\.1|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)$/;

/** Resolve + validate the API base URL. HTTPS required; plain HTTP only
 *  for localhost/LAN dev against the prototype. Credentials embedded in
 *  the URL are rejected, never silently stripped and used. */
export function resolveRewardsClientConfig(rawUrl: unknown): RewardsClientConfig {
  if (typeof rawUrl !== 'string' || !rawUrl.trim())
    return { baseUrl: null, configured: false, reason: 'No rewards server configured in this build; local prototype ledger only.' };
  let u: URL;
  try { u = new URL(rawUrl.trim()); } catch {
    return { baseUrl: null, configured: false, reason: 'Rewards server URL in this build is not a valid URL; local prototype ledger only.' };
  }
  if (u.username || u.password)
    return { baseUrl: null, configured: false, reason: 'Rewards server URL must not embed credentials; local prototype ledger only.' };
  const local = LOCAL_HOSTS.test(u.hostname);
  if (u.protocol !== 'https:' && !(u.protocol === 'http:' && local))
    return { baseUrl: null, configured: false, reason: 'Rewards server URL must be HTTPS (HTTP only for localhost dev); local prototype ledger only.' };
  const baseUrl = u.toString().replace(/\/+$/, '');
  return { baseUrl, configured: true, reason: local ? 'Rewards server: local dev prototype.' : 'Rewards server configured.' };
}

/** Build-time config. Expo inlines EXPO_PUBLIC_* at bundle time; in tests
 *  and plain Node this safely resolves to not-configured. */
export function rewardsClientConfigFromEnv(): RewardsClientConfig {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
  return resolveRewardsClientConfig(env?.[EPLAY_API_URL_ENV]);
}

// ---- Wire types (mirror e-play-rewards-server responses exactly) ----

export interface RewardsHealth {
  ok: boolean; service: string; payoutEnabled: boolean;
  providersConfigured: { tapjoy: boolean; adjoe: boolean; max: boolean; levelplay: boolean };
  // Lane 1d/1e auth + integrity flags. Null when an older server omits
  // them; absent reads as unknown, never as configured.
  authConfigured: boolean | null; googleConfigured: boolean | null;
  magicLinkConfigured: boolean | null;
  integrityConfigured: boolean | null; integrityRequired: boolean | null;
  /** Lane 1f/1g lost-refresh-response grace window. Null when an older
   *  server omits it; 0 = off (the default, Aerick flip gated). */
  refreshGraceMs: number | null;
}
export interface RewardsPool {
  poolDollars: number; liabilityDollars: number;
  coverage: number | null; // null = no liability yet, server sends null not Infinity
  issuancePaused: boolean; payoutEnabled: boolean;
}
export interface PendingHold { ref: string; rp: number; holdUntilIso: string }
export interface RewardsBalance {
  userId: string; balanceRp: number; balanceDollars: number; pendingHolds: PendingHold[];
}
export type IntegrityDecision = 'pass' | 'weak' | 'fail' | 'skipped';
export interface AdSession {
  nonce: string; placementId: string; rp: number; customData: string;
  integrity: IntegrityDecision | null; // null = older server, verdict unknown
}

const isRec = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const fin = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const bool = (v: unknown): boolean | null => (typeof v === 'boolean' ? v : null);
const str = (v: unknown): string => (typeof v === 'string' ? v : '');

// Strict parsers: a malformed payload parses to null and surfaces as
// bad-response. Fields are never defaulted into existence.
export function parseRewardsHealth(raw: unknown): RewardsHealth | null {
  if (!isRec(raw) || raw.ok !== true || !isRec(raw.providersConfigured)) return null;
  const p = raw.providersConfigured;
  const flags = [bool(p.tapjoy), bool(p.adjoe), bool(p.max), bool(p.levelplay), bool(raw.payoutEnabled)];
  if (flags.some((f) => f === null) || !str(raw.service)) return null;
  const optFlag = (v: unknown): boolean | null | undefined =>
    v === undefined ? null : bool(v) ?? undefined;
  const authFlags = [optFlag(raw.authConfigured), optFlag(raw.googleConfigured),
    optFlag(raw.magicLinkConfigured), optFlag(raw.integrityConfigured), optFlag(raw.integrityRequired)];
  if (authFlags.some((f) => f === undefined)) return null;
  // Grace window: absent = unknown; present must sit inside the server
  // hard cap (120s) or the payload is malformed, never clamped here.
  const grace = raw.refreshGraceMs === undefined ? null : fin(raw.refreshGraceMs);
  if (raw.refreshGraceMs !== undefined &&
      (grace === null || grace < 0 || grace > 120_000)) return null;
  return { ok: true, service: str(raw.service), payoutEnabled: flags[4] as boolean,
    providersConfigured: { tapjoy: flags[0] as boolean, adjoe: flags[1] as boolean, max: flags[2] as boolean, levelplay: flags[3] as boolean },
    authConfigured: authFlags[0] as boolean | null, googleConfigured: authFlags[1] as boolean | null,
    magicLinkConfigured: authFlags[2] as boolean | null,
    integrityConfigured: authFlags[3] as boolean | null, integrityRequired: authFlags[4] as boolean | null,
    refreshGraceMs: grace };
}

export function parseRewardsPool(raw: unknown): RewardsPool | null {
  if (!isRec(raw)) return null;
  const poolDollars = fin(raw.poolDollars); const liabilityDollars = fin(raw.liabilityDollars);
  const coverage = raw.coverage === null ? null : fin(raw.coverage);
  const issuancePaused = bool(raw.issuancePaused); const payoutEnabled = bool(raw.payoutEnabled);
  if (poolDollars === null || poolDollars < 0 || liabilityDollars === null || liabilityDollars < 0) return null;
  if (raw.coverage !== null && coverage === null) return null;
  if (issuancePaused === null || payoutEnabled === null) return null;
  return { poolDollars, liabilityDollars, coverage, issuancePaused, payoutEnabled };
}

export function parseRewardsBalance(raw: unknown): RewardsBalance | null {
  if (!isRec(raw) || !str(raw.userId) || !Array.isArray(raw.pendingHolds)) return null;
  const balanceRp = fin(raw.balanceRp); const balanceDollars = fin(raw.balanceDollars);
  if (balanceRp === null || !Number.isInteger(balanceRp) || balanceDollars === null) return null;
  const pendingHolds: PendingHold[] = [];
  for (const h of raw.pendingHolds) {
    if (!isRec(h) || !str(h.ref) || fin(h.rp) === null || !str(h.holdUntilIso)) return null;
    pendingHolds.push({ ref: str(h.ref), rp: h.rp as number, holdUntilIso: str(h.holdUntilIso) });
  }
  return { userId: str(raw.userId), balanceRp, balanceDollars, pendingHolds };
}

const INTEGRITY_DECISIONS: IntegrityDecision[] = ['pass', 'weak', 'fail', 'skipped'];
export function parseIntegrityDecision(raw: unknown): IntegrityDecision | null {
  return INTEGRITY_DECISIONS.includes(raw as IntegrityDecision) ? raw as IntegrityDecision : null;
}

export function parseAdSession(raw: unknown): AdSession | null {
  if (!isRec(raw) || !str(raw.nonce) || !str(raw.placementId) || !str(raw.customData)) return null;
  const rp = fin(raw.rp);
  if (rp === null || !Number.isInteger(rp) || rp <= 0) return null;
  // A verdict field this build cannot read fails the parse; guessing
  // pass on an unreadable verdict is how weak states get hidden.
  if (raw.integrity !== undefined && parseIntegrityDecision(raw.integrity) === null) return null;
  return { nonce: str(raw.nonce), placementId: str(raw.placementId), rp, customData: str(raw.customData),
    integrity: parseIntegrityDecision(raw.integrity) };
}

/** Plain words for every verdict, per action. Weak is a hold, not a
 *  cliff and not a silent pass; the copy says which, and what happens
 *  to the RP either way. Smooth, direct, no jargon left standing. */
export function integrityPlainCopy(
  decision: IntegrityDecision | null, action: 'earn' | 'cashout',
): { headline: string; body: string } {
  switch (decision) {
    case 'pass':
      return { headline: 'Device check passed.',
        body: action === 'earn'
          ? 'This session counts clean once the provider callback lands.'
          : 'Cashout can proceed on the payout gate alone.' };
    case 'weak':
      return action === 'earn'
        ? { headline: 'Device check came back weak.',
            body: 'You can still earn. Rewards from this session sit in hold for review before they count, so they may land later than usual. Nothing is lost for being weak; it just gets a second look.' }
        : { headline: 'Device check came back weak, so cashout is held for review.',
            body: 'Your RP stays exactly where it is; nothing was debited and nothing was sent. Cashout needs a strong device check. Try again from the official app install on a device that passes clean.' };
    case 'fail':
      return { headline: 'Device check failed, so this stopped here.',
        body: 'Nothing credited and nothing debited. If this keeps happening on the official install, the account needs a review before rewards move.' };
    case 'skipped':
      return { headline: 'Device check is not switched on yet.',
        body: 'This build has no integrity module and the server is not requiring one yet, so this ran on prototype rules. It switches on before real payouts, and weak verdicts will hold rewards for review instead of passing silent.' };
    default:
      return { headline: 'Device check verdict unknown.',
        body: 'The server did not report a verdict this build can read, so treat this as prototype state, not a clean pass.' };
  }
}

// ---- Client ----

export type RewardsClientErrorKind =
  | 'not-configured' | 'unauthorized' | 'gated' | 'rejected' | 'offline' | 'timeout' | 'bad-response';
export type RewardsResult<T> =
  | { ok: true; data: T; fetchedAtMs: number }
  | { ok: false; kind: RewardsClientErrorKind; status: number | null; error: string; gated: boolean;
      integrity?: IntegrityDecision | null; reasons?: string[] };

export type RewardsFetchFn = (url: string, init?: {
  method?: string; headers?: Record<string, string>; body?: string; signal?: AbortSignal;
}) => Promise<{ ok: boolean; status: number; json: () => Promise<unknown> }>;

const defaultFetch: RewardsFetchFn = (url, init) => fetch(url, init) as ReturnType<RewardsFetchFn>;

export interface RewardsClient {
  config: RewardsClientConfig;
  health: () => Promise<RewardsResult<RewardsHealth>>;
  pool: () => Promise<RewardsResult<RewardsPool>>;
  balance: () => Promise<RewardsResult<RewardsBalance>>;
  createAdSession: (placementId: string) => Promise<RewardsResult<AdSession>>;
  requestCashout: (body: { rail: string; ageVerified18: boolean; taxInfoOnFile: boolean; yearToDateDollars: number }) =>
    Promise<RewardsResult<Record<string, unknown>>>;
}

export interface IntegrityTokenAnswer { token: string; clientTimestampMs: number }

export function createRewardsClient(opts: {
  config?: RewardsClientConfig;
  getAuthToken?: () => string | null | Promise<string | null>;
  /** Lane 1e: called once when an authed GET 401s; return a fresh access
   *  token (refresh rotation lives in rewardsAuth) to retry the read
   *  once. POSTs never retry, refreshed or not. */
  onUnauthorized?: () => Promise<string | null>;
  /** Lane 1e native seam, gated: Play Integrity token bound to one
   *  action. Null (the current build) sends no token field at all. */
  getIntegrityToken?: (action: 'earn' | 'cashout', placementOrRail: string) =>
    Promise<IntegrityTokenAnswer | null>;
  fetchFn?: RewardsFetchFn;
  timeoutMs?: number;
  nowMs?: () => number;
} = {}): RewardsClient {
  const config = opts.config ?? rewardsClientConfigFromEnv();
  const fetchFn = opts.fetchFn ?? defaultFetch;
  const timeoutMs = opts.timeoutMs ?? REWARDS_CLIENT_TIMEOUT_MS;
  const nowMs = opts.nowMs ?? (() => Date.now());

  async function call<T>(path: string, init: { method: string; auth: boolean; body?: unknown },
    parse: (raw: unknown) => T | null, tokenOverride?: string): Promise<RewardsResult<T>> {
    if (!config.configured || !config.baseUrl)
      return { ok: false, kind: 'not-configured', status: null, error: config.reason, gated: false };
    const headers: Record<string, string> = { accept: 'application/json' };
    if (init.body !== undefined) headers['content-type'] = 'application/json';
    if (init.auth) {
      const token = tokenOverride ?? (opts.getAuthToken ? await opts.getAuthToken() : null);
      if (!token)
        return { ok: false, kind: 'unauthorized', status: null, gated: false,
          error: 'Not signed in to E Play Rewards. Balance here is the local prototype until sign-in lands.' };
      headers.authorization = `Bearer ${token}`;
    }
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const res = await fetchFn(`${config.baseUrl}${path}`, {
        method: init.method, headers,
        body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
        signal: controller?.signal,
      });
      let raw: unknown = null;
      try { raw = await res.json(); } catch { raw = null; }
      if (!res.ok) {
        // Read-only retry: one refresh rotation, one replay, GETs only.
        if (res.status === 401 && init.auth && init.method === 'GET' && !tokenOverride && opts.onUnauthorized) {
          const fresh = await opts.onUnauthorized().catch(() => null);
          if (fresh) return call(path, init, parse, fresh);
        }
        const serverError = isRec(raw) && str(raw.error) ? str(raw.error) : `Rewards server HTTP ${res.status}`;
        const gated = isRec(raw) && raw.gated === true;
        const kind: RewardsClientErrorKind =
          res.status === 401 ? 'unauthorized' : gated || res.status === 403 ? 'gated' : 'rejected';
        const integrity = isRec(raw) ? parseIntegrityDecision(raw.integrity) : null;
        const reasons = isRec(raw) && Array.isArray(raw.reasons)
          ? raw.reasons.filter((r): r is string => typeof r === 'string').slice(0, 6)
              .map((r) => r.slice(0, 120))
          : undefined;
        return { ok: false, kind, status: res.status, error: serverError, gated,
          ...(integrity ? { integrity } : {}), ...(reasons?.length ? { reasons } : {}) };
      }
      const data = parse(raw);
      if (data === null)
        return { ok: false, kind: 'bad-response', status: res.status, gated: false,
          error: 'Rewards server sent a response this build cannot verify; showing last known state, nothing credited.' };
      return { ok: true, data, fetchedAtMs: nowMs() };
    } catch (err) {
      const aborted = controller?.signal.aborted || (err instanceof Error && err.name === 'AbortError');
      return aborted
        ? { ok: false, kind: 'timeout', status: null, gated: false, error: 'Rewards server timed out; showing last known state, nothing credited.' }
        : { ok: false, kind: 'offline', status: null, gated: false, error: 'Rewards server unreachable (offline or down); showing last known state, nothing credited.' };
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function withIntegrity(
    action: 'earn' | 'cashout', placementOrRail: string, body: Record<string, unknown>,
  ): Promise<Record<string, unknown>> {
    if (!opts.getIntegrityToken) return body;
    const answer = await opts.getIntegrityToken(action, placementOrRail).catch(() => null);
    if (!answer || !answer.token || !Number.isFinite(answer.clientTimestampMs)) return body;
    return { ...body, integrityToken: answer.token, clientTimestampMs: answer.clientTimestampMs };
  }

  return {
    config,
    health: () => call('/health', { method: 'GET', auth: false }, parseRewardsHealth),
    pool: () => call('/v1/pool', { method: 'GET', auth: false }, parseRewardsPool),
    balance: () => call('/v1/me/balance', { method: 'GET', auth: true }, parseRewardsBalance),
    createAdSession: async (placementId) =>
      call('/v1/ad-sessions', { method: 'POST', auth: true,
        body: await withIntegrity('earn', placementId, { placementId }) }, parseAdSession),
    requestCashout: async (body) =>
      call('/v1/cashouts', { method: 'POST', auth: true,
        body: await withIntegrity('cashout', body.rail, { ...body }) },
        (raw) => (isRec(raw) ? raw : null)),
  };
}

// ---- Sync state: server truth, stale truth, or local-only, labelled ----

export type RewardsSyncMode = 'local-only' | 'server-live' | 'server-stale' | 'server-offline' | 'signed-out';
export interface RewardsSyncState {
  mode: RewardsSyncMode;
  health: RewardsHealth | null;
  pool: RewardsPool | null;
  balance: RewardsBalance | null;
  lastSyncMs: number | null;
  error: string | null;
}

export function initialRewardsSync(config: RewardsClientConfig): RewardsSyncState {
  return { mode: config.configured ? 'server-offline' : 'local-only',
    health: null, pool: null, balance: null, lastSyncMs: null,
    error: config.configured ? 'Rewards server not checked yet.' : config.reason };
}

export interface RewardsSnapshot {
  health: RewardsResult<RewardsHealth>;
  pool: RewardsResult<RewardsPool>;
  balance: RewardsResult<RewardsBalance> | null; // null = not attempted (no token flow yet)
}

/** One refresh: public health + pool always, balance only when a token
 *  getter exists. Partial success stays partial and labelled. */
export async function fetchRewardsSnapshot(client: RewardsClient, includeBalance: boolean): Promise<RewardsSnapshot> {
  const [health, pool, balance] = await Promise.all([
    client.health(), client.pool(),
    includeBalance ? client.balance() : Promise.resolve(null),
  ]);
  return { health, pool, balance };
}

/** Fold a snapshot into sync state. A failed refresh demotes live to stale
 *  and keeps the last real server numbers; with no server numbers at all
 *  it is offline/local-only. Server data is never merged with local RP. */
export function applyRewardsSnapshot(prev: RewardsSyncState, snap: RewardsSnapshot, nowMs: number): RewardsSyncState {
  const health = snap.health.ok ? snap.health.data : prev.health;
  const pool = snap.pool.ok ? snap.pool.data : prev.pool;
  const balance = snap.balance?.ok ? snap.balance.data : prev.balance;
  const anyLive = snap.health.ok || snap.pool.ok || (snap.balance?.ok ?? false);
  const firstError = [snap.health, snap.pool, snap.balance]
    .find((r): r is Extract<RewardsResult<unknown>, { ok: false }> => !!r && !r.ok);
  if (anyLive) {
    const signedOut = snap.balance !== null && !snap.balance.ok && snap.balance.kind === 'unauthorized';
    return { mode: signedOut ? 'signed-out' : 'server-live', health, pool, balance,
      lastSyncMs: nowMs, error: firstError ? firstError.error : null };
  }
  if (firstError?.kind === 'not-configured')
    return { mode: 'local-only', health: null, pool: null, balance: null, lastSyncMs: prev.lastSyncMs, error: firstError.error };
  const hadServerData = prev.health !== null || prev.pool !== null || prev.balance !== null;
  return { mode: hadServerData ? 'server-stale' : 'server-offline', health, pool, balance,
    lastSyncMs: prev.lastSyncMs, error: firstError ? firstError.error : 'Rewards server check failed.' };
}

export function rewardsSyncLabel(s: RewardsSyncState, nowMs: number): string {
  const age = s.lastSyncMs === null ? '' :
    ` Last server sync ${Math.max(0, Math.round((nowMs - s.lastSyncMs) / 1000))}s ago.`;
  switch (s.mode) {
    case 'local-only': return `Local prototype ledger only; no rewards server in this build, balances are not payout-grade.${s.error ? ` ${s.error}` : ''}`;
    case 'server-live': return `Server ledger connected.${age} Payouts ${s.health?.payoutEnabled ? 'enabled' : 'still gated'}.`;
    case 'signed-out': return `Server pool is live; you are not signed in, so balance stays local prototype.${age}`;
    case 'server-stale': return `Server unreachable; showing last real server data, labelled stale.${age}${s.error ? ` ${s.error}` : ''}`;
    case 'server-offline': return `Rewards server offline; local prototype ledger only, nothing credited.${s.error ? ` ${s.error}` : ''}`;
  }
}

/** Which balance the UI may headline. Server balance wins when present;
 *  otherwise the local prototype, labelled as such. Never the sum. */
export function displayBalance(localRp: number, s: RewardsSyncState):
  { rp: number; source: 'server' | 'local-prototype'; label: string } {
  if (s.balance)
    return { rp: s.balance.balanceRp, source: 'server',
      label: s.mode === 'server-stale' ? 'server balance, stale' : 'server balance' };
  return { rp: localRp, source: 'local-prototype', label: 'local prototype, not payout-grade' };
}
