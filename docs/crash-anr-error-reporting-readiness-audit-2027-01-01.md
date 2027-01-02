# Crash, ANR and error-reporting readiness audit packet (Jan 1, 2027; Lane 4bf, 1.1.7 source, not published)

Recovered in Lane 4bj from the Lane 4bf guards, README
and checklist after the original file was lost; every
figure is guard-pinned, none upgraded. Shell 15,346
bytes, Rewards flag-hidden, version 1.1.7 versionCode
9 READY NOT BUMPED, catalog 51/50, prior picks and
retention calls pending. No publish, Console, hosting,
account, spend, build, device, WebP, rewards, copy,
signing, version, dependency, config or reporting
enactment.

Official sources, read Jan 1, 2027: google/play/vitals/anr
google/play/vitals/lmk
https://developer.android.com/about/versions/11/features
https://developer.android.com/topic/performance/issues
https://docs.expo.dev/guides/using-sentry/
reduce-app-crashes
https://archive.reactnative.dev/docs/next/symbolication
https://reactnative.dev/docs/Hermes
Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Boundary exact. One root ErrorBoundary,
getDerivedStateFromError, whole tree
tab bar included, zero componentDidCatch, Try again
re-renders same tree, error discarded.
2. Global handler absent. Zero ErrorUtils, zero
setGlobalHandler, registerRootComponent(App) direct,
bootstrap failures have no catcher of their own.
3. Tracker absent. Zero enablePromiseRejectionTracker,
zero unhandledrejection. Eighty catch tokens stand across 19 files,
owning only their roads.
4. Native witness absent. No UncaughtExceptionHandler,
no ApplicationExitInfo; app
never
asks Android why its last process died.
5. ANR exact. Zero StrictMode or watchdog. Play lines:
crash rate 1.09 percent, user-perceived ANR rate 0.47 percent,
8 percent per single phone model, no alert standing.
6. Logging exact. Zero console, zero LogBox, clean
for privacy and blind for diagnosis.
7. SDK absent. Five runtime dependencies, Zero Sentry, Crashlytics,
Observe or analytics SDK.
8. Redaction queue absent. no redaction code exists,
Zero persisted crash log, offline queue or retry;
material named: save, watch address, queries,
screen name by email if sent by hand.
9. Symbolication stale. Hermes offsets until
symbolicated; stale bundle 1,745,356 bytes, map
5,169,547 bytes, R8 mapping 36,737,453 bytes,
unarchived, unuploaded.
10. Release debug. signingConfigs.debug, updates
disabled, no test crash button in any build.
11. Vitals absent. No dashboard, alert, per-model
watch or pre-launch report; thresholds are Play lines.
12. Evidence absent. No forced crash, ANR, exit
reason, logcat or symbolicated trace; derived only.

## Risk rows

| # | Risk | Standing |
| 1 | Render throw blanks app | Root boundary tab bar included |
| 2 | Bootstrap no catcher | Zero global handler |
| 3 | Rejection silent fatal | Zero tracker, eighty catches |
| 4 | Native kill no trace | Zero exit-reason read |
| 5 | Freeze becomes ANR | Sync IO tickers, zero watchdog |
| 6 | Release diagnosis blind | Zero console sites |
| 7 | Report leaks material | No redaction code exists |
| 8 | Trace unreadable | Hermes offsets, stale maps |
| 9 | Vitals breach late | Thresholds exact, no alert |
| 10 | Debug release misread | Debug key, no test trigger |

## Device and CI checks exact, ten, none run this lane

1. Boundary forced-throw drill, save intact.
2. Press-handler and timer throw drill.
3. Unawaited rejection drill.
4. Native kill and exit-reason read.
5. Main-thread freeze ANR drill.
6. Release logcat read, hygiene verified.
7. Forced-error symbolication drill.
8. Vitals thresholds and alert draft.
9. Redaction field tabletop.
10. Rewards absence, no request fires.

## Evidence log

| # | Evidence | Standing |
| 1 | Boundary drill | Empty |
| 2 | Handler standing | Empty |
| 3 | Rejection standing | Empty |
| 4 | Exit reason | Empty |
| 5 | ANR timing | Empty |
| 6 | Logcat read | Empty |
| 7 | Symbolicated trace | Empty |
| 8 | Vitals draft | Empty |
| 9 | Redaction table | Empty |
| 10 | Rewards absence | Empty |
| 11 | Archived maps | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Reporting road: [vitals only / SDK / manual / undecided]
SDK choice: [Sentry / Crashlytics / none / undecided]
Global handler: [install / default / undecided]
Promise tracker: [install / absent / undecided]
Boundary granularity: [per-tab / root / undecided]
Native crash: [exit read / absent / undecided]
ANR watchdog: [named / absent / undecided]
Vitals alerts: [named / dashboard / undecided]
Logging level: [named / zero stands / undecided]
Redaction rules: [enacted / named / undecided]
Offline queue: [persisted / none / undecided]
Symbolication upload: [upload / archive / undecided]
Release symbols retention: [archive / stands / undecided]
Privacy Data safety: [declared / none / undecided]
Sampling consent: [opt-in / none / undecided]
Promotion: [hold / enact picked / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: packet, twelve census, ten risks, ten checks,
twelve empty evidence, sixteen picks, Hermes S53,
zero bundle bytes, twelve guards. Proposed: roads
held as picks. Gated: publish, Console, hosting,
account, spend, build, device, WebP, rewards, copy,
allowBackup, signing, version, dependency, config,
reporting enactment. Catalog 51/50, shell 15,346,
C1 to C5 uncut. Nothing enacted.
