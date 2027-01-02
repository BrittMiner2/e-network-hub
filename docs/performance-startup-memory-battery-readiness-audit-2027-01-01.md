# Performance, startup, memory and battery readiness audit packet (Jan 1, 2027; Lane 4be, 1.1.7 source, not published)

Recovered in Lane 4bj from the Lane 4be guards, README
and checklist after the original file was lost from the
tree; every figure below is the guard-pinned figure, no
figure re-derived or upgraded in recovery. Shell
(App.tsx, 15,346 bytes) and Rewards untouched,
flag-hidden. Version 1.1.7 (versionCode 9), READY,
NOT BUMPED. Catalog 51/50. Every Lane 4ah to 4bd
pick, allowBackup and the four retention calls still
pending. No publish, account, spend, build, device
run, WebP swap, rewards decision, copy change,
signing move, version bump, dependency install,
config change or performance enactment.

Official sources, read Jan 1, 2027:
https://developer.android.com/topic/performance/measuring-performance
https://developer.android.com/topic/performance/appstartup/analysis-optimization
https://developer.android.com/topic/performance/benchmarking/macrobenchmark-overview
https://developer.android.com/topic/performance/memory/manage-app-memory
https://developer.android.com/topic/performance/memory/metrics
excessive-partial-wake-locks-metric-is-now-out-of-beta
https://reactnative.dev/docs/Hermes
https://reactnative.dev/docs/performance
https://reactnative.dev/docs/scrollview
https://reactnative.dev/docs/virtualizedlist
https://docs.expo.dev/guides/analyzing-bundles/
https://docs.expo.dev/guides/tree-shaking/
Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Bundle closure exact. The eager static closure
stands 246,330 bytes across 16 files against lazy
943,722 bytes across 30 files, six React.lazy tabs.
Lazy
defers module evaluation, not bundle bytes. C1 to C5
uncut.
2. Hermes startup exact. hermesEnabled and
newArchEnabled true, loadReactNative(this), no
largeHeap, no profileable, zero reportFullyDrawn call,
no Baseline Profile, no TTFD signal.
3. Home first paint exact. Sync settings,
commandDeck(loadSave(), settings, new Date()),
normalizeSettings(loadNamedJson(SETTINGS_FILE)), hero
decode, MarketPanel and NewsPanel fetches, zero
InteractionManager and zero requestAnimationFrame.
4. Feed fetch exact. MARKET_REFRESH_MS 60_000,
NEWS_REFRESH_MS 5 * 60_000, shared-loader 45_000 and
120_000. Zero
fetch timeout, zero AbortController and zero response
size cap.
5. Timers battery exact. Twin 5-second tickers, one
setInterval at 5_000 in LivePanels. Zero AppState listener stands.
Zero wake lock, foreground service or exact alarm.
6. Lists exact. useNativeDriver anchor pulse,
scrollEventThrottle 64. Zero FlatList, SectionList or
VirtualizedList against 295 map call sites.
133 useState
hooks recomputing every render in E School.
7. Bitmap exact. each bitmap stands 2,626,560 bytes
decoded, icon 4,194,304 bytes decoded, emoji
1,048,576 bytes if all sixteen decode. Staged WebP
saves 75,321 bytes, held on visual gate.
8. Autosave exact. writeSave(buildSave()) effect
depends on 57 state fields, no debounce, f.writeSync(raw)
plus bak.writeSync(previous), five profile snapshots.
9. Files exact. Ten
Paths.document files stand, QUARANTINE_CAP_CHARS
1048576, allowBackup true no rules, save
carries no size cap.
10. Rewards exact. Flag-hidden, 110,057 bytes across five files, lazy and
unmounted, zero Rewards fetch fires in the Play-default build.
11. Offline exact. Stale standing named in source,
Offline first run is clean, no account or fetch gate.
12. Evidence absent exact. No TTID, TTFD, PSS, frame
or battery figure for current source; derived only.

## Risk rows

| # | Risk | Standing |
| 1 | Cold start jank | Sync parse and deck first paint, no trace |
| 2 | Lazy tab spike | 943,722 lazy bytes evaluate first tap |
| 3 | Hung feed | Zero timeout abort cap, five endpoints |
| 4 | Background battery | Twin tickers, zero AppState pause |
| 5 | List frame budget | Zero virtualized list, 295 map sites |
| 6 | Bitmap memory | Heroes 2,626,560 bytes decoded each |
| 7 | Autosave stall | Undebounced sync IO, 57-field effect |
| 8 | Save growth | Quarantine capped, save carries no cap |
| 9 | Hidden Rewards cost | 110,057 bundle bytes lazy |
| 10 | Derived read as measured | Device absent, no run exists |

## Device and CI checks exact, ten, none run this lane

1. Cold start TTID TTFD trace on moto g.
2. Lazy tab first-open timing, six tabs.
3. Feed hang drill, throttled and blackholed.
4. Background battery historian read, one hour.
5. Scroll frame timing, longest E School lane.
6. PSS before and after E School and lazy tabs.
7. Autosave stall probe under rapid play.
8. Hero WebP visual check under scrim and type.
9. Offline airplane cold start, first and returning.
10. Low-RAM handset smoke, save kill and relaunch.

## Evidence log

| # | Evidence | Standing |
| 1 | Cold start trace | Empty |
| 2 | Lazy tab timings | Empty |
| 3 | Feed hang drill | Empty |
| 4 | Battery read | Empty |
| 5 | Frame timing | Empty |
| 6 | PSS readings | Empty |
| 7 | Autosave probe | Empty |
| 8 | WebP visual check | Empty |
| 9 | Offline cold start | Empty |
| 10 | Low-RAM smoke | Empty |
| 11 | Baseline Profile if adopted | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Startup budget: [named / measure only / undecided]
Baseline profile: [generate / none / undecided]
Eager split C2: [cut / hold / undecided]
E School extraction C1: [cut / hold / undecided]
Autosave debounce: [named / stands / undecided]
Sync IO road: [async / stands / undecided]
Ticker cadence: [5 seconds / slower / undecided]
AppState pause: [pause / stands / undecided]
Fetch timeout: [timeout caps / stands / undecided]
Feed payload caps: [named / stands / undecided]
List virtualization: [FlatList named / map stands / undecided]
Image decode WebP: [swap after check / JPEG stands / undecided]
Emoji icon sizing: [resize / stands / undecided]
Memory trim: [trim / stands / undecided]
Battery budget: [named / measure only / undecided]
Promotion: [hold / enact picked / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: packet, twelve census rows, ten risks, ten
checks, twelve empty evidence rows, sixteen picks,
Hermes S52, zero bundle bytes, twelve guards.
Proposed: roads above held as picks. Gated: publish,
account, spend, build, device, WebP, rewards, copy,
allowBackup, signing, version, dependency, config
and performance enactment, each Aerick's call.
Catalog 51/50, shell 15,346, C1 to C5 uncut.
Nothing enacted.
