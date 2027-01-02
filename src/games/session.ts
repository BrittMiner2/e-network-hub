// Session persistence for E School games (Jan 1 2027 audit).
// Before this module, ESC health/energy/room/combo and any in-progress
// Galactic AI battle or local PvP fight lived only in memory: closing the
// app silently full-healed the player (bypassing rest and dungeon health
// carry, since the dungeon itself was saved) and discarded live fights.
// These pure normalizers validate restored state from the local save so a
// corrupt or hand-edited save can never resurrect an impossible board:
// finished battles restore as null, unknown cards are dropped, and every
// number is clamped to the ranges real play can reach. Local only; this
// adds no account, cloud sync, or online play.
import { CARDS } from './galactic';
import { HOME_ROOMS, SKILLS } from './esc';
import { PvpState, validPvpDeck } from '../pvp';

const knownCard = (id: unknown): id is string =>
  typeof id === 'string' && CARDS.some((c) => c.id === id);
const cardList = (raw: unknown, cap: number): string[] =>
  Array.isArray(raw) ? raw.filter(knownCard).slice(0, cap) : [];
const num = (raw: unknown, fallback: number, lo: number, hi: number): number =>
  typeof raw === 'number' && Number.isFinite(raw)
    ? Math.min(hi, Math.max(lo, Math.round(raw)))
    : fallback;
const obj = (raw: unknown): Record<string, unknown> | null =>
  raw && typeof raw === 'object' && !Array.isArray(raw)
    ? (raw as Record<string, unknown>)
    : null;

// --- ESC vitals: health, energy, home room, xp combo, quiz buff name ---
export interface Vitals {
  hp: number;
  energy: number;
  room: string;
  combo: { skill: string; count: number };
  buff: string;
}
export const DEFAULT_VITALS: Vitals = {
  hp: 50,
  energy: 20,
  room: HOME_ROOMS[0],
  combo: { skill: '', count: 0 },
  buff: '',
};
export function normalizeVitals(raw: unknown): Vitals {
  const v = obj(raw);
  if (!v) return { ...DEFAULT_VITALS, combo: { ...DEFAULT_VITALS.combo } };
  const combo = obj(v.combo);
  const skill =
    combo && typeof combo.skill === 'string' &&
    (SKILLS as readonly string[]).includes(combo.skill)
      ? combo.skill
      : '';
  return {
    // Rest tops out near 60 plus home upgrades; 200 is a generous ceiling
    // that still rejects absurd edited saves. Health never restores at 0:
    // death respawns at RESPAWN.health in play, so 1 is the floor here.
    hp: num(v.hp, DEFAULT_VITALS.hp, 1, 200),
    energy: num(v.energy, DEFAULT_VITALS.energy, 0, 60),
    room:
      typeof v.room === 'string' && HOME_ROOMS.includes(v.room)
        ? v.room
        : HOME_ROOMS[0],
    combo: { skill, count: skill ? num(combo?.count, 0, 0, 50) : 0 },
    buff: typeof v.buff === 'string' ? v.buff.slice(0, 120) : '',
  };
}

// --- Galactic Odyssey AI battle ---
// deck is the snapshot fielded at battle start, so editing the collection
// deck mid-battle cannot change synergy or the full-deck win credit.
export interface AiBattleState {
  hp: number;
  ai: number;
  energy: number;
  hand: string[];
  draw: string[];
  turn: number;
  shield: number;
  tier: string;
  aiShield: number;
  burn: number;
  playerBurn: number;
  rally: number;
  aiRally: number;
  deck: string[];
}
export function normalizeAiBattle(raw: unknown): AiBattleState | null {
  const b = obj(raw);
  if (!b) return null;
  const hand = cardList(b.hand, 8);
  const draw = cardList(b.draw, 8);
  const hp = num(b.hp, 0, 0, 40);
  const ai = num(b.ai, 0, 0, 200);
  // A finished or exhausted battle is not resumable; victory/defeat/draw
  // already settled rewards when it ended.
  if (hp <= 0 || ai <= 0 || hand.length + draw.length === 0) return null;
  return {
    hp,
    ai,
    energy: num(b.energy, 3, 0, 12),
    hand,
    draw,
    turn: num(b.turn, 1, 1, 999),
    shield: num(b.shield, 0, 0, 60),
    tier: typeof b.tier === 'string' && b.tier ? b.tier.slice(0, 32) : 'novice',
    aiShield: num(b.aiShield, 0, 0, 60),
    burn: num(b.burn, 0, 0, 3),
    playerBurn: num(b.playerBurn, 0, 0, 3),
    rally: num(b.rally, 0, 0, 3),
    aiRally: num(b.aiRally, 0, 0, 3),
    deck: cardList(b.deck, 8),
  };
}
export function battlePlayableCards(battle: AiBattleState): string[] {
  return battle.hand.filter((id) => {
    const card = CARDS.find((c) => c.id === id);
    return card !== undefined && card.cost <= battle.energy;
  });
}
export function battleHint(battle: AiBattleState): string {
  const playable = battlePlayableCards(battle).length;
  if (playable > 0)
    return `${playable} card${playable === 1 ? '' : 's'} playable with ${battle.energy} energy; ${battle.draw.length} left in draw pile. This fight is saved on this device and resumes if you close the app.`;
  if (battle.hand.length > 0)
    return `No card in hand fits ${battle.energy} energy; end the turn to restore energy and draw. This fight is saved on this device and resumes if you close the app.`;
  return 'Hand empty; end the turn to draw. This fight is saved on this device and resumes if you close the app.';
}

// --- Resume notice ---
// A restored fight renders far down the Play lane, so on relaunch (or a
// profile switch / import) nothing at the top of E School said a live
// battle was waiting, and a finished PvP board persisted silently until
// abandoned. This pure line names the standing fight from state alone,
// so every entry path announces it the same way; '' when nothing waits.
export function resumeNotice(
  battle: AiBattleState | null,
  pvp: PvpState | null,
): string {
  const parts: string[] = [];
  if (battle) {
    const playable = battlePlayableCards(battle).length;
    parts.push(
      `Live Galactic battle waiting; turn ${battle.turn}, your health ${battle.hp} vs AI health ${battle.ai}, ${playable} card${playable === 1 ? '' : 's'} playable with ${battle.energy} energy. Resume it in the Galactic Odyssey Play lane below, or forfeit there; the streak resets and no E Points are lost.`,
    );
  }
  if (pvp) {
    const [a, b] = pvp.players;
    if (pvp.winner === null) {
      parts.push(
        `Live local PvP fight waiting; ${a.name} health ${a.hp} vs ${b.name} health ${b.hp}, turn ${pvp.turn}, ${pvp.players[pvp.active].name} to play (${pvp.mode === 'pass' ? 'pass-and-play' : 'snapshot auto-battle'}). Resume it in the Local PvP card below, or abandon it there; no record is written for an unfinished game.`,
      );
    } else {
      parts.push(
        `Finished local PvP board still standing; ${pvp.winner === 'draw' ? `${a.name} and ${b.name} drew` : `${pvp.players[pvp.winner].name} won`}. Its record was already written once and is not written again; clear it with Abandon local fight in the Local PvP card below before starting a new fight.`,
      );
    }
  }
  return parts.join(' ');
}

// --- Standing rival and attested quests (Jan 2 2027) ---
// A loaded opponent deck and an attested-but-unclaimed builder quest
// now persist like the live fights above, so relaunch names them at
// the top of E School instead of leaving them buried in their cards.
// Plain data in, one line out; '' when nothing stands.
export function standingResumeNotice(
  rival: { name: string; deck: string[] } | null,
  attested: { name: string; epoints: number }[],
): string {
  const parts: string[] = [];
  if (rival) {
    parts.push(
      `Opponent deck loaded and saved on this device; ${rival.name} with ${rival.deck.length} cards. Start a snapshot battle or pass-and-play against it in the Local PvP card below, or clear it there; no code needs pasting again.`,
    );
  }
  for (const q of attested) {
    parts.push(
      `Builder quest attested and ready to claim; ${q.name} pays +${q.epoints} E Points once per profile. Claim it in the Hagerstown Builder Quests card below; the attestation is saved on this device.`,
    );
  }
  return parts.join(' ');
}

// --- Local PvP fight (pass-and-play or snapshot auto-battle) ---
export function normalizePvpSession(raw: unknown): PvpState | null {
  const s = obj(raw);
  if (!s || !Array.isArray(s.players) || s.players.length !== 2) return null;
  const players = s.players.map((rawPlayer) => {
    const p = obj(rawPlayer);
    if (!p || !validPvpDeck(p.deck)) return null;
    return {
      name:
        typeof p.name === 'string' && p.name.trim()
          ? p.name.trim().slice(0, 40)
          : 'Player',
      deck: p.deck,
      hp: num(p.hp, 0, 0, 60),
      shield: num(p.shield, 0, 0, 60),
      burn: num(p.burn, 0, 0, 3),
      rally: num(p.rally, 0, 0, 3),
      energy: num(p.energy, 3, 0, 12),
      hand: cardList(p.hand, 8),
      draw: cardList(p.draw, 8),
    };
  });
  if (!players[0] || !players[1]) return null;
  const winner =
    s.winner === 0 || s.winner === 1 || s.winner === 'draw' ? s.winner : null;
  // An unfinished fight with a dead player is corrupt, not resumable; a
  // finished board restores as-is and never re-settles its record.
  if (winner === null && (players[0].hp <= 0 || players[1].hp <= 0)) return null;
  return {
    seed: typeof s.seed === 'string' ? s.seed.slice(0, 64) : 'local-restored',
    mode: s.mode === 'auto' ? 'auto' : 'pass',
    turn: num(s.turn, 1, 1, 999),
    active: s.active === 1 ? 1 : 0,
    players: [players[0], players[1]],
    winner,
    log: Array.isArray(s.log)
      ? s.log.filter((x): x is string => typeof x === 'string').slice(-12)
      : [],
  };
}
