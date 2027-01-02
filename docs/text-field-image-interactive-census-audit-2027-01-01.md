# Text field, image and interactive census audit (Jan 1, 2027; Lane 4ad, 1.1.7 source, not published)

Smooth pocket, plain truth: Lanes 4u to 4ac closed every button and
pressable door outside the shell, and this lane walked everything
else a finger or a screen reader can land on. Census from source,
outside App.tsx: 25 TextInput elements (E School 20, Watchlist 3,
More 1, shared Surface Finder 1), 2 Image elements (design emblem 1,
More emoji tile 1), 1 ImageBackground (design HeroBanner, 2 call
sites, Home in the shell and E School), zero Switch, zero Slider,
zero Modal, zero FlatList or SectionList, zero ScrollView and zero
RefreshControl. The one ScrollView and one RefreshControl in the app
live inside App.tsx, untouched at 15,346 bytes with its ten bare
buttons behind the shell-unchanged rule. RewardsScreen carries zero
TextInput, Image, ImageBackground, Switch, Slider, Modal or
ScrollView elements; its pressable remainder from Lane 4ac stands
exact and untouched, no rewards decision taken.

Before this lane, 3 of the 25 fields (the search fields) carried a
label, a hint and the search role, and the other 22 carried a label
that repeated the placeholder and nothing else: no hint, no standing,
no disabled state on the one locked field. Both Image elements
already read accessible false; the hero ImageBackground carried no
accessibility hiding at all. This lane wires that bounded subset:
all 22 non-search fields plus the hero background. Visible labels
and placeholders are unchanged everywhere.

## Built

- New pure module src/inputReadiness.ts, no domain imports, so it
  stays lazy behind the E School and Watchlist tabs and never pulls
  a heavy lane with it. One smooth spoken shape everywhere: field
  name, exact standing, then the paired button that does the
  committing; typing alone commits nothing, and typed or pasted text
  is counted, never echoed back. Call sites pass the single-source
  constants their handler already reads, so spoken standing and
  handler gate cannot drift: ALLIANCE_NAME_MAX_CHARS,
  MAX_PROFILE_NAME, DROP_TITLE_MIN_CHARS, DROP_SUPPLY_MIN,
  DROP_SUPPLY_MAX, DROP_ROYALTY_MAX_PCT, SPONSOR_QUEST_COUNT_MIN,
  POINTS_PER_ENET with the live spendable balance,
  WATCH_ADDRESS_HEX_CHARS, SEED_SHAPED_MIN_WORDS and
  PRIVATE_KEY_HEX_CHARS, RADAR_ADDRESS_HEX_CHARS,
  RADAR_SEED_SHAPED_MIN_WORDS and RADAR_PRIVATE_KEY_HEX_CHARS, the
  Growth Fee percent and split constants with the live opt-in,
  stable and lock standing, and COACH_DEFAULT_QUESTION.
- textInputReadiness for name, question and pasted-code fields:
  blank standing and state ride the handler (blank alliance name
  rides the default and reads ready, blank coach and insights
  questions ride their defaults and read ready, blank profile name,
  drop title, sponsor name and code pastes read incomplete), too
  short against the minimum first, then the cap the name lands
  under, locked first of all with disabled true. Wires alliance
  name, profile name, coach question (now also speaking
  accessibilityState disabled while scored play locks it, matching
  its editable gate), heartbeat paste, insights question, drop
  title, sponsor name, save import code, streak sync code (typing
  speaks that it drops any preview now shown, because the change
  handler does exactly that) and opponent snapshot code.
- addressInputReadiness for the two public-address fields, gate
  order mirroring validateWatchAddress and the claimables radar
  read exact: blank first, seed-shaped word count second,
  private-key hex third, malformed shape last, valid shape ready.
  A seed or key paste is named by shape and count only, never
  echoed, and never speaks a ready standing. Wires the E Rainbow
  link field (valid standing names first link or replace) and the
  claimables radar field (valid standing names the read-only scan).
- numberInputReadiness for numeric fields, parse mirroring the
  handler exact: whole-number fields read parseInt, money and price
  fields read parseFloat, both ride the same or-zero landing the
  draft builders use, so the field speaks the reading the button
  will read, decimal supply and all. Gate order mirrors the
  validators: floor first, ceiling second, whole multiple third,
  spendable balance last, the same climb quoteEnet makes. Blank
  defaults speak their landing: drop price and royalty blank read
  zero and ready, Watchlist highest and lowest prints blank read
  optional with the later-price fallback, later price blank reads
  proof-created and grading-waiting. Wires vault amount (valid
  standing prices the live fee preview), drop supply, price and
  royalty, sponsor pool and quest count, ENET reserve amount
  (valid standing quotes whole ENET and names not-deployed), and
  the three Watchlist dated-price fields.
- Hero art parity in src/design/components.tsx: the HeroBanner
  ImageBackground now reads importantForAccessibility no, so the
  decorative art stays out of the accessibility tree while its
  kicker, title (header role), tagline and sub text children stay
  reachable in order. Not no-hide-descendants; the words carry the
  meaning and keep their place. Both call sites, Home and E School,
  ride the one component change; the shell file itself is untouched.
- Cross-field gates stay where they already speak exact: profile
  slots and duplicates, the labelled-sponsored gate, deck and
  claim standing, and every other multi-field read remain on the
  paired button labels from Lanes 4u to 4ac, and each field label
  names that button as the full-standing read. The field speaks its
  own gate; the button speaks the whole door. No standing is typed
  twice.

## Remainder, exact (documented, not wired)

- Search fields, 3: Surface Finder (shared), card collection
  (E School) and emoji pack (More) carry the search role, a static
  label and hint, and an adjacent polite live status line that
  speaks query and match standing as it changes. Gap: the field
  label and hint themselves do not carry query length or match
  count standing. Next candidate if Aerick wants the standing on
  the field instead of beside it.
- Settings toggle buttons, 4, all in More: destructive
  confirmation, large text, reduce motion and first steps
  shown or hidden. Each is a Btn with the button role and its
  on or off standing spoken in the label text; none carries a
  checked or switch accessibilityState, and there is no Switch
  element anywhere in the app to copy. Wiring checked state, or a
  switch role, is a device-hearing call, named here exact.
- Selected-option buttons, 16 call sites in E School speaking
  chosen or selected through selectedOptionAccessibilityLabel.
  Ten carry the visible [x] prefix Btn derives its selected
  accessibilityState from; six do not, so their spoken label says
  chosen while the state reads unselected: facilitator path,
  fishing spot, both fishing bait choices, specialization and
  home room. Label and state parity for those six is the next
  state candidate.
- RewardsScreen pressables, unchanged from Lane 4ac: 4 sub-tab
  Pressables, 4 cashout rail radio Pressables and 9 PillButton
  call sites, flag-hidden behind REWARDS_VISIBLE, no rewards
  decision in this lane. RewardsScreen carries no field, image,
  switch, slider, modal or scroll elements to census.
- App.tsx shell, untouched: 1 ScrollView, 1 RefreshControl, 10
  bare Btn buttons and 1 of the 2 HeroBanner call sites stay
  behind the shell-unchanged rule. The hero art hiding above
  reaches the shell call site through the shared component only.
- Non-interactive structure, counted and standing: Bar is the one
  progressbar definition and carries its value; header role sits
  on hero title, card titles, section labels and empty-state
  titles in design components; LiveBadge and the status lines
  carry polite live regions; 6 selectable Text blocks (save,
  streak and snapshot codes in E School, Discord code and notes
  in More) carry the copy route; accessibilityActions count is
  zero app-wide, no custom action is offered or hidden. Chip,
  Row, GlowCard and SectionHeader are not pressable. Non-search
  fields carry no explicit accessibilityRole and ride the platform
  edit-text semantics; the 3 search fields carry the search role.

## Bundle audit + Hermes

- Bundle audit Lane 4ad line prices the split honest:
  inputReadiness 7.3 KiB is pure with no domain imports and stays
  lazy behind E School and Watchlist, so the 22 field readiness
  reads price lazy, never eager; design components 12.8 KiB stay
  eager with Home and the shell, so the hero background hiding
  prices into the eager closure, now 198.6 KiB across 15 files
  (198.3 KiB at Lane 4ac close), shell bytes unchanged. App source
  1109.5 KiB across 46 files, shell 15.0 KiB with 6 lazy tabs,
  rewards 104.3 KiB across 5 files lazy and flag-hidden, bundled
  assets 421.3 KiB across 19 files, staged WebP still not bundled,
  19 EmptyState uses counted from source, Finder catalog 51
  surfaces counted from source (50 visible, Rewards flag-hidden),
  C1 to C5 none cut. Lazy defers evaluation, not bundle bytes; no
  split ships without Hermes data.
- Hermes packet adds scenario S25 for the Lane 4ad fields and hero
  art beside S24, seed-shaped and key-shaped verb silence, coach
  locked disabled, hero art unannounced with its text reachable
  included; stale-APK line reads predates Lanes 4g to 4ad,
  protocol names S10 to S25 notes. Device columns stay blank;
  nothing here is a measured frame time or a heard label.
- 1.1.8 checklist refreshed to Lane 4ad (S1 to S25 gate), still
  READY, NOT BUMPED: source stays 1.1.7 / versionCode 9.

## Tests

- 8 new Lane 4ad logic guards: text field blank default, cap, min
  and locked standing; address field gate order with seed, key,
  malformed and valid shapes and no echo, radar constants riding
  the same read; number field parse, bounds, multiple, balance
  and blank defaults; fields wired with visible placeholders
  unchanged and coach disabled state; interactive census outside
  the shell with the remainder documented exact; hero art
  decorative with text reachable and both images hidden; audit
  lazy input and eager components pricing with Hermes S25;
  catalog 51/50 unchanged. Older assertions rolled to the 4g to
  4ad stale-APK line, the S1 to S25 checklist gate and the S10 to
  S25 protocol notes.
- Typecheck clean. Logic PASS count stated in the README Lane 4ad
  section. Rewards 31 + 8 PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. Next spoken-standing candidates, in order: the 3 search
  field labels carrying query and match standing; the 4 settings
  toggle checked states; the 6 selected-option state parities;
  the RewardsScreen remainder, only with a rewards decision; the
  App.tsx shell, only if Aerick lifts the shell-unchanged rule.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (Lane 4ad fields heard blank, capped, locked,
  seed-shaped, key-shaped, malformed, valid, out of bounds and
  inside bounds with exact standing and no echo, hero art
  unannounced with kicker, title, tagline and sub reachable,
  Hermes S1 to S25, plus every Lane 4g to 4ac gate), keystore
  backup, Play answers, explicit publish approval. No APK built,
  nothing published in this lane, no account, no spend, no device
  test claimed, no WebP swap, no rewards decision.
