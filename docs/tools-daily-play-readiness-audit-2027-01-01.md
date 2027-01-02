# Tools, Daily and Play readiness audit (Jan 1, 2027; Lane 4aa, 1.1.7 source, not published)

Smooth pocket, plain truth: the Tools perks, coach, claimables,
draft and ENET routes closed in Lane 4z, so this lane took the
next coherent bare subset, Tools heartbeat and investment
insights, Daily streak sync and weekly claim-all, and Play pack,
AI battle and local PvP. Twenty-three call sites, all with real
handlers, all wired; nothing invented, no visible label changed,
no reward figure moved.

## Built

- Same one spoken shape as Lanes 4u to 4z
  (`readinessAccessibilityLabel` in src/games/progression.ts,
  untouched this lane): ready speaks the visible verb, subject and
  exact standing; incomplete and claimed never speak the verb and
  tap explains.
- Pure readiness reads in src/heartbeat.ts:
  - `loadHeartbeatReadiness`: handler gate order exact (JSON
    parse, then heartbeat shape); blank, invalid JSON and invalid
    shape incomplete with character counts and never echoed, and
    a failed tap clearing the displayed state spoken exact;
    ready names bpm, state, fresh or stale-quiet standing with
    age, printed time, HRV, beat interval and lane count,
    replace or first load, read-only, never invents a pulse.
- Pure readiness reads in src/investmentInsights.ts:
  - `askInvestmentInsightsReadiness`: over the same board the
    card renders; typed question never echoed, character count
    only; a blocked intent reads ready because the tap really
    answers with the refusal; a matched symbol speaks canonical
    ticker, stance, score of the single-source maximum, data
    print, spoken age, source and stale standing; blank or
    unmatched names the top conditional setups, snapshot age,
    live-print count and dated paper equity, working capital and
    floor; educational only, no trigger no trade, cannot trade,
    sign, play, claim, approve or control WalletConnect.
- Pure readiness reads in src/games/progression.ts:
  - `showStreakSyncReadiness`: marked days, marks, surfaces, live
    run and best exact, replace or first code, carried by hand
    to Discord or Telegram, nothing uploaded, standing only.
  - `previewStreakSyncReadiness`: decode gate order exact,
    invalid pastes incomplete with character count, never
    echoed, and the dropped standing preview spoken; ready
    names incoming marks, dropped junk or future marks and the
    merge preview line, nothing merges on this tap.
  - `confirmStreakSyncReadiness` and
    `cancelStreakSyncReadiness`: merge line and ledger marks
    before and after, preview and pasted code clearing, a day
    on two surfaces counting once; cancel drops the preview on
    one tap, ledger untouched, pasted code kept; no preview
    standing reads incomplete for both.
  - `claimAllWeeklyReadiness`: board clear reads claimed with
    no second payout; none ready incomplete with board count
    and nearest quest exact; fresh and unarmed speaks Arm, not
    Claim, first tap pays and claims nothing, quests and reward
    named, changed board re-arms; armed speaks Confirm with the
    reward, banked exactly once, claimed before and after and
    board-clear standing.
  - `openPackReadiness`: cost gate exact with shortfall; ready
    names balance before and after, pack size, per-card odds,
    foil chance, pity standing with guaranteed Legendary or
    better at the limit, speculation credit toward the daily
    cap, E Points only, no real money, no cash prize.
  - `aiTierReadiness`: unknown tier and battle-locked
    incomplete; ready names already chosen or switch-from, AI
    health, damage and victory bonus, no points move.
  - `startBattleReadiness`: deck validation gate exact with
    first fix; ready names deck size, player health, energy
    with energy-core bonus, hand and draw counts, starting
    shield, tier health and damage, exact victory payout at the
    standing streak, karma, score, full-deck credit, keyword
    caps, saved-and-resumes and local-only standing.
  - `battleCardReadiness`: not-in-hand and unaffordable
    incomplete with energy shortfall; ready names type, rarity,
    realm, power, cost and energy left, the exact effect outcome
    by kind with bonus damage and pierce portion, keyword rider
    capped, full battle standing and victory payout if the AI
    falls.
  - `endTurnReadiness`: burn tick exact, burn-lethal victory
    payout before the AI plays; otherwise the AI card pool,
    damage and rally, shield absorption, player burn tick,
    defeat streak reset with no points lost, next turn energy
    and hand refill, deck-exhausted draw standing.
  - `forfeitBattleReadiness`: destructive and immediate on one
    tap with no confirmation step, spoken exact; turn, healths,
    streak reset with best standing, no points lost, wins,
    score, karma, deck and collection untouched.
- Pure readiness reads in src/pvp.ts:
  - `startPvpReadiness`: own-deck validation gate first, then
    opponent deck shape, mirroring the handler; ready names both
    players, deck sizes, health, energy, hand, first player,
    pass-and-play device handoff or deterministic snapshot
    pilot, record written on finish, base effects and caps, no
    collection bonuses, no E Points paid, not online, saved and
    resumes. Mirror, other-profile and loaded-snapshot starts
    all read it, five call sites.
  - `exportSnapshotReadiness`: deck gate exact; ready speaks
    the external system share-sheet step and recipient choice
    before the tap, code contents (profile name and deck only,
    checksum, export time at the tap), no save progress, points
    or collection, shown-code fallback, sharing starts and
    promises nothing.
  - `loadSnapshotReadiness`: decode gate order exact, invalid
    pastes incomplete with character count, never echoed, and
    clearing the loaded opponent spoken; ready names opponent,
    deck size, exported date, replace or first load, pasted
    code clearing, nothing starts on this tap.
  - `pvpCardReadiness`: finished, not-held and unaffordable
    incomplete; ready names the active player, card, cost and
    energy left, exact effect outcome with rally damage and
    pierce portion, keyword capped, both players standing, base
    effects only, no points paid.
  - `pvpEndTurnReadiness`: finished incomplete; burn tick and
    burn-lethal finish exact; otherwise next player, turn,
    energy reset, hand refill, exhaustion loss, snapshot
    auto-play sequence in auto mode and device handoff in pass
    mode.
  - `abandonPvpReadiness`: destructive and immediate on one tap
    with no confirmation step; unfinished fight discarded with
    no record written, finished board cleared with the record
    already standing and not written again, no points move.
- Single-source constants: HEARTBEAT_BPM_MIN, HEARTBEAT_BPM_MAX,
  HEARTBEAT_STALE_SECONDS and HEARTBEAT_STATES price the parser,
  stale read, visible note and spoken label;
  INVESTMENT_TOP_SETUP_COUNT, INVESTMENT_LIVE_STALE_MINUTES,
  INVESTMENT_PAPER_STALE_MINUTES and INVESTMENT_SCORE_MAX price
  the reply, stale reads, score clamp and label; PACK_SIZE,
  BATTLE_HEALTH_CAP, BATTLE_SHIELD_CAP and BATTLE_HAND_MAX in
  src/games/galactic.ts price the pack opener, AI battle handler,
  PvP engine and labels; BATTLE_PLAYER_HP, BATTLE_START_ENERGY,
  BATTLE_START_HAND, BATTLE_ENERGY_CAP, BATTLE_VICTORY_POINTS,
  BATTLE_VICTORY_KARMA, BATTLE_VICTORY_SCORE,
  BATTLE_STREAK_BONUS_PER and the base-upgrade per-level figures
  price the battle handlers through battleVictoryPoints,
  battleStartEnergy, battleStartShield and battleBonusDamage,
  shared with the spoken labels; PVP_NAME_MAX, SNAPSHOT_VERSION
  and PVP_AUTO_PLAY_GUARD price the snapshot codec, pilot and
  labels beside PVP_HP, PVP_ENERGY and PVP_HAND. Visible copy
  unchanged, including the burn and rally cap rows now reading
  KEYWORD_CAPS.
- Wiring in src/screens/ESchool.tsx only; visible labels
  unchanged, spoken labels carry the state. App.tsx shell
  untouched at 15,346 bytes, 15.0 KiB with 6 lazy tabs; screen
  bodies stay in src/screens/.

## Bundle audit + Hermes

- Bundle audit Lane 4aa line prices heartbeat 5.5 KiB,
  investmentInsights 13.6 KiB and pvp 22.6 KiB lazy behind
  E School Tools, Daily and Play, beside galactic 26.3 KiB,
  progression 117.1 KiB, dapps 29.4 KiB, enet 11.8 KiB,
  multiverse 107.4 KiB and perks 13.2 KiB; app source
  1051.9 KiB across 45 files, shell 15.0 KiB with 6 lazy tabs,
  eager closure 188.7 KiB across 15 files, rewards 104.3 KiB
  across 5 files lazy and flag-hidden, bundled assets
  421.3 KiB across 19 files, staged WebP still not bundled,
  19 EmptyState uses counted from source, Finder catalog
  51 surfaces counted from source (50 visible, Rewards
  flag-hidden), C1 to C5 none cut.
- Hermes packet adds scenario S22 for the Lane 4aa readiness
  labels beside S21, destructive one-tap forfeit and abandon,
  weekly arm-first, share-sheet external step, invalid-load
  clearing and burn-lethal end turns included; stale-APK line
  reads predates Lanes 4g to 4aa, protocol names S10 to S22
  notes. Device columns stay blank; nothing here is a measured
  frame time or a heard label.
- 1.1.8 checklist refreshed to Lane 4aa (S1 to S22 gate), still
  READY, NOT BUMPED: source stays 1.1.7 / versionCode 9.

## Tests

- 19 new Lane 4aa logic guards: heartbeat blank, invalid,
  fresh and stale with no echo, investment blank, symbol and
  blocked with no echo, streak show, preview, confirm and
  cancel exact, weekly none, arm, confirm and clear, pack
  unaffordable, affordable, pity and spec, AI tier chosen,
  switch, locked and unknown, start battle legal and illegal
  with exact payout, battle card affordable, unaffordable and
  missing, end turn standing and burn-lethal, forfeit
  destructive one-tap, PvP start mirror, snapshot and illegal,
  snapshot export external and load clearing with no echo, PvP
  card, end turn auto and abandon unfinished and finished,
  handler constants, spoken verb only when ready, button wiring
  with no bare labels left, audit Lane 4aa line, Hermes S22,
  catalog 51/50 unchanged. Older assertions rolled to the
  4g to 4aa stale-APK line, the S1 to S22 checklist gate and
  the S10 to S22 protocol notes.
- Typecheck clean. Logic 1289 sync PASS plus the 7 fetch and
  radar checks after them, 1296 PASS lines, 0 FAIL (1270 sync
  at Lane 4z close, plus the 19 Lane 4aa guards). Rewards
  31 + 8 PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. Next bare-button candidates are the Galactic and ESC
  game toggle, ESC rest, skill action, craft, delve and retreat
  in Play, and the Ideas, More, Pro and Watchlist screen buttons
  outside E School, each needing its readiness or subject read
  from source the same way, with destructive and external-link
  buttons keeping their confirm and gate copy exact; the
  App.tsx shell buttons stay behind the shell-unchanged rule.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (Lane 4aa heartbeat, investment, streak,
  claim-all, pack, battle and local PvP buttons heard ready and
  incomplete with exact standing, destructive one-tap, weekly
  arm-first and share-sheet external steps heard before the
  tap, pasted codes and the typed investment question never
  echoed, Hermes S1 to S22, plus every Lane 4g to 4z gate),
  keystore backup, Play answers, explicit publish approval.
  No APK built, nothing published in this lane, no account, no
  spend, no device test claimed, no WebP swap, no rewards
  decision.
