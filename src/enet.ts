// E Points purchase ENET; real local ledger and order intents
// (1.1.2 placeholder-to-real). Rate: 10,000 E Points purchase 1 ENET.
// ENET is not deployed, so nothing here delivers tokens and nothing claims
// to. Creating an intent really reserves (deducts) the E Points and writes
// an append-only ledger entry; cancelling really releases them back. The
// intent stays "reserved_awaiting_deployment" until ENET exists on chain
// and a separately authorized settlement step exists. There is deliberately
// no delivered/settled state in this build. Pure functions only,
// unit-tested in scripts/check-progression.cjs.

export const POINTS_PER_ENET = 10000;
export const ENET_DEPLOYED = false;
export const ENET_GATE_NOTE =
  `ENET is not deployed yet. An intent reserves your E Points in a local ledger at ${POINTS_PER_ENET.toLocaleString()} points per 1 ENET quoted; no tokens are delivered, promised on a date, or cashable. Cancel any time before deployment to release the points back.`;

// Lane 4r: ledger empty state copy. The next step depends on whether
// the spendable balance can cover the minimum intent yet; either way
// ENET stays undeployed and a reservation stays cancellable.
export function enetLedgerEmptyCopy(spendablePoints: number): { title: string; detail: string } {
  const min = POINTS_PER_ENET.toLocaleString();
  return {
    title: 'No ENET ledger entries yet',
    detail: spendablePoints >= POINTS_PER_ENET
      ? `Reserve ${min} E Points above to write the first entry; intents are whole-ENET multiples of ${min}. ENET is not deployed, so nothing is delivered or cashable, and cancelling before deployment releases the points back.`
      : `Your first reservation writes one. It needs ${min} spendable E Points for 1 ENET quoted; you have ${spendablePoints.toLocaleString()}, so earn in E School first. ENET is not deployed, so nothing is delivered or cashable either way.`,
  };
}

export type EnetIntentStatus = 'reserved_awaiting_deployment' | 'cancelled_released';

export type EnetIntent = {
  id: string;
  createdAt: string;
  pointsReserved: number;
  enetQuoted: number;
  ratePointsPerEnet: number;
  status: EnetIntentStatus;
  history: { at: string; event: string; note: string }[];
};

export type LedgerEntry = {
  id: string;
  at: string;
  kind: 'reserve' | 'release';
  intentId: string;
  // Change to the spendable E Points balance; negative on reserve.
  pointsDelta: number;
  reservedAfter: number;
  note: string;
};

export type EnetState = { intents: EnetIntent[]; ledger: LedgerEntry[] };
export const emptyEnet = (): EnetState => ({ intents: [], ledger: [] });

export function quoteEnet(points: number, balance: number): { ok: true; enet: number; points: number } | { ok: false; error: string } {
  if (!Number.isInteger(points) || points <= 0) {
    return { ok: false, error: 'Enter a whole number of E Points to quote.' };
  }
  if (points < POINTS_PER_ENET) {
    return { ok: false, error: `Minimum intent is ${POINTS_PER_ENET.toLocaleString()} E Points for 1 ENET quoted.` };
  }
  if (points % POINTS_PER_ENET !== 0) {
    return { ok: false, error: `Intents are in whole ENET; use a multiple of ${POINTS_PER_ENET.toLocaleString()} E Points.` };
  }
  if (points > balance) {
    return { ok: false, error: `That intent needs ${points.toLocaleString()} E Points; your spendable balance is ${balance.toLocaleString()}.` };
  }
  return { ok: true, enet: points / POINTS_PER_ENET, points };
}

export const reservedTotal = (state: EnetState): number =>
  state.intents.filter((i) => i.status === 'reserved_awaiting_deployment').reduce((s, i) => s + i.pointsReserved, 0);

export const enetQuotedTotal = (state: EnetState): number =>
  state.intents.filter((i) => i.status === 'reserved_awaiting_deployment').reduce((s, i) => s + i.enetQuoted, 0);

// Reserve points against a new intent. Returns the new state and the new
// spendable balance; the caller persists both.
export function createEnetIntent(
  state: EnetState,
  points: number,
  balance: number,
  now: string = new Date().toISOString(),
): { ok: true; state: EnetState; balance: number; intent: EnetIntent } | { ok: false; error: string } {
  const quote = quoteEnet(points, balance);
  if (!quote.ok) return quote;
  const seq = state.intents.length + 1;
  const intent: EnetIntent = {
    id: `ENET-${now.slice(0, 10).replace(/-/g, '')}-${String(seq).padStart(4, '0')}`,
    createdAt: now,
    pointsReserved: points,
    enetQuoted: quote.enet,
    ratePointsPerEnet: POINTS_PER_ENET,
    status: 'reserved_awaiting_deployment',
    history: [{ at: now, event: 'reserved', note: `${points.toLocaleString()} E Points reserved; ${quote.enet} ENET quoted. ENET not deployed; no tokens delivered.` }],
  };
  const intents = [...state.intents, intent];
  const entry: LedgerEntry = {
    id: `L-${state.ledger.length + 1}`,
    at: now,
    kind: 'reserve',
    intentId: intent.id,
    pointsDelta: -points,
    reservedAfter: reservedTotal({ intents, ledger: state.ledger }),
    note: `Reserved for ${intent.id} at ${POINTS_PER_ENET.toLocaleString()} points per ENET.`,
  };
  return { ok: true, state: { intents, ledger: [...state.ledger, entry] }, balance: balance - points, intent };
}

// Cancel a reserved intent and release its points back to spendable balance.
export function cancelEnetIntent(
  state: EnetState,
  intentId: string,
  balance: number,
  now: string = new Date().toISOString(),
): { ok: true; state: EnetState; balance: number; released: number } | { ok: false; error: string } {
  const intent = state.intents.find((i) => i.id === intentId);
  if (!intent) return { ok: false, error: 'That ENET intent no longer exists.' };
  if (intent.status !== 'reserved_awaiting_deployment') {
    return { ok: false, error: `Intent ${intent.id} is already ${intent.status}; its points were already released.` };
  }
  const intents = state.intents.map((i) =>
    i.id === intentId
      ? { ...i, status: 'cancelled_released' as EnetIntentStatus, history: [...i.history, { at: now, event: 'cancelled_released', note: `${i.pointsReserved.toLocaleString()} E Points released back to spendable balance. No tokens were ever delivered.` }] }
      : i,
  );
  const entry: LedgerEntry = {
    id: `L-${state.ledger.length + 1}`,
    at: now,
    kind: 'release',
    intentId,
    pointsDelta: intent.pointsReserved,
    reservedAfter: reservedTotal({ intents, ledger: state.ledger }),
    note: `Released from ${intentId} on cancel.`,
  };
  return { ok: true, state: { intents, ledger: [...state.ledger, entry] }, balance: balance + intent.pointsReserved, released: intent.pointsReserved };
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

// Sanitize persisted ENET state. A status this build does not know (for
// example a future settled state) is preserved as reserved rather than
// silently treated as delivered, because this build cannot verify delivery.
export function normalizeEnet(raw: unknown): EnetState {
  if (!isPlainObject(raw)) return emptyEnet();
  const intents: EnetIntent[] = [];
  if (Array.isArray(raw.intents)) {
    for (const entry of raw.intents) {
      if (!isPlainObject(entry)) continue;
      if (typeof entry.id !== 'string' || typeof entry.pointsReserved !== 'number' || entry.pointsReserved <= 0) continue;
      intents.push({
        id: entry.id,
        createdAt: typeof entry.createdAt === 'string' ? entry.createdAt : '',
        pointsReserved: entry.pointsReserved,
        enetQuoted: typeof entry.enetQuoted === 'number' ? entry.enetQuoted : entry.pointsReserved / POINTS_PER_ENET,
        ratePointsPerEnet: POINTS_PER_ENET,
        status: entry.status === 'cancelled_released' ? 'cancelled_released' : 'reserved_awaiting_deployment',
        history: Array.isArray(entry.history)
          ? entry.history.filter(isPlainObject).map((h) => ({ at: String(h.at ?? ''), event: String(h.event ?? ''), note: String(h.note ?? '') }))
          : [],
      });
    }
  }
  const ledger: LedgerEntry[] = [];
  if (Array.isArray(raw.ledger)) {
    for (const entry of raw.ledger) {
      if (!isPlainObject(entry)) continue;
      if (entry.kind !== 'reserve' && entry.kind !== 'release') continue;
      if (typeof entry.pointsDelta !== 'number') continue;
      ledger.push({
        id: typeof entry.id === 'string' ? entry.id : `L-${ledger.length + 1}`,
        at: typeof entry.at === 'string' ? entry.at : '',
        kind: entry.kind,
        intentId: typeof entry.intentId === 'string' ? entry.intentId : '',
        pointsDelta: entry.pointsDelta,
        reservedAfter: typeof entry.reservedAfter === 'number' ? entry.reservedAfter : 0,
        note: typeof entry.note === 'string' ? entry.note : '',
      });
    }
  }
  return { intents, ledger };
}

// Lane 4z: Tools ENET reserve and cancel readiness, pure reads
// mirroring quoteEnet and cancelEnetIntent gate order. Reserve
// speaks the exact points leaving the spendable balance, the
// quoted ENET, the ledger entry and the not-deployed standing;
// cancel is the one-tap release with no confirmation step in its
// handler, spoken exact. Incomplete never speaks the visible
// verb; tap explains and nothing moves.
export interface EnetReadiness { state: 'ready' | 'incomplete'; subject: string; detail: string; }
export function reserveEnetReadiness(pointsEntered: number, balance: number, state: EnetState): EnetReadiness {
  const subject = 'ENET intent';
  const q = quoteEnet(pointsEntered, balance);
  if (!q.ok) {
    const entered = !Number.isInteger(pointsEntered) || pointsEntered <= 0
      ? `entered ${pointsEntered}, a whole number of E Points is needed`
      : pointsEntered < POINTS_PER_ENET
        ? `entered ${pointsEntered.toLocaleString()} E Points, minimum intent is ${POINTS_PER_ENET.toLocaleString()} for 1 ENET quoted, you hold ${balance.toLocaleString()} spendable`
        : pointsEntered % POINTS_PER_ENET !== 0
          ? `entered ${pointsEntered.toLocaleString()} E Points, intents are whole ENET multiples of ${POINTS_PER_ENET.toLocaleString()}, you hold ${balance.toLocaleString()} spendable`
          : `entered ${pointsEntered.toLocaleString()} E Points, your spendable balance is ${balance.toLocaleString()}`;
    return { state: 'incomplete', subject, detail: `${entered}; nothing is reserved and no ledger entry is written` };
  }
  return { state: 'ready', subject, detail: `reserves ${q.points.toLocaleString()} E Points now for ${q.enet} ENET quoted at ${POINTS_PER_ENET.toLocaleString()} points per ENET, spendable balance ${balance.toLocaleString()} to ${(balance - q.points).toLocaleString()}, reserved total ${reservedTotal(state).toLocaleString()} to ${(reservedTotal(state) + q.points).toLocaleString()} with a local ledger entry written; ENET is not deployed, so no tokens are delivered, promised on a date, or cashable, and cancelling before deployment releases the points back` };
}
export function cancelEnetReadiness(state: EnetState, intentId: string, balance: number): EnetReadiness {
  const subject = `intent ${intentId}`;
  const intent = state.intents.find((i) => i.id === intentId);
  if (!intent) return { state: 'incomplete', subject, detail: 'that ENET intent no longer exists; nothing is released' };
  if (intent.status !== 'reserved_awaiting_deployment') return { state: 'incomplete', subject, detail: `already ${intent.status}; its ${intent.pointsReserved.toLocaleString()} E Points were already released and no second release happens` };
  return { state: 'ready', subject: `intent ${intent.id} and release ${intent.pointsReserved.toLocaleString()} E Points`, detail: `immediate on this one tap, with no confirmation step; releases ${intent.pointsReserved.toLocaleString()} reserved E Points back to spendable, balance ${balance.toLocaleString()} to ${(balance + intent.pointsReserved).toLocaleString()}, reserved total ${reservedTotal(state).toLocaleString()} to ${(reservedTotal(state) - intent.pointsReserved).toLocaleString()}, with a local ledger entry written; no tokens were ever delivered` };
}
