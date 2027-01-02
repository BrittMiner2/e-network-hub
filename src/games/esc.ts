// ESC playable prototype core; original twist on RuneScape, homes not bases.
export const SKILLS = ['Attack','Fishing','Mining','Smithing','Magic','Prayer','Cooking','Woodcutting','Alchemy','Jewelcrafting','Herblore','Runecrafting','Agility','Market Mastery'] as const;
export type Skill = typeof SKILLS[number];
// Lane 4ab single-source ESC figures: skill energy cost, fresh health
// and energy, and monster-kill Attack xp price the handlers, visible
// copy and spoken readiness labels alike.
export const SKILL_ACTION_ENERGY_COST = 2;
export const ESC_START_HEALTH = 50;
export const ESC_START_ENERGY = 20;
export const MONSTER_KILL_ATTACK_XP = 30;
export const ACTIONS: Record<Skill, { verb: string; xp: number; item: string }> = {
  Attack: { verb: 'Train', xp: 25, item: 'Training Mark' },
  Fishing: { verb: 'Fish', xp: 20, item: 'Golden Pike' },
  Mining: { verb: 'Mine', xp: 22, item: 'E Ore' },
  Smithing: { verb: 'Smith', xp: 28, item: 'Gilded Bar' },
  Magic: { verb: 'Cast', xp: 26, item: 'Aether Spark' },
  Prayer: { verb: 'Pray', xp: 18, item: 'Dawn Blessing' },
  Cooking: { verb: 'Cook', xp: 20, item: 'Feast Plate' },
  Woodcutting: { verb: 'Chop', xp: 20, item: 'Heartwood Log' },
  Alchemy: { verb: 'Brew', xp: 30, item: 'Aether Catalyst' },
  Jewelcrafting: { verb: 'Cut', xp: 32, item: 'Cut Dawn Gem' },
  Herblore: { verb: 'Gather herbs', xp: 24, item: 'Verdant Herb Bundle' },
  Runecrafting: { verb: 'Inscribe', xp: 30, item: 'Blank Rune Stone' },
  Agility: { verb: 'Run course', xp: 26, item: 'Swift Feather' },
  'Market Mastery': { verb: 'Study market', xp: 28, item: 'Ledger Token' },
};
export const levelFromXp = (xp: number) => Math.min(99, 1 + Math.floor(Math.sqrt(xp / 50)));
export const xpToNextLevel = (xp: number): number => {
  const level = levelFromXp(xp);
  return level >= 99 ? 0 : Math.max(0, 50 * level * level - xp);
};
export interface Monster { name: string; hp: number; power: number; reward: number; loot: string; element?: string; }
export const MONSTERS: Monster[] = [
  { name: 'Brine Rat', hp: 18, power: 3, reward: 30, loot: 'Rat Tail Charm' },
  { name: 'Gilded Goblin', hp: 30, power: 5, reward: 55, loot: 'Goblin Gold' },
  { name: 'Umbral Knight', hp: 48, power: 8, reward: 110, loot: 'Umbral Sigil' },
  { name: 'Celestial Warden', hp: 75, power: 12, reward: 220, loot: 'Warden Crown Shard' },
  { name: 'Thornback Basilisk', hp: 92, power: 14, reward: 300, loot: 'Basilisk Scale' },
  { name: 'Drowned Revenant', hp: 110, power: 16, reward: 380, loot: 'Revenant Lantern' },
  { name: 'Emberforge Golem', hp: 135, power: 18, reward: 480, loot: 'Forgeheart Core' },
  { name: 'Voidlace Assassin', hp: 150, power: 20, reward: 580, loot: 'Voidlace Cloak' },
  { name: 'Storm Herald Roc', hp: 170, power: 21, reward: 700, loot: 'Storm Herald Feather' },
  { name: 'Obsidian Warlord', hp: 195, power: 23, reward: 850, loot: 'Obsidian Warblade' },
  { name: 'Prismatic Leviathan', hp: 225, power: 26, reward: 1020, loot: 'Prismatic Leviathan Scale' },
  { name: 'Sovereign of the Deep Home', hp: 260, power: 30, reward: 1250, loot: 'Sovereign Hearth Crown' },
  { name: 'Tidebound Lurker', hp: 64, power: 10, reward: 170, loot: 'Tideglass Fin', element: 'Water' },
  { name: 'Cinder Imp Matriarch', hp: 88, power: 13, reward: 270, loot: 'Cinder Crown Ember', element: 'Fire' },
  { name: 'Frostbound Revenant', hp: 122, power: 17, reward: 430, loot: 'Frostbound Sigil', element: 'Frost' },
  { name: 'Verdant Thorn Titan', hp: 158, power: 20, reward: 640, loot: 'Thorn Titan Heartwood', element: 'Nature' },
  { name: 'Aether Storm Wyrm', hp: 205, power: 24, reward: 920, loot: 'Storm Wyrm Scale', element: 'Storm' },
  { name: 'Prism Court Champion', hp: 285, power: 32, reward: 1400, loot: 'Prism Court Banner', element: 'Prism' },
];
export const MONSTER_ELEMENTS: Record<string, string> = {
  'Brine Rat': 'Water', 'Gilded Goblin': 'Earth', 'Umbral Knight': 'Umbra', 'Celestial Warden': 'Light',
  'Thornback Basilisk': 'Nature', 'Drowned Revenant': 'Water', 'Emberforge Golem': 'Fire', 'Voidlace Assassin': 'Umbra',
  'Storm Herald Roc': 'Storm', 'Obsidian Warlord': 'Earth', 'Prismatic Leviathan': 'Prism', 'Sovereign of the Deep Home': 'Hearth',
};
export const monsterElement = (m: Monster): string => m.element ?? MONSTER_ELEMENTS[m.name] ?? 'Hearth';
export const QUESTS = [
  { name: 'First Catch, First Lesson', goal: 'Fish 3 times', target: 3, key: 'fish', reward: 80 },
  { name: 'Ore and Oath', goal: 'Mine 3 times', target: 3, key: 'mine', reward: 100 },
  { name: 'The Home Hearth', goal: 'Defeat 2 monsters', target: 2, key: 'kills', reward: 180 },
];
export const HOME_ROOMS = ['Parlour','Kitchen','Workshop','Chapel','Portal Chamber','Treasure Room'];
export const SHOP = [
  { item: 'Golden Pike', price: 25 }, { item: 'E Ore', price: 40 }, { item: 'Gilded Bar', price: 90 },
  { item: 'Heartwood Log', price: 30 }, { item: 'Feast Plate', price: 60 }, { item: 'Aether Spark', price: 75 },
];
export const QUIZ = {
  question: 'VWAP weights price by what; A loudest tick, B volume traded, C hope?',
  answer: 'B',
  buff: 'Liquidity Shield; one of 70 unique knowledge buffs',
};

// Equipment; owned items can be equipped for real prototype effects.
// Bonuses apply in combat, gathering and rest while equipped.
export interface Equipment { item: string; slot: 'Weapon' | 'Tool' | 'Charm' | 'Garment'; attack: number; defense: number; gather: number; note: string; }
export const EQUIPMENT: Equipment[] = [
  { item: 'Gilded Bar', slot: 'Weapon', attack: 3, defense: 0, gather: 0, note: 'Smith a bar into a blunt golden argument; +3 attack.' },
  { item: 'Umbral Sigil', slot: 'Charm', attack: 2, defense: 2, gather: 0, note: 'Shadow kept as a sentry; +2 attack, +2 defense.' },
  { item: 'Warden Crown Shard', slot: 'Charm', attack: 4, defense: 4, gather: 1, note: 'A shard of the Celestial Warden; +4 attack, +4 defense, +1 gather.' },
  { item: 'Rat Tail Charm', slot: 'Charm', attack: 0, defense: 1, gather: 1, note: 'Humble, honest luck; +1 defense, +1 gather.' },
  { item: 'Heartwood Log', slot: 'Tool', attack: 1, defense: 0, gather: 2, note: 'A stout heartwood haft; +1 attack, +2 gather.' },
  { item: 'Aether Spark', slot: 'Weapon', attack: 3, defense: 1, gather: 0, note: 'Cast light kept in hand; +3 attack, +1 defense.' },
  { item: 'Dawn Blessing', slot: 'Garment', attack: 0, defense: 3, gather: 0, note: 'Prayer worn as cloth; +3 defense.' },
  { item: 'Training Mark', slot: 'Garment', attack: 1, defense: 1, gather: 0, note: 'Proof of mornings kept; +1 attack, +1 defense.' },
  { item: 'Basilisk Scale', slot: 'Garment', attack: 1, defense: 5, gather: 1, note: 'Thorned scale worn as armor; +1 attack, +5 defense, +1 gather.' },
  { item: 'Voidlace Cloak', slot: 'Garment', attack: 3, defense: 5, gather: 2, note: 'Shadow stitched for swift hands; +3 attack, +5 defense, +2 gather.' },
  { item: 'Obsidian Warblade', slot: 'Weapon', attack: 9, defense: 2, gather: 0, note: 'A warlord blade claimed for the home; +9 attack, +2 defense.' },
  { item: 'Sovereign Hearth Crown', slot: 'Charm', attack: 7, defense: 7, gather: 3, note: 'Sovereignty rooted in the hearth; +7 attack, +7 defense, +3 gather.' },
  { item: 'Aetherforged Blade', slot: 'Weapon', attack: 7, defense: 2, gather: 1, note: 'Smithing and aether in one edge; +7 attack, +2 defense, +1 gather.' },
  { item: 'Dawn Gem Amulet', slot: 'Charm', attack: 3, defense: 4, gather: 2, note: 'A cut dawn gem that keeps its light; +3 attack, +4 defense, +2 gather.' },
];
export const equipmentByItem = (item: string): Equipment | undefined => EQUIPMENT.find((e) => e.item === item);
export function equipmentBonuses(equipped: Record<string, string>) {
  let attack = 0; let defense = 0; let gather = 0;
  Object.values(equipped).forEach((item) => {
    const e = equipmentByItem(item);
    if (e) { attack += e.attack; defense += e.defense; gather += e.gather; }
  });
  return { attack, defense, gather };
}

// Home room effects; where you rest and work changes what returns to you.
export const ROOM_EFFECTS: Record<string, { note: string; restHealth: number; restEnergy: number; skill?: Skill; xpBonus: number }> = {
  Parlour: { note: 'Rest here restores health and energy in full measure.', restHealth: 50, restEnergy: 20, xpBonus: 0 },
  Kitchen: { note: 'Cooking here earns +10 bonus xp; rest restores extra health.', restHealth: 60, restEnergy: 20, skill: 'Cooking', xpBonus: 10 },
  Workshop: { note: 'Smithing here earns +10 bonus xp; rest restores energy.', restHealth: 40, restEnergy: 24, skill: 'Smithing', xpBonus: 10 },
  Chapel: { note: 'Prayer here earns +10 bonus xp; rest restores health and calm.', restHealth: 60, restEnergy: 18, skill: 'Prayer', xpBonus: 10 },
  'Portal Chamber': { note: 'Magic here earns +10 bonus xp; rest restores deep energy.', restHealth: 40, restEnergy: 26, skill: 'Magic', xpBonus: 10 },
  'Treasure Room': { note: 'Rest among kept wealth; gathering here adds +1 gather bonus, and every 3 gather bonus adds an item.', restHealth: 50, restEnergy: 20, xpBonus: 0 },
};

// Extended quest chain; each step teaches a system and pays E Points.
export const QUEST_CHAIN = [
  ...QUESTS,
  { name: 'Timber and Tenacity', goal: 'Chop 4 times', target: 4, key: 'woodcutting', reward: 120 },
  { name: 'The Gilded Standard', goal: 'Smith 3 times', target: 3, key: 'smithing', reward: 150 },
  { name: 'Sparks of Study', goal: 'Cast 4 times', target: 4, key: 'magic', reward: 160 },
  { name: 'Dawn Discipline', goal: 'Pray 5 times', target: 5, key: 'prayer', reward: 170 },
  { name: 'Feast for the House', goal: 'Cook 4 times', target: 4, key: 'cooking', reward: 180 },
  { name: 'Warden of the Hearth', goal: 'Defeat 6 monsters', target: 6, key: 'kills', reward: 400 },
];

// Quest-chain gating (Lane 3, Jan 1 2027): quests claim strictly in
// order. Only the first unclaimed quest is current; later quests stay
// locked even if their counter target is already met, so a veteran
// counter cannot skip the chain. Legacy saves with an out-of-order
// claim keep that claim as done; gating resumes at the first gap.
export type QuestState = 'done' | 'current' | 'locked';
export interface QuestStatus {
  name: string; goal: string; target: number; key: string; reward: number;
  step: number; total: number; progress: number; state: QuestState;
  canClaim: boolean; lockedBy: string | null;
}
export function questChainStatus(counts: Record<string, number>, claimed: string[]): QuestStatus[] {
  const claimedSet = new Set(claimed);
  const currentIdx = QUEST_CHAIN.findIndex((q) => !claimedSet.has(q.name));
  return QUEST_CHAIN.map((q, i) => {
    const progress = Math.min(counts[q.key] ?? 0, q.target);
    const state: QuestState = claimedSet.has(q.name) ? 'done' : i === currentIdx ? 'current' : 'locked';
    return {
      ...q, step: i + 1, total: QUEST_CHAIN.length, progress, state,
      canClaim: state === 'current' && (counts[q.key] ?? 0) >= q.target,
      lockedBy: state === 'locked' && currentIdx >= 0 ? QUEST_CHAIN[currentIdx].name : null,
    };
  });
}
export const currentQuest = (counts: Record<string, number>, claimed: string[]): QuestStatus | null =>
  questChainStatus(counts, claimed).find((q) => q.state === 'current') ?? null;

// Death and respawn; defeat returns you home, costs a portion of carried
// E Points (banked goods and equipment are safe), and never deletes progress.
export const RESPAWN = { health: 25, energy: 10, pointsLossPercent: 10 };
export const xpForLevel = (level: number) => 50 * (level - 1) * (level - 1);

// Fish codex; 34 named species across level tiers (Lane 4ag: the
// comment said 24 after ten species were added; FISH_SPECIES is truth). Fishing actions gather
// Golden Pike in this prototype; the codex names the wider waters honestly.
export interface FishSpecies { name: string; level: number; xp: number; value: number; }
const fish = (name: string, level: number, xp: number, value: number): FishSpecies => ({ name, level, xp, value });
export const FISH_SPECIES: FishSpecies[] = [
  fish('Minnow of First Light', 1, 8, 5), fish('Pond Perch', 3, 12, 9), fish('Silver Dace', 5, 16, 14),
  fish('Golden Pike', 8, 20, 25), fish('Amber Trout', 12, 28, 38), fish('Moonlit Carp', 16, 36, 52),
  fish('Emberfin Salmon', 20, 45, 70), fish('Jade Sturgeon', 25, 58, 95), fish('Storm Eel', 30, 72, 125),
  fish('Crystal Koi', 35, 88, 165), fish('Umbral Catfish', 40, 105, 210), fish('Solar Marlin', 45, 125, 270),
  fish('Frostscale Cod', 50, 148, 340), fish('Verdant Gar', 55, 172, 425), fish('Aether Angelfish', 60, 200, 525),
  fish('Obsidian Shark', 65, 232, 650), fish('Prism Tetra', 70, 268, 800), fish('Celestial Ray', 75, 308, 975),
  fish('Void Kraken Fry', 80, 352, 1180), fish('Sovereign Tuna', 84, 398, 1420), fish('Hearthfire Halibut', 88, 448, 1700),
  fish('Dawn Leviathan Pup', 92, 505, 2050), fish('Eternal Coelacanth', 96, 570, 2500), fish('First E Fish', 99, 650, 3200),
  fish('Copper Creek Chub', 2, 10, 7), fish('Willow Shiner', 6, 18, 18), fish('Ember Koi', 14, 32, 45),
  fish('Tideglass Mullet', 22, 50, 82), fish('Moon Salt Herring', 33, 80, 145), fish('Verdant Pike Elder', 42, 115, 240),
  fish('Stormglass Marlin', 52, 160, 380), fish('Umbral Lanternfish', 62, 215, 590), fish('Prismfin Tuna', 72, 285, 880),
  fish('Sovereign Dawn Ray', 90, 475, 1850),
];

// Resource codex; 8 each of ores, gems, minerals and chemicals (32 total).
export type ResourceCategory = 'ores' | 'gems' | 'minerals' | 'chemicals';
export interface Resource { name: string; skill: Skill; level: number; value: number; }
const res = (name: string, skill: Skill, level: number, value: number): Resource => ({ name, skill, level, value });
export const RESOURCES: Record<ResourceCategory, Resource[]> = {
  ores: [
    res('E Ore', 'Mining', 1, 40), res('Coppervein Ore', 'Mining', 5, 55), res('Ironheart Ore', 'Mining', 12, 85),
    res('Silverthread Ore', 'Mining', 20, 130), res('Gilded Ore', 'Mining', 30, 210), res('Obsidian Ore', 'Mining', 45, 360),
    res('Aether Ore', 'Mining', 65, 650), res('Sovereign Ore', 'Mining', 85, 1200),
  ],
  gems: [
    res('Quartz Chip', 'Jewelcrafting', 1, 30), res('Cut Dawn Gem', 'Jewelcrafting', 10, 120), res('Ember Ruby', 'Jewelcrafting', 25, 280),
    res('Tide Sapphire', 'Jewelcrafting', 35, 420), res('Verdant Emerald', 'Jewelcrafting', 50, 700), res('Umbral Amethyst', 'Jewelcrafting', 65, 1050),
    res('Prismatic Diamond', 'Jewelcrafting', 80, 1800), res('First Light Opal', 'Jewelcrafting', 95, 3000),
  ],
  minerals: [
    res('Blank Rune Stone', 'Runecrafting', 1, 45), res('Heartstone Shard', 'Mining', 15, 110), res('Moon Salt Crystal', 'Mining', 28, 190),
    res('Storm Glass', 'Magic', 40, 320), res('Forgeheart Core', 'Smithing', 55, 560), res('Basilisk Scale', 'Attack', 60, 640),
    res('Prismatic Leviathan Scale', 'Attack', 80, 1400), res('Sovereign Hearth Crown', 'Attack', 95, 2600),
  ],
  chemicals: [
    res('Aether Catalyst', 'Alchemy', 1, 65), res('Verdant Herb Bundle', 'Herblore', 1, 35), res('Volatile Elixir Base', 'Alchemy', 18, 150),
    res('Swift Feather', 'Agility', 20, 140), res('Ledger Token', 'Market Mastery', 25, 200), res('Revenant Lantern Oil', 'Alchemy', 50, 520),
    res('Celestial Solvent', 'Alchemy', 75, 1100), res('Philosopher Residue', 'Alchemy', 95, 2400),
  ],
};
export const ALL_RESOURCES: (Resource & { category: ResourceCategory })[] =
  (Object.keys(RESOURCES) as ResourceCategory[]).flatMap((category) => RESOURCES[category].map((r) => ({ ...r, category })));

// Crafting and alchemy recipes; inputs are consumed from inventory in App.
export interface Recipe { id: string; name: string; skill: Skill; inputs: Record<string, number>; output: string; xp: number; }
export const RECIPES: Recipe[] = [
  { id: 'gilded-bar', name: 'Smelt Gilded Bar', skill: 'Smithing', inputs: { 'E Ore': 2 }, output: 'Gilded Bar', xp: 40 },
  { id: 'aetherforged-blade', name: 'Forge Aetherforged Blade', skill: 'Smithing', inputs: { 'Gilded Bar': 2, 'Aether Spark': 1 }, output: 'Aetherforged Blade', xp: 120 },
  { id: 'hearth-shield', name: 'Forge Hearth Shield', skill: 'Smithing', inputs: { 'Gilded Bar': 1, 'Heartwood Log': 2 }, output: 'Hearth Shield', xp: 85 },
  { id: 'vitality-tonic', name: 'Brew Vitality Tonic', skill: 'Alchemy', inputs: { 'Verdant Herb Bundle': 2, 'Aether Catalyst': 1 }, output: 'Vitality Tonic', xp: 70 },
  { id: 'swift-elixir', name: 'Brew Swift Elixir', skill: 'Alchemy', inputs: { 'Swift Feather': 1, 'Aether Catalyst': 1 }, output: 'Swift Elixir', xp: 80 },
  { id: 'dawn-elixir', name: 'Brew Dawn Elixir', skill: 'Alchemy', inputs: { 'Dawn Blessing': 1, 'Aether Catalyst': 2 }, output: 'Dawn Elixir', xp: 110 },
  { id: 'dawn-gem-amulet', name: 'Set Dawn Gem Amulet', skill: 'Jewelcrafting', inputs: { 'Cut Dawn Gem': 1, 'Gilded Bar': 1 }, output: 'Dawn Gem Amulet', xp: 100 },
  { id: 'ledger-seal', name: 'Cut Ledger Seal', skill: 'Jewelcrafting', inputs: { 'Cut Dawn Gem': 1, 'Ledger Token': 1 }, output: 'Ledger Seal', xp: 90 },
  { id: 'herb-poultice', name: 'Bind Herb Poultice', skill: 'Herblore', inputs: { 'Verdant Herb Bundle': 3 }, output: 'Herb Poultice', xp: 55 },
  { id: 'feast-herb-plate', name: 'Season Feast Plate', skill: 'Herblore', inputs: { 'Feast Plate': 1, 'Verdant Herb Bundle': 1 }, output: 'Seasoned Feast Plate', xp: 65 },
  { id: 'aether-rune', name: 'Inscribe Aether Rune', skill: 'Runecrafting', inputs: { 'Blank Rune Stone': 1, 'Aether Spark': 1 }, output: 'Aether Rune', xp: 85 },
  { id: 'hearth-rune', name: 'Inscribe Hearth Rune', skill: 'Runecrafting', inputs: { 'Blank Rune Stone': 2, 'Dawn Blessing': 1 }, output: 'Hearth Rune', xp: 105 },
];

// Shared achievements and goals; pure status helpers read a metrics record
// whose keys align with App counts and shared wallet progress.
export type MetricKey = 'fish' | 'mine' | 'kills' | 'packs' | 'wins' | 'collection' | 'karma' | 'quests' | 'crafts' | 'totalLevel' | 'expeditions' | 'events' | 'baits' | 'meals';
export type Metrics = Partial<Record<MetricKey, number>>;
export interface Achievement { id: string; name: string; desc: string; metric: MetricKey; target: number; reward: number; title: string; }
export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-catch', name: 'First Catch', desc: 'Fish 1 time', metric: 'fish', target: 1, reward: 40, title: 'Angler of First Light' },
  { id: 'steady-angler', name: 'Steady Angler', desc: 'Fish 25 times', metric: 'fish', target: 25, reward: 250, title: 'Steady Angler' },
  { id: 'ore-seeker', name: 'Ore Seeker', desc: 'Mine 10 times', metric: 'mine', target: 10, reward: 150, title: 'Ore Seeker' },
  { id: 'deep-miner', name: 'Deep Miner', desc: 'Mine 50 times', metric: 'mine', target: 50, reward: 500, title: 'Deep Miner' },
  { id: 'hearth-defender', name: 'Hearth Defender', desc: 'Defeat 5 monsters', metric: 'kills', target: 5, reward: 250, title: 'Hearth Defender' },
  { id: 'monster-warden', name: 'Monster Warden', desc: 'Defeat 25 monsters', metric: 'kills', target: 25, reward: 900, title: 'Monster Warden' },
  { id: 'pack-opener', name: 'Pack Opener', desc: 'Open 3 packs', metric: 'packs', target: 3, reward: 150, title: 'Pack Opener' },
  { id: 'pack-collector', name: 'Pack Collector', desc: 'Open 15 packs', metric: 'packs', target: 15, reward: 600, title: 'Pack Collector' },
  { id: 'first-victory', name: 'First Victory', desc: 'Win 1 AI battle', metric: 'wins', target: 1, reward: 120, title: 'First Victor' },
  { id: 'battle-ascendant', name: 'Battle Ascendant', desc: 'Win 10 AI battles', metric: 'wins', target: 10, reward: 800, title: 'Battle Ascendant' },
  { id: 'half-collection', name: 'Half the Odyssey', desc: 'Reach 50 percent collection', metric: 'collection', target: 50, reward: 700, title: 'Odyssey Collector' },
  { id: 'full-collection', name: 'Complete Odyssey', desc: 'Reach 100 percent collection', metric: 'collection', target: 100, reward: 2000, title: 'Complete Odyssey' },
  { id: 'karma-keeper', name: 'Karma Keeper', desc: 'Gather 50 karma', metric: 'karma', target: 50, reward: 300, title: 'Karma Keeper' },
  { id: 'karmic-sovereign', name: 'Karmic Sovereign', desc: 'Gather 250 karma', metric: 'karma', target: 250, reward: 1200, title: 'Karmic Sovereign' },
  { id: 'questwalker', name: 'Questwalker', desc: 'Claim 3 quests', metric: 'quests', target: 3, reward: 250, title: 'Questwalker' },
  { id: 'chain-complete', name: 'Chain Complete', desc: 'Claim 9 quests', metric: 'quests', target: 9, reward: 900, title: 'Chain Complete' },
  { id: 'home-crafter', name: 'Home Crafter', desc: 'Craft 10 items', metric: 'crafts', target: 10, reward: 400, title: 'Home Crafter' },
  { id: 'total-mastery', name: 'Rising Total', desc: 'Reach 150 total skill levels', metric: 'totalLevel', target: 150, reward: 1000, title: 'Rising Total' },
  { id: 'expedition-1', name: 'First Expedition', desc: 'Complete 1 daily expedition', metric: 'expeditions', target: 1, reward: 200, title: 'Expeditioner' },
  { id: 'expedition-10', name: 'Expedition Regular', desc: 'Complete 10 daily expeditions', metric: 'expeditions', target: 10, reward: 900, title: 'Expedition Regular' },
  { id: 'event-1', name: 'Event Witness', desc: 'Claim 1 weekly event', metric: 'events', target: 1, reward: 250, title: 'Event Witness' },
  { id: 'event-5', name: 'Season Keeper', desc: 'Claim 5 weekly events', metric: 'events', target: 5, reward: 1000, title: 'Season Keeper' },
  { id: 'bait-10', name: 'Bait Crafter', desc: 'Use crafted bait on 10 casts', metric: 'baits', target: 10, reward: 300, title: 'Bait Crafter' },
  { id: 'meal-10', name: 'Hearth Cook', desc: 'Consume 10 meals or potions', metric: 'meals', target: 10, reward: 300, title: 'Hearth Cook' },
  { id: 'fish-100', name: 'Century Angler', desc: 'Fish 100 times', metric: 'fish', target: 100, reward: 900, title: 'Century Angler' },
  { id: 'kills-50', name: 'Sovereign Warden', desc: 'Defeat 50 monsters', metric: 'kills', target: 50, reward: 1500, title: 'Sovereign Warden' },
];
export interface Goal { id: string; name: string; metric: MetricKey; target: number; reward: number; period: 'daily' | 'weekly'; }
export const GOALS: Goal[] = [
  { id: 'daily-fish', name: 'Daily Catch', metric: 'fish', target: 5, reward: 80, period: 'daily' },
  { id: 'daily-mine', name: 'Daily Ore', metric: 'mine', target: 5, reward: 80, period: 'daily' },
  { id: 'daily-kills', name: 'Daily Hearth Guard', metric: 'kills', target: 3, reward: 120, period: 'daily' },
  { id: 'daily-crafts', name: 'Daily Craft', metric: 'crafts', target: 3, reward: 100, period: 'daily' },
  { id: 'daily-wins', name: 'Daily Victory', metric: 'wins', target: 2, reward: 150, period: 'daily' },
  { id: 'weekly-packs', name: 'Weekly Packs', metric: 'packs', target: 5, reward: 300, period: 'weekly' },
  { id: 'weekly-quests', name: 'Weekly Questing', metric: 'quests', target: 5, reward: 350, period: 'weekly' },
  { id: 'weekly-karma', name: 'Weekly Karma', metric: 'karma', target: 100, reward: 400, period: 'weekly' },
  { id: 'weekly-collection', name: 'Weekly Collection', metric: 'collection', target: 75, reward: 600, period: 'weekly' },
  { id: 'daily-expedition', name: 'Daily Expedition', metric: 'expeditions', target: 1, reward: 150, period: 'daily' },
  { id: 'daily-bait', name: 'Daily Baited Casts', metric: 'baits', target: 3, reward: 90, period: 'daily' },
  { id: 'weekly-event', name: 'Weekly Event Claim', metric: 'events', target: 1, reward: 250, period: 'weekly' },
];
const statusFor = <T extends { metric: MetricKey; target: number }>(items: T[], metrics: Metrics) =>
  items.map((item) => {
    const raw = metrics[item.metric] ?? 0;
    const current = Math.min(raw, item.target);
    return { ...item, current, complete: raw >= item.target, percent: Math.round((current / item.target) * 100) };
  });
export const achievementStatus = (metrics: Metrics) => statusFor(ACHIEVEMENTS, metrics);
export const goalStatus = (metrics: Metrics) => statusFor(GOALS, metrics);
