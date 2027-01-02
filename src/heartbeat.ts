// Verdaura heartbeat mirror for the hub.
//
// Source of truth is ~/workspace/verdaura-heartbeat/heartbeat.py, which
// computes a pulse from real system state (streams, paper book, builds,
// memory writes, host load) and writes state/heartbeat.json. The hub
// displays that state read-only: a living BPM on the E Rainbow card and
// home hero, gold ECG trace, optional haptic thump on device. The hub
// never invents a pulse; stale or missing state renders as "quiet".
//
// E Rainbow deep link: erainbow://heartbeat opens the same mirror in the
// wallet, beside the Growth Vault, so the vault visibly lives.

export type HeartbeatState =
  | "quiet"
  | "resting"
  | "focused"
  | "building"
  | "surging"
  | "strained";

export interface Heartbeat {
  ts: number;
  iso: string;
  bpm: number;
  state: HeartbeatState;
  hrvMs: number;
  lanes: Record<string, number>;
  beatIntervalS: number;
  note: string;
}

// Lane 4aa: single-source bounds; the parser, stale read, visible
// note and spoken load label all price the same figures.
export const HEARTBEAT_BPM_MIN = 30;
export const HEARTBEAT_BPM_MAX = 200;
export const HEARTBEAT_STALE_SECONDS = 600;
export const HEARTBEAT_STALE_MINUTES = HEARTBEAT_STALE_SECONDS / 60;
export const HEARTBEAT_STATES: HeartbeatState[] = [
  "quiet",
  "resting",
  "focused",
  "building",
  "surging",
  "strained",
];

/** Parse heartbeat.json content; returns null on anything malformed. */
export function parseHeartbeat(raw: unknown): Heartbeat | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.bpm !== "number" || r.bpm < HEARTBEAT_BPM_MIN || r.bpm > HEARTBEAT_BPM_MAX) return null;
  if (typeof r.state !== "string" || !HEARTBEAT_STATES.includes(r.state as HeartbeatState)) {
    return null;
  }
  return {
    ts: typeof r.ts === "number" ? r.ts : 0,
    iso: typeof r.iso === "string" ? r.iso : "",
    bpm: r.bpm,
    state: r.state as HeartbeatState,
    hrvMs: typeof r.hrv_ms === "number" ? r.hrv_ms : 0,
    lanes:
      typeof r.lanes === "object" && r.lanes !== null
        ? (r.lanes as Record<string, number>)
        : {},
    beatIntervalS:
      typeof r.beat_interval_s === "number" ? r.beat_interval_s : 60 / r.bpm,
    note: typeof r.note === "string" ? r.note : "",
  };
}

/** A heartbeat older than 10 minutes is stale; display settles to quiet. */
export function isStale(hb: Heartbeat, nowMs: number): boolean {
  return nowMs / 1000 - hb.ts > HEARTBEAT_STALE_SECONDS;
}

export function displayState(hb: Heartbeat | null, nowMs: number): HeartbeatState {
  if (!hb || isStale(hb, nowMs)) return "quiet";
  return hb.state;
}

/** Haptic pattern (ms) for one lub-dub at this rate; empty when quiet. */
export function hapticPattern(hb: Heartbeat | null, nowMs: number): number[] {
  if (!hb || isStale(hb, nowMs) || hb.state === "quiet") return [];
  const strength = hb.state === "surging" || hb.state === "strained" ? 90 : 60;
  return [strength, 90, Math.round(strength * 0.65)];
}

// Lane 4aa: Tools heartbeat load readiness, a pure read mirroring
// the handler gate order (JSON parse, then heartbeat shape). The
// pasted text is never echoed, character count only; a failed tap
// really clears any loaded display, and that is spoken exact.
export interface HeartbeatReadiness { state: 'ready' | 'incomplete'; verb: string; subject: string; detail: string; }
export function loadHeartbeatReadiness(input: string, currentLoaded: boolean, nowMs: number): HeartbeatReadiness {
  const subject = 'heartbeat state';
  const clears = currentLoaded ? 'the heartbeat state now displayed is cleared and reads quiet' : 'no heartbeat state is loaded, so the display stays quiet';
  if (!input.trim()) return { state: 'incomplete', verb: 'Load', subject, detail: `nothing pasted yet; paste heartbeat.json contents first; tapping now reports that text is not valid JSON and ${clears}; the hub never invents a pulse` };
  let parsedJson: unknown;
  try { parsedJson = JSON.parse(input); } catch {
    return { state: 'incomplete', verb: 'Load', subject, detail: `${input.length} characters pasted, not echoed back, and not valid JSON; tapping now displays no pulse and ${clears}; check the file and paste the full contents` };
  }
  const parsed = parseHeartbeat(parsedJson);
  if (!parsed) return { state: 'incomplete', verb: 'Load', subject, detail: `${input.length} characters pasted, not echoed back, valid JSON but not a heartbeat state; a state needs bpm ${HEARTBEAT_BPM_MIN} to ${HEARTBEAT_BPM_MAX} and one of ${HEARTBEAT_STATES.join(', ')}; tapping now displays no pulse and ${clears}` };
  const stale = isStale(parsed, nowMs);
  const age = parsed.ts > 0 ? `${Math.max(0, Math.floor(nowMs / 1000 - parsed.ts))} seconds old at this read` : 'no timestamp in the state, so it reads stale';
  const lanes = Object.keys(parsed.lanes).length;
  return { state: 'ready', verb: 'Load', subject, detail: `${parsed.bpm} BPM, state ${parsed.state}${stale ? ` but older than ${HEARTBEAT_STALE_MINUTES} minutes, so the display settles to quiet until a fresh beat arrives` : ', fresh at this read'}; ${age}${parsed.iso ? `, printed ${parsed.iso}` : ', no printed time in the state'}; HRV ${parsed.hrvMs} milliseconds, beat every ${parsed.beatIntervalS.toFixed(2)} seconds, ${lanes} lane${lanes === 1 ? '' : 's'} reported${parsed.note ? ', with a note carried in the state' : ', no note carried'}; ${currentLoaded ? 'replaces the heartbeat state now displayed' : 'first heartbeat state loaded this session'}; read-only mirror, the hub displays it and never invents or alters a pulse, nothing is uploaded` };
}
