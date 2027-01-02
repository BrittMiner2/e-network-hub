// Multiverse layer: every Discord mechanic ported richer, plus new immersion
// systems. Pure transitions only. One namespaced save field: `multiverse`.
// Economy rules: rewards bounded/daily/once; sinks dominate; no buy-craft-sell
// loop (bazaar/candy goods are not GE-listed, GE sell bid < house ask, fees
// burn); no gambling, pay-to-win, or prize odds; local/snapshot surfaces are
// labelled; onchain staking/NFT/ENET stay gated. E Points purchase ENET at
// 10,000:1 in the ENET ledger; nothing here converts points to tokens.
export interface Ctx { points: number; inv?: Record<string, number>; owned?: Record<string, number>; wins?: number; awaken?: Record<string, number>; counts?: Record<string, number>; now?: number; day?: string; }
export interface MResult { state: MultiverseState; pointsDelta: number; itemsDelta: Record<string, number>; note: string; ok: boolean; }
export interface Trip { id: string; minionId: string; taskId: string; startedAt: number; endsAt: number; }
export interface Order { id: string; side: 'buy' | 'sell'; item: string; qty: number; filled: number; limit: number; escrowPoints: number; escrowItems: number; placedDay: string; expiresDay: string; status: string; }
export interface Stake { id: string; amount: number; startedAt: number; unlockAt: number; claimed: boolean; }
export interface Offer { id: string; from: string; giveCard: string; wantPoints: number; wantCard: string; expiresDay: string; status: string; mine: boolean; escrowCard: string; }
export interface MultiverseState {
  seq: number; activity: number; log: string[];
  minions: { owned: Record<string, number>; trips: Trip[]; slots: number; speed: number; claimed: number };
  ge: { orders: Order[]; history: string[]; burned: number; liquidityDay: string; liquidityUsed: Record<string, number>; priceHistory: Record<string, number[]> };
  vault: { stakes: Stake[]; cycles: number };
  portfolio: { holdings: Record<string, { qty: number; cost: number }>; realized: number; trades: number };
  realm: { current: string; rep: Record<string, number>; passes: Record<string, number>; transport: Record<string, number>; questDay: string; aetheria: boolean; visits: number };
  faction: { id: string; rep: number; lastSwitchDay: string; questDay: string };
  alliance: { name: string; members: string[]; contributed: number; claimedTiers: number[]; weeklyKey: string; weeklyClaimed: boolean; weeklySnapshot: Record<string, number> };
  trades: { offers: Offer[]; boardDay: string; declined: string[]; completed: number };
  cardProg: Record<string, { level: number; path: string; lastPathDay: string }>;
  prestige: { capes: string[]; titles: string[]; donated: number; prestige: number; manifest: string };
  bazaar: { day: string; bought: string[] };
  candy: { stock: Record<string, number>; buff: string; buffActions: number; crafted: number };
  npc: { step: number; choices: string[]; done: boolean };
  pass: { season: string; claimed: number[] };
  facilitator: { path: string; day: string };
  eden: { solved: boolean; attemptsDay: string; attempts: number };
  dice: { day: string; rolls: number; karma: number; karmaDay: string; karmaCount: number };
  seasonal: { claimed: string[] };
  rift: { day: string; depth: number; claimedDay: string; choices: string[] };
  maps: { fragments: number; maps: number; dug: string[]; digDay: string };
  decor: { grid: string[]; owned: string[] };
  journey: { id: string; step: number; choices: string[]; done: string[] };
  arc: { key: string; step: number; choices: string[]; claimed: string[] };
  mercy: { freezes: number; usedDay: string; earned: number };
  codex: { claimed: string[] };
  bossExt: { cleared: string[] };
  craftQuests: { claimed: string[] };
  synergyQuests: { claimed: string[] };
  questBranch: { choice: string; step: number; done: boolean };
}
// Lane 4s stale-truth constants: UI copy and handlers read these, never
// a second hard-coded figure that can drift from the mechanic.
export const AETHERIA_REP_REQUIRED = 50;
export const FACTION_SWITCH_COOLDOWN_DAYS = 7;
export const CARD_EVOLVE_MIN_LEVEL = 3;
export const CARD_EVOLVE_MIN_WINS = 5;
export const CARD_REPATH_COOLDOWN_DAYS = 7;
export const EDEN_ATTEMPTS_PER_DAY = 3;
export const DECOR_GRID_CELLS = 12;
export const MAP_FRAGMENTS_PER_MAP = 3;
export const ALLIANCE_WEEKLY_GOAL = 25;
export const ALLIANCE_WEEKLY_REWARD = 200;
// Lane 4v single-source figures: handler, readiness read and spoken
// label price mercy, dice, karma, treasure, arc, card and patron
// actions from these, never a second hard-coded copy.
export const MERCY_FREEZE_CAP = 3;
export const MERCY_EARN_ACTIVITY_STEP = 50;
// Lane 4t/4u claim readiness: pure reads mirroring each claim handler, so
// spoken labels can prove ready, claimed or incomplete from source
// before they speak. A tap that cannot pay never speaks Claim.
export interface ClaimReadiness { state: 'ready' | 'claimed' | 'incomplete'; subject: string; reward?: number; detail: string; }
export const emptyMultiverse = (): MultiverseState => ({
  seq: 1, activity: 0, log: [],
  minions: { owned: {}, trips: [], slots: 1, speed: 0, claimed: 0 },
  ge: { orders: [], history: [], burned: 0, liquidityDay: '', liquidityUsed: {}, priceHistory: {} },
  vault: { stakes: [], cycles: 0 },
  portfolio: { holdings: {}, realized: 0, trades: 0 },
  realm: { current: 'Celestial Nexus', rep: {}, passes: {}, transport: {}, questDay: '', aetheria: false, visits: 0 },
  faction: { id: '', rep: 0, lastSwitchDay: '', questDay: '' },
  alliance: { name: '', members: [], contributed: 0, claimedTiers: [], weeklyKey: '', weeklyClaimed: false, weeklySnapshot: {} },
  trades: { offers: [], boardDay: '', declined: [], completed: 0 },
  cardProg: {},
  prestige: { capes: [], titles: [], donated: 0, prestige: 0, manifest: '' },
  bazaar: { day: '', bought: [] },
  candy: { stock: {}, buff: '', buffActions: 0, crafted: 0 },
  npc: { step: 0, choices: [], done: false },
  pass: { season: '', claimed: [] },
  facilitator: { path: '', day: '' },
  eden: { solved: false, attemptsDay: '', attempts: 0 },
  dice: { day: '', rolls: 0, karma: 0, karmaDay: '', karmaCount: 0 },
  seasonal: { claimed: [] },
  rift: { day: '', depth: 0, claimedDay: '', choices: [] },
  maps: { fragments: 0, maps: 0, dug: [], digDay: '' },
  decor: { grid: Array(DECOR_GRID_CELLS).fill(''), owned: [] },
  journey: { id: '', step: 0, choices: [], done: [] },
  arc: { key: '', step: 0, choices: [], claimed: [] },
  mercy: { freezes: 1, usedDay: '', earned: 0 },
  codex: { claimed: [] }, bossExt: { cleared: [] }, craftQuests: { claimed: [] }, synergyQuests: { claimed: [] },
  questBranch: { choice: '', step: 0, done: false },
});
const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const num = (v: unknown, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const str = (v: unknown, d = '') => (typeof v === 'string' ? v : d);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const strArr = (v: unknown) => arr(v).filter((x): x is string => typeof x === 'string');
const numRec = (v: unknown): Record<string, number> => { const o: Record<string, number> = {}; if (isObj(v)) for (const [k, x] of Object.entries(v)) if (typeof x === 'number' && Number.isFinite(x)) o[k] = x; return o; };
export function normalizeMultiverse(raw: unknown): MultiverseState {
  const s = emptyMultiverse(); if (!isObj(raw)) return s;
  s.seq = Math.max(1, Math.floor(num(raw.seq, 1))); s.activity = Math.max(0, num(raw.activity)); s.log = strArr(raw.log).slice(-30);
  const m = isObj(raw.minions) ? raw.minions : {}; s.minions.owned = numRec(m.owned); s.minions.slots = Math.min(6, Math.max(1, Math.floor(num(m.slots, 1)))); s.minions.speed = Math.min(5, Math.max(0, Math.floor(num(m.speed)))); s.minions.claimed = Math.max(0, num(m.claimed));
  s.minions.trips = arr(m.trips).filter(isObj).map((t) => ({ id: str(t.id), minionId: str(t.minionId), taskId: str(t.taskId), startedAt: num(t.startedAt), endsAt: num(t.endsAt) })).filter((t) => t.id && t.endsAt > 0).slice(0, 12);
  const g = isObj(raw.ge) ? raw.ge : {}; s.ge.burned = Math.max(0, num(g.burned)); s.ge.history = strArr(g.history).slice(-40); s.ge.liquidityDay = str(g.liquidityDay); s.ge.liquidityUsed = numRec(g.liquidityUsed);
  if (isObj(g.priceHistory)) for (const [k, v] of Object.entries(g.priceHistory)) s.ge.priceHistory[k] = arr(v).filter((x): x is number => typeof x === 'number' && Number.isFinite(x)).slice(-14);
  s.ge.orders = arr(g.orders).filter(isObj).map((o) => ({ id: str(o.id), side: o.side === 'sell' ? 'sell' as const : 'buy' as const, item: str(o.item), qty: Math.max(0, num(o.qty)), filled: Math.max(0, num(o.filled)), limit: Math.max(0, num(o.limit)), escrowPoints: Math.max(0, num(o.escrowPoints)), escrowItems: Math.max(0, num(o.escrowItems)), placedDay: str(o.placedDay), expiresDay: str(o.expiresDay), status: str(o.status, 'open') })).filter((o) => o.id && o.item).slice(0, 60);
  const v = isObj(raw.vault) ? raw.vault : {}; s.vault.cycles = Math.max(0, num(v.cycles));
  s.vault.stakes = arr(v.stakes).filter(isObj).map((x) => ({ id: str(x.id), amount: Math.max(0, num(x.amount)), startedAt: num(x.startedAt), unlockAt: num(x.unlockAt), claimed: x.claimed === true })).filter((x) => x.id && x.amount > 0).slice(0, 40);
  const p = isObj(raw.portfolio) ? raw.portfolio : {}; s.portfolio.realized = num(p.realized); s.portfolio.trades = Math.max(0, num(p.trades));
  if (isObj(p.holdings)) for (const [k, x] of Object.entries(p.holdings)) if (isObj(x) && num(x.qty) > 0) s.portfolio.holdings[k] = { qty: num(x.qty), cost: Math.max(0, num(x.cost)) };
  const r = isObj(raw.realm) ? raw.realm : {}; s.realm.current = str(r.current, s.realm.current); s.realm.rep = numRec(r.rep); s.realm.passes = numRec(r.passes); s.realm.transport = numRec(r.transport); s.realm.questDay = str(r.questDay); s.realm.aetheria = r.aetheria === true; s.realm.visits = Math.max(0, num(r.visits));
  const f = isObj(raw.faction) ? raw.faction : {}; s.faction = { id: str(f.id), rep: Math.max(0, num(f.rep)), lastSwitchDay: str(f.lastSwitchDay), questDay: str(f.questDay) };
  const a = isObj(raw.alliance) ? raw.alliance : {}; s.alliance = { name: str(a.name), members: strArr(a.members).slice(0, ALLIANCE_MEMBER_CAP), contributed: Math.max(0, num(a.contributed)), claimedTiers: arr(a.claimedTiers).filter((x): x is number => typeof x === 'number'), weeklyKey: str(a.weeklyKey), weeklyClaimed: a.weeklyClaimed === true, weeklySnapshot: numRec(a.weeklySnapshot) };
  const t = isObj(raw.trades) ? raw.trades : {}; s.trades.boardDay = str(t.boardDay); s.trades.declined = strArr(t.declined); s.trades.completed = Math.max(0, num(t.completed));
  s.trades.offers = arr(t.offers).filter(isObj).map((o) => ({ id: str(o.id), from: str(o.from), giveCard: str(o.giveCard), wantPoints: Math.max(0, num(o.wantPoints)), wantCard: str(o.wantCard), expiresDay: str(o.expiresDay), status: str(o.status, 'open'), mine: o.mine === true, escrowCard: str(o.escrowCard) })).filter((o) => o.id).slice(0, 40);
  if (isObj(raw.cardProg)) for (const [k, x] of Object.entries(raw.cardProg)) if (isObj(x)) s.cardProg[k] = { level: Math.min(5, Math.max(0, Math.floor(num(x.level)))), path: str(x.path), lastPathDay: str(x.lastPathDay) };
  const pr = isObj(raw.prestige) ? raw.prestige : {}; s.prestige = { capes: strArr(pr.capes), titles: strArr(pr.titles), donated: Math.max(0, num(pr.donated)), prestige: Math.max(0, num(pr.prestige)), manifest: str(pr.manifest) };
  const bz = isObj(raw.bazaar) ? raw.bazaar : {}; s.bazaar = { day: str(bz.day), bought: strArr(bz.bought) };
  const cd = isObj(raw.candy) ? raw.candy : {}; s.candy = { stock: numRec(cd.stock), buff: str(cd.buff), buffActions: Math.max(0, num(cd.buffActions)), crafted: Math.max(0, num(cd.crafted)) };
  const np = isObj(raw.npc) ? raw.npc : {}; s.npc = { step: Math.max(0, Math.floor(num(np.step))), choices: strArr(np.choices), done: np.done === true };
  const ps = isObj(raw.pass) ? raw.pass : {}; s.pass = { season: str(ps.season), claimed: arr(ps.claimed).filter((x): x is number => typeof x === 'number') };
  const fc = isObj(raw.facilitator) ? raw.facilitator : {}; s.facilitator = { path: str(fc.path), day: str(fc.day) };
  const ed = isObj(raw.eden) ? raw.eden : {}; s.eden = { solved: ed.solved === true, attemptsDay: str(ed.attemptsDay), attempts: Math.max(0, num(ed.attempts)) };
  const di = isObj(raw.dice) ? raw.dice : {}; s.dice = { day: str(di.day), rolls: Math.max(0, num(di.rolls)), karma: num(di.karma), karmaDay: str(di.karmaDay), karmaCount: Math.max(0, num(di.karmaCount)) };
  const se = isObj(raw.seasonal) ? raw.seasonal : {}; s.seasonal.claimed = strArr(se.claimed);
  const rf = isObj(raw.rift) ? raw.rift : {}; s.rift = { day: str(rf.day), depth: Math.max(0, Math.floor(num(rf.depth))), claimedDay: str(rf.claimedDay), choices: strArr(rf.choices) };
  const mp = isObj(raw.maps) ? raw.maps : {}; s.maps = { fragments: Math.max(0, Math.floor(num(mp.fragments))), maps: Math.max(0, Math.floor(num(mp.maps))), dug: strArr(mp.dug), digDay: str(mp.digDay) };
  const dc = isObj(raw.decor) ? raw.decor : {}; const grid = strArr(dc.grid); s.decor = { grid: Array.from({ length: 12 }, (_, i) => grid[i] ?? ''), owned: strArr(dc.owned) };
  const jn = isObj(raw.journey) ? raw.journey : {}; s.journey = { id: str(jn.id), step: Math.max(0, Math.floor(num(jn.step))), choices: strArr(jn.choices), done: strArr(jn.done) };
  const ar = isObj(raw.arc) ? raw.arc : {}; s.arc = { key: str(ar.key), step: Math.max(0, Math.floor(num(ar.step))), choices: strArr(ar.choices), claimed: strArr(ar.claimed) };
  const me = isObj(raw.mercy) ? raw.mercy : {}; s.mercy = { freezes: Math.min(MERCY_FREEZE_CAP, Math.max(0, Math.floor(num(me.freezes, 1)))), usedDay: str(me.usedDay), earned: Math.max(0, num(me.earned)) };
  const cx = isObj(raw.codex) ? raw.codex : {}; s.codex.claimed = strArr(cx.claimed);
  const bx = isObj(raw.bossExt) ? raw.bossExt : {}; s.bossExt.cleared = strArr(bx.cleared);
  const cq = isObj(raw.craftQuests) ? raw.craftQuests : {}; s.craftQuests.claimed = strArr(cq.claimed);
  const sq = isObj(raw.synergyQuests) ? raw.synergyQuests : {}; s.synergyQuests.claimed = strArr(sq.claimed);
  const qb = isObj(raw.questBranch) ? raw.questBranch : {}; s.questBranch = { choice: str(qb.choice), step: Math.max(0, Math.floor(num(qb.step))), done: qb.done === true };
  return s;
}
// --- helpers ---
export const dayOf = (now = Date.now()) => new Date(now).toISOString().slice(0, 10);
export const addDays = (day: string, n: number) => { const d = new Date(day + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const daysDiff = (a: string, b: string) => Math.round((Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 86400000);
export const hashSeed = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
const clone = (s: MultiverseState): MultiverseState => JSON.parse(JSON.stringify(s)) as MultiverseState;
const ctxDay = (c: Ctx) => c.day ?? dayOf(c.now);
const ctxNow = (c: Ctx) => c.now ?? Date.now();
function done(s: MultiverseState, note: string, pointsDelta = 0, itemsDelta: Record<string, number> = {}, activity = 1): MResult {
  s.activity += activity; s.log = [...s.log, note].slice(-30);
  return { state: s, pointsDelta: Math.round(pointsDelta), itemsDelta, note, ok: true };
}
const fail = (s: MultiverseState, note: string): MResult => ({ state: s, pointsDelta: 0, itemsDelta: {}, note, ok: false });
const afford = (c: Ctx, cost: number) => c.points >= cost;
const haveItem = (c: Ctx, item: string, n: number) => (c.inv?.[item] ?? 0) >= n;

// --- 1 Minions ---
export const MINIONS = [
  { id: 'brine-squire', name: 'Brine Squire', cost: 300, power: 1, note: 'Kills brine rats, cooks pike, runs errands.' },
  { id: 'ember-imp', name: 'Ember Imp', cost: 750, power: 2, note: 'Faster trips, hotter loot.' },
  { id: 'tide-warden', name: 'Tide Warden', cost: 1500, power: 3, note: 'Deep-water specialist.' },
  { id: 'aether-herald', name: 'Aether Herald', cost: 3200, power: 5, note: 'Walks between realms for you.' },
];
export const MINION_TASKS = [
  { id: 'kill-brine-rat', name: 'Kill brine rats', kind: 'kill', minutes: 30, cost: 20, rewardItem: 'Rat Tail Charm', rewardQty: 1, rewardPoints: 15 },
  { id: 'cook-pike', name: 'Cook golden pike', kind: 'cook', minutes: 30, cost: 15, rewardItem: 'Cooked Pike', rewardQty: 2, rewardPoints: 10 },
  { id: 'gather-herbs', name: 'Gather verdant herbs', kind: 'gather', minutes: 45, cost: 20, rewardItem: 'Verdant Herb Bundle', rewardQty: 3, rewardPoints: 0 },
  { id: 'fish-pond', name: 'Fish the hearth pond', kind: 'fish', minutes: 45, cost: 20, rewardItem: 'Golden Pike', rewardQty: 2, rewardPoints: 0 },
  { id: 'mine-ore', name: 'Mine E ore', kind: 'gather', minutes: 60, cost: 30, rewardItem: 'E Ore', rewardQty: 3, rewardPoints: 0 },
  { id: 'realm-run', name: 'Realm courier run', kind: 'gather', minutes: 90, cost: 50, rewardItem: 'Aether Catalyst', rewardQty: 2, rewardPoints: 25 },
];
export function buyMinion(s0: MultiverseState, c: Ctx, id: string): MResult {
  const def = MINIONS.find((x) => x.id === id); if (!def) return fail(s0, 'Unknown minion.');
  if ((s0.minions.owned[id] ?? 0) >= 3) return fail(s0, `${def.name} capped at 3 owned.`);
  if (!afford(c, def.cost)) return fail(s0, `Buying ${def.name} needs ${def.cost} E Points.`);
  const s = clone(s0); s.minions.owned[id] = (s.minions.owned[id] ?? 0) + 1;
  return done(s, `${def.name} joined your household (${s.minions.owned[id]} owned). Send it on timed trips; offline time counts.`, -def.cost);
}
export function sendMinion(s0: MultiverseState, c: Ctx, minionId: string, taskId: string): MResult {
  const def = MINIONS.find((x) => x.id === minionId); const task = MINION_TASKS.find((x) => x.id === taskId);
  if (!def || !task) return fail(s0, 'Unknown minion or task.');
  const busy = s0.minions.trips.filter((t) => t.minionId === minionId).length;
  if ((s0.minions.owned[minionId] ?? 0) <= busy) return fail(s0, `No idle ${def.name}; buy another or wait for a trip to return.`);
  if (s0.minions.trips.length >= s0.minions.slots) return fail(s0, `All ${s0.minions.slots} trip slots busy; upgrade slots or claim a return.`);
  if (!afford(c, task.cost)) return fail(s0, `Trip supplies cost ${task.cost} E Points.`);
  const s = clone(s0); const now = ctxNow(c);
  const minutes = Math.max(5, Math.round(task.minutes / (1 + 0.15 * s.minions.speed + 0.1 * (def.power - 1))));
  s.minions.trips.push({ id: `trip-${s.seq++}`, minionId, taskId, startedAt: now, endsAt: now + minutes * 60000 });
  return done(s, `${def.name} dispatched: ${task.name}, back in about ${minutes} minutes. Closing the app does not pause the road.`, -task.cost);
}
export function claimMinion(s0: MultiverseState, c: Ctx, tripId: string): MResult {
  const trip = s0.minions.trips.find((t) => t.id === tripId); if (!trip) return fail(s0, 'That trip is not on the board.');
  const now = ctxNow(c);
  if (now < trip.endsAt) return fail(s0, `Still travelling; returns in ${Math.ceil((trip.endsAt - now) / 60000)} minutes. Offline elapsed time is respected.`);
  const task = MINION_TASKS.find((x) => x.id === trip.taskId); if (!task) return fail(s0, 'Unknown task.');
  const def = MINIONS.find((x) => x.id === trip.minionId);
  const qty = task.rewardQty + Math.floor(((def?.power ?? 1) - 1) / 2);
  const s = clone(s0); s.minions.trips = s.minions.trips.filter((t) => t.id !== tripId); s.minions.claimed++;
  const frag = s.minions.claimed % 4 === 0 ? 1 : 0; s.maps.fragments += frag;
  return done(s, `${def?.name ?? 'Minion'} returned from ${task.name}: +${qty} ${task.rewardItem}${task.rewardPoints ? `, +${task.rewardPoints} E Points` : ''}${frag ? ', +1 treasure map fragment' : ''}.`, task.rewardPoints, { [task.rewardItem]: qty }, 2);
}
export function cancelMinion(s0: MultiverseState, _c: Ctx, tripId: string): MResult {
  if (!s0.minions.trips.some((t) => t.id === tripId)) return fail(s0, 'That trip is not on the board.');
  const s = clone(s0); s.minions.trips = s.minions.trips.filter((t) => t.id !== tripId);
  return done(s, 'Trip recalled; supplies already spent are not refunded (sink).', 0, {}, 0);
}
export function upgradeMinions(s0: MultiverseState, c: Ctx, kind: 'slots' | 'speed'): MResult {
  const s = clone(s0);
  if (kind === 'slots') { if (s.minions.slots >= 6) return fail(s0, 'Trip slots capped at 6.'); const cost = 400 * s.minions.slots; if (!afford(c, cost)) return fail(s0, `Next trip slot costs ${cost} E Points.`); s.minions.slots++; return done(s, `Trip slots now ${s.minions.slots}; more of the household on the road at once.`, -cost); }
  if (s.minions.speed >= 5) return fail(s0, 'Minion speed capped at level 5.');
  const cost = 350 * (s.minions.speed + 1); if (!afford(c, cost)) return fail(s0, `Speed level ${s.minions.speed + 1} costs ${cost} E Points.`);
  s.minions.speed++; return done(s, `Minion speed level ${s.minions.speed}; every trip runs shorter.`, -cost);
}

// --- 2 Grand Exchange order book vs labelled house liquidity ---
export const GE_ITEMS = [
  { item: 'E Ore', base: 40 }, { item: 'Verdant Herb Bundle', base: 35 }, { item: 'Aether Catalyst', base: 65 },
  { item: 'Gilded Bar', base: 95 }, // max house bid 88 < shop 90: no risk-free shop-to-GE arbitrage
   { item: 'Golden Pike', base: 25 }, { item: 'Cut Dawn Gem', base: 120 },
  { item: 'Blank Rune Stone', base: 45 }, { item: 'Rat Tail Charm', base: 30 },
];
export const GE_FEE_PCT = 1; export const GE_DAILY_LIQUIDITY = 6; export const GE_EXPIRY_DAYS = 3;
export const housePrice = (item: string, day: string) => { const def = GE_ITEMS.find((x) => x.item === item); if (!def) return 0; return Math.max(1, Math.round(def.base * (0.9 + 0.2 * hashSeed(item + '@' + day)))); };
export const houseBid = (item: string, day: string) => Math.max(1, Math.floor(housePrice(item, day) * 0.85));
export function geSparkline(s: MultiverseState, item: string, day: string): number[] {
  const past = s.ge.priceHistory[item] ?? [];
  const seeded = Array.from({ length: 7 }, (_, i) => housePrice(item, addDays(day, i - 6)));
  return [...seeded, ...past].slice(-14);
}
export function placeOrder(s0: MultiverseState, c: Ctx, side: 'buy' | 'sell', item: string, qty: number, limit: number): MResult {
  const day = ctxDay(c); qty = Math.floor(qty); limit = Math.floor(limit);
  if (!GE_ITEMS.some((x) => x.item === item)) return fail(s0, 'That item is not GE-listed; bazaar and candy goods never enter the book (no buy-craft-sell loop).');
  if (qty < 1 || qty > 20) return fail(s0, 'Order quantity must be 1 to 20.');
  if (limit < 1) return fail(s0, 'Limit price must be at least 1 E Point.');
  if (s0.ge.orders.filter((o) => o.status === 'open').length >= 10) return fail(s0, 'Order book capped at 10 open orders.');
  const s = clone(s0);
  if (s.ge.liquidityDay !== day) { s.ge.liquidityDay = day; s.ge.liquidityUsed = {}; }
  const ask = housePrice(item, day); const bid = houseBid(item, day);
  const liqLeft = GE_DAILY_LIQUIDITY - (s.ge.liquidityUsed[item] ?? 0);
  let fill = 0; let pointsDelta = 0; const itemsDelta: Record<string, number> = {}; let fee = 0;
  if (side === 'buy') {
    const escrow = qty * limit; if (!afford(c, escrow)) return fail(s0, `Buy escrow needs ${escrow} E Points (${qty} x limit ${limit}).`);
    if (limit >= ask && liqLeft > 0) fill = Math.min(qty, liqLeft);
    const fillCost = fill * ask; fee = Math.ceil(fillCost * GE_FEE_PCT / 100);
    const remainingEscrow = (qty - fill) * limit;
    pointsDelta = -(fillCost + fee + remainingEscrow);
    if (fill > 0) itemsDelta[item] = fill;
    s.ge.orders.push({ id: `ge-${s.seq++}`, side, item, qty, filled: fill, limit, escrowPoints: remainingEscrow, escrowItems: 0, placedDay: day, expiresDay: addDays(day, GE_EXPIRY_DAYS), status: fill === qty ? 'filled' : 'open' });
  } else {
    if (!haveItem(c, item, qty)) return fail(s0, `Sell escrow needs ${qty} ${item} in inventory.`);
    if (limit <= bid && liqLeft > 0) fill = Math.min(qty, liqLeft);
    const gross = fill * bid; fee = Math.ceil(gross * GE_FEE_PCT / 100);
    pointsDelta = gross - fee; itemsDelta[item] = -qty;
    s.ge.orders.push({ id: `ge-${s.seq++}`, side, item, qty, filled: fill, limit, escrowPoints: 0, escrowItems: qty - fill, placedDay: day, expiresDay: addDays(day, GE_EXPIRY_DAYS), status: fill === qty ? 'filled' : 'open' });
  }
  if (fill > 0) { s.ge.liquidityUsed[item] = (s.ge.liquidityUsed[item] ?? 0) + fill; s.ge.burned += fee; }
  s.ge.priceHistory[item] = [...(s.ge.priceHistory[item] ?? []), ask].slice(-14);
  const note = `GE ${side} ${qty} ${item} @ limit ${limit} vs labelled house liquidity (ask ${ask}, bid ${bid}, ${day}); filled ${fill}/${qty}${fill < qty ? ', remainder escrowed in the book' : ''}${fee ? `, ${GE_FEE_PCT}% fee ${fee} burned` : ''}. House liquidity is the counterparty; no fake players.`;
  s.ge.history = [...s.ge.history, note].slice(-40);
  return done(s, note, pointsDelta, itemsDelta, 1);
}
export function settleOrders(s0: MultiverseState, c: Ctx): MResult {
  const day = ctxDay(c); const s = clone(s0);
  if (s.ge.liquidityDay !== day) { s.ge.liquidityDay = day; s.ge.liquidityUsed = {}; }
  let pointsDelta = 0; const itemsDelta: Record<string, number> = {}; const notes: string[] = [];
  for (const o of s.ge.orders) {
    if (o.status !== 'open') continue;
    if (day > o.expiresDay) {
      o.status = 'expired'; pointsDelta += o.escrowPoints; if (o.escrowItems > 0) itemsDelta[o.item] = (itemsDelta[o.item] ?? 0) + o.escrowItems;
      notes.push(`${o.id} expired; escrow refunded (${o.escrowPoints} pts${o.escrowItems ? `, ${o.escrowItems} ${o.item}` : ''})`); o.escrowPoints = 0; o.escrowItems = 0; continue;
    }
    const ask = housePrice(o.item, day); const bid = houseBid(o.item, day);
    const liqLeft = GE_DAILY_LIQUIDITY - (s.ge.liquidityUsed[o.item] ?? 0);
    const remaining = o.qty - o.filled;
    let fill = 0;
    if (o.side === 'buy' && o.limit >= ask) fill = Math.min(remaining, liqLeft);
    if (o.side === 'sell' && o.limit <= bid) fill = Math.min(remaining, liqLeft);
    if (fill <= 0) continue;
    if (o.side === 'buy') {
      const cost = fill * ask; const fee = Math.ceil(cost * GE_FEE_PCT / 100);
      const escrowRelease = fill * o.limit; const refund = escrowRelease - cost - fee;
      o.escrowPoints -= escrowRelease; pointsDelta += refund; itemsDelta[o.item] = (itemsDelta[o.item] ?? 0) + fill; s.ge.burned += fee;
      notes.push(`${o.id} filled ${fill} ${o.item} @ house ask ${ask}; fee ${fee} burned, ${refund} escrow refunded`);
    } else {
      const gross = fill * bid; const fee = Math.ceil(gross * GE_FEE_PCT / 100);
      o.escrowItems -= fill; pointsDelta += gross - fee; s.ge.burned += fee;
      notes.push(`${o.id} sold ${fill} ${o.item} @ house bid ${bid}; fee ${fee} burned`);
    }
    o.filled += fill; s.ge.liquidityUsed[o.item] = (s.ge.liquidityUsed[o.item] ?? 0) + fill;
    if (o.filled >= o.qty) o.status = 'filled';
  }
  if (!notes.length) return fail(s0, 'No open order crossed house liquidity today and none expired; escrow stays in the book.');
  const note = 'GE settlement: ' + notes.join('; ') + '.';
  s.ge.history = [...s.ge.history, note].slice(-40);
  return done(s, note, pointsDelta, itemsDelta, 1);
}
export function cancelOrder(s0: MultiverseState, _c: Ctx, id: string): MResult {
  const s = clone(s0); const o = s.ge.orders.find((x) => x.id === id && x.status === 'open');
  if (!o) return fail(s0, 'That order is not open.');
  o.status = 'cancelled'; const pd = o.escrowPoints; const items: Record<string, number> = o.escrowItems > 0 ? { [o.item]: o.escrowItems } : {};
  o.escrowPoints = 0; o.escrowItems = 0;
  return done(s, `Order ${id} cancelled; escrow refunded in full.`, pd, items, 0);
}
export function settleOrdersReadiness(s0: MultiverseState, c: Ctx): ClaimReadiness {
  const day = ctxDay(c);
  const subject = 'order book against today house liquidity';
  const open = s0.ge.orders.filter((o) => o.status === 'open');
  if (!open.length) return { state: 'incomplete', subject, detail: 'no open orders; place a limit buy or sell first, escrow holds points or items until a cross or expiry' };
  // Mirror settleOrders exactly: stale-day liquidity resets, expiry is
  // read before the cross, and daily liquidity is spent in book order,
  // so a later order can read uncrossed only because an earlier one
  // drank the pool. Exact fill proceeds are never spoken ahead of the
  // tap; counts, quantities and escrow standing only.
  const used: Record<string, number> = s0.ge.liquidityDay === day ? { ...s0.ge.liquidityUsed } : {};
  let expired = 0; let expiredPoints = 0; const expiredItems: Record<string, number> = {};
  let fillOrders = 0; let fillQty = 0;
  for (const o of open) {
    if (day > o.expiresDay) { expired++; expiredPoints += o.escrowPoints; if (o.escrowItems > 0) expiredItems[o.item] = (expiredItems[o.item] ?? 0) + o.escrowItems; continue; }
    const ask = housePrice(o.item, day); const bid = houseBid(o.item, day);
    const liqLeft = GE_DAILY_LIQUIDITY - (used[o.item] ?? 0);
    const remaining = o.qty - o.filled;
    let fill = 0;
    if (o.side === 'buy' && o.limit >= ask) fill = Math.min(remaining, liqLeft);
    if (o.side === 'sell' && o.limit <= bid) fill = Math.min(remaining, liqLeft);
    if (fill <= 0) continue;
    fillOrders++; fillQty += fill; used[o.item] = (used[o.item] ?? 0) + fill;
  }
  if (!expired && !fillOrders) {
    const escrowPoints = open.reduce((n, o) => n + o.escrowPoints, 0);
    const escrowItems = open.reduce((n, o) => n + o.escrowItems, 0);
    const earliest = open.map((o) => o.expiresDay).sort()[0];
    return { state: 'incomplete', subject, detail: `${open.length} open order${open.length === 1 ? '' : 's'}, none crosses today house liquidity and none expired; escrow ${escrowPoints} E Points${escrowItems ? ` and ${escrowItems} item${escrowItems === 1 ? '' : 's'}` : ''} stays in the book, earliest expiry ${earliest}` };
  }
  const parts: string[] = [];
  if (fillOrders) parts.push(`fills ${fillQty} unit${fillQty === 1 ? '' : 's'} across ${fillOrders} order${fillOrders === 1 ? '' : 's'} at today house ask or bid, ${GE_FEE_PCT}% fee burns`);
  if (expired) {
    const items = Object.entries(expiredItems).map(([item, n]) => `${n} ${item}`).join(', ');
    parts.push(`${expired} expired order${expired === 1 ? '' : 's'} refund${expired === 1 ? 's' : ''} escrow (${expiredPoints} E Points${items ? `, ${items}` : ''})`);
  }
  const resting = open.length - expired - fillOrders;
  if (resting > 0) parts.push(`${resting} order${resting === 1 ? '' : 's'} stay${resting === 1 ? 's' : ''} open in the book`);
  return { state: 'ready', subject, detail: `${open.length} open order${open.length === 1 ? '' : 's'}; ${parts.join('; ')}; house liquidity is the counterparty, no fake players` };
}

// --- 3 In-game staking vault ---
export const VAULT_LOCK_DAYS = 7; export const VAULT_BONUS_PCT = 0.5;
export function stakePoints(s0: MultiverseState, c: Ctx, amount: number): MResult {
  amount = Math.floor(amount);
  if (amount < 100 || amount > 100000) return fail(s0, 'Stake must be 100 to 100,000 E Points.');
  if (!afford(c, amount)) return fail(s0, `Staking needs ${amount} E Points.`);
  const s = clone(s0); const now = ctxNow(c);
  s.vault.stakes.push({ id: `stake-${s.seq++}`, amount, startedAt: now, unlockAt: now + VAULT_LOCK_DAYS * 86400000, claimed: false });
  return done(s, `Staked ${amount} E Points in-game for ${VAULT_LOCK_DAYS} days (+${VAULT_BONUS_PCT}% on claim). In-game only; onchain staking stays gated behind deployment, audit and your signature.`, -amount);
}
export function claimStake(s0: MultiverseState, c: Ctx, id: string): MResult {
  const s = clone(s0); const st = s.vault.stakes.find((x) => x.id === id && !x.claimed);
  if (!st) return fail(s0, 'That stake is not open.');
  if (ctxNow(c) < st.unlockAt) return fail(s0, `Vault locked until ${new Date(st.unlockAt).toISOString().slice(0, 10)}; ${VAULT_LOCK_DAYS}-day lock is real, no early exit.`);
  st.claimed = true; s.vault.cycles++;
  const bonus = Math.floor(st.amount * VAULT_BONUS_PCT / 100);
  return done(s, `Vault cycle ${s.vault.cycles} claimed: ${st.amount} back + ${bonus} bonus (+${VAULT_BONUS_PCT}%). In-game only.`, st.amount + bonus, {}, 2);
}

// --- 4 Paper market portfolio (dated authored snapshot, educational) ---
export const PAPER_SNAPSHOT_DATE = '2026-12-30';
export const PAPER_ASSETS = [
  { symbol: 'GOLD-P', name: 'Paper Gold Index', price: 100 }, { symbol: 'SILVER-P', name: 'Paper Silver Index', price: 40 },
  { symbol: 'ENET-P', name: 'Paper ENET Index', price: 10 }, { symbol: 'REALM-P', name: 'Paper Realm Index', price: 25 },
  { symbol: 'AETHER-P', name: 'Paper Aether Index', price: 64 },
];
export const paperPrice = (symbol: string) => PAPER_ASSETS.find((a) => a.symbol === symbol)?.price ?? 0;
export function portfolioValue(s: MultiverseState) {
  let value = 0; let cost = 0;
  for (const [sym, h] of Object.entries(s.portfolio.holdings)) { value += h.qty * paperPrice(sym); cost += h.cost; }
  return { value: Math.round(value * 100) / 100, cost: Math.round(cost * 100) / 100, pnl: Math.round((value - cost) * 100) / 100 };
}
export function paperTrade(s0: MultiverseState, c: Ctx, symbol: string, qty: number, priceOverride?: number): MResult {
  const price = priceOverride ?? paperPrice(symbol);
  if (!price || price <= 0) return fail(s0, 'Unknown paper asset.');
  if (!Number.isFinite(qty) || qty === 0) return fail(s0, 'Quantity cannot be zero.');
  const s = clone(s0); const h = s.portfolio.holdings[symbol] ?? { qty: 0, cost: 0 };
  if (qty > 0) {
    const cost = Math.ceil(qty * price * 1.005);
    if (!afford(c, cost)) return fail(s0, `Paper buy needs ${cost} E Points including 0.5% fee sink.`);
    h.qty = Math.round((h.qty + qty) * 10000) / 10000; h.cost += cost; s.portfolio.holdings[symbol] = h; s.portfolio.trades++;
    return done(s, `Paper bought ${qty} ${symbol} @ snapshot ${price} (${PAPER_SNAPSHOT_DATE} authored snapshot, not live market data). Educational only; no trade advice, no real asset moves.`, -cost);
  }
  const sellQty = -qty;
  if (sellQty > h.qty + 1e-9) return fail(s0, `Cannot sell ${sellQty} ${symbol}; you hold ${h.qty}. Negative holdings are rejected.`);
  const gross = Math.floor(sellQty * price * 0.995);
  const costOut = h.qty > 0 ? h.cost * (sellQty / h.qty) : 0;
  s.portfolio.realized = Math.round((s.portfolio.realized + gross - costOut) * 100) / 100;
  h.qty = Math.round((h.qty - sellQty) * 10000) / 10000; h.cost = Math.max(0, h.cost - costOut);
  if (h.qty <= 0) delete s.portfolio.holdings[symbol]; else s.portfolio.holdings[symbol] = h;
  s.portfolio.trades++;
  return done(s, `Paper sold ${sellQty} ${symbol} @ snapshot ${price}; +${gross} E Points after 0.5% fee sink. Realized P&L ${s.portfolio.realized}. Snapshot dated ${PAPER_SNAPSHOT_DATE}; educational only.`, gross);
}

// --- 5 Realm travel map ---
export const REALM_MAP = ['Emberia', 'Aquaria', 'Aerthos', 'Zephyria', 'Celestia', 'Umbra', 'Luxoria', 'Tenebra', 'Sylvaria', 'Vulcania', 'Glaciara', 'Aridian', 'Celestial Nexus', 'Aetheria'];
export const TRANSPORT_CARDS = [
  { id: 'ferry-pass', name: 'Tide Ferry Pass', cost: 120 }, { id: 'sky-skiff', name: 'Sky Skiff Card', cost: 200 },
  { id: 'portal-rune', name: 'Portal Rune Card', cost: 350 }, { id: 'nexus-key', name: 'Nexus Key Card', cost: 600 },
];
export const realmQuest = (realm: string, day: string) => { const quests = ['Chart the market square', 'Aid a stranded courier', 'Light the realm beacon', 'Catalogue three local wonders', 'Mend the portal steps']; return quests[Math.floor(hashSeed(realm + day) * quests.length)]; };
export function buyTransport(s0: MultiverseState, c: Ctx, id: string): MResult {
  const def = TRANSPORT_CARDS.find((x) => x.id === id); if (!def) return fail(s0, 'Unknown transportation card.');
  if (!afford(c, def.cost)) return fail(s0, `${def.name} costs ${def.cost} E Points.`);
  const s = clone(s0); s.realm.transport[id] = (s.realm.transport[id] ?? 0) + 1;
  return done(s, `${def.name} added; transportation cards discount realm travel and open portal shortcuts home/base.`, -def.cost);
}
export function travelRealm(s0: MultiverseState, c: Ctx, realm: string): MResult {
  if (!REALM_MAP.includes(realm)) return fail(s0, 'Unknown realm.');
  if (realm === s0.realm.current) return fail(s0, `You are already in ${realm}.`);
  const totalRep = Object.values(s0.realm.rep).reduce((a, b) => a + b, 0);
  if (realm === 'Aetheria' && !s0.realm.aetheria && !s0.eden.solved && totalRep < AETHERIA_REP_REQUIRED) return fail(s0, `Aetheria is secret; solve the Eden gate or earn ${AETHERIA_REP_REQUIRED} total realm reputation to reveal its portal.`);
  const s = clone(s0);
  const hasPass = (s.realm.passes[realm] ?? 0) > 0;
  const transportDiscount = Object.keys(s.realm.transport).length * 10;
  const fare = hasPass ? 0 : Math.max(10, 60 - transportDiscount);
  if (!afford(c, fare)) return fail(s0, `Travel to ${realm} costs ${fare} E Points (transport cards discount the fare).`);
  if (hasPass) s.realm.passes[realm]--;
  s.realm.current = realm; s.realm.visits++; s.realm.rep[realm] = (s.realm.rep[realm] ?? 0) + 1;
  if (realm === 'Aetheria') s.realm.aetheria = true;
  const portal = realm === 'Celestial Nexus' ? ' Portal home/base interconnection: your ESC home and Galactic base meet here.' : '';
  return done(s, `Travelled to ${realm}${hasPass ? ' on a realm pass' : ` for ${fare} E Points`}; reputation ${s.realm.rep[realm]}. Daily quest here: ${realmQuest(realm, ctxDay(c))}.${portal}`, -fare, {}, 2);
}
// Lane 4u single-source figures: handler, readiness read and spoken
// label all price the realm daily quest from these, never a copy.
export const REALM_QUEST_REP = 3;
export const REALM_QUEST_BASE_REWARD = 40;
export const REALM_QUEST_REP_BONUS_CAP = 60;
export const REALM_QUEST_REP_BONUS_PER_REP = 2;
export const REALM_QUEST_PASS_EVERY_REP = 10;
export function realmDailyQuest(s0: MultiverseState, c: Ctx): MResult {
  const day = ctxDay(c);
  if (s0.realm.questDay === day) return fail(s0, 'Realm daily quest already done today; a new one arrives tomorrow in whatever realm you stand in.');
  const s = clone(s0); const realm = s.realm.current;
  s.realm.questDay = day; s.realm.rep[realm] = (s.realm.rep[realm] ?? 0) + REALM_QUEST_REP;
  if ((s.realm.rep[realm] ?? 0) % REALM_QUEST_PASS_EVERY_REP === 0) s.realm.passes[realm] = (s.realm.passes[realm] ?? 0) + 1;
  const reward = REALM_QUEST_BASE_REWARD + Math.min(REALM_QUEST_REP_BONUS_CAP, (s.realm.rep[realm] ?? 0) * REALM_QUEST_REP_BONUS_PER_REP);
  return done(s, `${realm} daily quest complete (${realmQuest(realm, day)}): +${reward} E Points, +${REALM_QUEST_REP} ${realm} reputation${(s.realm.rep[realm] % REALM_QUEST_PASS_EVERY_REP === 0) ? ', +1 realm travel pass' : ''}. Bounded once daily.`, reward, {}, 2);
}
export function realmDailyReadiness(s0: MultiverseState, c: Ctx): ClaimReadiness {
  const day = ctxDay(c); const realm = s0.realm.current;
  const subject = `${realm} daily quest`;
  if (s0.realm.questDay === day) return { state: 'claimed', subject, detail: 'a new quest arrives tomorrow in whatever realm you stand in' };
  // Mirror the handler exactly: reputation lands first, then the
  // reward and the travel pass read the raised reputation.
  const repAfter = (s0.realm.rep[realm] ?? 0) + REALM_QUEST_REP;
  const reward = REALM_QUEST_BASE_REWARD + Math.min(REALM_QUEST_REP_BONUS_CAP, repAfter * REALM_QUEST_REP_BONUS_PER_REP);
  const pass = repAfter % REALM_QUEST_PASS_EVERY_REP === 0 ? ', plus 1 realm travel pass' : '';
  return { state: 'ready', subject, reward, detail: `${realmQuest(realm, day)}; plus ${REALM_QUEST_REP} ${realm} reputation${pass}, once today` };
}

// --- 6 Faction ---
export const FACTIONS = [
  { id: 'wealth', name: 'Wealth', perk: 'Cosmetic gold trim; market-square greetings.' },
  { id: 'love', name: 'Love', perk: 'Cosmetic rose aura; hearth greetings.' },
  { id: 'power', name: 'Power', perk: 'Cosmetic ember mantle; arena greetings.' },
  { id: 'peace', name: 'Peace', perk: 'Cosmetic still-water halo; garden greetings.' },
];
export function chooseFaction(s0: MultiverseState, c: Ctx, id: string): MResult {
  const def = FACTIONS.find((x) => x.id === id); if (!def) return fail(s0, 'Unknown faction.');
  const day = ctxDay(c);
  if (s0.faction.id === id) return fail(s0, `You already stand with ${def.name}.`);
  if (s0.faction.id && s0.faction.lastSwitchDay && daysDiff(s0.faction.lastSwitchDay, day) < FACTION_SWITCH_COOLDOWN_DAYS) return fail(s0, `Faction switch cooldown: ${FACTION_SWITCH_COOLDOWN_DAYS - daysDiff(s0.faction.lastSwitchDay, day)} days left. Allegiance means something.`);
  const s = clone(s0); const switching = !!s.faction.id;
  s.faction.id = id; s.faction.lastSwitchDay = day; if (switching) s.faction.rep = Math.floor(s.faction.rep / 2);
  return done(s, `You stand with ${def.name}. ${def.perk} Perks are cosmetic only; no power, odds, or yield delta.`, 0, {}, 1);
}
export const FACTION_QUEST_REWARD = 60;
export const FACTION_QUEST_REP = 5;
export function factionQuest(s0: MultiverseState, c: Ctx): MResult {
  if (!s0.faction.id) return fail(s0, 'Choose a faction first: Wealth, Love, Power, or Peace.');
  const day = ctxDay(c);
  if (s0.faction.questDay === day) return fail(s0, 'Faction quest done today; return tomorrow.');
  const s = clone(s0); s.faction.questDay = day; s.faction.rep += FACTION_QUEST_REP;
  const def = FACTIONS.find((x) => x.id === s.faction.id);
  return done(s, `${def?.name} faction quest complete: +${FACTION_QUEST_REWARD} E Points, +${FACTION_QUEST_REP} reputation (${s.faction.rep}). Bounded once daily.`, FACTION_QUEST_REWARD, {}, 2);
}
export function factionDailyReadiness(s0: MultiverseState, c: Ctx): ClaimReadiness {
  if (!s0.faction.id) return { state: 'incomplete', subject: 'faction daily quest', detail: `choose a faction first: ${FACTIONS.map((f) => f.name).join(', ')}` };
  const def = FACTIONS.find((x) => x.id === s0.faction.id);
  const subject = `${def?.name ?? s0.faction.id} faction daily quest`;
  if (s0.faction.questDay === ctxDay(c)) return { state: 'claimed', subject, detail: 'return tomorrow for the next one' };
  return { state: 'ready', subject, reward: FACTION_QUEST_REWARD, detail: `plus ${FACTION_QUEST_REP} reputation, once today` };
}

// --- 7 Alliance (local) ---
export const ALLIANCE_NAME_MAX_CHARS = 32;
export const ALLIANCE_MEMBER_CAP = 20;
export const ALLIANCE_DEFAULT_NAME = 'Hearth Alliance';
export const ALLIANCE_CONTRIBUTE_STEP = 100;
export const ALLIANCE_CONTRIBUTE_MIN = 10;
export const ALLIANCE_CONTRIBUTE_MAX = 500;
export const ALLIANCE_TIERS = [{ points: 500, reward: 150, title: 'Alliance Hearth' }, { points: 1500, reward: 350, title: 'Alliance Banner' }, { points: 4000, reward: 800, title: 'Alliance Sovereign Hall' }];
export const weekKeyOf = (day: string) => { const d = new Date(day + 'T12:00:00Z'); const dow = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - dow); return 'W' + d.toISOString().slice(0, 10); };
export function joinAlliance(s0: MultiverseState, _c: Ctx, name: string, members: string[] = []): MResult {
  const clean = name.trim().slice(0, ALLIANCE_NAME_MAX_CHARS); if (!clean) return fail(s0, 'Name the alliance.');
  const s = clone(s0); s.alliance.name = clean;
  s.alliance.members = Array.from(new Set(['You', ...members.filter(Boolean)])).slice(0, ALLIANCE_MEMBER_CAP);
  return done(s, `Alliance ${clean} formed/joined locally with ${s.alliance.members.length} local profile member(s). Local only; online alliances arrive with the backend, nothing is faked.`, 0, {}, 0); // activity 0: repeatable free taps must not farm Card Pass
}
export function contributeAlliance(s0: MultiverseState, c: Ctx, amount: number): MResult {
  if (!s0.alliance.name) return fail(s0, 'Create or join a local alliance first.');
  amount = Math.floor(amount);
  if (amount < ALLIANCE_CONTRIBUTE_MIN || amount > ALLIANCE_CONTRIBUTE_MAX) return fail(s0, `Contribution must be ${ALLIANCE_CONTRIBUTE_MIN} to ${ALLIANCE_CONTRIBUTE_MAX} E Points per action (sink).`);
  if (!afford(c, amount)) return fail(s0, `Contributing needs ${amount} E Points.`);
  const s = clone(s0); s.alliance.contributed += amount;
  return done(s, `Contributed ${amount} E Points to ${s.alliance.name} project (consumed, sink); hall total ${s.alliance.contributed}.`, -amount, {}, 2);
}
export function allianceCreateReadiness(s0: MultiverseState, name: string = ALLIANCE_DEFAULT_NAME, members: string[] = []): ClaimReadiness {
  const clean = name.trim().slice(0, ALLIANCE_NAME_MAX_CHARS);
  if (!clean) return { state: 'incomplete', subject: 'local alliance', detail: 'name the alliance first' };
  const memberCount = Array.from(new Set(['You', ...members.filter(Boolean)])).slice(0, ALLIANCE_MEMBER_CAP).length;
  // Creating is repeatable and free, so there is no claimed state; a
  // standing alliance is renamed and its member list refreshed while
  // contributed points and claimed tiers stand. Say so before the tap.
  const standing = s0.alliance.name
    ? s0.alliance.name === clean
      ? `refreshes the member list; contributed ${s0.alliance.contributed} and claimed tiers stand`
      : `replaces ${s0.alliance.name} name and member list; contributed ${s0.alliance.contributed} and claimed tiers stand`
    : `contributed ${s0.alliance.contributed} stands`;
  return { state: 'ready', subject: `local alliance ${clean}`, detail: `${memberCount} local profile member${memberCount === 1 ? '' : 's'}; ${standing}; local only, online alliances stay backend gated, nothing faked` };
}
export function allianceContributeReadiness(s0: MultiverseState, c: Ctx, amount: number = ALLIANCE_CONTRIBUTE_STEP): ClaimReadiness {
  const floored = Math.floor(amount);
  const subject = `${floored} E Points to ${s0.alliance.name ? `${s0.alliance.name} alliance project` : 'the alliance project'}`;
  // Mirror contributeAlliance gate order: alliance first, then the
  // bounded amount, then held points. A sink never reads claimed.
  if (!s0.alliance.name) return { state: 'incomplete', subject, detail: 'create or join a local alliance first' };
  if (floored < ALLIANCE_CONTRIBUTE_MIN || floored > ALLIANCE_CONTRIBUTE_MAX) return { state: 'incomplete', subject, detail: `contribution must be ${ALLIANCE_CONTRIBUTE_MIN} to ${ALLIANCE_CONTRIBUTE_MAX} E Points per action as a sink` };
  const after = s0.alliance.contributed + floored;
  const next = ALLIANCE_TIERS.find((t, i) => !s0.alliance.claimedTiers.includes(i));
  const tierNote = !next ? '; every alliance project tier already claimed'
    : after >= next.points ? `; reaches ${next.title} at ${next.points} contributed, claim the tier separately`
    : `; ${next.points - after} short of ${next.title} at ${next.points} contributed`;
  const standing = `hall total ${s0.alliance.contributed} to ${after}, consumed as a sink${tierNote}`;
  if (!afford(c, floored)) return { state: 'incomplete', subject, detail: `${standing}, you hold ${c.points}` };
  return { state: 'ready', subject, detail: standing };
}
export function claimAllianceTier(s0: MultiverseState, _c: Ctx): MResult {
  const idx = ALLIANCE_TIERS.findIndex((t, i) => s0.alliance.contributed >= t.points && !s0.alliance.claimedTiers.includes(i));
  if (idx < 0) { const next = ALLIANCE_TIERS.find((t, i) => !s0.alliance.claimedTiers.includes(i)); return fail(s0, next ? `Next alliance tier ${next.title} needs ${next.points} contributed (have ${s0.alliance.contributed}).` : 'All alliance project tiers claimed.'); }
  const s = clone(s0); s.alliance.claimedTiers.push(idx);
  return done(s, `Alliance tier claimed: ${ALLIANCE_TIERS[idx].title}, +${ALLIANCE_TIERS[idx].reward} E Points, once.`, ALLIANCE_TIERS[idx].reward, {}, 2);
}
export function allianceTierReadiness(s0: MultiverseState): ClaimReadiness {
  const idx = ALLIANCE_TIERS.findIndex((t, i) => s0.alliance.contributed >= t.points && !s0.alliance.claimedTiers.includes(i));
  if (idx >= 0) return { state: 'ready', subject: `${ALLIANCE_TIERS[idx].title} alliance project tier`, reward: ALLIANCE_TIERS[idx].reward, detail: `${s0.alliance.contributed} contributed, claim once` };
  const next = ALLIANCE_TIERS.find((t, i) => !s0.alliance.claimedTiers.includes(i));
  if (!next) return { state: 'claimed', subject: 'alliance project tiers', detail: 'all tiers claimed' };
  return { state: 'incomplete', subject: `${next.title} alliance project tier`, detail: `${s0.alliance.contributed} of ${next.points} contributed${s0.alliance.name ? '' : '; create or join a local alliance first'}` };
}
export function allianceWeekly(s0: MultiverseState, c: Ctx): MResult {
  if (!s0.alliance.name) return fail(s0, 'Create or join a local alliance first.');
  const wk = weekKeyOf(ctxDay(c)); const s = clone(s0);
  const counters = c.counts ?? {};
  if (s.alliance.weeklyKey !== wk) { s.alliance.weeklyKey = wk; s.alliance.weeklyClaimed = false; s.alliance.weeklySnapshot = { ...counters }; return done(s, `Alliance weekly goal armed for ${wk} from member activity counters snapshot; earn ${ALLIANCE_WEEKLY_GOAL} combined actions this week, then claim. Local profiles only.`, 0, {}, 0); }
  if (s.alliance.weeklyClaimed) return fail(s0, 'Alliance weekly goal already claimed this week.');
  const progress = Object.entries(counters).reduce((sum, [k, v]) => sum + Math.max(0, v - (s.alliance.weeklySnapshot[k] ?? 0)), 0);
  if (progress < ALLIANCE_WEEKLY_GOAL) return fail(s0, `Alliance weekly progress ${progress}/${ALLIANCE_WEEKLY_GOAL} combined actions since the snapshot.`);
  s.alliance.weeklyClaimed = true;
  return done(s, `Alliance weekly goal complete (${progress} actions): +${ALLIANCE_WEEKLY_REWARD} E Points, once this week.`, ALLIANCE_WEEKLY_REWARD, {}, 3);
}

export function allianceWeeklyReadiness(s0: MultiverseState, c: Ctx): ClaimReadiness & { arm: boolean } {
  const wk = weekKeyOf(ctxDay(c));
  if (!s0.alliance.name) return { state: 'incomplete', arm: false, subject: 'alliance weekly goal', detail: 'create or join a local alliance first' };
  if (s0.alliance.weeklyKey !== wk) return { state: 'incomplete', arm: true, subject: 'alliance weekly goal', detail: `tap arms this week from your activity snapshot; earn ${ALLIANCE_WEEKLY_GOAL} combined actions, then claim ${ALLIANCE_WEEKLY_REWARD} E Points once; local profiles only` };
  if (s0.alliance.weeklyClaimed) return { state: 'claimed', arm: false, subject: 'alliance weekly goal', detail: 'claimed this week, new goal next week' };
  const counters = c.counts ?? {};
  const progress = Object.entries(counters).reduce((sum, [k, v]) => sum + Math.max(0, v - (s0.alliance.weeklySnapshot[k] ?? 0)), 0);
  if (progress >= ALLIANCE_WEEKLY_GOAL) return { state: 'ready', arm: false, subject: 'alliance weekly goal', reward: ALLIANCE_WEEKLY_REWARD, detail: `${progress} of ${ALLIANCE_WEEKLY_GOAL} combined actions since the snapshot, once this week` };
  return { state: 'incomplete', arm: false, subject: 'alliance weekly goal', detail: `${progress} of ${ALLIANCE_WEEKLY_GOAL} combined actions since the snapshot` };
}

// --- 8 Card trading (local / snapshot) ---
export const TRADE_BOARD_EXPIRY_DAYS = 2;
export const TRADE_BOARD_WANT_MIN = 80;
export const TRADE_BOARD_WANT_RANGE = 220;
export const ESCROW_OFFER_ASK_STEP = 200;
export const ESCROW_OFFER_ASK_MIN = 1;
export const ESCROW_OFFER_ASK_MAX = 10000;
export const ESCROW_OFFER_EXPIRY_DAYS = 3;
export const LOCAL_TRADERS = ['Snapshot profile: Dawn Archivist', 'Snapshot profile: Tide Broker', 'Snapshot profile: Ember Collector'];
export function tradeBoard(s0: MultiverseState, c: Ctx, cardIds: string[]): MResult {
  const day = ctxDay(c);
  if (s0.trades.boardDay === day && s0.trades.offers.some((o) => !o.mine && o.status === 'open')) return fail(s0, 'Local trade board already posted today; snapshot offers refresh tomorrow.');
  if (!cardIds.length) return fail(s0, 'No cards available to seed the local board.');
  const s = clone(s0); s.trades.boardDay = day;
  s.trades.offers = s.trades.offers.filter((o) => o.mine && o.status === 'open');
  LOCAL_TRADERS.forEach((from, i) => {
    const give = cardIds[Math.floor(hashSeed(day + from) * cardIds.length)] ?? cardIds[0];
    s.trades.offers.push({ id: `offer-${day}-${i}`, from, giveCard: give, wantPoints: TRADE_BOARD_WANT_MIN + Math.floor(hashSeed(from + day) * TRADE_BOARD_WANT_RANGE), wantCard: '', expiresDay: addDays(day, TRADE_BOARD_EXPIRY_DAYS), status: 'open', mine: false, escrowCard: '' });
  });
  return done(s, `Local trade board posted: ${LOCAL_TRADERS.length} labelled snapshot-profile offers, expiring in ${TRADE_BOARD_EXPIRY_DAYS} days. Online trading stays backend gated.`, 0, {}, 0);
}
export function createOffer(s0: MultiverseState, c: Ctx, cardId: string, wantPoints: number): MResult {
  wantPoints = Math.floor(wantPoints);
  if ((c.owned?.[cardId] ?? 0) < 1) return fail(s0, 'You do not own that card to escrow.');
  if (wantPoints < ESCROW_OFFER_ASK_MIN || wantPoints > ESCROW_OFFER_ASK_MAX) return fail(s0, `Asking price must be ${ESCROW_OFFER_ASK_MIN} to ${ESCROW_OFFER_ASK_MAX.toLocaleString()} E Points.`);
  const s = clone(s0);
  s.trades.offers.push({ id: `my-offer-${s.seq++}`, from: 'You (local)', giveCard: cardId, wantPoints, wantCard: '', expiresDay: addDays(ctxDay(c), ESCROW_OFFER_EXPIRY_DAYS), status: 'open', mine: true, escrowCard: cardId });
  return done(s, `Offer posted locally; card ${cardId} escrowed out of your collection until accepted, cancelled, or expired in ${ESCROW_OFFER_EXPIRY_DAYS} days. Local/snapshot only.`, 0, { [`card:${cardId}`]: -1 }, 1);
}
export function acceptOffer(s0: MultiverseState, c: Ctx, id: string): MResult {
  const s = clone(s0); const o = s.trades.offers.find((x) => x.id === id && x.status === 'open');
  if (!o) return fail(s0, 'That offer is not open.');
  if (o.mine) return fail(s0, 'Your own escrowed offer waits for a counterparty; cancel it to reclaim the card. Local board, no fake buyers.');
  if (ctxDay(c) > o.expiresDay) { o.status = 'expired'; return done(s, 'That snapshot offer expired before acceptance; nothing moved.', 0, {}, 0); }
  if (!afford(c, o.wantPoints)) return fail(s0, `Accepting needs ${o.wantPoints} E Points.`);
  o.status = 'accepted'; s.trades.completed++;
  return done(s, `Trade complete with ${o.from}: card ${o.giveCard} joins your collection for ${o.wantPoints} E Points. Local/snapshot trade; online trading gated.`, -o.wantPoints, { [`card:${o.giveCard}`]: 1 }, 2);
}
export function declineOffer(s0: MultiverseState, _c: Ctx, id: string): MResult {
  const s = clone(s0); const o = s.trades.offers.find((x) => x.id === id && x.status === 'open');
  if (!o) return fail(s0, 'That offer is not open.');
  if (o.mine) return cancelOffer(s0, _c, id);
  o.status = 'declined'; s.trades.declined.push(id);
  return done(s, 'Offer declined; the snapshot profile takes no offence.', 0, {}, 0);
}
export function cancelOffer(s0: MultiverseState, _c: Ctx, id: string): MResult {
  const s = clone(s0); const o = s.trades.offers.find((x) => x.id === id && x.status === 'open' && x.mine);
  if (!o) return fail(s0, 'That escrowed offer is not open.');
  o.status = 'cancelled';
  return done(s, `Offer cancelled; escrowed card ${o.escrowCard} returned to your collection.`, 0, o.escrowCard ? { [`card:${o.escrowCard}`]: 1 } : {}, 0);
}
export function expireOffers(s0: MultiverseState, c: Ctx): MResult {
  const day = ctxDay(c); const s = clone(s0); const items: Record<string, number> = {}; let n = 0;
  for (const o of s.trades.offers) if (o.status === 'open' && day > o.expiresDay) { o.status = 'expired'; n++; if (o.mine && o.escrowCard) items[`card:${o.escrowCard}`] = (items[`card:${o.escrowCard}`] ?? 0) + 1; }
  if (!n) return fail(s0, 'No offers past expiry.');
  return done(s, `${n} offer(s) expired; escrowed cards refunded.`, 0, items, 0);
}

export function tradeBoardReadiness(s0: MultiverseState, c: Ctx, cardCount: number): ClaimReadiness {
  const day = ctxDay(c);
  const subject = 'local snapshot trade board';
  const openSnapshot = s0.trades.offers.filter((o) => !o.mine && o.status === 'open');
  // Mirror tradeBoard gate order: posted today with snapshot offers
  // still open first, then cards to seed from. A board whose snapshot
  // offers all closed today can post again the same day.
  if (s0.trades.boardDay === day && openSnapshot.length) {
    const earliest = openSnapshot.map((o) => o.expiresDay).sort()[0];
    return { state: 'claimed', subject, detail: `${openSnapshot.length} snapshot offer${openSnapshot.length === 1 ? '' : 's'} open, earliest expiry ${earliest}, snapshot offers refresh tomorrow` };
  }
  if (!cardCount) return { state: 'incomplete', subject, detail: 'no cards available to seed the local board' };
  const kept = s0.trades.offers.filter((o) => o.mine && o.status === 'open').length;
  // The seeded cards and asking prices are never spoken ahead of the
  // tap; only the bounded asking range from the same constants.
  return { state: 'ready', subject, detail: `${LOCAL_TRADERS.length} labelled snapshot-profile offers asking ${TRADE_BOARD_WANT_MIN} to ${TRADE_BOARD_WANT_MIN + TRADE_BOARD_WANT_RANGE - 1} E Points, expiring in ${TRADE_BOARD_EXPIRY_DAYS} days on ${addDays(day, TRADE_BOARD_EXPIRY_DAYS)}${openSnapshot.length ? `; ${openSnapshot.length} standing snapshot offer${openSnapshot.length === 1 ? '' : 's'} replaced` : ''}${kept ? `; ${kept} escrowed offer${kept === 1 ? '' : 's'} kept` : ''}; online trading stays backend gated` };
}
export function escrowOfferReadiness(s0: MultiverseState, c: Ctx, cardId: string, cardName: string = cardId, wantPoints: number = ESCROW_OFFER_ASK_STEP): ClaimReadiness {
  const floored = Math.floor(wantPoints);
  const subject = `${cardName} for ${floored} E Points`;
  const owned = c.owned?.[cardId] ?? 0;
  // Mirror createOffer gate order: card owned first, then asking
  // price bounds. Escrowing is repeatable while copies stand, so
  // there is no claimed state and the ask is never spoken as payout.
  if (owned < 1) return { state: 'incomplete', subject, detail: 'you do not own that card to escrow' };
  if (floored < ESCROW_OFFER_ASK_MIN || floored > ESCROW_OFFER_ASK_MAX) return { state: 'incomplete', subject, detail: `asking price must be ${ESCROW_OFFER_ASK_MIN} to ${ESCROW_OFFER_ASK_MAX.toLocaleString()} E Points` };
  const openMine = s0.trades.offers.filter((o) => o.mine && o.status === 'open').length;
  return { state: 'ready', subject, detail: `1 of ${owned} cop${owned === 1 ? 'y' : 'ies'} leaves your collection into escrow until accepted, cancelled, or expired in ${ESCROW_OFFER_EXPIRY_DAYS} days on ${addDays(ctxDay(c), ESCROW_OFFER_EXPIRY_DAYS)}${openMine ? `; ${openMine} escrowed offer${openMine === 1 ? '' : 's'} already open` : ''}; local snapshot only, no fake buyers, the asking price is not a payout` };
}
export function expireOffersReadiness(s0: MultiverseState, c: Ctx, cardName: (cardId: string) => string = (cardId) => cardId): ClaimReadiness {
  const day = ctxDay(c);
  const open = s0.trades.offers.filter((o) => o.status === 'open');
  const stale = open.filter((o) => day > o.expiresDay);
  if (!stale.length) {
    const earliest = open.map((o) => o.expiresDay).sort()[0];
    return { state: 'incomplete', subject: 'stale trade offers', detail: open.length ? `${open.length} open offer${open.length === 1 ? '' : 's'}, none past expiry, earliest expiry ${earliest}` : 'no open offers to expire' };
  }
  const refunded = stale.filter((o) => o.mine && o.escrowCard).map((o) => cardName(o.escrowCard));
  const snapshot = stale.length - stale.filter((o) => o.mine).length;
  return { state: 'ready', subject: `${stale.length} stale trade offer${stale.length === 1 ? '' : 's'}`, detail: `${snapshot} snapshot offer${snapshot === 1 ? '' : 's'} past expiry${refunded.length ? `; escrowed ${refunded.join(', ')} refunded to your collection` : '; no escrowed cards to refund'}` };
}

// --- 9 Card level + evolution ---
export const CARD_LEVEL_CAP = 5;
export const CARD_LEVEL_COST_PER_LEVEL = 100;
export const CARD_EVOLVE_COST = 300;
export const CARD_REPATH_COST = 500;
export const cardLevelCost = (level: number) => CARD_LEVEL_COST_PER_LEVEL * (level + 1);
export function levelCard(s0: MultiverseState, c: Ctx, cardId: string): MResult {
  if ((c.owned?.[cardId] ?? 0) < 1) return fail(s0, 'Own the card before levelling it.');
  const cur = s0.cardProg[cardId] ?? { level: 0, path: '', lastPathDay: '' };
  if (cur.level >= CARD_LEVEL_CAP) return fail(s0, `Card level capped at ${CARD_LEVEL_CAP}.`);
  const cost = cardLevelCost(cur.level);
  if (!afford(c, cost)) return fail(s0, `Level ${cur.level + 1} costs ${cost} E Points (sink).`);
  const s = clone(s0); s.cardProg[cardId] = { ...cur, level: cur.level + 1 };
  return done(s, `Card ${cardId} level ${cur.level + 1}/${CARD_LEVEL_CAP}; level feeds evolution readiness and collection prestige.`, -cost, {}, 2);
}
export function evolveCard(s0: MultiverseState, c: Ctx, cardId: string, path: 'might' | 'mastery'): MResult {
  const cur = s0.cardProg[cardId] ?? { level: 0, path: '', lastPathDay: '' };
  const day = ctxDay(c);
  if ((c.awaken?.[cardId] ?? 0) < 1) return fail(s0, 'Evolution needs the card awakened at least once first.');
  if (cur.level < CARD_EVOLVE_MIN_LEVEL) return fail(s0, `Evolution needs card level ${CARD_EVOLVE_MIN_LEVEL}+ (now ${cur.level}); level it in the Multiverse card.`);
  if ((c.wins ?? 0) < CARD_EVOLVE_MIN_WINS) return fail(s0, `Evolution needs ${CARD_EVOLVE_MIN_WINS} battle wins on the profile (now ${c.wins ?? 0}).`);
  if (cur.path === path) return fail(s0, `Already evolved on the ${path} path.`);
  if (cur.path && cur.lastPathDay && daysDiff(cur.lastPathDay, day) < CARD_REPATH_COOLDOWN_DAYS) return fail(s0, `Re-path cooldown: ${CARD_REPATH_COOLDOWN_DAYS - daysDiff(cur.lastPathDay, day)} days left.`);
  const cost = cur.path ? CARD_REPATH_COST : CARD_EVOLVE_COST;
  if (!afford(c, cost)) return fail(s0, `${cur.path ? 'Re-pathing' : 'Evolution'} costs ${cost} E Points (sink).`);
  const s = clone(s0); s.cardProg[cardId] = { ...cur, path, lastPathDay: day };
  return done(s, `Card ${cardId} evolved: ${path === 'might' ? 'Might path, raw power prestige' : 'Mastery path, synergy prestige'}. Cosmetic/prestige in local play; no pay-to-win delta.`, -cost, {}, 3);
}

export function cardLevelReadiness(s0: MultiverseState, c: Ctx, cardId: string, cardName = cardId): ClaimReadiness {
  const cur = s0.cardProg[cardId] ?? { level: 0, path: '', lastPathDay: '' };
  const subject = cardName;
  if ((c.owned?.[cardId] ?? 0) < 1) return { state: 'incomplete', subject, detail: 'own the card before levelling it' };
  if (cur.level >= CARD_LEVEL_CAP) return { state: 'claimed', subject, detail: `level ${cur.level} of ${CARD_LEVEL_CAP}, the cap` };
  const cost = cardLevelCost(cur.level);
  const standing = `level ${cur.level} to ${cur.level + 1} of ${CARD_LEVEL_CAP}, costs ${cost} E Points as a sink`;
  if (!afford(c, cost)) return { state: 'incomplete', subject, detail: `${standing}, you hold ${c.points}` };
  return { state: 'ready', subject, detail: standing };
}
export function cardEvolveReadiness(s0: MultiverseState, c: Ctx, cardId: string, path: 'might' | 'mastery', cardName = cardId): ClaimReadiness {
  const cur = s0.cardProg[cardId] ?? { level: 0, path: '', lastPathDay: '' };
  const day = ctxDay(c);
  const pathName = path === 'might' ? 'Might' : 'Mastery';
  const subject = `${cardName} on the ${pathName} path`;
  // Mirror evolveCard gate order exactly: awaken, level, wins, same
  // path, re-path cooldown, then cost.
  if ((c.awaken?.[cardId] ?? 0) < 1) return { state: 'incomplete', subject, detail: 'evolution needs the card awakened at least once first' };
  if (cur.level < CARD_EVOLVE_MIN_LEVEL) return { state: 'incomplete', subject, detail: `evolution needs card level ${CARD_EVOLVE_MIN_LEVEL} or more, now ${cur.level}; level it first` };
  if ((c.wins ?? 0) < CARD_EVOLVE_MIN_WINS) return { state: 'incomplete', subject, detail: `evolution needs ${CARD_EVOLVE_MIN_WINS} battle wins on the profile, now ${c.wins ?? 0}` };
  if (cur.path === path) return { state: 'claimed', subject, detail: `level ${cur.level}, awakened ${c.awaken?.[cardId] ?? 0}, ${c.wins ?? 0} profile wins` };
  if (cur.path && cur.lastPathDay && daysDiff(cur.lastPathDay, day) < CARD_REPATH_COOLDOWN_DAYS) return { state: 'incomplete', subject, detail: `re-path cooldown, ${CARD_REPATH_COOLDOWN_DAYS - daysDiff(cur.lastPathDay, day)} days left` };
  const cost = cur.path ? CARD_REPATH_COST : CARD_EVOLVE_COST;
  const standing = `${cur.path ? 're-pathing' : 'evolution'} costs ${cost} E Points as a sink; level ${cur.level}, awakened ${c.awaken?.[cardId] ?? 0}, ${c.wins ?? 0} profile wins; cosmetic prestige, no pay-to-win delta`;
  if (!afford(c, cost)) return { state: 'incomplete', subject, detail: `${standing}, you hold ${c.points}` };
  return { state: 'ready', subject, detail: standing };
}

// --- 10 Capes, prestige, titles, patron donate, NFT manifest ---
export const CAPES = [
  { id: 'cape-dawn', name: 'Cape of First Dawn', cost: 800 }, { id: 'cape-tide', name: 'Cape of Still Tides', cost: 1600 },
  { id: 'cape-ember', name: 'Cape of Ember Court', cost: 2800 }, { id: 'cape-sovereign', name: 'Cape of the Sovereign E', cost: 6000 },
];
export const PATRON_DONATE_STEP = 250;
export const PATRON_DONATE_MIN = 10;
export const PATRON_DONATE_MAX = 5000;
export const PATRON_TIERS = [{ donated: 250, title: 'Patron of the Hearth' }, { donated: 1000, title: 'Patron of the Realms' }, { donated: 4000, title: 'Sovereign Patron' }];
export function buyCape(s0: MultiverseState, c: Ctx, id: string): MResult {
  const def = CAPES.find((x) => x.id === id); if (!def) return fail(s0, 'Unknown cape.');
  if (s0.prestige.capes.includes(id)) return fail(s0, `${def.name} already hangs in your wardrobe.`);
  if (!afford(c, def.cost)) return fail(s0, `${def.name} costs ${def.cost} E Points (prestige sink).`);
  const s = clone(s0); s.prestige.capes.push(id);
  return done(s, `${def.name} claimed; mastery prestige made visible. Cosmetic only.`, -def.cost, {}, 2);
}
export function donatePatron(s0: MultiverseState, c: Ctx, amount: number): MResult {
  amount = Math.floor(amount);
  if (amount < PATRON_DONATE_MIN || amount > PATRON_DONATE_MAX) return fail(s0, `Donation must be ${PATRON_DONATE_MIN} to ${PATRON_DONATE_MAX.toLocaleString()} E Points (sink).`);
  if (!afford(c, amount)) return fail(s0, `Donating needs ${amount} E Points.`);
  const s = clone(s0); s.prestige.donated += amount;
  const earned = PATRON_TIERS.filter((t) => s.prestige.donated >= t.donated && !s.prestige.titles.includes(t.title));
  earned.forEach((t) => s.prestige.titles.push(t.title));
  return done(s, `Donated ${amount} E Points to the realm hearths (sink); lifetime ${s.prestige.donated}${earned.length ? `; title earned: ${earned.map((t) => t.title).join(', ')}` : ''}. Patron titles are cosmetic honour, never power.`, -amount, {}, 2);
}
export const PRESTIGE_ACTIVITY_STEP = 100;
export function prestigeUp(s0: MultiverseState, _c: Ctx): MResult {
  const need = PRESTIGE_ACTIVITY_STEP * (s0.prestige.prestige + 1);
  if (s0.activity < need) return fail(s0, `Mastery prestige ${s0.prestige.prestige + 1} needs ${need} multiverse activity (now ${s0.activity}). Play the systems; activity accrues from every one.`);
  const s = clone(s0); s.prestige.prestige++;
  const title = `Multiverse Prestige ${s.prestige.prestige}`;
  if (!s.prestige.titles.includes(title)) s.prestige.titles.push(title);
  return done(s, `Mastery prestige ${s.prestige.prestige} reached; title ${title} stands. Nothing resets; prestige here honours breadth, not loss.`, 0, {}, 0);
}
export function prestigeReadiness(s0: MultiverseState): ClaimReadiness {
  const next = s0.prestige.prestige + 1;
  const need = PRESTIGE_ACTIVITY_STEP * next;
  const subject = `mastery prestige ${next}`;
  const standing = `${s0.activity} of ${need} multiverse activity; title Multiverse Prestige ${next}, nothing resets`;
  // The ladder never ends, so there is no claimed state: short reads
  // incomplete with the exact gap, met reads ready, no points either way.
  if (s0.activity < need) return { state: 'incomplete', subject, detail: `${standing}; play the systems, activity accrues from every one` };
  return { state: 'ready', subject, detail: standing };
}
export function nftManifest(s0: MultiverseState, c: Ctx): MResult {
  const owned = Object.entries(c.owned ?? {}).filter(([, n]) => n > 0).sort();
  if (!owned.length) return fail(s0, 'Own at least one card before sealing a manifest.');
  const payload = owned.map(([k, n]) => `${k}x${n}`).join('|') + '#' + s0.activity;
  let h = 2166136261; for (let i = 0; i < payload.length; i++) { h ^= payload.charCodeAt(i); h = Math.imul(h, 16777619); }
  const checksum = 'mv-' + (h >>> 0).toString(16).padStart(8, '0');
  const s = clone(s0); s.prestige.manifest = checksum;
  return done(s, `Unsigned NFT manifest sealed locally: ${checksum} over ${owned.length} distinct cards. Minting stays gated behind deployment, audit, and your own signature; nothing was minted or promised.`, 0, {}, 0); // activity 0: sealing is repeatable and free
}

export function patronDonateReadiness(s0: MultiverseState, c: Ctx, amount = PATRON_DONATE_STEP): ClaimReadiness {
  const subject = `${amount} E Points as patron`;
  const floored = Math.floor(amount);
  if (floored < PATRON_DONATE_MIN || floored > PATRON_DONATE_MAX) return { state: 'incomplete', subject, detail: `donation must be ${PATRON_DONATE_MIN} to ${PATRON_DONATE_MAX.toLocaleString()} E Points as a sink` };
  const after = s0.prestige.donated + floored;
  const earned = PATRON_TIERS.filter((t) => after >= t.donated && !s0.prestige.titles.includes(t.title));
  const next = PATRON_TIERS.find((t) => after < t.donated && !s0.prestige.titles.includes(t.title));
  const titleNote = earned.length ? `; title earned by this donation: ${earned.map((t) => t.title).join(', ')}`
    : next ? `; next title ${next.title} at ${next.donated} lifetime donated` : '; every patron title already stands';
  const standing = `lifetime donated ${s0.prestige.donated} to ${after}${titleNote}; cosmetic honour sink, never power`;
  if (!afford(c, floored)) return { state: 'incomplete', subject, detail: `${standing}, you hold ${c.points}` };
  return { state: 'ready', subject, detail: standing };
}
export function nftManifestReadiness(s0: MultiverseState, c: Ctx): ClaimReadiness {
  const distinct = Object.values(c.owned ?? {}).filter((n) => n > 0).length;
  const subject = 'unsigned NFT manifest';
  if (!distinct) return { state: 'incomplete', subject, detail: 'own at least one card before sealing a manifest' };
  // Sealing is repeatable and free, so there is no claimed state; the
  // standing checksum is named and minting stays gated either way.
  return { state: 'ready', subject, detail: `local checksum over ${distinct} distinct cards, currently ${s0.prestige.manifest || 'unsealed'}; repeatable and free, minting stays gated behind deployment, audit and your own signature, nothing minted or promised` };
}

// --- 11 Flavor made real ---
export const BAZAAR_POOL = [
  { id: 'bz-pass', name: 'Realm Travel Pass (random realm)', cost: 90, kind: 'pass' },
  { id: 'bz-sugar', name: 'Star Sugar x3', cost: 70, kind: 'item', item: 'Star Sugar', qty: 3 },
  { id: 'bz-frag', name: 'Treasure Map Fragment', cost: 150, kind: 'fragment' },
  { id: 'bz-freeze', name: 'Streak Mercy Freeze', cost: 200, kind: 'freeze' },
  { id: 'bz-herb', name: 'Verdant Herb Bundle x4', cost: 180, kind: 'item', item: 'Verdant Herb Bundle', qty: 4 },
  { id: 'bz-catalyst', name: 'Aether Catalyst x2', cost: 220, kind: 'item', item: 'Aether Catalyst', qty: 2 },
  { id: 'bz-furniture', name: 'Cosmic Furniture Crate', cost: 260, kind: 'furniture' },
  { id: 'bz-candy', name: 'Candy Factory Sugar x5', cost: 110, kind: 'item', item: 'Star Sugar', qty: 5 },
];
export const bazaarStock = (day: string) => [...BAZAAR_POOL].sort((a, b) => hashSeed(day + a.id) - hashSeed(day + b.id)).slice(0, 4);
export const FURNITURE = ['Hearth Throne', 'Star Map Table', 'Tideglass Lamp', 'Ember Bookshelf', 'Portal Rug', 'Realm Banner', 'Candy Counter', 'Minion Bunk', 'Vault Pedestal', 'Faction Standard', 'Rift Mirror', 'Eden Planter'];
export function buyBazaar(s0: MultiverseState, c: Ctx, id: string): MResult {
  const day = ctxDay(c); const stock = bazaarStock(day);
  const def = stock.find((x) => x.id === id); if (!def) return fail(s0, 'That ware is not in today Cosmic Bazaar rotation; stock rotates daily.');
  const bought = s0.bazaar.day === day ? s0.bazaar.bought : [];
  if (bought.includes(id)) return fail(s0, 'Already bought from today rotation; the bazaar restocks tomorrow.');
  if (!afford(c, def.cost)) return fail(s0, `${def.name} costs ${def.cost} E Points.`);
  const s = clone(s0); s.bazaar = { day, bought: [...bought, id] };
  const items: Record<string, number> = {}; let extra = '';
  if (def.kind === 'item' && def.item) { items[def.item] = def.qty ?? 1; extra = ` +${def.qty} ${def.item} to inventory.`; }
  if (def.kind === 'pass') { const realm = REALM_MAP[Math.floor(hashSeed(day + id) * 13)]; s.realm.passes[realm] = (s.realm.passes[realm] ?? 0) + 1; extra = ` Pass is for ${realm}.`; }
  if (def.kind === 'fragment') { s.maps.fragments++; extra = ` Fragments now ${s.maps.fragments}.`; }
  if (def.kind === 'freeze') { if (s.mercy.freezes >= MERCY_FREEZE_CAP) return fail(s0, `Mercy freezes capped at ${MERCY_FREEZE_CAP} held.`); s.mercy.freezes++; extra = ` Freezes held ${s.mercy.freezes}.`; }
  if (def.kind === 'furniture') { const next = FURNITURE.find((f) => !s.decor.owned.includes(f)); if (!next) return fail(s0, 'Every furniture piece already owned.'); s.decor.owned.push(next); extra = ` Crate held: ${next}; place it on the home grid.`; }
  return done(s, `Cosmic Bazaar: bought ${def.name} for ${def.cost} E Points.${extra} Bazaar goods are sinks, never GE-listed for resale loops.`, -def.cost, items, 1);
}
export const CANDIES = [
  { id: 'star-drop', name: 'Star Drop', sugar: 1, buff: 'Sweet focus: +activity flavour for 5 actions' },
  { id: 'ember-chew', name: 'Ember Chew', sugar: 2, buff: 'Warm courage for 8 actions' },
  { id: 'tide-taffy', name: 'Tide Taffy', sugar: 2, buff: 'Still-water calm for 8 actions' },
  { id: 'nexus-nougat', name: 'Nexus Nougat', sugar: 3, buff: 'Portal-sweet clarity for 12 actions' },
];
export function craftCandy(s0: MultiverseState, c: Ctx, id: string): MResult {
  const def = CANDIES.find((x) => x.id === id); if (!def) return fail(s0, 'Unknown candy.');
  if (!haveItem(c, 'Star Sugar', def.sugar)) return fail(s0, `Candy Factory needs ${def.sugar} Star Sugar (bazaar and rifts supply it).`);
  const s = clone(s0); s.candy.stock[id] = (s.candy.stock[id] ?? 0) + 1; s.candy.crafted++;
  return done(s, `Candy Factory crafted ${def.name}; sugar consumed. Candy is consumed for buffs, never sold back (no craft-sell loop).`, 0, { 'Star Sugar': -def.sugar }, 1);
}
export function eatCandy(s0: MultiverseState, _c: Ctx, id: string): MResult {
  const def = CANDIES.find((x) => x.id === id); if (!def) return fail(s0, 'Unknown candy.');
  if ((s0.candy.stock[id] ?? 0) < 1) return fail(s0, `No ${def.name} in the candy jar; craft one first.`);
  const s = clone(s0); s.candy.stock[id]--; s.candy.buff = def.name; s.candy.buffActions = 5 + def.sugar * 2;
  return done(s, `Ate ${def.name}: ${def.buff}. Buffs are flavour and focus, never odds or power for sale.`, 0, {}, 1);
}
export const NPC_CHAIN = [
  { name: 'Mira the Facilitator', text: 'Mira asks which door you would open first: gold, tide, or ember.', choices: ['Gold door', 'Tide door', 'Ember door'] },
  { name: 'Mira the Facilitator', text: 'She hands you a blank map and asks what you would name the first road.', choices: ['Road of Return', 'Road of Becoming', 'Road of Witness'] },
  { name: 'Mira the Facilitator', text: 'A minion is lost between realms; Mira asks how you call it home.', choices: ['By its name', 'By a bell', 'By leaving a light on'] },
  { name: 'Mira the Facilitator', text: 'She shows the Eden gate and asks what a Deen might mean to you.', choices: ['A need to see differently', 'A key of kindness', 'A debt paid in wonder'] },
  { name: 'Mira the Facilitator', text: 'Final lesson: Mira asks what you will build when no one is watching.', choices: ['A home', 'A network', 'A multiverse'] },
];
export function npcStep(s0: MultiverseState, _c: Ctx, choice: string): MResult {
  if (s0.npc.done) return fail(s0, 'Mira chain complete; her lessons stand in your log.');
  const step = NPC_CHAIN[s0.npc.step]; if (!step) return fail(s0, 'Mira chain complete.');
  if (!step.choices.includes(choice)) return fail(s0, `Choose one of: ${step.choices.join(', ')}.`);
  const s = clone(s0); s.npc.choices.push(choice); s.npc.step++;
  const last = s.npc.step >= NPC_CHAIN.length; if (last) s.npc.done = true;
  const reward = last ? 250 : 40;
  return done(s, `${step.name}: "${choice}" recorded. ${last ? 'Chain complete; Mira names you a Facilitator in training.' : `Lesson ${s.npc.step}/${NPC_CHAIN.length} sealed.`} +${reward} E Points, once per step.`, reward, {}, 2);
}
export const PASS_TIERS = [10, 25, 50, 90, 140, 200].map((need, i) => ({ tier: i + 1, need, reward: 50 + i * 50 }));
export const passSeason = (day: string) => day.slice(0, 7);
export function claimPassTier(s0: MultiverseState, c: Ctx): MResult {
  const season = passSeason(ctxDay(c)); const s = clone(s0);
  if (s.pass.season !== season) { s.pass = { season, claimed: [] }; }
  const next = PASS_TIERS.find((t) => !s.pass.claimed.includes(t.tier) && s.activity >= t.need);
  if (!next) { const upcoming = PASS_TIERS.find((t) => !s.pass.claimed.includes(t.tier)); return fail(s0, upcoming ? `Card Pass season ${season}: tier ${upcoming.tier} needs ${upcoming.need} activity (now ${s.activity}). Activity accrues from every multiverse system; no purchase path.` : 'Card Pass season complete; every tier claimed.'); }
  s.pass.claimed.push(next.tier);
  return done(s, `Card Pass ${season} tier ${next.tier} claimed: +${next.reward} E Points. Earned by activity only; the pass is never sold.`, next.reward, {}, 0);
}
export function cardPassReadiness(s0: MultiverseState, c: Ctx): ClaimReadiness {
  const season = passSeason(ctxDay(c));
  const claimed = s0.pass.season === season ? s0.pass.claimed : [];
  const next = PASS_TIERS.find((t) => !claimed.includes(t.tier) && s0.activity >= t.need);
  if (next) return { state: 'ready', subject: `Card Pass season ${season} tier ${next.tier}`, reward: next.reward, detail: `${s0.activity} activity, earned by activity only, the pass is never sold` };
  const upcoming = PASS_TIERS.find((t) => !claimed.includes(t.tier));
  if (!upcoming) return { state: 'claimed', subject: `Card Pass season ${season}`, detail: 'every tier claimed this season' };
  return { state: 'incomplete', subject: `Card Pass season ${season} tier ${upcoming.tier}`, detail: `${s0.activity} of ${upcoming.need} activity; activity accrues from every multiverse system, no purchase path` };
}
export const WIN_PATHS = ['Ascendance', 'Dominion', 'Harmony', 'Discovery'];
export function facilitatorChoose(s0: MultiverseState, c: Ctx, path: string): MResult {
  if (!WIN_PATHS.includes(path)) return fail(s0, `Choose a win path: ${WIN_PATHS.join(', ')}.`);
  const day = ctxDay(c);
  if (s0.facilitator.day === day && s0.facilitator.path) return fail(s0, `Facilitator path set today: ${s0.facilitator.path}. Re-choose tomorrow; paths guide flavour quests, never odds.`);
  const s = clone(s0); s.facilitator = { path, day };
  return done(s, `Facilitator win-path chosen: ${path}. Today arcs, rifts and journeys speak in its voice.`, 0, {}, 1);
}
export const EDEN_RIDDLE = 'Eden opens to a Deen: what must you do to everything, to enter?';
export const EDEN_CHOICES = ['See everything differently', 'Pay the gatekeeper', 'Win every battle'];
export function edenAttempt(s0: MultiverseState, c: Ctx, choice: string): MResult {
  if (s0.eden.solved) return fail(s0, 'Eden gate already opened; Aetheria portal stands revealed.');
  const day = ctxDay(c); const s = clone(s0);
  if (s.eden.attemptsDay !== day) { s.eden.attemptsDay = day; s.eden.attempts = 0; }
  if (s.eden.attempts >= EDEN_ATTEMPTS_PER_DAY) return fail(s0, `Eden gate rests; ${EDEN_ATTEMPTS_PER_DAY} attempts a day, return tomorrow.`);
  s.eden.attempts++;
  if (choice !== EDEN_CHOICES[0]) return done(s, `The gate stays shut; "${choice}" is not the Deen. Attempts today ${s.eden.attempts}/${EDEN_ATTEMPTS_PER_DAY}. Hint lives in Mira chain.`, 0, {}, 0);
  s.eden.solved = true; s.realm.aetheria = true;
  return done(s, 'Eden opens: a Deen, a need to see everything differently. Aetheria portal revealed on the realm map; +150 E Points, once.', 150, {}, 3);
}
export const DICE_ROLLS_PER_DAY = 3;
export const DICE_REWARD_PER_PIP = 5;
export const KARMA_ACTS_PER_DAY = 3;
export const KARMA_GIVE_COST = 25;
export const KARMA_GIVE_POINTS = 2;
export const KARMA_WITNESS_POINTS = 1;
export function rollDice(s0: MultiverseState, c: Ctx): MResult {
  const day = ctxDay(c); const s = clone(s0);
  if (s.dice.day !== day) { s.dice.day = day; s.dice.rolls = 0; }
  if (s.dice.rolls >= DICE_ROLLS_PER_DAY) return fail(s0, `Dice rest until tomorrow; ${DICE_ROLLS_PER_DAY} bounded rolls a day, no stakes, no gambling.`);
  s.dice.rolls++;
  const roll = 1 + Math.floor(hashSeed(day + 'dice' + s.dice.rolls) * 6);
  const reward = roll * DICE_REWARD_PER_PIP;
  return done(s, `Dice rolled ${roll} (roll ${s.dice.rolls}/${DICE_ROLLS_PER_DAY} today): +${reward} E Points. No stake was wagered; bounded daily flavour, never gambling.`, reward, {}, 1);
}
export function karmaAct(s0: MultiverseState, c: Ctx, kind: 'give' | 'witness'): MResult {
  const day = ctxDay(c); const s = clone(s0);
  if (s.dice.karmaDay !== day) { s.dice.karmaDay = day; s.dice.karmaCount = 0; }
  if (s.dice.karmaCount >= KARMA_ACTS_PER_DAY) return fail(s0, `Karma acts bounded at ${KARMA_ACTS_PER_DAY} a day; tomorrow the wheel turns again.`);
  if (kind === 'give' && !afford(c, KARMA_GIVE_COST)) return fail(s0, `Giving needs ${KARMA_GIVE_COST} E Points to give.`);
  s.dice.karmaCount++; s.dice.karma += kind === 'give' ? KARMA_GIVE_POINTS : KARMA_WITNESS_POINTS;
  return done(s, kind === 'give' ? `Gave ${KARMA_GIVE_COST} E Points to a realm stranger; karma ${s.dice.karma}. Bounded, sink-first.` : `Witnessed a realm moment without taking; karma ${s.dice.karma}.`, kind === 'give' ? -KARMA_GIVE_COST : 0, {}, 1);
}

export function diceReadiness(s0: MultiverseState, c: Ctx): ClaimReadiness {
  const rolls = s0.dice.day === ctxDay(c) ? s0.dice.rolls : 0;
  const subject = 'bounded daily dice';
  if (rolls >= DICE_ROLLS_PER_DAY) return { state: 'claimed', subject, detail: `${rolls} of ${DICE_ROLLS_PER_DAY} rolls used today, dice rest until tomorrow` };
  // The seeded roll itself is never spoken ahead of the tap; only the
  // bounded range the handler can pay, from the same constants.
  return { state: 'ready', subject, detail: `roll ${rolls + 1} of ${DICE_ROLLS_PER_DAY} today, no stake wagered, pays ${DICE_REWARD_PER_PIP} to ${6 * DICE_REWARD_PER_PIP} E Points by the roll; bounded daily flavour, never gambling` };
}
export function karmaReadiness(s0: MultiverseState, c: Ctx, kind: 'give' | 'witness'): ClaimReadiness {
  const count = s0.dice.karmaDay === ctxDay(c) ? s0.dice.karmaCount : 0;
  const subject = kind === 'give' ? `${KARMA_GIVE_COST} E Points as a karma act` : 'a realm moment as a karma act';
  if (count >= KARMA_ACTS_PER_DAY) return { state: 'claimed', subject, detail: `${count} of ${KARMA_ACTS_PER_DAY} karma acts used today, tomorrow the wheel turns again; karma ${s0.dice.karma}` };
  const standing = kind === 'give'
    ? `act ${count + 1} of ${KARMA_ACTS_PER_DAY} today, costs ${KARMA_GIVE_COST} E Points as a sink, plus ${KARMA_GIVE_POINTS} karma from ${s0.dice.karma}`
    : `act ${count + 1} of ${KARMA_ACTS_PER_DAY} today, plus ${KARMA_WITNESS_POINTS} karma from ${s0.dice.karma}, nothing taken`;
  if (kind === 'give' && !afford(c, KARMA_GIVE_COST)) return { state: 'incomplete', subject, detail: `${standing}, you hold ${c.points}` };
  return { state: 'ready', subject, detail: standing };
}

// --- 12 New immersion ---
export const SEASONAL_EVENTS = [
  { id: 'solstice-lanterns', name: 'Solstice Lanterns', months: [12, 1], reward: 120 },
  { id: 'spring-bloom', name: 'Realm Bloom Festival', months: [3, 4], reward: 120 },
  { id: 'summer-ember', name: 'Ember Court Games', months: [6, 7], reward: 120 },
  { id: 'harvest-ledger', name: 'Harvest Ledger Fair', months: [9, 10], reward: 120 },
  { id: 'tide-turning', name: 'Tide Turning', months: [2, 5, 8, 11], reward: 120 },
];
export const seasonalFor = (day: string) => SEASONAL_EVENTS.find((e) => e.months.includes(Number(day.slice(5, 7)))) ?? SEASONAL_EVENTS[0];
export function claimSeasonal(s0: MultiverseState, c: Ctx): MResult {
  const day = ctxDay(c); const ev = seasonalFor(day); const key = `${ev.id}@${day.slice(0, 7)}`;
  if (s0.seasonal.claimed.includes(key)) return fail(s0, `${ev.name} already celebrated this month.`);
  const s = clone(s0); s.seasonal.claimed.push(key); s.maps.fragments++;
  return done(s, `World event ${ev.name} (seasonal, by date): +${ev.reward} E Points and +1 map fragment, once this month.`, ev.reward, {}, 2);
}
export function seasonalReadiness(s0: MultiverseState, c: Ctx): ClaimReadiness {
  const day = ctxDay(c); const ev = seasonalFor(day); const key = `${ev.id}@${day.slice(0, 7)}`;
  const subject = `${ev.name} seasonal world event`;
  if (s0.seasonal.claimed.includes(key)) return { state: 'claimed', subject, detail: 'a new celebration opens next month' };
  return { state: 'ready', subject, reward: ev.reward, detail: 'plus 1 map fragment, once this month' };
}
export const RIFT_DEPTHS = 5;
export function delveRift(s0: MultiverseState, c: Ctx, choice: string): MResult {
  const day = ctxDay(c); const s = clone(s0);
  if (s.rift.day !== day) { s.rift = { day, depth: 0, claimedDay: s.rift.claimedDay, choices: [] }; }
  if (s.rift.depth >= RIFT_DEPTHS) return fail(s0, 'Today mystery rift fully delved; a new seeded rift opens tomorrow.');
  if (!['Left shimmer', 'Right echo', 'Straight into gold'].includes(choice)) return fail(s0, 'Choose a rift path: Left shimmer, Right echo, or Straight into gold.');
  s.rift.depth++; s.rift.choices.push(choice);
  const seed = hashSeed(day + 'rift' + s.rift.depth + choice);
  const reward = 15 + Math.floor(seed * 30) + s.rift.depth * 5;
  const sugar = seed > 0.6 ? 1 : 0;
  const last = s.rift.depth >= RIFT_DEPTHS;
  if (last) s.maps.fragments++;
  return done(s, `Mystery rift depth ${s.rift.depth}/${RIFT_DEPTHS} via ${choice}: +${reward} E Points${sugar ? ', +1 Star Sugar' : ''}${last ? ', rift heart reached, +1 map fragment' : ''}. Daily seeded delve; deterministic for the day and path.`, reward, sugar ? { 'Star Sugar': 1 } : {}, 1);
}
export function assembleMap(s0: MultiverseState, _c: Ctx): MResult {
  if (s0.maps.fragments < MAP_FRAGMENTS_PER_MAP) return fail(s0, `Treasure map needs ${MAP_FRAGMENTS_PER_MAP} fragments (have ${s0.maps.fragments}); minions, rifts, bazaar and seasons supply them.`);
  const s = clone(s0); s.maps.fragments -= MAP_FRAGMENTS_PER_MAP; s.maps.maps++;
  return done(s, `Treasure map assembled (${s.maps.maps} held). Dig once a day in any realm.`, 0, {}, 1);
}
export const TREASURE_DIG_BASE_REWARD = 120;
export const TREASURE_DIG_REWARD_RANGE = 180;
export const TREASURE_DIG_SUGAR = 2;
export function digTreasure(s0: MultiverseState, c: Ctx): MResult {
  const day = ctxDay(c);
  if (s0.maps.maps < 1) return fail(s0, `No assembled treasure map; gather ${MAP_FRAGMENTS_PER_MAP} fragments first.`);
  if (s0.maps.digDay === day) return fail(s0, 'One dig a day; the earth keeps its own pace.');
  const s = clone(s0); s.maps.maps--; s.maps.digDay = day;
  const spot = `${s.realm.current}@${day}`; s.maps.dug.push(spot);
  const reward = TREASURE_DIG_BASE_REWARD + Math.floor(hashSeed(spot) * TREASURE_DIG_REWARD_RANGE);
  return done(s, `Dug in ${s.realm.current} where the map crossed: +${reward} E Points and +${TREASURE_DIG_SUGAR} Star Sugar. Bounded by map supply and one dig daily.`, reward, { 'Star Sugar': TREASURE_DIG_SUGAR }, 2);
}
export function treasureDigReadiness(s0: MultiverseState, c: Ctx): ClaimReadiness {
  const subject = `where the treasure map crosses in ${s0.realm.current}`;
  // Mirror digTreasure gate order: map held first, then one dig a day.
  if (s0.maps.maps < 1) return { state: 'incomplete', subject, detail: `no assembled treasure map, ${s0.maps.fragments} of ${MAP_FRAGMENTS_PER_MAP} fragments held; minions, rifts, bazaar and seasons supply them` };
  if (s0.maps.digDay === ctxDay(c)) return { state: 'claimed', subject, detail: `${s0.maps.maps} assembled map${s0.maps.maps === 1 ? '' : 's'} held, one dig a day, the earth keeps its own pace` };
  // The seeded reward is never spoken ahead of the tap; only the
  // bounded range the handler can pay, from the same constants.
  return { state: 'ready', subject, detail: `${s0.maps.maps} assembled map${s0.maps.maps === 1 ? '' : 's'} held, one map consumed, pays ${TREASURE_DIG_BASE_REWARD} to ${TREASURE_DIG_BASE_REWARD + TREASURE_DIG_REWARD_RANGE - 1} E Points plus ${TREASURE_DIG_SUGAR} Star Sugar, once today` };
}
export function placeFurniture(s0: MultiverseState, _c: Ctx, piece: string, cell: number): MResult {
  if (!s0.decor.owned.includes(piece)) return fail(s0, `${piece} not owned; Cosmic Bazaar crates and quests supply furniture.`);
  if (cell < 0 || cell >= DECOR_GRID_CELLS) return fail(s0, `Home grid has ${DECOR_GRID_CELLS} cells.`);
  const s = clone(s0);
  const existing = s.decor.grid.indexOf(piece); if (existing >= 0) s.decor.grid[existing] = '';
  s.decor.grid[cell] = piece;
  return done(s, `${piece} placed on home grid cell ${cell + 1}/${DECOR_GRID_CELLS}; layout persists in your save. A home that looks like you is a reason to return.`, 0, {}, 0); // activity 0: rearranging furniture is free
}
export const JOURNEYS = [
  { id: 'minion-road', name: 'The Minion Road', steps: ['Your minion finds a fork signed in two hands.', 'A toll bridge asks for a story instead of coin.', 'The road ends at a door with your name half-carved.'] },
  { id: 'companion-tide', name: 'Companion of the Tide', steps: ['Your companion hears a bell under the water.', 'A tide pool reflects a realm you have not visited.', 'The bell surfaces, small and gold.'] },
  { id: 'facilitator-walk', name: 'The Facilitator Walk', steps: ['Mira walks beside you without speaking.', 'She points at a door you built and forgot.', 'She asks who the door is for now.'] },
];
export const JOURNEY_STEP_REWARD = 35;
export const JOURNEY_FINAL_REWARD = 150;
export function journeyStep(s0: MultiverseState, _c: Ctx, journeyId: string, choice: string): MResult {
  const def = JOURNEYS.find((j) => j.id === journeyId); if (!def) return fail(s0, 'Unknown journey.');
  const s = clone(s0);
  if (s.journey.id !== journeyId) { if (s.journey.done.includes(journeyId)) return fail(s0, `${def.name} already completed; its choices stand.`); s.journey = { id: journeyId, step: 0, choices: [], done: s.journey.done }; }
  if (s.journey.step >= def.steps.length) return fail(s0, `${def.name} complete.`);
  s.journey.choices.push(choice); s.journey.step++;
  const last = s.journey.step >= def.steps.length;
  if (last) { s.journey.done.push(journeyId); s.maps.fragments++; }
  const reward = last ? JOURNEY_FINAL_REWARD : JOURNEY_STEP_REWARD;
  return done(s, `${def.name}: ${def.steps[s.journey.step - 1]} You chose "${choice}". +${reward} E Points${last ? ', journey complete, +1 map fragment' : ''}. Branching choices are recorded and shape the log.`, reward, {}, 2);
}
export function journeyReadiness(s0: MultiverseState, journeyId: string): ClaimReadiness {
  const def = JOURNEYS.find((j) => j.id === journeyId);
  if (!def) return { state: 'incomplete', subject: 'journey', detail: 'unknown journey' };
  const subject = `${def.name} journey`;
  if (s0.journey.done.includes(journeyId)) return { state: 'claimed', subject, detail: 'its choices stand in the log' };
  const onThis = s0.journey.id === journeyId;
  const step = onThis ? s0.journey.step : 0;
  if (step >= def.steps.length) return { state: 'claimed', subject, detail: 'complete, its choices stand in the log' };
  const last = step + 1 >= def.steps.length;
  // Starting a different journey resets the one on the road; say so
  // before the tap, the handler does it without asking.
  const other = !onThis && s0.journey.id && s0.journey.step > 0
    ? `; starting here switches from ${JOURNEYS.find((j) => j.id === s0.journey.id)?.name ?? s0.journey.id} at step ${s0.journey.step} and resets that progress` : '';
  return { state: 'ready', subject, reward: last ? JOURNEY_FINAL_REWARD : JOURNEY_STEP_REWARD, detail: `step ${step + 1} of ${def.steps.length}${last ? ', plus 1 map fragment, journey complete' : ''}${other}` };
}
export const ARC_STEP_REWARD = 40;
export const ARC_FINAL_REWARD = 200;
export const ARC_STEPS = ['A letter arrives with no sender, only a realm stamp.', 'The stamp matches a door in your home.', 'Behind the door, a younger you is building something.', 'You leave one tool and take one lesson.'];
export function arcStep(s0: MultiverseState, c: Ctx, choice: string): MResult {
  const wk = weekKeyOf(ctxDay(c)); const s = clone(s0);
  if (s.arc.key !== wk) { s.arc = { key: wk, step: 0, choices: [], claimed: s.arc.claimed }; }
  if (s.arc.step >= ARC_STEPS.length) return fail(s0, 'This week story arc complete; a new chapter opens next week.');
  s.arc.choices.push(choice); s.arc.step++;
  const last = s.arc.step >= ARC_STEPS.length;
  if (last && !s.arc.claimed.includes(wk)) s.arc.claimed.push(wk);
  const reward = last ? ARC_FINAL_REWARD : ARC_STEP_REWARD;
  return done(s, `Weekly story arc ${s.arc.step}/${ARC_STEPS.length}: ${ARC_STEPS[s.arc.step - 1]} You chose "${choice}". +${reward} E Points${last ? '; chapter sealed for the week' : ''}.`, reward, {}, 2);
}
export function arcReadiness(s0: MultiverseState, c: Ctx): ClaimReadiness {
  const wk = weekKeyOf(ctxDay(c));
  const step = s0.arc.key === wk ? s0.arc.step : 0;
  const subject = 'weekly story arc';
  if (step >= ARC_STEPS.length) return { state: 'claimed', subject, detail: `chapter sealed for the week, ${ARC_STEPS.length} of ${ARC_STEPS.length} steps read, a new chapter opens next week` };
  const last = step + 1 >= ARC_STEPS.length;
  return { state: 'ready', subject, reward: last ? ARC_FINAL_REWARD : ARC_STEP_REWARD, detail: `step ${step + 1} of ${ARC_STEPS.length}: ${ARC_STEPS[step]}${last ? '; final step seals the chapter for the week' : ''}` };
}
export function useMercyFreeze(s0: MultiverseState, c: Ctx): MResult {
  const day = ctxDay(c);
  if (s0.mercy.freezes < 1) return fail(s0, 'No streak mercy freezes held; bazaar and milestones supply them.');
  if (s0.mercy.usedDay === day) return fail(s0, 'Mercy already invoked today.');
  const s = clone(s0); s.mercy.freezes--; s.mercy.usedDay = day;
  return done(s, `Streak mercy freeze invoked for ${day}: a missed day will not break your streak. ${s.mercy.freezes} held. Mercy is a mechanic, not a purchase.`, 0, {}, 1);
}
export function earnMercy(s0: MultiverseState, _c: Ctx): MResult {
  const need = MERCY_EARN_ACTIVITY_STEP * (s0.mercy.earned + 1);
  if (s0.activity < need) return fail(s0, `Next earned mercy freeze at ${need} activity (now ${s0.activity}).`);
  if (s0.mercy.freezes >= MERCY_FREEZE_CAP) return fail(s0, `Mercy freezes capped at ${MERCY_FREEZE_CAP} held; spend one before earning more.`);
  const s = clone(s0); s.mercy.earned++; s.mercy.freezes++;
  return done(s, `Mercy freeze earned by activity (${s.mercy.freezes} held).`, 0, {}, 0);
}
export function mercyInvokeReadiness(s0: MultiverseState, c: Ctx): ClaimReadiness {
  const subject = 'streak mercy freeze';
  // Mirror useMercyFreeze gate order: freezes held, then once today.
  if (s0.mercy.freezes < 1) return { state: 'incomplete', subject, detail: 'no streak mercy freezes held; bazaar and milestones supply them' };
  if (s0.mercy.usedDay === ctxDay(c)) return { state: 'claimed', subject, detail: `${s0.mercy.freezes} held, mercy already invoked today` };
  return { state: 'ready', subject, detail: `${s0.mercy.freezes} held, one freeze consumed so a missed day will not break your streak, once today` };
}
export function mercyEarnReadiness(s0: MultiverseState, _c: Ctx): ClaimReadiness {
  const need = MERCY_EARN_ACTIVITY_STEP * (s0.mercy.earned + 1);
  const subject = 'mercy freeze by activity';
  // Mirror earnMercy gate order: activity first, then the held cap.
  if (s0.activity < need) return { state: 'incomplete', subject, detail: `${s0.activity} of ${need} multiverse activity for the next earned freeze, ${s0.mercy.freezes} of ${MERCY_FREEZE_CAP} held` };
  if (s0.mercy.freezes >= MERCY_FREEZE_CAP) return { state: 'incomplete', subject, detail: `${s0.activity} of ${need} activity met, but freezes are capped at ${MERCY_FREEZE_CAP} held; spend one before earning more` };
  return { state: 'ready', subject, detail: `${s0.activity} of ${need} multiverse activity, ${s0.mercy.freezes} of ${MERCY_FREEZE_CAP} freezes held` };
}
export const CODEX_REWARDS = [{ id: 'codex-10', need: 10, reward: 100 }, { id: 'codex-25', need: 25, reward: 250 }, { id: 'codex-50', need: 50, reward: 600 }, { id: 'codex-72', need: 72, reward: 1200 }];
export function claimCodex(s0: MultiverseState, c: Ctx): MResult {
  const distinct = Object.values(c.owned ?? {}).filter((n) => n > 0).length;
  const next = CODEX_REWARDS.find((r) => distinct >= r.need && !s0.codex.claimed.includes(r.id));
  if (!next) { const up = CODEX_REWARDS.find((r) => !s0.codex.claimed.includes(r.id)); return fail(s0, up ? `Codex completion: ${distinct} distinct cards; next reward at ${up.need}.` : 'Codex completion rewards all claimed; the collection stands complete.'); }
  const s = clone(s0); s.codex.claimed.push(next.id);
  return done(s, `Collection codex milestone ${next.need} distinct cards: +${next.reward} E Points, once.`, next.reward, {}, 2);
}
export function codexReadiness(s0: MultiverseState, c: Ctx): ClaimReadiness {
  const distinct = Object.values(c.owned ?? {}).filter((n) => n > 0).length;
  const next = CODEX_REWARDS.find((r) => distinct >= r.need && !s0.codex.claimed.includes(r.id));
  if (next) return { state: 'ready', subject: `codex completion reward at ${next.need} distinct cards`, reward: next.reward, detail: `${distinct} distinct cards held, claim once` };
  const up = CODEX_REWARDS.find((r) => !s0.codex.claimed.includes(r.id));
  if (!up) return { state: 'claimed', subject: 'codex completion rewards', detail: 'all claimed, the collection stands complete' };
  return { state: 'incomplete', subject: `codex completion reward at ${up.need} distinct cards`, detail: `${distinct} of ${up.need} distinct cards held` };
}
export const BOSS_EXT = [
  { id: 'boss-mirror', name: 'Mirror of the Facilitator', needWins: 10, reward: 300 },
  { id: 'boss-ledger', name: 'The Living Ledger', needWins: 25, reward: 600 },
  { id: 'boss-eden', name: 'Warden of the Eden Gate', needWins: 50, reward: 1200 },
  { id: 'boss-multiverse', name: 'Sovereign of the Multiverse', needWins: 100, reward: 2500 },
];
export function challengeBossExt(s0: MultiverseState, c: Ctx, id: string): MResult {
  const def = BOSS_EXT.find((b) => b.id === id); if (!def) return fail(s0, 'Unknown extended boss.');
  if (s0.bossExt.cleared.includes(id)) return fail(s0, `${def.name} already cleared; the ladder remembers.`);
  if ((c.wins ?? 0) < def.needWins) return fail(s0, `${def.name} demands ${def.needWins} profile battle wins (now ${c.wins ?? 0}); earn them in Galactic battle.`);
  const s = clone(s0); s.bossExt.cleared.push(id);
  return done(s, `Boss ladder extension cleared: ${def.name}, +${def.reward} E Points, once. The ladder keeps climbing past the Discord ceiling.`, def.reward, {}, 3);
}
export const CRAFT_QUESTS = [{ id: 'craft-5', need: 5, reward: 100 }, { id: 'craft-20', need: 20, reward: 300 }, { id: 'craft-50', need: 50, reward: 700 }];
export function claimCraftQuest(s0: MultiverseState, c: Ctx): MResult {
  const crafts = c.counts?.crafts ?? 0;
  const next = CRAFT_QUESTS.find((q) => crafts >= q.need && !s0.craftQuests.claimed.includes(q.id));
  if (!next) { const up = CRAFT_QUESTS.find((q) => !s0.craftQuests.claimed.includes(q.id)); return fail(s0, up ? `Crafting chain quest: ${crafts} crafts; next at ${up.need}. Craft in ESC or the Candy Factory.` : 'Crafting chain quests complete.'); }
  const s = clone(s0); s.craftQuests.claimed.push(next.id);
  return done(s, `Crafting chain quest ${next.need} crafts: +${next.reward} E Points, once.`, next.reward, {}, 2);
}
export function craftQuestReadiness(s0: MultiverseState, c: Ctx): ClaimReadiness {
  const crafts = c.counts?.crafts ?? 0;
  const next = CRAFT_QUESTS.find((q) => crafts >= q.need && !s0.craftQuests.claimed.includes(q.id));
  if (next) return { state: 'ready', subject: `crafting chain quest at ${next.need} crafts`, reward: next.reward, detail: `${crafts} crafts counted, claim once` };
  const up = CRAFT_QUESTS.find((q) => !s0.craftQuests.claimed.includes(q.id));
  if (!up) return { state: 'claimed', subject: 'crafting chain quests', detail: 'all claimed' };
  return { state: 'incomplete', subject: `crafting chain quest at ${up.need} crafts`, detail: `${crafts} of ${up.need} crafts; craft in ESC or the Candy Factory` };
}
export const SYNERGY_QUESTS = [{ id: 'syn-2', need: 2, reward: 120 }, { id: 'syn-3', need: 3, reward: 320 }, { id: 'syn-4', need: 4, reward: 700 }]; // deckSynergies caps at 4 links
export function claimSynergyQuest(s0: MultiverseState, c: Ctx, synergyCount: number): MResult {
  const next = SYNERGY_QUESTS.find((q) => synergyCount >= q.need && !s0.synergyQuests.claimed.includes(q.id));
  if (!next) { const up = SYNERGY_QUESTS.find((q) => !s0.synergyQuests.claimed.includes(q.id)); return fail(s0, up ? `Card synergy quest: current deck shows ${synergyCount} synergy links; next reward at ${up.need}. Build realm/type/keyword links in the deckbuilder.` : 'Synergy quests complete.'); }
  const s = clone(s0); s.synergyQuests.claimed.push(next.id);
  return done(s, `Card synergy quest ${next.need} links: +${next.reward} E Points, once.`, next.reward, {}, 2);
}
export function synergyQuestReadiness(s0: MultiverseState, synergyCount: number): ClaimReadiness {
  const next = SYNERGY_QUESTS.find((q) => synergyCount >= q.need && !s0.synergyQuests.claimed.includes(q.id));
  if (next) return { state: 'ready', subject: `card synergy quest at ${next.need} links`, reward: next.reward, detail: `current deck shows ${synergyCount} synergy links, claim once` };
  const up = SYNERGY_QUESTS.find((q) => !s0.synergyQuests.claimed.includes(q.id));
  if (!up) return { state: 'claimed', subject: 'card synergy quests', detail: 'all claimed' };
  return { state: 'incomplete', subject: `card synergy quest at ${up.need} links`, detail: `current deck shows ${synergyCount} of ${up.need} synergy links; build realm, type and keyword links in the deckbuilder` };
}
export const QUEST_BRANCH_ROADS = ['Road of Wealth', 'Road of Love', 'Road of Power', 'Road of Peace'];
export const QUEST_BRANCH_STEPS = 4;
export const QUEST_BRANCH_FIRST_REWARD = 50;
export const QUEST_BRANCH_STEP_REWARD = 60;
export const QUEST_BRANCH_FINAL_REWARD = 300;
export function questBranchStep(s0: MultiverseState, _c: Ctx, choice: string): MResult {
  if (s0.questBranch.done) return fail(s0, 'Branching quest chain complete; your road stands in the log.');
  const s = clone(s0);
  if (!s.questBranch.choice) {
    if (!QUEST_BRANCH_ROADS.includes(choice)) return fail(s0, 'Choose your road: Wealth, Love, Power, or Peace.');
    s.questBranch.choice = choice; s.questBranch.step = 1;
    return done(s, `Branching quest chain: ${choice} chosen. The chain now forks by your allegiance; +${QUEST_BRANCH_FIRST_REWARD} E Points.`, QUEST_BRANCH_FIRST_REWARD, {}, 2);
  }
  s.questBranch.step++;
  const last = s.questBranch.step >= QUEST_BRANCH_STEPS; if (last) s.questBranch.done = true;
  const reward = last ? QUEST_BRANCH_FINAL_REWARD : QUEST_BRANCH_STEP_REWARD;
  return done(s, `${s.questBranch.choice} step ${s.questBranch.step}/${QUEST_BRANCH_STEPS}: "${choice}" recorded; the branch bends around your choice. +${reward} E Points${last ? '; chain complete' : ''}.`, reward, {}, 2);
}
export function questBranchReadiness(s0: MultiverseState, choice: string): ClaimReadiness {
  const roads = QUEST_BRANCH_ROADS.join(', ');
  if (s0.questBranch.done) return { state: 'claimed', subject: `${s0.questBranch.choice || 'branching quest'} chain`, detail: 'your road stands in the log' };
  if (!s0.questBranch.choice) {
    if (!QUEST_BRANCH_ROADS.includes(choice)) return { state: 'incomplete', subject: 'branching quest next fork', detail: `choose your road first: ${roads}` };
    return { state: 'ready', subject: choice, reward: QUEST_BRANCH_FIRST_REWARD, detail: `step 1 of ${QUEST_BRANCH_STEPS}; the chain then forks by your allegiance` };
  }
  const nextStep = s0.questBranch.step + 1;
  const last = nextStep >= QUEST_BRANCH_STEPS;
  return { state: 'ready', subject: `${choice} fork`, reward: last ? QUEST_BRANCH_FINAL_REWARD : QUEST_BRANCH_STEP_REWARD, detail: `step ${nextStep} of ${QUEST_BRANCH_STEPS} on ${s0.questBranch.choice}${last ? ', chain complete' : ''}` };
}

// Lane 4s World empty states: every dead-end plain note in the World
// stack gets state-aware copy with an honest next step and its gate.
// Pure; the screen renders the shared EmptyState block announcing.
export type MultiverseEmptySection = 'log' | 'trips' | 'orders' | 'history' | 'stakes' | 'offers' | 'furniture';
export function multiverseEmptyCopy(section: MultiverseEmptySection, opts: { ownedMinions?: number; points?: number; allianceName?: string; furnitureOwned?: number } = {}): { title: string; detail: string } {
  const owned = Math.max(0, Math.floor(opts.ownedMinions ?? 0));
  const points = Math.max(0, Math.floor(opts.points ?? 0));
  switch (section) {
    case 'log': return { title: 'No Multiverse log entries yet', detail: 'Your first World action writes here; send a minion, place an order, travel a realm, or roll the bounded dice below. Local save only; online play, onchain staking, NFT minting and ENET delivery stay gated.' };
    case 'trips': return owned > 0
      ? { title: 'No minion trips on the road', detail: `You own ${owned} minion${owned === 1 ? '' : 's'} standing idle. Send one on a timed trip below; offline elapsed time counts by timestamp, and claiming on return pays the named reward.` }
      : { title: 'No minions, no trips yet', detail: `Buy your first minion below, cheapest ${Math.min(...MINIONS.map((m) => m.cost))} E Points, then send it on a timed trip. You hold ${points} E Points; trips pay bounded rewards, never prize odds.` };
    case 'orders': return { title: 'No open Grand Exchange orders', detail: `Place a limit buy or sell below against labelled house liquidity; no fake players. Escrow holds points or items, crossed orders fill, the ${GE_FEE_PCT}% fee burns, and orders expire in ${GE_EXPIRY_DAYS} days with escrow refunded.` };
    case 'history': return { title: 'No Grand Exchange history yet', detail: 'Settled, filled and expired orders write here. Place an order above, then settle against today house liquidity; bazaar and candy goods are never GE-listed, so no buy-craft-sell loop exists.' };
    case 'stakes': return { title: 'No in-game stakes locked', detail: points >= 500
      ? `Stake 500 or 2,000 E Points above for ${VAULT_LOCK_DAYS} days at +${VAULT_BONUS_PCT}% on claim. In-game only; onchain staking stays gated behind deployment, audit and your signature.`
      : `Staking starts at 100 E Points for ${VAULT_LOCK_DAYS} days at +${VAULT_BONUS_PCT}% on claim; you hold ${points}. Earn in E School first. In-game only; onchain staking stays gated.` };
    case 'offers': return { title: 'No open local trade offers', detail: opts.allianceName
      ? 'Post the local snapshot trade board or escrow an offer above. Trading is local and snapshot-labelled; online trading stays backend gated, with honest refusal instead of fake counterparties.'
      : 'Post the local snapshot trade board or escrow an offer above; creating a local alliance first is optional. Online trading stays backend gated, never faked.' };
    case 'furniture': return { title: `Home grid empty; 0 of ${DECOR_GRID_CELLS} cells filled`, detail: (opts.furnitureOwned ?? 0) > 0
      ? 'Place an owned piece into the first empty cell below; layout persists in your save.'
      : 'No furniture owned yet. Cosmic Bazaar crates supply pieces on rotation; place them on this grid once owned. Nothing here is bought with real money.' };
  }
}
export const MULTIVERSE_SYSTEMS = ['Minions', 'GE order book', 'Staking vault (in-game)', 'Paper portfolio', 'Realm travel map', 'Faction', 'Alliance (local)', 'Card trading (local)', 'Card level + evolution', 'Capes/prestige/titles/patron/NFT manifest', 'Cosmic Bazaar', 'Candy Factory', 'NPC companion chain', 'Transportation Cards', 'Card Pass', 'Facilitator win-path', 'Eden gate', 'Dice + karma (bounded)', 'Seasonal world event', 'Mystery rifts', 'Treasure maps', 'Home decoration grid', 'Companion/minion journeys', 'Weekly story arcs', 'Streak mercy freeze', 'Codex completion', 'Boss ladder extension', 'Crafting chain quests', 'Card synergy quests', 'Branching quest chain'];
