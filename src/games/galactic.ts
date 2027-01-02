// Galactic Odyssey playable prototype core; local only, PvP needs a backend.
export type CardType = 'Ascendant' | 'Relic' | 'Wall' | 'Tower' | 'Lab' | 'Garden' | 'Turret' | 'Blessing';
export type Rarity = 'Common' | 'Rare' | 'Epic' | 'Legendary' | 'Celestial' | 'Mythic' | 'Prismatic';
export interface GCard { id: string; name: string; type: CardType; rarity: Rarity; power: number; cost: number; realm: string; text: string; }
export const REALMS = ['Emberia','Aquaria','Aerthos','Zephyria','Celestia','Umbra','Luxoria','Tenebra','Sylvaria','Vulcania','Glaciara','Aridian','Celestial Nexus','Aetheria'];
const c = (id:string,name:string,type:CardType,rarity:Rarity,power:number,cost:number,realm:string,text:string):GCard=>({id,name,type,rarity,power,cost,realm,text});
export const CARDS: GCard[] = [
 c('a1','Aurelia, Dawn Ascendant','Ascendant','Legendary',9,5,'Luxoria','Radiance that refuses retreat.'),
 c('a2','Kael of the Ember Court','Ascendant','Epic',7,4,'Emberia','Fire disciplined into form.'),
 c('a3','Nerissa Tidecaller','Ascendant','Rare',5,3,'Aquaria','The deep answers her cadence.'),
 c('a4','Sylas Thornwarden','Ascendant','Common',3,2,'Sylvaria','Roots remember every oath.'),
 c('r1','Crown of the First E','Relic','Legendary',8,5,'Celestial Nexus','Sovereignty, sealed in gold.'),
 c('r2','Ledger of Living Stars','Relic','Epic',6,4,'Celestia','Every debt of light recorded.'),
 c('r3','Tideglass Compass','Relic','Rare',4,2,'Aquaria','Points toward honest water.'),
 c('r4','Ember Signet','Relic','Common',2,1,'Emberia','A small seal, a kept promise.'),
 c('w1','Bastion of Aetheria','Wall','Legendary',8,4,'Aetheria','The sky itself stands guard.'),
 c('w2','Glacier Aegis Wall','Wall','Epic',6,3,'Glaciara','Cold patience, absolute refusal.'),
 c('w3','Vinebound Rampart','Wall','Rare',4,2,'Sylvaria','Growth that will not yield.'),
 c('w4','Sandstone Bulwark','Wall','Common',3,1,'Aridian','Desert stone, desert resolve.'),
 c('t1','Spire of Celestia','Tower','Legendary',9,5,'Celestia','It watches beyond the veil.'),
 c('t2','Stormspire of Zephyria','Tower','Epic',7,4,'Zephyria','Lightning kept on a leash.'),
 c('t3','Umbral Watchtower','Tower','Rare',5,3,'Umbra','Darkness, employed as a sentry.'),
 c('t4','Harbor Beacon','Tower','Common',3,2,'Aquaria','Light for returning fleets.'),
 c('l1','Nexus Crucible Lab','Lab','Legendary',8,5,'Celestial Nexus','Where relics learn new names.'),
 c('l2','Volcanic Forge Lab','Lab','Epic',6,3,'Vulcania','Heat, measured to the breath.'),
 c('l3','Frost Archive Lab','Lab','Rare',4,2,'Glaciara','Knowledge preserved in ice.'),
 c('l4','Field Alchemy Tent','Lab','Common',2,1,'Aerthos','Small experiments, honest results.'),
 c('g1','Garden of Tenebra Blooms','Garden','Legendary',7,4,'Tenebra','Flowers that open at midnight.'),
 c('g2','Luxorian Sun Garden','Garden','Epic',6,3,'Luxoria','Harvests light by the hour.'),
 c('g3','Sylvarian Heart Grove','Garden','Rare',4,2,'Sylvaria','The forest provides, in season.'),
 c('g4','Aridian Oasis Garden','Garden','Common',3,1,'Aridian','Life, defended drop by drop.'),
 c('u1','Aether Lance Turret','Turret','Legendary',10,6,'Aetheria','One lance, one verdict.'),
 c('u2','Magma Mortar Turret','Turret','Epic',7,4,'Vulcania','The mountain answers back.'),
 c('u3','Gale Repeater Turret','Turret','Rare',5,3,'Zephyria','Wind, given a rhythm.'),
 c('u4','Stone Slinger Turret','Turret','Common',3,1,'Aerthos','Simple, stubborn, effective.'),
 c('b1','Blessing of the Golden Touch','Blessing','Legendary',8,4,'Luxoria','What discipline touches, multiplies.'),
 c('b2','Blessing of Still Waters','Blessing','Epic',6,3,'Aquaria','Calm is a weapon mastered.'),
 c('b3','Blessing of Ember Resolve','Blessing','Rare',4,2,'Emberia','Warmth that does not waver.'),
 c('b4','Blessing of First Steps','Blessing','Common',2,1,'Celestia','Every odyssey honors its start.'),
 c('x1','Seraphine of the Ninth Dawn','Ascendant','Prismatic',14,7,'Celestial Nexus','Dawn, multiplied beyond counting.'),
 c('x2','Orin the Starforged','Ascendant','Mythic',12,6,'Aetheria','Forged where stars keep counsel.'),
 c('x3','Lyra Veilwalker','Ascendant','Celestial',11,6,'Celestia','She walks the veil without tearing it.'),
 c('x4','Crown of Returning Light','Relic','Celestial',10,6,'Luxoria','Light that always finds its sovereign.'),
 c('x5','Heart of the First Forge','Relic','Mythic',11,6,'Vulcania','The first fire, still beating.'),
 c('x6','Compass of Sovereign Roads','Relic','Epic',7,4,'Aerthos','Every road bends toward home.'),
 c('x7','Bastion of the Hearth Star','Wall','Celestial',11,5,'Celestia','A home defended by a star.'),
 c('x8','Prismglass Aegis','Wall','Prismatic',13,6,'Celestial Nexus','Every color stands guard at once.'),
 c('x9','Thornwall of Sylvaria','Wall','Rare',5,2,'Sylvaria','The forest says no, kindly.'),
 c('x10','Spire of the Listening Sky','Tower','Mythic',12,6,'Zephyria','It hears weather before weather speaks.'),
 c('x11','Tower of Ember Ledgers','Tower','Epic',8,4,'Emberia','Accounts kept in honest fire.'),
 c('x12','Beacon of the Returning Fleet','Tower','Common',4,2,'Aquaria','Light for every honest return.'),
 c('x13','Crucible of Second Names','Lab','Celestial',10,5,'Celestial Nexus','What enters unnamed leaves sovereign.'),
 c('x14','Archive of Living Equations','Lab','Legendary',9,5,'Celestia','The math breathes; the proof holds.'),
 c('x15','Tidepool Experiment Bench','Lab','Rare',5,3,'Aquaria','Small pools, deep answers.'),
 c('x16','Garden of Sovereign Blooms','Garden','Legendary',9,5,'Luxoria','Blooms that answer to discipline.'),
 c('x17','Midnight Orchard of Tenebra','Garden','Epic',7,4,'Tenebra','Fruit ripened in honored darkness.'),
 c('x18','Herb Spiral of Aerthos','Garden','Common',3,1,'Aerthos','Medicine arranged as a spiral.'),
 c('x19','Lance of the Prism Court','Turret','Legendary',11,6,'Celestial Nexus','One lance, every spectrum.'),
 c('x20','Stormglass Repeater','Turret','Epic',8,4,'Zephyria','Lightning, filed and fired.'),
 c('x21','Hearthfire Mortar','Turret','Rare',6,3,'Emberia','The hearth defends its own.'),
 c('x22','Blessing of the Sovereign Hearth','Blessing','Legendary',10,5,'Luxoria','Home is the first kingdom.'),
 c('x23','Blessing of Swift Return','Blessing','Rare',5,2,'Zephyria','Swift feet, safe arrival.'),
 c('x24','Blessing of Honest Ledgers','Blessing','Common',3,1,'Aerthos','Numbers kept clean, conscience cleaner.'),
 c('y1','Umbral Sovereign, Keeper of Veils','Ascendant','Mythic',12,6,'Umbra','Darkness kept as counsel, never as master.'),
 c('y2','Veilglass Relic of Umbra','Relic','Epic',7,4,'Umbra','It shows the road behind the road.'),
 c('y3','Glacier Heart Ascendant','Ascendant','Epic',7,4,'Glaciara','Patience with a pulse.'),
 c('y4','Aridian Sun Relic','Relic','Rare',5,3,'Aridian','Heat, stored honestly.'),
 c('y5','Tenebra Moon Wall','Wall','Epic',7,3,'Tenebra','Night stands guard for the home.'),
 c('y6','Vulcanian Hearth Tower','Tower','Rare',5,3,'Vulcania','Fire that watches the door.'),
 c('y7','Aetherian Drift Lab','Lab','Rare',5,3,'Aetheria','Experiments adrift, results anchored.'),
 c('y8','Sylvarian Elder Garden','Garden','Epic',7,4,'Sylvaria','Old roots, new blossoms.'),
 c('y9','Zephyrian Gale Ascendant','Ascendant','Legendary',9,5,'Zephyria','The wind, sworn to a sovereign.'),
 c('y10','Aquarian Pearl Turret','Turret','Epic',8,4,'Aquaria','The tide, aimed with mercy.'),
 c('y11','Emberian Phoenix Blessing','Blessing','Celestial',11,6,'Emberia','Rise, and rise instructed.'),
 c('y12','Luxorian Prism Garden','Garden','Prismatic',13,6,'Luxoria','Every color cultivated at once.'),
 c('y13','Celestian Star Wall','Wall','Mythic',12,6,'Celestia','Stars aligned as a shield wall.'),
 c('y14','Nexus Ledger Turret','Turret','Celestial',11,6,'Celestial Nexus','Accounts settled at range.'),
 c('y15','Aerthos Hearth Ascendant','Ascendant','Rare',5,3,'Aerthos','Home is the first ascension.'),
 c('y16','Blessing of the Returning Tide','Blessing','Epic',6,3,'Aquaria','What leaves in discipline returns in kind.'),
];
export const PACK_COST = 150;
// Lane 4aa: single-source pack and battle caps; the pack opener,
// AI battle handler, local PvP engine and spoken labels all price
// the same figures.
export const PACK_SIZE = 3;
export const BATTLE_HEALTH_CAP = 40;
export const BATTLE_SHIELD_CAP = 30;
export const BATTLE_HAND_MAX = 6;
export const STARTER_OWNED: Record<string, number> = { a4:1, r4:1, w4:1, t4:1, l4:1, g4:1, u4:1, b4:1, a3:1, u3:1 };
export const STARTER_DECK = ['a3','u3','a4','r4','w4','t4','l4','g4']; // a3/u3 included: audited winnable vs Novice; u4/b4 remain owned spares
// Pack odds; Common 50%, Rare 26%, Epic 13%, Legendary 6%, Celestial 3%, Mythic 1.5%, Prismatic 0.5%.
export function rollRarity(r = Math.random()): Rarity {
  return r < 0.005 ? 'Prismatic' : r < 0.02 ? 'Mythic' : r < 0.05 ? 'Celestial' : r < 0.11 ? 'Legendary' : r < 0.24 ? 'Epic' : r < 0.5 ? 'Rare' : 'Common';
}
export function openPack(): GCard[] {
  return Array.from({ length: PACK_SIZE }, () => {
    const pool = CARDS.filter((x) => x.rarity === rollRarity());
    return pool[Math.floor(Math.random() * pool.length)];
  }); // rarity roll and pool pick stay interleaved per card
}
export const AI_DECK = ['a2','u3','t3','w3','g3','b3','r3','u4'];
export const cardById = (id: string): GCard => CARDS.find((x) => x.id === id) ?? CARDS[0];
export const isDefense = (card: GCard) => card.type === 'Wall' || card.type === 'Garden' || card.type === 'Blessing';
export function shuffle<T>(arr: T[]): T[] { const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }

// Card effects; every type carries a distinct battle verb, scaled by rarity,
// so rarity is felt in play and not only in pack odds.
export type EffectKind = 'damage' | 'heal' | 'shield' | 'energy' | 'draw' | 'karma' | 'rally';
export interface CardEffect { kind: EffectKind; amount: number; label: string; }
export const RARITY_BONUS: Record<Rarity, number> = { Common: 0, Rare: 1, Epic: 2, Legendary: 4, Celestial: 6, Mythic: 8, Prismatic: 11 };
export const RARITY_ORDER: Rarity[] = ['Common', 'Rare', 'Epic', 'Legendary', 'Celestial', 'Mythic', 'Prismatic'];
export function cardEffect(card: GCard): CardEffect {
  const bonus = RARITY_BONUS[card.rarity];
  switch (card.type) {
    case 'Wall': return { kind: 'shield', amount: card.power + bonus, label: `Shield ${card.power + bonus}; absorbs AI damage before health` };
    case 'Garden': return { kind: 'heal', amount: card.power + bonus, label: `Heal ${card.power + bonus} and gain 1 energy` };
    case 'Blessing': return { kind: 'karma', amount: card.power + bonus, label: `Heal ${card.power + bonus} and gain karma` };
    case 'Lab': {
      const draws = 1 + (card.rarity === 'Legendary' || card.rarity === 'Celestial' || card.rarity === 'Mythic' || card.rarity === 'Prismatic' ? 1 : 0);
      return { kind: 'draw', amount: draws, label: `Deal ${card.power}, then draw ${draws} card${draws === 1 ? '' : 's'}` };
    }
    case 'Relic': return { kind: 'karma', amount: bonus + 2, label: `Deal ${card.power} and gain ${bonus + 2} karma` };
    case 'Tower': return { kind: 'damage', amount: card.power + bonus, label: `Strike ${card.power + bonus}; towers strike above their printed power` };
    case 'Turret': return { kind: 'damage', amount: card.power + bonus, label: `Pierce ${card.power + bonus}; ignores enemy shield` };
    case 'Ascendant': return { kind: 'rally', amount: card.power + bonus, label: `Rally ${card.power + bonus} damage and heal 2` };
  }
}
export const effectText = (card: GCard): string => cardEffect(card).label;

// Collection completion, overall and by rarity.
export function collectionStats(owned: Record<string, number>) {
  const total = CARDS.length;
  const have = CARDS.filter((card) => (owned[card.id] ?? 0) > 0).length;
  const copies = CARDS.reduce((sum, card) => sum + (owned[card.id] ?? 0), 0);
  const byRarity = RARITY_ORDER.map((rarity) => {
    const pool = CARDS.filter((card) => card.rarity === rarity);
    const got = pool.filter((card) => (owned[card.id] ?? 0) > 0).length;
    return { rarity, got, total: pool.length };
  });
  return { have, total, copies, percent: Math.round((have / total) * 100), byRarity };
}

// Collection filter/sort for the 72-card deck builder (Lane 3, Jan 1
// 2027). Pure and non-mutating: filters combine (AND), sorts are stable
// with name as the tiebreak so the list never jumps between renders.
export type CardSort = 'rarity' | 'power' | 'cost' | 'name' | 'owned';
export const CARD_SORTS: CardSort[] = ['rarity', 'power', 'cost', 'name', 'owned'];
export type CardOwnershipFilter = 'all' | 'owned' | 'missing' | 'deck';
export interface CardFilter {
  ownership?: CardOwnershipFilter;
  type?: CardType | 'all';
  rarity?: Rarity | 'all';
  realm?: string;
  search?: string;
}
export function filterCards(
  cards: GCard[], owned: Record<string, number>, deck: string[] = [], filter: CardFilter = {},
): GCard[] {
  const ownership = filter.ownership ?? 'all';
  const search = (filter.search ?? '').trim().toLowerCase();
  return cards.filter((card) => {
    const have = owned[card.id] ?? 0;
    if (ownership === 'owned' && have < 1) return false;
    if (ownership === 'missing' && have > 0) return false;
    if (ownership === 'deck' && !deck.includes(card.id)) return false;
    if (filter.type && filter.type !== 'all' && card.type !== filter.type) return false;
    if (filter.rarity && filter.rarity !== 'all' && card.rarity !== filter.rarity) return false;
    if (filter.realm && filter.realm !== 'all' && card.realm !== filter.realm) return false;
    if (search && !`${card.name} ${card.type} ${card.rarity} ${card.realm} ${card.text}`.toLowerCase().includes(search)) return false;
    return true;
  });
}
export function sortCards(cards: GCard[], owned: Record<string, number>, sort: CardSort = 'rarity'): GCard[] {
  const byName = (a: GCard, b: GCard) => a.name.localeCompare(b.name);
  return [...cards].sort((a, b) => {
    switch (sort) {
      case 'power': return b.power - a.power || byName(a, b);
      case 'cost': return a.cost - b.cost || b.power - a.power || byName(a, b);
      case 'name': return byName(a, b);
      case 'owned': return (owned[b.id] ?? 0) - (owned[a.id] ?? 0) || byName(a, b);
      case 'rarity':
      default:
        return RARITY_ORDER.indexOf(b.rarity) - RARITY_ORDER.indexOf(a.rarity)
          || b.power - a.power || byName(a, b);
    }
  });
}
export const visibleCards = (
  owned: Record<string, number>, deck: string[], filter: CardFilter, sort: CardSort,
): GCard[] => sortCards(filterCards(CARDS, owned, deck, filter), owned, sort);

// Lane 4q: collection empty state + spoken labels. Pure, so the
// no-match door is test-locked: every suggestion is verified against
// the CURRENT ownership/type/rarity filters (search replaced) before
// it can render, same rule as the Finder and emoji chips. A term
// that only matches outside the standing filters never renders,
// because tapping it would dead-end again.
const CARD_SEARCH_STARTERS = ['wall', 'garden', 'blessing', 'legendary', 'emberia', 'luxoria'];
function cardSearchVocabulary(): string[] {
  const words = new Set<string>(CARD_SEARCH_STARTERS);
  for (const card of CARDS) {
    words.add(card.type.toLowerCase());
    words.add(card.rarity.toLowerCase());
    words.add(card.realm.toLowerCase());
  }
  return [...words];
}
function editDistance(a: string, b: string): number {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return rows[a.length][b.length];
}
export function cardSearchSuggestions(
  owned: Record<string, number>, deck: string[], filter: CardFilter,
): string[] {
  if (filterCards(CARDS, owned, deck, filter).length > 0) return [];
  const query = (filter.search ?? '').trim().toLowerCase();
  const verified = cardSearchVocabulary().filter((term) =>
    filterCards(CARDS, owned, deck, { ...filter, search: term }).length > 0);
  if (!query) return verified.slice(0, 6);
  const near = verified
    .map((term) => ({ term, d: editDistance(query, term) }))
    .filter((x) => x.d <= 2 || x.term.startsWith(query.slice(0, 3)))
    .sort((a, b) => a.d - b.d || a.term.localeCompare(b.term))
    .map((x) => x.term);
  return [...new Set([...near, ...verified])].slice(0, 6);
}
export function cardSearchStatusLine(shown: number, filter: CardFilter, sort: CardSort): string {
  const parts = [
    filter.ownership && filter.ownership !== 'all'
      ? (filter.ownership === 'deck' ? 'in deck only' : `${filter.ownership} only`) : '',
    filter.type && filter.type !== 'all' ? `type ${filter.type}` : '',
    filter.rarity && filter.rarity !== 'all' ? `rarity ${filter.rarity}` : '',
    (filter.search ?? '').trim() ? `search "${(filter.search ?? '').trim()}"` : '',
  ].filter(Boolean);
  const scope = parts.length ? `; ${parts.join('; ')}` : '';
  if (shown === 0) return `No cards shown of ${CARDS.length}${scope}; sorted by ${sort}.`;
  return `${shown} of ${CARDS.length} cards shown${scope}; sorted by ${sort}.`;
}
// Lane 4ae: the card field itself speaks live query, match and
// filter standing. Gate order mirrors visibleCards exact: blank
// query first (filters alone decide what shows, so a blank field
// over an impossible filter reads filter-empty, never search
// no-match), then typed no-match under the filters standing, then
// matches. Filter values are controlled choices and speak exact;
// the typed query is counted, never echoed back.
export interface CardSearchFieldReadiness {
  state: 'blank' | 'matches' | 'no-match';
  label: string;
  hint: string;
}
export function cardSearchFieldReadiness(
  shown: number, filter: CardFilter, sort: CardSort,
): CardSearchFieldReadiness {
  const hint = 'Type a name, type, rarity or realm. Matching cards appear below under the filters standing. Your query is counted, never echoed back.';
  const filterParts = [
    filter.ownership && filter.ownership !== 'all'
      ? (filter.ownership === 'deck' ? 'in deck only' : `${filter.ownership} only`) : '',
    filter.type && filter.type !== 'all' ? `type ${filter.type}` : '',
    filter.rarity && filter.rarity !== 'all' ? `rarity ${filter.rarity}` : '',
  ].filter(Boolean);
  const scope = filterParts.length ? ` under filters ${filterParts.join('; ')}` : ' with no ownership, type or rarity filter standing';
  const query = (filter.search ?? '').trim();
  if (!query) {
    return {
      state: 'blank', hint,
      label: shown === 0
        ? `Search the card collection; blank, no cards shown of ${CARDS.length}${scope}; sorted by ${sort}; the filters, not a search, empty the list; clear filters shows the full collection`
        : `Search the card collection; blank, ${shown} of ${CARDS.length} cards shown${scope}; sorted by ${sort}`,
    };
  }
  const typed = `${query.length} character${query.length === 1 ? '' : 's'} typed, not echoed back`;
  if (shown === 0) {
    return {
      state: 'no-match', hint,
      label: `Search the card collection; ${typed}; no cards shown of ${CARDS.length}${scope}; sorted by ${sort}; suggestion searches below are verified under the filters standing, and clearing card search keeps the filters standing`,
    };
  }
  return {
    state: 'matches', hint,
    label: `Search the card collection; ${typed}; ${shown} of ${CARDS.length} cards shown${scope}; sorted by ${sort}; clearing card search keeps the filters standing`,
  };
}
export function cardCollectionEmptyCopy(
  filter: CardFilter, suggestions: string[],
): { title: string; detail: string } {
  const query = (filter.search ?? '').trim();
  const title = query ? `No card matches "${query}"` : 'No cards under those filters';
  const door = suggestions.length
    ? 'Try a suggestion below; each one matches under the filters standing, or clear filters to see the full collection.'
    : 'No search term matches under the filters standing; clear filters to see the full collection, or open packs for missing cards.';
  return { title, detail: `${door} Packs cost ${PACK_COST} E Points; no real money, no cash prize.` };
}
// Lane 4ac: deck card pressable readiness, mirroring toggleDeck gate
// order exact (in deck removes first, then the deck-full gate, then
// owned); DECK_MIN/DECK_MAX price handler, visible copy and spoken
// label alike. Ready speaks Add or Remove with deck standing before
// and after; incomplete never speaks the verb and tap explains.
export interface DeckCardReadiness { state: 'ready' | 'incomplete'; verb: string; subject: string; detail: string; label: string; }
export function deckCardReadiness(
  card: GCard, ownedCount: number, inDeck: boolean, deckSize = 0,
  extras: { fusion?: number; foil?: number } = {},
): DeckCardReadiness {
  const ownedLine = ownedCount < 1 ? 'not owned yet'
    : `owned ${ownedCount} ${ownedCount === 1 ? 'copy' : 'copies'}`;
  const extraLine = [
    extras.fusion ? `fusion plus ${extras.fusion}` : '',
    extras.foil ? `foil ${extras.foil}` : '',
  ].filter(Boolean).join('; ');
  const cardLine = `${card.name}; ${card.type}, ${card.rarity}, ${card.realm}; power ${card.power}, cost ${card.cost}; ${ownedLine}${extraLine ? `; ${extraLine}` : ''}; keyword ${keywordText(card)}; effect; ${effectText(card)}`;
  const legality = (n: number) => n < DECK_MIN
    ? `below the ${DECK_MIN} card battle minimum, add ${DECK_MIN - n} more before a legal battle deck`
    : `inside the ${DECK_MIN} to ${DECK_MAX} card battle range`;
  if (inDeck) {
    const verb = 'Remove from deck';
    const detail = `${cardLine}; in deck now, deck ${deckSize} to ${deckSize - 1} cards, ${legality(deckSize - 1)}; the card stays in your collection, no E Points move`;
    return { state: 'ready', verb, subject: card.name, detail, label: `${verb}; ${detail}` };
  }
  if (deckSize >= DECK_MAX) {
    const detail = `${cardLine}; deck full at ${DECK_MAX} cards, remove a deck card first; tapping now changes nothing and the note explains the limit`;
    return { state: 'incomplete', verb: 'Add to deck', subject: card.name, detail, label: `Deck full at ${DECK_MAX}; ${detail}` };
  }
  if (ownedCount < 1) {
    const detail = `${cardLine}; the deck holds owned cards only, open packs or win it first; deck stays ${deckSize} cards; tapping now changes nothing and the note explains`;
    return { state: 'incomplete', verb: 'Add to deck', subject: card.name, detail, label: `Not owned yet; ${detail}` };
  }
  const verb = 'Add to deck';
  const detail = `${cardLine}; not in deck, deck ${deckSize} to ${deckSize + 1} cards, ${legality(deckSize + 1)}; one copy enters, duplicates never stack, no E Points move`;
  return { state: 'ready', verb, subject: card.name, detail, label: `${verb}; ${detail}` };
}
export function cardAccessibilityLabel(
  card: GCard, ownedCount: number, inDeck: boolean, deckSize = 0,
  extras: { fusion?: number; foil?: number } = {},
): string {
  return deckCardReadiness(card, ownedCount, inDeck, deckSize, extras).label;
}
export function cardOwnershipAccessibilityLabel(
  filter: CardOwnershipFilter, selected: boolean,
): string {
  const name = filter === 'all' ? 'all cards' : filter === 'deck' ? 'cards in deck' : `${filter} cards`;
  return `Show ${name}${selected ? '; currently selected' : ''}.`;
}
export function cardCycleAccessibilityLabel(label: string, current: string, next: string): string {
  return `Card ${label} is ${current}; tap to change to ${next}.`;
}

// Deck validation with plain feedback; a legal battle deck is 4 to 8 owned
// cards, no duplicates, with at least one defense card recommended.
// Lane 3b (Jan 1 2027): unknown ids are illegal in their own right. They
// used to fall through cardById to CARDS[0], so a hand-edited save could
// field a phantom card that read as Aurelia for defense and cost math.
// Unknown cards now count for nothing except the error that names them,
// and every note carries a stable code plus one first fix to act on.
export type DeckIssueCode = 'too-few' | 'too-many' | 'duplicate' | 'unknown' | 'unowned' | 'no-defense' | 'heavy-cost';
export interface DeckValidation {
  legal: boolean; notes: string[]; codes: DeckIssueCode[];
  unknown: string[]; unowned: string[]; duplicates: string[]; fix: string;
}
export const DECK_MIN = 4;
export const DECK_MAX = 8;
export function validateDeck(deck: string[], owned: Record<string, number>): DeckValidation {
  const notes: string[] = []; const codes: DeckIssueCode[] = [];
  const known = new Set(CARDS.map((card) => card.id));
  const unknown = [...new Set(deck.filter((id) => !known.has(id)))];
  const duplicates = [...new Set(deck.filter((id, i) => deck.indexOf(id) !== i))];
  const unowned = [...new Set(deck.filter((id) => known.has(id) && !((owned[id] ?? 0) >= 1)))];
  const real = deck.filter((id) => known.has(id));
  if (deck.length < DECK_MIN) { codes.push('too-few'); notes.push(`Add ${DECK_MIN - deck.length} more card${DECK_MIN - deck.length === 1 ? '' : 's'}; battles need at least ${DECK_MIN}.`); }
  if (deck.length > DECK_MAX) { codes.push('too-many'); notes.push(`Deck is over the ${DECK_MAX} card limit; trim ${deck.length - DECK_MAX} and keep the pocket tight.`); }
  if (duplicates.length) { codes.push('duplicate'); notes.push(`Duplicate cards in deck (${duplicates.map((id) => known.has(id) ? cardById(id).name : id).join(', ')}); each card enters once.`); }
  if (unknown.length) { codes.push('unknown'); notes.push(`Unknown card id${unknown.length === 1 ? '' : 's'} in deck (${unknown.join(', ')}); not in the 72-card codex, remove ${unknown.length === 1 ? 'it' : 'them'}.`); }
  if (unowned.length) { codes.push('unowned'); notes.push(`Deck holds cards you do not own (${unowned.map((id) => cardById(id).name).join(', ')}); open packs or swap them out.`); }
  const defense = real.filter((id) => isDefense(cardById(id))).length;
  if (real.length >= DECK_MIN && defense === 0) { codes.push('no-defense'); notes.push('No Wall, Garden or Blessing in deck; pure offense is legal but fragile.'); }
  const avgCost = real.length ? real.reduce((sum, id) => sum + cardById(id).cost, 0) / real.length : 0;
  if (avgCost > 3.5) { codes.push('heavy-cost'); notes.push(`Average cost ${avgCost.toFixed(1)} is heavy; early turns may stall at 3 energy.`); }
  const legal = deck.length >= DECK_MIN && deck.length <= DECK_MAX
    && !duplicates.length && !unknown.length && !unowned.length;
  if (legal && !notes.length) notes.push('Deck legal and balanced; ready for battle, smooth and steady.');
  const fix = codes.includes('unknown') ? `Remove ${unknown[0]} first; it is not a real card.`
    : codes.includes('too-few') ? `Add ${DECK_MIN - deck.length} owned card${DECK_MIN - deck.length === 1 ? '' : 's'} from the builder below.`
    : codes.includes('too-many') ? `Remove ${deck.length - DECK_MAX} card${deck.length - DECK_MAX === 1 ? '' : 's'} to hit the ${DECK_MAX} limit.`
    : codes.includes('duplicate') ? `Remove the second ${known.has(duplicates[0]) ? cardById(duplicates[0]).name : duplicates[0]}.`
    : codes.includes('unowned') ? `Swap out ${cardById(unowned[0]).name} or open packs until you own it.`
    : codes.includes('no-defense') ? 'Legal already; a Wall, Garden or Blessing would steady the climb.'
    : codes.includes('heavy-cost') ? 'Legal already; one cheaper card smooths the early turns.'
    : 'No fix needed; run it.';
  return { legal, notes, codes, unknown, unowned, duplicates, fix };
}

// The eight win paths from the Galactic Odyssey design, tracked locally
// against real prototype progress; thresholds are prototype scale.
export interface WinPathProgress { wins: number; fullDeckWins: number; karma: number; score: number; collectionPercent: number; packsOpened: number; realmsInDeck: number; }
export const WIN_PATHS: { name: string; goal: string; target: number; measure: (p: WinPathProgress) => number }[] = [
  { name: 'Realm Conquest', goal: 'Win 10 AI battles', target: 10, measure: (p) => p.wins },
  { name: 'Relic Ascendancy', goal: 'Reach 100 percent collection', target: 100, measure: (p) => p.collectionPercent },
  { name: 'Cosmic Blessings', goal: 'Gather 100 karma', target: 100, measure: (p) => p.karma },
  { name: 'Ethereal Dominion', goal: 'Field a deck spanning 6 realms', target: 6, measure: (p) => p.realmsInDeck },
  { name: 'Celestial Enchantment', goal: 'Open 10 packs', target: 10, measure: (p) => p.packsOpened },
  { name: 'Mastery', goal: 'Reach 1000 score', target: 1000, measure: (p) => p.score },
  { name: 'Exploration Excellence', goal: 'Win 5 battles with a full 8 card deck', target: 5, measure: (p) => p.fullDeckWins },
  { name: 'Karmic Enlightenment', goal: 'Gather 250 karma', target: 250, measure: (p) => p.karma },
];
export function winPathStatus(p: WinPathProgress) {
  return WIN_PATHS.map((w) => {
    const current = Math.min(w.measure(p), w.target);
    return { name: w.name, goal: w.goal, current, target: w.target, percent: Math.round((current / w.target) * 100), complete: current >= w.target };
  });
}

// Wave 3 keywords: one capped rider per card type, scaled by rarity tier.
// Applied symmetrically to player and AI in App battle; caps are hard.
export type Keyword = 'Draw' | 'Shield' | 'Burn' | 'Heal' | 'Pierce' | 'Rally';
export const KEYWORD_CAPS: Record<Keyword, number> = { Draw: 2, Shield: 8, Burn: 3, Heal: 8, Pierce: 6, Rally: 3 };
export const KEYWORD_BY_TYPE: Record<CardType, Keyword> = {
  Lab: 'Draw', Relic: 'Draw', Wall: 'Shield', Tower: 'Burn',
  Garden: 'Heal', Blessing: 'Heal', Turret: 'Pierce', Ascendant: 'Rally',
};
export function cardKeyword(card: GCard): { keyword: Keyword; amount: number; label: string } {
  const keyword = KEYWORD_BY_TYPE[card.type];
  const tier = RARITY_ORDER.indexOf(card.rarity); // 0..6
  const raw = keyword === 'Draw' ? 1 + (tier >= 3 ? 1 : 0)
    : keyword === 'Burn' || keyword === 'Rally' ? 1 + Math.floor(tier / 2)
    : 2 + tier;
  const amount = Math.min(KEYWORD_CAPS[keyword], raw);
  const verb: Record<Keyword, string> = {
    Draw: `draw ${amount} extra card${amount === 1 ? '' : 's'}`,
    Shield: `gain ${amount} shield`,
    Burn: `burn ${amount} at each turn end, decaying, cap ${KEYWORD_CAPS.Burn}`,
    Heal: `heal ${amount}`,
    Pierce: `pierce ${amount} past enemy shield`,
    Rally: `rally +1 damage to later cards, stacks cap ${KEYWORD_CAPS.Rally}`,
  };
  return { keyword, amount, label: `${keyword} ${amount}; ${verb[keyword]}` };
}
export const keywordText = (card: GCard): string => cardKeyword(card).label;
export function deckKeywords(deck: string[]): { keyword: Keyword; count: number }[] {
  const m = new Map<Keyword, number>();
  deck.filter((id) => CARDS.some((card) => card.id === id)).map(cardById).forEach((c) => { const k = cardKeyword(c).keyword; m.set(k, (m.get(k) ?? 0) + 1); });
  return [...m.entries()].map(([keyword, count]) => ({ keyword, count })).sort((a, b) => a.keyword.localeCompare(b.keyword));
}
