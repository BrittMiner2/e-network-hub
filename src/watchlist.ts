// Watchlist Proof Board (Aerick Dec 30, 2026; no placeholders).
// Real local logic over a dated snapshot from the Watchlist Stream top-picks
// file. Educational conditional playbook only: this module never trades,
// signs, or promises profit. Stale snapshots are labelled stale and must be
// refreshed before any briefing or decision use. NO TRIGGER, NO TRADE.

export type WatchlistPick = {
  rank: number;
  symbol: string;
  name: string;
  chain: string;
  route: string;
  snapshotPrice: number;
  snapshotAtIso: string;
  source: string;
  triggerKind: 'break-hold' | 'reclaim' | 'pullback-hold';
  trigger: number;
  stop: number;
  target1: number;
  target2: number;
  riskNote: string;
};

export const WATCHLIST_UPDATED_ISO = '2026-12-30T18:48:00.000Z'; // 1:48pm EST refresh
// Lane 4ag: the snapshot id date derives from the updated print, so
// id and timestamp can never name different boards.
export const WATCHLIST_SNAPSHOT_ID = `watchlist-001-${WATCHLIST_UPDATED_ISO.slice(0, 10)}`;
export const WATCHLIST_STALE_AFTER_MINUTES = 120;

// Dated snapshot transcribed from ~/workspace/facebook-content/watchlist-top-picks.md
// (Watchlist Stream 001 refresh, Dec 30, 2026). Prices are snapshot prints with
// their own timestamps and sources, never presented as live.
export const WATCHLIST_PICKS: WatchlistPick[] = [
  { rank: 1, symbol: 'PEPE', name: 'Pepe', chain: 'Ethereum', route: 'Uniswap', snapshotPrice: 0.00000383, snapshotAtIso: '2026-12-30T18:46:26.000Z', source: 'Finnhub Dec 30 18:46 UTC', triggerKind: 'break-hold', trigger: 0.00000405, stop: 0.00000385, target1: 0.00000445, target2: 0.00000485, riskNote: 'Meme beta, gas and slippage, false break in extreme fear; verify canonical contract in wallet before signing.' },
  { rank: 2, symbol: 'ENA', name: 'Ethena', chain: 'Ethereum', route: 'DEX', snapshotPrice: 0.1224, snapshotAtIso: '2026-12-30T18:46:26.000Z', source: 'Finnhub Dec 30 18:46 UTC', triggerKind: 'break-hold', trigger: 0.1272, stop: 0.1210, target1: 0.1360, target2: 0.1450, riskNote: 'Funding and DeFi sector pressure, failed reclaim.' },
  { rank: 3, symbol: 'PENGU', name: 'Pudgy Penguins', chain: 'Solana', route: 'DEX', snapshotPrice: 0.003493, snapshotAtIso: '2026-12-30T18:46:26.000Z', source: 'Finnhub Dec 30 18:46 UTC', triggerKind: 'reclaim', trigger: 0.003736, stop: 0.003400, target1: 0.003950, target2: 0.004250, riskNote: 'NFT and meme narrative volatility.' },
  { rank: 4, symbol: 'STRK', name: 'Starknet', chain: 'Ethereum', route: 'ERC-20 / Ekubo', snapshotPrice: 0.0704, snapshotAtIso: '2026-12-30T18:00:00.000Z', source: 'Dec 30 18:00 UTC board', triggerKind: 'pullback-hold', trigger: 0.0613, stop: 0.0574, target1: 0.0735, target2: 0.0800, riskNote: 'Parabolic extension, crowded momentum, source dispersion; pullback hold only, no chase.' },
  { rank: 5, symbol: 'AERO', name: 'Aerodrome', chain: 'Base', route: 'Aerodrome', snapshotPrice: 0.4053, snapshotAtIso: '2026-12-30T15:01:00.000Z', source: 'CoinGecko Dec 30 15:01 UTC', triggerKind: 'break-hold', trigger: 0.4080, stop: 0.3860, target1: 0.4400, target2: 0.4750, riskNote: 'Base DEX volume beta can reverse.' },
  { rank: 6, symbol: 'PUMP', name: 'Pump.fun', chain: 'Solana', route: 'DEX', snapshotPrice: 0.003423, snapshotAtIso: '2026-12-30T18:48:00.000Z', source: 'Dec 30 recap board', triggerKind: 'reclaim', trigger: 0.003650, stop: 0.003420, target1: 0.003950, target2: 0.004250, riskNote: 'Launchpad beta, unlock and supply overhang to verify.' },
];

// Lane 4ag: pick count derives from the board; guards pin it to the
// live-data watchlist names so board and live route cannot drift.
export const WATCHLIST_PICK_COUNT = WATCHLIST_PICKS.length;

export type TriggerEvaluation = {
  symbol: string;
  status: 'triggered' | 'waiting' | 'pullback-waiting' | 'invalid';
  distanceToTriggerPct: number; // signed: positive means price must rise to trigger
  riskReward1: number; // (target1-trigger)/(trigger-stop), 0 when invalid
  riskReward2: number;
  detail: string;
};

export function evaluateTrigger(pick: WatchlistPick, currentPrice: number): TriggerEvaluation {
  const invalid = (detail: string): TriggerEvaluation => ({ symbol: pick.symbol, status: 'invalid', distanceToTriggerPct: 0, riskReward1: 0, riskReward2: 0, detail });
  if (!Number.isFinite(currentPrice) || currentPrice <= 0) return invalid('A positive dated price is required; no price is invented.');
  if (!(pick.stop < pick.trigger && pick.trigger < pick.target1 && pick.target1 < pick.target2)) return invalid('Levels are not ordered stop, trigger, target1, target2; board entry rejected.');
  const risk = pick.trigger - pick.stop;
  const rr1 = (pick.target1 - pick.trigger) / risk;
  const rr2 = (pick.target2 - pick.trigger) / risk;
  const distance = ((pick.trigger - currentPrice) / currentPrice) * 100;
  if (pick.triggerKind === 'pullback-hold') {
    // Trigger is a pullback level below snapshot: armed only when price falls to it and holds above stop.
    if (currentPrice <= pick.stop) return { symbol: pick.symbol, status: 'invalid', distanceToTriggerPct: distance, riskReward1: rr1, riskReward2: rr2, detail: 'Price at or below stop; pullback thesis invalidated, no chase.' };
    if (currentPrice <= pick.trigger) return { symbol: pick.symbol, status: 'triggered', distanceToTriggerPct: distance, riskReward1: rr1, riskReward2: rr2, detail: 'Pullback level reached and above stop; hold must be confirmed on a dated print before any decision.' };
    return { symbol: pick.symbol, status: 'pullback-waiting', distanceToTriggerPct: distance, riskReward1: rr1, riskReward2: rr2, detail: 'Above pullback level; waiting, no chase.' };
  }
  if (currentPrice >= pick.trigger) return { symbol: pick.symbol, status: 'triggered', distanceToTriggerPct: distance, riskReward1: rr1, riskReward2: rr2, detail: 'Trigger level reached; break or reclaim must hold on a dated print, educational only.' };
  return { symbol: pick.symbol, status: 'waiting', distanceToTriggerPct: distance, riskReward1: rr1, riskReward2: rr2, detail: 'Below trigger; no trigger, no trade.' };
}

export function snapshotAgeMinutes(nowIso: string): number {
  const now = Date.parse(nowIso);
  const updated = Date.parse(WATCHLIST_UPDATED_ISO);
  if (!Number.isFinite(now) || !Number.isFinite(updated)) return Number.POSITIVE_INFINITY;
  return Math.max(0, Math.floor((now - updated) / 60000));
}

export function snapshotIsStale(nowIso: string): boolean {
  return snapshotAgeMinutes(nowIso) > WATCHLIST_STALE_AFTER_MINUTES;
}

// Human snapshot age (Lane 4n): raw minutes read as noise once a board
// is days old (2736 min old says nothing at a glance). Exact units,
// never rounded up into freshness: under an hour in minutes, under a
// day in hours and minutes, past that days and hours. Unknown age is
// stated unknown and must be treated as stale, never fresh.
export function formatSnapshotAge(ageMinutes: number): string {
  if (!Number.isFinite(ageMinutes) || ageMinutes < 0) return 'age unknown; treat as stale';
  const mins = Math.floor(ageMinutes);
  if (mins < 1) return 'under a minute old';
  if (mins < 60) return `${mins} min old`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return mins % 60 ? `${hrs}h ${mins % 60}m old` : `${hrs}h old`;
  const days = Math.floor(hrs / 24);
  return hrs % 24 ? `${days}d ${hrs % 24}h old` : `${days}d old`;
}

export function snapshotAgeLabel(nowIso: string): string {
  return formatSnapshotAge(snapshotAgeMinutes(nowIso));
}

// Spoken snapshot age (Lane 4o): TalkBack reads the visual shorthand
// as letters (1d 21h, 5 min), so the spoken twin spells every unit
// out with exact pluralisation. Same minutes, same never-fresh
// unknown; only the words a screen reader speaks change.
export function formatSnapshotAgeSpoken(ageMinutes: number): string {
  if (!Number.isFinite(ageMinutes) || ageMinutes < 0) return 'age unknown; treat as stale';
  const mins = Math.floor(ageMinutes);
  const unit = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
  if (mins < 1) return 'under a minute old';
  if (mins < 60) return `${unit(mins, 'minute')} old`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return mins % 60 ? `${unit(hrs, 'hour')} ${unit(mins % 60, 'minute')} old` : `${unit(hrs, 'hour')} old`;
  const days = Math.floor(hrs / 24);
  return hrs % 24 ? `${unit(days, 'day')} ${unit(hrs % 24, 'hour')} old` : `${unit(days, 'day')} old`;
}

export function snapshotAgeSpokenLabel(nowIso: string): string {
  return formatSnapshotAgeSpoken(snapshotAgeMinutes(nowIso));
}

// Per-pick print age: picks print at different times (AERO hours
// before PUMP on this board), so the board age alone understates the
// oldest print a distance may ride on.
export function pickSnapshotAgeMinutes(pick: WatchlistPick, nowIso: string): number {
  const now = Date.parse(nowIso);
  const printed = Date.parse(pick.snapshotAtIso);
  if (!Number.isFinite(now) || !Number.isFinite(printed)) return Number.POSITIVE_INFINITY;
  return Math.max(0, Math.floor((now - printed) / 60000));
}

export function pickSnapshotAgeLabel(pick: WatchlistPick, nowIso: string): string {
  return formatSnapshotAge(pickSnapshotAgeMinutes(pick, nowIso));
}

export function pickSnapshotAgeSpokenLabel(pick: WatchlistPick, nowIso: string): string {
  return formatSnapshotAgeSpoken(pickSnapshotAgeMinutes(pick, nowIso));
}

export function dataAgeLabel(dataAtIso: string, nowIso: string): string {
  const now = Date.parse(nowIso);
  const printed = Date.parse(dataAtIso);
  if (!Number.isFinite(now) || !Number.isFinite(printed)) return formatSnapshotAge(Number.POSITIVE_INFINITY);
  return formatSnapshotAge(Math.max(0, Math.floor((now - printed) / 60000)));
}

export function dataAgeSpokenLabel(dataAtIso: string, nowIso: string): string {
  const now = Date.parse(nowIso);
  const printed = Date.parse(dataAtIso);
  if (!Number.isFinite(now) || !Number.isFinite(printed)) return formatSnapshotAgeSpoken(Number.POSITIVE_INFINITY);
  return formatSnapshotAgeSpoken(Math.max(0, Math.floor((now - printed) / 60000)));
}

// Deterministic FNV-1a fingerprint of the board contents, so a published board
// can be matched to exactly these levels later (proof, not a signature).
export function boardFingerprint(picks: WatchlistPick[] = WATCHLIST_PICKS): string {
  const canonical = picks
    .map((p) => [p.rank, p.symbol, p.chain, p.snapshotPrice, p.snapshotAtIso, p.triggerKind, p.trigger, p.stop, p.target1, p.target2].join('|'))
    .join(';');
  let hash = 0x811c9dc5;
  for (let i = 0; i < canonical.length; i++) {
    hash ^= canonical.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return `fnv1a-${hash.toString(16).padStart(8, '0')}`;
}

export type OutcomeRecord = {
  symbol: string;
  outcome: 'target2' | 'target1' | 'stop' | 'open' | 'never-triggered';
  rMultiple: number | null; // null when never triggered; honest, not zero-filled
  detail: string;
};

// Score a pick against the highest/lowest dated prints after publication.
// Proof-board accounting: a pick that never triggered scores null, not a win.
export function recordOutcome(pick: WatchlistPick, highestPrint: number, lowestPrint: number): OutcomeRecord {
  if (!Number.isFinite(highestPrint) || !Number.isFinite(lowestPrint) || highestPrint <= 0 || lowestPrint <= 0 || lowestPrint > highestPrint) {
    return { symbol: pick.symbol, outcome: 'open', rMultiple: null, detail: 'Dated high and low prints required; outcome unknown, not invented.' };
  }
  const triggered = pick.triggerKind === 'pullback-hold' ? lowestPrint <= pick.trigger && lowestPrint > pick.stop : highestPrint >= pick.trigger;
  if (!triggered) return { symbol: pick.symbol, outcome: 'never-triggered', rMultiple: null, detail: 'Trigger never reached on supplied prints; no trade, no score.' };
  const risk = pick.trigger - pick.stop;
  if (lowestPrint <= pick.stop && highestPrint < pick.target1) return { symbol: pick.symbol, outcome: 'stop', rMultiple: -1, detail: 'Stop reached before target1.' };
  if (highestPrint >= pick.target2) return { symbol: pick.symbol, outcome: 'target2', rMultiple: (pick.target2 - pick.trigger) / risk, detail: 'Target2 reached after trigger.' };
  if (highestPrint >= pick.target1) return { symbol: pick.symbol, outcome: 'target1', rMultiple: (pick.target1 - pick.trigger) / risk, detail: 'Target1 reached after trigger.' };
  return { symbol: pick.symbol, outcome: 'open', rMultiple: null, detail: 'Triggered, neither stop nor target1 reached on supplied prints.' };
}

export function watchlistBoardSummary(nowIso: string) {
  const evaluations = WATCHLIST_PICKS.map((p) => evaluateTrigger(p, p.snapshotPrice));
  return {
    snapshotId: WATCHLIST_SNAPSHOT_ID,
    updatedIso: WATCHLIST_UPDATED_ISO,
    ageMinutes: snapshotAgeMinutes(nowIso),
    ageLabel: snapshotAgeLabel(nowIso),
    ageSpokenLabel: snapshotAgeSpokenLabel(nowIso),
    stale: snapshotIsStale(nowIso),
    fingerprint: boardFingerprint(),
    pickCount: WATCHLIST_PICK_COUNT,
    triggeredAtSnapshot: evaluations.filter((e) => e.status === 'triggered').map((e) => e.symbol),
    waitingAtSnapshot: evaluations.filter((e) => e.status === 'waiting' || e.status === 'pullback-waiting').map((e) => e.symbol),
    disclosure: 'Educational conditional playbook, not financial advice, no guaranteed profit. Snapshot prices are dated prints, not live. Refresh before briefing use. No trigger, no trade. This board never trades or signs.',
  } as const;
}
