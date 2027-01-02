// Real local PvP for Galactic Odyssey (1.1.2 placeholder-to-real).
// Two honest modes, neither of them online: pass-and-play on one device
// (two humans, or one human playing both sides), and battle against a
// saved opponent snapshot (a deck code exported by another player or
// another local profile, played by a deterministic greedy pilot). Online
// PvP, trading and tournaments still need accounts and a backend and are
// labelled that way in the UI; no fake online players anywhere.
// The engine is deterministic: same decks, same seed, same moves, same
// result. Base card effects and capped keywords only; collection bonuses
// (fusion, foils, synergy, awakening) do not apply, so a snapshot fight is
// decided by the decks and the play, not by who ground longer. No E Points
// are paid for local PvP, so self-play cannot farm the wallet.
// Pure functions only, unit-tested in scripts/check-progression.cjs.
import { CARDS, cardById, cardEffect, cardKeyword, isDefense, validateDeck, DECK_MIN, DECK_MAX, BATTLE_HEALTH_CAP, BATTLE_SHIELD_CAP, BATTLE_HAND_MAX, KEYWORD_CAPS } from './games/galactic';
import { sha256Hex } from './saveTransfer';

export const PVP_HP = 30;
export const PVP_ENERGY = 3;
export const PVP_HAND = 3;
export const SNAPSHOT_KIND = 'opponent-snapshot';
// Lane 4aa: single-source snapshot and pilot bounds; the codec,
// engine, visible copy and spoken labels price the same figures.
export const PVP_NAME_MAX = 24;
export const SNAPSHOT_VERSION = 1;
export const PVP_AUTO_PLAY_GUARD = 12;

export type OpponentSnapshot = { name: string; deck: string[]; exportedAt: string };

const knownCard = (id: string): boolean => CARDS.some((c) => c.id === id);

export function validPvpDeck(deck: unknown): deck is string[] {
  return (
    Array.isArray(deck) &&
    deck.length >= DECK_MIN &&
    deck.length <= DECK_MAX &&
    deck.every((d) => typeof d === 'string' && knownCard(d)) &&
    new Set(deck).size === deck.length
  );
}

// Snapshot code another player can paste in. Checksum catches corruption;
// it does not stop editing, which is fine for a friendly local fight.
export function encodeSnapshot(name: string, deck: string[], exportedAt: string = new Date().toISOString()): string {
  const cleanName = name.trim().slice(0, PVP_NAME_MAX) || 'Opponent';
  const body = { name: cleanName, deck, exportedAt };
  return JSON.stringify({ app: 'com.thenetwork.hub', kind: SNAPSHOT_KIND, version: SNAPSHOT_VERSION, checksum: sha256Hex(JSON.stringify(body)), ...body });
}

// Restore a loaded opponent deck from the local save (Jan 2 2027). A
// pasted rival used to live only in memory, so closing the app dropped
// the deck and the code had to be pasted again. The save copy needs no
// checksum (it never left this device), but name and deck face the same
// bounds as a pasted code; anything else restores as no rival loaded.
export function normalizeOpponentSnapshot(raw: unknown): OpponentSnapshot | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const p = raw as Record<string, unknown>;
  if (typeof p.name !== 'string' || !p.name.trim()) return null;
  if (!validPvpDeck(p.deck)) return null;
  const exportedAt =
    typeof p.exportedAt === 'string' && Number.isFinite(Date.parse(p.exportedAt))
      ? p.exportedAt.slice(0, 40)
      : '';
  return { name: p.name.trim().slice(0, PVP_NAME_MAX), deck: [...p.deck], exportedAt };
}

export function decodeSnapshot(text: string): { ok: true; snapshot: OpponentSnapshot } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text.trim());
  } catch {
    return { ok: false, error: 'That is not a valid opponent snapshot code; paste the full exported text.' };
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Snapshot rejected; the code does not contain an opponent.' };
  }
  const p = parsed as Record<string, unknown>;
  if (p.app !== 'com.thenetwork.hub' || p.kind !== SNAPSHOT_KIND) {
    return { ok: false, error: 'Snapshot rejected; it is not an E Network opponent snapshot. A save code will not work here.' };
  }
  if (typeof p.version !== 'number' || p.version > SNAPSHOT_VERSION) {
    return { ok: false, error: 'Snapshot rejected; it was made by a newer version of the app. Update first.' };
  }
  const body = { name: p.name, deck: p.deck, exportedAt: p.exportedAt };
  if (typeof p.checksum !== 'string' || p.checksum !== sha256Hex(JSON.stringify(body))) {
    return { ok: false, error: 'Snapshot rejected; checksum mismatch, so the code was corrupted or cut short.' };
  }
  if (typeof p.name !== 'string' || !p.name.trim()) return { ok: false, error: 'Snapshot rejected; opponent name is missing.' };
  if (!validPvpDeck(p.deck)) return { ok: false, error: `Snapshot rejected; deck must be ${DECK_MIN} to ${DECK_MAX} distinct known cards.` };
  return { ok: true, snapshot: { name: p.name.trim().slice(0, PVP_NAME_MAX), deck: p.deck, exportedAt: typeof p.exportedAt === 'string' ? p.exportedAt : '' } };
}

// --- Deterministic engine ---
function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function seededRng(seed: string): () => number {
  let a = hashSeed(seed) || 1;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(deck: string[], rng: () => number): string[] {
  const a = [...deck];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export type PvpMode = 'pass' | 'auto';
export type PvpPlayer = {
  name: string;
  deck: string[];
  hp: number;
  shield: number;
  burn: number;
  rally: number;
  energy: number;
  hand: string[];
  draw: string[];
};
export type PvpState = {
  seed: string;
  mode: PvpMode;
  turn: number;
  active: 0 | 1;
  players: [PvpPlayer, PvpPlayer];
  winner: 0 | 1 | 'draw' | null;
  log: string[];
};

const clone = (s: PvpState): PvpState => JSON.parse(JSON.stringify(s)) as PvpState;

export function createPvp(
  nameA: string,
  deckA: string[],
  nameB: string,
  deckB: string[],
  seed: string,
  mode: PvpMode,
): { ok: true; state: PvpState } | { ok: false; error: string } {
  if (!validPvpDeck(deckA)) return { ok: false, error: `Your deck must be ${DECK_MIN} to ${DECK_MAX} distinct cards for local PvP.` };
  if (!validPvpDeck(deckB)) return { ok: false, error: 'Opponent deck must be ${DECK_MIN} to ${DECK_MAX} distinct known cards for local PvP.' };
  const mk = (name: string, deck: string[], side: number): PvpPlayer => {
    const pile = shuffled(deck, seededRng(`${seed}:side${side}`));
    return {
      name: name.trim().slice(0, PVP_NAME_MAX) || (side === 0 ? 'Player 1' : 'Player 2'),
      deck: [...deck],
      hp: PVP_HP,
      shield: 0,
      burn: 0,
      rally: 0,
      energy: PVP_ENERGY,
      hand: pile.slice(0, PVP_HAND),
      draw: pile.slice(PVP_HAND),
    };
  };
  const players: [PvpPlayer, PvpPlayer] = [mk(nameA, deckA, 0), mk(nameB, deckB, 1)];
  return {
    ok: true,
    state: {
      seed,
      mode,
      turn: 1,
      active: 0,
      players,
      winner: null,
      log: [`${players[0].name} vs ${players[1].name}; ${mode === 'pass' ? 'pass-and-play on this device' : 'snapshot auto-battle on this device'}, seed ${seed}. Not online PvP.`],
    },
  };
}

function finishIfDead(state: PvpState): void {
  const [a, b] = state.players;
  if (a.hp <= 0 && b.hp <= 0) state.winner = 'draw';
  else if (b.hp <= 0) state.winner = 0;
  else if (a.hp <= 0) state.winner = 1;
  if (state.winner !== null) {
    state.log.push(state.winner === 'draw' ? 'Both fell; draw.' : `${state.players[state.winner].name} wins the local fight.`);
  }
}

// Play one card for the active player. Illegal plays return an error and
// leave the state untouched.
export function playPvpCard(state: PvpState, cardId: string): { ok: true; state: PvpState } | { ok: false; error: string } {
  if (state.winner !== null) return { ok: false, error: 'This local fight is already finished; start a new one.' };
  const me = state.players[state.active];
  if (!me.hand.includes(cardId)) return { ok: false, error: `${me.name} does not hold that card.` };
  const card = cardById(cardId);
  if (card.cost > me.energy) return { ok: false, error: `Not enough energy; ${card.name} costs ${card.cost}, ${me.name} has ${me.energy}.` };

  const next = clone(state);
  const p = next.players[next.active];
  const foe = next.players[next.active === 0 ? 1 : 0];
  p.hand.splice(p.hand.indexOf(cardId), 1);
  p.energy -= card.cost;
  const effect = cardEffect(card);
  const kw = cardKeyword(card);
  const hit = (dmg: number, pierce = 0) => {
    const pierced = Math.min(pierce, dmg);
    foe.hp -= pierced;
    const rest = dmg - pierced;
    const absorbed = Math.min(foe.shield, rest);
    foe.shield -= absorbed;
    foe.hp -= rest - absorbed;
  };
  const dmgBonus = p.rally;
  if (effect.kind === 'shield') p.shield = Math.min(BATTLE_SHIELD_CAP, p.shield + effect.amount);
  else if (effect.kind === 'heal') { p.hp = Math.min(BATTLE_HEALTH_CAP, p.hp + effect.amount); p.energy += 1; }
  else if (effect.kind === 'karma' && isDefense(card)) p.hp = Math.min(BATTLE_HEALTH_CAP, p.hp + effect.amount);
  else if (effect.kind === 'karma') hit(card.power + dmgBonus);
  else if (effect.kind === 'draw') {
    hit(card.power + dmgBonus);
    for (let n = 0; n < effect.amount && p.draw.length && p.hand.length < BATTLE_HAND_MAX; n++) p.hand.push(p.draw.pop() as string);
  } else if (effect.kind === 'rally') { hit(effect.amount + dmgBonus); p.hp = Math.min(BATTLE_HEALTH_CAP, p.hp + 2); }
  else hit(effect.amount + dmgBonus, kw.keyword === 'Pierce' ? kw.amount : 0);

  if (kw.keyword === 'Draw') { for (let n = 0; n < kw.amount && p.draw.length && p.hand.length < BATTLE_HAND_MAX; n++) p.hand.push(p.draw.pop() as string); }
  else if (kw.keyword === 'Shield') p.shield = Math.min(BATTLE_SHIELD_CAP, p.shield + kw.amount);
  else if (kw.keyword === 'Burn') foe.burn = Math.min(KEYWORD_CAPS.Burn, foe.burn + kw.amount);
  else if (kw.keyword === 'Heal') p.hp = Math.min(BATTLE_HEALTH_CAP, p.hp + kw.amount);
  else if (kw.keyword === 'Rally') p.rally = Math.min(KEYWORD_CAPS.Rally, p.rally + 1);

  next.log.push(`${p.name} played ${card.name}; ${effect.label}; keyword ${kw.label}. ${foe.name} at ${Math.max(0, foe.hp)} health, shield ${foe.shield}.`);
  finishIfDead(next);
  return { ok: true, state: next };
}

// End the active player's turn: burn on the opponent ticks and decays, then
// the opponent becomes active with fresh energy and a refilled hand. A
// player who starts a turn with no hand and no draw pile loses by
// exhaustion, stated in the log.
export function endPvpTurn(state: PvpState): { ok: true; state: PvpState } | { ok: false; error: string } {
  if (state.winner !== null) return { ok: false, error: 'This local fight is already finished; start a new one.' };
  const next = clone(state);
  const foe = next.players[next.active === 0 ? 1 : 0];
  if (foe.burn > 0) {
    foe.hp -= foe.burn;
    next.log.push(`Burn ticked ${foe.burn} on ${foe.name}.`);
    foe.burn = Math.max(0, foe.burn - 1);
    finishIfDead(next);
    if (next.winner !== null) return { ok: true, state: next };
  }
  next.active = next.active === 0 ? 1 : 0;
  if (next.active === 0) next.turn += 1;
  const p = next.players[next.active];
  p.energy = PVP_ENERGY;
  while (p.hand.length < PVP_HAND && p.draw.length) p.hand.push(p.draw.pop() as string);
  if (!p.hand.length) {
    next.winner = next.active === 0 ? 1 : 0;
    next.log.push(`${p.name} has no cards left; ${next.players[next.winner].name} wins by exhaustion.`);
    return { ok: true, state: next };
  }
  next.log.push(`${p.name} to play; turn ${next.turn}.`);
  return { ok: true, state: next };
}

// Deterministic greedy pilot for snapshot auto-battle: play the affordable
// card with the highest printed power (ties by hand order) until none is
// affordable, then end the turn. Same state in, same moves out.
export function autoPlayPvpTurn(state: PvpState): PvpState {
  let cur = state;
  for (let guard = 0; guard < PVP_AUTO_PLAY_GUARD && cur.winner === null; guard++) {
    const me = cur.players[cur.active];
    const affordable = me.hand.filter((id) => cardById(id).cost <= me.energy);
    if (!affordable.length) break;
    const pick = affordable.reduce((best, id) => (cardById(id).power > cardById(best).power ? id : best), affordable[0]);
    const r = playPvpCard(cur, pick);
    if (!r.ok) break;
    cur = r.state;
  }
  if (cur.winner === null) {
    const ended = endPvpTurn(cur);
    if (ended.ok) cur = ended.state;
  }
  return cur;
}

export type PvpRecord = { autoWins: number; autoLosses: number; autoDraws: number; passGames: number };
export const emptyPvpRecord = (): PvpRecord => ({ autoWins: 0, autoLosses: 0, autoDraws: 0, passGames: 0 });

export function normalizePvpRecord(raw: unknown): PvpRecord {
  const base = emptyPvpRecord();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;
  const r = raw as Record<string, unknown>;
  for (const k of Object.keys(base) as (keyof PvpRecord)[]) {
    if (typeof r[k] === 'number' && Number.isFinite(r[k]) && (r[k] as number) >= 0) base[k] = Math.floor(r[k] as number);
  }
  return base;
}

// Lane 4aa: Play local PvP readiness, pure reads mirroring each
// handler gate order. Ready speaks the visible verb with exact
// standing; incomplete never speaks it. Export speaks the
// external share-sheet step, abandon speaks destructive one-tap,
// and a failed snapshot load clearing the loaded opponent is
// spoken exact. No E Points are paid for local PvP.
export interface PvpReadiness { state: 'ready' | 'incomplete'; verb: string; subject: string; detail: string; }
const pvpName = (name: string, fallback: string): string => name.trim().slice(0, PVP_NAME_MAX) || fallback;
export function startPvpReadiness(playerName: string, deck: string[], owned: Record<string, number>, opponentName: string, opponentDeck: string[], mode: PvpMode, opponentSource: string): PvpReadiness {
  const subject = mode === 'pass' ? `pass-and-play vs ${pvpName(opponentName, 'Player 2')}` : `snapshot battle vs ${pvpName(opponentName, 'Player 2')}`;
  const check = validateDeck(deck, owned);
  if (!check.legal) return { state: 'incomplete', verb: 'Start', subject, detail: `your deck is not legal yet; ${check.notes[0]} First fix: ${check.fix} Tapping now starts nothing` };
  if (!validPvpDeck(opponentDeck)) return { state: 'incomplete', verb: 'Start', subject, detail: `the opponent deck from ${opponentSource} must be ${DECK_MIN} to ${DECK_MAX} distinct known cards for local PvP; tapping now starts nothing` };
  const you = pvpName(playerName, 'Player 1');
  const foe = pvpName(opponentName, 'Player 2');
  return { state: 'ready', verb: 'Start', subject, detail: `${you} plays first with a ${deck.length} card deck against ${foe} from ${opponentSource} with ${opponentDeck.length} cards; both at ${PVP_HP} health, ${PVP_ENERGY} energy and ${PVP_HAND} cards in hand, the rest in the draw pile; ${mode === 'pass' ? 'pass-and-play on this device, hand it over between turns; a finished game adds 1 to the pass-and-play record' : 'the saved deck is piloted deterministically on this device, highest affordable power first; a finished game writes one snapshot win, loss or draw to the record'}; base card effects and capped keywords only, burn cap ${KEYWORD_CAPS.Burn}, rally cap ${KEYWORD_CAPS.Rally}, no collection bonuses; no E Points paid, so self-play cannot farm the wallet; not online PvP, online play still needs accounts and a backend; a live fight is saved on this device and resumes if you close the app` };
}
export function exportSnapshotReadiness(name: string, deck: string[], owned: Record<string, number>, codeShown: boolean): PvpReadiness {
  const subject = 'my opponent snapshot';
  const check = validateDeck(deck, owned);
  if (!check.legal) return { state: 'incomplete', verb: 'Export', subject, detail: `your deck is not legal yet; ${check.notes[0]} First fix: ${check.fix} Tapping now exports nothing and opens no share sheet` };
  return { state: 'ready', verb: 'Export', subject, detail: `opens the system share sheet outside the hub with your snapshot code, and you choose the recipient; the code carries your profile name ${pvpName(name, 'Opponent')} and your ${deck.length} card deck only, with a checksum and the export time stamped at the tap, no save progress, points or collection; ${codeShown ? 'the code shown below is replaced with a fresh copy' : 'the code is also shown below'} to copy manually if the share sheet does not open; another player pastes it in their app to fight your deck locally; sharing starts no fight and promises nothing` };
}
export function loadSnapshotReadiness(input: string, currentName: string | null): PvpReadiness {
  const subject = 'opponent snapshot';
  const clears = currentName ? `the loaded opponent ${currentName} is cleared and its start buttons go with it` : 'no opponent is loaded, so none stands after the tap';
  if (!input.trim()) return { state: 'incomplete', verb: 'Load', subject, detail: `nothing pasted yet; paste an opponent snapshot code first; tapping now loads nothing and ${clears}` };
  const r = decodeSnapshot(input);
  if (!r.ok) return { state: 'incomplete', verb: 'Load', subject, detail: `${input.length} characters pasted, not echoed back; ${r.error} Tapping now loads nothing and ${clears}` };
  return { state: 'ready', verb: 'Load', subject, detail: `${r.snapshot.name} with ${r.snapshot.deck.length} cards, exported ${r.snapshot.exportedAt ? r.snapshot.exportedAt.slice(0, 10) : 'with no export date carried'}; ${currentName ? `replaces the loaded opponent ${currentName}` : 'first opponent snapshot loaded this session'}; the pasted code clears from the box; nothing starts and no points move on this tap, start a snapshot battle or pass-and-play against it below` };
}
export function pvpCardReadiness(state: PvpState | null, cardId: string): PvpReadiness {
  if (!state) return { state: 'incomplete', verb: 'Play', subject: 'card', detail: 'no local fight is running; start one first' };
  const me = state.players[state.active];
  const foe = state.players[state.active === 0 ? 1 : 0];
  const card = cardById(cardId);
  if (state.winner !== null) return { state: 'incomplete', verb: 'Play', subject: card.name, detail: 'this local fight is already finished; start a new one; tapping now plays nothing' };
  if (!me.hand.includes(cardId)) return { state: 'incomplete', verb: 'Play', subject: card.name, detail: `${me.name} does not hold that card in a hand of ${me.hand.length}; tapping now plays nothing` };
  if (card.cost > me.energy) return { state: 'incomplete', verb: 'Play', subject: card.name, detail: `costs ${card.cost} energy and ${me.name} holds ${me.energy}, short by ${card.cost - me.energy}; end the turn to restore energy; tapping now plays nothing and spends nothing` };
  const effect = cardEffect(card);
  const kw = cardKeyword(card);
  const outcome = effect.kind === 'shield'
    ? `gains ${effect.amount} shield toward the ${BATTLE_SHIELD_CAP} cap on top of ${me.shield}, and deals no damage`
    : effect.kind === 'heal'
      ? `heals ${effect.amount} toward the ${BATTLE_HEALTH_CAP} health cap from ${me.hp} and gains 1 energy, and deals no damage`
      : effect.kind === 'karma' && isDefense(card)
        ? `heals ${effect.amount} toward the ${BATTLE_HEALTH_CAP} health cap from ${me.hp}, and deals no damage`
        : effect.kind === 'draw'
          ? `deals ${card.power} plus ${me.rally} rally damage to ${foe.name}, shield absorbing all but ${kw.keyword === 'Pierce' ? kw.amount : 0} pierced past ${foe.shield} shield, then draws up to ${effect.amount} while the hand holds under ${BATTLE_HAND_MAX}`
          : effect.kind === 'rally'
            ? `deals ${effect.amount} plus ${me.rally} rally damage to ${foe.name}, shield absorbing all but ${kw.keyword === 'Pierce' ? kw.amount : 0} pierced, and heals 2 toward the ${BATTLE_HEALTH_CAP} cap`
            : `deals ${effect.amount} plus ${me.rally} rally damage to ${foe.name}, shield absorbing all but ${kw.keyword === 'Pierce' ? kw.amount : 0} pierced past ${foe.shield} shield`;
  return { state: 'ready', verb: 'Play', subject: card.name, detail: `for ${me.name}, ${card.type}, ${card.rarity}, ${card.realm}, power ${card.power}, cost ${card.cost} of ${me.energy} energy, leaving ${me.energy - card.cost}; ${outcome}; keyword ${kw.label} capped; standing turn ${state.turn}, ${me.name} health ${me.hp}, shield ${me.shield}, burn ${me.burn}, rally ${me.rally} of ${KEYWORD_CAPS.Rally}, hand ${me.hand.length}, draw ${me.draw.length}; ${foe.name} health ${foe.hp}, shield ${foe.shield}, burn ${foe.burn}, rally ${foe.rally}; base effects only, no collection bonuses and no E Points paid${state.mode === 'pass' ? '; pass the device at end of turn' : ''}` };
}
export function pvpEndTurnReadiness(state: PvpState | null): PvpReadiness {
  if (!state) return { state: 'incomplete', verb: 'End', subject: 'turn', detail: 'no local fight is running; nothing to end' };
  const me = state.players[state.active];
  const foe = state.players[state.active === 0 ? 1 : 0];
  const subject = `turn; ${me.name}`;
  if (state.winner !== null) return { state: 'incomplete', verb: 'End', subject, detail: 'this local fight is already finished; start a new one; tapping now changes nothing' };
  if (foe.burn > 0 && foe.burn >= foe.hp) {
    return { state: 'ready', verb: 'End', subject, detail: `burn ticks ${foe.burn} on ${foe.name} at ${foe.hp} health and finishes the fight before ${foe.name} plays; ${me.name} wins and the record writes once; no E Points paid` };
  }
  const nextTurn = state.active === 1 ? state.turn + 1 : state.turn;
  const refill = Math.min(Math.max(0, PVP_HAND - foe.hand.length), foe.draw.length);
  const exhausted = foe.hand.length + foe.draw.length === 0;
  const autoNote = state.mode === 'auto' && state.active === 0 && !exhausted
    ? `; the snapshot opponent then auto-plays its affordable cards, highest printed power first, and ends its turn before control returns to you`
    : state.mode === 'pass' ? '; pass the device to the next player' : '';
  return { state: 'ready', verb: 'End', subject, detail: `${foe.burn > 0 ? `burn ticks ${foe.burn} on ${foe.name} first, ${foe.hp} to ${foe.hp - foe.burn} health, then decays to ${Math.max(0, foe.burn - 1)}; ` : `no burn standing on ${foe.name}; `}${exhausted ? `${foe.name} has no cards left in hand or draw pile and loses by exhaustion, the record writes once` : `${foe.name} opens turn ${nextTurn} at ${PVP_ENERGY} energy with the hand refilled by up to ${refill} toward ${PVP_HAND} from ${foe.draw.length} in the draw pile`}${autoNote}; no E Points paid, standing health ${me.name} ${me.hp}, ${foe.name} ${foe.hp} at this read` };
}
export function abandonPvpReadiness(state: PvpState | null): PvpReadiness {
  if (!state) return { state: 'incomplete', verb: 'Abandon', subject: 'local fight', detail: 'no local fight is standing; nothing to abandon' };
  const [a, b] = state.players;
  const standing = state.winner === null
    ? `the unfinished turn ${state.turn} fight between ${a.name} at ${Math.max(0, a.hp)} health and ${b.name} at ${Math.max(0, b.hp)} health is discarded and no record is written for it`
    : `the finished board clears, ${state.winner === 'draw' ? 'the draw' : `${state.players[state.winner].name} the win`} already written to the record stands and is not written again`;
  return { state: 'ready', verb: 'Abandon', subject: 'local fight', detail: `destructive and immediate on this one tap, with no confirmation step; ${standing}; no E Points move, decks and collection untouched` };
}
