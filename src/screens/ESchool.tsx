// E School tab (Lane 4g): lazy-loaded from App.tsx; moved verbatim.
// The games, dapps, coach, claimables and multiverse code behind this
// tab now evaluates on first open, not at cold start.
// Lane 4h sub-tabs: Play / World / Daily / Tools gate RENDER only. All
// state, handlers and the save shape stay in this one component, so
// switching lanes can never drop, duplicate or re-save progress; only
// the visible card stack changes. Do not paste a monolith App.tsx over
// the Lane 4g shell; this screen is reached through its lazy import.
// Lane 4j: lane requests may name the Play game toggle, and every
// catalogued card carries its surface anchor for scroll landing.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Linking, Platform, Pressable, Share, Text, TextInput, View } from 'react-native';
import { CARDS, REALMS, PACK_COST, STARTER_OWNED, STARTER_DECK, AI_DECK, openPack, cardById, isDefense, shuffle, cardEffect, effectText, keywordText, cardKeyword, collectionStats, validateDeck, winPathStatus, visibleCards, cardSearchFieldReadiness, cardSearchSuggestions, cardSearchStatusLine, cardCollectionEmptyCopy, deckCardReadiness, cardOwnershipAccessibilityLabel, cardCycleAccessibilityLabel, CARD_SORTS, RARITY_ORDER, CardSort, CardOwnershipFilter, KEYWORD_CAPS, BATTLE_HEALTH_CAP, BATTLE_SHIELD_CAP, BATTLE_HAND_MAX, DECK_MAX } from '../games/galactic';
import { SKILLS, ACTIONS, MONSTERS, QUEST_CHAIN, HOME_ROOMS, ROOM_EFFECTS, SHOP, EQUIPMENT, equipmentByItem, equipmentBonuses, RESPAWN, SKILL_ACTION_ENERGY_COST, ESC_START_HEALTH, ESC_START_ENERGY, MONSTER_KILL_ATTACK_XP, levelFromXp, xpToNextLevel, FISH_SPECIES, RESOURCES, ALL_RESOURCES, RECIPES, GOALS, monsterElement, achievementStatus, goalStatus, questChainStatus, Skill } from '../games/esc';
import { dayKey, periodKey, loginOffer, LOGIN_REWARDS, LOGIN_COMEBACK_CAP, LOGIN_COMEBACK_MIN_GAP_DAYS, claimAccessibilityLabel, readinessAccessibilityLabel, selectedOptionAccessibilityLabel, subjectActionAccessibilityLabel, unavailableActionAccessibilityLabel, escInventoryEmptyCopy, escSocketsEmptyCopy, MONSTER_STREAK_BONUS_CAP, BATTLE_STREAK_BONUS_CAP, QUIZ_REWARD_POINTS, BAIT_RARE_CAP_PCT, BAIT_RARE_MIN_SPECIES_LEVEL, BUFF_CAPS, MAX_TOTAL_LEVEL, TOTAL_LEVEL_THRESHOLDS, PROJECT_CONTRIBUTION_STEP, COLLECTION_MILESTONES, featuredToday, FEATURED_BONUS, rollFish, fishWeights, collectionMilestone, periodProgress, goalClaimKey, skillTitle, totalTier, comboMultiplier, COMBO_CAP, QUIZ_BUFF_ACTIONS, QUIZ_BUFF_PCT, gearSetBonuses, GEAR_SETS, SOCKET_GEMS, socketBonuses, monsterDrops, rollDrops, REFINING, recipeLevel, recipesUnlocked, HOME_UPGRADES, BASE_UPGRADES, UPGRADE_MAX, PACK_ODDS, FOIL_CHANCE_PCT, PITY_LIMIT, isHighRarity, FUSION_COST, FUSION_MAX, fusionPower, CARD_SETS, setProgress, deckSynergies, synergyTotals, achievementTier, LoginState, GoalSnapshots, UpgradeDef, QUIZ_BANK, quizIndexFor, QUIZ_MAX_ATTEMPTS, QuizAttempts, emptyQuizAttempts, normalizeQuizAttempts, quizAttemptState, recordQuizAttempt, COMPANIONS, COMPANION_MAX, companionBonuses, companionLevelCost, speciesMastery, MASTERY_RANKS, AWAKEN_MAX, awakenCost, awakenPower, BOSS_TIERS, bossTierOf, bossFirstClearReward, CRAFT_CRIT_PCT, craftOutcome, COLLECTION_REWARDS, AI_TIERS, aiTierById, deckPreview, nextThreshold, progressPct, expeditionStateFor, expeditionDef, expeditionComplete, advanceExpedition, claimExpedition, emptyExpedition, ExpeditionState, ExpeditionKind, EVENTS, eventForDate, nextEvent, eventClaimKey, eventProgress, FISHING_SPOTS, spotById, BAITS, baitById, consumeBait, CONSUMABLES, consumableById, buffBonuses, tickBuff, ActiveBuff, SPEC_GROUPS, SPEC_LEVEL, SPEC_RESPEC, specUnlocked, specBonuses, specXpPct, bossPhaseInfo, simulateFight, ENCHANT_MAX, ENCHANT_SLOTS, enchantCost, enchantBonuses, PROJECT_TIERS, PROJECT_CONTRIBUTION_CAP, ProjectState, emptyProject, contributeProject, claimProjectTier, nextProjectTier, BOUNTIES, bountyForDay, BountySnap, emptyBountySnap, bountyProgress, bountyClaimKey, returnCircuit, dailyQuestBoard, claimAllDailyQuests, weeklyQuestBoard, claimAllWeeklyQuests, boardClearStatus, recordBoardClear, normalizeBoardClearHistory, boardClearMilestone, dailyStreakMilestone, streakCalendar, streakStatus, nextStreakCount, cleanStreakLedger, decodeStreakLedger, encodeStreakLedger, mergeStreakLedger, seedStreakLedger, streakLedgerStatus, StreakLedgerEntry, roomBonuses, upgradeQuote, payUpgradeItem, DUNGEONS, DungeonState, emptyDungeon, normalizeDungeon, dungeonById, dungeonUnlocked, dungeonFloor, startDungeon, advanceDungeon, retreatDungeon, DUNGEON_FLOOR_HP_PCT, DUNGEON_FLOOR_POWER, BAIT_CRAFT_SKILL, BAIT_CRAFT_XP, gameToggleReadiness, restReadiness, skillActionReadiness, craftSinkReadiness, delveFloorReadiness, retreatDelveReadiness, showStreakSyncReadiness, previewStreakSyncReadiness, confirmStreakSyncReadiness, cancelStreakSyncReadiness, claimAllWeeklyReadiness, openPackReadiness, aiTierReadiness, startBattleReadiness, battleCardReadiness, endTurnReadiness, forfeitBattleReadiness, battleVictoryPoints, battleStartEnergy, battleStartShield, battleBonusDamage, BATTLE_PLAYER_HP, BATTLE_START_HAND, BATTLE_ENERGY_CAP, BATTLE_START_ENERGY, BATTLE_VICTORY_KARMA, BATTLE_VICTORY_SCORE, BATTLE_DEFENSE_KARMA, BATTLE_RALLY_HEAL, BATTLE_GARDEN_KARMA_PER_LEVEL, BATTLE_ENERGY_CORE_LEVEL, BATTLE_ENERGY_CORE_BONUS } from '../games/progression';
import { loadSave, writeSave, loadNamedJson, storageRoute, writePreImportRecovery, loadPreImportRecovery, loadPreImportRecoveryMetadata, clearPreImportRecovery, loadQuarantineSummary, QuarantineSummary, SaveData } from '../storage';
import { encodeSaveExport, decodeSaveImport, summarizeSave, summarizeSaveContents, saveContentsLine, SaveContentsSummary, exportSaveReadiness, checkImportReadiness, confirmImportReadiness, cancelImportReadiness, restoreRecoveryReadiness, quarantineLine, recoveryMetadataLine, RecoveryMetadata } from '../saveTransfer';
import { ProfileRegistry, MAX_PROFILES, MAX_PROFILE_NAME, FRESH_START_POINTS, normalizeRegistry, serializeRegistry, activeProfile, createProfile, switchProfile, renameProfile, deleteProfile, switchProfileReadiness, deleteProfileReadiness, createProfileReadiness, renameProfileReadiness, resetProfileReadiness } from '../profiles';
import { CATALOG } from '../commerce';
import { EnetState, emptyEnet, normalizeEnet, quoteEnet, createEnetIntent, cancelEnetIntent, reservedTotal, enetQuotedTotal, POINTS_PER_ENET, ENET_GATE_NOTE, ENET_DEPLOYED, enetLedgerEmptyCopy, reserveEnetReadiness, cancelEnetReadiness } from '../enet';
import { ERainbowState, emptyERainbow, normalizeERainbow, validateWatchAddress, shortAddress, deepLink, ERAINBOW_INSTALL_URL, ERAINBOW_REPO_URL, RECOMMENDED_BADGE, NO_CUSTODY_NOTE, feeTier, effectiveFeePct, BASE_GROWTH_FEE_PCT, FEE_DISCOUNT_TIERS, awardSpec, ERAINBOW_QUESTS, claimQuest as claimERainbowQuestFn, AIRDROP_BOARD, SPEC_RATES, SPEC_DAILY_CAP, GROWTH_FEE_OPS_SHARE_PCT, GROWTH_FEE_VAULT_SHARE_PCT, openERainbowRouteReadiness, externalERainbowPageReadiness, linkWatchAddressReadiness, claimERainbowQuestReadiness, WATCH_ADDRESS_HEX_CHARS, SEED_SHAPED_MIN_WORDS, PRIVATE_KEY_HEX_CHARS } from '../erainbow';
import { PvpState, PvpMode, PvpRecord, emptyPvpRecord, normalizePvpRecord, createPvp, playPvpCard, endPvpTurn, autoPlayPvpTurn, encodeSnapshot, decodeSnapshot, normalizeOpponentSnapshot, validPvpDeck, OpponentSnapshot, startPvpReadiness, exportSnapshotReadiness, loadSnapshotReadiness, pvpCardReadiness, pvpEndTurnReadiness, abandonPvpReadiness } from '../pvp';
import { HeroBanner, EmptyState } from '../design/components';
import { PerkProfile, CarrierBucket, PlanBucket, CARRIER_OPTIONS, PLAN_OPTIONS, emptyPerkProfile, normalizePerkProfile, enrollHouseLane, deletePerkProfile, listHousePerks, claimHousePerk, updatePerkBuckets, canChangeBuckets, perkFairnessInvariant, PERKS_FEATURE_FLAGS, oemBucketFromManufacturer, tierBucketFromSdkAndModel, optInPerksReadiness, savePerkBucketsReadiness, deletePerkProfileReadiness } from '../perks';
import { coachLockedDuringScoredPlay } from '../aiGuardrails';
import { CoachSnapshot, coachReply, recommendNextAction, LESSON_BANK, studyPlan, normalizeCompletedLessons, COACH_DEFAULT_QUESTION, STUDY_PLAN_COUNT, askCoachReadiness, lessonToggleReadiness } from '../coach';
import { QuestProofIntent, QUEST_PASSPORT_LESSON_ID, QUEST_PROOF_EXPIRY_MINUTES, VAULT_LOCK_DAYS, DROP_SUPPLY_MAX, DROP_ROYALTY_MAX_PCT, DROP_TITLE_MIN_CHARS, DROP_SUPPLY_MIN, SPONSOR_QUEST_COUNT_MIN, questPassportEmptyCopy, createQuestProofIntent, questProofDeepLink, parseQuestProofDeepLink, verifyQuestProofIntent, DAPP_CATALOG, BUILDER_QUESTS, claimBuilderQuest, normalizeBuilderClaimed, normalizeBuilderAttest, builderQuestClaimRoute, quoteGrowthVault, vaultEarlyExitValue, validateDropDraft, validateSponsorQuestDraft, dropDraftShareText, sponsorDraftShareText, aggregatePerkCohorts, rankClaimablesRadar, MIN_COHORT, questProofReadiness, validateDropDraftReadiness, shareDropDraftReadiness, validateSponsorDraftReadiness, shareSponsorDraftReadiness } from '../dapps';
import { WATCHLIST_PICKS, evaluateTrigger, pickSnapshotAgeLabel, pickSnapshotAgeSpokenLabel, watchlistBoardSummary } from '../watchlist';
import { investmentInsightBoard, investmentInsightReply, askInvestmentInsightsReadiness } from '../investmentInsights';
import { CLAIM_CHECKERS, ClaimableResult, radarSummary, scanClaimables, scanClaimablesReadiness, openOfficialCheckerReadiness, RADAR_ADDRESS_HEX_CHARS, RADAR_SEED_SHAPED_MIN_WORDS, RADAR_PRIVATE_KEY_HEX_CHARS } from '../claimables';
import { Heartbeat, parseHeartbeat, displayState, isStale, loadHeartbeatReadiness, HEARTBEAT_STALE_MINUTES } from '../heartbeat';
import { ESCHOOL_LANES, ESCHOOL_LANE_NOTES, ESchoolGame, ESchoolLane, HubNavigate, eschoolLaneReadiness } from '../navigation';
import { AiBattleState, normalizeAiBattle, normalizePvpSession, normalizeVitals, battleHint, resumeNotice, standingResumeNotice } from '../games/session';
import { normalizeSettings, repairSave } from '../publicReadiness';
import { MarketPanel } from '../LivePanels';
import { MarketQuote } from '../liveData';
import { textInputReadiness, addressInputReadiness, numberInputReadiness } from '../inputReadiness';
import { Card, Row, Bar, Btn, SurfaceFinder, styles, GOLD, EMERALD, VIOLET, CYAN, MAGENTA, MUTED, SETTINGS_FILE } from './shared';
// Named imports only (Lane 4g): the old wildcard namespace import kept
// every multiverse export alive; these 83 are the ones this screen uses,
// so Metro can tree-shake the rest.
import {
  AETHERIA_REP_REQUIRED, BOSS_EXT, CANDIES, CAPES, CARD_EVOLVE_MIN_LEVEL, CARD_EVOLVE_MIN_WINS, CARD_LEVEL_CAP, CARD_REPATH_COOLDOWN_DAYS, Ctx, DECOR_GRID_CELLS, EDEN_ATTEMPTS_PER_DAY, EDEN_CHOICES, EDEN_RIDDLE, FACTIONS, FACTION_SWITCH_COOLDOWN_DAYS, FURNITURE, GE_EXPIRY_DAYS, GE_FEE_PCT, GE_ITEMS, JOURNEYS, MAP_FRAGMENTS_PER_MAP, MINIONS, MINION_TASKS, MResult, MULTIVERSE_SYSTEMS, MultiverseState, NPC_CHAIN, PAPER_ASSETS, PAPER_SNAPSHOT_DATE, REALM_MAP, RIFT_DEPTHS, TRANSPORT_CARDS, VAULT_BONUS_PCT, VAULT_LOCK_DAYS as MV_VAULT_LOCK_DAYS, WIN_PATHS, multiverseEmptyCopy, acceptOffer, allianceWeekly, arcStep, assembleMap, bazaarStock, buyBazaar, buyCape, buyMinion, buyTransport, cancelMinion, cancelOrder, challengeBossExt, chooseFaction, claimAllianceTier, claimCodex, claimCraftQuest, claimMinion, claimPassTier, claimSeasonal, claimStake, claimSynergyQuest, allianceTierReadiness, allianceWeeklyReadiness, cardPassReadiness, codexReadiness, craftQuestReadiness, synergyQuestReadiness, realmDailyReadiness, factionDailyReadiness, prestigeReadiness, seasonalReadiness, journeyReadiness, questBranchReadiness, QUEST_BRANCH_ROADS, arcReadiness, mercyInvokeReadiness, mercyEarnReadiness, treasureDigReadiness, diceReadiness, karmaReadiness, cardLevelReadiness, cardEvolveReadiness, patronDonateReadiness, nftManifestReadiness, PATRON_DONATE_STEP, KARMA_GIVE_COST, allianceCreateReadiness, allianceContributeReadiness, tradeBoardReadiness, escrowOfferReadiness, expireOffersReadiness, settleOrdersReadiness, ALLIANCE_DEFAULT_NAME, ALLIANCE_NAME_MAX_CHARS, ALLIANCE_CONTRIBUTE_STEP, ESCROW_OFFER_ASK_STEP, contributeAlliance, craftCandy, createOffer, declineOffer, delveRift, digTreasure, donatePatron, earnMercy, eatCandy, edenAttempt, emptyMultiverse, evolveCard, expireOffers, facilitatorChoose, factionQuest, geSparkline, houseBid, housePrice, joinAlliance, journeyStep, karmaAct, levelCard, nftManifest, normalizeMultiverse, npcStep, paperTrade, placeFurniture, placeOrder, portfolioValue, prestigeUp, questBranchStep, realmDailyQuest, realmQuest, rollDice, seasonalFor, sendMinion, settleOrders, stakePoints, tradeBoard, travelRealm, upgradeMinions, useMercyFreeze,
} from '../games/multiverse';
const HERO_ESCHOOL = require('../../assets/hero-eschool.jpg');

type ESchoolSubTab = ESchoolLane;
const SUB_TABS: { id: ESchoolSubTab; note: string }[] = ESCHOOL_LANES.map((id) => ({ id, note: ESCHOOL_LANE_NOTES[id] }));

// Card filter vocabularies are catalog-constant (Lane 4j); building the
// type Set inside the collection render was pure repeat work.
const CARD_TYPES = ['all', ...Array.from(new Set(CARDS.map((c) => c.type)))];
const CARD_RARITIES = ['all', ...RARITY_ORDER];
const cycleList = (list: string[], cur: string) => list[(list.indexOf(cur) + 1) % list.length];

const RARITY_COLORS: Record<string, string> = { Common: MUTED, Rare: CYAN, Epic: MAGENTA, Legendary: GOLD, Celestial: VIOLET, Mythic: '#FF6D00', Prismatic: '#00FFCC' };

export default function ESchool(props: { onNavigate: HubNavigate; refreshKey: number; laneRequest?: { lane: ESchoolLane; game?: ESchoolGame; nonce: number } | null }) {
  const [game, setGame] = useState<'Galactic' | 'ESC'>('Galactic');
  const [subTab, setSubTab] = useState<ESchoolSubTab>('Play');
  useEffect(() => {
    if (!props.laneRequest) return;
    setSubTab(props.laneRequest.lane);
    if (props.laneRequest.game) setGame(props.laneRequest.game);
  }, [props.laneRequest]);
  const [points, setPoints] = useState(FRESH_START_POINTS);
  const [confirmReset, setConfirmReset] = useState(false);
  const [weeklyClaimConfirm, setWeeklyClaimConfirm] = useState(''); // Lane 3d two-tap confirm key
  const [confirmDeleteId, setConfirmDeleteId] = useState('');
  // Lane 4x: destructive spoken labels name arm-first vs act-now from
  // the same setting the handlers re-read at tap time. Tabs unmount on
  // switch, so a More-tab toggle is fresh on return; lane switches
  // re-read too. No file read per render.
  const confirmDestructive = useMemo(() => normalizeSettings(loadNamedJson(SETTINGS_FILE)).confirmDestructive, [subTab]);
  const [msg, setMsg] = useState('Prototype cores playable locally; local profiles and local PvP are real on this device, online play arrives with the backend.');
  // Galactic state
  const [owned, setOwned] = useState<Record<string, number>>(STARTER_OWNED);
  const [deck, setDeck] = useState<string[]>(STARTER_DECK);
  const [karma, setKarma] = useState(0);
  const [score, setScore] = useState(0);
  const [battle, setBattle] = useState<AiBattleState | null>(null);
  const [wins, setWins] = useState(0);
  const [fullDeckWins, setFullDeckWins] = useState(0);
  const [packsOpened, setPacksOpened] = useState(0);
  const [equipped, setEquipped] = useState<Record<string, string>>({});
  const [deaths, setDeaths] = useState(0);
  const [saveNote, setSaveNote] = useState('Save route; checking device storage.');
  // ESC state
  const [xp, setXp] = useState<Record<string, number>>({});
  const [energy, setEnergy] = useState(ESC_START_ENERGY);
  const [hp, setHp] = useState(ESC_START_HEALTH);
  const [inv, setInv] = useState<Record<string, number>>({});
  const [bank, setBank] = useState<Record<string, number>>({});
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [claimed, setClaimed] = useState<string[]>([]);
  const [claimedAchievements, setClaimedAchievements] = useState<string[]>([]);
  const [claimedGoals, setClaimedGoals] = useState<string[]>([]);
  const [room, setRoom] = useState(HOME_ROOMS[0]);
  const [buff, setBuff] = useState('');
  // Interlocking progression state; every field defaults safely for old saves.
  const [fishLog, setFishLog] = useState<Record<string, number>>({});
  const [goalSnap, setGoalSnap] = useState<GoalSnapshots>({});
  const [login, setLogin] = useState<LoginState>({ lastDay: '', streak: 0 });
  const [combo, setCombo] = useState<{ skill: string; count: number }>({ skill: '', count: 0 });
  const [quizDay, setQuizDay] = useState('');
  const [buffActions, setBuffActions] = useState(0);
  const [sockets, setSockets] = useState<Record<string, string>>({});
  const [homeUp, setHomeUp] = useState<Record<string, number>>({});
  const [baseUp, setBaseUp] = useState<Record<string, number>>({});
  const [cardUp, setCardUp] = useState<Record<string, number>>({});
  const [foils, setFoils] = useState<Record<string, number>>({});
  const [pity, setPity] = useState(0);
  const [battleStreak, setBattleStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [escStreak, setEscStreak] = useState(0);
  const [claimedSets, setClaimedSets] = useState<string[]>([]);
  const [goalStreak, setGoalStreak] = useState<{ lastDay: string; count: number }>({ lastDay: '', count: 0 });
  // Lane 3q streak sync: persisted ledger marks plus a preview that
  // must be confirmed before any merge lands. Standing only.
  const [streakLedger, setStreakLedger] = useState<StreakLedgerEntry[]>([]);
  const [streakSyncInput, setStreakSyncInput] = useState('');
  const [streakSyncCode, setStreakSyncCode] = useState('');
  const [pendingStreakSync, setPendingStreakSync] = useState<{ entries: StreakLedgerEntry[]; dropped: number; line: string } | null>(null);
  const [streakSyncNote, setStreakSyncNote] = useState('Standing only; no points move, the code is yours to carry, and nothing is uploaded anywhere. Paste a code from Discord +streaksync or Telegram /streaksync to preview it before anything merges.');
  const [boardClears, setBoardClears] = useState<string[]>([]); // Lane 3e weekly board-clear history
  const [quizSeen, setQuizSeen] = useState<number[]>([]);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempts>(emptyQuizAttempts());
  const [cardOwnership, setCardOwnership] = useState<CardOwnershipFilter>('all');
  const [cardTypeFilter, setCardTypeFilter] = useState<string>('all');
  const [cardRarityFilter, setCardRarityFilter] = useState<string>('all');
  const [cardSort, setCardSort] = useState<CardSort>('rarity');
  const [cardSearch, setCardSearch] = useState('');
  const [companions, setCompanions] = useState<Record<string, number>>({});
  const [activeCompanion, setActiveCompanion] = useState('');
  const [cardAwaken, setCardAwaken] = useState<Record<string, number>>({});
  const [monsterKills, setMonsterKills] = useState<Record<string, number>>({});
  const [claimedBoss, setClaimedBoss] = useState<string[]>([]);
  const [claimedCollection, setClaimedCollection] = useState<string[]>([]);
  const [aiTierId, setAiTierId] = useState('novice');
  // Wave 3 state; all default safely for old saves.
  const [expedition, setExpedition] = useState<ExpeditionState>(emptyExpedition());
  const [eventSnap, setEventSnap] = useState<{ key: string; metrics: Record<string, number> }>({ key: '', metrics: {} });
  const [claimedEvents, setClaimedEvents] = useState<string[]>([]);
  const [fishingSpot, setFishingSpot] = useState('hearth-pond');
  const [baitChoice, setBaitChoice] = useState('');
  const [activeBuff, setActiveBuff] = useState<ActiveBuff>({ id: '', actionsLeft: 0 });
  const [specs, setSpecs] = useState<Record<string, string>>({});
  const [enchants, setEnchants] = useState<Record<string, number>>({});
  const [project, setProject] = useState<ProjectState>(emptyProject());
  const [bountySnap, setBountySnap] = useState<BountySnap>(emptyBountySnap());
  const [claimedBounties, setClaimedBounties] = useState<string[]>([]);
  const [dungeon, setDungeon] = useState<DungeonState>(emptyDungeon());
  const [exportCode, setExportCode] = useState('');
  const [importCode, setImportCode] = useState('');
  const [pendingImport, setPendingImport] = useState<{ payload: SaveData; exportedAt: string; legacy: boolean } | null>(null);
  // Placeholder-to-real state: local profiles, ENET ledger, local PvP.
  const [registry, setRegistry] = useState<ProfileRegistry>(() => normalizeRegistry(undefined, {}));
  const [profileName, setProfileName] = useState('');
  const [enet, setEnet] = useState<EnetState>(emptyEnet());
  const [enetInput, setEnetInput] = useState(String(POINTS_PER_ENET));
  const [erainbow, setERainbow] = useState<ERainbowState>(emptyERainbow());
  const [watchInput, setWatchInput] = useState('');
  const [pvp, setPvp] = useState<PvpState | null>(null);
  const [pvpMode, setPvpMode] = useState<PvpMode>('pass');
  const [pvpRecord, setPvpRecord] = useState<PvpRecord>(emptyPvpRecord());
  const [opponentSnapshot, setOpponentSnapshot] = useState<OpponentSnapshot | null>(null);
  const [snapshotImport, setSnapshotImport] = useState('');
  const [snapshotCode, setSnapshotCode] = useState('');
  const [perkProfile, setPerkProfile] = useState<PerkProfile>(emptyPerkProfile());
  const [perkCarrier, setPerkCarrier] = useState<CarrierBucket>('prefer-not-to-say');
  const [perkPlan, setPerkPlan] = useState<PlanBucket>('prefer-not-to-say');
  const [coachInput, setCoachInput] = useState('');
  const [coachNote, setCoachNote] = useState('Local coach engine on device: authored lessons, retrieval, study plan, and guidance from your real save. Allowed help is read, explain, draft, recommend.');
  const [passportQuestId, setPassportQuestId] = useState('');
  const [passportAiAssisted, setPassportAiAssisted] = useState(false);
  const [passportIntent, setPassportIntent] = useState<QuestProofIntent | null>(null);
  const [passportNote, setPassportNote] = useState(`No proof intent created yet this session. Intents are unsigned, expire in ${QUEST_PROOF_EXPIRY_MINUTES} minutes, and never move funds.`);
  const [radarAddress, setRadarAddress] = useState('');
  const [radarResults, setRadarResults] = useState<ClaimableResult[]>([]);
  const [builderClaimed, setBuilderClaimed] = useState<string[]>([]);
  const [builderAttest, setBuilderAttest] = useState<Record<string, boolean>>({});
  const [vaultAmount, setVaultAmount] = useState('100');
  const [vaultOptIn, setVaultOptIn] = useState(false);
  const [vaultLock, setVaultLock] = useState(90);
  const [vaultStable, setVaultStable] = useState(false);
  const [dropTitle, setDropTitle] = useState('');
  const [dropSupply, setDropSupply] = useState('100');
  const [dropPrice, setDropPrice] = useState('0');
  const [dropRoyalty, setDropRoyalty] = useState('5');
  const [dropNote, setDropNote] = useState('Drafts validate on this device only. Publishing needs a connected payment or marketplace account and your signature; nothing is listed from here.');
  const [sponsorName, setSponsorName] = useState('');
  const [sponsorPool, setSponsorPool] = useState('0');
  const [sponsorQuests, setSponsorQuests] = useState('1');
  const [sponsorLabelled, setSponsorLabelled] = useState(false);
  const [sponsorNote, setSponsorNote] = useState('Sponsor drafts validate on this device only. Launch needs a signed sponsor agreement and a funded pool; no quest here promises rewards yet.');
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [heartbeatInput, setHeartbeatInput] = useState('');
  const [heartbeat, setHeartbeat] = useState<Heartbeat | null>(null);
  const [heartbeatNote, setHeartbeatNote] = useState('No heartbeat state loaded in this session. Paste heartbeat.json from the Verdaura heartbeat service, or open the mirror in E Rainbow. Missing or stale state reads quiet; the hub never invents a pulse.');
  const [insightInput, setInsightInput] = useState('');
  const [insightNote, setInsightNote] = useState('Ask about a board symbol, for example PEPE, or ask for the top conditional setups. Educational only, live print when loaded, no trigger no trade.');
  const [multiverse, setMultiverse] = useState<MultiverseState>(() => emptyMultiverse());
  const [mvName, setMvName] = useState('');
  const [radarNote, setRadarNote] = useState('Read-only radar over verified official checkers. Unknown eligibility is reported unknown, never zero. It never claims, signs, or connects a wallet.');
  const [liveQuotes, setLiveQuotes] = useState<MarketQuote[]>([]);
  // Lane 4j render-recompute audit: this body runs on every render in
  // every lane, so pure derived values memo on their exact inputs.
  // Date-derived values key on `today`, so a midnight rollover still
  // re-derives on the next render; handlers that must read fresh
  // (claim taps) keep calling the pure functions directly.
  const today = dayKey();
  const liveBySymbol = useMemo(() => new Map(liveQuotes.map((q) => [q.symbol, q])), [liveQuotes]);
  const livePrices = useMemo(
    () => Object.fromEntries(liveQuotes.map((q) => [q.symbol, { priceUsd: q.priceUsd, atIso: q.updatedIso, source: 'CoinGecko live print' }])),
    [liveQuotes],
  );
  // Unknown save keys (from a newer build) ride along untouched so an
  // import/export round trip never silently drops progress fields.
  const extraSaveKeys = useRef<SaveData>({});
  const featured = useMemo(() => featuredToday(), [today]);
  const quizIdx = useMemo(() => quizIndexFor(quizSeen), [quizSeen]);
  const quiz = QUIZ_BANK[quizIdx];
  const aiTier = useMemo(() => aiTierById(aiTierId), [aiTierId]);
  const collection = useMemo(() => collectionStats(owned), [owned]);
  const loginOfferNow = useMemo(() => loginOffer(login, today), [login, today]);
  const expeditionNow = useMemo(() => expeditionStateFor(expedition), [expedition, today]);
  const dungeonNow = useMemo(() => normalizeDungeon(dungeon), [dungeon]);
  const shownCards = useMemo(
    () => visibleCards(owned, deck, { ownership: cardOwnership, type: cardTypeFilter as never, rarity: cardRarityFilter as never, search: cardSearch }, cardSort),
    [owned, deck, cardOwnership, cardTypeFilter, cardRarityFilter, cardSearch, cardSort],
  );
  const bonuses = useMemo(() => {
    const e = equipmentBonuses(equipped); const gs = gearSetBonuses(equipped, Object.keys(inv).filter((k) => (inv[k] ?? 0) > 0)); const so = socketBonuses(sockets); const comp = companionBonuses(companions, activeCompanion);
    const sp = specBonuses(specs); const en = enchantBonuses(enchants); const bf = buffBonuses(activeBuff);
    return { attack: e.attack + gs.attack + so.attack + comp.attack + sp.attack + en.attack + bf.attack, defense: e.defense + gs.defense + so.defense + comp.defense + sp.defense + en.defense, gather: e.gather + gs.gather + so.gather + comp.gather + sp.gather + en.gather + bf.gather, active: gs.active };
  }, [equipped, inv, sockets, companions, activeCompanion, specs, enchants, activeBuff]);

  const loaded = useRef(false);
  // Lane 3an: a profile delete or reset arms this flag so the autosave
  // it triggers purges the rotating backup forward instead of rotating
  // the pre-delete save into it. Recovery summary mirrors the named
  // pre-import copy standing on this device, null when none stands.
  const purgeBackupOnNextSave = useRef(false);
  const [recovery, setRecovery] = useState<SaveContentsSummary | null>(null);
  // Lane 3ap: exact recovery metadata (timestamp, names, counts,
  // checksum) beside the contents summary; raw save never shown.
  const [recoveryMeta, setRecoveryMeta] = useState<RecoveryMetadata | null>(null);
  // Lane 3ao: corrupt-save quarantine standing on this device, meta
  // only; refreshed on load and after import/restore, preserved by both.
  const [quarantine, setQuarantine] = useState<QuarantineSummary | null>(null);

  // Reset every progress field to fresh defaults. Profile switch, profile
  // creation and save import run this first, then apply the incoming save,
  // so absent fields never leak the previous profile's progress.
  const resetFields = () => {
    extraSaveKeys.current = {}; setPoints(FRESH_START_POINTS); setOwned(STARTER_OWNED); setDeck(STARTER_DECK); setKarma(0); setScore(0); setWins(0); setFullDeckWins(0); setPacksOpened(0); setXp({}); setInv({}); setBank({}); setCounts({}); setClaimed([]); setClaimedAchievements([]); setClaimedGoals([]); setEquipped({}); setDeaths(0); setFishLog({}); setGoalSnap({}); setLogin({ lastDay: '', streak: 0 }); setCombo({ skill: '', count: 0 }); setQuizDay(''); setBuffActions(0); setBuff(''); setSockets({}); setHomeUp({}); setBaseUp({}); setCardUp({}); setFoils({}); setPity(0); setBattleStreak(0); setBestStreak(0); setEscStreak(0); setClaimedSets([]); setGoalStreak({ lastDay: '', count: 0 }); setStreakLedger([]); setStreakSyncInput(''); setStreakSyncCode(''); setPendingStreakSync(null); setBoardClears([]); setQuizSeen([]); setQuizAttempts(emptyQuizAttempts()); setCompanions({}); setActiveCompanion(''); setCardAwaken({}); setMonsterKills({}); setClaimedBoss([]); setClaimedCollection([]); setAiTierId('novice'); setExpedition(emptyExpedition()); setEventSnap({ key: '', metrics: {} }); setClaimedEvents([]); setFishingSpot('hearth-pond'); setBaitChoice(''); setActiveBuff({ id: '', actionsLeft: 0 }); setSpecs({}); setEnchants({}); setProject(emptyProject()); setBountySnap(emptyBountySnap()); setClaimedBounties([]); setDungeon(emptyDungeon()); setBattle(null); setPvp(null); setOpponentSnapshot(null); setSnapshotImport(''); setSnapshotCode(''); setPvpMode('pass'); setEnet(emptyEnet()); setERainbow(emptyERainbow()); setWatchInput(''); setPvpRecord(emptyPvpRecord()); setPerkProfile(emptyPerkProfile()); setPerkCarrier('prefer-not-to-say'); setPerkPlan('prefer-not-to-say'); setCoachInput(''); setBuilderClaimed([]); setBuilderAttest({}); setCompletedLessons([]); setMultiverse(emptyMultiverse()); setMvName(''); setHeartbeat(null); setHeartbeatInput(''); setInsightInput(''); setHp(ESC_START_HEALTH); setEnergy(ESC_START_ENERGY); setRoom(HOME_ROOMS[0]);
  };

  // Apply a save object to state; shared by first load and save import.
  const applySave = (rawSave: SaveData) => {
      const repaired = repairSave(rawSave);
      const save = repaired.save;
      if (repaired.repairs.length) setSaveNote(`Save repaired on load: ${repaired.repairs.join('; ')}. Progress otherwise restored from this device.`);
      const known = new Set(['points', 'owned', 'deck', 'karma', 'score', 'wins', 'fullDeckWins', 'packsOpened', 'xp', 'inv', 'bank', 'counts', 'claimed', 'claimedAchievements', 'claimedGoals', 'equipped', 'deaths', 'fishLog', 'goalSnap', 'login', 'quizDay', 'buffActions', 'sockets', 'homeUp', 'baseUp', 'cardUp', 'foils', 'pity', 'battleStreak', 'bestStreak', 'escStreak', 'claimedSets', 'goalStreak', 'streakLedger', 'boardClears', 'quizSeen', 'quizAttempts', 'companions', 'activeCompanion', 'cardAwaken', 'monsterKills', 'claimedBoss', 'claimedCollection', 'aiTierId', 'expedition', 'eventSnap', 'claimedEvents', 'fishingSpot', 'baitChoice', 'activeBuff', 'specs', 'enchants', 'project', 'bountySnap', 'claimedBounties', 'dungeon', 'profileRegistry', 'enet', 'pvpRecord', 'erainbow', 'perkProfile', 'builderClaimed', 'completedLessons', 'multiverse', 'hp', 'energy', 'room', 'combo', 'buff', 'aiBattle', 'pvpSession', 'opponentSnapshot', 'pvpMode', 'builderAttest']);
      extraSaveKeys.current = Object.fromEntries(Object.entries(save).filter(([k]) => !known.has(k)));
      if (typeof save.points === 'number') setPoints(save.points);
      if (save.owned) setOwned(save.owned as Record<string, number>);
      if (Array.isArray(save.deck)) setDeck(save.deck as string[]);
      if (typeof save.karma === 'number') setKarma(save.karma);
      if (typeof save.score === 'number') setScore(save.score);
      if (typeof save.wins === 'number') setWins(save.wins);
      if (typeof save.fullDeckWins === 'number') setFullDeckWins(save.fullDeckWins);
      if (typeof save.packsOpened === 'number') setPacksOpened(save.packsOpened);
      if (save.xp) setXp(save.xp as Record<string, number>);
      if (save.inv) setInv(save.inv as Record<string, number>);
      if (save.bank) setBank(save.bank as Record<string, number>);
      if (save.counts) setCounts(save.counts as Record<string, number>);
      if (Array.isArray(save.claimed)) setClaimed(save.claimed as string[]);
      if (Array.isArray(save.claimedAchievements)) setClaimedAchievements(save.claimedAchievements as string[]);
      if (Array.isArray(save.claimedGoals)) setClaimedGoals(save.claimedGoals as string[]);
      if (save.equipped) setEquipped(save.equipped as Record<string, string>);
      if (typeof save.deaths === 'number') setDeaths(save.deaths);
      if (save.fishLog) setFishLog(save.fishLog as Record<string, number>);
      if (save.goalSnap) setGoalSnap(save.goalSnap as GoalSnapshots);
      if (save.login) setLogin(save.login as LoginState);
      if (typeof save.quizDay === 'string') setQuizDay(save.quizDay);
      if (typeof save.buffActions === 'number') setBuffActions(save.buffActions);
      if (save.sockets) setSockets(save.sockets as Record<string, string>);
      if (save.homeUp) setHomeUp(save.homeUp as Record<string, number>);
      if (save.baseUp) setBaseUp(save.baseUp as Record<string, number>);
      if (save.cardUp) setCardUp(save.cardUp as Record<string, number>);
      if (save.foils) setFoils(save.foils as Record<string, number>);
      if (typeof save.pity === 'number') setPity(save.pity);
      if (typeof save.battleStreak === 'number') setBattleStreak(save.battleStreak);
      if (typeof save.bestStreak === 'number') setBestStreak(save.bestStreak);
      if (typeof save.escStreak === 'number') setEscStreak(save.escStreak);
      if (Array.isArray(save.claimedSets)) setClaimedSets(save.claimedSets as string[]);
      if (save.goalStreak) setGoalStreak(save.goalStreak as { lastDay: string; count: number });
      setStreakLedger(cleanStreakLedger(save.streakLedger).entries);
      setBoardClears(normalizeBoardClearHistory(save.boardClears));
      if (Array.isArray(save.quizSeen)) setQuizSeen((save.quizSeen as number[]).filter((i) => typeof i === 'number'));
      setQuizAttempts(normalizeQuizAttempts(save.quizAttempts));
      if (save.companions) setCompanions(save.companions as Record<string, number>);
      if (typeof save.activeCompanion === 'string') setActiveCompanion(save.activeCompanion);
      if (save.cardAwaken) setCardAwaken(save.cardAwaken as Record<string, number>);
      if (save.monsterKills) setMonsterKills(save.monsterKills as Record<string, number>);
      if (Array.isArray(save.claimedBoss)) setClaimedBoss(save.claimedBoss as string[]);
      if (Array.isArray(save.claimedCollection)) setClaimedCollection(save.claimedCollection as string[]);
      if (typeof save.aiTierId === 'string') setAiTierId(save.aiTierId);
      if (save.expedition) setExpedition({ ...emptyExpedition(), ...(save.expedition as ExpeditionState) });
      if (save.eventSnap) setEventSnap(save.eventSnap as { key: string; metrics: Record<string, number> });
      if (Array.isArray(save.claimedEvents)) setClaimedEvents(save.claimedEvents as string[]);
      if (typeof save.fishingSpot === 'string') setFishingSpot(save.fishingSpot);
      if (typeof save.baitChoice === 'string') setBaitChoice(save.baitChoice);
      if (save.activeBuff) setActiveBuff(save.activeBuff as ActiveBuff);
      if (save.specs) setSpecs(save.specs as Record<string, string>);
      if (save.enchants) setEnchants(save.enchants as Record<string, number>);
      if (save.project) setProject({ ...emptyProject(), ...(save.project as ProjectState) });
      if (save.bountySnap) setBountySnap(save.bountySnap as BountySnap);
      if (Array.isArray(save.claimedBounties)) setClaimedBounties(save.claimedBounties as string[]);
      setDungeon(normalizeDungeon(save.dungeon));
      // Vitals and live fights persist on this device; old saves without
      // them keep the fresh defaults resetFields already set.
      if ('hp' in save || 'energy' in save || 'room' in save || 'combo' in save || 'buff' in save) {
        const vitals = normalizeVitals(save);
        setHp(vitals.hp); setEnergy(vitals.energy); setRoom(vitals.room); setCombo(vitals.combo); setBuff(vitals.buff);
      }
      setBattle(normalizeAiBattle(save.aiBattle));
      const restoredPvp = normalizePvpSession(save.pvpSession);
      setPvp(restoredPvp);
      // Jan 2 2027: a loaded rival deck, the last PvP mode and builder
      // quest attestations persist like the live fights; old saves
      // without them keep the fresh defaults resetFields already set.
      setOpponentSnapshot(normalizeOpponentSnapshot(save.opponentSnapshot));
      setPvpMode(restoredPvp ? restoredPvp.mode : save.pvpMode === 'auto' ? 'auto' : 'pass');
      setBuilderAttest(normalizeBuilderAttest(save.builderAttest, normalizeBuilderClaimed(save.builderClaimed)));
      setRegistry(normalizeRegistry(save.profileRegistry, save));
      setEnet(normalizeEnet(save.enet));
      setPvpRecord(normalizePvpRecord(save.pvpRecord));
      setERainbow(normalizeERainbow(save.erainbow));
      setBuilderClaimed(normalizeBuilderClaimed(save.builderClaimed));
      setCompletedLessons(normalizeCompletedLessons(save.completedLessons));
      setMultiverse(normalizeMultiverse(save.multiverse));
      const restoredPerks = normalizePerkProfile(save.perkProfile); setPerkProfile(restoredPerks); setPerkCarrier(restoredPerks.carrierBucket); setPerkPlan(restoredPerks.planBucket);
      // Migration: pre-reset saves claimed goals by plain id; pin those claims
      // to the current period so future periods can claim again.
      if (Array.isArray(save.claimedGoals)) setClaimedGoals((save.claimedGoals as string[]).map((id) => id.includes('@') ? id : `${id}@${periodKey(GOALS.find((g) => g.id === id)?.period ?? 'daily')}`));
  };

  // Load once from device storage; save on every meaningful change after.
  useEffect(() => {
    const save = loadSave();
    if (save) {
      applySave(save);
      setSaveNote(`Progress restored from ${storageRoute()}; E Points, collection, deck, skills, inventory and home persist on this device.`);
    } else {
      setSaveNote(`New save started on ${storageRoute()}; progress persists on this device, no account needed.`);
    }
    const standingRecovery = loadPreImportRecovery();
    setRecovery(standingRecovery ? summarizeSaveContents(standingRecovery) : null);
    setRecoveryMeta(loadPreImportRecoveryMetadata());
    setQuarantine(loadQuarantineSummary());
    loaded.current = true;
  }, []);

  // The flat fields are the active profile's progress; the registry rides
  // along with the active snapshot refreshed, so other local profiles are
  // persisted and exported with the save.
  const buildSave = (): SaveData => {
    const flat: SaveData = { ...extraSaveKeys.current, points, owned, deck, karma, score, wins, fullDeckWins, packsOpened, xp, inv, bank, counts, claimed, claimedAchievements, claimedGoals, equipped, deaths, fishLog, goalSnap, login, quizDay, buffActions, sockets, homeUp, baseUp, cardUp, foils, pity, battleStreak, bestStreak, escStreak, claimedSets, goalStreak, streakLedger, boardClears, quizSeen, quizAttempts, companions, activeCompanion, cardAwaken, monsterKills, claimedBoss, claimedCollection, aiTierId, expedition, eventSnap, claimedEvents, fishingSpot, baitChoice, activeBuff, specs, enchants, project, bountySnap, claimedBounties, dungeon, enet, pvpRecord, erainbow, perkProfile, builderClaimed, completedLessons, multiverse, hp, energy, room, combo, buff, aiBattle: battle, pvpSession: pvp, opponentSnapshot, pvpMode, builderAttest };
    return { ...flat, profileRegistry: serializeRegistry(registry, flat) };
  };

  useEffect(() => {
    if (!loaded.current) return;
    const purgeBackup = purgeBackupOnNextSave.current;
    purgeBackupOnNextSave.current = false;
    writeSave(buildSave(), purgeBackup ? { purgeBackup: true } : undefined);
  }, [points, owned, deck, karma, score, wins, fullDeckWins, packsOpened, xp, inv, bank, counts, claimed, claimedAchievements, claimedGoals, equipped, deaths, fishLog, goalSnap, login, quizDay, buffActions, sockets, homeUp, baseUp, cardUp, foils, pity, battleStreak, bestStreak, escStreak, claimedSets, goalStreak, streakLedger, boardClears, quizSeen, quizAttempts, companions, activeCompanion, cardAwaken, monsterKills, claimedBoss, claimedCollection, aiTierId, expedition, eventSnap, claimedEvents, fishingSpot, baitChoice, activeBuff, specs, enchants, project, bountySnap, claimedBounties, dungeon, registry, enet, pvpRecord, erainbow, perkProfile, builderClaimed, completedLessons, multiverse, hp, energy, room, combo, buff, battle, pvp, opponentSnapshot, pvpMode, builderAttest]);
  const currentSave = buildSave;
  // Lane 3an exact export contents across every profile snapshot; the
  // active flat fields win over its snapshot inside the summary read.
  const exportContents = useMemo(
    () => summarizeSaveContents({ points, erainbow, perkProfile, enet, profileRegistry: serializeRegistry(registry, { points, erainbow, perkProfile, enet }) }),
    [registry, points, erainbow, perkProfile, enet],
  );
  const exportSave = () => {
    const code = encodeSaveExport(currentSave());
    setExportCode(code);
    setMsg(`Save code ready below; share it to a file or note you control, or long-press to copy. Anyone holding the code can import this progress, so keep it private. The code carries ${saveContentsLine(exportContents)}; settings, shop cart and orders, and rewards state are not in it.`);
    Share.share({ title: 'E Network save export', message: code }).catch(() => setMsg('Share sheet did not open; your save code is shown below to copy manually.'));
  };
  const checkImport = () => {
    const r = decodeSaveImport(importCode);
    if (!r.ok) { setPendingImport(null); setMsg(r.error); return; }
    setPendingImport({ payload: r.payload, exportedAt: r.exportedAt, legacy: r.legacy });
    setMsg('Save code verified; review the summary, then confirm overwrite or cancel. Nothing has changed yet.');
  };
  const confirmImport = () => {
    if (!pendingImport) return;
    // Lane 3an: preserve the standing save as the named pre-import
    // recovery copy before anything is overwritten; it is never rotated
    // by autosaves and restores by swap from this card.
    const beforeImport = currentSave();
    const recoveryOnDevice = writePreImportRecovery(beforeImport);
    setRecovery(summarizeSaveContents(beforeImport));
    setRecoveryMeta(loadPreImportRecoveryMetadata());
    resetFields();
    applySave(pendingImport.payload);
    writeSave(pendingImport.payload);
    setPendingImport(null); setImportCode('');
    setSaveNote(`Save imported and stored on ${storageRoute()}; progress persists on this device, no account needed.`);
    const standingQuarantine = loadQuarantineSummary();
    setQuarantine(standingQuarantine);
    setMsg(`Import complete; the imported progress now lives on this device. The save it replaced is preserved as the pre-import recovery copy ${recoveryOnDevice ? 'on this device' : 'in memory for this session only, because the device file route is unavailable'}; restore it below to swap back.${standingQuarantine ? ` The corrupt-save quarantine was preserved untouched by this import; ${quarantineLine(standingQuarantine)}.` : ''} Export again any time to make a fresh backup code.`);
  };
  const restoreRecovery = () => {
    const standing = loadPreImportRecovery();
    if (!standing) { setRecovery(null); setRecoveryMeta(null); setMsg('No pre-import recovery copy is standing on this device; nothing changed.'); return; }
    const beforeRestore = currentSave();
    const recoveryOnDevice = writePreImportRecovery(beforeRestore);
    setRecovery(summarizeSaveContents(beforeRestore));
    setRecoveryMeta(loadPreImportRecoveryMetadata());
    resetFields();
    applySave(standing);
    writeSave(standing);
    setPendingImport(null); setImportCode('');
    setSaveNote(`Pre-import recovery restored and stored on ${storageRoute()}; progress persists on this device, no account needed.`);
    setQuarantine(loadQuarantineSummary());
    setMsg(`Pre-import recovery copy restored. The save it replaced is now the recovery copy ${recoveryOnDevice ? 'on this device' : 'in memory for this session only, because the device file route is unavailable'}; restore again to swap back.`);
  };

  // --- Streak sync (Lane 3q): preview first, merge only on confirm ---
  // Current marks are the stored ledger plus the one real last login
  // day as a hub mark; a stored streak count is never backfilled.
  const currentStreakEntries = () => cleanStreakLedger([...streakLedger, ...seedStreakLedger(login.lastDay)]).entries;
  const exportStreakSync = () => {
    setStreakSyncCode(encodeStreakLedger(currentStreakEntries()));
    setStreakSyncNote('Your streak sync code is below; long-press to copy and carry it to Discord +streaksync or Telegram /streaksync. Standing only; no points move and nothing is uploaded anywhere.');
  };
  const checkStreakSync = () => {
    const decoded = decodeStreakLedger(streakSyncInput);
    if (!decoded.ok) { setPendingStreakSync(null); setStreakSyncNote(`${decoded.error} Nothing merged.`); return; }
    const preview = mergeStreakLedger(currentStreakEntries(), decoded.entries);
    setPendingStreakSync({ entries: decoded.entries, dropped: decoded.dropped, line: preview.line });
    setStreakSyncNote('Preview only; nothing merged yet. Confirm to merge these marks, or cancel to drop the preview. Standing only; no points move.');
  };
  const confirmStreakSync = () => {
    if (!pendingStreakSync) return;
    const merged = mergeStreakLedger(currentStreakEntries(), pendingStreakSync.entries);
    setStreakLedger(merged.entries);
    setPendingStreakSync(null); setStreakSyncInput('');
    setStreakSyncNote(`${merged.line} Merged after your confirmation; standing only, no points moved.`);
  };
  const cancelStreakSync = () => {
    setPendingStreakSync(null);
    setStreakSyncNote('Streak sync preview cancelled; nothing merged, standing untouched.');
  };

  // --- Local profiles (on device only; no server account, no password) ---
  const createLocalProfile = () => {
    const r = createProfile(registry, currentSave(), profileName);
    if (!r.ok) { setMsg(r.error); return; }
    resetFields(); applySave(r.save); setRegistry(r.registry); setProfileName('');
    setMsg(`Local profile ${activeProfile(r.registry).name} created and active; it starts fresh at ${FRESH_START_POINTS} E Points. Your previous profile is saved on this device and can be switched back to below. Local profiles never leave this device; there is no server account or cloud sync.`);
  };
  const switchLocalProfile = (id: string) => {
    const r = switchProfile(registry, currentSave(), id);
    if (!r.ok) { setMsg(r.error); return; }
    resetFields(); applySave(r.save); setRegistry(r.registry);
    setMsg(`Switched to local profile ${activeProfile(r.registry).name}; progress restored from this device. The profile you left was snapshotted first.`);
  };
  const renameActiveProfile = () => {
    const r = renameProfile(registry, registry.activeId, profileName);
    if (!r.ok) { setMsg(r.error); return; }
    setRegistry(r.registry); setProfileName('');
    setMsg(`Active local profile renamed to ${activeProfile(r.registry).name}.`);
  };
  const deleteLocalProfile = (id: string) => {
    const target = registry.profiles.find((pr) => pr.id === id);
    const r = deleteProfile(registry, id);
    if (!r.ok) { setMsg(r.error); return; }
    // Lane 3an purge: the autosave this delete triggers overwrites the
    // rotating backup with the post-delete save, and the named
    // pre-import recovery copy is deleted with the profile, so neither
    // on-device copy can resurrect it.
    purgeBackupOnNextSave.current = true;
    clearPreImportRecovery();
    setRecovery(null); setRecoveryMeta(null);
    setRegistry(r.registry);
    setMsg(`Local profile ${target?.name ?? ''} deleted from this device, with its saved progress. The on-device backup is purged to the post-delete save and any pre-import recovery copy was deleted with it; a corrupt-save quarantine copy, if standing, is preserved untouched until Aerick decides its retention, and an exported save code already shared is outside this device and is not recalled.`);
  };

  // --- ENET order intents; points really reserve, tokens never faked ---
  const claimBuilder = (questId: string) => {
    const quest = BUILDER_QUESTS.find((q) => q.id === questId);
    if (!quest) return;
    if (builderQuestClaimRoute(quest) === 'human-review-gated') { setMsg(`${quest.name} needs photo evidence reviewed by a human; it is not claimable in the app yet, and the app will not fake that review. No E Points awarded.`); return; }
    const r = claimBuilderQuest(questId, builderClaimed, builderAttest[questId] === true);
    if (!r.ok) { setMsg(r.error); return; }
    setBuilderClaimed(r.claimedIds); setBuilderAttest({ ...builderAttest, [questId]: false }); setPoints(points + r.epoints);
    setMsg(`Builder quest claimed; ${quest.name}, +${r.epoints} E Points, once per profile. Attestation recorded on this device; E Points are in-app only, no cash value.`);
  };
  const reserveEnet = (pts: number) => {
    const r = createEnetIntent(enet, pts, points);
    if (!r.ok) { setMsg(r.error); return; }
    setEnet(r.state); setPoints(r.balance);
    setMsg(`Intent ${r.intent.id} recorded; ${pts.toLocaleString()} E Points reserved in the local ledger, ${r.intent.enetQuoted} ENET quoted at ${POINTS_PER_ENET.toLocaleString()} points per ENET. ENET is not deployed, so no tokens were delivered; cancel below to release the points.`);
  };
  const cancelEnet = (id: string) => {
    const r = cancelEnetIntent(enet, id, points);
    if (!r.ok) { setMsg(r.error); return; }
    setEnet(r.state); setPoints(r.balance);
    setMsg(`Intent ${id} cancelled; ${r.released.toLocaleString()} E Points released back to your spendable balance, ledger entry written.`);
  };

  const openERainbow = (route: Parameters<typeof deepLink>[0]) => {
    Linking.openURL(deepLink(route, erainbow.watchAddress ? { address: erainbow.watchAddress } : {})).catch(() => {
      Linking.openURL(ERAINBOW_INSTALL_URL).catch(() => setMsg(`E Rainbow install page did not open on this device; the address is ${ERAINBOW_INSTALL_URL}. Nothing was sent or signed.`));
      setMsg('E Rainbow did not open; install it from the official GitHub release, then return here. Burner first; empty wallet, testnets only.');
    });
  };
  const linkWatch = () => {
    const r = validateWatchAddress(watchInput);
    if (!r.ok) { setMsg(r.error); return; }
    setERainbow({ ...erainbow, watchAddress: r.address, linkedAt: new Date().toISOString() }); setWatchInput('');
    setMsg(`Read-only address ${shortAddress(r.address)} linked. The hub stores only this public address; no seed, no key, no custody. Growth Vault and airdrop status mirror from here.`);
  };
  const claimERainbowQuest = (id: string) => {
    const r = claimERainbowQuestFn(erainbow, id);
    if (!r.ok) { setMsg(r.error); return; }
    setERainbow(r.state); setPoints(points + r.rewardPoints);
    setMsg(`E Rainbow quest claimed; +${r.rewardPoints} E Points and speculation credits added. Credits claim inside E Rainbow; no value promised.`);
  };


  // --- Device/carrier house lane; opt-in coarse buckets, local only ---
  const enrollPerks = () => {
    const constants = Platform.constants as { Manufacturer?: string; Brand?: string; Model?: string };
    const profile = enrollHouseLane({
      manufacturer: constants.Manufacturer ?? constants.Brand ?? '',
      sdk: typeof Platform.Version === 'number' ? Platform.Version : 0,
      modelHint: constants.Model ?? '',
      carrierBucket: perkCarrier,
      planBucket: perkPlan,
    }, new Date().toISOString());
    setPerkProfile(profile);
    setMsg(`Device perks opted in for this local profile; coarse buckets ${profile.oemBucket}, ${profile.tierBucket}, ${profile.carrierBucket}, ${profile.planBucket}. No IMEI, IMSI, phone number, SIM serial, location, or carrier account was read or stored. Sponsor offers and prize pools stay off.`);
  };
  const savePerkBuckets = () => {
    const r = updatePerkBuckets(perkProfile, perkCarrier, perkPlan, new Date().toISOString());
    if (!r.ok) { setMsg(r.error); return; }
    setPerkProfile(r.profile);
    setMsg(`Perk buckets saved; carrier ${r.profile.carrierBucket}, plan ${r.profile.planBucket}. Fairness invariant holds: zero PvP, fee, yield, prize-odds, and custody delta.`);
  };
  const claimPerk = (id: string) => {
    const r = claimHousePerk(perkProfile, id, new Date().toISOString());
    if (!r.ok) { setMsg(r.error); return; }
    setPerkProfile(r.profile);
    setMsg(`House perk claimed once; ${r.perk.name}. ${r.perk.terms}`);
  };
  const revokePerks = () => {
    setPerkProfile(deletePerkProfile()); setPerkCarrier('prefer-not-to-say'); setPerkPlan('prefer-not-to-say');
    setMsg('Device perk profile deleted for this local profile; buckets and claimed house perks revoked on this device. Opt in again only if you choose.');
  };

  // --- Local PvP; pass-and-play or snapshot auto-battle, never online ---
  const settlePvp = (next: PvpState) => {
    setPvp(next);
    if (next.winner === null) return;
    if (next.mode === 'pass') setPvpRecord({ ...pvpRecord, passGames: pvpRecord.passGames + 1 });
    else if (next.winner === 0) setPvpRecord({ ...pvpRecord, autoWins: pvpRecord.autoWins + 1 });
    else if (next.winner === 1) setPvpRecord({ ...pvpRecord, autoLosses: pvpRecord.autoLosses + 1 });
    else setPvpRecord({ ...pvpRecord, autoDraws: pvpRecord.autoDraws + 1 });
    setMsg(`${next.log[next.log.length - 1]} Local PvP pays no E Points, so self-play cannot farm the wallet; the record below is the stake.`);
  };
  const startPvp = (opponentName: string, opponentDeck: string[], mode: PvpMode) => {
    const check = validateDeck(deck, owned);
    if (!check.legal) { setMsg(`Deck not legal yet; ${check.notes[0]}`); return; }
    const seed = `local-${Date.now()}`;
    const r = createPvp(activeProfile(registry).name, deck, opponentName, opponentDeck, seed, mode);
    if (!r.ok) { setMsg(r.error); return; }
    setPvpMode(mode); setPvp(r.state);
    setMsg(mode === 'pass'
      ? `Pass-and-play started on this device; ${r.state.players[0].name} plays first, then hand the device over. This is local PvP, not online; online PvP still arrives with accounts and the backend.`
      : `Snapshot auto-battle started; you play ${r.state.players[0].name}, the saved ${opponentName} deck is piloted deterministically on this device. Not online PvP.`);
  };
  const pvpPlay = (cardId: string) => {
    if (!pvp) return;
    const r = playPvpCard(pvp, cardId);
    if (!r.ok) { setMsg(r.error); return; }
    settlePvp(r.state);
    if (r.state.winner === null) setMsg(r.state.log[r.state.log.length - 1]);
  };
  const pvpEndTurn = () => {
    if (!pvp) return;
    const r = endPvpTurn(pvp);
    if (!r.ok) { setMsg(r.error); return; }
    let next = r.state;
    if (next.mode === 'auto' && next.winner === null && next.active === 1) next = autoPlayPvpTurn(next);
    settlePvp(next);
    if (next.winner === null) setMsg(next.mode === 'pass' ? `${next.players[next.active].name} to play; pass the device.` : 'Snapshot opponent played; your turn.');
  };
  const exportSnapshot = () => {
    const check = validateDeck(deck, owned);
    if (!check.legal) { setMsg(`Deck not legal yet; ${check.notes[0]}`); return; }
    const code = encodeSnapshot(activeProfile(registry).name, deck);
    setSnapshotCode(code);
    setMsg('Opponent snapshot code ready below; share it and another player can paste it in their app to fight your deck locally. It carries your profile name and deck only, no save progress.');
    Share.share({ title: 'E Network opponent snapshot', message: code }).catch(() => setMsg('Share sheet did not open; your snapshot code is shown below to copy manually.'));
  };
  const importSnapshot = () => {
    const r = decodeSnapshot(snapshotImport);
    if (!r.ok) { setOpponentSnapshot(null); setMsg(r.error); return; }
    setOpponentSnapshot(r.snapshot); setSnapshotImport('');
    setMsg(`Opponent snapshot loaded and saved on this device; ${r.snapshot.name} with ${r.snapshot.deck.length} cards, exported ${r.snapshot.exportedAt.slice(0, 10)}. It resumes if you close the app, no code needs pasting again. Start an auto-battle or pass-and-play against it below, or clear it there.`);
  };
  const noteExpedition = (kind: ExpeditionKind): string => {
    const r = advanceExpedition(expedition, kind);
    if (r.state !== expedition) setExpedition(r.state);
    if (r.completedNow) return ` Expedition ${expeditionDef(r.state).name} complete; claim +${expeditionDef(r.state).reward} E Points in the Expedition card (once today).`;
    if (r.advanced) { const d = expeditionDef(r.state); const st = d.steps[r.state.step]; return st ? ` Expedition step ${r.state.step + 1}/${d.steps.length}; ${st.label}, ${r.state.progress}/${st.target}.` : ''; }
    return '';
  };
  const toggleDeck = (id: string) => {
    if (deck.includes(id)) setDeck(deck.filter((d) => d !== id));
    else if (deck.length < DECK_MAX && (owned[id] ?? 0) > 0) setDeck([...deck, id]);
    else setMsg(`Deck holds up to ${DECK_MAX} owned cards; own the card first.`);
  };
  const buyPack = () => {
    if (points < PACK_COST) { setMsg('Not enough E Points for a pack; win battles or quest in ESC.'); return; }
    const pack = openPack();
    let pityNote = '';
    if (pity >= PITY_LIMIT - 1 && !pack.some((c) => isHighRarity(c.rarity))) {
      const high = CARDS.filter((c) => isHighRarity(c.rarity));
      pack[0] = high[Math.floor(Math.random() * high.length)];
      pityNote = ` Pity guarantee fired at ${PITY_LIMIT} packs; first card upgraded to Legendary or better.`;
    }
    const hasHigh = pack.some((c) => isHighRarity(c.rarity));
    setPity(hasHigh ? 0 : pity + 1);
    setPoints(points - PACK_COST); setPacksOpened(packsOpened + 1); setERainbow(awardSpec(erainbow, 'pack', dayKey()).state);
    const next = { ...owned }; pack.forEach((card) => { next[card.id] = (next[card.id] ?? 0) + 1; }); setOwned(next);
    const nextFoils = { ...foils }; const foilNames: string[] = [];
    pack.forEach((card) => { if (Math.random() * 100 < FOIL_CHANCE_PCT) { nextFoils[card.id] = (nextFoils[card.id] ?? 0) + 1; foilNames.push(card.name); } });
    setFoils(nextFoils);
    const best = pack.reduce((a, c) => (['Common','Rare','Epic','Legendary','Celestial','Mythic','Prismatic'].indexOf(c.rarity) > ['Common','Rare','Epic','Legendary','Celestial','Mythic','Prismatic'].indexOf(a.rarity) ? c : a), pack[0]);
    const pityAfter = hasHigh ? 0 : pity + 1;
    setMsg(`Pack opened; ${pack.map((x) => `${x.name} (${x.rarity})`).join(', ')}.${foilNames.length ? ` Foil; ${foilNames.join(', ')} (+1 damage in battle).` : ''}${pityNote}${hasHigh ? '' : ` Best pull ${best.rarity}; no Legendary or better this pack, stated plainly with no near-miss tease. Pity now ${pityAfter} / ${PITY_LIMIT}; Legendary or better guaranteed by pack ${PITY_LIMIT} without one.`} E Points only, no real money, no cash prize.`);
  };
  const startBattle = () => {
    const check = validateDeck(deck, owned);
    if (!check.legal) { setMsg(`Deck not legal yet; ${check.notes[0]}`); return; }
    const draw = shuffle(deck); setBattle({ hp: BATTLE_PLAYER_HP, ai: aiTier.aiHp, tier: aiTier.id, energy: battleStartEnergy(baseUp), hand: draw.slice(0, BATTLE_START_HAND), draw: draw.slice(BATTLE_START_HAND), turn: 1, shield: battleStartShield(deck, baseUp), aiShield: 0, burn: 0, playerBurn: 0, rally: 0, aiRally: 0, deck: [...deck] });
    setMsg(`Battle vs ${aiTier.name} started (${aiTier.aiHp} AI health, +${aiTier.damageBonus} AI damage, +${aiTier.rewardBonus} victory E Points); keywords Draw, Shield, Burn, Heal, Pierce and Rally apply capped for both sides. Local PvP (pass-and-play and snapshot battles) is in the card below; online PvP comes with the backend, no fake online players here.`);
  };
  const playCard = (id: string) => {
    if (!battle) return; const card = cardById(id); const effect = cardEffect(card);
    if (card.cost > battle.energy) { setMsg('Not enough energy this turn.'); return; }
    const hand = battle.hand.filter((h, i) => i !== battle.hand.indexOf(id));
    let { hp: bhp, ai, shield, aiShield, burn, rally } = battle;
    let energy = battle.energy - card.cost;
    const draw = [...battle.draw];
    let gainedKarma = 0;
    const kw = cardKeyword(card);
    const bonusDmg = battleBonusDamage({ synergy: synergyTotals(battle.deck.length ? battle.deck : deck).damage, featured: card.realm === featured.realm ? FEATURED_BONUS.realmDamage : 0, warRoom: baseUp['war-room'] ?? 0, fusion: fusionPower(cardUp, id), awaken: awakenPower(cardAwaken, id), companionAttack: companionBonuses(companions, activeCompanion).attack, foil: (foils[id] ?? 0) > 0 ? 1 : 0, rally });
    // Damage to AI is absorbed by AI shield first, except Pierce keyword damage.
    const hitAi = (dmg: number, pierce = 0) => {
      const pierced = Math.min(pierce, dmg); ai -= pierced;
      const rest = dmg - pierced; const absorbed = Math.min(aiShield, rest);
      aiShield -= absorbed; ai -= rest - absorbed;
    };
    if (effect.kind === 'shield') shield += effect.amount;
    else if (effect.kind === 'heal') { bhp = Math.min(BATTLE_HEALTH_CAP, bhp + effect.amount); energy += 1; }
    else if (effect.kind === 'karma' && isDefense(card)) { bhp = Math.min(BATTLE_HEALTH_CAP, bhp + effect.amount); gainedKarma = BATTLE_DEFENSE_KARMA; }
    else if (effect.kind === 'karma') { hitAi(card.power + bonusDmg); gainedKarma = effect.amount; }
    else if (effect.kind === 'draw') { hitAi(card.power + bonusDmg); for (let n = 0; n < effect.amount && draw.length; n += 1) hand.push(draw.pop() as string); }
    else if (effect.kind === 'rally') { hitAi(effect.amount + bonusDmg); bhp = Math.min(BATTLE_HEALTH_CAP, bhp + BATTLE_RALLY_HEAL); }
    else hitAi(effect.amount + bonusDmg, kw.keyword === 'Pierce' ? kw.amount : 0);
    // Keyword rider, capped; Pierce already applied inside hitAi above for
    // Turrets, and applies here as extra shield bypass for other damage.
    if (kw.keyword === 'Draw') { for (let n = 0; n < kw.amount && draw.length && hand.length < BATTLE_HAND_MAX; n += 1) hand.push(draw.pop() as string); }
    else if (kw.keyword === 'Shield') shield = Math.min(BATTLE_SHIELD_CAP, shield + kw.amount);
    else if (kw.keyword === 'Burn') burn = Math.min(KEYWORD_CAPS.Burn, burn + kw.amount);
    else if (kw.keyword === 'Heal') bhp = Math.min(BATTLE_HEALTH_CAP, bhp + kw.amount);
    else if (kw.keyword === 'Rally') rally = Math.min(KEYWORD_CAPS.Rally, rally + 1);
    if (gainedKarma) setKarma(karma + gainedKarma);
    if (ai <= 0) { const tierBonus = aiTierById(battle.tier).rewardBonus; const gardenKarma = BATTLE_GARDEN_KARMA_PER_LEVEL * (baseUp['karma-garden'] ?? 0); const victoryPoints = battleVictoryPoints(battleStreak, battle.tier); setPoints(points + victoryPoints); setKarma(karma + gainedKarma + BATTLE_VICTORY_KARMA + gardenKarma); setScore(score + BATTLE_VICTORY_SCORE); setWins(wins + 1); setBattleStreak(battleStreak + 1); setBestStreak(Math.max(bestStreak, battleStreak + 1)); if ((battle.deck.length ? battle.deck : deck).length === DECK_MAX) setFullDeckWins(fullDeckWins + 1); setBattle(null); const expNote = noteExpedition('battle'); setMsg(`Victory vs ${aiTierById(battle.tier).name}; +${victoryPoints} E Points (battle streak ${battleStreak + 1}, streak bonus capped at ${BATTLE_STREAK_BONUS_CAP}, tier bonus +${tierBonus}), +${BATTLE_VICTORY_KARMA + gardenKarma} karma, +${BATTLE_VICTORY_SCORE} score. Win paths advance below.${expNote}`); return; }
    setBattle({ ...battle, hp: bhp, ai, energy, hand, draw, shield, aiShield, burn, rally });
    setMsg(`${card.name} played; ${effect.label}; keyword ${kw.label}${bonusDmg ? `; +${bonusDmg} bonus damage from synergy, featured realm, base, fusion, foil or rally` : ''}. AI shield ${aiShield}, burn on AI ${burn}.`);
  };
  const endTurn = () => {
    if (!battle) return;
    let ai = battle.ai; let burn = battle.burn; let playerBurn = battle.playerBurn;
    let burnNote = '';
    if (burn > 0) { ai -= burn; burnNote = ` Burn ticked ${burn} on the AI.`; burn = Math.max(0, burn - 1); }
    if (ai <= 0) { setBattle(null); setWins(wins + 1); setScore(score + BATTLE_VICTORY_SCORE); const victoryPoints = battleVictoryPoints(battleStreak, battle.tier); setPoints(points + victoryPoints); setKarma(karma + BATTLE_VICTORY_KARMA); setBattleStreak(battleStreak + 1); setBestStreak(Math.max(bestStreak, battleStreak + 1)); if ((battle.deck.length ? battle.deck : deck).length === DECK_MAX) setFullDeckWins(fullDeckWins + 1); const expNote = noteExpedition('battle'); setMsg(`Victory by Burn vs ${aiTierById(battle.tier).name}; +${victoryPoints} E Points, +${BATTLE_VICTORY_KARMA} karma, +${BATTLE_VICTORY_SCORE} score.${expNote}`); return; }
    const aiCard = cardById(AI_DECK[Math.floor(Math.random() * AI_DECK.length)]);
    const aiKw = cardKeyword(aiCard);
    let aiShield = battle.aiShield; let aiRally = battle.aiRally;
    if (aiKw.keyword === 'Shield') aiShield = Math.min(BATTLE_SHIELD_CAP, aiShield + aiKw.amount);
    if (aiKw.keyword === 'Heal') ai = Math.min(aiTierById(battle.tier).aiHp, ai + aiKw.amount);
    if (aiKw.keyword === 'Burn') playerBurn = Math.min(KEYWORD_CAPS.Burn, playerBurn + aiKw.amount);
    if (aiKw.keyword === 'Rally') aiRally = Math.min(KEYWORD_CAPS.Rally, aiRally + 1);
    const drawBonus = aiKw.keyword === 'Draw' ? 1 : 0; // AI has no hand; Draw converts to +1 capped damage
    const rawHit = (isDefense(aiCard) ? Math.ceil(aiCard.power / 2) : aiCard.power) + aiTierById(battle.tier).damageBonus + aiRally + drawBonus;
    const pierce = aiKw.keyword === 'Pierce' ? Math.min(aiKw.amount, rawHit) : 0;
    const absorbed = Math.min(battle.shield, rawHit - pierce);
    let bhp = battle.hp - pierce - (rawHit - pierce - absorbed);
    if (playerBurn > 0) { bhp -= playerBurn; burnNote += ` Burn ticked ${playerBurn} on you.`; playerBurn = Math.max(0, playerBurn - 1); }
    if (bhp <= 0) { setBattle(null); setBattleStreak(0); setMsg(`Defeat vs ${aiTierById(battle.tier).name}; AI played ${aiCard.name} (${aiKw.label}) and stood at ${ai} health, stated plainly. Battle streak reset; rebuild and return stronger, or step down a tier.`); return; }
    const draw = [...battle.draw]; const hand = [...battle.hand];
    while (hand.length < BATTLE_START_HAND && draw.length) hand.push(draw.pop() as string);
    if (!hand.length) { setBattle(null); setMsg('Deck exhausted; battle ends in a draw.'); return; }
    setBattle({ hp: bhp, ai, energy: Math.min(BATTLE_ENERGY_CAP, BATTLE_START_ENERGY + battle.turn) + ((baseUp['energy-core'] ?? 0) >= BATTLE_ENERGY_CORE_LEVEL ? BATTLE_ENERGY_CORE_BONUS : 0), hand, draw, turn: battle.turn + 1, shield: battle.shield - absorbed, tier: battle.tier, aiShield, burn, playerBurn, rally: battle.rally, aiRally, deck: battle.deck });
    setMsg(`AI played ${aiCard.name}; keyword ${aiKw.label}; ${pierce ? `pierced ${pierce} past your shield, ` : ''}${absorbed ? `shield absorbed ${absorbed}, ` : ''}your turn ${battle.turn + 1}, energy restored.${burnNote}`);
  };
  const act = (skill: Skill) => {
    if (energy < SKILL_ACTION_ENERGY_COST) { setMsg('Energy spent; rest at home to restore.'); return; }
    const a = ACTIONS[skill]; setEnergy(energy - SKILL_ACTION_ENERGY_COST);
    const streak = combo.skill === skill ? combo.count + 1 : 0;
    setCombo({ skill, count: streak });
    const quizMult = buffActions > 0 ? 1 + QUIZ_BUFF_PCT / 100 : 1;
    if (buffActions > 0) setBuffActions(buffActions - 1);
    const buffMult = 1 + buffBonuses(activeBuff).xpPct / 100;
    const specMult = 1 + specXpPct(specs, skill) / 100;
    if (activeBuff.actionsLeft > 0) setActiveBuff(tickBuff(activeBuff));
    const roomMath = roomBonuses(room, homeUp[room] ?? 0, skill);
    const roomBonus = roomMath.xpBonus;
    const gatherBonus = bonuses.gather + roomMath.gatherBonus;
    let itemGain = 1 + Math.floor(gatherBonus / 3);
    let item = a.item; let xpGain = 0; let note = '';
    let invAfter = inv;
    if (skill === 'Fishing') {
      const spot = spotById(fishingSpot);
      const fishLevel = levelFromXp(xp.Fishing ?? 0);
      const useSpot = fishLevel >= spot.level ? spot.id : 'hearth-pond';
      const bait = baitById(baitChoice);
      const consumed = bait ? consumeBait(inv, bait.name) : { inv, used: false };
      invAfter = consumed.inv;
      const species = rollFish(fishLevel, Math.random(), useSpot, consumed.used && bait ? bait.id : '');
      item = species.name;
      const featuredMult = species.name === featured.fish.name ? 1 + FEATURED_BONUS.fishXpPct / 100 : 1;
      const mastery = speciesMastery(fishLog[species.name] ?? 0);
      xpGain = Math.round(species.xp * comboMultiplier(streak) * quizMult * buffMult * specMult * featuredMult * (1 + mastery.xpPct / 100)) + roomBonus;
      setFishLog({ ...fishLog, [species.name]: (fishLog[species.name] ?? 0) + 1 });
      note = ` Caught ${species.name} (level ${species.level} species, value ${species.value}) at ${spotById(useSpot).name}${consumed.used && bait ? `; ${bait.name} consumed (+${bait.rareBonusPct}% rare weight)` : bait ? `; no ${bait.name} in inventory, cast unbaited` : ''}${fishLevel < spot.level ? `; ${spot.name} needs Fishing ${spot.level}, fished Hearth Pond instead` : ''}${featuredMult > 1 ? '; featured fish, +50% xp' : ''}; species mastery ${speciesMastery((fishLog[species.name] ?? 0) + 1).name}${mastery.xpPct ? `, +${mastery.xpPct}% mastery xp` : ''}; collection log updated.`;
    } else {
      xpGain = Math.round(a.xp * comboMultiplier(streak) * quizMult * buffMult * specMult) + roomBonus;
      if (a.item === featured.resource.name) { itemGain += FEATURED_BONUS.resourceExtra; note = ` Featured resource ${featured.resource.name}; +1 extra.`; }
    }
    setXp({ ...xp, [skill]: (xp[skill] ?? 0) + xpGain });
    setInv({ ...invAfter, [item]: (invAfter[item] ?? 0) + itemGain });
    const key = skill === 'Fishing' ? 'fish' : skill === 'Mining' ? 'mine' : skill.toLowerCase().replace(/\s+/g, '');
    const baitUsedNow = skill === 'Fishing' && invAfter !== inv;
    setCounts({ ...counts, [key]: (counts[key] ?? 0) + 1, ...(baitUsedNow ? { baits: (counts.baits ?? 0) + 1 } : {}) });
    const expNote = noteExpedition(skill === 'Fishing' ? 'fish' : 'gather');
    setMsg(`${a.verb} complete in your ${room}; +${xpGain} ${skill} xp (combo x${comboMultiplier(streak).toFixed(2)}${streak >= COMBO_CAP ? ', capped' : ''}${quizMult > 1 ? `, quiz buff +${QUIZ_BUFF_PCT}%` : ''}${buffMult > 1 ? `, meal/potion buff +${buffBonuses(activeBuff).xpPct}%` : ''}${specMult > 1 ? `, specialization +${specXpPct(specs, skill)}%` : ''}), gained ${itemGain} ${item}.${note}${expNote}`);
  };
  const fight = (m: typeof MONSTERS[number], idx = 0) => {
    if (energy < 4) { setMsg('Fighting costs 4 energy; rest at home to restore, then return.'); return; }
    setEnergy(energy - 4);
    const bonus = bonuses;
    const atk = 6 + levelFromXp(xp.Attack ?? 0) * 2 + bonus.attack + Math.floor(Math.random() * 6);
    const sim = simulateFight(idx, m.hp, m.power, atk, bonus.defense);
    const rounds = sim.rounds;
    const taken = sim.taken;
    if (activeBuff.actionsLeft > 0) setActiveBuff(tickBuff(activeBuff));
    if (hp <= taken) {
      const lost = Math.floor((points * RESPAWN.pointsLossPercent) / 100);
      setPoints(points - lost); setHp(RESPAWN.health); setEnergy(RESPAWN.energy); setDeaths(deaths + 1); setRoom(HOME_ROOMS[0]); setEscStreak(0); setCombo({ skill: '', count: 0 });
      setMsg(`${m.name} bested you; you wake in your Parlour with ${RESPAWN.health} health, ${lost} carried E Points lost, banked goods and equipment safe. Deaths; ${deaths + 1}. Train, equip, and return.`);
      return;
    }
    const isFeatured = m.name === featured.monster.name;
    const firstClear = !claimedBoss.includes(m.name);
    const firstClearBonus = firstClear ? bossFirstClearReward(idx) : 0;
    const killKey = `killDay:${m.name}:${dayKey()}`; const repeatsToday = counts[killKey] ?? 0; const repeatScale = repeatsToday === 0 ? 1 : repeatsToday === 1 ? 0.5 : repeatsToday === 2 ? 0.25 : 0.1; const reward = Math.max(1, Math.round(m.reward * repeatScale * (isFeatured ? 1 + FEATURED_BONUS.monsterRewardPct / 100 : 1))) + Math.min(escStreak * 10, MONSTER_STREAK_BONUS_CAP) + firstClearBonus;
    if (firstClear) setClaimedBoss([...claimedBoss, m.name]);
    setMonsterKills({ ...monsterKills, [m.name]: (monsterKills[m.name] ?? 0) + 1 });
    const drops = rollDrops(idx);
    const nextInv = { ...inv, [m.loot]: (inv[m.loot] ?? 0) + 1 };
    drops.forEach((d) => { nextInv[d] = (nextInv[d] ?? 0) + 1; });
    setHp(hp - taken); setPoints(points + reward); setInv(nextInv); setEscStreak(escStreak + 1);
    setCounts({ ...counts, kills: (counts.kills ?? 0) + 1, [killKey]: repeatsToday + 1 });
    setXp({ ...xp, Attack: (xp.Attack ?? 0) + MONSTER_KILL_ATTACK_XP });
    const expNote = noteExpedition('hunt');
    setMsg(`Defeated ${m.name} (${monsterElement(m)}) in ${rounds} rounds${sim.phases.length ? `; phases fired; ${sim.phases.join(', ')}` : ''}; took ${taken} damage after defense, +${reward} E Points${isFeatured ? ' (featured monster +50%)' : ''} (win streak ${escStreak + 1}, streak bonus capped at ${MONSTER_STREAK_BONUS_CAP}; repeat kills of the same monster today pay ${Math.round(repeatScale * 100)}%), ${firstClear ? `boss ladder first clear of ${BOSS_TIERS[bossTierOf(idx)]} boss, once-only bonus +${firstClearBonus} included; ` : ''}loot ${m.loot}${drops.length ? `, drops ${drops.join(', ')}` : ', no extra drops this time'}${equipmentByItem(m.loot) ? ', equippable below' : ''}.${expNote}`);
  };
  const enterDungeon = (id: string) => {
    const r = startDungeon(dungeon, id, inv, levelFromXp(xp.Attack ?? 0));
    setDungeon(r.state);
    if (!r.ok) { setMsg(r.reason); return; }
    setInv(r.inv);
    const def = dungeonById(id)!; const fl = dungeonFloor(def, 0);
    setMsg(`Entered ${def.name}; 1 ${def.keyItem} consumed as the entry sink. Floor 1/${def.floors.length}; ${fl.monster.name} (hp ${fl.hp}, power ${fl.power}). Health carries between floors; no rest inside, retreat ends the run and the key is spent.`);
  };
  const delveFloor = () => {
    const cur = normalizeDungeon(dungeon);
    const def = dungeonById(cur.activeId);
    if (!def) { setDungeon(cur); setMsg('No active delve; enter a dungeon first. Health carries between floors, so rest at home before you descend.'); return; }
    const fl = dungeonFloor(def, cur.floor);
    const bonus = bonuses;
    const atk = 6 + levelFromXp(xp.Attack ?? 0) * 2 + bonus.attack + Math.floor(Math.random() * 6);
    const sim = simulateFight(fl.monsterIndex, fl.hp, fl.power, atk, bonus.defense);
    if (activeBuff.actionsLeft > 0) setActiveBuff(tickBuff(activeBuff));
    if (hp <= sim.taken) {
      const lost = Math.floor((points * RESPAWN.pointsLossPercent) / 100);
      setDungeon(retreatDungeon(cur)); setPoints(points - lost); setHp(RESPAWN.health); setEnergy(RESPAWN.energy); setDeaths(deaths + 1); setRoom(HOME_ROOMS[0]); setEscStreak(0); setCombo({ skill: '', count: 0 });
      setMsg(`${fl.monster.name} bested you on floor ${cur.floor + 1} of ${def.name}; the delve ends and you wake in your Parlour with ${RESPAWN.health} health, ${lost} carried E Points lost, banked goods safe. Paid floors stay paid today; re-entry needs a new ${def.keyItem}.`);
      return;
    }
    const adv = advanceDungeon(cur);
    const drops = rollDrops(fl.monsterIndex);
    const nextInv = { ...inv, [fl.monster.loot]: (inv[fl.monster.loot] ?? 0) + 1 };
    drops.forEach((d) => { nextInv[d] = (nextInv[d] ?? 0) + 1; });
    const totalReward = adv.floorReward + adv.chainReward + adv.firstClearReward;
    setDungeon(adv.state); setHp(hp - sim.taken); setPoints(points + totalReward); setInv(nextInv);
    setEscStreak(escStreak + 1);
    setMonsterKills({ ...monsterKills, [fl.monster.name]: (monsterKills[fl.monster.name] ?? 0) + 1 });
    setCounts({ ...counts, kills: (counts.kills ?? 0) + 1, dungeonFloors: (counts.dungeonFloors ?? 0) + 1, ...(adv.completed ? { dungeons: (counts.dungeons ?? 0) + 1 } : {}) });
    setXp({ ...xp, Attack: (xp.Attack ?? 0) + MONSTER_KILL_ATTACK_XP });
    const expNote = noteExpedition('hunt');
    setMsg(adv.completed
      ? `Chain complete; ${def.name} cleared, final floor ${fl.monster.name} defeated in ${sim.rounds} rounds${sim.phases.length ? `; phases fired; ${sim.phases.join(', ')}` : ''}, took ${sim.taken} damage, health now ${hp - sim.taken}. +${totalReward} E Points (floor ${adv.floorReward}, chain ${adv.chainReward} once today${adv.firstClearReward ? `, first clear ${adv.firstClearReward} once ever; next dungeon in the chain is open` : ''}); loot ${fl.monster.loot}${drops.length ? `, drops ${drops.join(', ')}` : ''}. ${def.name} is sealed until tomorrow.${expNote}`
      : `Floor ${cur.floor + 1}/${def.floors.length} cleared in ${def.name}; ${fl.monster.name} defeated in ${sim.rounds} rounds${sim.phases.length ? `; phases fired; ${sim.phases.join(', ')}` : ''}, took ${sim.taken} damage, health now ${hp - sim.taken} and carries to floor ${cur.floor + 2}. +${adv.floorReward} E Points${adv.floorReward ? '' : ' (floor already paid today; retreat cannot refarm it)'}; loot ${fl.monster.loot}${drops.length ? `, drops ${drops.join(', ')}` : ', no extra drops'}.${expNote}`);
  };
  const retreatDelve = () => {
    const cur = normalizeDungeon(dungeon); const def = dungeonById(cur.activeId);
    setDungeon(retreatDungeon(cur));
    setMsg(def ? `Retreated from ${def.name} at floor ${cur.floor + 1}; the entry key is spent, paid floors stay paid today, and your home health is unchanged at ${hp}. Rest in your ${room}, then re-enter with a new ${def.keyItem} if you choose.` : 'No active delve to retreat from.');
  };
  const claimQuest = (q: typeof QUEST_CHAIN[number]) => {
    const status = questChainStatus(counts, claimed).find((x) => x.name === q.name);
    if (!status || status.state === 'done') { setMsg(`Quest already claimed; ${q.name}.`); return; }
    if (status.state === 'locked') { setMsg(`Quest locked; ${q.name} opens after ${status.lockedBy}. Chain claims in order, step ${status.step} of ${status.total}.`); return; }
    if (!status.canClaim) { setMsg(`Quest in progress; ${q.name}, ${status.progress} / ${q.target}. ${q.goal}.`); return; }
    setClaimed([...claimed, q.name]); setPoints(points + q.reward); setMsg(`Quest complete; step ${status.step} of ${status.total}, ${q.name}, +${q.reward} E Points.`);
  };
  const metrics = useMemo(() => ({
    fish: counts.fish ?? 0, mine: counts.mine ?? 0, kills: counts.kills ?? 0,
    packs: packsOpened, wins, collection: collection.percent,
    karma, quests: claimed.length, crafts: counts.crafts ?? 0,
    totalLevel: SKILLS.reduce((sum, skill) => sum + levelFromXp(xp[skill] ?? 0), 0),
    expeditions: counts.expeditions ?? 0, events: counts.events ?? 0, baits: counts.baits ?? 0, meals: counts.meals ?? 0,
  }), [counts, packsOpened, wins, collection, karma, claimed.length, xp]);
  const claimAchievement = (id: string) => {
    const a = achievementStatus(metrics).find((x) => x.id === id);
    if (!a) return;
    if (claimedAchievements.includes(id)) { setMsg(`Achievement already claimed; ${a.name}, title ${a.title}.`); return; }
    if (!a.complete) { setMsg(`Achievement not complete yet; ${a.name}, ${a.current} / ${a.target}.`); return; }
    setClaimedAchievements([...claimedAchievements, id]); setPoints(points + a.reward);
    setMsg(`Achievement claimed; ${a.name}, title ${a.title}, +${a.reward} E Points.`);
  };
  const goalsDisplay = useMemo(() => goalStatus(metrics).map((g) => {
    const current = Math.min(periodProgress(g.metric, g.period, metrics, goalSnap), g.target);
    return { ...g, current, complete: current >= g.target, percent: Math.round((current / g.target) * 100), claimKey: goalClaimKey(g.id, g.period) };
  }), [metrics, goalSnap, today]);
  const weeklyBoard = useMemo(() => weeklyQuestBoard(metrics, goalSnap, claimedGoals), [metrics, goalSnap, claimedGoals, today]);
  const streakCal = useMemo(() => streakCalendar(claimedGoals, boardClears), [claimedGoals, boardClears, today]); // Lane 3i
  // Lane 3e: a clear board records its week once, however it got clear
  // (sweep, one by one, or an old save already clear on load).
  useEffect(() => {
    if (!loaded.current || !weeklyBoard.boardClear) return;
    const r = recordBoardClear(boardClears, weeklyBoard.week);
    if (r.recorded) setBoardClears(r.history);
  }, [weeklyBoard.boardClear, weeklyBoard.week, boardClears]);
  const weeklyConfirmKey = `${weeklyBoard.week}:${weeklyBoard.rows.filter((r) => r.claimable).map((r) => r.claimKey).join(',')}`;
  // Snapshot period baselines once when a new day/week begins (or first run,
  // so old lifetime progress never instantly completes a fresh period).
  useEffect(() => {
    if (!loaded.current) return;
    const needDaily = goalSnap.daily?.key !== periodKey('daily');
    const needWeekly = goalSnap.weekly?.key !== periodKey('weekly');
    if (needDaily || needWeekly) {
      setGoalSnap({
        daily: needDaily ? { key: periodKey('daily'), metrics } : goalSnap.daily,
        weekly: needWeekly ? { key: periodKey('weekly'), metrics } : goalSnap.weekly,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goalSnap, metrics.fish, metrics.mine, metrics.kills, metrics.packs, metrics.wins, metrics.karma, metrics.quests, metrics.crafts]);
  useEffect(() => {
    if (!loaded.current || saveNote.startsWith('Save route; checking')) return;
    if (eventSnap.key !== periodKey('weekly')) setEventSnap({ key: periodKey('weekly'), metrics });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [saveNote, eventSnap.key, metrics.fish, metrics.crafts, metrics.kills, metrics.wins, metrics.packs, metrics.karma, metrics.expeditions, metrics.quests]);
  useEffect(() => {
    if (!loaded.current || saveNote.startsWith('Save route; checking')) return;
    if (bountySnap.day !== dayKey()) setBountySnap({ day: dayKey(), metrics });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [saveNote, bountySnap.day, metrics.fish, metrics.mine, metrics.kills, metrics.wins, metrics.packs, metrics.crafts]);
  const claimBounty = () => {
    const b = bountyForDay(); const key = bountyClaimKey();
    const prog = bountyProgress(metrics, bountySnap);
    if (claimedBounties.includes(key)) { setMsg(`Bounty already claimed today; ${b.name}. A new bounty arrives tomorrow.`); return; }
    if (prog < b.target) { setMsg(`Bounty not complete yet; ${b.name}, ${prog} / ${b.target} today. ${b.hint}`); return; }
    setClaimedBounties([...claimedBounties, key]); setPoints(points + b.reward);
    setCounts({ ...counts, bounties: (counts.bounties ?? 0) + 1 });
    setMsg(`Bounty claimed; ${b.name}, +${b.reward} E Points, once today.`);
  };
  const contributeToProject = () => {
    const top = Object.entries(inv).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1])[0];
    if (!top) { setMsg('Project hall needs resources; gather, fish, mine or hunt in ESC first, then contribute from inventory (sink).'); return; }
    const r = contributeProject(inv, project, top[0], PROJECT_CONTRIBUTION_STEP);
    if (!r.used) { setMsg(`Nothing contributed; ${top[0]} unavailable.`); return; }
    setInv(r.inv); setProject(r.state);
    setMsg(`Contributed ${r.used}x ${top[0]} to the shared project hall (consumed, sink, cap ${PROJECT_CONTRIBUTION_CAP} per action); hall ${r.state.points} points.`);
  };
  const claimProject = () => {
    const r = claimProjectTier(project);
    if (!r.reward) { const nt = nextProjectTier(project); setMsg(nt ? `Project hall tier not reached yet; ${project.points} / ${nt.points} points for ${nt.title}, +${nt.reward} E Points once.` : 'All project hall tiers claimed; Sovereign Patron stands complete.'); return; }
    setProject(r.state); setPoints(points + r.reward);
    setMsg(`Project hall tier claimed; ${PROJECT_TIERS[r.tier].title}, +${r.reward} E Points, claimed once.`);
  };
  const claimExpeditionReward = () => {
    const cur = expeditionStateFor(expedition);
    const r = claimExpedition(cur);
    setExpedition(r.state);
    if (!r.reward) { setMsg(expeditionComplete(cur) ? 'Expedition reward already claimed today; a new featured expedition arrives tomorrow.' : `Expedition not complete yet; ${expeditionDef(cur).name}, step ${Math.min(cur.step + 1, expeditionDef(cur).steps.length)}/${expeditionDef(cur).steps.length}.`); return; }
    setPoints(points + r.reward);
    setCounts({ ...counts, expeditions: (counts.expeditions ?? 0) + 1 });
    setMsg(`Expedition complete and claimed; ${expeditionDef(cur).name}, +${r.reward} E Points, once today.`);
  };
  const claimEvent = () => {
    const ev = eventForDate(); const key = eventClaimKey();
    const prog = eventProgress(metrics, eventSnap);
    if (claimedEvents.includes(key)) { setMsg(`Event already claimed this week; ${ev.name}. Next event ${nextEvent().name}.`); return; }
    if (prog < ev.target) { setMsg(`Event not complete yet; ${ev.name}, ${prog} / ${ev.target} this week.`); return; }
    setClaimedEvents([...claimedEvents, key]);
    setPoints(points + ev.reward);
    setCounts({ ...counts, events: (counts.events ?? 0) + 1 });
    setMsg(`Event claimed; ${ev.name}, +${ev.reward} E Points, once this week. Next event ${nextEvent().name}.`);
  };
  const claimGoal = (id: string) => {
    const g = goalsDisplay.find((x) => x.id === id);
    if (!g) return;
    if (claimedGoals.includes(g.claimKey)) { setMsg(`Goal already claimed this ${g.period === 'daily' ? 'day' : 'week'}; ${g.name} resets next period.`); return; }
    if (!g.complete) { setMsg(`Goal not complete yet this period; ${g.name}, ${g.current} / ${g.target}.`); return; }
    setClaimedGoals([...claimedGoals, g.claimKey]); setPoints(points + g.reward);
    if (g.period === 'daily' && goalStreak.lastDay !== dayKey()) {
      setGoalStreak({ lastDay: dayKey(), count: nextStreakCount(goalStreak.lastDay, goalStreak.count) });
    }
    setMsg(`Goal claimed; ${g.name} (${g.period} ${periodKey(g.period)}), +${g.reward} E Points. It resets next ${g.period === 'daily' ? 'day' : 'week'}.`);
  };
  const claimAllDaily = () => {
    const board = dailyQuestBoard(metrics, goalSnap, claimedGoals, goalStreak);
    const r = claimAllDailyQuests(board, claimedGoals, goalStreak);
    if (r.count) { setClaimedGoals(r.claimedGoals); setPoints(points + r.reward); setGoalStreak(r.goalStreak); }
    setMsg(r.line);
  };
  const claimAllWeekly = () => {
    // Lane 3d: first tap arms the confirm for this exact board, second
    // tap on the same board banks it; a changed board re-arms, never pays stale.
    if (weeklyClaimConfirm !== weeklyConfirmKey) {
      const r = claimAllWeeklyQuests(weeklyBoard, claimedGoals, false);
      setWeeklyClaimConfirm(r.needsConfirm ? weeklyConfirmKey : '');
      setMsg(r.line);
      return;
    }
    const r = claimAllWeeklyQuests(weeklyBoard, claimedGoals, true);
    setWeeklyClaimConfirm('');
    if (r.count) { setClaimedGoals(r.claimedGoals); setPoints(points + r.reward); }
    setMsg(r.line);
  };
  const claimLogin = () => {
    const offer = loginOffer(login);
    if (!offer.claimable) { setMsg(`Daily login already claimed today; streak ${login.streak} day${login.streak === 1 ? '' : 's'}. Come back tomorrow.`); return; }
    setLogin({ lastDay: dayKey(), streak: offer.streak });
    setStreakLedger(cleanStreakLedger([...streakLedger, { d: dayKey(), s: 'hub' as const }]).entries);
    setPoints(points + offer.reward + offer.comeback);
    setMsg(`Daily login claimed; day ${offer.streak} streak, +${offer.reward} E Points${offer.comeback ? `, plus capped comeback bonus +${offer.comeback} after ${offer.gap} days away` : ''}. Bounded 7-day cycle, no purchase needed.`);
  };
  const fuseCard = (id: string) => {
    const card = cardById(id); const level = cardUp[id] ?? 0;
    if (level >= FUSION_MAX) { setMsg(`${card.name} is already fusion +${FUSION_MAX}, the cap.`); return; }
    if ((owned[id] ?? 0) < FUSION_COST + 1) { setMsg(`Fusion needs ${FUSION_COST} spare copies of ${card.name} beyond the one you keep; you own ${owned[id] ?? 0}.`); return; }
    setOwned({ ...owned, [id]: owned[id] - FUSION_COST });
    setCardUp({ ...cardUp, [id]: level + 1 });
    setMsg(`Fused ${card.name} to +${level + 1}; consumed ${FUSION_COST} duplicates, +1 battle damage per fusion level, cap +${FUSION_MAX}.`);
  };
  const claimSet = (setId: string) => {
    const set = CARD_SETS.find((x) => x.id === setId); if (!set) return;
    const prog = setProgress(set, owned);
    if (claimedSets.includes(setId)) { setMsg(`Set bonus already claimed; ${set.name}.`); return; }
    if (prog.have < prog.total) { setMsg(`Set incomplete; ${set.name}, ${prog.have} / ${prog.total} owned.`); return; }
    setClaimedSets([...claimedSets, setId]); setPoints(points + set.reward);
    setMsg(`Set complete; ${set.name}, +${set.reward} E Points, claimed once.`);
  };
  const socketGem = (slot: string, gem: string) => {
    if (!equipped[slot]) { setMsg(`Equip gear in the ${slot} slot before socketing.`); return; }
    if ((inv[gem] ?? 0) < 1) { setMsg(`No ${gem} in inventory; monster drops and Jewelcrafting supply gems.`); return; }
    setInv({ ...inv, [gem]: inv[gem] - 1 });
    setSockets({ ...sockets, [slot]: gem });
    setMsg(`Socketed ${gem} into your ${slot} (${equipped[slot]}); gem consumed, bonus applies while socketed. Replacing a socket consumes the new gem; the old gem is spent.`);
  };
  const buyUpgrade = (def: UpgradeDef, kind: 'home' | 'base') => {
    const levels = kind === 'home' ? homeUp : baseUp;
    const quote = upgradeQuote(def, levels[def.id] ?? 0, points, inv, bank);
    if (quote.maxed || !quote.cost) { setMsg(quote.line); return; }
    if (!quote.affordable) { setMsg(quote.line); return; }
    const paid = payUpgradeItem(inv, bank, quote.cost.item, quote.cost.n);
    if (!paid) { setMsg(quote.line); return; }
    setPoints(points - quote.cost.points);
    setInv(paid.inv); setBank(paid.bank);
    if (kind === 'home') setHomeUp({ ...homeUp, [def.id]: quote.level + 1 }); else setBaseUp({ ...baseUp, [def.id]: quote.level + 1 });
    setMsg(`${def.name} upgraded to level ${quote.level + 1}; ${def.buff}. Paid ${quote.cost.points} E Points + ${quote.cost.n} ${quote.cost.item} from inventory and bank as a sink; home stays home, steady climb.`);
  };
  const craft = (recipe: typeof RECIPES[number]) => {
    const needLevel = recipeLevel(recipe.id);
    if (levelFromXp(xp[recipe.skill] ?? 0) < needLevel) { setMsg(`${recipe.name} unlocks at ${recipe.skill} level ${needLevel}; you are level ${levelFromXp(xp[recipe.skill] ?? 0)}.`); return; }
    const missing = Object.entries(recipe.inputs).filter(([item, n]) => (inv[item] ?? 0) < n)
      .map(([item, n]) => `${item} ${inv[item] ?? 0}/${n}`);
    if (missing.length) { setMsg(`Cannot craft ${recipe.name} yet; missing ${missing.join(', ')} in inventory. Gather via skill actions first.`); return; }
    const nextInv = { ...inv };
    Object.entries(recipe.inputs).forEach(([item, n]) => { nextInv[item] = (nextInv[item] ?? 0) - n; });
    const outcome = craftOutcome();
    nextInv[recipe.output] = (nextInv[recipe.output] ?? 0) + 1 + outcome.outputBonus;
    setInv(nextInv);
    setXp({ ...xp, [recipe.skill]: (xp[recipe.skill] ?? 0) + Math.round(recipe.xp * outcome.xpMult) });
    const skillKey = recipe.skill.toLowerCase().replace(/\s+/g, '');
    setCounts({ ...counts, crafts: (counts.crafts ?? 0) + 1, [skillKey]: (counts[skillKey] ?? 0) + 1 });
    const expNote = noteExpedition('craft');
    setMsg(`Crafted ${recipe.output}${outcome.crit ? `; MASTERWORK crit (${CRAFT_CRIT_PCT}% chance), +1 extra output` : ''}; +${Math.round(recipe.xp * outcome.xpMult)} ${recipe.skill} xp. Inputs consumed from inventory.${expNote}`);
  };
  const refine = (step: typeof REFINING[number]) => {
    if (levelFromXp(xp[step.skill] ?? 0) < step.level) { setMsg(`${step.name} unlocks at ${step.skill} level ${step.level}.`); return; }
    const missing = Object.entries(step.inputs).filter(([item, n]) => (inv[item] ?? 0) < n).map(([item, n]) => `${item} ${inv[item] ?? 0}/${n}`);
    if (missing.length) { setMsg(`Cannot refine yet; missing ${missing.join(', ')}.`); return; }
    const nextInv = { ...inv };
    Object.entries(step.inputs).forEach(([item, n]) => { nextInv[item] = (nextInv[item] ?? 0) - n; });
    const outcome = craftOutcome();
    nextInv[step.output] = (nextInv[step.output] ?? 0) + 1 + outcome.outputBonus;
    setInv(nextInv);
    setXp({ ...xp, [step.skill]: (xp[step.skill] ?? 0) + Math.round(step.xp * outcome.xpMult) });
    setCounts({ ...counts, crafts: (counts.crafts ?? 0) + 1, refines: (counts.refines ?? 0) + 1 });
    const expNote = noteExpedition('craft');
    setMsg(`Refined ${step.output}${outcome.crit ? `; MASTERWORK crit (${CRAFT_CRIT_PCT}% chance), +1 extra output` : ''}; +${Math.round(step.xp * outcome.xpMult)} ${step.skill} xp. Chain continues in the refining card.${expNote}`);
  };

  const craftSink = (name: string, inputs: Record<string, number>, xpSkill: string, xpGain: number, label: string) => {
    const missing = Object.entries(inputs).filter(([item, n]) => (inv[item] ?? 0) < n).map(([item, n]) => `${item} ${inv[item] ?? 0}/${n}`);
    if (missing.length) { setMsg(`Cannot craft ${name} yet; missing ${missing.join(', ')}.`); return; }
    const nextInv = { ...inv };
    Object.entries(inputs).forEach(([item, n]) => { nextInv[item] = (nextInv[item] ?? 0) - n; });
    nextInv[name] = (nextInv[name] ?? 0) + 1;
    setInv(nextInv);
    if (xpGain > 0) setXp({ ...xp, [xpSkill]: (xp[xpSkill] ?? 0) + xpGain });
    setCounts({ ...counts, crafts: (counts.crafts ?? 0) + 1 });
    const expNote = noteExpedition('craft');
    setMsg(`Crafted ${name}; ${label} Inputs consumed as a sink.${expNote}`);
  };
  const consumeConsumable = (id: string) => {
    const c = consumableById(id); if (!c) return;
    if ((inv[c.name] ?? 0) < 1) { setMsg(`No ${c.name} in inventory; craft it first, inputs are consumed.`); return; }
    setInv({ ...inv, [c.name]: inv[c.name] - 1 });
    setActiveBuff({ id: c.id, actionsLeft: Math.min(10, c.buff.actions) });
    setCounts({ ...counts, meals: (counts.meals ?? 0) + 1 });
    setMsg(`Consumed ${c.name}; ${c.note} One active buff at a time, capped, counts down per skill action or fight.`);
  };
  const chooseSpec = (groupId: string, optionId: string) => {
    const group = SPEC_GROUPS.find((g) => g.id === groupId); if (!group) return;
    const opt = group.options.find((o) => o.id === optionId); if (!opt) return;
    if (!specUnlocked(group, xp)) { setMsg(`${group.name} specialization unlocks at level ${SPEC_LEVEL} in any of ${group.skills.join(', ')}.`); return; }
    if (specs[groupId] === optionId) { setMsg(`${opt.name} is already your ${group.name} specialization.`); return; }
    if (specs[groupId]) {
      if (points < SPEC_RESPEC.points || (inv[SPEC_RESPEC.item] ?? 0) < SPEC_RESPEC.n) { setMsg(`Respec needs ${SPEC_RESPEC.points} E Points and ${SPEC_RESPEC.n} ${SPEC_RESPEC.item} (have ${points} points, ${inv[SPEC_RESPEC.item] ?? 0} item).`); return; }
      setPoints(points - SPEC_RESPEC.points);
      setInv({ ...inv, [SPEC_RESPEC.item]: inv[SPEC_RESPEC.item] - SPEC_RESPEC.n });
      setSpecs({ ...specs, [groupId]: optionId });
      setMsg(`Respecialized ${group.name} to ${opt.name}; ${opt.note} Respec sink paid.`);
      return;
    }
    setSpecs({ ...specs, [groupId]: optionId });
    setMsg(`Specialization chosen; ${group.name} path ${opt.name}. ${opt.note} Respec later costs ${SPEC_RESPEC.points} E Points + ${SPEC_RESPEC.n} ${SPEC_RESPEC.item}.`);
  };
  const enchantSlot = (slot: string) => {
    const level = enchants[slot] ?? 0;
    if (level >= ENCHANT_MAX) { setMsg(`${slot} enchantment is +${ENCHANT_MAX}, the cap.`); return; }
    const cost = enchantCost(level);
    if (points < cost.points || (inv[cost.item] ?? 0) < cost.n) { setMsg(`Enchanting ${slot} to +${level + 1} needs ${cost.points} E Points and ${cost.n} ${cost.item} (have ${points} points, ${inv[cost.item] ?? 0} item).`); return; }
    setPoints(points - cost.points);
    setInv({ ...inv, [cost.item]: inv[cost.item] - cost.n });
    setEnchants({ ...enchants, [slot]: level + 1 });
    setMsg(`Enchanted ${slot} to +${level + 1}; scroll sink consumed. Total enchant bonuses atk +${enchantBonuses({ ...enchants, [slot]: level + 1 }).attack}, def +${enchantBonuses({ ...enchants, [slot]: level + 1 }).defense}, gather +${enchantBonuses({ ...enchants, [slot]: level + 1 }).gather}, all capped.`);
  };
  const companionAction = (id: string) => {
    const c = COMPANIONS.find((x) => x.id === id); if (!c) return;
    const level = companions[id] ?? 0;
    if (level <= 0) {
      if (points < c.unlockPoints || (inv[c.unlockItem] ?? 0) < 1) { setMsg(`${c.name} unlock needs ${c.unlockPoints} E Points and 1 ${c.unlockItem} (have ${points} points, ${inv[c.unlockItem] ?? 0} item).`); return; }
      setPoints(points - c.unlockPoints); setInv({ ...inv, [c.unlockItem]: inv[c.unlockItem] - 1 });
      setCompanions({ ...companions, [id]: 1 }); setActiveCompanion(id);
      setMsg(`${c.name} joined your home at level 1 and is now active; +${c.perLevel.attack} attack, +${c.perLevel.defense} defense, +${c.perLevel.gather} gather per level, cap level ${COMPANION_MAX}.`);
      return;
    }
    if (activeCompanion !== id) { setActiveCompanion(id); setMsg(`${c.name} is now your active companion (level ${level}). One active at a time.`); return; }
    if (level >= COMPANION_MAX) { setMsg(`${c.name} is level ${COMPANION_MAX}, the cap.`); return; }
    const cost = companionLevelCost(level);
    if (points < cost.points || (inv[c.unlockItem] ?? 0) < cost.n) { setMsg(`Leveling ${c.name} to ${level + 1} needs ${cost.points} E Points and ${cost.n} ${c.unlockItem} (have ${points} points, ${inv[c.unlockItem] ?? 0} item).`); return; }
    setPoints(points - cost.points); setInv({ ...inv, [c.unlockItem]: inv[c.unlockItem] - cost.n });
    setCompanions({ ...companions, [id]: level + 1 });
    setMsg(`${c.name} reached level ${level + 1}; bounded buffs now +${c.perLevel.attack * (level + 1)} attack, +${c.perLevel.defense * (level + 1)} defense, +${c.perLevel.gather * (level + 1)} gather.`);
  };
  const awakenCard = (id: string) => {
    const card = cardById(id); const level = cardAwaken[id] ?? 0;
    if ((owned[id] ?? 0) < 1) { setMsg(`Own ${card.name} before awakening it.`); return; }
    if (level >= AWAKEN_MAX) { setMsg(`${card.name} is awakened +${AWAKEN_MAX}, the cap.`); return; }
    const cost = awakenCost(card, level);
    if (points < cost.points || (inv[cost.item] ?? 0) < cost.n) { setMsg(`Awakening ${card.name} to +${level + 1} needs ${cost.points} E Points and ${cost.n} ${cost.item} from ESC (have ${points} points, ${inv[cost.item] ?? 0} item).`); return; }
    setPoints(points - cost.points); setInv({ ...inv, [cost.item]: inv[cost.item] - cost.n });
    setCardAwaken({ ...cardAwaken, [id]: level + 1 });
    setMsg(`Awakened ${card.name} to +${level + 1}; +1 battle damage per awakening, cap +${AWAKEN_MAX}, resources consumed.`);
  };
  const fishPct = useMemo(() => progressPct(FISH_SPECIES.filter((f) => (fishLog[f.name] ?? 0) > 0).length, FISH_SPECIES.length), [fishLog]);
  const claimCollection = (id: string) => {
    const r = COLLECTION_REWARDS.find((x) => x.id === id); if (!r) return;
    const pct = r.kind === 'fish' ? fishPct : collection.percent;
    if (claimedCollection.includes(id)) { setMsg(`Collection reward already claimed; ${r.name}.`); return; }
    if (pct < r.pct) { setMsg(`Collection reward not reached; ${r.name} needs ${r.pct}%, you are at ${pct}%.`); return; }
    setClaimedCollection([...claimedCollection, id]); setPoints(points + r.reward);
    setMsg(`Collection milestone claimed; ${r.name}, +${r.reward} E Points, claimed once.`);
  };
  const nextRecipe = RECIPES.map((r) => ({ r, lvl: recipeLevel(r.id), have: levelFromXp(xp[r.skill] ?? 0) })).filter((x) => x.have < x.lvl).sort((a, b) => (a.lvl - a.have) - (b.lvl - b.have))[0];
  const nextBoss = MONSTERS.find((m) => !claimedBoss.includes(m.name));
  const nextCompanion = COMPANIONS.find((c) => (companions[c.id] ?? 0) === 0);
  const nextCollection = COLLECTION_REWARDS.find((r) => !claimedCollection.includes(r.id) && (r.kind === 'fish' ? fishPct : collection.percent) < r.pct);
  const dailyGoals = goalsDisplay.filter((g) => g.period === 'daily');
  const scoredRunActive = battle !== null || pvp !== null || Boolean(dungeonNow.activeId);
  const coachLocked = coachLockedDuringScoredPlay(scoredRunActive);
  // Multiverse handler: pure module transitions; deltas applied only on ok,
  // never letting points, inventory, or collection go negative.
  const mvCtx = (): Ctx => ({ points, inv, owned, wins, awaken: cardAwaken, counts, now: Date.now(), day: dayKey() });
  const mv = (r: MResult) => {
    if (!r.ok) { setMsg(r.note); return; }
    if (points + r.pointsDelta < 0) { setMsg('That would take E Points negative; refused.'); return; }
    const nextInv = { ...inv }; const nextOwned = { ...owned };
    for (const [k, d] of Object.entries(r.itemsDelta)) {
      if (k.startsWith('card:')) { const id = k.slice(5); nextOwned[id] = (nextOwned[id] ?? 0) + d; if (nextOwned[id] < 0) { setMsg('That would take a card negative; refused.'); return; } }
      else { nextInv[k] = (nextInv[k] ?? 0) + d; if (nextInv[k] < 0) { setMsg(`That would take ${k} negative; refused.`); return; } }
    }
    setMultiverse(r.state); setPoints(points + r.pointsDelta); setInv(nextInv); setOwned(nextOwned); setMsg(r.note);
  };
  const mvFirstCard = Object.keys(owned).find((id) => (owned[id] ?? 0) > 0) ?? CARDS[0].id;
  const coachSnapshot: CoachSnapshot = useMemo(() => ({
    points, packCost: PACK_COST,
    loginClaimable: loginOfferNow.claimable, loginReward: loginOfferNow.reward + loginOfferNow.comeback,
    quizDoneToday: quizDay === today,
    expeditionReady: expeditionComplete(expeditionNow) && expeditionNow.claimedDay !== expeditionNow.day,
    expeditionName: expeditionDef(expeditionNow).name,
    expeditionStep: expeditionNow.step + 1,
    expeditionSteps: expeditionDef(expeditionNow).steps.length,
    dungeonActiveName: dungeonById(dungeonNow.activeId)?.name ?? '',
    scoredRunActive, wins,
    totalLevel: SKILLS.reduce((t, skill) => t + levelFromXp(xp[skill] ?? 0), 0),
    fishSpeciesCaught: FISH_SPECIES.filter((f) => (fishLog[f.name] ?? 0) > 0).length,
    fishSpeciesTotal: FISH_SPECIES.length,
    collectionPercent: collection.percent,
    featuredMonster: featured.monster.name, featuredFish: featured.fish.name, featuredResource: featured.resource.name,
  }), [points, loginOfferNow, quizDay, today, expeditionNow, dungeonNow, scoredRunActive, wins, xp, fishLog, collection, featured]);
  const coachRecommendation = useMemo(() => recommendNextAction(coachSnapshot), [coachSnapshot]);
  const askCoach = () => {
    if (coachLocked) { setCoachNote('Coach locked during scored play. Finish the run yourself; review opens after play. The coach cannot play, claim, trade, approve, control WalletConnect, or sign.'); return; }
    setCoachNote(coachReply(coachInput || COACH_DEFAULT_QUESTION, coachSnapshot));
  };
  const passportClaimedQuests = useMemo(
    () => ERAINBOW_QUESTS.filter((q) => erainbow.questsClaimed.includes(q.id)),
    [erainbow.questsClaimed],
  );
  const passportQuest = passportClaimedQuests.find((q) => q.id === passportQuestId) ?? passportClaimedQuests[0] ?? null;
  const passportScorePct = Math.round((passportClaimedQuests.length / ERAINBOW_QUESTS.length) * 100);
  const createPassportProof = () => {
    if (!erainbow.watchAddress) { setPassportNote('Link your public read-only E Rainbow address in the card above first. Never paste a seed phrase or private key.'); return; }
    if (!passportQuest) { setPassportNote('Claim at least one E Rainbow quest in the card above first; the passport proofs real claimed quests only.'); return; }
    const nonce = `qp-${Date.now().toString(36)}-${Math.floor(Math.random() * 1000000000).toString(36)}`;
    const made = createQuestProofIntent({
      userAddress: erainbow.watchAddress,
      questId: passportQuest.id,
      lessonId: QUEST_PASSPORT_LESSON_ID,
      scorePct: passportScorePct,
      devicePerkId: perkProfile.claimedPerkIds[0] ?? '',
      aiAssisted: passportAiAssisted,
      scoredRunActive,
      nonce,
      nowIso: new Date().toISOString(),
    });
    if (!made.ok) { setPassportIntent(null); setPassportNote(made.error); return; }
    const link = questProofDeepLink(made.intent);
    const roundTrip = parseQuestProofDeepLink(link, new Date().toISOString());
    const verified = roundTrip.ok && verifyQuestProofIntent(roundTrip.intent, nonce, new Date().toISOString()).ok;
    if (!verified) { setPassportIntent(null); setPassportNote('Proof intent failed local round-trip verification; nothing was opened. Create a fresh intent.'); return; }
    setPassportIntent(made.intent);
    setPassportNote(`Unsigned intent created and locally verified; quest ${made.intent.questId}, score ${made.intent.scorePct}%, expires ${made.intent.expiresAt}. Opening E Rainbow to review; nothing is signed by the hub.`);
    Linking.openURL(link).catch(() => {
      Linking.openURL(ERAINBOW_INSTALL_URL).catch(() => setMsg(`E Rainbow install page did not open on this device; the address is ${ERAINBOW_INSTALL_URL}. Nothing was sent or signed.`));
      setPassportNote(`E Rainbow did not open; install it from the official GitHub release, then create a fresh intent. The intent above stays unsigned and expires in ${QUEST_PROOF_EXPIRY_MINUTES} minutes.`);
    });
  };

  return (
    <View>
      <HeroBanner image={HERO_ESCHOOL} kicker="LEARN; PLAY; ASCEND" title="E SCHOOL" tagline="The division of The E Network making learning and entertainment games." />
      <SurfaceFinder onNavigate={props.onNavigate} currentTab="E School" />
      <Card title="SHARED WALLET; PROTOTYPE" accent={GOLD} anchor="shared-wallet">
        <Row left="E Points (shared both games)" right={String(points)} />
        <Row left="ENET quoted (reserved, not deployed)" right={`${enetQuotedTotal(enet)} ENET; ${reservedTotal(enet).toLocaleString()} pts reserved`} color={CYAN} />
        <Row left="Active local profile" right={activeProfile(registry).name} color={EMERALD} />
        <Text style={styles.note}>{msg}</Text>
        <Text style={styles.note}>{saveNote} Local profiles and local PvP are real on this device; server accounts, cloud sync and online PvP still arrive with the backend; nothing here is faked.</Text>
        {standingResumeNotice(opponentSnapshot, BUILDER_QUESTS.filter((q) => builderAttest[q.id] && !builderClaimed.includes(q.id))) ? <Text style={styles.note}>{standingResumeNotice(opponentSnapshot, BUILDER_QUESTS.filter((q) => builderAttest[q.id] && !builderClaimed.includes(q.id)))}</Text> : null}
        {resumeNotice(battle, pvp) ? (<View>
          <Text style={styles.note} accessibilityLiveRegion="polite">{resumeNotice(battle, pvp)}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel={`Resume live fight; ${resumeNotice(battle, pvp)}`} style={[styles.gameBtn, { borderColor: GOLD }]} onPress={() => { setGame('Galactic'); setSubTab('Play'); setMsg(resumeNotice(battle, pvp)); }}><Text style={[styles.gameBtnText, { color: GOLD }]}>Resume live fight</Text></Pressable>
        </View>) : null}
        <View style={styles.btnRow}>
          {(() => { const r = gameToggleReadiness('Galactic', game, subTab, points, `deck ${deck.length} cards, collection ${collection.percent}%, wins ${wins}`); return <Btn label="Galactic Odyssey" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, r.reward, r.detail)} color={VIOLET} onPress={() => { setGame('Galactic'); setSubTab('Play'); }} />; })()}
          {(() => { const r = gameToggleReadiness('ESC', game, subTab, points, `health ${hp}, energy ${energy}, resting room ${room}`); return <Btn label="ESC" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, r.reward, r.detail)} color={EMERALD} onPress={() => { setGame('ESC'); setSubTab('Play'); }} />; })()}
        </View>
        {(() => { const r = resetProfileReadiness(registry, points, { confirmRequired: confirmDestructive, armed: confirmReset }); return <Btn label={confirmReset ? 'Tap again to confirm reset; progress is replaced' : 'Reset active profile save'} accessibilityLabel={readinessAccessibilityLabel('Reset', r.subject, r.state, undefined, r.detail)} color={MAGENTA} onPress={() => { if (normalizeSettings(loadNamedJson(SETTINGS_FILE)).confirmDestructive && !confirmReset) { setConfirmReset(true); setMsg(`Reset replaces this profile progress with a fresh ${FRESH_START_POINTS} E Points start. Export a save code first if you want a backup, then tap the reset button again to confirm.`); return; } setConfirmReset(false); purgeBackupOnNextSave.current = true; resetFields(); setExportCode(''); setPendingImport(null); setMsg(`Active local profile ${activeProfile(registry).name} reset; a fresh start at ${FRESH_START_POINTS} E Points. The on-device backup is purged to the fresh save; other local profiles on this device are untouched.`); }} />; })()}
      </Card>
      <Card title="E SCHOOL LANES; ONE SAVE, FOUR STACKS" accent={CYAN}>
        <View accessibilityRole="tablist" style={styles.btnRow}>
          {SUB_TABS.map((t) => (
            <Pressable key={t.id} onPress={() => setSubTab(t.id)} accessibilityRole="tab" accessibilityState={{ selected: subTab === t.id }} accessibilityLabel={eschoolLaneReadiness(t.id, subTab).label} style={[styles.tabBtn, subTab === t.id && styles.tabBtnActive]}>
              <Text style={[styles.tabText, subTab === t.id && styles.tabActive]}>{t.id}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.note}>{SUB_TABS.find((t) => t.id === subTab)?.note}. Every card still lives here; lanes only change which stack renders, so the scroll stays short and the save never moves.</Text>
      </Card>
      {subTab === 'World' && (<View>
      <Card title="MULTIVERSE; EVERY DISCORD MECHANIC, RICHER, PLUS NEW WORLDS" accent={MAGENTA}>
        <Text style={styles.note}>{MULTIVERSE_SYSTEMS.length} interlocking systems share this profile save: minions, Grand Exchange order book, in-game staking vault, paper portfolio, realm travel, faction, local alliance, local card trading, card level and evolution, capes and prestige, Cosmic Bazaar, Candy Factory, Mira the Facilitator, transportation cards, Card Pass, Eden gate, bounded dice and karma, seasonal world events, mystery rifts, treasure maps, home decoration, journeys, weekly story arcs, streak mercy, codex completion, boss ladder extension, crafting and synergy quests, and a branching quest chain. Rewards are bounded daily, weekly, or once; sinks dominate; no gambling, pay-to-win, or prize odds. Local and snapshot surfaces are labelled; online play, onchain staking, NFT minting, and ENET delivery stay gated. E Points purchase ENET at {POINTS_PER_ENET.toLocaleString()} to 1 in the ENET ledger; nothing here converts points to tokens. Coach stays locked during scored play.</Text>
        <Row left="Multiverse activity" right={`${multiverse.activity}; prestige ${multiverse.prestige.prestige}; karma ${multiverse.dice.karma}`} color={MAGENTA} />
        <Row left="Standing" right={`${multiverse.realm.current}; faction ${multiverse.faction.id || 'none'} rep ${multiverse.faction.rep}; alliance ${multiverse.alliance.name || 'none'}`} color={CYAN} />
        <Bar pct={Math.min(100, multiverse.activity % 100)} color={MAGENTA} />
        {multiverse.log.length ? multiverse.log.slice(-3).map((entry, i) => <Text key={i} style={styles.note}>{entry}</Text>) : (() => { const empty = multiverseEmptyCopy('log'); return <EmptyState title={empty.title} detail={empty.detail} accent={MAGENTA} announce />; })()}
      </Card>
      <Card title="MINIONS; A HOUSEHOLD ON THE ROAD" accent={EMERALD} anchor="minions">
        <Text style={styles.note}>Buy minions, send them on timed trips (kill brine rats, cook pike, gather, fish, mine, realm courier), queue within your trip slots, claim on return, cancel, upgrade slots and speed. Offline elapsed time is respected by timestamp.</Text>
        <Row left="Trip slots / speed" right={`${multiverse.minions.trips.length}/${multiverse.minions.slots} busy; speed lvl ${multiverse.minions.speed}; claimed ${multiverse.minions.claimed}`} color={EMERALD} />
        {MINIONS.map((m) => (
          <View key={m.id} style={styles.block}>
            <Row left={`${m.name}; owned ${multiverse.minions.owned[m.id] ?? 0}`} right={`${m.cost} pts`} color={GOLD} />
            <Text style={styles.note}>{m.note}</Text>
            <View style={styles.btnRow}>
              <Btn label={`Buy ${m.name}`} accessibilityLabel={points >= m.cost ? subjectActionAccessibilityLabel('Buy', m.name, `${m.cost} E Points; owned ${multiverse.minions.owned[m.id] ?? 0}`) : unavailableActionAccessibilityLabel(m.name, `needs ${m.cost} E Points, you hold ${points}`)} color={EMERALD} onPress={() => mv(buyMinion(multiverse, mvCtx(), m.id))} />
              {MINION_TASKS.slice(0, 3).map((t) => <Btn key={t.id} label={`Send: ${t.name}`} accessibilityLabel={subjectActionAccessibilityLabel('Send', `${m.name} to ${t.name}`, `${t.minutes} minutes; supplies ${t.cost} E Points; reward ${t.rewardQty} ${t.rewardItem}${t.rewardPoints ? ` plus ${t.rewardPoints} E Points` : ''}; owned ${multiverse.minions.owned[m.id] ?? 0}, trip slots ${multiverse.minions.trips.length} of ${multiverse.minions.slots} busy`)} color={CYAN} onPress={() => mv(sendMinion(multiverse, mvCtx(), m.id, t.id))} />)}
            </View>
            <View style={styles.btnRow}>{MINION_TASKS.slice(3).map((t) => <Btn key={t.id} label={`Send: ${t.name}`} accessibilityLabel={subjectActionAccessibilityLabel('Send', `${m.name} to ${t.name}`, `${t.minutes} minutes; supplies ${t.cost} E Points; reward ${t.rewardQty} ${t.rewardItem}${t.rewardPoints ? ` plus ${t.rewardPoints} E Points` : ''}`)} color={VIOLET} onPress={() => mv(sendMinion(multiverse, mvCtx(), m.id, t.id))} />)}</View>
          </View>
        ))}
        {multiverse.minions.trips.length === 0 ? (() => { const empty = multiverseEmptyCopy('trips', { ownedMinions: Object.values(multiverse.minions.owned).reduce((a, b) => a + b, 0), points }); return <EmptyState title={empty.title} detail={empty.detail} accent={EMERALD} announce />; })() : null}
        {multiverse.minions.trips.map((t) => (
          <View key={t.id} style={styles.block}>
            <Row left={`${t.minionId}; ${t.taskId}`} right={Date.now() >= t.endsAt ? 'RETURNED; claim ready' : `back ${new Date(t.endsAt).toLocaleTimeString()}`} color={Date.now() >= t.endsAt ? GOLD : MUTED} />
            <View style={styles.btnRow}>
              <Btn label={`Claim trip ${t.taskId}`} accessibilityLabel={claimAccessibilityLabel(`${MINIONS.find((x) => x.id === t.minionId)?.name ?? t.minionId} ${MINION_TASKS.find((x) => x.id === t.taskId)?.name ?? t.taskId} trip`, Date.now() >= t.endsAt ? 'ready' : 'incomplete', undefined, Date.now() >= t.endsAt ? 'returned; reward waiting' : `back ${new Date(t.endsAt).toLocaleTimeString()}`)} color={GOLD} onPress={() => mv(claimMinion(multiverse, mvCtx(), t.id))} />
              <Btn label={`Recall trip ${t.taskId}`} accessibilityLabel={subjectActionAccessibilityLabel('Recall', `${MINIONS.find((x) => x.id === t.minionId)?.name ?? t.minionId} ${MINION_TASKS.find((x) => x.id === t.taskId)?.name ?? t.taskId} trip`, 'supplies already spent are not refunded')} color={MAGENTA} onPress={() => mv(cancelMinion(multiverse, mvCtx(), t.id))} />
            </View>
          </View>
        ))}
        <View style={styles.btnRow}>
          <Btn label="Upgrade trip slots" accessibilityLabel={subjectActionAccessibilityLabel('Upgrade', 'minion trip slots', `now ${multiverse.minions.slots} slots, ${multiverse.minions.trips.length} busy`)} color={EMERALD} onPress={() => mv(upgradeMinions(multiverse, mvCtx(), 'slots'))} />
          <Btn label="Upgrade minion speed" accessibilityLabel={subjectActionAccessibilityLabel('Upgrade', 'minion speed', `now level ${multiverse.minions.speed}`)} color={CYAN} onPress={() => mv(upgradeMinions(multiverse, mvCtx(), 'speed'))} />
        </View>
      </Card>
      <Card title="GRAND EXCHANGE; LIMIT ORDER BOOK VS HOUSE LIQUIDITY" accent={GOLD} anchor="grand-exchange">
        <Text style={styles.note}>Local limit buy and sell orders against labelled house liquidity; no fake players. Escrow holds points or items, daily seeded house prices move the book, crossed orders fill (partial fills when daily liquidity runs thin), {GE_FEE_PCT}% fee burns as a sink, orders expire in {GE_EXPIRY_DAYS} days with escrow refunded. Bazaar and candy goods are never GE-listed, so no buy-craft-sell loop exists.</Text>
        <Row left="Fees burned" right={`${multiverse.ge.burned} E Points`} color={MAGENTA} />
        {GE_ITEMS.map((g) => (
          <View key={g.item} style={styles.block}>
            <Row left={g.item} right={`house ask ${housePrice(g.item, dayKey())}; bid ${houseBid(g.item, dayKey())}; held ${inv[g.item] ?? 0}`} color={CYAN} />
            <Text style={styles.note}>Price history: {geSparkline(multiverse, g.item, dayKey()).join(' -> ')}</Text>
            <View style={styles.btnRow}>
              <Btn label={`Buy 2 ${g.item} at ask`} accessibilityLabel={subjectActionAccessibilityLabel('Place limit buy order for', `2 ${g.item}`, `at house ask ${housePrice(g.item, dayKey())} E Points each; held ${inv[g.item] ?? 0}; escrow holds points; expires in ${GE_EXPIRY_DAYS} days`)} color={EMERALD} onPress={() => mv(placeOrder(multiverse, mvCtx(), 'buy', g.item, 2, housePrice(g.item, dayKey())))} />
              <Btn label={`Buy 2 ${g.item} below ask`} accessibilityLabel={subjectActionAccessibilityLabel('Place limit buy order for', `2 ${g.item}`, `below ask at ${Math.max(1, houseBid(g.item, dayKey()))} E Points each; held ${inv[g.item] ?? 0}; fills only if house liquidity crosses`)} color={VIOLET} onPress={() => mv(placeOrder(multiverse, mvCtx(), 'buy', g.item, 2, Math.max(1, houseBid(g.item, dayKey()))))} />
              <Btn label={`Sell 2 ${g.item} at bid`} accessibilityLabel={(inv[g.item] ?? 0) >= 2 ? subjectActionAccessibilityLabel('Place limit sell order for', `2 ${g.item}`, `at house bid ${houseBid(g.item, dayKey())} E Points each; held ${inv[g.item] ?? 0}; ${GE_FEE_PCT}% fee burns`) : unavailableActionAccessibilityLabel(`Sell 2 ${g.item}`, `you hold ${inv[g.item] ?? 0}`)} color={GOLD} onPress={() => mv(placeOrder(multiverse, mvCtx(), 'sell', g.item, 2, houseBid(g.item, dayKey())))} />
            </View>
          </View>
        ))}
        {multiverse.ge.orders.filter((o) => o.status === 'open').length === 0 ? (() => { const empty = multiverseEmptyCopy('orders'); return <EmptyState title={empty.title} detail={empty.detail} accent={GOLD} announce />; })() : null}
        {multiverse.ge.orders.filter((o) => o.status === 'open').map((o) => (
          <View key={o.id} style={styles.block}>
            <Row left={`${o.id}; ${o.side} ${o.filled}/${o.qty} ${o.item} @ ${o.limit}`} right={`expires ${o.expiresDay}`} color={GOLD} />
            <Btn label={`Cancel order ${o.id}`} accessibilityLabel={subjectActionAccessibilityLabel('Cancel', `${o.side} order ${o.id} for ${o.qty} ${o.item}`, `filled ${o.filled} of ${o.qty} at limit ${o.limit}; escrow refunded in full`)} color={MAGENTA} onPress={() => mv(cancelOrder(multiverse, mvCtx(), o.id))} />
          </View>
        ))}
        {(() => { const r = settleOrdersReadiness(multiverse, mvCtx()); return <Btn label="Settle order book against today house liquidity" accessibilityLabel={readinessAccessibilityLabel('Settle', r.subject, r.state, r.reward, r.detail)} color={GOLD} onPress={() => mv(settleOrders(multiverse, mvCtx()))} />; })()}
        {multiverse.ge.history.length ? multiverse.ge.history.slice(-3).map((h, i) => <Text key={i} style={styles.note}>{h}</Text>) : (() => { const empty = multiverseEmptyCopy('history'); return <EmptyState title={empty.title} detail={empty.detail} accent={GOLD} announce />; })()}
      </Card>
      <Card title="STAKING VAULT AND PAPER PORTFOLIO; IN-GAME, EDUCATIONAL" accent={VIOLET} anchor="staking-vault">
        <Text style={styles.note}>Stake E Points in-game for {MV_VAULT_LOCK_DAYS} days at +{VAULT_BONUS_PCT}% per cycle; plainly in-game only, onchain staking gated behind deployment, audit, and your signature. Paper portfolio trades fractional units with points against an authored snapshot dated {PAPER_SNAPSHOT_DATE}; not live market data, educational only, no trade advice.</Text>
        <View style={styles.btnRow}>
          <Btn label={`Stake 500 pts for ${MV_VAULT_LOCK_DAYS} days`} accessibilityLabel={points >= 500 ? subjectActionAccessibilityLabel('Stake', '500 E Points in-game', `locked ${MV_VAULT_LOCK_DAYS} days, plus ${VAULT_BONUS_PCT}% on claim; onchain staking gated`) : unavailableActionAccessibilityLabel('Stake 500 E Points', `you hold ${points}`)} color={VIOLET} onPress={() => mv(stakePoints(multiverse, mvCtx(), 500))} />
          <Btn label={`Stake 2000 pts for ${MV_VAULT_LOCK_DAYS} days`} accessibilityLabel={points >= 2000 ? subjectActionAccessibilityLabel('Stake', '2,000 E Points in-game', `locked ${MV_VAULT_LOCK_DAYS} days, plus ${VAULT_BONUS_PCT}% on claim; onchain staking gated`) : unavailableActionAccessibilityLabel('Stake 2,000 E Points', `you hold ${points}`)} color={MAGENTA} onPress={() => mv(stakePoints(multiverse, mvCtx(), 2000))} />
        </View>
        {multiverse.vault.stakes.filter((st) => !st.claimed).length === 0 ? (() => { const empty = multiverseEmptyCopy('stakes', { points }); return <EmptyState title={empty.title} detail={empty.detail} accent={VIOLET} announce />; })() : null}
        {multiverse.vault.stakes.filter((st) => !st.claimed).map((st) => (
          <View key={st.id} style={styles.block}>
            <Row left={`${st.id}; ${st.amount} pts staked`} right={Date.now() >= st.unlockAt ? 'UNLOCKED' : `locked to ${new Date(st.unlockAt).toISOString().slice(0, 10)}`} color={GOLD} />
            <Btn label={`Claim stake ${st.id}`} accessibilityLabel={claimAccessibilityLabel(`${st.amount} E Point in-game stake`, Date.now() >= st.unlockAt ? 'ready' : 'incomplete', Math.floor(st.amount * VAULT_BONUS_PCT / 100), Date.now() >= st.unlockAt ? 'unlocked; principal plus bonus' : `locked to ${new Date(st.unlockAt).toISOString().slice(0, 10)}`)} color={GOLD} onPress={() => mv(claimStake(multiverse, mvCtx(), st.id))} />
          </View>
        ))}
        <Row left="Paper portfolio" right={`value ${portfolioValue(multiverse).value}; cost ${portfolioValue(multiverse).cost}; P&L ${portfolioValue(multiverse).pnl}; realized ${multiverse.portfolio.realized}`} color={CYAN} />
        {PAPER_ASSETS.map((a) => (
          <View key={a.symbol} style={styles.block}>
            <Row left={`${a.symbol}; ${a.name}`} right={`snapshot ${a.price}; held ${multiverse.portfolio.holdings[a.symbol]?.qty ?? 0}`} color={CYAN} />
            <View style={styles.btnRow}>
              <Btn label={`Paper buy 1 ${a.symbol}`} accessibilityLabel={subjectActionAccessibilityLabel('Paper buy', `1 ${a.symbol}, ${a.name}`, `authored snapshot ${a.price} dated ${PAPER_SNAPSHOT_DATE}, not live market data; held ${multiverse.portfolio.holdings[a.symbol]?.qty ?? 0}; educational only`)} color={EMERALD} onPress={() => mv(paperTrade(multiverse, mvCtx(), a.symbol, 1))} />
              <Btn label={`Paper buy 0.5 ${a.symbol}`} accessibilityLabel={subjectActionAccessibilityLabel('Paper buy', `0.5 ${a.symbol}, ${a.name}`, `snapshot ${a.price}; held ${multiverse.portfolio.holdings[a.symbol]?.qty ?? 0}`)} color={VIOLET} onPress={() => mv(paperTrade(multiverse, mvCtx(), a.symbol, 0.5))} />
              <Btn label={`Paper sell 0.5 ${a.symbol}`} accessibilityLabel={(multiverse.portfolio.holdings[a.symbol]?.qty ?? 0) >= 0.5 ? subjectActionAccessibilityLabel('Paper sell', `0.5 ${a.symbol}, ${a.name}`, `snapshot ${a.price}; held ${multiverse.portfolio.holdings[a.symbol]?.qty ?? 0}`) : unavailableActionAccessibilityLabel(`Paper sell 0.5 ${a.symbol}`, `you hold ${multiverse.portfolio.holdings[a.symbol]?.qty ?? 0}`)} color={GOLD} onPress={() => mv(paperTrade(multiverse, mvCtx(), a.symbol, -0.5))} />
            </View>
          </View>
        ))}
      </Card>
      <Card title="REALM TRAVEL MAP; FOURTEEN REALMS AND THE SECRET" accent={CYAN} anchor="realm-travel">
        <Text style={styles.note}>Travel the {REALM_MAP.length} realms with fares, realm passes, and transportation cards; build reputation, run each realm daily quest, and find Aetheria through the Eden gate or {AETHERIA_REP_REQUIRED} total reputation. Celestial Nexus interconnects portal home and Galactic base.</Text>
        <Row left="You stand in" right={`${multiverse.realm.current}; rep ${multiverse.realm.rep[multiverse.realm.current] ?? 0}; visits ${multiverse.realm.visits}`} color={CYAN} />
        <Text style={styles.note}>Today quest here: {realmQuest(multiverse.realm.current, dayKey())}</Text>
        {(() => { const r = realmDailyReadiness(multiverse, mvCtx()); return <Btn label="Complete realm daily quest" accessibilityLabel={readinessAccessibilityLabel('Complete', r.subject, r.state, r.reward, r.detail, 'already done today')} color={GOLD} onPress={() => mv(realmDailyQuest(multiverse, mvCtx()))} />; })()}
        <View style={styles.btnRow}>{REALM_MAP.map((realm) => <Btn key={realm} label={`${multiverse.realm.current === realm ? '[x] ' : ''}Travel ${realm}${realm === 'Aetheria' && !multiverse.realm.aetheria ? ' (secret)' : ''}`} accessibilityLabel={multiverse.realm.current === realm ? selectedOptionAccessibilityLabel('Realm travel', realm, true) : realm === 'Aetheria' && !multiverse.realm.aetheria && !multiverse.eden.solved ? unavailableActionAccessibilityLabel('Travel Aetheria', `secret; solve the Eden gate or earn ${AETHERIA_REP_REQUIRED} total reputation`) : subjectActionAccessibilityLabel('Travel to', realm, `reputation ${multiverse.realm.rep[realm] ?? 0}; fare or realm pass applies`)} color={multiverse.realm.current === realm ? GOLD : CYAN} onPress={() => mv(travelRealm(multiverse, mvCtx(), realm))} />)}</View>
        <View style={styles.btnRow}>{TRANSPORT_CARDS.map((t) => <Btn key={t.id} label={`Buy ${t.name} (${t.cost}); held ${multiverse.realm.transport[t.id] ?? 0}`} accessibilityLabel={points >= t.cost ? subjectActionAccessibilityLabel('Buy', t.name, `${t.cost} E Points; held ${multiverse.realm.transport[t.id] ?? 0}; discounts realm travel`) : unavailableActionAccessibilityLabel(t.name, `needs ${t.cost} E Points, you hold ${points}`)} color={VIOLET} onPress={() => mv(buyTransport(multiverse, mvCtx(), t.id))} />)}</View>
      </Card>
      <Card title="FACTION, ALLIANCE, AND LOCAL CARD TRADING" accent={EMERALD} anchor="faction-alliance">
        <Text style={styles.note}>Choose {FACTIONS.map((f) => f.name).join(', ')}; switching cools down for {FACTION_SWITCH_COOLDOWN_DAYS} days and halves reputation. Perks are cosmetic only. Alliances and card trading are local and snapshot-labelled; online versions stay backend gated, with escrow, expiry, and honest refusal instead of fake counterparties.</Text>
        <View style={styles.btnRow}>{FACTIONS.map((f) => <Btn key={f.id} label={`${multiverse.faction.id === f.id ? '[x] ' : ''}Stand with ${f.name}`} accessibilityLabel={selectedOptionAccessibilityLabel('Faction', `${f.name}; ${f.perk}`, multiverse.faction.id === f.id)} color={EMERALD} onPress={() => mv(chooseFaction(multiverse, mvCtx(), f.id))} />)}</View>
        {(() => { const r = factionDailyReadiness(multiverse, mvCtx()); return <Btn label="Run faction daily quest" accessibilityLabel={readinessAccessibilityLabel('Run', r.subject, r.state, r.reward, r.detail, 'already done today')} color={GOLD} onPress={() => mv(factionQuest(multiverse, mvCtx()))} />; })()}
        {(() => { const r = textInputReadiness({ name: 'Alliance name to create or join locally', value: mvName, maxChars: ALLIANCE_NAME_MAX_CHARS, blankState: 'ready', blankStanding: `blank rides the default name ${ALLIANCE_DEFAULT_NAME}`, commit: 'the Create or join button below reads the full standing and does the committing; typing alone creates and joins nothing', guidance: 'Type a local alliance name, or leave it blank for the default; the button below names members, contributed points and the local-only standing before you tap.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={mvName} onChangeText={setMvName} placeholder="Alliance name to create or join locally" placeholderTextColor={MUTED} style={styles.saveInput} />; })()}
        <View style={styles.btnRow}>
          {(() => { const r = allianceCreateReadiness(multiverse, mvName || ALLIANCE_DEFAULT_NAME, registry.profiles.map((pr) => pr.name)); return <Btn label="Create or join local alliance" accessibilityLabel={readinessAccessibilityLabel('Create or join', r.subject, r.state, r.reward, r.detail)} color={EMERALD} onPress={() => mv(joinAlliance(multiverse, mvCtx(), mvName || ALLIANCE_DEFAULT_NAME, registry.profiles.map((pr) => pr.name)))} />; })()}
          {(() => { const r = allianceContributeReadiness(multiverse, mvCtx()); return <Btn label={`Contribute ${ALLIANCE_CONTRIBUTE_STEP} pts to alliance project`} accessibilityLabel={readinessAccessibilityLabel('Contribute', r.subject, r.state, r.reward, r.detail)} color={CYAN} onPress={() => mv(contributeAlliance(multiverse, mvCtx(), ALLIANCE_CONTRIBUTE_STEP))} />; })()}
          {(() => { const r = allianceTierReadiness(multiverse); return <Btn label="Claim alliance project tier" accessibilityLabel={claimAccessibilityLabel(r.subject, r.state, r.reward, r.detail)} color={GOLD} onPress={() => mv(claimAllianceTier(multiverse, mvCtx()))} />; })()}
          {(() => { const r = allianceWeeklyReadiness(multiverse, { ...mvCtx(), counts }); return <Btn label="Alliance weekly goal; arm or claim" accessibilityLabel={r.arm ? subjectActionAccessibilityLabel('Arm', r.subject, r.detail) : claimAccessibilityLabel(r.subject, r.state, r.reward, r.detail)} color={VIOLET} onPress={() => mv(allianceWeekly(multiverse, { ...mvCtx(), counts }))} />; })()}
        </View>
        <Row left="Alliance" right={`${multiverse.alliance.name || 'none'}; members ${multiverse.alliance.members.join(', ') || 'none'}; contributed ${multiverse.alliance.contributed}`} color={EMERALD} />
        <View style={styles.btnRow}>
          {(() => { const r = tradeBoardReadiness(multiverse, mvCtx(), CARDS.length); return <Btn label="Post local snapshot trade board" accessibilityLabel={readinessAccessibilityLabel('Post', r.subject, r.state, r.reward, r.detail, 'already posted today')} color={CYAN} onPress={() => mv(tradeBoard(multiverse, mvCtx(), CARDS.map((card) => card.id)))} />; })()}
          {(() => { const r = escrowOfferReadiness(multiverse, mvCtx(), mvFirstCard, cardById(mvFirstCard).name); return <Btn label={`Escrow offer: sell ${cardById(mvFirstCard).name} for ${ESCROW_OFFER_ASK_STEP}`} accessibilityLabel={readinessAccessibilityLabel('Escrow offer to sell', r.subject, r.state, r.reward, r.detail)} color={VIOLET} onPress={() => mv(createOffer(multiverse, mvCtx(), mvFirstCard, ESCROW_OFFER_ASK_STEP))} />; })()}
          {(() => { const r = expireOffersReadiness(multiverse, mvCtx(), (cardId) => cardById(cardId).name); return <Btn label="Expire stale trade offers" accessibilityLabel={readinessAccessibilityLabel('Expire', r.subject, r.state, r.reward, r.detail)} color={MUTED} onPress={() => mv(expireOffers(multiverse, mvCtx()))} />; })()}
        </View>
        {multiverse.trades.offers.filter((o) => o.status === 'open').length === 0 ? (() => { const empty = multiverseEmptyCopy('offers', { allianceName: multiverse.alliance.name }); return <EmptyState title={empty.title} detail={empty.detail} accent={EMERALD} announce />; })() : null}
        {multiverse.trades.offers.filter((o) => o.status === 'open').map((o) => (
          <View key={o.id} style={styles.block}>
            <Row left={`${o.from}; gives ${cardById(o.giveCard).name}`} right={`wants ${o.wantPoints} pts; expires ${o.expiresDay}`} color={GOLD} />
            <View style={styles.btnRow}>
              {!o.mine ? <Btn label={`Accept offer ${o.id}`} accessibilityLabel={subjectActionAccessibilityLabel('Accept', `local trade offer ${o.id} from ${o.from}`, `gives ${cardById(o.giveCard).name}, wants ${o.wantPoints} E Points; expires ${o.expiresDay}; snapshot-labelled, not online trading`)} color={EMERALD} onPress={() => mv(acceptOffer(multiverse, mvCtx(), o.id))} /> : null}
              <Btn label={o.mine ? `Cancel escrowed offer ${o.id}` : `Decline offer ${o.id}`} accessibilityLabel={subjectActionAccessibilityLabel(o.mine ? 'Cancel escrowed' : 'Decline', `local trade offer ${o.id}`, `gives ${cardById(o.giveCard).name}, wants ${o.wantPoints} E Points`)} color={MAGENTA} onPress={() => mv(declineOffer(multiverse, mvCtx(), o.id))} />
            </View>
          </View>
        ))}
      </Card>
      <Card title="CARD LEVEL, EVOLUTION, CAPES, PRESTIGE, PATRON, MANIFEST" accent={GOLD} anchor="evolution">
        <Text style={styles.note}>Level cards to cap {CARD_LEVEL_CAP}, evolve Might or Mastery once awakened, level {CARD_EVOLVE_MIN_LEVEL}+, and {CARD_EVOLVE_MIN_WINS} profile wins stand; re-pathing cools down {CARD_REPATH_COOLDOWN_DAYS} days. Capes, titles, patron donation, and mastery prestige are honour sinks. The NFT manifest is an unsigned local checksum; minting stays gated.</Text>
        <Row left={`Featured card ${cardById(mvFirstCard).name}`} right={`level ${multiverse.cardProg[mvFirstCard]?.level ?? 0}/${CARD_LEVEL_CAP}; path ${multiverse.cardProg[mvFirstCard]?.path || 'none'}; awakened ${cardAwaken[mvFirstCard] ?? 0}; wins ${wins}`} color={GOLD} />
        <View style={styles.btnRow}>
          {(() => { const r = cardLevelReadiness(multiverse, mvCtx(), mvFirstCard, cardById(mvFirstCard).name); return <Btn label={`Level up ${cardById(mvFirstCard).name}`} accessibilityLabel={readinessAccessibilityLabel('Level up', r.subject, r.state, r.reward, r.detail, 'already at the level cap')} color={EMERALD} onPress={() => mv(levelCard(multiverse, mvCtx(), mvFirstCard))} />; })()}
          {(() => { const r = cardEvolveReadiness(multiverse, mvCtx(), mvFirstCard, 'might', cardById(mvFirstCard).name); return <Btn label="Evolve Might path" accessibilityLabel={readinessAccessibilityLabel('Evolve', r.subject, r.state, r.reward, r.detail, 'already evolved on this path')} color={MAGENTA} onPress={() => mv(evolveCard(multiverse, mvCtx(), mvFirstCard, 'might'))} />; })()}
          {(() => { const r = cardEvolveReadiness(multiverse, mvCtx(), mvFirstCard, 'mastery', cardById(mvFirstCard).name); return <Btn label="Evolve Mastery path" accessibilityLabel={readinessAccessibilityLabel('Evolve', r.subject, r.state, r.reward, r.detail, 'already evolved on this path')} color={VIOLET} onPress={() => mv(evolveCard(multiverse, mvCtx(), mvFirstCard, 'mastery'))} />; })()}
        </View>
        <View style={styles.btnRow}>{CAPES.map((cape) => <Btn key={cape.id} label={`${multiverse.prestige.capes.includes(cape.id) ? '[owned] ' : ''}${cape.name} (${cape.cost})`} accessibilityLabel={multiverse.prestige.capes.includes(cape.id) ? unavailableActionAccessibilityLabel(cape.name, 'already owned; honour sink, no power delta') : points >= cape.cost ? subjectActionAccessibilityLabel('Buy', cape.name, `${cape.cost} E Points; honour sink, no power delta`) : unavailableActionAccessibilityLabel(cape.name, `needs ${cape.cost} E Points, you hold ${points}`)} color={GOLD} onPress={() => mv(buyCape(multiverse, mvCtx(), cape.id))} />)}</View>
        <View style={styles.btnRow}>
          {(() => { const r = patronDonateReadiness(multiverse, mvCtx()); return <Btn label={`Donate ${PATRON_DONATE_STEP} pts as patron`} accessibilityLabel={readinessAccessibilityLabel('Donate', r.subject, r.state, r.reward, r.detail)} color={EMERALD} onPress={() => mv(donatePatron(multiverse, mvCtx(), PATRON_DONATE_STEP))} />; })()}
          {(() => { const r = prestigeReadiness(multiverse); return <Btn label="Claim mastery prestige" accessibilityLabel={claimAccessibilityLabel(r.subject, r.state, r.reward, r.detail)} color={VIOLET} onPress={() => mv(prestigeUp(multiverse, mvCtx()))} />; })()}
          {(() => { const r = nftManifestReadiness(multiverse, mvCtx()); return <Btn label="Seal unsigned NFT manifest" accessibilityLabel={readinessAccessibilityLabel('Seal', r.subject, r.state, r.reward, r.detail)} color={CYAN} onPress={() => mv(nftManifest(multiverse, mvCtx()))} />; })()}
        </View>
        <Row left="Titles and manifest" right={`${multiverse.prestige.titles.join(', ') || 'none yet'}; donated ${multiverse.prestige.donated}; manifest ${multiverse.prestige.manifest || 'unsealed'}`} color={MUTED} />
      </Card>
      <Card title="COSMIC BAZAAR, CANDY FACTORY, MIRA, CARD PASS, EDEN" accent={MAGENTA} anchor="bazaar-mira">
        <Text style={styles.note}>Flavor made real: rotating bazaar stock, candy crafted from Star Sugar and eaten for focus buffs, Mira the Facilitator companion chain, a Card Pass earned by activity and never sold, the Facilitator win-path choice, the Eden gate Deen riddle, and bounded dice and karma with no stakes.</Text>
        <Text style={styles.note}>Bazaar rotation today:</Text>
        <View style={styles.btnRow}>{bazaarStock(dayKey()).map((b) => <Btn key={b.id} label={`${b.name} (${b.cost})`} accessibilityLabel={points >= b.cost ? subjectActionAccessibilityLabel('Buy', `${b.name} from today Cosmic Bazaar rotation`, `${b.cost} E Points; stock rotates daily`) : unavailableActionAccessibilityLabel(b.name, `needs ${b.cost} E Points, you hold ${points}`)} color={MAGENTA} onPress={() => mv(buyBazaar(multiverse, mvCtx(), b.id))} />)}</View>
        <Row left="Star Sugar held" right={`${inv['Star Sugar'] ?? 0}; candy buff ${multiverse.candy.buff || 'none'} (${multiverse.candy.buffActions} actions)`} color={CYAN} />
        {CANDIES.map((candy) => (
          <View key={candy.id} style={styles.btnRow}>
            <Btn label={`Craft ${candy.name} (${candy.sugar} sugar); jar ${multiverse.candy.stock[candy.id] ?? 0}`} accessibilityLabel={(inv['Star Sugar'] ?? 0) >= candy.sugar ? subjectActionAccessibilityLabel('Craft', candy.name, `${candy.sugar} Star Sugar, you hold ${inv['Star Sugar'] ?? 0}; jar ${multiverse.candy.stock[candy.id] ?? 0}; ${candy.buff}`) : unavailableActionAccessibilityLabel(`Craft ${candy.name}`, `needs ${candy.sugar} Star Sugar, you hold ${inv['Star Sugar'] ?? 0}`)} color={EMERALD} onPress={() => mv(craftCandy(multiverse, mvCtx(), candy.id))} />
            <Btn label={`Eat ${candy.name}`} accessibilityLabel={(multiverse.candy.stock[candy.id] ?? 0) > 0 ? subjectActionAccessibilityLabel('Eat', candy.name, `jar ${multiverse.candy.stock[candy.id] ?? 0}; ${candy.buff}`) : unavailableActionAccessibilityLabel(`Eat ${candy.name}`, 'none in the jar; craft it first')} color={GOLD} onPress={() => mv(eatCandy(multiverse, mvCtx(), candy.id))} />
          </View>
        ))}
        {multiverse.npc.done ? <Text style={styles.note}>Mira chain complete; choices: {multiverse.npc.choices.join(' -> ')}</Text> : (
          <View>
            <Text style={styles.note}>{NPC_CHAIN[multiverse.npc.step]?.text}</Text>
            <View style={styles.btnRow}>{(NPC_CHAIN[multiverse.npc.step]?.choices ?? []).map((choice) => <Btn key={choice} label={`Mira: ${choice}`} accessibilityLabel={subjectActionAccessibilityLabel('Answer Mira the Facilitator', choice, `lesson ${multiverse.npc.step + 1} of ${NPC_CHAIN.length}`)} color={VIOLET} onPress={() => mv(npcStep(multiverse, mvCtx(), choice))} />)}</View>
          </View>
        )}
        <View style={styles.btnRow}>
          {(() => { const r = cardPassReadiness(multiverse, mvCtx()); return <Btn label="Claim Card Pass tier" accessibilityLabel={claimAccessibilityLabel(r.subject, r.state, r.reward, r.detail)} color={GOLD} onPress={() => mv(claimPassTier(multiverse, mvCtx()))} />; })()}
          {WIN_PATHS.map((path) => <Btn key={path} label={`Facilitator path: ${path}`} accessibilityLabel={selectedOptionAccessibilityLabel('Facilitator win-path', path, multiverse.facilitator.path === path)} accessibilitySelected={multiverse.facilitator.path === path} color={CYAN} onPress={() => mv(facilitatorChoose(multiverse, mvCtx(), path))} />)}
        </View>
        <Text style={styles.note}>{EDEN_RIDDLE} {multiverse.eden.solved ? 'Gate open; Aetheria revealed.' : `${EDEN_ATTEMPTS_PER_DAY} attempts a day.`}</Text>
        <View style={styles.btnRow}>{EDEN_CHOICES.map((choice) => <Btn key={choice} label={`Eden: ${choice}`} accessibilityLabel={multiverse.eden.solved ? unavailableActionAccessibilityLabel(`Eden gate answer ${choice}`, 'gate already open; Aetheria revealed') : subjectActionAccessibilityLabel('Answer the Eden gate', choice, `${EDEN_ATTEMPTS_PER_DAY} attempts a day`)} color={EMERALD} onPress={() => mv(edenAttempt(multiverse, mvCtx(), choice))} />)}</View>
        <View style={styles.btnRow}>
          {(() => { const r = diceReadiness(multiverse, mvCtx()); return <Btn label="Roll bounded daily dice (no stake)" accessibilityLabel={readinessAccessibilityLabel('Roll', r.subject, r.state, r.reward, r.detail, 'already rolled out today')} color={GOLD} onPress={() => mv(rollDice(multiverse, mvCtx()))} />; })()}
          {(() => { const r = karmaReadiness(multiverse, mvCtx(), 'give'); return <Btn label={`Karma: give ${KARMA_GIVE_COST} pts`} accessibilityLabel={readinessAccessibilityLabel('Give', r.subject, r.state, r.reward, r.detail, 'already bounded out today')} color={EMERALD} onPress={() => mv(karmaAct(multiverse, mvCtx(), 'give'))} />; })()}
          {(() => { const r = karmaReadiness(multiverse, mvCtx(), 'witness'); return <Btn label="Karma: witness a moment" accessibilityLabel={readinessAccessibilityLabel('Witness', r.subject, r.state, r.reward, r.detail, 'already bounded out today')} color={CYAN} onPress={() => mv(karmaAct(multiverse, mvCtx(), 'witness'))} />; })()}
        </View>
      </Card>
      <Card title="GET LOST; RIFTS, MAPS, HOME, JOURNEYS, ARCS, MERCY" accent={VIOLET} anchor="rifts-maps">
        <Text style={styles.note}>New immersion: seasonal world event by date, daily seeded mystery rift delve, treasure map fragments to dig rewards, a persistent {DECOR_GRID_CELLS}-cell home decoration grid, branching companion and minion journeys, weekly story arcs, streak mercy freezes, codex completion, extended boss ladder, crafting and synergy chain quests, and a branching quest road.</Text>
        <Row left="World event" right={`${seasonalFor(dayKey()).name}; fragments ${multiverse.maps.fragments}; maps ${multiverse.maps.maps}; freezes ${multiverse.mercy.freezes}`} color={MAGENTA} />
        <View style={styles.btnRow}>
          {(() => { const r = seasonalReadiness(multiverse, mvCtx()); return <Btn label="Celebrate seasonal world event" accessibilityLabel={readinessAccessibilityLabel('Celebrate', r.subject, r.state, r.reward, r.detail, 'already celebrated this month')} color={MAGENTA} onPress={() => mv(claimSeasonal(multiverse, mvCtx()))} />; })()}
          <Btn label={`Assemble treasure map (${MAP_FRAGMENTS_PER_MAP} fragments)`} accessibilityLabel={multiverse.maps.fragments >= MAP_FRAGMENTS_PER_MAP ? subjectActionAccessibilityLabel('Assemble', 'treasure map', `${MAP_FRAGMENTS_PER_MAP} fragments, you hold ${multiverse.maps.fragments}`) : unavailableActionAccessibilityLabel('Assemble treasure map', `needs ${MAP_FRAGMENTS_PER_MAP} fragments, you hold ${multiverse.maps.fragments}`)} color={GOLD} onPress={() => mv(assembleMap(multiverse, mvCtx()))} />
          {(() => { const r = treasureDigReadiness(multiverse, mvCtx()); return <Btn label="Dig where the map crosses" accessibilityLabel={readinessAccessibilityLabel('Dig', r.subject, r.state, r.reward, r.detail, 'already dug today')} color={EMERALD} onPress={() => mv(digTreasure(multiverse, mvCtx()))} />; })()}
        </View>
        <Row left="Mystery rift" right={`depth ${multiverse.rift.day === dayKey() ? multiverse.rift.depth : 0}/${RIFT_DEPTHS} today`} color={VIOLET} />
        <View style={styles.btnRow}>{['Left shimmer', 'Right echo', 'Straight into gold'].map((choice) => <Btn key={choice} label={`Rift: ${choice}`} accessibilityLabel={subjectActionAccessibilityLabel('Delve the mystery rift', choice, `depth ${multiverse.rift.day === dayKey() ? multiverse.rift.depth : 0} of ${RIFT_DEPTHS} today; daily seeded, bounded reward`)} color={VIOLET} onPress={() => mv(delveRift(multiverse, mvCtx(), choice))} />)}</View>
        {multiverse.decor.grid.every((cell) => !cell) ? (() => { const empty = multiverseEmptyCopy('furniture', { furnitureOwned: multiverse.decor.owned.length }); return <EmptyState title={empty.title} detail={empty.detail} accent={VIOLET} announce />; })() : <Text style={styles.note}>Home decoration grid: {multiverse.decor.grid.map((cell, i) => `${i + 1}:${cell || 'empty'}`).join(' | ')}</Text>}
        <View style={styles.btnRow}>{FURNITURE.filter((f) => multiverse.decor.owned.includes(f)).map((f) => <Btn key={f} label={`Place ${f} in first empty cell`} accessibilityLabel={subjectActionAccessibilityLabel('Place', f, `first empty cell of ${DECOR_GRID_CELLS}; layout persists in your save`)} color={CYAN} onPress={() => mv(placeFurniture(multiverse, mvCtx(), f, Math.max(0, multiverse.decor.grid.findIndex((cell) => !cell))))} />)}</View>
        {JOURNEYS.map((j) => { const r = journeyReadiness(multiverse, j.id); return (
          <View key={j.id} style={styles.btnRow}>
            <Btn label={`${j.name}: press on bravely`} accessibilityLabel={readinessAccessibilityLabel('Press on bravely on', r.subject, r.state, r.reward, r.detail, 'already completed')} color={EMERALD} onPress={() => mv(journeyStep(multiverse, mvCtx(), j.id, 'Press on bravely'))} />
            <Btn label={`${j.name}: pause and witness`} accessibilityLabel={readinessAccessibilityLabel('Pause and witness on', r.subject, r.state, r.reward, r.detail, 'already completed')} color={CYAN} onPress={() => mv(journeyStep(multiverse, mvCtx(), j.id, 'Pause and witness'))} />
          </View>
        ); })}
        <View style={styles.btnRow}>
          {(() => { const r = arcReadiness(multiverse, mvCtx()); return <Btn label="Weekly arc: open the letter" accessibilityLabel={readinessAccessibilityLabel('Open the letter on', r.subject, r.state, r.reward, r.detail, 'already complete this week')} color={VIOLET} onPress={() => mv(arcStep(multiverse, mvCtx(), 'Open the letter'))} />; })()}
          {(() => { const r = arcReadiness(multiverse, mvCtx()); return <Btn label="Weekly arc: answer with a build" accessibilityLabel={readinessAccessibilityLabel('Answer with a build on', r.subject, r.state, r.reward, r.detail, 'already complete this week')} color={MAGENTA} onPress={() => mv(arcStep(multiverse, mvCtx(), 'Answer with a build'))} />; })()}
          {(() => { const r = mercyInvokeReadiness(multiverse, mvCtx()); return <Btn label="Invoke streak mercy freeze" accessibilityLabel={readinessAccessibilityLabel('Invoke', r.subject, r.state, r.reward, r.detail, 'already invoked today')} color={CYAN} onPress={() => mv(useMercyFreeze(multiverse, mvCtx()))} />; })()}
          {(() => { const r = mercyEarnReadiness(multiverse, mvCtx()); return <Btn label="Earn mercy freeze by activity" accessibilityLabel={readinessAccessibilityLabel('Earn', r.subject, r.state, r.reward, r.detail)} color={EMERALD} onPress={() => mv(earnMercy(multiverse, mvCtx()))} />; })()}
        </View>
        <View style={styles.btnRow}>
          {(() => { const r = codexReadiness(multiverse, mvCtx()); return <Btn label="Claim codex completion reward" accessibilityLabel={claimAccessibilityLabel(r.subject, r.state, r.reward, r.detail)} color={GOLD} onPress={() => mv(claimCodex(multiverse, mvCtx()))} />; })()}
          {(() => { const r = craftQuestReadiness(multiverse, mvCtx()); return <Btn label="Claim crafting chain quest" accessibilityLabel={claimAccessibilityLabel(r.subject, r.state, r.reward, r.detail)} color={EMERALD} onPress={() => mv(claimCraftQuest(multiverse, mvCtx()))} />; })()}
          {(() => { const r = synergyQuestReadiness(multiverse, deckSynergies(deck).length); return <Btn label="Claim card synergy quest" accessibilityLabel={claimAccessibilityLabel(r.subject, r.state, r.reward, r.detail)} color={VIOLET} onPress={() => mv(claimSynergyQuest(multiverse, mvCtx(), deckSynergies(deck).length))} />; })()}
        </View>
        <View style={styles.btnRow}>{BOSS_EXT.map((b) => <Btn key={b.id} label={`${multiverse.bossExt.cleared.includes(b.id) ? '[cleared] ' : ''}Boss: ${b.name} (${b.needWins} wins)`} accessibilityLabel={multiverse.bossExt.cleared.includes(b.id) ? unavailableActionAccessibilityLabel(b.name, 'already cleared; the ladder remembers') : wins >= b.needWins ? subjectActionAccessibilityLabel('Challenge', b.name, `${b.needWins} profile wins needed, you hold ${wins}; plus ${b.reward} E Points once`) : unavailableActionAccessibilityLabel(b.name, `needs ${b.needWins} profile wins, you hold ${wins}`)} color={MAGENTA} onPress={() => mv(challengeBossExt(multiverse, mvCtx(), b.id))} />)}</View>
        <View style={styles.btnRow}>{QUEST_BRANCH_ROADS.map((road) => { const r = questBranchReadiness(multiverse, road); return <Btn key={road} label={`Branching quest: ${road}`} accessibilityLabel={readinessAccessibilityLabel(multiverse.questBranch.choice ? 'Take' : 'Choose', r.subject, r.state, r.reward, r.detail, 'already complete')} color={GOLD} onPress={() => mv(questBranchStep(multiverse, mvCtx(), road))} />; })}</View>
        {(() => { const r = questBranchReadiness(multiverse, 'Take the next fork'); return <Btn label="Branching quest: take the next fork" accessibilityLabel={readinessAccessibilityLabel('Take', r.subject, r.state, r.reward, r.detail, 'already complete')} color={CYAN} onPress={() => mv(questBranchStep(multiverse, mvCtx(), 'Take the next fork'))} />; })()}
      </Card>
      </View>)}
      {subTab === 'Tools' && (<View>
      <Card title="LOCAL PROFILES; ON THIS DEVICE" accent={EMERALD} anchor="profiles">
        <Text style={styles.note}>Up to {MAX_PROFILES} named profiles, each with its own E Points, collection, deck, skills and ENET ledger, persisted on this device and carried in your save export. Local only; no server account, no password, no cloud sync. Switching snapshots the profile you leave first.</Text>
        {registry.profiles.map((pr) => (
          <View key={pr.id} style={styles.block}>
            <Row left={`${pr.id === registry.activeId ? '[ACTIVE] ' : ''}${pr.name}`} right={pr.id === registry.activeId ? `${points.toLocaleString()} E Points` : `${typeof pr.save.points === 'number' ? pr.save.points.toLocaleString() : FRESH_START_POINTS} E Points saved`} color={pr.id === registry.activeId ? GOLD : MUTED} />
            {pr.id !== registry.activeId ? (
              <View style={styles.btnRow}>
                {(() => { const r = switchProfileReadiness(registry, pr.id); return <Btn label={`Switch to ${pr.name}`} accessibilityLabel={readinessAccessibilityLabel('Switch to', r.subject, r.state, undefined, r.detail, 'already active')} color={EMERALD} onPress={() => switchLocalProfile(pr.id)} />; })()}
                {(() => { const r = deleteProfileReadiness(registry, pr.id, { confirmRequired: confirmDestructive, armed: confirmDeleteId === pr.id }); return <Btn label={confirmDeleteId === pr.id ? `Tap again to confirm delete ${pr.name}` : `Delete ${pr.name}`} accessibilityLabel={readinessAccessibilityLabel('Delete', r.subject, r.state, undefined, r.detail)} color={MAGENTA} onPress={() => { if (normalizeSettings(loadNamedJson(SETTINGS_FILE)).confirmDestructive && confirmDeleteId !== pr.id) { setConfirmDeleteId(pr.id); setMsg(`Deleting ${pr.name} removes its saved progress from this device. Tap delete again to confirm.`); return; } setConfirmDeleteId(''); deleteLocalProfile(pr.id); }} />; })()}
              </View>
            ) : null}
          </View>
        ))}
        {(() => { const r = textInputReadiness({ name: 'New profile name, or new name for active profile', value: profileName, maxChars: MAX_PROFILE_NAME, blankStanding: 'blank, type a name first', commit: 'the Create profile and Rename buttons below read slots, duplicates and the full standing; typing alone creates and renames nothing', guidance: 'Type a new profile name or a new name for the active profile; both buttons below speak their exact standing before you tap.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={profileName} onChangeText={setProfileName} placeholder="New profile name, or new name for active profile" placeholderTextColor={MUTED} style={styles.saveInput} />; })()}
        <View style={styles.btnRow}>
          {(() => { const r = createProfileReadiness(registry, profileName); return <Btn label="Create profile and switch" accessibilityLabel={readinessAccessibilityLabel('Create', r.subject, r.state, undefined, r.detail)} color={EMERALD} onPress={createLocalProfile} />; })()}
          {(() => { const r = renameProfileReadiness(registry, profileName); return <Btn label="Rename active profile" accessibilityLabel={readinessAccessibilityLabel('Rename', r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={renameActiveProfile} />; })()}
        </View>
      </Card>
      <Card title="E RAINBOW; RECOMMENDED WALLET" accent={MAGENTA} anchor="erainbow">
        <Row left={RECOMMENDED_BADGE} right={erainbow.watchAddress ? shortAddress(erainbow.watchAddress) : 'not linked'} color={GOLD} />
        <Text style={styles.note}>{NO_CUSTODY_NOTE}</Text>
        <Row left="Growth Vault mirror" right={erainbow.watchAddress ? 'read-only linked; open E Rainbow for live vault' : 'link address to mirror'} color={CYAN} />
        <Row left="Fee discount tier" right={`${feeTier(points).name}; ${feeTier(points).discountPct}% off; effective ${effectiveFeePct(points)}%`} color={EMERALD} />
        <Row left="Speculation credits" right={`${erainbow.specCredits}; claim in E Rainbow, no value promised`} color={VIOLET} />
        <Text style={styles.note}>Fee discount tiers: {FEE_DISCOUNT_TIERS.map((t) => `${t.name} ${t.minPoints.toLocaleString()}+ pts, ${t.discountPct}% off`).join('; ')}. Treasury-funded and capped; base Growth Fee {BASE_GROWTH_FEE_PCT}% only when opted in.</Text>
        <Row left="Next fee tier" right={feeTier(points).next ? `${feeTier(points).next?.name}; ${feeTier(points).pointsToNext.toLocaleString()} E Points to ${feeTier(points).next?.discountPct}% off` : 'top tier reached'} color={CYAN} />
        <Text style={styles.note}>Speculation credit rates, anti-wash daily cap {SPEC_DAILY_CAP}: pack {SPEC_RATES.pack}, battle win {SPEC_RATES.battleWin}, quest {SPEC_RATES.quest}, hub order {SPEC_RATES.hubOrder}, ENET intent {SPEC_RATES.enetIntent}. Credits may be worth zero; claim only inside E Rainbow.</Text>
        <Row left="ENET intent status" right={`${enetQuotedTotal(enet)} ENET quoted; ${reservedTotal(enet).toLocaleString()} pts reserved; not deployed`} color={CYAN} />
        <View style={styles.btnRow}>
          {(() => { const r = openERainbowRouteReadiness('home', erainbow.watchAddress); return <Btn label="Open E Rainbow" accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={MAGENTA} onPress={() => openERainbow('home')} />; })()}
          {(() => { const r = externalERainbowPageReadiness('install'); return <Btn label="Install / releases" accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={GOLD} onPress={() => Linking.openURL(ERAINBOW_INSTALL_URL).catch(() => setMsg(`E Rainbow install page did not open on this device; the address is ${ERAINBOW_INSTALL_URL}. Nothing was sent or signed.`))} />; })()}
        </View>
        <View style={styles.btnRow}>
          {(() => { const r = openERainbowRouteReadiness('burner-setup', erainbow.watchAddress); return <Btn label="Burner setup guide" accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={EMERALD} onPress={() => openERainbow('burner-setup')} />; })()}
          {(() => { const r = openERainbowRouteReadiness('growth-vault', erainbow.watchAddress); return <Btn label="Growth Vault" accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={() => openERainbow('growth-vault')} />; })()}
        </View>
        <View style={styles.btnRow}>
          {(() => { const r = openERainbowRouteReadiness('swap', erainbow.watchAddress); return <Btn label="Swap in E Rainbow" accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={GOLD} onPress={() => openERainbow('swap')} />; })()}
          {(() => { const r = openERainbowRouteReadiness('airdrops', erainbow.watchAddress); return <Btn label="Airdrop board" accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={EMERALD} onPress={() => openERainbow('airdrops')} />; })()}
          {(() => { const r = openERainbowRouteReadiness('enet', erainbow.watchAddress); return <Btn label="ENET in E Rainbow" accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={() => openERainbow('enet')} />; })()}
        </View>
        <View style={styles.btnRow}>
          {(() => { const r = openERainbowRouteReadiness('heartbeat', erainbow.watchAddress); return <Btn label="Heartbeat mirror" accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={MAGENTA} onPress={() => openERainbow('heartbeat')} />; })()}
          {(() => { const r = openERainbowRouteReadiness('quest-proof', erainbow.watchAddress); return <Btn label="Quest proof in E Rainbow" accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={VIOLET} onPress={() => openERainbow('quest-proof')} />; })()}
          {(() => { const r = externalERainbowPageReadiness('repo'); return <Btn label="E Rainbow source repo" accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={MUTED} onPress={() => Linking.openURL(ERAINBOW_REPO_URL).catch(() => setMsg(`E Rainbow source repo did not open on this device; the address is ${ERAINBOW_REPO_URL}. Nothing was sent or signed.`))} />; })()}
        </View>
        <Text style={styles.note}>Every route opens E Rainbow for your own review and signature; if the app is not installed the official release page opens instead. The hub never signs.</Text>
        {(() => { const r = addressInputReadiness({ name: 'Paste public 0x address only; never seed or key', value: watchInput, hexChars: WATCH_ADDRESS_HEX_CHARS, seedWords: SEED_SHAPED_MIN_WORDS, keyHexChars: PRIVATE_KEY_HEX_CHARS, blankStanding: 'nothing pasted yet', validStanding: erainbow.watchAddress ? 'a valid address replaces the linked one only when you tap Link' : 'no address is linked yet, this would be the first link', commit: 'the Link read-only address button below reads the full standing and does the linking; pasting alone links, stores and sends nothing', guidance: 'Paste only the public 0x address; never a seed phrase or private key; the hub stores only the public address on this device when you tap Link.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={watchInput} onChangeText={setWatchInput} placeholder="Paste public 0x address only; never seed or key" placeholderTextColor={MUTED} style={styles.saveInput} />; })()}
        {(() => { const r = linkWatchAddressReadiness(erainbow, watchInput); return <Btn label="Link read-only address" accessibilityLabel={readinessAccessibilityLabel('Link', r.subject, r.state, undefined, r.detail)} color={GOLD} onPress={linkWatch} />; })()}
        <Text style={styles.note}>Airdrop board sync; empty burner only, no token promised:</Text>
        {AIRDROP_BOARD.map((a) => <Row key={a.rank} left={`${a.rank}. ${a.name}; ${a.network}`} right={a.note} color={CYAN} />)}
        {ERAINBOW_QUESTS.map((q) => (
          <View key={q.id} style={styles.block}>
            <Row left={q.name} right={erainbow.questsClaimed.includes(q.id) ? 'CLAIMED' : `+${q.rewardPoints} pts; +${q.rewardSpec} spec`} color={erainbow.questsClaimed.includes(q.id) ? GOLD : CYAN} />
            <Text style={styles.note}>{q.note}</Text>
            <View style={styles.btnRow}>
              {(() => { const r = openERainbowRouteReadiness(q.route, erainbow.watchAddress, `quest route for ${q.name} in E Rainbow outside the hub`); return <Btn label={`Open quest route; ${q.name}`} accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={() => openERainbow(q.route)} />; })()}
              {!erainbow.questsClaimed.includes(q.id) ? (() => { const r = claimERainbowQuestReadiness(erainbow, q.id); return <Btn label={`Claim; ${q.name}`} accessibilityLabel={claimAccessibilityLabel(r.subject, r.state, r.reward, r.detail)} color={MAGENTA} onPress={() => claimERainbowQuest(q.id)} />; })() : null}
            </View>
          </View>
        ))}
      </Card>
      <Card title="DEVICE PERKS; HOUSE LANE OPT-IN" accent={CYAN} anchor="device-perks">
        <Text style={styles.note}>Your phone may unlock more than you think, only if you opt in. This house lane stores coarse buckets on this device for this local profile: maker bucket, tier bucket, self-selected carrier, self-selected plan. It never reads IMEI, IMSI, ICCID, phone number, SIM serial, location, or carrier account, and asks for no dangerous permission. Sponsor offers {PERKS_FEATURE_FLAGS.sponsorOffersEnabled ? 'on' : 'off'}; prize pool {PERKS_FEATURE_FLAGS.prizePoolEnabled ? 'on' : 'off'}; house perks are cosmetic, quest, and education only.</Text>
        <Row left="Status" right={perkProfile.optedIn ? `opted in; ${perkProfile.oemBucket} / ${perkProfile.tierBucket} / ${perkProfile.carrierBucket} / ${perkProfile.planBucket}` : 'not opted in'} color={perkProfile.optedIn ? EMERALD : MUTED} />
        <Row left="Cohort reporting floor" right={`minimum ${MIN_COHORT}; this device alone reports below-minimum-cohort`} color={CYAN} />
        <Text style={styles.note}>Aggregate cohort view of your coarse buckets: {aggregatePerkCohorts([perkProfile.oemBucket, perkProfile.tierBucket, perkProfile.carrierBucket, perkProfile.planBucket]).map((c) => `${c.bucket}: ${c.count}`).join('; ')}. Counts under ${MIN_COHORT} are never reported as numbers.</Text>
        <Row left="Fairness invariant" right={`PvP +${perkFairnessInvariant().pvpPowerDelta}; fee +${perkFairnessInvariant().feeRateDeltaPct}%; yield +${perkFairnessInvariant().yieldDeltaPct}%; prize odds +${perkFairnessInvariant().prizeOddsDelta}; custody +${perkFairnessInvariant().custodyTierDelta}`} color={GOLD} />
        <Text style={styles.note}>Carrier bucket, self-selected:</Text>
        <View style={styles.btnRow}>{CARRIER_OPTIONS.map((o) => <Btn key={o.id} label={`${perkCarrier === o.id ? '[x] ' : ''}${o.label}`} accessibilityLabel={selectedOptionAccessibilityLabel('Carrier bucket, self-selected', o.label, perkCarrier === o.id)} color={perkCarrier === o.id ? GOLD : MUTED} onPress={() => setPerkCarrier(o.id)} />)}</View>
        <Text style={styles.note}>Plan bucket, self-selected:</Text>
        <View style={styles.btnRow}>{PLAN_OPTIONS.map((o) => <Btn key={o.id} label={`${perkPlan === o.id ? '[x] ' : ''}${o.label}`} accessibilityLabel={selectedOptionAccessibilityLabel('Plan bucket, self-selected', o.label, perkPlan === o.id)} color={perkPlan === o.id ? GOLD : MUTED} onPress={() => setPerkPlan(o.id)} />)}</View>
        {!perkProfile.optedIn ? (() => { const constants = Platform.constants as { Manufacturer?: string; Brand?: string; Model?: string }; const r = optInPerksReadiness(perkProfile, perkCarrier, perkPlan, oemBucketFromManufacturer(constants.Manufacturer ?? constants.Brand ?? ''), tierBucketFromSdkAndModel(typeof Platform.Version === 'number' ? Platform.Version : 0, constants.Model ?? ''), new Date().toISOString()); return <Btn label="Opt in to house-lane perks" accessibilityLabel={readinessAccessibilityLabel('Opt in to', r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={enrollPerks} />; })() : (
          <View>
            <View style={styles.btnRow}>
              {(() => { const r = savePerkBucketsReadiness(perkProfile, perkCarrier, perkPlan, new Date().toISOString()); return <Btn label={canChangeBuckets(perkProfile, new Date().toISOString()) ? 'Save carrier/plan buckets' : 'Bucket change cooling down'} accessibilityLabel={readinessAccessibilityLabel('Save', r.subject, r.state, undefined, r.detail)} color={GOLD} onPress={savePerkBuckets} />; })()}
              {(() => { const r = deletePerkProfileReadiness(perkProfile); return <Btn label="Delete perk profile" accessibilityLabel={readinessAccessibilityLabel('Delete', r.subject, r.state, undefined, r.detail)} color={MAGENTA} onPress={revokePerks} />; })()}
            </View>
            {listHousePerks(perkProfile, new Date().toISOString()).map((perk) => (
              <View key={perk.id} style={styles.block}>
                <Row left={perk.name} right={perkProfile.claimedPerkIds.includes(perk.id) ? 'CLAIMED' : perk.kind} color={perkProfile.claimedPerkIds.includes(perk.id) ? GOLD : CYAN} />
                <Text style={styles.note}>{perk.terms}</Text>
                {!perkProfile.claimedPerkIds.includes(perk.id) ? <Btn label={`Claim; ${perk.name}`} accessibilityLabel={claimAccessibilityLabel(perk.name, 'ready', undefined, `${perk.kind} house perk, claim once; ${perk.terms}`)} color={CYAN} onPress={() => claimPerk(perk.id)} /> : null}
              </View>
            ))}
          </View>
        )}
      </Card>
      <Card title="AI COACH; LOCAL ENGINE" accent={VIOLET} anchor="ai-coach">
        <Row left="Coach state" right={coachLocked ? 'LOCKED; scored play active' : 'open; before/after play'} color={coachLocked ? MAGENTA : EMERALD} />
        <Row left="Next real-data move" right={coachRecommendation.title} color={GOLD} />
        <Text style={styles.note}>{coachRecommendation.detail}</Text>
        <Text style={styles.note}>Allowed tools: read, explain, draft, recommend. Forbidden: play, farm, claim, enter drawings, trade, approve allowances, control WalletConnect, sign, create accounts. Never paste a seed phrase or private key. Coach runs locally on device from authored lessons and your save; no invented prices, balances, winners, or progress.</Text>
        {(() => { const r = textInputReadiness({ name: 'Ask the AI coach for an explanation or next legitimate step', value: coachInput, locked: coachLocked, lockedStanding: 'locked during scored play, finish the run yourself and review opens after play', blankState: 'ready', blankStanding: `blank asks the default question, ${COACH_DEFAULT_QUESTION}`, commit: 'the Ask coach button below reads the full standing and does the asking; typing alone asks, plays, claims and trades nothing', guidance: 'Type a question for a local explanation or next legitimate step; never paste a seed phrase or private key.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} accessibilityState={{ disabled: r.disabled }} value={coachInput} onChangeText={setCoachInput} placeholder={coachLocked ? 'Locked during scored play' : 'Ask for explanation or next legitimate step'} placeholderTextColor={MUTED} editable={!coachLocked} style={styles.saveInput} />; })()}
        {(() => { const r = askCoachReadiness(coachInput, coachLocked, coachRecommendation.title); return <Btn label={coachLocked ? 'Coach locked; finish run yourself' : 'Ask coach'} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={coachLocked ? MUTED : VIOLET} onPress={askCoach} />; })()}
        <Text style={styles.note}>{coachNote}</Text>
        <Row left="Lessons completed" right={`${completedLessons.length} of ${LESSON_BANK.length}; saved per profile`} color={CYAN} />
        <Text style={styles.note}>Study plan next: {studyPlan(completedLessons, STUDY_PLAN_COUNT).map((l) => l.title).join('; ') || 'all lessons complete; review any lesson below'}.</Text>
        {LESSON_BANK.map((lesson) => (
          <View key={lesson.id} style={styles.block}>
            <Row left={lesson.title} right={completedLessons.includes(lesson.id) ? 'COMPLETED' : 'open'} color={completedLessons.includes(lesson.id) ? EMERALD : GOLD} />
            <Text style={styles.note}>{lesson.body} Next step: {lesson.nextStep}</Text>
            {(() => { const r = lessonToggleReadiness(completedLessons, lesson.id); return <Btn label={completedLessons.includes(lesson.id) ? `Reopen lesson; ${lesson.title}` : `Mark lesson complete; ${lesson.title}`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={completedLessons.includes(lesson.id) ? MUTED : EMERALD} onPress={() => setCompletedLessons(completedLessons.includes(lesson.id) ? completedLessons.filter((id) => id !== lesson.id) : [...completedLessons, lesson.id])} />; })()}
          </View>
        ))}
      </Card>
      <Card title="VERDAURA HEARTBEAT; READ-ONLY MIRROR" accent={MAGENTA} anchor="heartbeat">
        <Row left="Pulse state" right={heartbeat ? `${displayState(heartbeat, Date.now())}; ${heartbeat.bpm} BPM${isStale(heartbeat, Date.now()) ? '; STALE, reads quiet' : ''}` : 'quiet; no state loaded'} color={heartbeat && !isStale(heartbeat, Date.now()) ? EMERALD : MUTED} />
        {heartbeat ? <Text style={styles.note}>{heartbeat.iso}; HRV {heartbeat.hrvMs} ms; beat every {heartbeat.beatIntervalS.toFixed(2)}s. Lanes: {Object.entries(heartbeat.lanes).map(([k, v]) => `${k} ${v}`).join('; ') || 'none reported'}. {heartbeat.note}</Text> : null}
        <Text style={styles.note}>{heartbeatNote}</Text>
        {(() => { const r = textInputReadiness({ name: 'Paste heartbeat.json contents', value: heartbeatInput, blankStanding: 'nothing pasted yet, the pulse reads quiet until a state loads', commit: 'the Load heartbeat state button below parses the paste and reads the full standing; pasting alone loads and clears nothing', guidance: 'Paste the full heartbeat.json contents; the button below speaks bpm, freshness and what a bad paste clears before you tap.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={heartbeatInput} onChangeText={setHeartbeatInput} placeholder="Paste heartbeat.json contents" placeholderTextColor={MUTED} multiline style={styles.saveInput} />; })()}
        <View style={styles.btnRow}>
          {(() => { const r = loadHeartbeatReadiness(heartbeatInput, heartbeat !== null, Date.now()); return <Btn label="Load heartbeat state" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={MAGENTA} onPress={() => { try { const parsed = parseHeartbeat(JSON.parse(heartbeatInput)); if (!parsed) { setHeartbeat(null); setHeartbeatNote('That JSON is not a valid heartbeat state; nothing was displayed as a pulse. Check the file and paste again.'); return; } setHeartbeat(parsed); setHeartbeatNote(isStale(parsed, Date.now()) ? `State loaded but older than ${HEARTBEAT_STALE_MINUTES} minutes; display settles to quiet until a fresh beat arrives.` : 'Fresh heartbeat state loaded read-only. The hub displays it; it never invents or alters a pulse.'); } catch { setHeartbeat(null); setHeartbeatNote('That text is not valid JSON; nothing was displayed as a pulse.'); } }} />; })()}
          {(() => { const r = openERainbowRouteReadiness('heartbeat', erainbow.watchAddress); return <Btn label="Open heartbeat in E Rainbow" accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={() => openERainbow('heartbeat')} />; })()}
        </View>
      </Card>
      <MarketPanel title="LIVE MARKET; POWERS PROOF BOARD + INSIGHTS" refreshKey={props.refreshKey} onQuotes={setLiveQuotes} />
      <Card title="WATCHLIST PROOF BOARD; TRIGGER DISTANCE, DATED LEVELS" accent={GOLD}>
        {(() => { const board = watchlistBoardSummary(new Date().toISOString()); return (<View>
          <Row left="Snapshot" right={`${board.snapshotId}; printed ${board.updatedIso}`} color={CYAN} />
          <Row left="Age and staleness" right={`${board.ageLabel}; ${board.stale ? 'STALE, refresh before briefing use' : 'fresh'}`} color={board.stale ? MAGENTA : EMERALD} accessibilityLabel={`Age and staleness; snapshot ${board.ageSpokenLabel}; ${board.stale ? 'STALE, refresh before briefing use' : 'fresh'}`} />
          <Row left="Board fingerprint" right={board.fingerprint} color={GOLD} />
          <Text style={styles.note}>{board.disclosure}</Text>
        </View>); })()}
        {WATCHLIST_PICKS.map((pick) => { const live = liveBySymbol.get(pick.symbol); const ev = evaluateTrigger(pick, live ? live.priceUsd : pick.snapshotPrice); const nowIso = new Date().toISOString(); const ageLabel = pickSnapshotAgeLabel(pick, nowIso); const note = `${live ? `Live $${live.priceUsd} (CoinGecko, print ${live.updatedIso}); distance on the live print. ` : 'No live print in hand; distance on the dated snapshot. '}Snapshot ${pick.snapshotPrice} printed ${pick.snapshotAtIso}, ${ageLabel} (${pick.source}). Trigger ${pick.triggerKind} ${pick.trigger}; stop ${pick.stop}; targets ${pick.target1} / ${pick.target2}; reward to risk ${ev.riskReward1.toFixed(2)} / ${ev.riskReward2.toFixed(2)}. ${ev.detail} Risk: ${pick.riskNote}`; return (
          <View key={pick.symbol} style={styles.block}>
            <Row left={`${pick.rank}. ${pick.symbol}; ${pick.chain} ${pick.route}`} right={`${ev.status}; ${ev.distanceToTriggerPct.toFixed(2)}% to trigger`} color={ev.status === 'triggered' ? EMERALD : CYAN} />
            <Text style={styles.note} accessibilityLabel={note.replace(ageLabel, pickSnapshotAgeSpokenLabel(pick, nowIso))}>{note}</Text>
          </View>
        ); })}
      </Card>
      <Card title="AI INVESTMENT INSIGHTS; LOCAL ENGINE" accent={VIOLET} anchor="insights">
        {(() => { const board = investmentInsightBoard(new Date().toISOString(), livePrices); return (<View>
          <Text style={styles.note}>{board.headline}</Text>
          <Row left="Paper book" right={`equity $${board.paperBook.equityUsd.toFixed(2)}; working capital $${board.paperBook.workingCapitalUsd.toFixed(2)}; floor $${board.paperBook.cashFloorUsd.toFixed(2)}`} color={CYAN} />
          {board.watchlist.map((i) => { const note = `${i.explanation} Invalidation: ${i.invalidation} Next: ${i.nextCheck} Data printed ${i.dataAtIso}, ${i.dataAgeLabel} (${i.source})${i.stale ? '; STALE' : ''}.`; return (<View key={i.symbol} style={styles.block}>
            <Row left={`${i.symbol}; ${i.stance}`} right={`score ${i.score}/100; trigger ${i.distanceToTriggerPct?.toFixed(2)}%`} color={i.stale ? MAGENTA : GOLD} />
            <Text style={styles.note} accessibilityLabel={note.replace(i.dataAgeLabel, i.dataAgeSpokenLabel)}>{note}</Text>
          </View>); })}
          {board.paper.map((i) => { const note = `${i.explanation} Next: ${i.nextCheck} Paper mark printed ${i.dataAtIso}, ${i.dataAgeLabel}${i.stale ? '; STALE' : ''}.`; return (<View key={i.symbol} style={styles.block}>
            <Row left={`${i.symbol} paper; ${i.stance}`} right={`score ${i.score}/100; stop ${i.distanceToStopPct.toFixed(2)}%`} color={CYAN} />
            <Text style={styles.note} accessibilityLabel={note.replace(i.dataAgeLabel, i.dataAgeSpokenLabel)}>{note}</Text>
          </View>); })}
          <Text style={styles.note}>{board.disclosure}</Text>
          {(() => { const r = textInputReadiness({ name: 'Ask about a symbol or the top setups', value: insightInput, blankState: 'ready', blankStanding: 'blank asks for the top conditional setups', commit: 'the Ask investment insights button below reads the full standing and does the asking; typing alone trades, signs and sends nothing', guidance: 'Type a symbol or ask for the top setups; educational only, no trigger no trade.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={insightInput} onChangeText={setInsightInput} placeholder="Ask about a symbol or the top setups" placeholderTextColor={MUTED} style={styles.saveInput} />; })()}
          {(() => { const r = askInvestmentInsightsReadiness(insightInput, board, Object.keys(livePrices).length); return <Btn label="Ask investment insights" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={GOLD} onPress={() => setInsightNote(investmentInsightReply(insightInput, new Date().toISOString(), livePrices))} />; })()}
          <Text style={styles.note}>{insightNote}</Text>
          {(() => { const r = openERainbowRouteReadiness('e-ai-investments', erainbow.watchAddress); return <Btn label="Open E AI Smart Investments Assistant in E Rainbow" accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={VIOLET} onPress={() => openERainbow('e-ai-investments')} />; })()}
        </View>); })()}
      </Card>
      <Card title="CLAIMABLES RADAR; READ-ONLY" accent={EMERALD} anchor="claimables">
        <Text style={styles.note}>{radarNote}</Text>
        {(() => { const r = addressInputReadiness({ name: 'Paste public 0x address only; never seed or key', value: radarAddress, hexChars: RADAR_ADDRESS_HEX_CHARS, seedWords: RADAR_SEED_SHAPED_MIN_WORDS, keyHexChars: RADAR_PRIVATE_KEY_HEX_CHARS, blankStanding: 'nothing pasted yet, nothing is scanned', validStanding: 'the radar scan is read-only across the registered checkers', commit: 'the Scan claimables radar button below reads the full standing and does the scanning; pasting alone scans, claims and sends nothing', guidance: 'Paste only the public 0x address; never a seed phrase or private key; unknown reads unknown, never zero.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={radarAddress} onChangeText={setRadarAddress} placeholder="Paste public 0x address only; never seed or key" placeholderTextColor={MUTED} style={styles.saveInput} />; })()}
        {(() => { const r = scanClaimablesReadiness(radarAddress, CLAIM_CHECKERS, radarResults.length); return <Btn label="Scan claimables radar" accessibilityLabel={readinessAccessibilityLabel('Scan', r.subject, r.state, undefined, r.detail)} color={EMERALD} onPress={async () => { const scan = await scanClaimables(radarAddress); if (!scan.ok) { setRadarResults([]); setRadarNote(scan.error); return; } setRadarResults(scan.results); setRadarNote(radarSummary(scan.results).headline + ' ' + radarSummary(scan.results).disclosure); }} />; })()}
        {CLAIM_CHECKERS.map((checker) => { const result = radarResults.find((r) => r.checkerId === checker.id); return (
          <View key={checker.id} style={styles.block}>
            <Row left={checker.name} right={result ? result.status.toUpperCase() : 'not scanned'} color={result?.status === 'claimable' ? GOLD : CYAN} />
            <Text style={styles.note}>{checker.note} Official route: {checker.url} (verified {checker.verifiedAtIso}). Ranked expiry: {rankClaimablesRadar([{ id: checker.id, name: checker.name, chainId: checker.chainId, expiresAt: '', officialUrl: checker.url }], new Date().toISOString())[0].status}; unknown expiry is never shown as open or expired.{result ? ` ${result.detail} Next: ${result.nextAction}` : ''}</Text>
            {(() => { const r = openOfficialCheckerReadiness(checker, result?.status); return <Btn label={`Open official checker; ${checker.name}`} accessibilityLabel={readinessAccessibilityLabel('Open', r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={() => Linking.openURL(checker.url).catch(() => setRadarNote('Official checker did not open; verify the domain yourself before connecting any wallet, empty burner only.'))} />; })()}
          </View>
        ); })}
      </Card>
      <Card title="QUEST PASSPORT; UNSIGNED PROOF" accent={GOLD} anchor="quest-passport">
        <Text style={styles.note}>Proof a real claimed E Rainbow quest to your linked public address. The hub creates an unsigned intent with a one-time nonce and {QUEST_PROOF_EXPIRY_MINUTES}-minute expiry, verifies it locally, then opens E Rainbow for your review. The hub never signs, claims, trades, or moves funds; AI cannot claim for you. No ENET transfer, yield, prize odds, or game power is promised.</Text>
        <Row left="Linked public address" right={erainbow.watchAddress ? shortAddress(erainbow.watchAddress) : 'not linked; link above first'} color={erainbow.watchAddress ? EMERALD : MAGENTA} />
        <Row left="Claimed E Rainbow quests" right={`${passportClaimedQuests.length} of ${ERAINBOW_QUESTS.length}; completion score ${passportScorePct}%`} color={CYAN} />
        <Row left="Scored run" right={scoredRunActive ? 'ACTIVE; proof creation blocked until play finishes' : 'none active'} color={scoredRunActive ? MAGENTA : EMERALD} />
        {passportClaimedQuests.length ? (
          <View>
            <Text style={styles.note}>Quest to proof, claimed quests only:</Text>
            <View style={styles.btnRow}>{passportClaimedQuests.map((q) => <Btn key={q.id} label={`${passportQuest?.id === q.id ? '[x] ' : ''}${q.name}`} accessibilityLabel={selectedOptionAccessibilityLabel('Quest to proof, claimed quests only', q.name, passportQuest?.id === q.id)} color={passportQuest?.id === q.id ? GOLD : MUTED} onPress={() => setPassportQuestId(q.id)} />)}</View>
          </View>
        ) : (() => { const empty = questPassportEmptyCopy(passportClaimedQuests.length, ERAINBOW_QUESTS.length, !!erainbow.watchAddress); return <EmptyState title={empty.title} detail={empty.detail} accent={GOLD} announce />; })()}
        <Btn label={`AI coach assisted this quest; ${passportAiAssisted ? 'declared yes' : 'declared no'}`} accessibilityLabel={`AI coach assisted this quest; currently declared ${passportAiAssisted ? 'yes' : 'no'}; tap to declare ${passportAiAssisted ? 'no' : 'yes'}`} color={passportAiAssisted ? VIOLET : MUTED} onPress={() => setPassportAiAssisted(!passportAiAssisted)} />
        {(() => { const r = questProofReadiness({ watchAddress: erainbow.watchAddress, questName: passportQuest?.name ?? null, claimedCount: passportClaimedQuests.length, totalQuests: ERAINBOW_QUESTS.length, scorePct: passportScorePct, aiAssisted: passportAiAssisted, scoredRunActive, hasStandingIntent: !!passportIntent }); return <Btn label={scoredRunActive ? 'Proof blocked during scored run' : 'Create unsigned proof; open E Rainbow'} accessibilityLabel={readinessAccessibilityLabel('Create', r.subject, r.state, undefined, r.detail)} color={scoredRunActive ? MUTED : GOLD} onPress={createPassportProof} />; })()}
        {passportIntent ? (
          <View>
            <Row left="Intent quest / lesson" right={`${passportIntent.questId} / ${passportIntent.lessonId}`} color={GOLD} />
            <Row left="Intent score / AI assisted" right={`${passportIntent.scorePct}% / ${passportIntent.aiAssisted ? 'yes' : 'no'}`} color={CYAN} />
            <Row left="Intent nonce" right={passportIntent.nonce} color={VIOLET} />
            <Row left="Intent expires" right={passportIntent.expiresAt} color={MAGENTA} />
            <Text style={styles.note}>{passportIntent.disclosure}</Text>
          </View>
        ) : null}
        <Text style={styles.note}>{passportNote}</Text>
      </Card>
      <Card title="HAGERSTOWN BUILDER QUESTS; REAL WORLD, ONCE EACH" accent={EMERALD} anchor="builder-quests">
        <Text style={styles.note}>Local builder quests pay bounded E Points once per profile. Quiz and check-in quests claim by your explicit attestation below; photo-review quests stay gated until a human reviews evidence, and the app never fakes that review. E Points are in-app only, no cash value, no prize odds change. Your attestation tap is saved on this device, so closing the app before claiming does not lose it; the claim still pays once.</Text>
        <Row left="Builder quests claimed" right={`${builderClaimed.length} of ${BUILDER_QUESTS.length}`} color={CYAN} />
        {BUILDER_QUESTS.map((q) => {
          const done = builderClaimed.includes(q.id);
          const gated = builderQuestClaimRoute(q) === 'human-review-gated';
          return (
            <View key={q.id} style={styles.block}>
              <Row left={`${q.name}; +${q.epoints} E Points`} right={done ? 'CLAIMED' : gated ? 'human review gated' : 'attest in app'} color={done ? EMERALD : gated ? MAGENTA : GOLD} />
              <Text style={styles.note}>{q.action}. Evidence; {q.evidence}.</Text>
              {!done && !gated ? <Btn label={builderAttest[q.id] ? `[x] I did this; ${q.name}` : `I did this; attest ${q.name}`} accessibilityLabel={selectedOptionAccessibilityLabel(`I did this attestation for ${q.name}`, builderAttest[q.id] ? 'attested' : 'not attested', !!builderAttest[q.id])} color={builderAttest[q.id] ? GOLD : MUTED} onPress={() => setBuilderAttest({ ...builderAttest, [q.id]: !builderAttest[q.id] })} /> : null}
              {!done ? <Btn label={gated ? `${q.name}; photo review not in app yet` : `Claim ${q.name}; +${q.epoints} E Points`} accessibilityLabel={gated ? claimAccessibilityLabel(q.name, 'incomplete', undefined, 'photo review gated, human review not in app yet') : claimAccessibilityLabel(q.name, builderAttest[q.id] ? 'ready' : 'incomplete', q.epoints, builderAttest[q.id] ? 'attested, once per profile' : 'attest I did this first')} color={gated ? MUTED : EMERALD} onPress={() => claimBuilder(q.id)} /> : null}
            </View>
          );
        })}
      </Card>
      <Card title="GROWTH VAULT COMPANION; EXACT FEE MATH" accent={VIOLET} anchor="growth-vault">
        <Text style={styles.note}>Preview the E Rainbow Growth Fee before you ever sign anything there. Opt-in only, default 0 percent; when on, {BASE_GROWTH_FEE_PCT} percent on unstable swaps and buys only, split {GROWTH_FEE_OPS_SHARE_PCT} percent ops and {GROWTH_FEE_VAULT_SHARE_PCT} percent your growth vault. Stable-to-stable, transfers, receives and holds are fee-free. This card calculates only; it cannot swap, sign, or move funds.</Text>
        {(() => { const r = numberInputReadiness({ name: 'Swap amount in USD to preview', value: vaultAmount, parse: 'float', unit: 'dollars', minExclusive: 0, validStanding: () => vaultOptIn && !vaultStable ? `preview only, the Growth Fee opt-in is on at ${BASE_GROWTH_FEE_PCT} percent split ${GROWTH_FEE_OPS_SHARE_PCT} percent ops and ${GROWTH_FEE_VAULT_SHARE_PCT} percent your growth vault, lock ${vaultLock} days` : `preview only, fee reads zero while ${vaultStable ? 'the swap is stable-to-stable' : 'the Growth Fee opt-in is off, the default'}, lock ${vaultLock} days`, commit: 'the quote below updates as you type and nothing is swapped, signed or sent from this field', guidance: 'Type a swap amount in dollars to preview the exact fee math; opt-in only, default zero percent, you sign your own action in E Rainbow.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={vaultAmount} onChangeText={setVaultAmount} placeholder="Swap amount in USD to preview" placeholderTextColor={MUTED} keyboardType="numeric" style={styles.saveInput} />; })()}
        <View style={styles.btnRow}>
          <Btn label={vaultOptIn ? '[x] Growth Fee opt-in ON' : 'Growth Fee opt-in OFF; default'} accessibilityLabel={selectedOptionAccessibilityLabel('Growth Fee opt-in preview', vaultOptIn ? 'on' : 'off, the default', vaultOptIn)} color={vaultOptIn ? GOLD : MUTED} onPress={() => setVaultOptIn(!vaultOptIn)} />
          <Btn label={vaultStable ? '[x] Stable-to-stable; fee-free' : 'Unstable swap or buy'} accessibilityLabel={selectedOptionAccessibilityLabel('Swap kind preview', vaultStable ? 'stable-to-stable, fee-free' : 'unstable swap or buy', vaultStable)} color={vaultStable ? EMERALD : MUTED} onPress={() => setVaultStable(!vaultStable)} />
        </View>
        <View style={styles.btnRow}>{VAULT_LOCK_DAYS.map((d) => <Btn key={d} label={`${vaultLock === d ? '[x] ' : ''}Lock ${d}d`} accessibilityLabel={selectedOptionAccessibilityLabel('Growth Vault lock preview', `${d} days`, vaultLock === d)} color={vaultLock === d ? GOLD : MUTED} onPress={() => setVaultLock(d)} />)}</View>
        {(() => { const amt = parseFloat(vaultAmount); const r = quoteGrowthVault(Number.isNaN(amt) ? 0 : amt, vaultOptIn, vaultLock, vaultStable); if (!r.ok) return <Text style={styles.note}>{r.error}</Text>; const q = r.quote; return (<View>
          <Row left="Fee rate" right={`${q.feePct.toFixed(2)}%; $${q.feeAmount.toFixed(4)} on $${amt.toFixed(2)}`} color={q.feePct ? GOLD : EMERALD} />
          <Row left="Split; ops / your vault" right={`$${q.opsAmount.toFixed(4)} / $${q.vaultAmount.toFixed(4)}`} color={CYAN} />
          <Row left="Net swapped" right={`$${q.netSwapped.toFixed(4)}`} color={GOLD} />
          <Row left={`Early exit before ${q.lockDays}d`} right={`${q.earlyExitPenaltyPct}% penalty; $${vaultEarlyExitValue(q.vaultAmount, q.vaultAmount, 0, q.lockDays).toFixed(4)} of vault principal at par`} color={MAGENTA} />
          <Text style={styles.note}>{q.disclosure}</Text>
        </View>); })()}
      </Card>
      <Card title="CREATOR AND SPONSOR DRAFT STUDIO; VALIDATE ONLY" accent={MAGENTA} anchor="creator-studio">
        <Text style={styles.note}>Draft a creator drop or sponsor quest and validate it on this device. Nothing publishes, lists, or promises rewards from here; publishing needs a connected payment or marketplace account, a signed sponsor agreement, a funded pool, and your signature.</Text>
        {(() => { const r = textInputReadiness({ name: 'Drop title', value: dropTitle, minChars: DROP_TITLE_MIN_CHARS, blankStanding: `blank, needs at least ${DROP_TITLE_MIN_CHARS} characters`, commit: 'the Validate and Share drop draft buttons below read every bound and the publish gate; typing alone publishes and lists nothing', guidance: 'Type the drop title; validation is on this device only and publishing stays behind its account and signature gate.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={dropTitle} onChangeText={setDropTitle} placeholder="Drop title" placeholderTextColor={MUTED} style={styles.saveInput} />; })()}
        {(() => { const r = numberInputReadiness({ name: `Supply; ${DROP_SUPPLY_MIN} to ${DROP_SUPPLY_MAX.toLocaleString()}`, value: dropSupply, parse: 'int', unit: 'copies', min: DROP_SUPPLY_MIN, max: DROP_SUPPLY_MAX, commit: 'the Validate and Share drop draft buttons below read every bound and the publish gate; typing alone publishes and lists nothing', guidance: 'Type the whole-number supply inside the spoken bounds; validation is on this device only.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={dropSupply} onChangeText={setDropSupply} placeholder={`Supply; 1 to ${DROP_SUPPLY_MAX.toLocaleString()}`} placeholderTextColor={MUTED} keyboardType="numeric" style={styles.saveInput} />; })()}
        {(() => { const r = numberInputReadiness({ name: 'Price USD; 0 for free', value: dropPrice, parse: 'float', unit: 'dollars', min: 0, blankState: 'ready', blankStanding: 'blank reads as 0 dollars, a free drop', commit: 'the Validate and Share drop draft buttons below read every bound and the publish gate; typing alone publishes, lists and charges nothing', guidance: 'Type the price in dollars, or leave it blank for free; the price cannot read negative.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={dropPrice} onChangeText={setDropPrice} placeholder="Price USD; 0 for free" placeholderTextColor={MUTED} keyboardType="numeric" style={styles.saveInput} />; })()}
        {(() => { const r = numberInputReadiness({ name: `Royalty percent; 0 to ${DROP_ROYALTY_MAX_PCT}`, value: dropRoyalty, parse: 'float', unit: 'percent', min: 0, max: DROP_ROYALTY_MAX_PCT, blankState: 'ready', blankStanding: 'blank reads as 0 percent royalty', commit: 'the Validate and Share drop draft buttons below read every bound and the publish gate; typing alone publishes and lists nothing', guidance: 'Type the royalty percent inside the spoken bounds, or leave it blank for zero.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={dropRoyalty} onChangeText={setDropRoyalty} placeholder={`Royalty percent; 0 to ${DROP_ROYALTY_MAX_PCT}`} placeholderTextColor={MUTED} keyboardType="numeric" style={styles.saveInput} />; })()}
        {(() => { const draft = { title: dropTitle, supply: parseInt(dropSupply, 10) || 0, priceUsd: parseFloat(dropPrice) || 0, royaltyPct: parseFloat(dropRoyalty) || 0 }; const r = validateDropDraftReadiness(draft); return <Btn label="Validate drop draft" accessibilityLabel={readinessAccessibilityLabel('Validate', r.subject, r.state, undefined, r.detail)} color={GOLD} onPress={() => { const v = validateDropDraft(draft); setDropNote(v.ok ? v.publishGate : v.error); }} />; })()}
        <Text style={styles.note}>{dropNote}</Text>
        {(() => { const draft = { title: dropTitle, supply: parseInt(dropSupply, 10) || 0, priceUsd: parseFloat(dropPrice) || 0, royaltyPct: parseFloat(dropRoyalty) || 0 }; const r = shareDropDraftReadiness(draft); return <Btn label="Share drop draft packet" accessibilityLabel={readinessAccessibilityLabel('Share', r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={() => Share.share({ title: 'E Network creator drop draft', message: dropDraftShareText(draft) }).catch(() => setDropNote('Share sheet did not open; the draft stays on this device and nothing was published.'))} />; })()}
        {(() => { const r = textInputReadiness({ name: 'Sponsor name', value: sponsorName, blankStanding: 'blank, a sponsor name is required', commit: 'the Validate and Share sponsor quest buttons below read the labelled-sponsored gate, pool and quest count with the full standing; typing alone launches and promises nothing', guidance: 'Type the sponsor name; launch stays behind the signed agreement and funded pool gate.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={sponsorName} onChangeText={setSponsorName} placeholder="Sponsor name" placeholderTextColor={MUTED} style={styles.saveInput} />; })()}
        {(() => { const r = numberInputReadiness({ name: 'Funded reward pool USD', value: sponsorPool, parse: 'float', unit: 'dollars', minExclusive: 0, commit: 'the Validate and Share sponsor quest buttons below read the labelled-sponsored gate with the full standing; typing alone funds, launches and promises nothing', guidance: 'Type the funded reward pool in dollars; a quest can promise rewards only against a funded pool.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={sponsorPool} onChangeText={setSponsorPool} placeholder="Funded reward pool USD" placeholderTextColor={MUTED} keyboardType="numeric" style={styles.saveInput} />; })()}
        {(() => { const r = numberInputReadiness({ name: 'Quest count', value: sponsorQuests, parse: 'int', unit: 'quests', min: SPONSOR_QUEST_COUNT_MIN, commit: 'the Validate and Share sponsor quest buttons below read the labelled-sponsored gate with the full standing; typing alone launches and promises nothing', guidance: 'Type the whole-number quest count, at least the spoken floor.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={sponsorQuests} onChangeText={setSponsorQuests} placeholder="Quest count" placeholderTextColor={MUTED} keyboardType="numeric" style={styles.saveInput} />; })()}
        <Btn label={sponsorLabelled ? '[x] Labelled sponsored' : 'Labelled sponsored; required'} accessibilityLabel={selectedOptionAccessibilityLabel('Sponsor draft disclosure', sponsorLabelled ? 'labelled sponsored' : 'not labelled yet, required', sponsorLabelled)} color={sponsorLabelled ? GOLD : MUTED} onPress={() => setSponsorLabelled(!sponsorLabelled)} />
        {(() => { const draft = { sponsorName, rewardPoolUsd: parseFloat(sponsorPool) || 0, questCount: parseInt(sponsorQuests, 10) || 0, labelledSponsored: sponsorLabelled }; const r = validateSponsorDraftReadiness(draft); return <Btn label="Validate sponsor quest draft" accessibilityLabel={readinessAccessibilityLabel('Validate', r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={() => { const v = validateSponsorQuestDraft(draft); setSponsorNote(v.ok ? v.publishGate : v.error); }} />; })()}
        <Text style={styles.note}>{sponsorNote}</Text>
        {(() => { const draft = { sponsorName, rewardPoolUsd: parseFloat(sponsorPool) || 0, questCount: parseInt(sponsorQuests, 10) || 0, labelledSponsored: sponsorLabelled }; const r = shareSponsorDraftReadiness(draft); return <Btn label="Share sponsor draft packet" accessibilityLabel={readinessAccessibilityLabel('Share', r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={() => Share.share({ title: 'E Network sponsor quest draft', message: sponsorDraftShareText(draft) }).catch(() => setSponsorNote('Share sheet did not open; the draft stays on this device and no sponsor was contacted.'))} />; })()}
      </Card>
      <Card title="DAPP CATALOG; BUILT VS GATED, STATED PLAINLY" accent={CYAN} anchor="dapp-catalog">
        <Text style={styles.note}>Every E Network dapp surface in one honest list. Implemented means real code on this device or in E Rainbow; gated means an external account, payment, sponsor, deployment, or signature gate still stands. No entry changes prize odds, pays yield, or lets AI sign, claim, trade, or play for you.</Text>
        {DAPP_CATALOG.map((d) => { const entry: Record<string, string> = { 'quest-passport': 'E School Tools lane, Quest Passport card above', 'growth-vault-companion': 'E School Growth Vault Companion card', 'watchlist-proof-board': 'Watchlist tab board and proof grader', 'device-perk-lanes': 'E School Device Perks card', 'ai-study-coach': 'E School AI Coach card and lesson bank', 'local-builder-quests': 'E School Builder Quests card', 'enet-intent-ledger': 'E School ENET ledger card; deployment gated', 'claimables-radar': 'E School Claimables Radar card', 'creator-drop-studio': 'E School Draft Studio; publish gated', 'sponsor-quest-market': 'E School Draft Studio; sponsor gated' }; return (
          <View key={d.id} style={styles.block}>
            <Row left={`${d.name}; ${d.surface}`} right={d.status === 'implemented' ? 'IMPLEMENTED' : 'GATED'} color={d.status === 'implemented' ? EMERALD : MAGENTA} />
            <Text style={styles.note}>Entry point: {entry[d.id] ?? 'E School'}; signing {d.signing}; pay-to-win delta {d.payToWinDelta}; yield promise none.</Text>
          </View>
        ); })}
      </Card>
      <Card title="ENET ORDER INTENTS; LOCAL LEDGER" accent={CYAN} anchor="enet-ledger">
        <Row left={RECOMMENDED_BADGE} right="sign in E Rainbow when ENET deploys" color={MAGENTA} />
        <Row left="ENET deployed" right={ENET_DEPLOYED ? 'yes' : 'no; intents reserve points only'} color={ENET_DEPLOYED ? EMERALD : MAGENTA} />
        <Text style={styles.note}>{ENET_GATE_NOTE}</Text>
        <Row left="Spendable E Points" right={points.toLocaleString()} color={GOLD} />
        <Row left="Reserved in intents" right={`${reservedTotal(enet).toLocaleString()} pts; ${enetQuotedTotal(enet)} ENET quoted`} color={CYAN} />
        {(() => { const r = numberInputReadiness({ name: `E Points to reserve; multiple of ${POINTS_PER_ENET.toLocaleString()}`, value: enetInput, parse: 'int', unit: 'E Points', min: POINTS_PER_ENET, multipleOf: POINTS_PER_ENET, balance: points, validStanding: (n) => `reserves ${n.toLocaleString()} E Points for ${n / POINTS_PER_ENET} ENET quoted at ${POINTS_PER_ENET.toLocaleString()} points per ENET, and ENET is not deployed`, commit: 'the Reserve entered amount button below reads the full standing and does the reserving; typing alone reserves and spends nothing', guidance: 'Type a whole multiple of the spoken step, inside your spendable balance; intents are local ledger entries, not deployed token.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={enetInput} onChangeText={setEnetInput} placeholder={`E Points to reserve; multiple of ${POINTS_PER_ENET.toLocaleString()}`} placeholderTextColor={MUTED} keyboardType="numeric" style={styles.saveInput} />; })()}
        {(() => { const pts = parseInt(enetInput, 10); const q = quoteEnet(Number.isNaN(pts) ? 0 : pts, points); return <Text style={styles.note}>{q.ok ? `Quote; ${q.points.toLocaleString()} E Points reserve ${q.enet} ENET quoted at ${POINTS_PER_ENET.toLocaleString()} per ENET. Points leave your spendable balance now and return only if you cancel before deployment.` : q.error}</Text>; })()}
        <View style={styles.btnRow}>
          {(() => { const r = reserveEnetReadiness(POINTS_PER_ENET, points, enet); return <Btn label={`Reserve ${POINTS_PER_ENET.toLocaleString()} pts; 1 ENET`} accessibilityLabel={readinessAccessibilityLabel('Reserve', r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={() => reserveEnet(POINTS_PER_ENET)} />; })()}
          {(() => { const r = reserveEnetReadiness(parseInt(enetInput, 10) || 0, points, enet); return <Btn label="Reserve entered amount" accessibilityLabel={readinessAccessibilityLabel('Reserve', r.subject, r.state, undefined, r.detail)} color={GOLD} onPress={() => reserveEnet(parseInt(enetInput, 10) || 0)} />; })()}
        </View>
        {enet.intents.slice().reverse().map((intent) => (
          <View key={intent.id} style={styles.block}>
            <Row left={`${intent.id}; ${intent.enetQuoted} ENET quoted`} right={intent.status === 'reserved_awaiting_deployment' ? `${intent.pointsReserved.toLocaleString()} pts reserved` : 'cancelled; released'} color={intent.status === 'reserved_awaiting_deployment' ? CYAN : MUTED} />
            <Text style={styles.note}>{intent.history[intent.history.length - 1]?.note}</Text>
            {intent.status === 'reserved_awaiting_deployment' ? (() => { const r = cancelEnetReadiness(enet, intent.id, points); return <Btn label={`Cancel ${intent.id}; release points`} accessibilityLabel={readinessAccessibilityLabel('Cancel', r.subject, r.state, undefined, r.detail)} color={MAGENTA} onPress={() => cancelEnet(intent.id)} />; })() : null}
          </View>
        ))}
        {enet.ledger.length ? <Text style={styles.note}>Ledger; {enet.ledger.slice(-5).reverse().map((e) => `${e.kind} ${e.pointsDelta > 0 ? '+' : ''}${e.pointsDelta.toLocaleString()} (${e.intentId})`).join('; ')}. Full ledger persists in your save.</Text> : (() => { const empty = enetLedgerEmptyCopy(points); return <EmptyState title={empty.title} detail={empty.detail} accent={CYAN} announce />; })()}
      </Card>
      <Card title="SAVE EXPORT AND IMPORT; ON DEVICE ONLY" accent={CYAN} anchor="save-transfer">
        <Text style={styles.note}>Your progress and local profiles live only on this device; no server account and no cloud. Export a save code before switching phones or reinstalling (for example when the Play Store build replaces this sideload build), then import it there. The code is your progress; anyone with it can import it, so store it somewhere private. The code carries {saveContentsLine(exportContents)} across {registry.profiles.length} local profile{registry.profiles.length === 1 ? '' : 's'}; settings, shop cart and orders, and rewards state live in separate on-device files and are not in the code.</Text>
        {(() => { const r = exportSaveReadiness(registry.profiles.length, points, !!exportCode, exportContents); return <Btn label="Export save code" accessibilityLabel={readinessAccessibilityLabel('Export', r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={exportSave} />; })()}
        {exportCode ? <Text selectable style={styles.saveCode}>{exportCode}</Text> : null}
        {recovery ? (<View>
          <Row left="Pre-import recovery copy" right={`${recovery.profileCount} profile${recovery.profileCount === 1 ? '' : 's'} preserved`} color={CYAN} />
          <Text style={styles.note}>Standing on this device only{recoveryMeta ? `; ${recoveryMetadataLine(recoveryMeta)}` : ''}; it carries {saveContentsLine(recovery)}. Restoring swaps it with the standing save, so neither is lost. Deleting a profile deletes this copy with it, and uninstalling the app loses it.</Text>
          {(() => { const r = restoreRecoveryReadiness(recovery, points, recoveryMeta); return <Btn label="Restore pre-import recovery copy" accessibilityLabel={readinessAccessibilityLabel('Restore', r.subject, r.state, undefined, r.detail)} color={GOLD} onPress={restoreRecovery} />; })()}
        </View>) : <Text style={styles.note}>No pre-import recovery copy stands yet; confirming an import preserves the save it replaces here first.</Text>}
        {quarantine ? (<View>
          <Row left="Corrupt-save quarantine" right={`${quarantine.slots.length} bounded cop${quarantine.slots.length === 1 ? 'y' : 'ies'} preserved`} color={MAGENTA} />
          <Text style={styles.note}>{quarantineLine(quarantine)}.</Text>
        </View>) : <Text style={styles.note}>No corrupt-save quarantine stands; if the save or its backup ever corrupts, recovery quarantines the corrupt copy here, bounded, before healing from the backup, and the next import preserves it.</Text>}
        {(() => { const r = textInputReadiness({ name: 'Paste a save code here to import', value: importCode, blankStanding: 'nothing pasted yet', commit: 'the Check import code button below verifies version and checksum only and changes nothing; overwriting waits for your separate confirm tap, and pasting alone imports nothing', guidance: 'Paste a full exported save code; anyone holding the code holds the progress, so keep it close.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={importCode} onChangeText={setImportCode} placeholder="Paste a save code here to import" placeholderTextColor={MUTED} multiline style={styles.saveInput} />; })()}
        {(() => { const r = checkImportReadiness(importCode, !!pendingImport); return <Btn label="Check import code" accessibilityLabel={readinessAccessibilityLabel('Check', r.subject, r.state, undefined, r.detail)} color={GOLD} onPress={checkImport} />; })()}
        {pendingImport ? (() => { const sum = summarizeSave(pendingImport.payload); const contents = summarizeSaveContents(pendingImport.payload); const pxp = (pendingImport.payload.xp ?? {}) as Record<string, number>; const lvl = SKILLS.reduce((t, skill) => t + levelFromXp(pxp[skill] ?? 0), 0); return (<View>
          <Row left="Imported E Points" right={String(sum.points)} color={GOLD} />
          <Row left="Imported collection" right={`${sum.collection} cards; deck ${sum.deckSize}`} color={VIOLET} />
          <Row left="Imported total level" right={String(lvl)} color={EMERALD} />
          <Row left="Exported" right={pendingImport.legacy ? 'legacy raw save' : pendingImport.exportedAt.slice(0, 10)} color={CYAN} />
          <Text style={styles.note}>The imported save carries {saveContentsLine(contents)} across {contents.profileCount} local profile{contents.profileCount === 1 ? '' : 's'}. Confirming first preserves the current save as the named pre-import recovery copy on this device, replacing any older recovery copy, then replaces the progress on this device with the imported save; restore the recovery copy above to swap back. The recovery copy is lost if the app is uninstalled, so an exported code is still the copy that survives a reinstall.</Text>
          {(() => { const r = confirmImportReadiness(pendingImport, points, registry.profiles.length, quarantine); return <Btn label="Confirm overwrite with imported save" accessibilityLabel={readinessAccessibilityLabel('Confirm', r.subject, r.state, undefined, r.detail)} color={MAGENTA} onPress={confirmImport} />; })()}
          {(() => { const r = cancelImportReadiness(pendingImport); return <Btn label="Cancel import" accessibilityLabel={readinessAccessibilityLabel('Cancel', r.subject, r.state, undefined, r.detail)} color={MUTED} onPress={() => { setPendingImport(null); setMsg('Import cancelled; current progress untouched.'); }} />; })()}
        </View>); })() : null}
      </Card>
      </View>)}
      {subTab === 'Daily' && (<View>
      <Card title="DAILY CHECKLIST; TODAY IN ONE VIEW" accent={EMERALD} anchor="daily-checklist">
        <Row left="Daily login" right={loginOfferNow.claimable ? `READY; claim +${loginOfferNow.reward}${loginOfferNow.comeback ? ` +${loginOfferNow.comeback} comeback` : ''}` : `done; streak ${login.streak}d`} color={loginOfferNow.claimable ? GOLD : EMERALD} />
        <Row left="Knowledge quiz" right={quizDay === dayKey() ? `done; ${buff || quiz.buff}` : quizAttemptState(quizAttempts, dayKey()).locked ? 'locked today; attempts used, new quiz tomorrow' : `ready; ${quizAttemptState(quizAttempts, dayKey()).left} of ${QUIZ_MAX_ATTEMPTS} attempts left, question ${quizSeen.length + 1} of ${QUIZ_BANK.length}`} color={quizDay === dayKey() ? EMERALD : quizAttemptState(quizAttempts, dayKey()).locked ? MUTED : GOLD} />
        <Row left="Featured today" right={`${featured.monster.name}; ${featured.fish.name}; ${featured.resource.name}; ${featured.realm}`} color={CYAN} />
        <Row left="Daily expedition" right={(() => { const cur = expeditionNow; return cur.claimedDay === cur.day ? 'claimed today' : expeditionComplete(cur) ? `READY to claim +${expeditionDef(cur).reward}` : `${expeditionDef(cur).name}; step ${cur.step + 1}/${expeditionDef(cur).steps.length}`; })()} color={MAGENTA} />
        <Row left="Daily bounty" right={`${bountyForDay().name}; ${Math.min(bountyProgress(metrics, bountySnap), bountyForDay().target)} / ${bountyForDay().target}${claimedBounties.includes(bountyClaimKey()) ? '; claimed' : ''}`} color={GOLD} />
        <Row left="Dungeon delve" right={(() => { const cur = dungeonNow; const def = dungeonById(cur.activeId); return def ? `${def.name}; floor ${cur.floor + 1} / ${def.floors.length}` : `${cur.clearedToday.length} / ${DUNGEONS.length} chains cleared today; ${cur.firstClears.length} / ${DUNGEONS.length} first clears`; })()} color={MAGENTA} />
        <Row left="Weekly event" right={`${eventForDate().name}; ${Math.min(eventProgress(metrics, eventSnap), eventForDate().target)} / ${eventForDate().target}${claimedEvents.includes(eventClaimKey()) ? '; claimed' : ''}; next ${nextEvent().name}`} color={CYAN} />
        {dailyGoals.map((g) => (<View key={`check-${g.id}`}><Row left={`Daily goal; ${g.name}`} right={claimedGoals.includes(g.claimKey) ? 'CLAIMED' : `${g.current} / ${g.target}; ${g.percent}%`} color={g.complete ? GOLD : MUTED} /><Bar pct={g.percent} color={EMERALD} /></View>))}
        <Text style={styles.note}>Login claims in its card below in this Daily lane; quiz claims in the Play lane (ESC); featured bonuses apply automatically. Checklist resets by calendar day.</Text>
        {(() => { const rc = returnCircuit(login); return (<View>
          <Row left={`Return Circuit; tomorrow ${rc.tomorrowKey}`} right={`login day ${rc.nextStreak}; +${rc.nextLoginReward} E Points if streak continues`} color={MAGENTA} />
          <Row left="Tomorrow featured" right={`${rc.featuredMonster}; ${rc.featuredFish}; ${rc.featuredRealm}`} color={CYAN} />
          <Row left="Tomorrow bounty and expedition" right={`${rc.bountyName} +${rc.bountyReward}; ${rc.expeditionName} +${rc.expeditionReward}`} color={GOLD} />
          <Text style={styles.note}>Preview only; no new payout and no pressure timer. Miss a day and the capped comeback bonus applies instead of the streak figure.</Text>
        </View>); })()}
      </Card>
      <Card title="DAILY EXPEDITION AND WEEKLY EVENT" accent={MAGENTA}>
        {(() => { const cur = expeditionNow; const def = expeditionDef(cur); const done = expeditionComplete(cur); const claimedToday = cur.claimedDay === cur.day; return (<View>
          <Row left={`Featured expedition; ${def.name}`} right={claimedToday ? 'CLAIMED TODAY' : done ? `READY; claim +${def.reward}` : `step ${cur.step + 1} / ${def.steps.length}`} color={done ? GOLD : MAGENTA} />
          {def.steps.map((st, i) => (<View key={`${def.id}-${i}`}><Row left={`${i < cur.step ? '[DONE] ' : i === cur.step ? '[NOW] ' : ''}${st.label}`} right={i < cur.step ? 'done' : i === cur.step ? `${cur.progress} / ${st.target}` : `0 / ${st.target}`} color={i < cur.step ? EMERALD : i === cur.step ? GOLD : MUTED} /><Bar pct={i < cur.step ? 100 : i === cur.step ? progressPct(cur.progress, st.target) : 0} color={MAGENTA} /></View>))}
          <Text style={styles.note}>Steps advance only in order, through real actions in both games (fish, gather, hunt, craft, quiz, battle). Featured expedition rotates deterministically by date; reward pays once per day, bounded {def.reward} E Points. Completed expeditions {counts.expeditions ?? 0}.</Text>
          <Btn label={claimedToday ? 'Expedition claimed today' : `Claim expedition; ${def.reward} E Points`} accessibilityLabel={claimAccessibilityLabel(`${def.name} expedition`, claimedToday ? 'claimed' : done ? 'ready' : 'incomplete', def.reward, claimedToday ? 'claimed today, new expedition tomorrow' : `step ${Math.min(cur.step + 1, def.steps.length)} of ${def.steps.length}`)} color={MAGENTA} onPress={claimExpeditionReward} />
        </View>); })()}
        {(() => { const ev = eventForDate(); const prog = Math.min(eventProgress(metrics, eventSnap), ev.target); const claimedEv = claimedEvents.includes(eventClaimKey()); return (<View>
          <Row left={`Weekly event; ${ev.name} (${periodKey('weekly')})`} right={claimedEv ? 'CLAIMED THIS WEEK' : `${prog} / ${ev.target}; +${ev.reward}`} color={prog >= ev.target ? GOLD : CYAN} />
          <Bar pct={progressPct(prog, ev.target)} color={CYAN} />
          <Text style={styles.note}>{ev.theme} Goal counts only this week from a snapshot. Next event; {nextEvent().name}. Rotation is deterministic by calendar week ({EVENTS.length} events), claim once per event week. Events claimed {counts.events ?? 0}.</Text>
          <Btn label={claimedEv ? 'Event claimed this week' : `Claim event; ${ev.reward} E Points`} accessibilityLabel={claimAccessibilityLabel(`${ev.name} weekly event`, claimedEv ? 'claimed' : prog >= ev.target ? 'ready' : 'incomplete', ev.reward, `${prog} of ${ev.target} this week`)} color={CYAN} onPress={claimEvent} />
        </View>); })()}
      </Card>
      <Card title="DAILY BOUNTY AND SHARED PROJECT HALL" accent={GOLD}>
        {(() => { const b = bountyForDay(); const prog = Math.min(bountyProgress(metrics, bountySnap), b.target); const doneB = claimedBounties.includes(bountyClaimKey()); return (<View>
          <Row left={`Bounty; ${b.name}`} right={doneB ? 'CLAIMED TODAY' : `${prog} / ${b.target}; +${b.reward}`} color={prog >= b.target ? GOLD : CYAN} />
          <Bar pct={progressPct(prog, b.target)} color={GOLD} />
          <Text style={styles.note}>{b.hint} Bounty rotates deterministically by date ({BOUNTIES.length} bounties), counts only today from a snapshot, pays once per day. Bounties claimed {counts.bounties ?? 0}.</Text>
          <Btn label={doneB ? 'Bounty claimed today' : `Claim bounty; ${b.reward} E Points`} accessibilityLabel={claimAccessibilityLabel(`${b.name} daily bounty`, doneB ? 'claimed' : prog >= b.target ? 'ready' : 'incomplete', b.reward, `${prog} of ${b.target} today`)} color={GOLD} onPress={claimBounty} />
        </View>); })()}
        {(() => { const nt = nextProjectTier(project); return (<View>
          <Row left="Shared project hall" right={nt ? `${project.points} / ${nt.points} points; next ${nt.title} +${nt.reward}` : `${project.points} points; all tiers claimed`} color={EMERALD} />
          <Bar pct={nt ? progressPct(project.points, nt.points) : 100} color={EMERALD} />
          <Text style={styles.note}>Contribute ESC resources from inventory as a sink ({PROJECT_CONTRIBUTION_STEP} units of your most abundant item per tap, cap {PROJECT_CONTRIBUTION_CAP} per action). Tiers {PROJECT_TIERS.map((t) => `${t.points} pts = +${t.reward} ${t.title}`).join('; ')}, each claimed once. Contributed {project.contributed} units total. Local hall; alliance halls arrive with accounts and backend, never faked.</Text>
          <View style={styles.btnRow}>
            <Btn label={`Contribute ${PROJECT_CONTRIBUTION_STEP} resources`} accessibilityLabel={`Contribute ${PROJECT_CONTRIBUTION_STEP} units of your most abundant ESC resource to the shared project hall; consumed as a sink, cap ${PROJECT_CONTRIBUTION_CAP} per action`} color={EMERALD} onPress={contributeToProject} />
            <Btn label="Claim project tier" accessibilityLabel={claimAccessibilityLabel(nt ? `${nt.title} project hall tier` : 'project hall tiers', !nt ? 'claimed' : project.points >= nt.points ? 'ready' : 'incomplete', nt?.reward, nt ? `${project.points} of ${nt.points} hall points` : 'all tiers claimed')} color={GOLD} onPress={claimProject} />
          </View>
        </View>); })()}
      </Card>
      <Card title="NEXT UNLOCKS; NEAREST FIRST" accent={CYAN}>
        <Row left="Next total-level tier" right={nextThreshold(metrics.totalLevel, TOTAL_LEVEL_THRESHOLDS) ? `${metrics.totalLevel} / ${nextThreshold(metrics.totalLevel, TOTAL_LEVEL_THRESHOLDS)} total levels` : 'max tier reached'} color={CYAN} />
        <Row left="Next recipe unlock" right={nextRecipe ? `${nextRecipe.r.name}; ${nextRecipe.r.skill} ${nextRecipe.have} / ${nextRecipe.lvl}` : `all ${RECIPES.length} recipes unlocked`} color={VIOLET} />
        <Row left="Next boss first clear" right={nextBoss ? `${nextBoss.name}; ${BOSS_TIERS[bossTierOf(MONSTERS.indexOf(nextBoss))]}; once-only +${bossFirstClearReward(MONSTERS.indexOf(nextBoss))}` : `all ${MONSTERS.length} bosses cleared`} color={MAGENTA} />
        <Row left="Next companion" right={nextCompanion ? `${nextCompanion.name}; ${nextCompanion.unlockPoints} pts + 1 ${nextCompanion.unlockItem}` : `all ${COMPANIONS.length} companions joined`} color={EMERALD} />
        <Row left="Next collection reward" right={nextCollection ? `${nextCollection.name}; at ${nextCollection.kind === 'fish' ? fishPct : collection.percent}% of ${nextCollection.pct}%; +${nextCollection.reward}` : 'all collection milestones claimed or ready below'} color={GOLD} />
        <Row left="Next dungeon in chain" right={(() => { const cur = dungeonNow; const next = DUNGEONS.find((d) => !cur.firstClears.includes(d.id)); return next ? `${next.name}; Attack ${next.attackLevel}, entry 1 ${next.keyItem}, first clear +${next.firstClearReward}` : `all ${DUNGEONS.length} dungeons first-cleared; daily chains remain`; })()} color={MAGENTA} />
        <Row left="Pity guarantee" right={`${pity} / ${PITY_LIMIT} packs since Legendary+`} color={MAGENTA} />
        <Bar pct={progressPct(pity, PITY_LIMIT)} color={MAGENTA} />
      </Card>
      <Card title="PROFILE; BOTH GAMES AT A GLANCE" accent={GOLD}>
        <Row left="Total skill level" right={`${metrics.totalLevel} / ${MAX_TOTAL_LEVEL}; ${totalTier(metrics.totalLevel).name}`} />
        <Row left="Highest title" right={(() => { const top = [...SKILLS].sort((a, b) => levelFromXp(xp[b] ?? 0) - levelFromXp(xp[a] ?? 0))[0]; return skillTitle(top, levelFromXp(xp[top] ?? 0)); })()} color={VIOLET} />
        <Row left="Achievements claimed" right={`${claimedAchievements.length} / ${achievementStatus(metrics).length}`} color={CYAN} />
        <Row left="Card codex" right={`${collection.have} / ${collection.total}; ${collection.percent}%`} color={VIOLET} />
        <Bar pct={collection.percent} color={VIOLET} />
        <Row left="Fish codex" right={`${FISH_SPECIES.filter((f) => (fishLog[f.name] ?? 0) > 0).length} / ${FISH_SPECIES.length}; ${fishPct}%; milestone ${collectionMilestone(FISH_SPECIES.filter((f) => (fishLog[f.name] ?? 0) > 0).length, FISH_SPECIES.length)}%`} color={EMERALD} />
        <Bar pct={fishPct} color={EMERALD} />
        <Row left="Companion / awakening / boss ladder" right={`${activeCompanion ? `${COMPANIONS.find((c) => c.id === activeCompanion)?.name} lvl ${companions[activeCompanion] ?? 0}` : 'no companion active'}; ${Object.values(cardAwaken).reduce((a, b) => a + b, 0)} awakenings; ${claimedBoss.length} / ${MONSTERS.length} first clears`} color={CYAN} />
        <Row left="Resource codex owned" right={`${ALL_RESOURCES.filter((r) => (inv[r.name] ?? 0) + (bank[r.name] ?? 0) > 0).length} / ${ALL_RESOURCES.length}`} color={CYAN} />
        <Row left="Foils / sets claimed" right={`${Object.values(foils).reduce((a, b) => a + b, 0)} foils; ${claimedSets.length} / ${CARD_SETS.length} sets`} color={MAGENTA} />
        <Row left="Streaks" right={`login ${streakStatus(login.lastDay, login.streak).count}d (${streakStatus(login.lastDay, login.streak).state}); battle ${battleStreak} (best ${bestStreak}); monster ${escStreak}; daily goals ${streakStatus(goalStreak.lastDay, goalStreak.count).count}d (${streakStatus(goalStreak.lastDay, goalStreak.count).state})`} color={GOLD} />
        <Row left="Recipes unlocked" right={`${recipesUnlocked(xp)} / ${RECIPES.length} by skill level`} color={EMERALD} />
        <Row left="Dungeon delves" right={`${dungeonNow.completions} chains complete; ${dungeonNow.floorsCleared} floors; ${dungeonNow.firstClears.length} / ${DUNGEONS.length} first clears`} color={MAGENTA} />
      </Card>
      <Card title="DAILY LOGIN AND FEATURED ROTATION" accent={MAGENTA}>
        <Row left="Login streak" right={loginOfferNow.claimable ? `claim day ${loginOfferNow.streak}; +${loginOfferNow.reward}${loginOfferNow.comeback ? ` + ${loginOfferNow.comeback} comeback` : ''} E Points` : `claimed today; streak ${login.streak}`} color={MAGENTA} />
        <Text style={styles.note}>Bounded {LOGIN_REWARDS.length}-day cycle {LOGIN_REWARDS[0]} to {LOGIN_REWARDS[LOGIN_REWARDS.length - 1]} E Points, then repeats; comeback bonus capped at {LOGIN_COMEBACK_CAP} after {LOGIN_COMEBACK_MIN_GAP_DAYS}+ days away. No purchase, no pressure timer beyond the calendar day.</Text>
        <Btn label={loginOfferNow.claimable ? 'Claim daily login' : 'Daily login claimed'} accessibilityLabel={claimAccessibilityLabel('daily login', loginOfferNow.claimable ? 'ready' : 'claimed', loginOfferNow.claimable ? loginOfferNow.reward + loginOfferNow.comeback : undefined, loginOfferNow.claimable ? `day ${loginOfferNow.streak} streak${loginOfferNow.comeback ? `, includes ${loginOfferNow.comeback} comeback bonus` : ''}` : `streak ${login.streak} days, come back tomorrow`)} color={MAGENTA} onPress={claimLogin} />
        <Row left="Featured monster" right={`${featured.monster.name}; +${FEATURED_BONUS.monsterRewardPct}% reward`} color={GOLD} />
        <Row left="Featured fish" right={`${featured.fish.name}; +${FEATURED_BONUS.fishXpPct}% xp when caught`} color={EMERALD} />
        <Row left="Featured resource" right={`${featured.resource.name}; +${FEATURED_BONUS.resourceExtra} when gathered`} color={CYAN} />
        <Row left="Featured card realm" right={`${featured.realm}; +${FEATURED_BONUS.realmDamage} damage in battle`} color={VIOLET} />
        <Text style={styles.note}>Featured rotation changes by calendar date ({dayKey()}) and is the same for every player that day; bonuses apply automatically in play.</Text>
      </Card>
      <Card title="STREAK SYNC; HUB, DISCORD, TELEGRAM, STANDING ONLY" accent={EMERALD} anchor="streak-sync">
        <Row left="Streak ledger" right={streakLedgerStatus(currentStreakEntries()).line} color={EMERALD} />
        <Text style={styles.note}>One code carries your marked days between this Hub, Discord +streaksync, and Telegram /streaksync. Standing only; no E Points, claims, or multipliers move, the code is yours to carry, and nothing is uploaded anywhere. A day marked on two surfaces still counts once.</Text>
        {(() => { const r = showStreakSyncReadiness(currentStreakEntries(), streakSyncCode !== ''); return <Btn label="Show my streak sync code" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={EMERALD} onPress={exportStreakSync} />; })()}
        {streakSyncCode ? <Text selectable style={styles.saveCode}>{streakSyncCode}</Text> : null}
        {(() => { const r = textInputReadiness({ name: 'Paste a streak sync code here to preview', value: streakSyncInput, blankStanding: 'nothing pasted yet', commit: 'typing or pasting here drops any preview now shown; the Preview button below reads the merge standing and merges nothing, confirming is a separate tap, standing only and no points move', guidance: 'Paste a streak sync code from Discord or Telegram to preview it before anything merges; nothing is uploaded anywhere.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={streakSyncInput} onChangeText={(t) => { setStreakSyncInput(t); setPendingStreakSync(null); }} placeholder="Paste a streak sync code here to preview" placeholderTextColor={MUTED} multiline style={styles.saveInput} />; })()}
        {(() => { const r = previewStreakSyncReadiness(currentStreakEntries(), streakSyncInput, pendingStreakSync !== null); return <Btn label="Preview streak sync code" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={GOLD} onPress={checkStreakSync} />; })()}
        {pendingStreakSync ? (<View>
          <Row left="Preview" right={pendingStreakSync.line} color={GOLD} />
          <Text style={styles.note}>Preview only; nothing merged yet. {pendingStreakSync.dropped} junk or future mark{pendingStreakSync.dropped === 1 ? '' : 's'} dropped. Confirm to merge these marks, or cancel to drop the preview.</Text>
          {(() => { const r = confirmStreakSyncReadiness(currentStreakEntries(), pendingStreakSync); return <Btn label="Confirm streak sync merge" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={EMERALD} onPress={confirmStreakSync} />; })()}
          {(() => { const r = cancelStreakSyncReadiness(pendingStreakSync, currentStreakEntries()); return <Btn label="Cancel streak sync preview" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={MUTED} onPress={cancelStreakSync} />; })()}
        </View>) : null}
        <Text style={styles.note}>{streakSyncNote}</Text>
      </Card>
      <Card title="ACHIEVEMENTS AND GOALS; SHARED BOTH GAMES" accent={CYAN} anchor="achievements">
        <Text style={styles.note}>Achievements claim once ever, tiered Bronze, Silver, Gold. Goals reset by calendar period; progress counts only this period against a snapshot taken when the period began (daily {periodKey('daily')}, weekly {periodKey('weekly')}). Daily goal streak {streakStatus(goalStreak.lastDay, goalStreak.count).count} day{streakStatus(goalStreak.lastDay, goalStreak.count).count === 1 ? '' : 's'} ({streakStatus(goalStreak.lastDay, goalStreak.count).state}). {dailyQuestBoard(metrics, goalSnap, claimedGoals, goalStreak).line} Total skill levels {metrics.totalLevel}; crafts {metrics.crafts}.</Text>
        {achievementStatus(metrics).map((a) => (
          <View key={a.id} style={styles.block}>
            <Row left={`${a.name}; ${a.desc}`} right={claimedAchievements.includes(a.id) ? 'CLAIMED' : `${a.current} / ${a.target}; ${a.percent}%`} color={a.complete ? GOLD : CYAN} />
            <Bar pct={a.percent} color={CYAN} />
            <Text style={styles.note}>{achievementTier(a.target)} tier; title {a.title}; reward {a.reward} E Points.</Text>
            <Btn label={claimedAchievements.includes(a.id) ? 'Achievement claimed' : `Claim achievement; ${a.reward} E Points`} accessibilityLabel={claimAccessibilityLabel(`${a.name} achievement`, claimedAchievements.includes(a.id) ? 'claimed' : a.complete ? 'ready' : 'incomplete', a.reward, `${a.current} of ${a.target}; title ${a.title}`)} color={CYAN} onPress={() => claimAchievement(a.id)} />
          </View>
        ))}
        <Btn label={dailyQuestBoard(metrics, goalSnap, claimedGoals, goalStreak).claimableCount ? `Claim all daily quests; +${dailyQuestBoard(metrics, goalSnap, claimedGoals, goalStreak).claimableReward} E Points` : 'Claim all daily quests; none ready'} accessibilityLabel={claimAccessibilityLabel('all daily quests', dailyQuestBoard(metrics, goalSnap, claimedGoals, goalStreak).claimableCount ? 'ready' : 'incomplete', dailyQuestBoard(metrics, goalSnap, claimedGoals, goalStreak).claimableReward || undefined, `${dailyQuestBoard(metrics, goalSnap, claimedGoals, goalStreak).claimableCount} ready`)} color={GOLD} onPress={claimAllDaily} />
        <Text style={styles.note}>{weeklyBoard.line} {boardClearStatus(boardClears, weeklyBoard.week).line}{boardClearStatus(boardClears, weeklyBoard.week).recent.length ? ` Recent clears: ${boardClearStatus(boardClears, weeklyBoard.week).recent.join(', ')}.` : ''}</Text>
        <Row left="Board-clear title" right={boardClearMilestone(boardClears).line} color={GOLD} />
        <Row left="Daily streak title" right={dailyStreakMilestone(streakStatus(goalStreak.lastDay, goalStreak.count).count).line} color={GOLD} />
        <Row left="Streak calendar; last 4 weeks" right={streakCal.line} color={EMERALD} />
        <Text style={styles.note}>{'Mon Tue Wed Thu Fri Sat Sun; ● daily quest claimed, ◐ today open, ○ missed, · still ahead.\n'}{streakCal.weeks.map((w) => w.text).join('\n')}</Text>
        {(() => { const r = claimAllWeeklyReadiness(weeklyBoard, claimedGoals, weeklyClaimConfirm === weeklyConfirmKey); return <Btn accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, r.reward, r.detail)} label={weeklyBoard.boardClear ? 'Weekly board clear; new board Monday' : weeklyBoard.claimableCount ? (weeklyClaimConfirm === weeklyConfirmKey ? `Confirm claim all weekly quests; +${weeklyBoard.claimableReward} E Points` : `Claim all weekly quests; +${weeklyBoard.claimableReward} E Points, tap to confirm`) : 'Claim all weekly quests; none ready'} color={VIOLET} onPress={claimAllWeekly} />; })()}
        {goalsDisplay.map((g) => (
          <View key={g.id} style={styles.block}>
            <Row left={`${g.name}; ${g.period} ${periodKey(g.period)}`} right={claimedGoals.includes(g.claimKey) ? 'CLAIMED THIS PERIOD' : `${g.current} / ${g.target}; ${g.percent}% this period`} color={g.complete ? GOLD : EMERALD} />
            <Bar pct={g.percent} color={EMERALD} />
            <Btn label={claimedGoals.includes(g.claimKey) ? 'Goal claimed; resets next period' : `Claim goal; ${g.reward} E Points`} accessibilityLabel={claimAccessibilityLabel(`${g.name} ${g.period} goal`, claimedGoals.includes(g.claimKey) ? 'claimed' : g.complete ? 'ready' : 'incomplete', g.reward, `${g.current} of ${g.target} this period`)} color={EMERALD} onPress={() => claimGoal(g.id)} />
          </View>
        ))}
      </Card>
      <Card title="COLLECTION COMPLETION REWARDS; CLAIM ONCE" accent={GOLD}>
        <Text style={styles.note}>Fish codex {fishPct}%; card codex {collection.percent}%. Milestones at {COLLECTION_MILESTONES.join(', ')} percent pay once ever.</Text>
        {COLLECTION_REWARDS.map((r) => { const pct = r.kind === 'fish' ? fishPct : collection.percent; return (
          <View key={r.id} style={styles.block}>
            <Row left={r.name} right={claimedCollection.includes(r.id) ? 'CLAIMED' : `${pct}% / ${r.pct}%; +${r.reward} E Points`} color={pct >= r.pct ? GOLD : MUTED} />
            <Bar pct={progressPct(pct, r.pct)} color={GOLD} />
            <Btn label={claimedCollection.includes(r.id) ? 'Collection reward claimed' : `Claim ${r.name}; ${r.reward} E Points`} accessibilityLabel={claimAccessibilityLabel(r.name, claimedCollection.includes(r.id) ? 'claimed' : pct >= r.pct ? 'ready' : 'incomplete', r.reward, `at ${pct} percent of ${r.pct} percent, claim once`)} color={GOLD} onPress={() => claimCollection(r.id)} />
          </View> ); })}
      </Card>
      </View>)}
      {subTab === 'Play' && (game === 'Galactic' ? (
        <View>
          <Card title="GALACTIC ODYSSEY; PLAYABLE PROTOTYPE" accent={VIOLET}>
            <Row left="Score" right={String(score)} color={VIOLET} />
            <Row left="Karma" right={String(karma)} color={VIOLET} />
            <Row left="Deck" right={`${deck.length} / 8`} color={VIOLET} />
            <Row left="Battle wins" right={String(wins)} color={VIOLET} />
            <Row left="Collection" right={`${collection.have} / ${collection.total}; ${collection.percent}%`} color={GOLD} />
            {collection.byRarity.map((r) => (
              <Row key={r.rarity} left={`${r.rarity} cards`} right={`${r.got} / ${r.total}`} color={MUTED} />
            ))}
            <Row left="Deck fix" right={validateDeck(deck, owned).fix} color={validateDeck(deck, owned).legal ? EMERALD : GOLD} />
            {validateDeck(deck, owned).notes.map((n) => (
              <Text key={n} style={styles.note}>Deck check; {n}</Text>
            ))}
            <Row left="Pity counter" right={`${pity} / ${PITY_LIMIT} packs since Legendary+; guaranteed at ${PITY_LIMIT}`} color={MAGENTA} />
            <Row left="Battle streak" right={`${battleStreak} (best ${bestStreak}); bonus capped at ${BATTLE_STREAK_BONUS_CAP}`} color={GOLD} />
            <Text style={styles.note}>Pack odds per card, shown plainly; {PACK_ODDS.map((o) => `${o.rarity} ${o.pct}%`).join(', ')}. Foil chance {FOIL_CHANCE_PCT}% per card (+1 battle damage). E Points only; no real-money gambling, no cash prize.</Text>
            {deckSynergies(deck).map((syn) => <Text key={syn.label} style={styles.note}>Deck synergy; {syn.label} (stack capped).</Text>)}
            {deckSynergies(deck).length === 0 && <Text style={styles.note}>Deck synergy; field 3+ cards of one realm or type, 3+ Legendary+, or 4+ Commons for capped bonuses.</Text>}
            <Row left="Deck preview" right={`${deckPreview(deck, owned).legal ? 'legal' : 'not legal yet'}; avg cost ${deckPreview(deck, owned).avgCost}; power ${deckPreview(deck, owned).totalPower}; defense ${deckPreview(deck, owned).defense}; realms ${deckPreview(deck, owned).realms}; synergy +${deckPreview(deck, owned).synergyDamage} dmg, +${deckPreview(deck, owned).synergyShield} shield; keywords ${deckPreview(deck, owned).keywords.map((k) => `${k.keyword} x${k.count}`).join(', ') || 'none'}`} color={CYAN} />
            {(() => { const r = openPackReadiness(points, pity, awardSpec(erainbow, 'pack', today).awarded); return <Btn label={`Open pack; ${PACK_COST} E Points`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={MAGENTA} onPress={buyPack} />; })()}
            <Text style={styles.note}>Collect cards, build a deck, battle the AI, or fight local PvP below. Online PvP, trading and tournaments come with accounts and backend; staking and the NFT bridge stay gated until ENET deploys.</Text>
          </Card>
          <Card title="BATTLE VS AI; DIFFICULTY TIERS" accent={MAGENTA} anchor="galactic-battle">
            <View style={styles.btnRow}>{AI_TIERS.map((t) => { const r = aiTierReadiness(t.id, aiTierId, battle !== null); return <Btn key={t.id} label={`${t.name}${aiTierId === t.id ? ' [chosen]' : ''}`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={aiTierId === t.id ? GOLD : MAGENTA} onPress={() => { if (battle) { setMsg('Finish the current battle before changing AI tier.'); return; } setAiTierId(t.id); setMsg(`${t.name} chosen; ${t.aiHp} AI health, +${t.damageBonus} AI damage, +${t.rewardBonus} victory E Points. ${t.note}`); }} />; })}</View>
            <Text style={styles.note}>{aiTier.name}; {aiTier.note} Keywords by type, capped both sides; Lab/Relic Draw, Wall Shield, Tower Burn (cap {KEYWORD_CAPS.Burn}, decays), Garden/Blessing Heal, Turret Pierce past shield, Ascendant Rally (cap {KEYWORD_CAPS.Rally}). AI Draw converts to +1 capped damage since the AI holds no hand. Rewards bounded and shown before battle; no fake online players.</Text>
            {battle ? (<View>
              <Row left={`Turn ${battle.turn}; your health`} right={String(battle.hp)} color={EMERALD} />
              <Row left={`AI health; ${aiTierById(battle.tier).name}`} right={String(battle.ai)} color={MAGENTA} />
              <Row left="Energy" right={String(battle.energy)} color={CYAN} />
              <Row left="Shield" right={String(battle.shield)} color={VIOLET} />
              <Row left="AI shield / burn on AI / burn on you" right={`${battle.aiShield} / ${battle.burn} / ${battle.playerBurn} (burn cap ${KEYWORD_CAPS.Burn}, decays)`} color={MAGENTA} />
              <Row left="Rally stacks; you / AI" right={`${battle.rally} / ${battle.aiRally} (cap ${KEYWORD_CAPS.Rally})`} color={GOLD} />
              <Text style={styles.note}>{battleHint(battle)}</Text>
              {battle.hand.map((id, i) => { const card = cardById(id); const r = battleCardReadiness(battle, id, battleBonusDamage({ synergy: synergyTotals(battle.deck.length ? battle.deck : deck).damage, featured: card.realm === featured.realm ? FEATURED_BONUS.realmDamage : 0, warRoom: baseUp['war-room'] ?? 0, fusion: fusionPower(cardUp, id), awaken: awakenPower(cardAwaken, id), companionAttack: companionBonuses(companions, activeCompanion).attack, foil: (foils[id] ?? 0) > 0 ? 1 : 0, rally: battle.rally }), battleVictoryPoints(battleStreak, battle.tier)); return <Btn key={`${id}-${i}`} label={`${card.name}; cost ${card.cost}${card.cost > battle.energy ? ` [needs ${card.cost} energy]` : ''}; ${effectText(card)}; ${keywordText(card)}`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={card.cost > battle.energy ? MUTED : GOLD} onPress={() => playCard(id)} />; })}
              {(() => { const r = endTurnReadiness(battle, battleVictoryPoints(battleStreak, battle.tier), baseUp); return <Btn label="End turn" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={endTurn} />; })()}
              {(() => { const r = forfeitBattleReadiness(battle, battleStreak, bestStreak); return <Btn label="Forfeit battle; streak resets, no points lost" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={MUTED} onPress={() => { setBattle(null); setBattleStreak(0); setMsg(`Battle vs ${aiTierById(battle.tier).name} forfeited on turn ${battle.turn}; battle streak reset, no E Points lost. Rebuild and return stronger, or step down a tier.`); }} />; })()}
            </View>) : (() => { const r = startBattleReadiness(deck, owned, aiTierId, baseUp, battleStreak); return <Btn label="Start battle vs AI" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={MAGENTA} onPress={startBattle} />; })()}
          </Card>
          <Card title="LOCAL PVP; PASS-AND-PLAY AND SNAPSHOTS" accent={CYAN} anchor="local-pvp">
            <Text style={styles.note}>Real player versus player on this device; hand it over between turns, fight another local profile, or paste an opponent snapshot code another player exported. Snapshot auto-battle pilots the saved deck deterministically. This is not online PvP; online play, trading and tournaments still need accounts and a backend. Base card effects and capped keywords only, no collection bonuses, and no E Points paid, so self-play cannot farm the wallet. A live fight is saved on this device and resumes if you close the app.</Text>
            <Row left="Local PvP record" right={`snapshot W ${pvpRecord.autoWins} / L ${pvpRecord.autoLosses} / D ${pvpRecord.autoDraws}; pass-and-play games ${pvpRecord.passGames}`} color={GOLD} />
            {pvp ? (<View>
              <Row left={`Turn ${pvp.turn}; ${pvp.mode === 'pass' ? 'pass-and-play' : 'snapshot auto-battle'}`} right={pvp.winner === null ? `${pvp.players[pvp.active].name} to play` : pvp.winner === 'draw' ? 'draw' : `${pvp.players[pvp.winner].name} wins`} color={CYAN} />
              {pvp.players.map((pl, i) => (
                <Row key={pl.name + i} left={`${pvp.active === i && pvp.winner === null ? '[PLAYING] ' : ''}${pl.name}`} right={`HP ${Math.max(0, pl.hp)}; shield ${pl.shield}; burn ${pl.burn}; rally ${pl.rally}; energy ${pl.energy}; hand ${pl.hand.length}, draw ${pl.draw.length}`} color={i === 0 ? EMERALD : MAGENTA} />
              ))}
              {pvp.winner === null ? (<View>
                <Text style={styles.note}>{pvp.players[pvp.active].name} hand; tap a card to play it{pvp.mode === 'pass' ? ', then pass the device at end of turn' : ''}.</Text>
                {pvp.players[pvp.active].hand.map((id, i) => { const card = cardById(id); const r = pvpCardReadiness(pvp, id); return <Btn key={`${id}-${i}`} label={`${card.name}; cost ${card.cost}; ${effectText(card)}; ${keywordText(card)}`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={pvp.active === 0 ? GOLD : MAGENTA} onPress={() => pvpPlay(id)} />; })}
                {(() => { const r = pvpEndTurnReadiness(pvp); return <Btn label={`End turn; ${pvp.players[pvp.active].name}`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={pvpEndTurn} />; })()}
              </View>) : null}
              <Text style={styles.note}>{pvp.log.slice(-4).join(' ')}</Text>
              {(() => { const r = abandonPvpReadiness(pvp); return <Btn label="Abandon local fight" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={MUTED} onPress={() => { setPvp(null); setMsg('Local fight abandoned; no record written for an unfinished game.'); }} />; })()}
            </View>) : (<View>
              <View style={styles.btnRow}>
                {(() => { const r = startPvpReadiness(activeProfile(registry).name, deck, owned, 'Player 2 (mirror deck)', deck, 'pass', 'your own deck mirrored'); return <Btn label="Pass-and-play mirror match" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={() => startPvp('Player 2 (mirror deck)', deck, 'pass')} />; })()}
                {(() => { const r = exportSnapshotReadiness(activeProfile(registry).name, deck, owned, snapshotCode !== ''); return <Btn label="Export my opponent snapshot" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={GOLD} onPress={exportSnapshot} />; })()}
              </View>
              {registry.profiles.filter((pr) => pr.id !== registry.activeId && validPvpDeck(pr.save.deck)).map((pr) => (
                <View key={`pvp-${pr.id}`} style={styles.btnRow}>
                  {(() => { const r = startPvpReadiness(activeProfile(registry).name, deck, owned, pr.name, pr.save.deck as string[], 'pass', 'another local profile on this device'); return <Btn label={`Pass-and-play vs ${pr.name}`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={EMERALD} onPress={() => startPvp(pr.name, pr.save.deck as string[], 'pass')} />; })()}
                  {(() => { const r = startPvpReadiness(activeProfile(registry).name, deck, owned, pr.name, pr.save.deck as string[], 'auto', 'another local profile on this device'); return <Btn label={`Snapshot battle vs ${pr.name}`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={VIOLET} onPress={() => startPvp(pr.name, pr.save.deck as string[], 'auto')} />; })()}
                </View>
              ))}
              {snapshotCode ? <Text selectable style={styles.saveCode}>{snapshotCode}</Text> : null}
              {(() => { const r = textInputReadiness({ name: 'Paste an opponent snapshot code here', value: snapshotImport, blankStanding: 'nothing pasted yet', commit: 'the Load opponent snapshot button below reads the full standing and does the loading; pasting alone loads, battles and spends nothing', guidance: 'Paste an opponent snapshot code; the button below names the opponent, deck size and what a bad paste clears before you tap.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={snapshotImport} onChangeText={setSnapshotImport} placeholder="Paste an opponent snapshot code here" placeholderTextColor={MUTED} multiline style={styles.saveInput} />; })()}
              {(() => { const r = loadSnapshotReadiness(snapshotImport, opponentSnapshot?.name ?? null); return <Btn label="Load opponent snapshot" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={GOLD} onPress={importSnapshot} />; })()}
              {opponentSnapshot ? (<View>
                <Text style={styles.note}>Loaded rival saved on this device; {opponentSnapshot.name} with {opponentSnapshot.deck.length} cards{opponentSnapshot.exportedAt ? `, exported ${opponentSnapshot.exportedAt.slice(0, 10)}` : ''}. It resumes after closing the app until you clear it or load another code.</Text>
                <View style={styles.btnRow}>
                  {(() => { const r = startPvpReadiness(activeProfile(registry).name, deck, owned, opponentSnapshot.name, opponentSnapshot.deck, 'auto', 'the loaded opponent snapshot'); return <Btn label={`Snapshot battle vs ${opponentSnapshot.name}`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={MAGENTA} onPress={() => startPvp(opponentSnapshot.name, opponentSnapshot.deck, 'auto')} />; })()}
                  {(() => { const r = startPvpReadiness(activeProfile(registry).name, deck, owned, opponentSnapshot.name, opponentSnapshot.deck, 'pass', 'the loaded opponent snapshot'); return <Btn label={`Pass-and-play vs ${opponentSnapshot.name}`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, undefined, r.detail)} color={CYAN} onPress={() => startPvp(opponentSnapshot.name, opponentSnapshot.deck, 'pass')} />; })()}
                  <Btn label={`Clear loaded opponent; ${opponentSnapshot.name}`} accessibilityLabel={subjectActionAccessibilityLabel('Clear loaded opponent', opponentSnapshot.name, 'removes the saved rival deck from this device; no fight record changes')} color={MUTED} onPress={() => { setOpponentSnapshot(null); setMsg('Loaded opponent cleared from this device; paste a snapshot code to load another rival. No fight record was changed.'); }} />
                </View>
              </View>) : null}
            </View>)}
          </Card>
          <Card title="COLLECTION; TAP TO ADD OR REMOVE FROM DECK" accent={GOLD} anchor="collection-deck">
            {(() => { const shown = shownCards; const types = CARD_TYPES; const rarities = CARD_RARITIES; const cycle = cycleList; const cardFilter = { ownership: cardOwnership, type: cardTypeFilter as never, rarity: cardRarityFilter as never, search: cardSearch }; const suggestions = shown.length === 0 ? cardSearchSuggestions(owned, deck, cardFilter) : []; const emptyCopy = cardCollectionEmptyCopy(cardFilter, suggestions); return (<View>
              <Row left="Showing cards" right={`${shown.length} / ${CARDS.length}; sort ${cardSort}`} color={GOLD} />
              {(() => { const r = cardSearchFieldReadiness(shown.length, cardFilter, cardSort); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} accessibilityRole="search" autoCapitalize="none" autoCorrect={false} returnKeyType="search" value={cardSearch} onChangeText={setCardSearch} placeholder={`Search ${CARDS.length} cards; name, type, rarity, realm`} placeholderTextColor={MUTED} style={[styles.saveInput, { minHeight: 52 }]} />; })()}
              <Text style={styles.note} accessibilityLiveRegion="polite">{cardSearchStatusLine(shown.length, cardFilter, cardSort)}</Text>
              <View style={styles.btnRow}>
                {(['all', 'owned', 'missing', 'deck'] as CardOwnershipFilter[]).map((f) => <Btn key={f} label={`${f === 'all' ? 'All' : f === 'deck' ? 'In deck' : f[0].toUpperCase() + f.slice(1)}${cardOwnership === f ? ' [on]' : ''}`} color={cardOwnership === f ? GOLD : MUTED} accessibilityLabel={cardOwnershipAccessibilityLabel(f, cardOwnership === f)} onPress={() => setCardOwnership(f)} />)}
              </View>
              <View style={styles.btnRow}>
                <Btn label={`Type; ${cardTypeFilter}`} color={CYAN} accessibilityLabel={cardCycleAccessibilityLabel('type filter', cardTypeFilter, cycle(types, cardTypeFilter))} onPress={() => setCardTypeFilter(cycle(types, cardTypeFilter))} />
                <Btn label={`Rarity; ${cardRarityFilter}`} color={VIOLET} accessibilityLabel={cardCycleAccessibilityLabel('rarity filter', cardRarityFilter, cycle(rarities, cardRarityFilter))} onPress={() => setCardRarityFilter(cycle(rarities, cardRarityFilter))} />
                <Btn label={`Sort; ${cardSort}`} color={EMERALD} accessibilityLabel={cardCycleAccessibilityLabel('sort', cardSort, CARD_SORTS[(CARD_SORTS.indexOf(cardSort) + 1) % CARD_SORTS.length])} onPress={() => setCardSort(CARD_SORTS[(CARD_SORTS.indexOf(cardSort) + 1) % CARD_SORTS.length])} />
                <Btn label="Clear filters" color={MUTED} accessibilityLabel="Clear card search and filters; show the full collection sorted by rarity" onPress={() => { setCardOwnership('all'); setCardTypeFilter('all'); setCardRarityFilter('all'); setCardSearch(''); setCardSort('rarity'); }} />
                {cardSearch.trim() ? <Btn label="Clear card search" color={MUTED} accessibilityLabel="Clear card search only; filters standing stay" onPress={() => setCardSearch('')} /> : null}
              </View>
              {shown.length === 0 ? <EmptyState title={emptyCopy.title} detail={emptyCopy.detail} accent={GOLD} announce /> : null}
              {suggestions.length ? <View style={styles.btnRow}>{suggestions.map((term) => <Btn key={term} label={`Try ${term}`} color={CYAN} accessibilityLabel={`Search cards for ${term}`} accessibilityHint={`Fills the search with ${term}; it matches under the filters standing.`} onPress={() => setCardSearch(term)} />)}</View> : null}
              {shown.map((card) => (
              <Pressable key={card.id} onPress={() => toggleDeck(card.id)} accessibilityRole="button" accessibilityLabel={deckCardReadiness(card, owned[card.id] ?? 0, deck.includes(card.id), deck.length, { fusion: fusionPower(cardUp, card.id), foil: foils[card.id] ?? 0 }).label} accessibilityState={{ selected: deck.includes(card.id) }} style={styles.block}>
                <Row left={`${deck.includes(card.id) ? '[DECK] ' : ''}${card.name}`} right={`x${owned[card.id] ?? 0}`} color={RARITY_COLORS[card.rarity] ?? MUTED} />
                <Text style={styles.note}>{card.type}; {card.rarity}; keyword {keywordText(card)}; power {card.power}{fusionPower(cardUp, card.id) ? ` +${fusionPower(cardUp, card.id)} fusion` : ''}{(foils[card.id] ?? 0) > 0 ? `; FOIL x${foils[card.id]}` : ''}; cost {card.cost}; {card.realm}. {card.text} Effect; {effectText(card)}.</Text>
              </Pressable>
              ))}
            </View>); })()}
            <Text style={styles.note}>Fusion consumes {FUSION_COST} spare duplicates (keep 1) for +1 damage, cap +{FUSION_MAX}. Awakening is a second track consuming ESC resources plus E Points, +1 damage each, cap +{AWAKEN_MAX}. Tap a card above to deck it; fuse and awaken below.</Text>
            {CARDS.filter((card) => (owned[card.id] ?? 0) > 1 || (cardUp[card.id] ?? 0) > 0).map((card) => (
              <View key={`fuse-${card.id}`} style={styles.block}>
                <Row left={`${card.name}; fusion +${cardUp[card.id] ?? 0}`} right={`owned x${owned[card.id] ?? 0}`} color={RARITY_COLORS[card.rarity] ?? MUTED} />
                <Btn label={(cardUp[card.id] ?? 0) >= FUSION_MAX ? 'Fusion maxed' : `Fuse ${FUSION_COST} duplicates; +1 damage`} color={MAGENTA} accessibilityLabel={(cardUp[card.id] ?? 0) >= FUSION_MAX ? `${card.name} fusion maxed at plus ${FUSION_MAX}` : `Fuse ${FUSION_COST} spare duplicates of ${card.name}; fusion plus ${(cardUp[card.id] ?? 0) + 1}, owned ${owned[card.id] ?? 0}`} onPress={() => fuseCard(card.id)} />
                <Btn label={(cardAwaken[card.id] ?? 0) >= AWAKEN_MAX ? 'Awakening maxed' : `Awaken +${(cardAwaken[card.id] ?? 0) + 1}; ${awakenCost(card, cardAwaken[card.id] ?? 0).points} pts + ${awakenCost(card, cardAwaken[card.id] ?? 0).n} ${awakenCost(card, cardAwaken[card.id] ?? 0).item}`} color={VIOLET} accessibilityLabel={(cardAwaken[card.id] ?? 0) >= AWAKEN_MAX ? `${card.name} awakening maxed at plus ${AWAKEN_MAX}` : `Awaken ${card.name} to plus ${(cardAwaken[card.id] ?? 0) + 1}; costs ${awakenCost(card, cardAwaken[card.id] ?? 0).points} E Points plus ${awakenCost(card, cardAwaken[card.id] ?? 0).n} ${awakenCost(card, cardAwaken[card.id] ?? 0).item}, have ${inv[awakenCost(card, cardAwaken[card.id] ?? 0).item] ?? 0}`} onPress={() => awakenCard(card.id)} />
              </View>
            ))}
          </Card>
          <Card title="CARD AWAKENING; ESC RESOURCES FEED THE ODYSSEY" accent={VIOLET}>
            <Text style={styles.note}>Awaken any owned card with ESC-gathered resources; cost rises with rarity and level, shown on each button. Cap +{AWAKEN_MAX}, +1 battle damage each.</Text>
            {CARDS.filter((card) => (owned[card.id] ?? 0) > 0).map((card) => (
              <View key={`awaken-${card.id}`} style={styles.block}>
                <Row left={`${card.name}; awakened +${cardAwaken[card.id] ?? 0} / ${AWAKEN_MAX}`} right={card.rarity} color={RARITY_COLORS[card.rarity] ?? MUTED} />
                <Btn label={(cardAwaken[card.id] ?? 0) >= AWAKEN_MAX ? 'Awakening maxed' : `Awaken; ${awakenCost(card, cardAwaken[card.id] ?? 0).points} pts + ${awakenCost(card, cardAwaken[card.id] ?? 0).n} ${awakenCost(card, cardAwaken[card.id] ?? 0).item} (have ${inv[awakenCost(card, cardAwaken[card.id] ?? 0).item] ?? 0})`} color={VIOLET} accessibilityLabel={(cardAwaken[card.id] ?? 0) >= AWAKEN_MAX ? `${card.name} awakening maxed at plus ${AWAKEN_MAX}` : `Awaken ${card.name} to plus ${(cardAwaken[card.id] ?? 0) + 1}; costs ${awakenCost(card, cardAwaken[card.id] ?? 0).points} E Points plus ${awakenCost(card, cardAwaken[card.id] ?? 0).n} ${awakenCost(card, cardAwaken[card.id] ?? 0).item}, have ${inv[awakenCost(card, cardAwaken[card.id] ?? 0).item] ?? 0}`} onPress={() => awakenCard(card.id)} />
              </View>
            ))}
          </Card>
          <Card title="SET COMPLETION BONUSES; CLAIM ONCE" accent={CYAN}>
            <Text style={styles.note}>{CARD_SETS.length} sets across realms, types and rarities; nearest sets shown. Completing a set pays E Points once.</Text>
            {[...CARD_SETS].map((set) => ({ set, prog: setProgress(set, owned) })).sort((a, b) => (b.prog.have / b.prog.total) - (a.prog.have / a.prog.total)).slice(0, 12).map(({ set, prog }) => (
              <View key={set.id} style={styles.block}>
                <Row left={`${set.name}; ${set.kind}`} right={claimedSets.includes(set.id) ? 'CLAIMED' : `${prog.have} / ${prog.total}; ${set.reward} E Points`} color={prog.have >= prog.total ? GOLD : CYAN} />
                <Btn label={claimedSets.includes(set.id) ? 'Set bonus claimed' : `Claim set bonus; ${set.reward} E Points`} color={CYAN} accessibilityLabel={claimedSets.includes(set.id) ? `${set.name} set bonus already claimed` : `Claim ${set.name} set bonus; ${prog.have} of ${prog.total} collected, pays ${set.reward} E Points once`} onPress={() => claimSet(set.id)} />
              </View>
            ))}
          </Card>
          <Card title="GALACTIC BASE UPGRADES; RESOURCE SINKS" accent={VIOLET}>
            <Text style={styles.note}>Galactic Odyssey has bases; ESC has homes. Base upgrades consume ESC-gathered resources plus E Points, max level {UPGRADE_MAX} each.</Text>
            {BASE_UPGRADES.map((def) => {
              const level = baseUp[def.id] ?? 0; const cost = def.costs[Math.min(level, UPGRADE_MAX - 1)];
              return (
                <View key={def.id} style={styles.block}>
                  <Row left={`${def.name}; level ${level} / ${UPGRADE_MAX}`} right={level >= UPGRADE_MAX ? 'MAX' : `${cost.points} pts + ${cost.n} ${cost.item}`} color={VIOLET} />
                  <Text style={styles.note}>{def.buff}.</Text>
                  <Btn label={level >= UPGRADE_MAX ? 'Base upgrade maxed' : `Upgrade ${def.name}`} color={VIOLET} accessibilityLabel={level >= UPGRADE_MAX ? `${def.name} base upgrade maxed at level ${UPGRADE_MAX}` : `Upgrade ${def.name} to level ${level + 1}; costs ${cost.points} E Points plus ${cost.n} ${cost.item}`} onPress={() => buyUpgrade(def, 'base')} />
                </View>
              );
            })}
          </Card>
          <Card title="EIGHT WIN PATHS; TRACKED LOCALLY" accent={EMERALD}>
            {winPathStatus({ wins, fullDeckWins, karma, score, collectionPercent: collection.percent, packsOpened, realmsInDeck: new Set(deck.map((id) => cardById(id).realm)).size }).map((w) => (
              <View key={w.name} style={styles.block}>
                <Row left={w.name} right={w.complete ? 'COMPLETE' : `${w.current} / ${w.target}; ${w.percent}%`} color={w.complete ? GOLD : EMERALD} />
                <Text style={styles.note}>{w.goal}.</Text>
              </View>
            ))}
          </Card>
          <Card title="REALMS" accent={CYAN}><Text style={styles.line}>{REALMS.join('; ')}</Text></Card>
        </View>
      ) : (
        <View>
          <Card title="ESC; PLAYABLE PROTOTYPE" accent={EMERALD}>
            <Text style={styles.line}>A fun, unique and original twist on RuneScape; homes, not bases.</Text>
            <Row left="Health" right={String(hp)} color={EMERALD} />
            <Row left="Energy" right={String(energy)} color={CYAN} />
            <Row left="Deaths and respawns" right={String(deaths)} color={MAGENTA} />
            <Row left="Equipment, set and socket bonuses" right={`atk +${bonuses.attack}; def +${bonuses.defense}; gather +${bonuses.gather}`} color={GOLD} />
            <Row left="Active gear sets" right={bonuses.active.length ? bonuses.active.join('; ') : 'none; wear 2+ of a set'} color={CYAN} />
            <Row left="XP combo" right={combo.skill ? `${combo.skill} x${comboMultiplier(combo.count).toFixed(2)} (cap x${comboMultiplier(COMBO_CAP).toFixed(2)})` : 'repeat a skill to stack'} color={EMERALD} />
            <Row left="Monster win streak" right={`${escStreak}; bonus capped at ${MONSTER_STREAK_BONUS_CAP}`} color={MAGENTA} />
            <Text style={styles.note}>Health, energy, room and combo are saved on this device; closing the app no longer full-heals you or refills a dungeon delve. Rest at home to recover.</Text>
            {(() => { const rr = restReadiness(room, homeUp[room] ?? 0, hp, energy); return <Btn label={`Rest in your ${room}`} accessibilityLabel={readinessAccessibilityLabel(rr.verb, rr.subject, rr.state, rr.reward, rr.detail)} color={EMERALD} onPress={() => { const r = roomBonuses(room, homeUp[room] ?? 0); setEnergy(r.restEnergy); setHp(Math.max(hp, r.restHealth)); setMsg(`Rested in your ${room}; health ${Math.max(hp, r.restHealth)}, energy ${r.restEnergy}${room === 'Parlour' && r.level ? `, Parlour Hearth level ${r.level} in the math` : ''}. ${ROOM_EFFECTS[room] ? ROOM_EFFECTS[room].note : ''}`); }} />; })()}
          </Card>
          <Card title="SKILLS; TAP TO TRAIN" accent={GOLD} anchor="esc-skills">
            {SKILLS.map((skill) => (
              <View key={skill} style={styles.block}>
                <Row left={`${skill}; level ${levelFromXp(xp[skill] ?? 0)}; ${skillTitle(skill, levelFromXp(xp[skill] ?? 0))}`} right={`${xp[skill] ?? 0} xp; next ${xpToNextLevel(xp[skill] ?? 0)}`} />
                {(() => { const r = skillActionReadiness(skill, { energy, xp, combo, buffActions, activeBuff, specs, room, homeLevel: homeUp[room] ?? 0, gatherBonus: bonuses.gather, inv, fishingSpot, baitChoice, fishLog, featuredFishName: featured.fish.name, featuredResourceName: featured.resource.name, expedition }); return <Btn label={skill === 'Fishing' ? `Fish; species roll by level ${levelFromXp(xp.Fishing ?? 0)}` : `${ACTIONS[skill].verb}; gain ${ACTIONS[skill].item}`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, r.reward, r.detail)} color={EMERALD} onPress={() => act(skill)} />; })()}
              </View>
            ))}
          </Card>
          <Card title="FISHING SPOTS AND BAIT; ODDS SHOWN" accent={CYAN} anchor="esc-fishing">
            <Text style={styles.note}>Choose a spot (level-gated, species weighting shown) and optional crafted bait (consumed per cast, rare weight bonus capped at +{BAIT_RARE_CAP_PCT}% for species level {BAIT_RARE_MIN_SPECIES_LEVEL}+). Current spot {spotById(fishingSpot).name}; bait {baitChoice ? baitById(baitChoice)?.name : 'none'}. Baited casts {counts.baits ?? 0}.</Text>
            {FISHING_SPOTS.map((spot) => { const locked = levelFromXp(xp.Fishing ?? 0) < spot.level; const top = [...fishWeights(levelFromXp(xp.Fishing ?? 0), spot.id, baitChoice)].sort((a, b) => b.pct - a.pct)[0]; return (
              <View key={spot.id} style={styles.block}>
                <Row left={`${fishingSpot === spot.id ? '[CHOSEN] ' : ''}${spot.name}; Fishing ${spot.level}+`} right={locked ? 'LOCKED BY LEVEL' : `top catch ${top.species.name} ${top.pct}%`} color={locked ? MAGENTA : CYAN} />
                <Text style={styles.note}>{spot.note}</Text>
                <Btn label={locked ? `Unlocks at Fishing ${spot.level}` : `Fish at ${spot.name}`} accessibilityLabel={locked ? unavailableActionAccessibilityLabel(spot.name, `unlocks at Fishing level ${spot.level}, you are level ${levelFromXp(xp.Fishing ?? 0)}`) : selectedOptionAccessibilityLabel('Fishing spot', `${spot.name}; top catch ${top.species.name} ${top.pct}%`, fishingSpot === spot.id)} accessibilitySelected={!locked && fishingSpot === spot.id} color={CYAN} onPress={() => { if (locked) { setMsg(`${spot.name} unlocks at Fishing level ${spot.level}; you are level ${levelFromXp(xp.Fishing ?? 0)}.`); return; } setFishingSpot(spot.id); setMsg(`Fishing spot set to ${spot.name}; ${spot.note} Use the Fishing skill button to cast.`); }} />
              </View> ); })}
            <Btn label={baitChoice === '' ? 'No bait [chosen]' : 'Cast without bait'} accessibilityLabel={selectedOptionAccessibilityLabel('Fishing bait', 'no bait; spot weighting only', baitChoice === '')} accessibilitySelected={baitChoice === ''} color={EMERALD} onPress={() => { setBaitChoice(''); setMsg('Bait cleared; casts use spot weighting only.'); }} />
            {BAITS.map((bait) => (
              <View key={bait.id} style={styles.block}>
                <Row left={`${baitChoice === bait.id ? '[CHOSEN] ' : ''}${bait.name}; owned x${inv[bait.name] ?? 0}`} right={`+${bait.rareBonusPct}% rare weight`} color={EMERALD} />
                <Text style={styles.note}>{bait.note} Craft inputs {Object.entries(bait.inputs).map(([item, n]) => `${n} ${item} (have ${inv[item] ?? 0})`).join(', ')}.</Text>
                <View style={styles.btnRow}>
                  {(() => { const r = craftSinkReadiness(bait.name, bait.inputs, inv, BAIT_CRAFT_SKILL, BAIT_CRAFT_XP, bait.note, counts.crafts ?? 0); return <Btn label={`Craft ${bait.name}`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, r.reward, r.detail)} color={EMERALD} onPress={() => craftSink(bait.name, bait.inputs, BAIT_CRAFT_SKILL, BAIT_CRAFT_XP, bait.note)} />; })()}
                  <Btn label={`Use ${bait.name} per cast`} accessibilityLabel={selectedOptionAccessibilityLabel('Fishing bait', `${bait.name}; plus ${bait.rareBonusPct}% weight to species level ${BAIT_RARE_MIN_SPECIES_LEVEL}+, consumed per cast while owned; owned ${inv[bait.name] ?? 0}`, baitChoice === bait.id)} accessibilitySelected={baitChoice === bait.id} color={CYAN} onPress={() => { setBaitChoice(bait.id); setMsg(`${bait.name} chosen; one is consumed per Fishing cast while owned, +${bait.rareBonusPct}% weight to species level ${BAIT_RARE_MIN_SPECIES_LEVEL}+.`); }} />
                </View>
              </View> ))}
          </Card>
          <Card title="COOKING AND POTION BUFFS; SINKS WITH CAPS" accent={GOLD}>
            <Text style={styles.note}>Cook fish into meals, brew potions from tonics, elixirs, chemicals and herbs. Consuming sets one active buff (xp cap +{BUFF_CAPS.xpPct}%, attack cap +{BUFF_CAPS.attack}, gather cap +{BUFF_CAPS.gather}, duration cap {BUFF_CAPS.actions} actions), shown here and counted down per skill action or fight. Active; {activeBuff.id ? `${consumableById(activeBuff.id)?.name}, ${activeBuff.actionsLeft} actions left (+${buffBonuses(activeBuff).xpPct}% xp, +${buffBonuses(activeBuff).attack} attack, +${buffBonuses(activeBuff).gather} gather)` : 'none'}. Consumed {counts.meals ?? 0}.</Text>
            {CONSUMABLES.map((c) => (
              <View key={c.id} style={styles.block}>
                <Row left={`${c.name}; ${c.kind}; owned x${inv[c.name] ?? 0}`} right={c.note} color={GOLD} />
                <Text style={styles.note}>Craft inputs {Object.entries(c.inputs).map(([item, n]) => `${n} ${item} (have ${inv[item] ?? 0})`).join(', ')}; +{c.xp} {c.skill} xp on craft.</Text>
                <View style={styles.btnRow}>
                  {(() => { const r = craftSinkReadiness(c.name, c.inputs, inv, c.skill, c.xp, c.note, counts.crafts ?? 0); return <Btn label={`Craft ${c.name}`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, r.reward, r.detail)} color={GOLD} onPress={() => craftSink(c.name, c.inputs, c.skill, c.xp, c.note)} />; })()}
                  <Btn label={`Consume ${c.name}`} accessibilityLabel={(inv[c.name] ?? 0) > 0 ? subjectActionAccessibilityLabel('Consume', c.name, `owned ${inv[c.name] ?? 0}; ${c.note}`) : unavailableActionAccessibilityLabel(`Consume ${c.name}`, 'none owned; craft it first')} color={EMERALD} onPress={() => consumeConsumable(c.id)} />
                </View>
              </View> ))}
          </Card>
          <Card title="SKILL SPECIALIZATION; LEVEL 50 CHOICE" accent={VIOLET}>
            <Text style={styles.note}>At level {SPEC_LEVEL} in any skill of a group, choose one of three capped paths per group. First choice is free; respec costs {SPEC_RESPEC.points} E Points + {SPEC_RESPEC.n} {SPEC_RESPEC.item}. Bonuses feed xp, attack, defense and gather totals.</Text>
            {SPEC_GROUPS.map((group) => { const best = Math.max(...group.skills.map((sk) => levelFromXp(xp[sk] ?? 0))); const unlocked = specUnlocked(group, xp); return (
              <View key={group.id} style={styles.block}>
                <Row left={`${group.name}; ${group.skills.join(', ')}`} right={unlocked ? `unlocked; chosen ${group.options.find((o) => o.id === specs[group.id])?.name ?? 'none yet'}` : `best level ${best} / ${SPEC_LEVEL}`} color={unlocked ? GOLD : MUTED} />
                <Bar pct={progressPct(best, SPEC_LEVEL)} color={VIOLET} />
                {group.options.map((opt) => (
                  <View key={opt.id}>
                    <Text style={styles.note}>{specs[group.id] === opt.id ? '[CHOSEN] ' : ''}{opt.name}; {opt.note}</Text>
                    <Btn label={specs[group.id] === opt.id ? `${opt.name} chosen` : specs[group.id] ? `Respec to ${opt.name}; ${SPEC_RESPEC.points} pts + ${SPEC_RESPEC.n} ${SPEC_RESPEC.item}` : `Choose ${opt.name}`} accessibilityLabel={!unlocked ? unavailableActionAccessibilityLabel(`${group.name} specialization ${opt.name}`, `unlocks at level ${SPEC_LEVEL} in ${group.skills.join(', ')}; best level ${best}`) : selectedOptionAccessibilityLabel(`${group.name} specialization`, `${opt.name}; ${opt.note}${specs[group.id] && specs[group.id] !== opt.id ? `; respec costs ${SPEC_RESPEC.points} E Points plus ${SPEC_RESPEC.n} ${SPEC_RESPEC.item}` : ''}`, specs[group.id] === opt.id)} accessibilitySelected={unlocked && specs[group.id] === opt.id} color={VIOLET} onPress={() => chooseSpec(group.id, opt.id)} />
                  </View> ))}
              </View> ); })}
          </Card>
          <Card title="COMPANIONS; ONE ACTIVE, BOUNDED BUFFS" accent={EMERALD}>
            <Text style={styles.note}>Companions live at your home, not a base. Unlock and level with E Points plus a named item, cap level {COMPANION_MAX}; buffs add to attack, defense and gather, and the active companion attack feeds Galactic battles.</Text>
            {COMPANIONS.map((c) => { const level = companions[c.id] ?? 0; const cost = companionLevelCost(level); return (
              <View key={c.id} style={styles.block}>
                <Row left={`${activeCompanion === c.id ? '[ACTIVE] ' : ''}${c.name}; level ${level} / ${COMPANION_MAX}`} right={level ? `atk +${c.perLevel.attack * level}; def +${c.perLevel.defense * level}; gather +${c.perLevel.gather * level}` : `${c.unlockPoints} pts + 1 ${c.unlockItem}`} color={activeCompanion === c.id ? GOLD : EMERALD} />
                <Bar pct={progressPct(level, COMPANION_MAX)} color={EMERALD} />
                <Text style={styles.note}>{c.note} Per level atk +{c.perLevel.attack}, def +{c.perLevel.defense}, gather +{c.perLevel.gather}.</Text>
                <Btn label={level === 0 ? `Welcome ${c.name} home` : activeCompanion !== c.id ? `Make ${c.name} active` : level >= COMPANION_MAX ? 'Companion maxed' : `Level ${c.name}; ${cost.points} pts + ${cost.n} ${c.unlockItem}`} accessibilityLabel={level >= COMPANION_MAX && activeCompanion === c.id ? unavailableActionAccessibilityLabel(c.name, `level ${level} of ${COMPANION_MAX}; maxed and active`) : subjectActionAccessibilityLabel(level === 0 ? 'Welcome home' : activeCompanion !== c.id ? 'Make active' : 'Level', c.name, `level ${level} of ${COMPANION_MAX}${level === 0 ? `; unlock ${c.unlockPoints} E Points plus 1 ${c.unlockItem}` : activeCompanion === c.id ? `; next level ${cost.points} E Points plus ${cost.n} ${c.unlockItem}` : '; one active companion at a time'}`)} color={EMERALD} onPress={() => companionAction(c.id)} />
              </View> ); })}
          </Card>
          <Card title="BOSS LADDER AND MONSTERS; DROP TABLES WITH ODDS" accent={MAGENTA} anchor="esc-combat">
            <Text style={styles.note}>{BOSS_TIERS.length} boss tiers across {MONSTERS.length} monsters with elements and telegraphed phases; first clear pays a once-only bonus ({bossFirstClearReward(0)} to {bossFirstClearReward(MONSTERS.length - 1)} E Points by ladder position), repeat kills pay normal rewards. Cleared {claimedBoss.length} / {MONSTERS.length}.</Text>
            <Bar pct={progressPct(claimedBoss.length, MONSTERS.length)} color={MAGENTA} />
            {MONSTERS.map((m, idx) => (
              <View key={m.name} style={styles.block}>
                <Row left={`${m.name}${m.name === featured.monster.name ? ' [FEATURED +50%]' : ''}`} right={`hp ${m.hp}; reward ${m.reward}`} color={MAGENTA} />
                <Text style={styles.note}>{BOSS_TIERS[bossTierOf(idx)]}; element {monsterElement(m)}; {bossPhaseInfo(idx)} Kills {monsterKills[m.name] ?? 0}; {claimedBoss.includes(m.name) ? 'first-clear bonus claimed' : `first clear pays once-only +${bossFirstClearReward(idx)}`}. Loot {m.loot} always; drops {monsterDrops(idx).map((d) => `${d.item} ${d.chance}%`).join(', ')}.</Text>
                <Btn label={`Fight ${m.name}`} accessibilityLabel={subjectActionAccessibilityLabel('Fight', m.name, `${BOSS_TIERS[bossTierOf(idx)]}; element ${monsterElement(m)}; health ${m.hp}; reward ${m.reward} E Points; kills ${monsterKills[m.name] ?? 0}; ${claimedBoss.includes(m.name) ? 'first-clear bonus claimed' : `first clear pays once-only plus ${bossFirstClearReward(idx)}`}`)} color={MAGENTA} onPress={() => fight(m, idx)} />
              </View>
            ))}
          </Card>
          <Card title="DUNGEON DELVE CHAINS; FOUR FLOORS, HEALTH CARRIES" accent={MAGENTA}>
            {(() => { const cur = dungeonNow; const activeDef = dungeonById(cur.activeId); return (<View>
              <Text style={styles.note}>{DUNGEONS.length} chained dungeons beneath the home, {DUNGEONS[0].floors.length} floors each in order. Entry consumes 1 key item (sink); health carries between floors with no rest inside, meal and potion buffs tick per floor, retreat or death ends the run. Each floor scales +{DUNGEON_FLOOR_HP_PCT}% monster health and +{DUNGEON_FLOOR_POWER} power past floor 1; boss phases apply as telegraphed above. Floor rewards pay once per day per dungeon (retreat cannot refarm a paid floor), chain rewards once per day, first clears once ever and open the next dungeon. A cleared dungeon seals until tomorrow. Delves {cur.runs}; floors cleared {cur.floorsCleared}; chains complete {cur.completions}.</Text>
              {activeDef ? (<View>
                <Row left={`Active delve; ${activeDef.name}`} right={`floor ${cur.floor + 1} / ${activeDef.floors.length}; health ${hp}`} color={GOLD} />
                <Bar pct={progressPct(cur.floor, activeDef.floors.length)} color={MAGENTA} />
                <View style={styles.btnRow}>
                  {(() => { const r = delveFloorReadiness(cur, { hp, points, attackLevel: levelFromXp(xp.Attack ?? 0), attackBonus: bonuses.attack, defenseBonus: bonuses.defense, activeBuff, escStreak, expedition }); return <Btn label={`Delve floor ${cur.floor + 1}; fight ${dungeonFloor(activeDef, cur.floor).monster.name}`} accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, r.reward, r.detail)} color={MAGENTA} onPress={delveFloor} />; })()}
                  {(() => { const r = retreatDelveReadiness(cur, hp, room); return <Btn label="Retreat to home" accessibilityLabel={readinessAccessibilityLabel(r.verb, r.subject, r.state, r.reward, r.detail)} color={CYAN} onPress={retreatDelve} />; })()}
                </View>
              </View>) : null}
              {DUNGEONS.map((d, di) => { const unlocked = dungeonUnlocked(cur, d.id); const sealed = cur.clearedToday.includes(d.id); const first = cur.firstClears.includes(d.id); return (
                <View key={d.id} style={styles.block}>
                  <Row left={`${di + 1}. ${d.name}${first ? ' [FIRST CLEARED]' : ''}`} right={!unlocked ? `chained; first-clear ${DUNGEONS[di - 1].name}` : sealed ? 'SEALED TODAY' : `Attack ${d.attackLevel}; entry 1 ${d.keyItem} (have ${inv[d.keyItem] ?? 0})`} color={!unlocked ? MUTED : sealed ? EMERALD : MAGENTA} />
                  <Text style={styles.note}>{d.theme} Floors; {d.floors.map((mi, fi) => { const fl = dungeonFloor(d, fi); return `${fi + 1} ${fl.monster.name} hp ${fl.hp} power ${fl.power} loot ${fl.monster.loot}, drops ${monsterDrops(mi).map((x) => `${x.item} ${x.chance}%`).join(', ')}`; }).join('; ')}. Rewards; floor +{d.floorReward} once per day, chain +{d.chainReward} once per day{first ? ', first clear claimed' : `, first clear +${d.firstClearReward} once ever`}. Paid through floor {cur.rewardedFloors[d.id] ?? 0} today.</Text>
                  <Btn label={cur.activeId === d.id ? `Delving ${d.name}; floor ${cur.floor + 1}` : `Enter ${d.name}; consume 1 ${d.keyItem}`} accessibilityLabel={cur.activeId === d.id ? unavailableActionAccessibilityLabel(d.name, `already delving; floor ${cur.floor + 1} of ${d.floors.length}`) : !unlocked ? unavailableActionAccessibilityLabel(d.name, `chained shut; first-clear ${DUNGEONS[di - 1].name} to open it`) : sealed ? unavailableActionAccessibilityLabel(d.name, 'cleared today; sealed until tomorrow') : subjectActionAccessibilityLabel('Enter', d.name, `Attack ${d.attackLevel}; consumes 1 ${d.keyItem}, you hold ${inv[d.keyItem] ?? 0}; ${d.floors.length} floors, health carries, no rest inside`)} color={MAGENTA} onPress={() => enterDungeon(d.id)} />
                </View> ); })}
            </View>); })()}
          </Card>
          <Card title="CRAFTING AND ALCHEMY" accent={VIOLET} anchor="esc-crafting">
            <Text style={styles.note}>Recipes consume inventory items gathered by skill actions, grant the output plus skill xp, and count toward crafts. Masterwork crit chance {CRAFT_CRIT_PCT}% on every craft and refine; crit grants +1 extra output and +50% xp, inputs never lost to a bad roll. Missing inputs are named on tap.</Text>
            {RECIPES.map((recipe) => {
              const missing = Object.entries(recipe.inputs).filter(([item, n]) => (inv[item] ?? 0) < n);
              const locked = levelFromXp(xp[recipe.skill] ?? 0) < recipeLevel(recipe.id);
              const inputs = Object.entries(recipe.inputs).map(([item, n]) => `${n} ${item} (have ${inv[item] ?? 0})`).join(', ');
              return (
                <View key={recipe.id} style={styles.block}>
                  <Row left={`${recipe.name}; ${recipe.skill} lvl ${recipeLevel(recipe.id)}`} right={locked ? 'LOCKED BY LEVEL' : missing.length ? 'NEED INPUTS' : 'READY'} color={locked || missing.length ? MAGENTA : EMERALD} />
                  <Text style={styles.note}>Inputs {inputs}; output {recipe.output}; +{recipe.xp} xp.</Text>
                  <Btn label={locked ? `Unlocks at ${recipe.skill} ${recipeLevel(recipe.id)}` : missing.length ? `Need inputs; ${recipe.name}` : `Craft ${recipe.output}`} accessibilityLabel={locked ? unavailableActionAccessibilityLabel(recipe.name, `unlocks at ${recipe.skill} level ${recipeLevel(recipe.id)}`) : missing.length ? unavailableActionAccessibilityLabel(recipe.name, `missing ${missing.map(([item, n]) => `${n} ${item}, have ${inv[item] ?? 0}`).join(', ')}`) : subjectActionAccessibilityLabel('Craft', recipe.output, `inputs ${inputs}; plus ${recipe.xp} ${recipe.skill} xp; masterwork crit ${CRAFT_CRIT_PCT}%`)} color={VIOLET} onPress={() => craft(recipe)} />
                </View>
              );
            })}
          </Card>
          <Card title="REFINING CHAINS" accent={GOLD}>
            <Text style={styles.note}>Refine gathered resources up the chain; outputs feed recipes, sockets and home or base upgrades. Level-gated, inputs consumed.</Text>
            {REFINING.map((step) => {
              const locked = levelFromXp(xp[step.skill] ?? 0) < step.level;
              const inputs = Object.entries(step.inputs).map(([item, n]) => `${n} ${item} (have ${inv[item] ?? 0})`).join(', ');
              return (
                <View key={step.id} style={styles.block}>
                  <Row left={`${step.name}; ${step.skill} lvl ${step.level}`} right={locked ? 'LOCKED' : `+${step.xp} xp`} color={locked ? MAGENTA : GOLD} />
                  <Text style={styles.note}>Inputs {inputs}; output {step.output}.</Text>
                  <Btn label={locked ? `Unlocks at ${step.skill} ${step.level}` : `Refine ${step.output}`} accessibilityLabel={locked ? unavailableActionAccessibilityLabel(step.name, `unlocks at ${step.skill} level ${step.level}`) : subjectActionAccessibilityLabel('Refine', step.output, `inputs ${inputs}; plus ${step.xp} ${step.skill} xp`)} color={GOLD} onPress={() => refine(step)} />
                </View>
              );
            })}
          </Card>
          <Card title="RESOURCES AND FISH CODEX" accent={CYAN}>
            <Text style={styles.note}>Gathering happens through skill actions above; their items are the resources below. Codex values are prototype E Point values.</Text>
            {(Object.entries(RESOURCES) as [string, typeof RESOURCES.ores][]).map(([category, items]) => (
              <View key={category} style={styles.block}>
                <Row left={`${category}; ${items.length} resources`} right={`top value ${Math.max(...items.map((r) => r.value))}`} color={CYAN} />
                <Text style={styles.note}>{items.map((r) => `${r.name} (${r.skill} ${r.level}, ${r.value})`).join('; ')}</Text>
              </View>
            ))}
            <Row left={`Fish species caught; ${FISH_SPECIES.filter((f) => (fishLog[f.name] ?? 0) > 0).length} / ${FISH_SPECIES.length}`} right={`milestone ${collectionMilestone(FISH_SPECIES.filter((f) => (fishLog[f.name] ?? 0) > 0).length, FISH_SPECIES.length)}%`} color={EMERALD} />
            <Text style={styles.note}>Fishing rolls a species weighted by your Fishing level {levelFromXp(xp.Fishing ?? 0)}; eligible species level {levelFromXp(xp.Fishing ?? 0) + 4} and below. Top odds now at {spotById(fishingSpot).name}{baitChoice ? ` with ${baitById(baitChoice)?.name}` : ''}; {[...fishWeights(levelFromXp(xp.Fishing ?? 0), fishingSpot, baitChoice)].sort((a, b) => b.pct - a.pct).slice(0, 4).map((x) => `${x.species.name} ${x.pct}%`).join(', ')}; rarest eligible {[...fishWeights(levelFromXp(xp.Fishing ?? 0), fishingSpot, baitChoice)].sort((a, b) => a.pct - b.pct)[0].species.name} {[...fishWeights(levelFromXp(xp.Fishing ?? 0), fishingSpot, baitChoice)].sort((a, b) => a.pct - b.pct)[0].pct}%.</Text>
            <Text style={styles.note}>Species mastery ranks at {MASTERY_RANKS.map((r) => `${r.catches} catches ${r.name} (+${r.xpPct}% xp for that species)`).join('; ')}; capped at +{Math.max(...MASTERY_RANKS.map((r) => r.xpPct))}%.</Text>
            {[...FISH_SPECIES].filter((f) => (fishLog[f.name] ?? 0) > 0).sort((a, b) => (fishLog[b.name] ?? 0) - (fishLog[a.name] ?? 0)).slice(0, 6).map((f) => { const m = speciesMastery(fishLog[f.name] ?? 0); return (<View key={`mastery-${f.name}`}><Row left={`${f.name}; ${m.name}`} right={`caught x${fishLog[f.name]}; +${m.xpPct}% xp${m.nextAt ? `; next ${m.nextName} at ${m.nextAt}` : '; max rank'}`} color={EMERALD} /><Bar pct={m.nextAt ? progressPct(fishLog[f.name] ?? 0, m.nextAt) : 100} color={EMERALD} /></View>); })}
            <Text style={styles.note}>{FISH_SPECIES.map((f) => `${f.name} (lvl ${f.level}, ${f.xp} xp, ${f.value}, caught x${fishLog[f.name] ?? 0}, ${speciesMastery(fishLog[f.name] ?? 0).name})`).join('; ')}</Text>
          </Card>
          <Card title={`QUEST CHAIN; ${QUEST_CHAIN.length} STEPS IN ORDER`} accent={VIOLET}>
            <Text style={styles.note}>Quests claim strictly in order; only the current step can pay, later steps stay locked even if their counter is already met.</Text>
            {questChainStatus(counts, claimed).map((q) => (
              <View key={q.name} style={styles.block}>
                <Row left={`${q.step}. ${q.name}`} right={q.state === 'done' ? 'DONE' : q.state === 'locked' ? `LOCKED; after ${q.lockedBy}` : q.canClaim ? 'READY TO CLAIM' : `${q.progress} / ${q.target}`} color={q.state === 'done' ? EMERALD : q.state === 'locked' ? MUTED : GOLD} />
                <Text style={styles.note}>{q.goal}; reward {q.reward} E Points{q.state === 'locked' ? `; progress ${q.progress} / ${q.target} is kept, claim opens in order` : ''}.</Text>
                {q.state === 'current' ? <Btn label={q.canClaim ? `Claim quest reward; +${q.reward}` : `Current quest; ${q.progress} / ${q.target}`} accessibilityLabel={claimAccessibilityLabel(`${q.name} quest`, q.canClaim ? 'ready' : 'incomplete', q.reward, `${q.progress} of ${q.target}; ${q.goal}`)} color={VIOLET} onPress={() => claimQuest(q)} /> : null}
              </View>
            ))}
          </Card>
          <Card title="HOME; ROOMS WITH EFFECTS" accent={CYAN} anchor="esc-home">
            <View style={styles.btnRow}>{HOME_ROOMS.map((r) => <Btn key={r} label={r} accessibilityLabel={selectedOptionAccessibilityLabel('Home room', `${r}; ${ROOM_EFFECTS[r] ? ROOM_EFFECTS[r].note : ''}`, room === r)} accessibilitySelected={room === r} color={room === r ? GOLD : CYAN} onPress={() => { setRoom(r); setMsg(`You enter your ${r}; ${ROOM_EFFECTS[r] ? ROOM_EFFECTS[r].note : ''}`); }} />)}</View>
            <Text style={styles.note}>Current room; {room}. {ROOM_EFFECTS[room] ? ROOM_EFFECTS[room].note : ''} Homes, not bases; defeat respawns you in the Parlour.</Text>
            {HOME_UPGRADES.map((def) => {
              const level = homeUp[def.id] ?? 0; const cost = def.costs[Math.min(level, UPGRADE_MAX - 1)];
              return (
                <View key={def.id} style={styles.block}>
                  <Row left={`${def.name}; level ${level} / ${UPGRADE_MAX}`} right={level >= UPGRADE_MAX ? 'MAX' : `${cost.points} pts + ${cost.n} ${cost.item}`} color={CYAN} />
                  <Text style={styles.note}>{def.buff}. {upgradeQuote(def, level, points, inv, bank).line}</Text>
                  <Btn label={level >= UPGRADE_MAX ? 'Home upgrade maxed' : `Upgrade ${def.name}`} accessibilityLabel={level >= UPGRADE_MAX ? unavailableActionAccessibilityLabel(def.name, `level ${level} of ${UPGRADE_MAX}; maxed`) : subjectActionAccessibilityLabel('Upgrade', def.name, `level ${level} of ${UPGRADE_MAX}; costs ${cost.points} E Points plus ${cost.n} ${cost.item}; ${def.buff}`)} color={CYAN} onPress={() => buyUpgrade(def, 'home')} />
                </View>
              );
            })}
          </Card>
          <Card title="EQUIPMENT; TAP TO EQUIP OWNED GEAR" accent={GOLD}>
            {EQUIPMENT.map((e) => {
              const have = (inv[e.item] ?? 0) + (bank[e.item] ?? 0);
              const isOn = equipped[e.slot] === e.item;
              return (
                <View key={e.item} style={styles.block}>
                  <Row left={`${isOn ? '[EQUIPPED] ' : ''}${e.item}`} right={`${e.slot}; owned ${have}`} color={isOn ? GOLD : MUTED} />
                  <Text style={styles.note}>{e.note}</Text>
                  <Btn label={isOn ? 'Unequip' : 'Equip'} accessibilityLabel={isOn ? subjectActionAccessibilityLabel('Unequip', e.item, `${e.slot} slot; owned ${have}; ${e.note}`) : have > 0 ? subjectActionAccessibilityLabel('Equip', e.item, `${e.slot} slot; owned ${have}; ${e.note}`) : unavailableActionAccessibilityLabel(e.item, `not owned yet; gather, smith, quest or fight for it; ${e.slot} slot`)} color={isOn ? MAGENTA : GOLD} onPress={() => {
                    if (isOn) { const next = { ...equipped }; delete next[e.slot]; setEquipped(next); setMsg(`Unequipped ${e.item}.`); }
                    else if (have > 0) { setEquipped({ ...equipped, [e.slot]: e.item }); setMsg(`Equipped ${e.item}; ${e.note}`); }
                    else setMsg(`You do not own ${e.item} yet; gather, smith, quest or fight for it.`);
                  }} />
                </View>
              );
            })}
          </Card>
          <Card title="GEAR SETS AND GEM SOCKETS" accent={VIOLET}>
            {GEAR_SETS.map((set) => {
              const worn = set.pieces.filter((piece) => Object.values(equipped).includes(piece)).length;
              return <Row key={set.id} left={`${set.name}; ${set.pieces.join(', ')}`} right={`${worn} / ${set.pieces.length}; 2pc ${set.twoBonus}; full ${set.fullBonus}`} color={worn >= 2 ? GOLD : MUTED} />;
            })}
            <Text style={styles.note}>Socket a gem from inventory into an equipped slot; the gem is consumed and its bonus applies while socketed. Current sockets; {Object.entries(sockets).length ? Object.entries(sockets).map(([slot, gem]) => `${slot}: ${gem}`).join('; ') : 'none'}.</Text>
            {Object.entries(sockets).length === 0 ? (() => { const empty = escSocketsEmptyCopy(Object.keys(SOCKET_GEMS).reduce((a, gem) => a + (inv[gem] ?? 0), 0)); return <EmptyState title={empty.title} detail={empty.detail} accent={VIOLET} announce />; })() : null}
            <Text style={styles.note}>Enchantment scrolls; permanent per-slot enchant cap +{ENCHANT_MAX}, each level consumes a gem plus E Points. Total bonuses atk +{enchantBonuses(enchants).attack}, def +{enchantBonuses(enchants).defense}, gather +{enchantBonuses(enchants).gather}, capped.</Text>
            {ENCHANT_SLOTS.map((slot) => { const level = enchants[slot] ?? 0; const cost = enchantCost(level); return (
              <View key={`enchant-${slot}`} style={styles.block}>
                <Row left={`${slot} enchantment +${level} / ${ENCHANT_MAX}`} right={level >= ENCHANT_MAX ? 'MAX' : `${cost.points} pts + ${cost.n} ${cost.item} (have ${inv[cost.item] ?? 0})`} color={VIOLET} />
                <Btn label={level >= ENCHANT_MAX ? `${slot} enchant maxed` : `Enchant ${slot} to +${level + 1}`} accessibilityLabel={level >= ENCHANT_MAX ? unavailableActionAccessibilityLabel(`${slot} enchantment`, `plus ${level} of ${ENCHANT_MAX}; maxed`) : subjectActionAccessibilityLabel('Enchant', `${slot} to plus ${level + 1}`, `cap plus ${ENCHANT_MAX}; costs ${cost.points} E Points plus ${cost.n} ${cost.item}, you hold ${inv[cost.item] ?? 0}`)} color={VIOLET} onPress={() => enchantSlot(slot)} />
              </View> ); })}
            {Object.entries(SOCKET_GEMS).filter(([gem]) => (inv[gem] ?? 0) > 0).map(([gem, bonus]) => (
              <View key={gem} style={styles.block}>
                <Row left={`${gem} x${inv[gem]}`} right={`atk +${bonus.attack}; def +${bonus.defense}; gather +${bonus.gather}`} color={VIOLET} />
                <View style={styles.btnRow}>
                  {['Weapon', 'Tool', 'Charm', 'Garment'].map((slot) => <Btn key={slot} label={`Socket into ${slot}`} accessibilityLabel={subjectActionAccessibilityLabel('Socket', `${gem} into ${slot}`, `owned ${inv[gem]}; attack plus ${bonus.attack}, defense plus ${bonus.defense}, gather plus ${bonus.gather}; gem consumed${sockets[slot] ? `; replaces ${sockets[slot]}` : ''}`)} color={VIOLET} onPress={() => socketGem(slot, gem)} />)}
                </View>
              </View>
            ))}
            {Object.keys(SOCKET_GEMS).every((gem) => (inv[gem] ?? 0) === 0) && Object.entries(sockets).length > 0 ? (() => { const empty = escSocketsEmptyCopy(0); return <EmptyState title="No socket gems in inventory" detail={empty.detail} accent={VIOLET} announce />; })() : null}
          </Card>
          <Card title="INVENTORY AND BANK" accent={GOLD}>
            {Object.keys(inv).length === 0 ? (() => { const empty = escInventoryEmptyCopy(Object.keys(bank).length); return <EmptyState title={empty.title} detail={empty.detail} accent={GOLD} announce />; })() : null}
            {Object.entries(inv).map(([item, n]) => <Row key={item} left={item} right={`inv ${n}; bank ${bank[item] ?? 0}`} />)}
            <Btn label="Deposit all to bank" accessibilityLabel={Object.keys(inv).length ? subjectActionAccessibilityLabel('Deposit', 'all inventory to bank', `${Object.keys(inv).length} item kinds carried`) : unavailableActionAccessibilityLabel('Deposit all to bank', 'inventory empty')} color={GOLD} onPress={() => { const b = { ...bank }; Object.entries(inv).forEach(([k, v]) => { b[k] = (b[k] ?? 0) + v; }); setBank(b); setInv({}); setMsg('Deposited all to bank.'); }} />
            <Btn label="Withdraw all from bank" accessibilityLabel={Object.keys(bank).length ? subjectActionAccessibilityLabel('Withdraw', 'all bank goods to inventory', `${Object.keys(bank).length} item kinds banked`) : unavailableActionAccessibilityLabel('Withdraw all from bank', 'bank empty')} color={CYAN} onPress={() => { const i2 = { ...inv }; Object.entries(bank).forEach(([k, v]) => { i2[k] = (i2[k] ?? 0) + v; }); setInv(i2); setBank({}); setMsg('Withdrew all from bank.'); }} />
          </Card>
          <Card title="SHOP AND GRAND EXCHANGE; PROTOTYPE PRICES" accent={MAGENTA}>
            <Text style={styles.note}>Prototype prices in E Points only; not a real market, not real money.</Text>
            {SHOP.map((s) => (
              <View key={s.item} style={styles.block}>
                <Row left={s.item} right={`${s.price} E Points`} color={MAGENTA} />
                <View style={styles.btnRow}>
                  <Btn label="Buy" accessibilityLabel={points >= s.price ? subjectActionAccessibilityLabel('Buy', s.item, `${s.price} E Points prototype price; you hold ${points}; owned ${inv[s.item] ?? 0}`) : unavailableActionAccessibilityLabel(s.item, `needs ${s.price} E Points, you hold ${points}`)} color={EMERALD} onPress={() => { if (points < s.price) { setMsg('Not enough E Points.'); return; } setPoints(points - s.price); setInv({ ...inv, [s.item]: (inv[s.item] ?? 0) + 1 }); setMsg(`Bought ${s.item}.`); }} />
                  <Btn label="Sell" accessibilityLabel={(inv[s.item] ?? 0) >= 1 ? subjectActionAccessibilityLabel('Sell', s.item, `prototype price ${Math.floor(s.price * 0.8)} E Points back; owned ${inv[s.item] ?? 0}`) : unavailableActionAccessibilityLabel(`Sell ${s.item}`, 'none in inventory')} color={GOLD} onPress={() => { if ((inv[s.item] ?? 0) < 1) { setMsg(`No ${s.item} in inventory to sell.`); return; } setInv({ ...inv, [s.item]: inv[s.item] - 1 }); setPoints(points + Math.floor(s.price * 0.8)); setMsg(`Sold ${s.item} at prototype price.`); }} />
                </View>
              </View>
            ))}
          </Card>
          <Card title="KNOWLEDGE QUIZ; DAILY BUFF" accent={VIOLET} anchor="quiz">
            {(() => { const att = quizAttemptState(quizAttempts, dayKey()); const done = quizDay === dayKey(); return (<View>
            <Text style={styles.line}>{att.locked && !done ? 'Quiz locked for today; attempts used. New question tomorrow.' : quiz.q}</Text>
            <Text style={styles.note}>One quiz per calendar day, {QUIZ_MAX_ATTEMPTS} attempts total, from a {QUIZ_BANK.length}-question market and knowledge bank, no repeats until the whole bank has been answered ({quizSeen.length} / {QUIZ_BANK.length} seen this cycle, persisted). Attempts left today; {done ? 0 : att.left}. Correct inside the limit; +{QUIZ_REWARD_POINTS} E Points and {quiz.buff}, +{QUIZ_BUFF_PCT}% xp for your next {QUIZ_BUFF_ACTIONS} skill actions. Buff actions left; {buffActions}.</Text>
            <Bar pct={progressPct(quizSeen.length, QUIZ_BANK.length)} color={VIOLET} />
            {done ? <Text style={styles.line}>Answered today; {buff || quiz.buff} earned. New quiz tomorrow.</Text> : att.locked ? <Text style={styles.line}>Attempts exhausted today; no reward or buff, and that question counts as seen. Knowledge first, then power; return tomorrow.</Text> : (
              <View style={styles.btnRow}>
                {quiz.options.map((a, i) => <Btn key={a} label={`Answer ${a}`} accessibilityLabel={subjectActionAccessibilityLabel('Answer the daily quiz', a, `attempt ${att.used + 1} of ${QUIZ_MAX_ATTEMPTS}; correct pays ${QUIZ_REWARD_POINTS} E Points plus ${quiz.buff}`)} color={VIOLET} onPress={() => { const next = recordQuizAttempt(quizAttempts, dayKey()); setQuizAttempts(next); if (i === quiz.answer) { setBuff(quiz.buff); setQuizDay(dayKey()); setQuizSeen(quizSeen.length + 1 >= QUIZ_BANK.length ? [] : [...quizSeen, quizIdx]); setBuffActions(QUIZ_BUFF_ACTIONS); setPoints(points + QUIZ_REWARD_POINTS); const expNote = noteExpedition('quiz'); setMsg(`Correct on attempt ${next.count} of ${QUIZ_MAX_ATTEMPTS}; ${quiz.buff} active for ${QUIZ_BUFF_ACTIONS} actions,  +${QUIZ_REWARD_POINTS} E Points.${expNote}`); } else if (next.count >= QUIZ_MAX_ATTEMPTS) { setQuizSeen(quizSeen.length + 1 >= QUIZ_BANK.length ? [] : [...quizSeen, quizIdx]); setMsg(`Not yet; attempt ${next.count} of ${QUIZ_MAX_ATTEMPTS} used, quiz locked until tomorrow with no reward. That question counts as seen.`); } else setMsg(`Not yet; knowledge first, then power. ${QUIZ_MAX_ATTEMPTS - next.count} attempt left today.`); }} />)}
              </View>
            )}
            <Text style={styles.note}>{QUIZ_BANK.length} questions, each with its own named buff; the cycle resets only after every question has been seen once. {QUIZ_MAX_ATTEMPTS} attempts stop {quiz.options.length}-option brute force while keeping one honest retry.</Text>
            </View>); })()}
          </Card>
        </View>
      ))}
    </View>
  );
}
