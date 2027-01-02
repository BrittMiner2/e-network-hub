# World readiness parity next audit (Jan 1, 2027; Lane 4v, 1.1.7 source, not published)

Smooth pocket, plain truth: the next six World systems Lane 4u left
speaking bare labels now read their standing from source before they
speak. All six had real handlers, so all six got wired; nothing was
invented and no payout figure changed.

## Built

- Same one spoken shape as Lane 4u (`readinessAccessibilityLabel` in
  src/games/progression.ts, untouched this lane): ready speaks the
  visible verb, subject and exact standing; claimed and incomplete
  never speak the verb and tap explains.
- Pure readiness reads in src/games/multiverse.ts, each beside its
  handler and mirroring its gate order exactly:
  - `arcReadiness`: weekly story arc step n of 4 with the step text
    and reward, final step names the chapter seal, complete reads
    claimed, last week complete never blocks this week.
  - `mercyInvokeReadiness` / `mercyEarnReadiness`: freezes held,
    invoked today reads claimed, none held names the way in; earn
    names the exact activity gap, and the held cap reads incomplete
    only after the activity gate, same order as the handler.
  - `treasureDigReadiness`: no map names fragments held of 3, dug
    today reads claimed, ready names maps held, one map consumed
    and the bounded reward range plus Star Sugar. The seeded reward
    itself is never spoken ahead of the tap.
  - `diceReadiness` / `karmaReadiness`: rolls and acts left today,
    stale day resets, bounded out reads claimed, dice speaks the
    bounded range and no stake, karma give names its sink cost and
    held points when short. The seeded roll is never spoken early.
  - `cardLevelReadiness` / `cardEvolveReadiness`: featured card
    named, unowned, short points and level cap read honest; evolve
    mirrors awaken, level, wins, same path, re-path cooldown days
    left, then evolve or re-path sink cost, cosmetic prestige only.
  - `patronDonateReadiness` / `nftManifestReadiness`: donation
    names lifetime before and after, the title this donation earns
    or the next title standing, short points read incomplete; the
    manifest names distinct cards and the current checksum or
    unsealed, repeatable and free so never claimed, minting gated.
- Single-source constants now price handler, readiness, visible
  label and spoken label alike, no second hard-coded figure:
  ARC_STEP / FINAL rewards, MERCY_FREEZE_CAP / EARN_ACTIVITY_STEP
  (normalize and bazaar freeze cap read the same cap),
  TREASURE_DIG_BASE_REWARD / REWARD_RANGE / SUGAR, DICE_ROLLS_PER_DAY
  / REWARD_PER_PIP, KARMA_ACTS_PER_DAY / GIVE_COST / GIVE_POINTS /
  WITNESS_POINTS, CARD_LEVEL_COST_PER_LEVEL, CARD_EVOLVE_COST,
  CARD_REPATH_COST, PATRON_DONATE_STEP / MIN / MAX. The donate and
  karma-give visible labels render from their constants, unchanged
  on screen.
- World lane wiring in src/screens/ESchool.tsx only; visible labels
  unchanged, spoken labels carry the state. App.tsx shell untouched
  at 15,346 bytes, 15.0 KiB with 6 lazy tabs; screen bodies stay in
  src/screens/.

## Bundle audit + Hermes

- Bundle audit Lane 4v line prices multiverse 96.9 KiB and
  progression 98.7 KiB lazy behind E School; app source 947.3 KiB
  across 45 files, shell 15.0 KiB with 6 lazy tabs, eager closure
  188.5 KiB across 15 files, rewards 104.3 KiB across 5 files lazy
  and flag-hidden, bundled assets 421.3 KiB across 19 files, staged
  WebP still not bundled, 19 EmptyState uses counted from source,
  Finder catalog 51 surfaces counted from source (50 visible,
  Rewards flag-hidden), C1 to C5 none cut.
- Hermes packet adds scenario S17 for the Lane 4v readiness labels
  beside S16; stale-APK line reads predates Lanes 4g to 4v,
  protocol names S10 to S17 notes. Device columns stay blank;
  nothing here is a measured frame time or a heard label.
- 1.1.8 checklist refreshed to Lane 4v (S1 to S17 gate), still
  READY, NOT BUMPED: source stays 1.1.7 / versionCode 9.

## Tests

- 16 new Lane 4v logic guards: arc step/final/done/week rollover,
  mercy invoke and earn gate order, dig no-map/range/dug, dice
  fresh/stale/done, karma give short and bounded, card level
  unowned/short/ready/cap, evolve full gate order with cooldown and
  re-path cost, patron title earned/next/all stand, manifest
  none/ready/reseal, handler parity on outcomes and payouts for
  all six systems, spoken verb only when ready, button wiring with
  no bare labels left, audit Lane 4v line, Hermes S17, catalog
  51/50 unchanged. Older assertions rolled to the 4g to 4v
  stale-APK line, the S1 to S17 checklist gate and the S10 to S17
  protocol notes.
- Typecheck clean. Logic 1182 PASS at this read (1160 on the tree
  at lane start, parallel guards included, plus the 16 Lane 4v
  guards and further parallel guards landed during the lane; the
  7 fetch and radar checks after them ride outside that count, as
  before). Rewards 31 + 8 PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. Next candidates are the remaining World buttons still
  speaking bare labels (alliance create/contribute, trade board
  post/escrow/expire, order book settle), each needing its
  readiness read from source the same way.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (Lane 4v readiness buttons heard ready, incomplete
  and done with exact standing, seeded dice and dig rewards heard
  as ranges only, Hermes S1 to S17, plus every Lane 4g to 4u
  gate), keystore backup, Play answers, explicit publish approval.
  No APK built, nothing published in this lane, no account, no
  spend, no device test claimed, no WebP swap, no rewards decision.
