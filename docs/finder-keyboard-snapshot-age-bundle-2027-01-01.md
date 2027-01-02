# Finder keyboard/focus + snapshot age labels + bundle audit refresh; Jan 1, 2027 (Lane 4n)

Smooth pocket, honest age. The keyboard stops eating the landing,
a two-day-old snapshot stops reading as four-digit minutes, and the
bundle audit stops quoting figures nobody recomputed. Nothing
published, no account, no spend, no APK built, no device test
claimed, no WebP swap, no rewards decision.

## WARNING: do not overwrite the shell

App.tsx is the Lane 4g shell (15.0 KiB after this lane's one-line
ScrollView keyboard props; Home eager, six tabs lazy). Never paste a
monolith App.tsx over it. Finder keyboard wiring lives in
src/screens/shared.tsx, the submit decision is pure in
src/commandDeck.ts, age labels are pure in src/watchlist.ts wired
through Watchlist, E School and src/investmentInsights.ts, and the
audit is scripts/audit-bundle.cjs.

## Built: Surface Finder keyboard and focus

Audit findings, all fixed:
- The root ScrollView used the default keyboardShouldPersistTaps,
  so the first tap on a Finder result while the keyboard stood open
  could be spent dismissing the keyboard instead of opening the
  surface. It is now "handled" with keyboardDismissMode "on-drag":
  result taps land first time, dragging the page still puts the
  keyboard away.
- Opening a result left the keyboard up over the landed card. The
  Finder now dismisses the keyboard and blurs the field before
  navigating, same-tab scroll included.
- The search return key did nothing. It now opens the top match
  (surfaceSubmitAction, pure, test-locked); empty query or no match
  just dismisses the keyboard so the status line shows. The hint
  and the card note say so plain before the press.
- Clear search dropped focus, forcing a re-tap to type again. It
  now clears and refocuses the field, keyboard kept, with a spoken
  hint saying exactly that.
- Focus was invisible: the search field border turns gold and
  thickens while focused, and every Btn thickens to a gold border
  on focus (external keyboard and switch focus), press behaviour
  unchanged. TalkBack labels from Lane 4m are untouched.

Not claimed: keyboard-over-card, first-tap and focus-ring behaviour
on Aerick moto g is a device verify on the rebuilt APK, same gate
as the Lane 4m Finder spoken order.

## Built: stale snapshot age labels

- Board age read as raw minutes ("2736 min old") in Watchlist and
  E School. formatSnapshotAge (pure, test-locked) now states exact
  human units, never rounded toward freshness: under a minute,
  minutes under an hour, hours and minutes under a day, days and
  hours past that; unknown age says "age unknown; treat as stale",
  never fresh. The summary carries ageLabel beside ageMinutes, so
  existing consumers and the 120-minute stale rule are unchanged.
- The snapshot row said "updated" for a dated print; it now says
  printed, with the exact ISO kept.
- Per-pick prints differ by hours on this board (AERO printed
  hours before PUMP), so each pick now carries its own print age
  beside its snapshot price in Watchlist and E School; the board
  age alone understated the oldest print a distance rides on.
- Investment insights carry dataAgeLabel on every watchlist and
  paper insight; the E School rows and the ask-insights reply state
  "printed <ISO>, <age>" instead of a bare timestamp, STALE kept.
- Live badge timeAgo kept days exact: "2d 2h ago" instead of
  flattening to "2d ago", whole hours drop the zero minutes, and a
  fetch time more than five minutes in the future reads "time
  unknown" (broken clock), never "just now".
- Audited, left alone: the 120-minute watchlist and paper stale
  thresholds, the 15-minute live-insight threshold, restored-board
  stale entry, and age recompute on render and pull-to-refresh
  (no per-minute tick re-rendering the E School body).

## Built: bundle audit refresh

npm run audit:bundle, still offline and read-only, now computes
every figure it prints instead of quoting Lane 4k by hand:
- Hero finding derives the staged WebP total and the saving from
  the files on disk (195.5 KiB staged, saves 73.6 KiB today).
- Multiverse symbol count is counted from the ESchool import line
  (83 today), so a drifted import cannot hide behind a stale 83.
- New rewards finding: 104.3 KiB across 5 files including the
  screen, lazy and flag-hidden, bytes stay until a build-variant
  decision; next-cuts C3 counts 83.4 KiB across the 4 logic
  modules, both true at their stated scope.
- Last-release bundle finding states its age in days (1.7 days,
  built 2026-12-31) and that it predates the current lanes.
- --json emits the same audit machine-readable (source, shell,
  lazy tabs, assets, hero and staged bytes, emoji, rewards,
  runtime deps, last bundle, findings) for lane-to-lane diffs.
- Current truth: app source 857.3 KiB across 45 files, shell
  15.0 KiB with 6 lazy tabs, bundled assets 421.3 KiB across 19
  files, eager closure 168.3 KiB across 14 files (audit:next-cuts,
  C1 to C5 unchanged, none cut).

## Tests

- 8 new Lane 4n logic guards: submit opens top match else
  dismisses, keyboard wiring (dismiss, clear-refocus, focus ring,
  persist-taps), age label matrix, board and per-pick labels,
  insight data age and reply wording, screens free of raw minutes
  and the updated claim, timeAgo day precision and future clock,
  audit computed figures and JSON. One Lane 4i assertion now reads
  the open() wrapper that dismisses the keyboard before navigating.
- Typecheck clean. Logic 1010 PASS, 0 FAIL by direct count.
  Rewards 31 + 8 PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (Finder first tap with keyboard open, search key
  opens top match, Clear keeps the keyboard, landed card uncovered,
  focus ring visible, snapshot age labels spoken and seen, plus
  every Lane 4g to 4m gate), keystore backup, Play answers,
  explicit publish approval. No APK built, nothing published in
  this lane.
