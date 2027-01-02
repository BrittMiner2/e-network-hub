// Save export/import for The E Network hub (1.1.2).
// Pure functions only, no native modules, so the logic is unit-testable in
// scripts/check-progression.cjs. Format per the Dec 29 Play-readiness spec:
// one JSON envelope { app, saveVersion, exportedAt, checksum, payload } where
// checksum is the SHA-256 hex of the payload JSON string. The checksum catches
// corruption or truncation; it does not prevent editing, and that is fine for
// a local single-player save with no account, no cloud and no leaderboard
// integrity claim. Nothing here touches the network; the player chooses where
// the exported code goes (share sheet or copy/paste).
import type { QuarantineSummary, SaveData } from './storage';

export const SAVE_APP_ID = 'com.thenetwork.hub';
export const SAVE_VERSION = 1;

export type SaveEnvelope = {
  app: string;
  saveVersion: number;
  exportedAt: string;
  checksum: string;
  payload: SaveData;
};

export type ImportResult =
  | { ok: true; payload: SaveData; exportedAt: string; legacy: boolean }
  | { ok: false; error: string };

// --- SHA-256 (pure TypeScript; Hermes has no guaranteed crypto.subtle) ---
const K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

function utf8Bytes(s: string): number[] {
  const out: number[] = [];
  for (let i = 0; i < s.length; i++) {
    let c = s.charCodeAt(i);
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
    else if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
      const c2 = s.charCodeAt(++i);
      c = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
      out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 0x3f), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    } else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
  }
  return out;
}

export function sha256Hex(input: string): string {
  const bytes = utf8Bytes(input);
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  // 64-bit big-endian bit length; saves are far below 2^32 bits.
  bytes.push(0, 0, 0, 0, (bitLen >>> 24) & 0xff, (bitLen >>> 16) & 0xff, (bitLen >>> 8) & 0xff, bitLen & 0xff);
  let h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));
  const w = new Array<number>(64);
  for (let block = 0; block < bytes.length; block += 64) {
    for (let t = 0; t < 16; t++) {
      const i = block + t * 4;
      w[t] = (bytes[i] << 24) | (bytes[i + 1] << 16) | (bytes[i + 2] << 8) | bytes[i + 3];
    }
    for (let t = 16; t < 64; t++) {
      const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
      const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let t = 0; t < 64; t++) {
      const s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + s1 + ch + K[t] + w[t]) | 0;
      const s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (s0 + maj) | 0;
      hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    h = h.map((v, i) => (v + [a, b, c, d, e, f, g, hh][i]) | 0);
  }
  return h.map((v) => (v >>> 0).toString(16).padStart(8, '0')).join('');
}

// --- Export / import ---
export function encodeSaveExport(payload: SaveData, exportedAt: string = new Date().toISOString()): string {
  const envelope: SaveEnvelope = {
    app: SAVE_APP_ID,
    saveVersion: SAVE_VERSION,
    exportedAt,
    checksum: sha256Hex(JSON.stringify(payload)),
    payload,
  };
  return JSON.stringify(envelope);
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

// Sanity-check the payload shape the app relies on. Unknown keys are allowed
// and preserved (forward compatibility); known keys must have sane types.
function payloadError(payload: SaveData): string | null {
  if (payload.points !== undefined && (typeof payload.points !== 'number' || !Number.isFinite(payload.points) || payload.points < 0)) {
    return 'Save rejected; E Points value is not a valid number.';
  }
  if (payload.owned !== undefined && !isPlainObject(payload.owned)) {
    return 'Save rejected; card collection is malformed.';
  }
  if (payload.deck !== undefined && (!Array.isArray(payload.deck) || payload.deck.some((d) => typeof d !== 'string'))) {
    return 'Save rejected; deck list is malformed.';
  }
  if (payload.xp !== undefined && !isPlainObject(payload.xp)) {
    return 'Save rejected; skill progress is malformed.';
  }
  return null;
}

const LEGACY_SAVE_KEYS = ['points', 'owned', 'deck', 'xp', 'inv', 'bank', 'login', 'dungeon'];

export function decodeSaveImport(text: string): ImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text.trim());
  } catch {
    return { ok: false, error: 'That is not a valid save code; paste the full exported text and try again.' };
  }
  if (!isPlainObject(parsed)) {
    return { ok: false, error: 'Save rejected; the code does not contain a save.' };
  }
  // Legacy rescue: a raw e-network-save.json payload with no envelope.
  if (parsed.app === undefined && parsed.payload === undefined) {
    if (!LEGACY_SAVE_KEYS.some((k) => k in parsed)) {
      return { ok: false, error: 'Save rejected; this does not look like an E Network save.' };
    }
    const err = payloadError(parsed as SaveData);
    if (err) return { ok: false, error: err };
    return { ok: true, payload: parsed as SaveData, exportedAt: '', legacy: true };
  }
  if (parsed.app !== SAVE_APP_ID) {
    return { ok: false, error: 'Save rejected; it belongs to a different app.' };
  }
  if (typeof parsed.saveVersion !== 'number' || parsed.saveVersion > SAVE_VERSION) {
    return { ok: false, error: 'Save rejected; it was made by a newer version of the app. Update the app first, then import.' };
  }
  if (!isPlainObject(parsed.payload)) {
    return { ok: false, error: 'Save rejected; the save data inside is missing or malformed.' };
  }
  if (typeof parsed.checksum !== 'string' || parsed.checksum !== sha256Hex(JSON.stringify(parsed.payload))) {
    return { ok: false, error: 'Save rejected; checksum mismatch, so the code was corrupted or cut short. Export again and paste the full code.' };
  }
  const err = payloadError(parsed.payload as SaveData);
  if (err) return { ok: false, error: err };
  return {
    ok: true,
    payload: parsed.payload as SaveData,
    exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : '',
    legacy: false,
  };
}

export function summarizeSave(payload: SaveData): { points: number; collection: number; deckSize: number } {
  const owned = isPlainObject(payload.owned) ? payload.owned : {};
  return {
    points: typeof payload.points === 'number' ? payload.points : 0,
    collection: Object.values(owned).filter((n) => typeof n === 'number' && n > 0).length,
    deckSize: Array.isArray(payload.deck) ? payload.deck.length : 0,
  };
}

// --- Lane 3an exact contents read: wallet watch, perk buckets, ENET ---
// An export code carries every local profile snapshot, and each snapshot
// carries its linked public wallet watch address, device/carrier perk
// buckets and ENET intent ledger beside the game progress. The readiness
// copy names those contents with exact counts before the tap, and never
// echoes a secret: a watch address speaks only in short form and only
// when it is a well-formed public 0x address (a malformed value is
// counted, never quoted), perk buckets are the coarse opt-in labels, and
// ENET intents speak as counts and reserved totals, never ledger notes.
export interface SaveContentsSummary {
  profileCount: number;
  watchAddressShorts: string[];
  malformedWatchAddresses: number;
  perkOptedInProfiles: number;
  perkBuckets: string[];
  claimedPerks: number;
  enetReservedIntents: number;
  enetReservedPoints: number;
  enetQuoted: number;
  enetCancelledIntents: number;
  enetLedgerEntries: number;
}

const WATCH_ADDRESS_SHAPE = /^0x[0-9a-fA-F]{40}$/;
const BUCKET_SHAPE = /^[a-z0-9-]{1,24}$/;

function profileSaves(payload: SaveData): Record<string, unknown>[] {
  const registry = payload.profileRegistry;
  if (isPlainObject(registry) && Array.isArray(registry.profiles) && registry.profiles.length) {
    const { profileRegistry: _ignored, ...flat } = payload;
    return registry.profiles.map((entry) => {
      if (!isPlainObject(entry)) return {};
      const snapshot = isPlainObject(entry.save) ? entry.save : {};
      // The flat fields are the active profile live; they win over its
      // snapshot so the read never understates the standing profile.
      return entry.id === registry.activeId ? { ...snapshot, ...flat } : snapshot;
    });
  }
  return [payload];
}

export function summarizeSaveContents(payload: SaveData): SaveContentsSummary {
  const saves = profileSaves(payload);
  const out: SaveContentsSummary = {
    profileCount: saves.length,
    watchAddressShorts: [],
    malformedWatchAddresses: 0,
    perkOptedInProfiles: 0,
    perkBuckets: [],
    claimedPerks: 0,
    enetReservedIntents: 0,
    enetReservedPoints: 0,
    enetQuoted: 0,
    enetCancelledIntents: 0,
    enetLedgerEntries: 0,
  };
  for (const save of saves) {
    const erainbow = isPlainObject(save.erainbow) ? save.erainbow : {};
    const watch = typeof erainbow.watchAddress === 'string' ? erainbow.watchAddress.trim() : '';
    if (watch) {
      if (WATCH_ADDRESS_SHAPE.test(watch)) out.watchAddressShorts.push(`${watch.slice(0, 6)}...${watch.slice(-4)}`);
      else out.malformedWatchAddresses += 1;
    }
    const perks = isPlainObject(save.perkProfile) ? save.perkProfile : {};
    if (perks.optedIn === true) {
      out.perkOptedInProfiles += 1;
      const bucket = (v: unknown) => (typeof v === 'string' && BUCKET_SHAPE.test(v) ? v : 'unrecognized');
      const label = `${bucket(perks.oemBucket)}/${bucket(perks.tierBucket)}/${bucket(perks.carrierBucket)}/${bucket(perks.planBucket)}`;
      if (!out.perkBuckets.includes(label)) out.perkBuckets.push(label);
      out.claimedPerks += Array.isArray(perks.claimedPerkIds) ? perks.claimedPerkIds.length : 0;
    }
    const enet = isPlainObject(save.enet) ? save.enet : {};
    if (Array.isArray(enet.intents)) {
      for (const intent of enet.intents) {
        if (!isPlainObject(intent)) continue;
        if (intent.status === 'reserved_awaiting_deployment') {
          out.enetReservedIntents += 1;
          if (typeof intent.pointsReserved === 'number' && Number.isFinite(intent.pointsReserved)) out.enetReservedPoints += intent.pointsReserved;
          if (typeof intent.enetQuoted === 'number' && Number.isFinite(intent.enetQuoted)) out.enetQuoted += intent.enetQuoted;
        } else if (intent.status === 'cancelled') {
          out.enetCancelledIntents += 1;
        }
      }
    }
    out.enetLedgerEntries += Array.isArray(enet.ledger) ? enet.ledger.length : 0;
  }
  return out;
}

export function saveContentsLine(c: SaveContentsSummary): string {
  const watch = c.watchAddressShorts.length
    ? `${c.watchAddressShorts.length} linked public read-only wallet watch address${c.watchAddressShorts.length === 1 ? '' : 'es'} (${c.watchAddressShorts.join(', ')})`
    : 'no linked wallet watch address';
  const malformed = c.malformedWatchAddresses
    ? ` plus ${c.malformedWatchAddresses} malformed watch value${c.malformedWatchAddresses === 1 ? '' : 's'} carried untouched and never echoed`
    : '';
  const perks = c.perkOptedInProfiles
    ? `${c.perkOptedInProfiles} opted-in perk profile${c.perkOptedInProfiles === 1 ? '' : 's'} with coarse buckets ${c.perkBuckets.join('; ')} and ${c.claimedPerks} house perk${c.claimedPerks === 1 ? '' : 's'} claimed`
    : 'no opted-in perk profile, so no device or carrier buckets';
  const enet = c.enetReservedIntents || c.enetCancelledIntents || c.enetLedgerEntries
    ? `${c.enetReservedIntents} reserved ENET intent${c.enetReservedIntents === 1 ? '' : 's'} (${c.enetReservedPoints.toLocaleString()} E Points reserved, ${c.enetQuoted} ENET quoted), ${c.enetCancelledIntents} cancelled and ${c.enetLedgerEntries} ledger entr${c.enetLedgerEntries === 1 ? 'y' : 'ies'}`
    : 'no ENET intents or ledger entries';
  return `wallet watch ${watch}${malformed}, with no seed or private key stored or carried; perk buckets ${perks}; ENET intents ${enet}`;
}


// --- Lane 3ap pre-import recovery metadata envelope ---
// The recovery copy now stands in an exact metadata envelope beside
// its payload: preserved timestamp, profile names, exact counts and
// a SHA-256 checksum over the payload JSON, verified exact on every
// read. The metadata is recomputed from the payload on decode and a
// stored name/count that disagrees rejects the copy, so the save
// card never speaks a standing the payload does not hold. Legacy
// recovery copies written as the raw save (Lane 3an format, no
// envelope) still read: metadata is derived, the preserved
// timestamp reads unstated, and the next import or restore rewrites
// the standing copy in the envelope. The raw save text is never
// shown on the card; only this metadata line speaks.
export const RECOVERY_ENVELOPE_KIND = 'e-network-pre-import-recovery';
export const RECOVERY_ENVELOPE_VERSION = 1;

export interface RecoveryCounts {
  profileCount: number;
  points: number;
  collection: number;
  deckSize: number;
  watchAddresses: number;
  malformedWatchAddresses: number;
  perkOptedInProfiles: number;
  claimedPerks: number;
  enetReservedIntents: number;
  enetCancelledIntents: number;
  enetLedgerEntries: number;
}

export interface RecoveryMetadata {
  preservedAt: string;
  legacy: boolean;
  profileNames: string[];
  counts: RecoveryCounts;
  checksum: string;
}

export type RecoveryDecode =
  | { ok: true; payload: SaveData; metadata: RecoveryMetadata }
  | { ok: false; error: string };

function recoveryProfileNames(payload: SaveData): string[] {
  const registry = payload.profileRegistry;
  if (!isPlainObject(registry) || !Array.isArray(registry.profiles)) return [];
  const names: string[] = [];
  for (const entry of registry.profiles.slice(0, 5)) {
    if (isPlainObject(entry) && typeof entry.name === 'string') {
      const clean = entry.name.trim().replace(/\s+/g, ' ').slice(0, 24);
      if (clean) names.push(clean);
    }
  }
  return names;
}

function recoveryCounts(payload: SaveData): RecoveryCounts {
  const sum = summarizeSave(payload);
  const contents = summarizeSaveContents(payload);
  return {
    profileCount: contents.profileCount,
    points: sum.points,
    collection: sum.collection,
    deckSize: sum.deckSize,
    watchAddresses: contents.watchAddressShorts.length,
    malformedWatchAddresses: contents.malformedWatchAddresses,
    perkOptedInProfiles: contents.perkOptedInProfiles,
    claimedPerks: contents.claimedPerks,
    enetReservedIntents: contents.enetReservedIntents,
    enetCancelledIntents: contents.enetCancelledIntents,
    enetLedgerEntries: contents.enetLedgerEntries,
  };
}

export function recoveryMetadata(payload: SaveData, preservedAt: string, legacy: boolean): RecoveryMetadata {
  return {
    preservedAt,
    legacy,
    profileNames: recoveryProfileNames(payload),
    counts: recoveryCounts(payload),
    checksum: sha256Hex(JSON.stringify(payload)),
  };
}

export function encodeRecoveryEnvelope(payload: SaveData, preservedAt: string = new Date().toISOString()): string {
  const meta = recoveryMetadata(payload, preservedAt, false);
  return JSON.stringify({
    kind: RECOVERY_ENVELOPE_KIND,
    version: RECOVERY_ENVELOPE_VERSION,
    preservedAt: meta.preservedAt,
    profileNames: meta.profileNames,
    counts: meta.counts,
    checksum: meta.checksum,
    payload,
  });
}

export function decodeRecoveryEnvelope(text: string): RecoveryDecode {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text.trim());
  } catch {
    return { ok: false, error: 'Recovery copy is not readable JSON; nothing was restored.' };
  }
  if (!isPlainObject(parsed)) {
    return { ok: false, error: 'Recovery copy does not contain a save; nothing was restored.' };
  }
  if (parsed.kind !== RECOVERY_ENVELOPE_KIND) {
    // Legacy Lane 3an recovery: the raw save with no envelope. It
    // must still look like an E Network save to read at all.
    if (!LEGACY_SAVE_KEYS.some((k) => k in parsed) && parsed.profileRegistry === undefined) {
      return { ok: false, error: 'Recovery copy does not look like an E Network save; nothing was restored.' };
    }
    const err = payloadError(parsed as SaveData);
    if (err) return { ok: false, error: err };
    return { ok: true, payload: parsed as SaveData, metadata: recoveryMetadata(parsed as SaveData, '', true) };
  }
  if (typeof parsed.version !== 'number' || parsed.version > RECOVERY_ENVELOPE_VERSION) {
    return { ok: false, error: 'Recovery copy was made by a newer version of the app; update the app first, then restore.' };
  }
  if (!isPlainObject(parsed.payload)) {
    return { ok: false, error: 'Recovery copy payload is missing or malformed; nothing was restored.' };
  }
  const payload = parsed.payload as SaveData;
  const derived = recoveryMetadata(payload, typeof parsed.preservedAt === 'string' ? parsed.preservedAt : '', false);
  if (typeof parsed.checksum !== 'string' || parsed.checksum !== derived.checksum) {
    return { ok: false, error: 'Recovery copy checksum mismatch, so it was corrupted or cut short; nothing was restored.' };
  }
  if (JSON.stringify(parsed.profileNames) !== JSON.stringify(derived.profileNames)
    || JSON.stringify(parsed.counts) !== JSON.stringify(derived.counts)) {
    return { ok: false, error: 'Recovery copy metadata does not match its payload; nothing was restored.' };
  }
  const err = payloadError(payload);
  if (err) return { ok: false, error: err };
  return { ok: true, payload, metadata: derived };
}

// --- Lane 3aq recovery preserved-age exact read ---
// Age is whole seconds from the preserved timestamp to the read
// moment, floored, never negative: a future preserved timestamp
// (clock skew) reads age 0 exact. Legacy copies and an empty or
// unparseable timestamp have no preserved moment to measure from,
// so age is null and the card says unstated, never a guessed age.
// Read-only: computing age writes, deletes and restores nothing.
export function recoveryAgeSeconds(m: RecoveryMetadata, nowMs: number = Date.now()): number | null {
  if (m.legacy || !m.preservedAt) return null;
  const preservedMs = Date.parse(m.preservedAt);
  if (!Number.isFinite(preservedMs) || !Number.isFinite(nowMs)) return null;
  return Math.max(0, Math.floor((nowMs - preservedMs) / 1000));
}

export function recoveryMetadataLine(m: RecoveryMetadata, nowMs: number = Date.now()): string {
  const when = m.legacy
    ? 'a legacy recovery copy with no preserved timestamp, read exactly as written before the metadata envelope'
    : `preserved ${m.preservedAt || 'at an unstated time'}`;
  const ageSeconds = recoveryAgeSeconds(m, nowMs);
  const age = ageSeconds === null
    ? 'preserved age unstated, because no preserved timestamp stands to measure from'
    : ageSeconds === 0 && Date.parse(m.preservedAt) > nowMs
      ? 'preserved age 0 seconds exact at read, because the preserved timestamp stands in the future (clock skew, never negative)'
      : `preserved age ${ageSeconds.toLocaleString()} seconds exact at read`;
  const names = m.profileNames.length
    ? `profile${m.profileNames.length === 1 ? '' : 's'} ${m.profileNames.join(', ')}`
    : 'no profile registry names';
  const c = m.counts;
  return `${when}; ${names}; ${c.profileCount} local profile${c.profileCount === 1 ? '' : 's'}, ${c.points.toLocaleString()} E Points on the active profile, ${c.collection} cards in collection, deck of ${c.deckSize}, ${c.watchAddresses} linked wallet watch address${c.watchAddresses === 1 ? '' : 'es'}${c.malformedWatchAddresses ? ` plus ${c.malformedWatchAddresses} malformed watch value${c.malformedWatchAddresses === 1 ? '' : 's'} never echoed` : ''}, ${c.perkOptedInProfiles} opted-in perk profile${c.perkOptedInProfiles === 1 ? '' : 's'} with ${c.claimedPerks} claimed, ${c.enetReservedIntents} reserved and ${c.enetCancelledIntents} cancelled ENET intents, ${c.enetLedgerEntries} ENET ledger entr${c.enetLedgerEntries === 1 ? 'y' : 'ies'}; ${age}; checksum sha256 ${m.checksum.slice(0, 12)} verified exact against the preserved save; the raw save text is never shown on this card`;
}

// --- Lane 4x readiness reads: Tools save export and import ---
// Pure mirrors of the screen handlers, rendered through the one
// readinessAccessibilityLabel spoken shape. Export is the external
// step: it opens the system share sheet, and the label says so before
// the tap, with who can use the code. Check never decodes in render
// (the checksum pass belongs to the tap), so it speaks only what is
// pasted and that nothing changes until confirm; confirm and cancel
// name the exact preview standing and what each tap replaces or keeps.
export interface SaveReadiness { state: 'ready' | 'claimed' | 'incomplete'; subject: string; detail: string; }

export function exportSaveReadiness(profileCount: number, points: number, hasExportCode: boolean, contents?: SaveContentsSummary): SaveReadiness {
  const profiles = Math.max(1, Math.floor(profileCount));
  // Lane 3an: the code carries more than game progress, and the label
  // names it exact before the share sheet opens; settings, shop and
  // rewards live in separate on-device files and stay out of the code.
  const carried = contents
    ? saveContentsLine(contents)
    : 'any linked public wallet watch address, device and carrier perk buckets and ENET intent ledger in those profiles, with no seed or private key stored or carried';
  return { state: 'ready', subject: 'save code for this device', detail: `opens the system share sheet outside the app and you choose where it goes; nothing is sent until you pick a destination; the code carries ${profiles} local profile${profiles === 1 ? '' : 's'} with ${points.toLocaleString()} E Points on the active profile, and anyone holding the code can import this progress, so keep it private; it also carries ${carried}; settings, shop cart and orders, and rewards state live in separate on-device files and are not in the code; the code is also shown on screen to copy${hasExportCode ? '; a code is already shown, and this tap makes a fresh one and opens the share sheet again' : ''}` };
}

export function checkImportReadiness(importCode: string, hasPendingImport: boolean): SaveReadiness {
  const pasted = importCode.trim().length;
  if (!pasted) return { state: 'incomplete', subject: 'an import code', detail: 'paste a full exported save code first; checking only verifies the code and changes nothing' };
  return { state: 'ready', subject: 'pasted import code', detail: `${pasted.toLocaleString()} characters pasted; verifies the app, save version ${SAVE_VERSION} and checksum only, so a valid code still changes nothing until you confirm overwrite${hasPendingImport ? '; a verified preview is already standing, and checking again replaces it, or clears it if this code fails' : ''}` };
}

export function confirmImportReadiness(pending: { payload: SaveData; exportedAt: string; legacy: boolean } | null, currentPoints: number, currentProfileCount: number, quarantine?: QuarantineSummary | null): SaveReadiness {
  if (!pending) return { state: 'incomplete', subject: 'an imported save', detail: 'check an import code first; nothing is standing by to overwrite with' };
  const sum = summarizeSave(pending.payload);
  const when = pending.legacy ? 'a legacy raw save with no export date' : `exported ${pending.exportedAt.slice(0, 10) || 'on an unstated date'}`;
  const registry = pending.payload.profileRegistry;
  const importedProfiles = isPlainObject(registry) && Array.isArray(registry.profiles) ? registry.profiles.length : 0;
  const profilesNote = importedProfiles
    ? `the imported ${importedProfiles} local profile${importedProfiles === 1 ? '' : 's'} replace the ${currentProfileCount} on this device`
    : `it carries no profile registry, so this device is left with one local profile and the ${currentProfileCount} standing profile${currentProfileCount === 1 ? '' : 's'} are replaced`;
  // Lane 3an: imported contents named exact, and confirming preserves
  // the standing save as the named pre-import recovery copy first.
  const imported = saveContentsLine(summarizeSaveContents(pending.payload));
  return { state: 'ready', subject: 'overwrite with the verified imported save', detail: `${when}; ${sum.points.toLocaleString()} E Points, ${sum.collection} cards in collection, deck of ${sum.deckSize}; the imported save carries ${imported}; confirming first preserves the current save as the named pre-import recovery copy on this device, replacing any older recovery copy, then replaces the progress on this device, currently ${currentPoints.toLocaleString()} E Points on the active profile, and ${profilesNote}; the recovery copy restores from this card and swaps with the standing save, but it stays on this device only and is lost if the app is uninstalled, so an exported code is still the copy that survives a reinstall${quarantine ? `; this import also preserves the standing corrupt-save quarantine untouched (${quarantineLine(quarantine)})` : ''}` };
}

export function restoreRecoveryReadiness(recovery: SaveContentsSummary | null, currentPoints: number, metadata?: RecoveryMetadata | null, nowMs: number = Date.now()): SaveReadiness {
  if (!recovery) return { state: 'incomplete', subject: 'the pre-import recovery copy', detail: 'no pre-import recovery copy is standing on this device; confirming an import preserves one first' };
  return { state: 'ready', subject: 'pre-import recovery copy', detail: `restores the save preserved before the last confirmed import${metadata ? ` (${recoveryMetadataLine(metadata, nowMs)})` : ''}, carrying ${saveContentsLine(recovery)} across ${recovery.profileCount} local profile${recovery.profileCount === 1 ? '' : 's'}; the standing save, currently ${currentPoints.toLocaleString()} E Points on the active profile, becomes the recovery copy in its place, so restoring again swaps back and neither save is lost; settings, shop cart and orders, and rewards state are separate files and stay untouched` };
}

// --- Lane 3ao corrupt-save quarantine exact read ---
// The quarantine holds corrupt save text that recovery preserved
// instead of overwriting. The read speaks meta only (source, date,
// character counts against the bound), never the corrupt text, and
// names the retention standing exact: bounded at one slot per
// source, preserved through autosave, import, restore, reset and
// profile delete, replaced only by a newer corruption of the same
// source, removed only by an explicit full clear or uninstall, and
// never auto-deleted by age. How long it is retained beyond that is
// Aerick's decision, documented in the quarantine retention policy.
export function quarantineLine(q: QuarantineSummary): string {
  const slots = q.slots.map((slot) => {
    const name = slot.source === 'main' ? 'main save' : 'rotating backup';
    const held = slot.truncated
      ? `${slot.storedChars.toLocaleString()} of ${slot.originalChars.toLocaleString()} corrupt characters held, truncated at the ${q.capChars.toLocaleString()} character bound`
      : `${slot.storedChars.toLocaleString()} corrupt characters held whole, inside the ${q.capChars.toLocaleString()} character bound`;
    return `${name} quarantined ${slot.quarantinedAt.slice(0, 10) || 'on an unstated date'}, ${held}`;
  });
  return `${q.slots.length} corrupt-save quarantine cop${q.slots.length === 1 ? 'y stands' : 'ies stand'} on this device (${slots.join('; ')}), bounded at one slot per source and two slots total; the corrupt text is never shown, exported or restored from this card, and confirming an import preserves the quarantined ${q.slots.length === 1 ? 'copy' : 'copies'} untouched, as do autosaves, restores, resets and profile deletes; a slot is replaced only by a newer corruption of the same source and removed only by an explicit full clear or uninstalling the app, never auto-deleted by age, so retention beyond that bound is Aerick's decision`;
}

export function cancelImportReadiness(pending: { payload: SaveData; exportedAt: string; legacy: boolean } | null): SaveReadiness {
  if (!pending) return { state: 'incomplete', subject: 'an import preview', detail: 'no verified preview is standing to cancel' };
  const sum = summarizeSave(pending.payload);
  return { state: 'ready', subject: 'import preview', detail: `drops the verified preview of ${sum.points.toLocaleString()} E Points and ${sum.collection} cards only; current progress stays untouched and the pasted code stays in the field, so you can check it again` };
}
