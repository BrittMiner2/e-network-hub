# Screen split + bundle audit rerun; Jan 1, 2027 (Lane 4g)

Smooth pocket, clean cut. The monolith got split, the wildcard got
named, the numbers got re-run. Nothing published, no account, no spend.

## Built: App.tsx is a shell, tabs lazy-load

- App.tsx went 248.0 KiB / 2,612 lines to an 11.7 KiB shell: tab bar,
  deep links, settings, error boundary, and Home (first tab, eager for
  cold start).
- Ideas, Watchlist, E School, Rewards, Pro and More load through
  React.lazy + Suspense on first open. The fallback says what it is and
  that nothing is sent or signed. Deep links land on the same tabs;
  a deep link into a lazy tab shows the fallback for a beat, then the
  screen. Tab screens already unmounted on switch, so lifecycle and
  save behavior are unchanged.
- Screen bodies moved verbatim to `src/screens/` (Ideas, Watchlist,
  ESchool, Pro, More); shared colors, styles, Card/Row/Bar/Btn and the
  Surface Finder live once in `src/screens/shared.tsx`. SETTINGS_FILE
  moved there too, one constant for shell + E School confirmations.
- Verbatim check: every non-blank line of the old App.tsx is present in
  the new files except the old import block and the six tab-render
  lines that now name the lazy components (plus a parallel lane's
  boardClears edits, which landed before the cut and rode along).

## Built: multiverse named imports

- The wildcard namespace import is gone. ESchool named-imports exactly
  the 83 multiverse symbols it uses; Metro can tree-shake the other
  exports instead of keeping the whole module alive.

## Bundle audit rerun (`npm run audit:bundle`, offline, read-only)

- App source 766.5 KiB / 42 files (was 756.7 / 36; the growth is
  per-screen import headers, paid once, while cold-start evaluation
  drops by every lazy tab).
- Largest module is now `src/screens/ESchool.tsx` at 207.5 KiB; it
  evaluates on first E School open, not at launch. Next split, when
  wanted, is inside that screen (games vs dapps vs multiverse cards),
  not the shell.
- Hero art still 269.1 KiB bundled; re-encode stays proposed behind an
  on-device visual check (Lane 4f numbers stand).
- Emoji pack 135.4 KiB, runtime deps 5, Hermes + release minify on.
  Last release JS bundle on disk is still the Dec 31 floor
  (1,704.4 KiB); only a release build re-measures it.

## Tests

- Logic source assertions now read App.tsx + all screen modules as one
  surface (`appSource()` in scripts/check-progression.cjs), so a string
  deleted in a move still fails. 13 new Lane 4g guards lock the split:
  shell size, Home eager, six lazy tabs, honest fallback, no wildcard,
  named multiverse, single SETTINGS_FILE, default exports.
- Typecheck, logic and rewards results are in the lane report.

## Proposed / gated

- Proposed: split ESchool internals behind sub-tabs; hero re-encode
  after visual check.
- Gated: device smoke (cold start, each lazy tab first-open, deep link
  into E School/Pro/More, TalkBack pass), keystore backup, Play
  answers, explicit publish approval. No APK built, nothing published
  in this lane.
