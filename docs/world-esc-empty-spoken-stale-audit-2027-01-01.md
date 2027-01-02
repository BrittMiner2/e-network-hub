# World/Play ESC empty states, spoken labels, stale count truth, audit + Hermes S14; Jan 1, 2027 (Lane 4s)

Smooth pocket, every door speaks its name. The E School World and
Play ESC stacks stop dead-ending on plain note lines, repeated
buttons stop speaking a bare Buy, Sell, Equip or Socket, select
buttons speak their selected state, and hard-coded counts read
their source constants. This is the next empty-state candidate
Lane 4r named: the remaining plain note lines in the World and
Play ESC stacks. Nothing published, no account, no spend, no APK
built, no device test claimed, no WebP swap, no rewards decision.

## WARNING: do not overwrite the shell

App.tsx is the Lane 4g shell (15.0 KiB, untouched this lane; Home
eager, six tabs lazy). Never paste a monolith App.tsx over it.
World empty copy is pure in src/games/multiverse.ts
(multiverseEmptyCopy), ESC empty copy and spoken-label helpers are
pure in src/games/progression.ts (escInventoryEmptyCopy,
escSocketsEmptyCopy, subjectActionAccessibilityLabel,
unavailableActionAccessibilityLabel), all wired in
src/screens/ESchool.tsx (World and Play ESC lanes), and the
audit/Hermes refresh is scripts/audit-bundle.cjs plus
scripts/hermes-profile-packet.cjs. Catalog unchanged: 51
catalogued, 50 visible with Rewards flag-hidden.

## Built: World empty states, state-aware

Audit findings, all fixed; each renders the shared EmptyState
block announcing politely, with an honest next step and its gate:
- Multiverse log with no entries rendered nothing at all. It now
  names the first actions that write there; online play, onchain
  staking, NFT minting and ENET delivery stay gated either way.
- Minion trips with none on the road rendered nothing. Copy
  differs by state: owned minions standing idle get sent below;
  no minions names the cheapest first buy and the exact points
  held.
- Grand Exchange with no open orders and no history rendered
  nothing under the book. Orders copy names labelled house
  liquidity, no fake players, escrow, the fee burn and expiry
  from source constants; history copy names settle and the
  no buy-craft-sell loop rule.
- Staking vault with no open stakes rendered nothing. Copy is
  balance-aware: enough points points at the 500/2,000 stakes,
  short balance names the exact have-count and earning first;
  in-game only, onchain staking gated either way.
- Local trade offers with none open rendered nothing. Copy
  names the snapshot board and escrow doors; online trading
  stays backend gated, never faked.
- Home decoration grid all empty dead-ended at one plain note
  line of empty cells. It now renders EmptyState counting
  filled of total cells, differing by furniture owned (place a
  piece) versus none owned (Cosmic Bazaar crates supply them).

## Built: Play ESC empty states, state-aware

- Inventory empty dead-ended at one plain note line. It now
  renders EmptyState differing by bank state: bank holding
  goods names the banked kind count and withdraw; both empty
  names the first gathering skills. Homes, not bases.
- No gems socketed was only a trailing "none" in a note, and no
  gems held was a second plain note line. Both now render
  EmptyState differing by gems held (socket one below, gem
  consumed) versus none held (monster drops and Jewelcrafting
  supply them); the no-gems block only stands when sockets are
  already filled, so the two never stack.
- Audited, already true, left alone: card collection empty
  state (Lane 4q), Daily/Tools empty states (Lane 4r), active
  buff and gear-set none rows (standing state, next step in the
  same card), Mira chain complete line, quiz answered/locked
  lines.

## Built: spoken labels

- Two pure helpers carry the pattern: subject labels name action,
  subject, cost, held count and real state; unavailable labels
  name the subject, the exact reason and that a tap explains, so
  a tap that cannot act never speaks the action.
- World repeated buttons wired: minion Buy and Send (task,
  minutes, supplies, reward, slots busy), trip Claim through the
  Lane 4r claim label (returned ready versus back-at time,
  incomplete never speaks Claim) and Recall, slot/speed
  upgrades, Grand Exchange buy/sell/cancel (limit, held, escrow,
  expiry; sell short never speaks Sell), stake buttons and
  stake Claim (unlocked ready versus locked-to date), paper
  buy/sell (snapshot date, held, educational only), transport
  buys, trade offer accept/decline/cancel, cape buys (owned
  never speaks Buy), bazaar buys, candy craft/eat, Mira answers
  with lesson count, Eden answers, rift paths with depth,
  furniture placement, extended bosses (cleared and short-wins
  never speak Challenge).
- World select buttons speak selected state through
  selectedOptionAccessibilityLabel: realm travel (current realm
  selected, secret Aetheria unavailable with its gate), faction
  with its cosmetic perk, Facilitator win-path.
- ESC repeated buttons wired: fishing spot and bait selects
  (locked spot unavailable with exact level), consume, spec
  options (locked group unavailable with best level, respec
  cost named), companion welcome/active/level/maxed, Fight with
  tier, element, health, reward and first-clear state, dungeon
  Enter (chained, sealed and already-delving unavailable with
  the exact reason), recipe and refine (locked and missing
  inputs named), quest Claim through the claim label, home room
  select with room effect, home upgrades, Equip/Unequip naming
  item, slot, owned count and note (unowned never speaks
  Equip), enchant and Socket naming gem, slot, bonuses and
  replacement, deposit/withdraw with kind counts, shop Buy and
  Sell naming item, prototype price, held points and owned
  count, quiz answers with attempt count and reward.

## Built: stale count truth

- World: system count reads MULTIVERSE_SYSTEMS.length instead of
  "Thirty"; ENET rate reads POINTS_PER_ENET; Grand Exchange fee
  and expiry read GE_FEE_PCT and GE_EXPIRY_DAYS; vault lock and
  bonus read VAULT_LOCK_DAYS and VAULT_BONUS_PCT in copy, button
  labels, stake and claim messages alike; realm count reads
  REALM_MAP.length and the Aetheria gate reads
  AETHERIA_REP_REQUIRED in copy, label and travel handler;
  faction names and switch cooldown read FACTIONS and
  FACTION_SWITCH_COOLDOWN_DAYS; card level cap, evolve level and
  wins, and re-path cooldown read CARD_LEVEL_CAP,
  CARD_EVOLVE_MIN_LEVEL, CARD_EVOLVE_MIN_WINS and
  CARD_REPATH_COOLDOWN_DAYS; Eden attempts read
  EDEN_ATTEMPTS_PER_DAY; rift depth reads RIFT_DEPTHS; map
  fragments read MAP_FRAGMENTS_PER_MAP; decor cells read
  DECOR_GRID_CELLS in the empty grid, placement bounds and
  message.
- ESC: combo cap derives from comboMultiplier(COMBO_CAP)
  instead of a hard-coded x1.50; monster win streak bonus cap
  was stated 100 while the handler paid capped at 25, now
  MONSTER_STREAK_BONUS_CAP in handler, message and row alike,
  and the Galactic battle streak row stated 100 while its
  handler capped at 30, now BATTLE_STREAK_BONUS_CAP the same
  way; bait cap and species floor read BAIT_RARE_CAP_PCT and
  BAIT_RARE_MIN_SPECIES_LEVEL in copy, label, message and
  fishWeights; buff caps read BUFF_CAPS; boss tiers and first
  clear range read BOSS_TIERS.length and bossFirstClearReward;
  dungeon and floor counts read DUNGEONS; mastery cap derives
  from MASTERY_RANKS; quest chain title counts QUEST_CHAIN;
  quiz reward reads QUIZ_REWARD_POINTS in copy, label, handler
  and message, and the attempts line counts QUIZ_MAX_ATTEMPTS
  and the option count instead of "Two attempts, three-option".
- Audited, already true, left alone: pack odds and foil chance,
  fusion and awakening caps, companion cap, craft crit, dungeon
  floor scaling, enchant cap, quiz bank and buff figures,
  Finder catalog stale states (51/50).

## Built: audit + Hermes refresh

- npm run audit:bundle prices Lane 4s: 19 EmptyState uses
  counted from source (9 at Lane 4r close, plus 7 World and 3
  ESC), multiverse 74.5 KiB and esc 23.0 KiB lazy behind
  E School with multiverseBytes and escBytes JSON fields,
  progression, dapps and enet unchanged lazy, eager closure
  unchanged by this lane. Finder catalog reads 51 surfaces
  counted from source (50 visible with Rewards flag-hidden).
- Current truth recomputed: app source 918.6 KiB across 45
  files, shell 15.0 KiB with 6 lazy tabs, bundled assets
  421.3 KiB across 19 files, eager closure 188.3 KiB across 15
  files (Hermes packet), rewards 104.3 KiB across 5 files lazy
  and flag-hidden, staged WebP still not bundled, C1 to C5
  none cut.
- Hermes packet: stale-APK line reads predates Lanes 4g to 4s,
  scenario S14 covers the World/Play ESC empty states and
  spoken labels on device beside S13, protocol names
  S10/S11/S12/S13/S14 notes. Device columns stay blank; nothing
  here is a measured frame time or a heard label.

## Tests

- 16 new Lane 4s logic guards: World empty copy log/trips,
  orders/history, stakes balance-aware, offers/furniture gates,
  ESC inventory bank-aware, sockets/gems state-aware, subject
  and unavailable spoken labels, stale constants agree with
  source, empty wiring announces, World repeated buttons speak
  subject and state, ESC repeated buttons speak subject and
  state, stale hard-coded counts removed in World and ESC,
  audit World/ESC lazy fields, Hermes S14, catalog 51/50
  unchanged. Older assertions updated for the 4g to 4s
  stale-APK line and the S1 to S14 checklist gate.
- Typecheck clean. Logic count by direct count at close is
  stated in the README Lane 4s section (1091 at Lane 4r close
  and task open, plus parallel Finder guards landed during the
  lane and the 16 Lane 4s guards). Rewards 31 + 8 PASS,
  untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. The plain-note empty-state sweep across E School lanes
  is complete; next candidates are spoken-label depth on the
  remaining World claim buttons whose readiness the screen
  cannot yet prove (alliance tier, Card Pass, codex, craft and
  synergy quests), each needing its readiness read from source
  before a claim label can speak honestly.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (World and ESC empty states heard with honest
  next steps, repeated buttons naming subject and state,
  unavailable taps never speaking the action, select buttons
  speaking selected state, Hermes S1 to S14, plus every Lane
  4g to 4r gate), keystore backup, Play answers, explicit
  publish approval. No APK built, nothing published in this
  lane.
