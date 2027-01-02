# Non-Btn pressable readiness audit (Jan 1, 2027; Lane 4ac, 1.1.7 source, not published)

Smooth pocket, plain truth: Lane 4ab closed every bare Btn label
outside the shell, and this lane walked every other pressable door
in the building. Census from source, outside App.tsx: 10 raw
Pressable elements (LivePanels 2, RewardsScreen 2, design
components 1 inside PillButton, E School 2, More 2, shared 1 inside
Btn itself), 10 PillButton call sites (RewardsScreen 9, More 1),
zero TouchableOpacity, TouchableHighlight or
TouchableWithoutFeedback, zero Switch. Chip, GlowCard and Row are
not pressable; search TextInputs already carry spoken labels and
hints. Every non-Rewards pressable now reads its standing from
source before it speaks; the flag-hidden RewardsScreen remainder is
named exact below, no rewards decision taken. App.tsx shell
untouched at 15,346 bytes; its ten bare buttons stay behind the
shell-unchanged rule.

## Built

- Same one spoken shape as Lanes 4u to 4ab: ready speaks the
  visible verb, subject and exact standing; incomplete never
  speaks the verb and tap explains. Visible labels unchanged
  everywhere.
- Pure readiness reads in src/liveData.ts (eager with Home):
  - `refreshReadiness`: handler gate order exact, cooldown first
    (incomplete, disabled, retry seconds exact, poking a rate
    limit stretches the lockout), shared in-flight second, fetch
    last. Ready names source, cadence from MARKET_REFRESH_MS and
    NEWS_REFRESH_MS, board status standing (loading, live, stale
    or error) with fetch age spoken, stale-kept failure with
    backoff countdown, nothing traded, sent, signed or posted,
    no trigger no trade. Wires both LivePanels refresh buttons;
    cooling no longer speaks the Refresh verb.
  - `newsStoryReadiness`: non-web link incomplete; ready names
    source, title, published age, summary standing, exact story
    address and the browser external step before the tap, nothing
    sent, signed, posted or paid, fallback address note. Wires
    every news story row; the generic hint is gone, the label
    carries it exact.
- Pure readiness reads in src/navigation.ts (eager with the shell):
  - `eschoolLaneReadiness`: already-on or switch-from exact, lane
    note from ESCHOOL_LANE_NOTES, lanes list, one save, only the
    chosen stack renders, save never moves, nothing spent,
    claimed, signed or reset. Wires the four E School lane tabs,
    which spoke only their name before.
  - `channelLinkReadiness`: web doors speak the exact address,
    browser or matching-app external step and verify-domain
    standing; the mail door speaks the mail-app compose step and
    nothing written or sent until you write and send; a non-secure
    address reads incomplete. Wires all six More channel rows;
    the generic hint is gone.
- Pure readiness read in src/games/galactic.ts (lazy behind
  E School): `deckCardReadiness` mirrors toggleDeck gate order
  exact (in deck removes first, then deck-full, then owned; the
  old label checked owned before full, against the handler).
  Ready speaks Add or Remove with deck size before and after,
  DECK_MIN to DECK_MAX battle standing including below-minimum
  after a removal, owned copies, fusion and foil, keyword and
  effect, no E Points move. Deck-full and unowned never speak
  Add. `cardAccessibilityLabel` delegates to it.
- Pure readiness read in src/emojiPack.ts (lazy behind More):
  `emojiDesignReadiness` speaks Select with switch-from standing
  or already-selected plain, meaning, Discord code, pack count,
  detail card below, and selecting copies, shares and sends
  nothing. Wires every emoji design tile;
  `emojiDesignAccessibilityLabel` delegates to it.
- PillButton parity in src/design/components.tsx (eager): optional
  `accessibilityLabel` override, visible label unchanged, disabled
  state already spoken. The More back-to-E-School pill now speaks
  the full hubNavigateReadiness label instead of carrying the
  detail as a hint only.
- Single-source constants, no stale copy: AERICK_X_URL,
  ENETWORK_DISCORD_URL, BUSINESS_CONTACT_EMAIL and its mailto in
  navigation.ts price the More rows, fallback notes and spoken
  labels (Facebook and E Rainbow doors already single-source);
  ESCHOOL_LANE_NOTES prices the lane tab row note and the spoken
  tab alike, SUB_TABS derives from ESCHOOL_LANES; DECK_MAX prices
  toggleDeck, its refusal note and the deck label; MARKET and
  NEWS refresh cadence plus last-good max-age constants price the
  LivePanels visible notes beside the spoken labels (60 seconds,
  5 minutes, 7 days, 72 hours no longer typed twice).

## RewardsScreen remainder, exact (documented, not wired)

Flag-hidden behind REWARDS_VISIBLE, no rewards decision in this
lane, so these stay as they stand until Aerick calls the rewards
variant: 4 sub-tab Pressables (Earn, Quests, Cashout, Pool; spoken
name plus selected state only), 4 cashout rail radio Pressables
(rail name and minimum spoken, fee and note not spoken, chosen or
switch standing not spoken), and 9 PillButton call sites rendering
3 watch-ad placements, claim playtime, open offerwall, 4 sponsor
quest claims, age confirm toggle, cashout intent request, sign
in or sign out, and refresh server pool. Each is state-changing
or provider-gated, so each needs a pure readiness read mirroring
its ledger and provider gate order before it speaks a verb; that
is the next candidate lane if Aerick opens rewards, and it must
not be wired on a vibe while the surface is hidden.

## Bundle audit + Hermes

- Bundle audit Lane 4ac line prices the eager side honest:
  liveData 29.0 KiB, LivePanels 17.7 KiB, navigation 10.8 KiB and
  design components 12.6 KiB are eager with Home and the shell, so
  refresh, news story, lane tab, channel link and PillButton
  parity price into the eager closure, now 198.3 KiB across 15
  files (191.7 KiB at Lane 4ab close), shell bytes unchanged.
  Galactic 28.2 KiB deck card and emojiPack 10.9 KiB emoji tile
  readiness stay lazy behind E School and More. App source
  1089.9 KiB across 45 files, shell 15.0 KiB with 6 lazy tabs,
  rewards 104.3 KiB across 5 files lazy and flag-hidden
  (RewardsScreen 21.0 KiB of it), bundled assets 421.3 KiB across
  19 files, staged WebP still not bundled, 19 EmptyState uses
  counted from source, Finder catalog 51 surfaces counted from
  source (50 visible, Rewards flag-hidden), C1 to C5 none cut.
  Lazy defers evaluation, not bundle bytes; no split ships
  without Hermes data.
- Hermes packet adds scenario S24 for the Lane 4ac pressables
  beside S23, cooling, deck-full and unowned verb silence,
  external fetch, browser and mail-app steps included; stale-APK
  line reads predates Lanes 4g to 4ac, protocol names S10 to S24
  notes. Device columns stay blank; nothing here is a measured
  frame time or a heard label.
- 1.1.8 checklist refreshed to Lane 4ac (S1 to S24 gate), still
  READY, NOT BUMPED: source stays 1.1.7 / versionCode 9.

## Tests

- 10 new Lane 4ac logic guards: refresh ready standing, cadence
  and external step, refresh cooling verb silence, news story
  external exact address and invalid link, lane tab chosen and
  switch with single-source notes, channel web, mail and invalid
  with single-source constants, deck add, remove, full, unowned
  and gate order, emoji tile selected and switch, wiring with
  visible labels unchanged and PillButton spoken override,
  pressable census outside the shell with the RewardsScreen
  remainder documented exact, audit Lane 4ac eager and lazy
  pricing with Hermes S24, catalog 51/50 unchanged. Older
  assertions rolled to the 4g to 4ac stale-APK line, the S1 to
  S24 checklist gate, the S10 to S24 protocol notes, and the
  More pill, deck card and emoji tile wiring names.
- Typecheck clean. Logic PASS count stated in the README Lane 4ac
  section. Rewards 31 + 8 PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. Next spoken-label candidates, in order: the
  RewardsScreen remainder above, only with a rewards decision;
  the App.tsx shell buttons, only if Aerick lifts the
  shell-unchanged rule.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (Lane 4ac refresh ready and cooling, news story
  rows, lane tabs, deck cards add, remove, full and unowned,
  emoji tiles, channel web and mail doors and the back pill heard
  ready and incomplete with exact standing, external steps heard
  before the tap, Hermes S1 to S24, plus every Lane 4g to 4ab
  gate), keystore backup, Play answers, explicit publish
  approval. No APK built, nothing published in this lane, no
  account, no spend, no device test claimed, no WebP swap, no
  rewards decision.
