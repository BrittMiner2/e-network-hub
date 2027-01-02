# App lifecycle, process death, state restoration, multi-window and picture-in-picture readiness audit packet (Jan 1, 2027; Lane 4bz, 1.1.7 source, not published)

Scope: how this hub lives, backgrounds, dies and comes back, measured in source before any device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Battery and background execution, performance and memory, backup and restore, migration, notifications, deep-link inbound, large-screen and foldable, offline, crash and ANR, media and WebView stand covered by their own packets, but no prior packet in docs takes app lifecycle, process death, state restoration, multi-window and picture-in-picture whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch. Every Lane 4ah to 4by pick, allowBackup and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4by at 212 files hash-matched against the main tree outside android build outputs, hub-4by-recovery zip test-clean at 250 entries and 212 files, 5,801,553 bytes, SHA-256 3f78d88bef7e38d6cb3813d85618cf16ebadd292f51b58192e3c99b1c26f5f4b, logic 1,964 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console, hosting, account, spend, build, device run, lifecycle enactment, manifest change, rewards decision, copy change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: React Native, https://reactnative.dev/docs/appstate
Android Developers, https://developer.android.com/guide/components/activities/activity-lifecycle
Android Developers, https://developer.android.com/guide/topics/ui/multi-window
Android Developers, https://developer.android.com/develop/ui/views/picture-in-picture
Static census only; no lifecycle, process-death, restoration, multi-window or picture-in-picture result exists on device. Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. AppState exact. Zero AppState import, listener or currentState read stands in App.tsx, index.ts or src; no active, background or inactive transition is handled in JS, and the only standing event listeners are the shell Linking url listener, removed on unmount, and the AccessibilityInfo reduce-motion and screen-reader listeners, each removed on unmount, so foreground return runs no refresh, flush, resume notice or clock repair of its own.
2. Timers exact. One setInterval site stands, inside useLive, called twice for MarketPanel and NewsPanel, so Home mounts twin 5 second tickers, Ideas, Watchlist and E School mount one panel each, and only one tab renders at a time, so tab switch unmounts the panel and clearInterval runs; each tick sets now and reloads only when the delay gate passes, market 60,000 ms, news 300,000 ms, backoff delay after failure, with no AppState pause, so background cadence rides OS timer suspension alone and a long background stay can fire a due reload on the first tick back. Six setTimeout sites stand, pull-refresh 900 ms in the shell, three anchor scroll timers cleared as a list on cancel or unmount, and two hidden Rewards abort timers.
3. In-flight fetch exact. Live market and news fetch carries no AbortController, signal or timeout in liveData, FetchFn admits headers only, and useLive keeps no mounted or generation guard, so backgrounding, tab switch or unmount aborts nothing and a late result can still set state, write last-good and clear busy on a panel no longer shown; shared loaders hold one in-flight promise plus success cache, market 45,000 ms and news 120,000 ms, at module scope, so process death drops both and warm return reuses them. AbortController stands only in hidden Rewards client and auth, timeout abort with clearTimeout, never in the visible live road.
4. Navigation and tab state exact. Shell tab starts Home in useState, laneRequest, refreshKey and pulling start empty, zero and false, E School game starts Galactic and subTab starts Play, and none of tab, lane, game, subTab, refreshKey or Finder query is persisted, so cold start, OS kill, swipe-away relaunch and force-stop all land Home top unless a deep link routes elsewhere; warm background return keeps the mounted tree exactly where it stood because nothing unmounts it. Six lazy tabs load on first open behind Suspense, Home stays eager, and conditional rendering means leaving a tab unmounts its screen state while its saved files stand.
5. Scroll restoration exact. One root ScrollView stands, zero FlatList, scrollY lives in a ref fed by onScroll at throttle 64, tab taps and plain navigate scroll to y 0, surface navigate glides to its anchor with retry timers, highlight and focus landing, and no scroll offset is written to disk or restored after process death; warm return keeps native scroll only while the activity and view survive, and rotation, resize or multi-window relayout has no saved offset to reapply.
6. Form and input draft exact. Twenty-five TextInput sites stand and every draft, search query, import code, profile name, wallet watch address, coach question, drop and sponsor draft and numeric amount lives in useState only, with zero draft file, autosave-on-type, debounce or restoration key, so process death, force-stop and tab unmount drop uncommitted text whole; committed settings, commerce and game changes write through at once, and the clipboard, keyboard and forms packet owns field shape while this packet owns the death of the draft.
7. E School session exact. Session persistence built Jan 1 stands real: ESC vitals hp, energy, room, combo and buff, Galactic aiBattle and local pvpSession ride the main save, normalizers clamp every number, drop unknown cards, restore finished battles as null, and resumeNotice names a waiting fight at the top of E School with a resume tap; load runs once on E School mount, applySave restores the fields, and the save effect writes on every meaningful change after loaded, so a kill after the effect keeps the fight and vitals, while a kill inside the same render before the effect is the narrow loss window.
8. Save write timing and files exact. Zero AsyncStorage and zero localStorage stand; expo-file-system writeSync is the flush, synchronous on change, never on background and never debounced. Named files stand exact: e-network-save.json with rotating e-network-save.backup.json, e-network-save.pre-import.json, two corrupt quarantine text slots, e-network-settings.json, e-network-commerce.json, e-network-last-good-board.json, e-network-last-good-news.json and hidden e-network-rewards.json. Settings and commerce write inside their update call, last-good writes on fetch success or failure with cooldown, E School writeSave rotates the prior parseable save to backup before overwriting, and the in-memory fallback keeps a session copy only when the file route fails, named honest in copy.
9. Splash, launch and back exact. index.ts registers the root component only, zero SplashScreen JS call stands, app.json splash image is the icon on #05050D contain, Android activity theme is Theme.App.SplashScreen with splashscreen_logo window background, MainActivity sets AppTheme then calls super.onCreate(null), discarding savedInstanceState by hand, and invokeDefaultOnBackPressed moves the task to back on Android R and below and uses the platform default on S and above; zero BackHandler stands in JS, enableOnBackInvokedCallback is false, so back never pops a tab, lane, card or draft, it backgrounds or finishes by platform rule alone.
10. Manifest exact. One activity, .MainActivity, exported true, launchMode singleTask, screenOrientation portrait, windowSoftInputMode adjustResize, configChanges keyboard, keyboardHidden, orientation, screenSize, screenLayout, uiMode, smallestScreenSize and assetsPaths, theme Theme.App.SplashScreen, MAIN LAUNCHER plus enetworkhub VIEW BROWSABLE DEFAULT filters; application allowBackup true, supportsRtl true, enableOnBackInvokedCallback false, label, icon and roundIcon set, updates metadata enabled false. Zero resizeableActivity, supportsPictureInPicture, multi-window, taskAffinity, excludeFromRecents, autoRemoveFromRecents, documentLaunchMode, persistableMode, clearTaskOnLaunch, alwaysRetainTaskState, finishOnTaskLaunch, largeHeap, hardwareAccelerated, maxAspectRatio or minAspectRatio attribute stands, so recents, task description and multi-window eligibility ride platform defaults under a portrait lock, unnamed in source.
11. Deep-link, notification and PiP exact. Cold deep link reads getInitialURL once on shell mount and warm link rides the url listener, both through the same resolveHubLink, navigation only, unknown or Rewards-gated links land nowhere; zero notification permission, expo-notifications dependency, notification tap handler or cold-start notification route stands, so no notification can wake or route this build. Zero picture-in-picture attribute, enterPictureInPicture call, video surface or PiP road stands among five runtime dependencies, and no media keeps playing in a floating window because no playback surface exists to float.
12. Memory, Hermes and Finder exact. Zero low-memory, onTrimMemory, memoryWarning or heap callback stands in JS or the two Kotlin files, MainApplication forwards onConfigurationChanged to Expo and nothing trims caches, panels, anchor nodes or shared loader cache under pressure; hermesEnabled true and newArchEnabled true stand in gradle.properties, Hermes heap size is unnamed in source, and OS kill under pressure therefore meets the same cold Home landing as swipe-away and force-stop, save files intact, drafts and scroll gone. Finder terms exact: lifecycle, background, resume, multi-window, window, picture, pip, close, restart, reopen and process find no Finder door, restore lands save-transfer, save lands save-transfer, death lands esc-home, state lands heartbeat first, and lifecycle, background, resume, restore, window and pip parse to null as deep links, catalog 51 catalogued and 50 visible with Rewards flag-hidden.

## Risk rows

| # | Risk | Standing |
| 1 | Zero AppState listener, foreground return refreshes and flushes nothing | Named, unbuilt |
| 2 | Twin 5 second tickers pause only by OS suspension, due reload fires on return | Named, unbuilt |
| 3 | Live fetch has no abort, timeout or mounted guard on unmount | Named, unbuilt |
| 4 | Tab, lane, game, subTab and scroll restore nowhere after process death | Named, unbuilt |
| 5 | Twenty-five input drafts die whole on kill, force-stop or tab switch | Named, unbuilt |
| 6 | super.onCreate(null) discards savedInstanceState by hand | Named, unbuilt |
| 7 | Portrait lock plus no resizeable flag leaves multi-window unnamed | Named, unbuilt |
| 8 | No PiP attribute or road if video ever lands | Named, unbuilt |
| 9 | No low-memory trim, shared caches ride until OS kill | Named, unbuilt |
| 10 | Lifecycle and resume find no Finder door for a returning reader | Named, unbuilt |

## Lifecycle checks exact, ten, none run this lane

1. Background return: Home market and news badge age, due reload and stale label read true.
2. Process death: kill from recents, relaunch lands Home, save and session fight restored.
3. Swipe-away and force-stop: both land Home, drafts and scroll gone, files intact.
4. Tab switch death: uncommitted draft and panel state drop, committed save stands.
5. Deep-link cold and warm: both land the same tab, lane and card, unknown lands nowhere.
6. Back press: platform back backgrounds or finishes, no tab pop, save intact.
7. Rotation and resize: portrait lock, configChanges relayout and scroll standing read exact.
8. Multi-window: split-screen eligibility, portrait lock and panel cadence read exact.
9. Memory pressure: background kill under load, cold landing and last-good stale read exact.
10. Rewards absence: no lifecycle, PiP or notification door while flag-hidden.

## Evidence log

| # | Evidence | Standing |
| 1 | Background return read | Empty |
| 2 | Process death read | Empty |
| 3 | Swipe-away read | Empty |
| 4 | Force-stop read | Empty |
| 5 | Draft loss read | Empty |
| 6 | Deep-link cold read | Empty |
| 7 | Deep-link warm read | Empty |
| 8 | Back press read | Empty |
| 9 | Multi-window read | Empty |
| 10 | Memory pressure read | Empty |
| 11 | Catalog doors | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

AppState road: [none stands / listener picked / undecided]
Foreground refresh: [tick gate stands / refresh on active picked / undecided]
Timer pause: [OS suspension stands / pause on background picked / undecided]
Fetch abort: [no abort stands / abort on unmount picked / undecided]
Tab restoration: [Home landing stands / restore tab picked / undecided]
Scroll restoration: [top landing stands / restore offset picked / undecided]
Draft persistence: [drafts die stands / draft file picked / undecided]
Save flush: [write on change stands / background flush picked / undecided]
savedInstanceState: [null stands / bundle restore picked / undecided]
Back behavior: [platform stands / tab pop picked / undecided]
Orientation: [portrait stands / rotation picked / undecided]
Multi-window: [defaults stand / resizeable picked / undecided]
Picture-in-picture: [none stands / PiP road picked / undecided]
Recents task: [defaults stand / named task picked / undecided]
Memory trim: [none stands / trim road picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S73, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 1,964 and rewards 31 plus 8 verified against staging tmp/hub-4by and the recovery zip before the packet.
Proposed: every lifecycle, process-death, restoration, multi-window and picture-in-picture road held as picks.
Gated: publish, Console, hosting, account, spend, build, device run, lifecycle enactment, manifest change, rewards decision, copy change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S73 verifies background return, process death, swipe-away, force-stop, draft loss, deep-link cold and warm, back press, multi-window, memory pressure and Rewards absence on the rebuilt build. Nothing enacted.
