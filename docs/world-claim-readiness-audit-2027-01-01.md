# World claim readiness spoken labels, audit + Hermes S15; Jan 1, 2027 (Lane 4t)

Smooth pocket, claim only speaks when the claim can pay. The five
World claim buttons Lane 4s named, alliance tier, Card Pass, codex,
craft and synergy quests, plus the alliance weekly arm-or-claim
button beside the tier, stop speaking a bare Claim: each reads its
readiness pure from source, mirroring its handler, before the spoken
label is built. Nothing published, no account, no spend, no APK
built, no device test claimed, no WebP swap, no rewards decision.

## WARNING: do not overwrite the shell

App.tsx is the Lane 4g shell (15.0 KiB, untouched this lane; Home
eager, six tabs lazy). Never paste a monolith App.tsx over it.
Readiness reads are pure in src/games/multiverse.ts
(allianceTierReadiness, allianceWeeklyReadiness,
cardPassReadiness, codexReadiness, craftQuestReadiness,
synergyQuestReadiness, one ClaimReadiness shape), wired in
src/screens/ESchool.tsx (World lane) through the Lane 4r
claimAccessibilityLabel, and the audit/Hermes refresh is
scripts/audit-bundle.cjs plus scripts/hermes-profile-packet.cjs.
Catalog unchanged: 51 catalogued, 50 visible with Rewards
flag-hidden.

## Built: readiness reads mirror the handlers

- Alliance project tier: ready names the tier title, reward and
  contributed count when a tier is reached and unclaimed;
  incomplete names the exact contributed of needed count (and
  create-or-join first when no alliance stands); all tiers claimed
  speaks claimed, no second payout.
- Alliance weekly goal: no alliance speaks incomplete with the
  create-or-join step; a new week speaks Arm, never Claim, naming
  the snapshot, the 25 combined actions and the 200 E Point claim
  behind them; armed and short names exact progress of 25; ready
  names reward and progress; claimed this week speaks claimed.
  The 25 and 200 now read ALLIANCE_WEEKLY_GOAL and
  ALLIANCE_WEEKLY_REWARD in handler, readiness and copy alike,
  one source, no drift.
- Card Pass tier: season rollover is read honest, last season
  claimed tiers never block this season; ready names season, tier,
  reward and activity, earned by activity only, never sold;
  incomplete names exact activity of need with the no-purchase
  truth; season complete speaks claimed.
- Codex completion: distinct held cards counted from owned copies
  above zero, zero-copy entries never inflate the count; ready,
  incomplete and all-claimed each name the milestone need and the
  exact distinct count.
- Crafting chain quest: crafts read from the same counts the
  handler reads; ready, incomplete (craft in ESC or the Candy
  Factory) and all-claimed name exact crafts of need.
- Card synergy quest: links read from the current deck the handler
  is handed; ready, incomplete (build realm, type and keyword
  links in the deckbuilder) and all-claimed name exact links of
  need.
- Handler parity is guarded, not asserted: readiness ready agrees
  with each handler outcome across ready, short, rollover and
  claimed states, and the weekly arm tap stays the one ok outcome
  that is not a claim.

## Built: audit + Hermes refresh

- npm run audit:bundle prices Lane 4t on the existing lazy line:
  multiverse 80.3 KiB and esc 23.0 KiB lazy behind E School with
  multiverseBytes and escBytes JSON fields, 19 EmptyState uses
  counted from source, Finder catalog 51 surfaces counted from
  source (50 visible with Rewards flag-hidden), eager closure
  unchanged by this lane.
- Current truth recomputed: app source 925.6 KiB across 45 files,
  shell 15.0 KiB with 6 lazy tabs, bundled assets 421.3 KiB across
  19 files, eager closure 188.4 KiB across 15 files (Hermes
  packet), rewards 104.3 KiB across 5 files lazy and flag-hidden,
  staged WebP still not bundled, C1 to C5 none cut.
- Hermes packet: stale-APK line reads predates Lanes 4g to 4t,
  scenario S15 covers the World claim readiness labels on device
  beside S14, protocol names S10/S11/S12/S13/S14/S15 notes.
  Device columns stay blank; nothing here is a measured frame
  time or a heard label.

## Tests

- 12 new Lane 4t logic guards: alliance tier and weekly
  arm/incomplete/ready/claimed, Card Pass season rollover, codex
  distinct count, craft and synergy counts, handler parity,
  spoken Claim only when ready and Arm when arming, button wiring
  with no bare claim buttons left, audit Lane 4t line, Hermes
  S15, catalog 51/50 unchanged. Older assertions updated for the
  4g to 4t stale-APK line, the S1 to S15 checklist gate and the
  S10 to S15 protocol notes.
- Typecheck clean. Logic 1133 PASS by direct count at close (1121
  at Lane 4s close plus the 12 Lane 4t guards; the 7 fetch and
  radar checks after them ride outside that count, as before).
  Rewards 31 + 8 PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. The named World claim sweep is complete; next candidates
  are the remaining World action buttons still speaking bare
  labels (mastery prestige claim, seasonal celebrate, realm and
  faction daily quests, journeys, branching quest forks), each
  needing its readiness read from source the same way.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (World claim buttons heard ready, incomplete and
  claimed with exact progress, weekly goal speaking Arm before
  its snapshot, Hermes S1 to S15, plus every Lane 4g to 4s gate),
  keystore backup, Play answers, explicit publish approval. No
  APK built, nothing published in this lane.
