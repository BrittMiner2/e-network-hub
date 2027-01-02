# Build, testing, QA and device-lab readiness audit packet (Jan 1, 2027; Lane 4bg, 1.1.7 source, not published)

Scope: how this hub is proven before a user touches it,
which layers run on every change, which layers do not
exist yet and what evidence a device lab would still
have to produce, every row tied to a file read this lane
or an official source read this lane, nothing invented
and no build, QA or device claim tested. Shell (App.tsx,
15,346 bytes) and Rewards modules untouched; Rewards
stays flag-hidden and absent from every draft. Version
stays 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog
stands 51 catalogued and 50 visible, live short still
118, allowBackup true with no rules and no app.json key.
Pending picks stand exactly as filed through Lane 4bf:
short description, privacy hosting, target audience,
store graphics, What's New and tester list, account
facts and recruit target, rollout, vitals, policy,
platform, signing, posture, language, update,
notification, link, share, backup, deletion, network,
delivery, performance and crash-reporting picks,
allowBackup itself, and the four Lane 4am retention
calls undecided with no default pre-filled. No publish,
Play Console entry, domain purchase or registration,
DNS change, hosting change, account, spend, APK or AAB
build claim, device run claim, WebP swap, rewards
decision, copy change, retention or deletion enactment,
allowBackup flip, signing move, fingerprint
registration, version bump, dependency install, config
change or testing enactment in this lane. No string,
config, manifest, gradle, resource, workflow or code
value changed this lane; this packet audits readiness
and holds every move for Aerick.

Official sources, read Jan 1, 2027: Android Developers,
Test in Android Studio,
https://developer.android.com/studio/test/test-in-android-studio
Android Developers, Test your app's accessibility,
https://developer.android.com/guide/topics/ui/accessibility/testing
Google Play Console Help, Use a pre-launch report to
identify issues,
https://support.google.com/googleplay/android-developer/answer/9842757?hl=en-GB
Google Play Console Help, Understand your pre-launch
report,
https://support.google.com/googleplay/android-developer/answer/9844487
Expo, Unit testing with Jest,
https://docs.expo.dev/develop/unit-testing/
Expo, Run E2E tests with Maestro on Expo Workflows,
https://docs.expo.dev/tutorial/cicd/e2e-tests/
Expo, What is mobile app testing,
https://expo.dev/articles/testing-and-previewing/mobile-app-testing
React Native, Testing,
https://reactnative.dev/docs/0.78/testing-overview
Re-read them against the actual build, the SDK in hand
and the device in hand before any testing call. Static
counts below are derived from source read this lane; no
emulator, device, lab, screenshot or coverage result
exists for the current source, and none is claimed.
Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Logic suite exact. npm run test:logic compiles 33
named source files to /tmp/hub-check with tsc CommonJS
es2020 skipLibCheck ignoreConfig, then runs
scripts/check-progression.cjs at 9,367 lines and
663,954 bytes. Baseline this lane enumerated 1,736
PASS and zero FAIL before this packet, typecheck clean
beside it. The harness is two local helpers, ok and eq,
with no Jest, Vitest or Mocha runner, no test discovery,
no isolation, no coverage and no per-file rerun; one
throw outside a guard stops the file where it stands.
Its strength is real: pure game, save, commerce, deck,
copy and source-string guards run in Node with no
device. Its limit is the same shape: screens render
nowhere in it, so a mount crash, a dead pressable or a
layout overflow passes untouched.
2. Async verdict race exact. The radar offline check
registers a promise whose callback awaits
__pendingLiveChecks, prints ALL CHECKS PASS or the
failure count and calls process.exit. Every synchronous
guard in the file runs before that microtask can fire,
so the enumerated count holds today, and this lane adds
only synchronous guards on the same terms. The trap is
named exact: any future async guard that registers
after the radar callback reads the pending handle, or
never registers at all, can be cut off by the exit with
the verdict already printed. No timeout guards a hung
promise either; a never-settling check hangs the suite
instead of failing it.
3. Rewards suite exact. npm run test:rewards compiles
the four rewards modules and runs
scripts/check-rewards.cjs at 858 lines, baseline 31
plus 8 PASS enumerated this lane, flag-hidden surface
included. It stands outside CI: the workflow runs
test:logic only, so a rewards regression can land green
on the one gate that builds the APK. The suite also
proves a prototype server road in Node; it proves
nothing about the hidden tab mounting, the flag flip
in a real bundle or a provider on a device, and no
rewards decision rides on it.
4. Static analysis exact. TypeScript strict stands in
tsconfig with the Expo base, and npm run typecheck
(tsc --noEmit) is clean and CI-gated. Zero ESLint,
Prettier or lint script stands in package.json, zero
lint config file stands in the tree and zero Android
lint task runs in CI, so unused imports, hook-order
smells, accessibility lint and manifest lint have no
standing catcher beyond the compiler and the logic
guards. Five runtime dependencies and two dev
dependencies keep the surface lean; the same leanness
means no test library is hiding in the tree unused.
5. Component test exact. Zero Jest, jest-expo, React
Native Testing Library, snapshot or __tests__ standing
exists, against the Expo and React Native guides that
name that layer first. Zero testID sites stand across
47 source files. The selector asset that does exist is
spoken text: 278 accessibilityLabel sites and 25
accessibilityRole sites, which a Maestro or RNTL query
could drive by label and role. The risk inside the
asset is exact too: labels carry live counts, prices
and ages, repeated verbs name their subject by design,
and a flow written against today's wording breaks on
tomorrow's honest copy change unless anchors are
picked for stability first.
6. Native test exact. android/app/src holds debug,
debugOptimized and main only; zero src/test and zero
src/androidTest source set stands, zero
testImplementation or androidTestImplementation line
stands in build.gradle and no testInstrumentationRunner
is declared. MainActivity and MainApplication are the
whole native surface and neither has a unit or
instrumented test, so deep-link intent delivery,
splash, back behavior, edge-to-edge insets and process
recreation are proven nowhere automated. The debug and
debugOptimized manifests add SYSTEM_ALERT_WINDOW and
cleartext true; release must be read merged to prove
neither leaked, and only the checklist names that read.
7. End-to-end exact. Zero Maestro, Detox, Appium or
Espresso flow, config or dependency stands, zero
.maestro directory and zero .eas/workflows directory
stand, and eas.json holds development, preview and
production profiles with no e2e-test profile. Expo's
Maestro road needs that profile, flow files keyed to
com.thenetwork.hub and a workflow job still in alpha;
none of it is enacted and no account or spend rides
this packet. The journeys an E2E layer would own stand
named from the checklist: cold start, lazy tab first
open, lane switch, deep-link landing, save kill and
relaunch, reset, Rewards absence.
8. CI exact. One workflow, .github/workflows/android.yml
at 66 lines, triggers on push to main, v tags, pull
request and manual dispatch, concurrency cancels in
progress per ref and permissions stand contents read.
Steps exact: source integrity gate for icon, 16 emoji
PNGs, android res PNG, debug keystore and lockfile;
Node 24 with npm cache; npm ci; typecheck; logic suite;
Java 17 Temurin with gradle cache; version grep gate
for 1.1.7 and versionCode 9; assembleRelease; aapt
badging and apksigner certificate read; APK plus
sha256 uploaded for 30 days. Absent exact: rewards
suite, bundle and next-cut audits, Hermes packet, lint,
emulator or device job, screenshot capture, coverage
upload and AAB build. Actions pin by major version,
not commit SHA, and the artifact it ships is
debug-signed by design and labelled never Play-ready.
9. Build variant exact. Release minify stands true,
Hermes and new architecture stand true, four ABIs
stand in gradle.properties and release signing points
at the debug keystore, the Lane 4at defect, so the CI
APK proves compilation and identity, never store
signing. The APK on disk stands 67,124,558 bytes and
predates Lanes 4g to 4bg, bundle and maps stale from
Dec 31; smoking or profiling it measures the wrong
app, the standing Hermes gate. No QA, staging or
test-crash flavour exists, EXPO_PUBLIC flags for
Rewards visibility and anchor focus target are the
only build-time switches, and each flag-on build is a
different app that needs its own smoke before any
claim rides it.
10. Device lab exact. No Play Console upload stands,
so no pre-launch report exists: Google's lab installs
the artifact, crawls it for several minutes with taps,
typing and swipes and reports stability, performance,
accessibility and compatibility, capacity permitting,
with up to three deep links, a Robo script and test
credentials as the customisation roads. This app needs
no test account, no sign-in stands in the visible
build, but the crawler traps stand named: destructive
arm-and-confirm buttons, external browser and share
doors, live feed fetches, save mutation mid-crawl and
a portrait single column on tablet and foldable
devices in the lab set. A report, when one exists,
still guarantees nothing; Google says so on the page.
11. Screenshot and visual exact. Four revyl PNGs at
the root stand stale at 1.1.0, gitignored and
quarantined from store use in Lane 4al; store graphics
candidates stand in docs/store-graphics outside the
bundle awaiting a visual pick. Zero snapshot test,
golden image, screenshot capture script or visual
diff road stands, so hero art under scrim, the staged
WebP swap, large-text layout, RTL mirroring and
dark-surface contrast are all eyeball gates with no
regression net. The six screenshot landings named in
Lane 4ah are a capture plan, not captured evidence.
12. Determinism and evidence exact. Live roads stand
inside the app a tester would drive: five https feed
endpoints, 42 Date.now and 92 new Date sites, 16
Math.random sites, twin 5-second tickers and a
57-field autosave effect, with zero fixture, mock,
seed or fake-clock standing in the tree. A device run
today mixes real network, real clock and a real save,
so two runs are not the same test and a failure may
not reproduce. Hermes scenarios S1 to S53 stand
scripted with measured columns blank, TalkBack,
Accessibility Scanner, frame, PSS and battery evidence
all empty, and artifact hygiene stands named: a save
code, wallet watch address or typed query in a
screenshot, log or CI artifact would outlive the run
that made it.

## Risk rows

| # | Risk | Standing |
| 1 | Green logic suite read as app proven | 1,736 guards, zero render, mount or layout proof |
| 2 | Async guard cut off by verdict exit | Radar callback exits, registration race named |
| 3 | Rewards regression lands green in CI | Rewards suite stands outside the workflow |
| 4 | Lint-class defect has no catcher | Typecheck only, zero ESLint or Android lint |
| 5 | E2E flow breaks on honest copy change | Zero testID, labels carry live counts and ages |
| 6 | Native road fails first on a user device | Zero unit or instrumented test source set |
| 7 | CI artifact mistaken for store build | Debug-signed APK, 30-day retention, no AAB |
| 8 | Stale APK smoked as current source | On-disk build predates Lanes 4g to 4bg |
| 9 | Lab crawler mutates save or exits app | Destructive, external and live roads unnamed to it |
| 10 | Failure cannot reproduce or leaks data | Live network clock random, no fixture or seed |

## Device and CI checks exact, ten, none run this lane

1. CI parity drill: run rewards, bundle, next-cut and
Hermes packet beside logic in a scratch workflow;
record time and every failure the current gate hides.
2. Async race drill: add a deliberately late async
guard in a scratch copy; confirm whether the verdict
exit cuts it off, then name the registration rule.
3. Component spike only if Aerick picks the road:
jest-expo plus RNTL render of Home and one lazy tab,
label and role queries only, native modules mocked.
4. Native smoke: instrumented launch, deep-link intent
and back behavior on an emulator; merged release
manifest read for overlay and cleartext absence.
5. E2E spike only if Aerick picks the road: one Maestro
flow, cold start to E School lane switch to deep-link
landing, Rewards absence asserted, save state seeded.
6. Device matrix smoke: moto g plus smallest-RAM,
tablet or foldable and RTL device available; cold
start, lazy tabs, save kill and relaunch each.
7. Accessibility pass: TalkBack order, Accessibility
Scanner and large text on the rebuilt build; findings
filed against the spoken-label census, not vibes.
8. Screenshot capture: six Lane 4ah landings on the
rebuilt build, hero WebP candidate beside JPEG under
scrim; stale 1.1.0 frames stay quarantined.
9. Lab readiness read: pre-launch settings drafted,
three deep links picked, crawler traps and destructive
roads named, no upload made on this packet alone.
10. Evidence hygiene check: CI artifact, logcat and
screenshot set read for save code, wallet address and
typed query before any of it leaves the building.

## Evidence log

| # | Evidence | Standing |
| 1 | CI parity drill result | Empty |
| 2 | Async race drill result | Empty |
| 3 | Component spike, if road picked | Empty |
| 4 | Native instrumented smoke | Empty |
| 5 | E2E flow run, if road picked | Empty |
| 6 | Device matrix smoke sheet | Empty |
| 7 | TalkBack and Scanner findings | Empty |
| 8 | Screenshot landings captured | Empty |
| 9 | Pre-launch report, if uploaded | Empty |
| 10 | Artifact hygiene read | Empty |
| 11 | Coverage or flake record, if adopted | Empty |
| 12 | Aerick testing picks signed | Empty |

## Copyable pick lines

CI parity: [rewards audits hermes in CI / logic only / undecided]
Async verdict: [pending registry hardened / named only / undecided]
Component road: [jest-expo RNTL / none / undecided]
Selector anchors: [stable labels first / testID added / undecided]
Native tests: [instrumented smoke / manual only / undecided]
E2E road: [Maestro / Detox / Appium / none / undecided]
E2E host: [Expo Workflows alpha / GitHub emulator / device / undecided]
Device matrix: [moto g only / matrix named / lab only / undecided]
Screenshot road: [manual capture / golden diff / undecided]
Accessibility gate: [TalkBack Scanner each build / spot / undecided]
Lab road: [pre-launch on upload / Robo script / none / undecided]
Determinism: [fixtures seed fake clock / live only / undecided]
Coverage: [report only / threshold gate / none / undecided]
Artifact retention: [30 days stands / longer named / undecided]
Flake policy: [quarantine named owner / rerun only / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows,
ten checks, twelve empty evidence rows, sixteen pick
lines, Hermes S54, bundle and next-cut lines at zero
bundle bytes, twelve logic guards. Proposed: every
testing road named above, held as picks. Gated:
publish, Play Console entry, hosting, account, spend,
build, device run, WebP swap, rewards decision, copy
change, retention or deletion enactment, allowBackup
flip, signing move, fingerprint registration, version
bump, dependency install, config change and testing
enactment, each its own explicit Aerick call. Catalog
51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S54
verifies CI identity, cold start, lazy tabs, deep-link
landing, save relaunch, TalkBack order, screenshot
landings and Rewards absence on the rebuilt build.
Nothing enacted.
