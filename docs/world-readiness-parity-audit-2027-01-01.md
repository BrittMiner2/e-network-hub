# World readiness parity audit (Jan 1, 2027; Lane 4u, 1.1.7 source, not published)

Smooth pocket, plain truth: every World button Lane 4t left speaking
a bare label now reads its standing from source before it speaks.
All six candidates had real handlers, so all six got wired; nothing
was invented and no payout figure changed.

## Built

- One spoken shape for every readiness button
  (`readinessAccessibilityLabel` in src/games/progression.ts):
  ready speaks the visible verb, subject, reward and exact
  standing; claimed and incomplete never speak the verb and tap
  explains. `claimAccessibilityLabel` delegates to it, so Lane
  4r/4s/4t Claim labels read byte-identical to before.
- Pure readiness reads in src/games/multiverse.ts, each beside its
  handler and mirroring it exactly:
  - `prestigeReadiness`: mastery prestige ladder, exact activity
    gap (99 of 100), title named, nothing resets, no points; the
    ladder never ends so there is no claimed state.
  - `seasonalReadiness`: this month event by date, reward plus
    1 map fragment; last month claimed never blocks this month.
  - `realmDailyReadiness`: today quest named in the realm you
    stand in; reward priced after the +3 reputation lands, same
    as the handler, travel pass named when reputation crosses
    the ten mark; done today reads claimed.
  - `factionDailyReadiness`: no allegiance reads incomplete with
    the four factions named as the way in; ready names faction,
    reward and reputation; done today reads claimed.
  - `journeyReadiness`: step n of 3 and next-step reward, final
    step names the map fragment, completed reads claimed, and
    starting a different journey warns before the tap that the
    road in progress resets (the handler does it silently).
  - `questBranchReadiness`: road choice first (next fork before
    a road reads incomplete with the roads named), then step n
    of 4 on the chosen road, final fork reward named, complete
    reads claimed.
- Single-source constants now price handler, readiness and label
  alike, no second hard-coded figure: PRESTIGE_ACTIVITY_STEP,
  REALM_QUEST_REP / BASE_REWARD / REP_BONUS_CAP /
  REP_BONUS_PER_REP / PASS_EVERY_REP, FACTION_QUEST_REWARD / REP,
  JOURNEY_STEP_REWARD / FINAL_REWARD, QUEST_BRANCH_ROADS / STEPS /
  FIRST / STEP / FINAL rewards. The branching road buttons map
  QUEST_BRANCH_ROADS from source instead of a screen copy.
- World lane wiring in src/screens/ESchool.tsx only; visible
  labels unchanged, spoken labels carry the state. App.tsx shell
  untouched at 15.0 KiB with 6 lazy tabs; screen bodies stay in
  src/screens/.

## Bundle audit + Hermes

- Bundle audit Lane 4u line prices multiverse 86.2 KiB and
  progression 98.7 KiB lazy behind E School; app source
  933.6 KiB across 45 files, shell 15.0 KiB with 6 lazy tabs,
  eager closure 188.4 KiB across 15 files, rewards 104.3 KiB
  across 5 files lazy and flag-hidden, bundled assets
  421.3 KiB across 19 files, staged WebP still not bundled,
  19 EmptyState uses counted from source, Finder catalog
  51 surfaces counted from source (50 visible, Rewards
  flag-hidden), C1 to C5 none cut.
- Hermes packet adds scenario S16 for the World readiness parity
  labels beside S15; stale-APK line reads predates Lanes 4g to
  4u, protocol names S10 to S16 notes. Device columns stay
  blank; nothing here is a measured frame time or a heard label.
- 1.1.8 checklist refreshed to Lane 4u (S1 to S16 gate), still
  READY, NOT BUMPED: source stays 1.1.7 / versionCode 9.

## Tests

- 12 new Lane 4u logic guards: prestige exact gap and endless
  ladder, seasonal month rollover, realm reward after reputation
  plus pass edge, faction no-allegiance/ready/claimed, journey
  step/final/done/switch warning, branching road-first to final,
  handler parity on outcomes and payouts for all six, spoken verb
  only when ready, button wiring with no bare labels left, audit
  Lane 4u line, Hermes S16, catalog 51/50 unchanged. Older
  assertions rolled to the 4g to 4u stale-APK line, the S1 to
  S16 checklist gate and the S10 to S16 protocol notes.
- Typecheck clean. Logic 1145 PASS (1133 at Lane 4t close plus
  the 12 Lane 4u guards; the 7 fetch and radar checks after them
  ride outside that count, as before). Rewards 31 + 8 PASS,
  untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. The named World readiness sweep is complete; next
  candidates are the remaining World buttons still speaking bare
  labels (weekly story arc choices, mercy freeze earn/invoke,
  treasure dig, bounded dice and karma, card level/evolve,
  patron donate and NFT manifest seal, alliance create/contribute,
  trade board post/escrow/expire, order book settle), each
  needing its readiness read from source the same way.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (World readiness buttons heard ready, incomplete
  and done with exact standing, journey switch warning heard
  before the tap, Hermes S1 to S16, plus every Lane 4g to 4t
  gate), keystore backup, Play answers, explicit publish
  approval. No APK built, nothing published in this lane, no
  account, no spend, no device test claimed, no WebP swap, no
  rewards decision.
