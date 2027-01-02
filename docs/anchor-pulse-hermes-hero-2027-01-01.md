# Anchor highlight pulse + Hermes packet + staged hero WebP; Jan 1, 2027 (Lane 4k)

Smooth pocket, land and ring. The card you asked for glows gold as the
scroll settles; reduce motion keeps it still and honest. The Hermes run
is packeted to the step, and the hero WebP candidate sits staged with
hashes, originals still bundled. Nothing published, no account, no spend.

## WARNING: do not overwrite the shell

App.tsx is the Lane 4g shell (14.6 KiB; Home eager, six tabs lazy).
Never paste a monolith App.tsx over it. This lane changed one provider
line (`value={anchors}` so the highlight rides the same context) plus a
comment; logic guards fail if it grows past 40 KiB or loses the lazy
imports. Pulse logic lives in src/anchors.ts (pure plan + opacity) and
src/scrollAnchors.tsx (overlay + timing).

## Built: anchor highlight pulse, reduce-motion path first-class

- On a successful landing (Finder Go to card, Command Deck Go, or
  `enetworkhub://surface/<id>`), the landed card rings gold: an
  absolute overlay at -4dp inset, 2.5dp border, 24dp radius, gold glow.
  Overlay only; no layout shift, `pointerEvents="none"`, hidden from
  assistive tech, so taps, reading order and card geometry never move.
- Motion on: two smooth pulses over 1500ms starting 380ms after the
  scroll fires, as the glide settles; opacity rises to 0.95, dips to
  0.27, rises again, settles to nothing. Native-driver Animated timing;
  the pure opacity shape is test-locked in src/anchors.ts so the pulse
  cannot drift from its spec silent.
- Reduce motion on: the scroll already landed instantly (Lane 4j); now
  the ring is a still outline at full strength held 1800ms, zero pulses,
  no animation runs at all. Settings copy tells the truth now: "Reduce
  motion; instant card landings, still outline, no pulse" (the old
  "no animations to reduce in this build" line is gone).
- The ring self-clears on schedule, generation-guarded: a newer landing
  owns the ring, a tab-bar tap cancels scroll and ring together, and an
  exhausted anchor retry rings nothing because nothing landed.
- Honest limit: the in-app Reduce motion setting is the switch. The OS
  accessibility reduce-motion flag is not read yet; proposed below, not
  claimed.

## Built: Hermes profile packet (`npm run profile:hermes`)

Offline, read-only, device columns blank. It prints this tree's static
truth (1.1.7 / versionCode 9, Hermes enabled, release minify on, new
arch on, WebP image support enabled, shell 14.6 KiB with 6 lazy tabs,
eager direct imports 103.6 KiB, E School 212.4 KiB with 125 useState
hooks, last release bundle 1,704.4 KiB on disk as a floor) and the
exact device run that decides the open refactors:

- Protocol: rebuild the APK from current source first (the APK on disk
  predates Lanes 4g to 4k; profiling it measures the wrong app), record
  device, battery, thermal and network state, three runs per scenario
  with medians, force-stop between cold starts, same save state.
- Scenarios S1 to S8: cold start, Home scroll + pull-refresh, lazy tab
  first opens, E School Play/ESC first open, lane first opens + five
  switches, Finder and cross-tab anchor landings with pulse, the same
  with Reduce motion on, and a two-minute idle across a market refresh.
- Capture: Hermes sampling profile + Android Studio CPU profiler for
  cold start and E School opens, frame timing for scroll and landings,
  PSS around E School. Top self-time functions named verbatim; a
  function not in the profile is not a finding.
- Decision rules are proposed thresholds, device decides: extract a
  lane only past 250ms first-open or 120ms switch JS busy with mount
  over half the cost; body memo only where self-time names body
  functions; any pulse frame over 32ms sends the ring static-only;
  hero swap needs the visual check, size alone never swaps art.
- `--json` emits the same packet machine-readable. Static baseline
  detail stays `npm run profile:mount` (Lane 4i).

## Staged, not swapped: hero WebP q80 candidate

- `python3 scripts/stage-hero-webp.py` (npm run stage:hero-webp)
  re-encodes both heroes to WebP quality 80, method 6, under
  assets/staged/, and writes assets/staged/manifest.json: sizes,
  dimensions, SHA-256 both sides, PSNR against source, gate text.
- Measured: hero-network 131,004 to 93,560 bytes (PSNR 36.44 dB),
  hero-eschool 144,519 to 106,642 bytes (PSNR 36.10 dB), both 1080x608.
  Total 275,523 to 200,202 bytes, saving 75,321 bytes (73.6 KiB).
  Candidate decoded and eyeballed against the original at display
  size in this lane; no visible banding or softening in the gold core.
- NOT swapped: App.tsx and ESchool.tsx still require the JPEGs, logic
  guards assert no WebP require exists, and the bundle audit now lists
  staged files apart as STAGED, NOT BUNDLED (Metro ships required
  assets only, so bundled totals stay 421.3 KiB across 19 files).
- Swap readiness: `expo.webp.enabled=true` already ships in
  android/gradle.properties, so the swap is two require() lines plus
  deleting the JPEGs in one change, after the on-device visual check
  with scrim and type over art. iOS WebP handling rides the same check
  before any iOS build claims it.

## Tests

- 12 new Lane 4k logic guards: pulse and static plans exact, opacity
  shape at rise/dip/rise/settle and junk times, static hold and clear,
  ring overlay wiring (tap- and a11y-invisible, native driver), shell
  still a shell with 6 lazy tabs, reduce-motion copy truth, Hermes
  packet scripted with blank device columns, hero staged-not-swapped
  with hashes, dimensions and savings reproducing, audit exclusion.
- Typecheck clean. Logic 956 PASS, 0 FAIL. Rewards 31 + 8 PASS.
- Bundle audit: app source 824.2 KiB / 44 files; shell 14.6 KiB with
  6 lazy tabs; bundled assets 421.3 KiB / 19 files; staged WebP
  195.5 KiB + manifest listed apart, not bundled; runtime deps still 5;
  Hermes enabled, release minify on.

## Proposed / gated

- Proposed: read the OS reduce-motion accessibility flag alongside the
  in-app setting; lane extraction or body split only on Hermes packet
  evidence; hero WebP swap after the device visual check.
- Gated: rebuilt APK from current source, then device smoke on Aerick
  moto g (Finder same-tab pulse, cross-tab quiz/minions landings,
  reduce-motion still outline, Hermes packet S1 to S8, hero art under
  scrim, TalkBack order after scroll), keystore backup, Play answers,
  explicit publish approval. No APK built, nothing published in this
  lane.
