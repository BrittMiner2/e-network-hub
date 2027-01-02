# Search field, settings switch and selected-option parity audit (Jan 1, 2027; Lane 4ae, 1.1.7 source, not published)

Smooth pocket, plain truth: Lane 4ad documented the remainder exact
and this lane builds all three pieces of it, nothing wider. The 3
search fields now speak live query and match standing on the field
itself, the 4 More settings toggles announce as switches with an
exact checked state, and the 6 selected-option buttons whose spoken
label said chosen now carry selected true to match. Visible labels
and placeholders are unchanged everywhere; App.tsx stays untouched
at 15,346 bytes and RewardsScreen stays flag-hidden and untouched,
no rewards decision taken.

## Built

- Search fields, 3, pure readiness in each domain module so no new
  eager pull lands: surfaceSearchFieldReadiness in commandDeck
  (eager with the shell, priced below), cardSearchFieldReadiness in
  galactic (lazy behind E School) and emojiSearchFieldReadiness in
  emojiPack (lazy behind More). One smooth shape everywhere: field
  name, query counted never echoed, match standing against the
  single-source total, then the exact next step. A sensitive paste
  into any search field is spoken as a character count only; the
  typed text itself never enters the label or hint.
- Gate order mirrors each handler exact. Finder: blank first (no
  results shown until typing, by design, never a no-match, starter
  searches each match, search key only dismisses), then no-match
  (suggestions each match, search key opens nothing), then matches
  shown of the visible catalog with the shown list capped at
  SURFACE_SEARCH_RESULT_LIMIT, the one constant the Finder render
  now reads instead of a typed 8, and the search key opening the
  top match. Cards: blank query first with the ownership, type and
  rarity filters standing and the sort named, so a blank field over
  an impossible filter reads filter-empty, never search no-match;
  then typed no-match under the filters standing with verified
  suggestions and clear-search-keeps-filters; then matches of
  CARDS.length under the same scope. Emoji: blank shows the whole
  EMOJI_PACK, then no-match with verified suggestions or clear to
  all, then matches shown of the pack. The polite live status lines
  beside each field stand unchanged.
- Settings toggles, 4, all in More: settingsToggleReadiness in
  publicReadiness reads the stored setting the handler flips and
  returns role switch, checked exact, label and hint; Btn renders
  the switch role with accessibilityState checked when
  accessibilityChecked is passed. Destructive confirmation checked
  is on, naming the confirming tap the reset and delete handlers
  ask for, off naming first-tap act. Large text checked is on,
  applied immediately, system font scaling stacking either way.
  Reduce motion checked reads the app switch only, never the system
  flag, with the effective app-or-system standing carried from the
  same reduceMotionStatusLine the visible note reads, so app off
  plus system on speaks not checked with landings still still.
  First steps checked is shown, with done of total from
  onboardingProgress and completion named, because Home hides a
  completed checklist either way. Every label names that a tap
  flips only this switch, exactly as toggleSetting does; visible
  Turn on, Turn off, Hide and Show labels are unchanged.
- Selected-option parity, 6 call sites in E School: Btn gains
  accessibilitySelected, overriding the visible [x] prefix
  derivation only where a caller passes it, and each site passes
  the same boolean its selectedOptionAccessibilityLabel reads.
  Facilitator path, fishing bait no-bait and bait use, and home
  room read selected exactly when chosen. Fishing spot and
  specialization keep gate order exact: the locked branch speaks
  unavailable, tap explains, and selected reads false even if a
  stale chosen value sat behind the lock; unlocked and chosen
  reads selected true with the spoken chosen standing. The other
  10 selected-option sites keep their visible [x] derivation,
  unchanged.
- Single-source constants throughout: SURFACE_SEARCH_RESULT_LIMIT
  and the visible catalog count for the Finder, CARDS.length for
  cards, EMOJI_PACK.length for emoji, the stored HubSettings values
  plus onboardingProgress for the switches, and the same chosen
  booleans for spoken label and selected state. No figure is typed
  twice, so speech, state and handler cannot drift apart.

## Remainder, exact (documented, not wired)

- RewardsScreen pressables, unchanged from Lanes 4ac and 4ad: 4
  sub-tab Pressables, 4 cashout rail radio Pressables and 9
  PillButton call sites, flag-hidden behind REWARDS_VISIBLE, no
  rewards decision in this lane.
- App.tsx shell, untouched: 1 ScrollView, 1 RefreshControl, 10
  bare Btn buttons and its Home first-steps Hide button stay
  behind the shell-unchanged rule. The Btn state props reach the
  shell through the shared component only; no shell button passes
  them, so shell speech and state stand as they were.
- Zero Switch elements still exist; the settings toggles announce
  the switch role through Btn, no native Switch was introduced.

## Bundle audit + Hermes

- Bundle audit Lane 4ae line prices the split honest: commandDeck
  47.2 KiB Finder search-field readiness, publicReadiness 14.1 KiB
  settings switch readiness and shared 13.3 KiB Btn selected and
  checked state props are eager with Home and the shell, so the
  eager closure reads 204.4 KiB across 15 files (198.6 KiB at Lane
  4ad close), shell bytes unchanged; galactic 30.5 KiB card
  search-field readiness and emojiPack 12.3 KiB emoji search-field
  readiness stay lazy behind E School and More, and the six
  selected-option sites ride the lazy E School chunk. App source
  1119.4 KiB across 46 files, shell 15.0 KiB with 6 lazy tabs,
  rewards 104.3 KiB across 5 files lazy and flag-hidden, bundled
  assets 421.3 KiB across 19 files, staged WebP still not bundled,
  19 EmptyState uses counted from source, Finder catalog 51
  surfaces counted from source (50 visible, Rewards flag-hidden),
  C1 to C5 none cut. Lazy defers evaluation, not bundle bytes; no
  split ships without Hermes data.
- Hermes packet adds scenario S26 for the Lane 4ae search fields,
  settings switches and selected parity beside S25, sensitive
  query silence, app-switch-only checked with effective standing,
  and locked selected false included; stale-APK line reads
  predates Lanes 4g to 4ae, protocol names S10 to S26 notes.
  Device columns stay blank; nothing here is a measured frame time
  or a heard label.
- 1.1.8 checklist refreshed to Lane 4ae (S1 to S26 gate), still
  READY, NOT BUMPED: source stays 1.1.7 / versionCode 9.

## Tests

- 8 new Lane 4ae logic guards: Finder search blank, capped
  matches and no-match with sensitive query counted never echoed;
  card search blank, filter-empty, no-match and matches under
  filters standing; emoji search blank, matches and no-match;
  settings switches checked exact both ways with reduce-motion
  app-only checked and first-steps completion; search fields wired
  with placeholders unchanged; toggles wired switch-checked with
  visible labels unchanged; six selected-option sites wired with
  locked branches selected false and Btn state props exact; audit
  eager and lazy pricing with Hermes S26 and catalog 51/50
  unchanged. Older assertions rolled to the 4g to 4ae stale-APK
  line, the S1 to S26 checklist gate and the S10 to S26 protocol
  notes.
- Typecheck clean. Logic PASS count stated in the README Lane 4ae
  section. Rewards 31 + 8 PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. Next spoken-standing candidates, in order: the
  RewardsScreen remainder, only with a rewards decision; the
  App.tsx shell, only if Aerick lifts the shell-unchanged rule.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (Lane 4ae search fields heard blank, matching,
  capped, filter-empty and no-match with the query never echoed,
  settings switches heard checked and not checked with reduce
  motion app-only and first steps complete, chosen options heard
  selected and locked options heard not selected, Hermes S1 to
  S26, plus every Lane 4g to 4ad gate), keystore backup, Play
  answers, explicit publish approval. No APK built, nothing
  published in this lane, no account, no spend, no device test
  claimed, no WebP swap, no rewards decision.
