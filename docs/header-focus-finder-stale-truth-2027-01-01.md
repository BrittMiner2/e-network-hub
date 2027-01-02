# Header focus fallback + Finder labels + stale truth + Hermes refresh; Jan 1, 2027 (Lane 4m)

Smooth pocket, honest labels. The fallback door is built and stays
shut until the device says open it; the Finder speaks the whole
truth before the tap; stale data stops dressing as live anywhere
downstream. Nothing published, no account, no spend, no APK built,
no device test claimed, no WebP swap, no rewards decision.

## WARNING: do not overwrite the shell

App.tsx is the Lane 4g shell (14.9 KiB, untouched this lane; Home
eager, six tabs lazy). Never paste a monolith App.tsx over it. Focus
target resolution lives in src/anchors.ts (pure), the device-evidence
flag in src/buildFlags.ts, registration and send wiring in
src/scrollAnchors.tsx, header registration in src/design/components.tsx
(GlowCard), Finder labels in src/commandDeck.ts (pure) wired in
src/screens/shared.tsx, badge/title/quote truth in src/liveData.ts
(pure) wired in src/LivePanels.tsx.

## Built (flag-gated, default current): accessible header focus target

- The Lane 4l prototype sends TalkBack focus to the Anchor wrapper
  View, which is not itself an accessible element. The fallback is
  the landed card's own header text: every GlowCard title inside an
  Anchor now registers under that surface id (AnchorIdContext carries
  the id, no prop threading; headers outside an Anchor register
  nothing and read as before). Registration alone changes no focus
  order and no visual.
- Which node receives focus is a build flag, default current:
  EXPO_PUBLIC_ANCHOR_FOCUS_TARGET unset, empty or junk means wrapper,
  exactly Lane 4l behaviour; only the exact value header flips it.
  It flips on device evidence that the wrapper missed on Aerick
  moto g with TalkBack on, and not before. Documented in
  .env.example and the 1.1.8 checklist decision list.
- Send-time resolution is pure (resolveAnchorFocusNode): requested
  header with no registered header (a panel with no GlowCard title,
  the Rewards hero) falls back to the wrapper; missing wrapper with
  a header present uses the header; neither registered focuses
  nothing. Timing, screen-reader gate and generation guard are
  unchanged: 120ms under reduce motion, 650ms after a glide, known
  screen reader only, tab tap cancels.
- Not claimed: whether the header node takes TalkBack focus cleanly
  and swipe order continues from it is the same S9 device verify,
  run wrapper-first; the header build exists only if S9 shows the
  wrapper missed, then S9 re-runs before any keep claim.

## Built: Surface Finder accessibility labels audit and fix

Audit findings, all fixed in the Finder (Home, E School, More):
- Result button spoke only "Open E School World lane; Minions" while
  place, where and gate sat in separate stops. The spoken label now
  carries the whole act: name, tab and lane (or this tab), where,
  gate when one holds, and that the tap lands on that card
  (surfaceResultAccessibilityLabel, pure, test-locked). Visible
  button text is unchanged; Btn gained optional accessibilityLabel
  and accessibilityHint, defaulting to the visible label as before.
- Match count was silent. A polite live-region line now announces
  the count as the query changes, including the no-match case with
  the catalog scope (surfaceSearchStatusLine).
- Search field: label now names the surface count, hint names
  examples and what results carry, role is search, autocapitalize
  and autocorrect off, return key is search. A Clear search button
  appears while a query stands, so clearing is one labelled tap,
  not a hunt for the field.
- Audited, left alone on purpose: card title header role, result
  name/where rows as readable stops, Btn selected state (toggle
  buttons share the component; unselected state is their truth).

## Built: offline/stale copy truth audit and fix

Findings, worst first:
- Stale quotes travelled downstream as live. MarketPanel handed every
  data state to Watchlist and E School, so a restored or stale board
  was called "Live $x; distance measured on the live print" there.
  Now quotes hand off only while the badge is live (liveQuotesOnly);
  stale, restored, error or aged-past-threshold data clears the
  hand-off and consumers fall back to their dated snapshot, labelled
  "No live print in hand; distance on the dated snapshot." Board
  titles that claimed LIVE DISTANCE now read TRIGGER DISTANCE.
- Every error badge said OFFLINE, including CoinGecko 429 and source
  HTTP failures, which prove nothing about the device connection.
  Badge copy is now pure in liveData (liveStatusLabel): UNREACHABLE
  with the exact reason and retry countdown; empty states say no
  price or headline is invented while the source is unreachable,
  not "check connection... while offline".
- Timestamps said "updated" for what is this device's fetch time;
  the source print is per coin. Badge now says fetched / last
  fetched, exact.
- Card titles claimed LIVE MARKET; CONNECTED and LIVE NEWS; UPDATING
  in every state. Titles now follow the real state (liveStateTitle):
  LIVE, STALE, UNREACHABLE or CONNECTING leads, defaults read
  COINGECKO BOARD and DATED WIRES, and the Watchlist, Ideas and
  E School custom LIVE titles transform the same way.
- Restored-board copy claimed "refreshing" even while a restored
  cooldown parked the retry. It now states the restore plain; the
  badge countdown carries the wait. Panel notes now also say taps
  wait out the countdown (manual taps were already gated) and that
  a saved market board older than 7 days is dropped, matching the
  news wire's stated 72 hours.
- Audited, already true, left alone: restored data enters stale
  never live, 429 backoff terms, attribution every state, watchlist
  snapshot age and STALE row, insights stale penalty, rewards sync
  stale labelling (flag-hidden, untouched this lane).

## Built: Hermes packet refresh with Lane 4l numbers

npm run profile:hermes recomputes the static baseline from the tree
every run, same import-graph rules as audit:next-cuts, so the packet
never quotes a stale lane: app source 847.1 KiB across 45 files,
eager closure 166 KiB across 14 files, shell 14.9 KiB with 6 lazy
tabs, commandDeck 40 KiB eager, liveData 24 KiB eager, LivePanels
17.2 KiB eager, E School 212.4 KiB with 125 useState hooks, and the
C1 to C5 next-cut candidates with evidence and gates, none cut.
Scenarios now run S1 to S9: S7 covers both reduce-motion switches
with the Settings line matching the holding switch, S9 is the
TalkBack focus landing (650ms glide, 120ms reduce motion, wrapper
default, header flag only on wrapper-missed evidence). Protocol and
decision rules name the rebuilt-APK gate (disk APK predates Lanes 4g
to 4m), the C1 to C5 uncut rule, and the focus-target evidence rule.
--json carries the same packet machine-readable. Device columns stay
blank; nothing here is a measured frame time.

## Tests

- 11 new Lane 4m logic guards: flag defaults wrapper and junk keeps
  current, node resolution fallback matrix, focus plan target with
  timing unchanged, header registration wiring, Finder label place/
  gate/action, status line counts, Finder live region/search role/
  clear wiring, badge UNREACHABLE-not-OFFLINE and fetched wording,
  titles follow state, stale quotes never handed downstream, panel
  copy wiring, Hermes packet 4l numbers plus S9 gate. One older
  badge-countdown assertion now reads the pure label function.
- Typecheck clean. Logic 993 PASS, 0 FAIL (11 new this lane; the
  tree entered the lane at 982 by direct count). Rewards 31 + 8
  PASS, untouched.
- Bundle audit: app source 847.1 KiB / 45 files; shell 14.9 KiB with
  6 lazy tabs; bundled assets unchanged, staged WebP still not
  bundled, rewards still flag-hidden.

## Proposed / gated

- Proposed: header focus target only on S9 wrapper-missed evidence;
  lane extraction, catalog split or body memo only on Hermes packet
  evidence; hero WebP swap after the device visual check.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (lazy tabs, anchor pulse, in-app and system
  reduce-motion still landings, TalkBack S9 wrapper-first, Finder
  labels spoken order, offline/stale badge and title states, Hermes
  S1 to S9, hero art under scrim), keystore backup, Play answers,
  explicit publish approval. No APK built, nothing published in
  this lane.
