# Last bare buttons outside the shell readiness audit (Jan 1, 2027; Lane 4ab, 1.1.7 source, not published)

Smooth pocket, plain truth: Lane 4aa named the next bare-button
candidates, and this lane closed every one of them. Galactic and
ESC game toggle, ESC rest, skill action, bait and consumable sink
craft, delve floor and retreat in Play, plus the Ideas, More, Pro
and Watchlist screen buttons outside E School: eighteen call sites,
all with real handlers, all wired. A source count now reads zero
bare Btn labels in every screen; the ten App.tsx shell buttons stay
behind the shell-unchanged rule, untouched at 15,346 bytes.

## Built

- Same one spoken shape as Lanes 4u to 4aa
  (`readinessAccessibilityLabel` in src/games/progression.ts,
  untouched this lane; the non-E-School modules carry the same
  shape in their label field): ready speaks the visible verb,
  subject and exact standing; incomplete never speaks the verb
  and tap explains. Visible labels unchanged everywhere.
- Pure readiness reads in src/games/progression.ts:
  - `gameToggleReadiness`: already-chosen or switch-from exact,
    Play lane landing from the standing lane, deck, collection
    and wins or health, energy and room standing, shared wallet
    unchanged, one save, nothing spent, claimed or reset.
  - `restReadiness`: health before and after with never-lowered
    standing, energy set to exactly the room figure from the
    standing energy, lower-than-standing spoken when it applies,
    Parlour Hearth level in the math, room note, no points move.
  - `skillActionReadiness`: energy gate exact with shortfall;
    ready names cost and energy after, level and xp before and
    after, exact xp gain, item gain and owned before and after,
    combo, quiz, meal or potion, specialization and room
    multipliers, featured resource extra and expedition advance.
    Fishing speaks the spot actually used with level fallback,
    bait consumed, unbaited or none chosen, eligible species
    count, top catch odds, species level range and xp as a
    bounded range by species, mastery and featured standing;
    the roll is never promised ahead.
  - `craftSinkReadiness`: missing-input gate exact with shortfall
    per input; ready names inputs consumed before and after,
    owned output before and after, xp skill and gain, crafts
    count, and no masterwork crit roll on this sink craft. Bait
    and consumable call sites both read it.
  - `delveFloorReadiness`: no-active-delve incomplete; ready
    names dungeon, floor, monster health and power with floor
    scaling, attack roll range, defense, rounds range, damage
    taken range against standing health with survive-every-roll,
    death-possible or death-certain spoken exact, respawn health
    and energy, carried-points loss figure, floor, chain and
    first-clear rewards with paid-today standing, guaranteed
    loot, drop odds, Attack xp, streak, buff tick, seal or
    health-carries standing and expedition advance. Random
    attack and drops speak bounded ranges only.
  - `retreatDelveReadiness`: destructive and immediate on one
    tap with no confirmation step, spoken exact; floor, entry
    key spent, paid floors stay paid with paid-through figure,
    health unchanged, re-entry key named.
- Pure readiness reads in src/navigation.ts (eager with the
  shell, priced below):
  - `openAerickFacebookReadiness`: external step spoken before
    the tap, exact single-source URL, publishing never from this
    app, nothing sent, signed or posted, fallback address note
    standing.
  - `hubNavigateReadiness`: Ideas Play and Watchlist, Watchlist
    Tools and More back-to-E-School destinations exact, lane
    names from ESCHOOL_LANES, one save, navigation only, dated
    snapshot and no-trigger-no-trade standing where it applies.
    The More PillButton carries the detail as its hint; its
    visible and spoken label stay the same words.
- Pure readiness reads in src/emojiPack.ts:
  - `shareEmojiReadiness`: unknown design incomplete; ready
    speaks the system share-sheet external step before the tap,
    text only with the image file not attached, Discord code,
    pack count and install routes from source, nothing sent
    until a recipient is chosen, selectable-code fallback.
- Pure readiness reads in src/commerce.ts:
  - `clearCartReadiness`: empty incomplete; ready speaks
    destructive immediate one tap with no confirmation step,
    items, lines, names, quantities and launch-price total
    removed, saved cart empties, order history untouched, no
    payment taken.
  - `refreshOrderExpiryReadiness`: stale count and order ids
    expiring past ORDER_EXPIRY_DAYS, or nothing-expires standing
    exact, awaiting and total counts, records stay in history,
    cancelled and expired untouched, no payment taken.
- Pure readiness reads in src/dapps.ts:
  - `watchlistPickReadiness`: already-chosen or switch-from,
    typed prices kept, rank, name, chain, route, snapshot print,
    spoken age, source, stale or fresh board, live print or
    snapshot distance standing, trigger, stop, targets, reward
    to risk, trigger standing, risk note, grades and trades
    nothing.
  - `createProofGradeReadiness`: handler gate order exact, no
    pick and invalid proof fields incomplete with the refusal
    spoken; ready names proof checksum, snapshot, spoken age,
    stale standing and levels; no usable later price speaks
    create-and-ask with grading nothing yet and no invented
    price; entered dated prices speak the exact grade outcome,
    percent from call and R record, never-triggered scoring no
    R and never a win.
- Single-source constants: SKILL_ACTION_ENERGY_COST,
  ESC_START_HEALTH, ESC_START_ENERGY and MONSTER_KILL_ATTACK_XP
  in src/games/esc.ts price the skill handler, fresh and reset
  health and energy, room-rest defaults, monster-kill xp in
  fight and delve, and the spoken labels; BAIT_CRAFT_SKILL and
  BAIT_CRAFT_XP price the bait craft handler and label;
  ORDER_EXPIRY_DAYS now prices the Pro visible expiry copy, the
  refresh note and empty-orders detail beside the expiry engine
  and labels; EMOJI_PACK.length prices the share text and label;
  AERICK_FACEBOOK_URL prices the Ideas handler, its fallback
  note, the More channel link and the spoken label;
  WATCHLIST_PROOF_VERSION, WATCHLIST_PROOF_SYMBOL_MIN and
  WATCHLIST_PROOF_SYMBOL_MAX price the proof codec, its refusal
  copy and the labels. Visible copy unchanged.
- Wiring in src/screens/ESchool.tsx, Ideas.tsx, More.tsx,
  Pro.tsx and Watchlist.tsx only; visible labels unchanged,
  spoken labels carry the state. App.tsx shell untouched at
  15,346 bytes, 15.0 KiB with 6 lazy tabs; screen bodies stay in
  src/screens/.

## Bundle audit + Hermes

- Bundle audit Lane 4ab line prices progression 129.7 KiB and
  esc 23.3 KiB lazy behind E School Play, commerce 14.4 KiB
  behind Pro, emojiPack 9.8 KiB behind More and dapps 34.5 KiB
  behind Watchlist and E School, beside galactic 26.3 KiB and
  multiverse 107.4 KiB; navigation 7.7 KiB is eager with the
  shell, so its navigate and external-link readiness prices
  into the eager closure, now 191.7 KiB across 15 files (188.7
  KiB at Lane 4aa close), shell bytes unchanged. App source
  1080.4 KiB across 45 files, shell 15.0 KiB with 6 lazy tabs,
  rewards 104.3 KiB across 5 files lazy and flag-hidden,
  bundled assets 421.3 KiB across 19 files, staged WebP still
  not bundled, 19 EmptyState uses counted from source, Finder
  catalog 51 surfaces counted from source (50 visible, Rewards
  flag-hidden), C1 to C5 none cut.
- Hermes packet adds scenario S23 for the Lane 4ab readiness
  labels beside S22, destructive one-tap retreat and clear
  cart, share-sheet and browser external steps, bounded fish
  and delve ranges and death standing included; stale-APK line
  reads predates Lanes 4g to 4ab, protocol names S10 to S23
  notes. Device columns stay blank; nothing here is a measured
  frame time or a heard label.
- 1.1.8 checklist refreshed to Lane 4ab (S1 to S23 gate), still
  READY, NOT BUMPED: source stays 1.1.7 / versionCode 9.

## Tests

- 18 new Lane 4ab logic guards: game toggle chosen and switch,
  rest exact with never-lowered health, skill ready, short and
  combo, Fishing bait, spot fallback and bounded range, sink
  craft ready, missing and no crit, delve survive, death
  possible and certain with rewards and loot, retreat
  destructive one-tap, Ideas Facebook external and navigate,
  emoji share external text-only and unknown, Pro clear cart
  destructive and refresh expiry stale and fresh, Watchlist
  pick chosen, switch and stale, proof no-price, graded and
  invalid, handler constants, spoken verb only when ready,
  button wiring with zero bare Btn labels outside the shell
  and ten bare shell buttons counted behind the rule, audit
  Lane 4ab line with navigation eager priced, Hermes S23,
  catalog 51/50 unchanged. Older assertions rolled to the
  4g to 4ab stale-APK line, the S1 to S23 checklist gate and
  the S10 to S23 protocol notes.
- Typecheck clean. Logic 1314 sync PASS plus the 7 fetch and
  radar checks after them, 1321 PASS lines, 0 FAIL (1289 sync
  at Lane 4aa close, plus the 18 Lane 4ab guards and 7
  intervening finder guards already in the tree). Rewards
  31 + 8 PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. No bare Btn labels remain outside the shell; the next
  spoken-label candidates are the App.tsx shell buttons, which
  stay behind the shell-unchanged rule until Aerick lifts it,
  and any PillButton or Pressable surface a future lane adds.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (Lane 4ab toggle, rest, skill, Fishing, sink
  craft, delve and retreat, Ideas external and navigate, More
  emoji share and back, Pro clear cart and refresh expiry,
  Watchlist pick and proof buttons heard ready and incomplete
  with exact standing, destructive one-tap and external steps
  heard before the tap, random outcomes heard as bounded
  ranges, Hermes S1 to S23, plus every Lane 4g to 4aa gate),
  keystore backup, Play answers, explicit publish approval.
  No APK built, nothing published in this lane, no account, no
  spend, no device test claimed, no WebP swap, no rewards
  decision.
