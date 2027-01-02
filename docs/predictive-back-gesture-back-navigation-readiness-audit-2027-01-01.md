# Predictive back gesture and back navigation readiness audit packet (Jan 1, 2027; Lane 4e9, 1.1.7 source, not published)

Scope: predictive back whole as one family, the Android 14
back navigation standing and every road after it, the
manifest android:enableOnBackInvokedCallback flag at
application and activity level, the AndroidX
OnBackPressedCallback and OnBackPressedDispatcher road, the
platform OnBackInvokedCallback and OnBackInvokedDispatcher
road, handleOnBackStarted, handleOnBackProgressed and
handleOnBackCancelled progress callbacks with BackEvent and
BackEventCompat, the deprecated Activity onBackPressed and
KeyEvent KEYCODE_BACK interception roads, React Native
BackHandler with the hardwareBackPress event and exitApp,
ReactActivity invokeDefaultOnBackPressed and the React
Native 0.88 always-enabled callback workaround, gesture
edge swipe from the left and right edges against button
back in three-button navigation, back-to-home, cross-task
and cross-activity system animations, custom in-app back
animations, modal, dialog, bottom sheet and drawer back
dismissal, Finder search and keyboard back, tab, lane and
game-toggle back standing with no navigation stack, deep
link landing and back after it, unsaved text and destructive
arm state on back, spoken labels naming a back state, and
the exit, background and finish outcomes at the root,
measured in source before any dependency, manifest, native,
navigation, behavior, account, server, spend or device
claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched,
flag-hidden and absent from every draft. Version 1.1.7
(versionCode 9), READY, NOT BUMPED. Catalog 51 catalogued
and 50 visible (Rewards flag-hidden). Prior check exact:
docs holds Android platform readiness (Lane 4as, SDK levels,
edge-to-edge insets and the predictive back opt-out named
in one row), app lifecycle process death state restoration,
deep-link and App Links (Lanes 4ay and 4e7), share sheet
shortcuts widgets (Lane 4az), clipboard text selection
input keyboard forms, accessibility inclusive design,
large-screen foldable posture, display theme typography
font scaling motion and settings preferences deep, but no
prior packet takes the predictive back mechanism itself
whole, so this packet takes that family and
cross-references those lanes, never redoing the Lane 4as
platform census. Every Lane 4ah to 4e8 pick, allowBackup
itself and the four retention calls still pending, none
pre-selected. Baseline first, file-loss named exact:
staging workspace/tmp/hub-4e8 stood at 242 files
hash-matched file by file against the main tree with zero
clobbered or missing files restored, recovery zip
workspace/tmp/hub-4e8-recovery.zip at 280 entries,
6,121,948 bytes,
SHA-256 cccb50db539f32d93cc404594e7df19725cc0b0c06a2ca45f2b34babac4c6517,
and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4e8-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each
verified direct by count, size and digest before this
packet. Logic 2,324 PASS enumerated and rewards 31 plus 8
re-enumerated, typecheck clean, Hermes S1 to S102, Finder
51 catalogued and 50 visible, before this packet. Restore
check first in the exec-created writer, and restore-check,
write and verify ran as one act. No publish, Console
entry, dependency, manifest flag flip, native callback,
BackHandler listener, navigation stack, modal, sheet,
drawer, permission, behavior, account, server, spend,
signing, version bump or device run in this lane. This
packet audits readiness and holds every move for Aerick,
the enableOnBackInvokedCallback pick first among them.

Official sources, read Jan 1, 2027: Android Developers,
Add support for the predictive back gesture,
https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture
Android Developers, Apps Experience Program guideline,
Predictive Back,
https://developer.android.com/distribute/aep/aep-req-predictive-background?authuser=8
React Native, BackHandler,
https://reactnative.dev/docs/0.85/backhandler
Re-read them against the actual build, the Play Console
project in hand and the device in hand before any back
call; the platform wording that day governs over this
packet, and no deadline, quota, limit or rule stands here
that a source above does not state. Platform facts used:
supporting the predictive back gesture requires updating
the app with the backward compatible OnBackPressedCallback
in AndroidX Activity 1.6.0 or higher, or the platform
OnBackInvokedCallback API; the migration replaces back
interception from KeyEvent.KEYCODE_BACK and onBackPressed
methods on classes such as Activity and Dialog with the
system Back APIs. Opt-out facts used: setting
android:enableOnBackInvokedCallback false in the
application tag disables the predictive back gesture system
animation and instructs the system to ignore
OnBackInvokedCallback calls, while OnBackPressedCallback
calls continue to work because that API is backward
compatible; the flag also works at activity level from
Android 14. Animation facts used: starting with Android
15, the developer option for predictive back animations is
no longer available, and system animations such as
back-to-home, cross-task and cross-activity appear for
apps that have opted in either entirely or at activity
level. Program facts used: the Apps Experience Program
guideline asks for android:enableOnBackInvokedCallback
true on launcher activities and, where a launcher activity
intercepts back, observation through OnBackInvokedDispatcher
with PRIORITY_SYSTEM_NAVIGATION_OBSERVER so the animation
is not blocked; that is a program guideline, not a Play
policy deadline, and no enrollment stands in this tree.
React Native facts used: BackHandler is Android-only,
subscriptions run in reverse registration order, a handler
returning true stops earlier subscriptions, no handler
returning true invokes the default back functionality to
exit the app, an open Modal means BackHandler publishes no
events, and exitApp invokes the default handler. Installed
framework facts read direct in node_modules, not from a
web page: React Native 0.88.2 ReactActivity registers an
OnBackPressedCallback constructed enabled true, added to
the dispatcher only when the target SDK is at least 36,
whose handleOnBackPressed disables itself, calls
onBackPressed and re-enables itself, with the source
comment naming enforced predictive back on targetSdk 36
and onBackPressed disabled by default; an always-enabled
callback is exactly the shape that leaves the system no
ahead-of-time signal that back will leave, so the system
animation question on this stack is a framework question
before it is an app question, and nothing in this packet
claims the animation runs or does not run on a device.

## Census exact, twelve rows

1. Manifest flag exact: android/app/src/main/AndroidManifest.xml
   carries android:enableOnBackInvokedCallback="false" once,
   on the application element beside allowBackup true,
   supportsRtl true and the AppTheme, with no activity-level
   flag on the single MainActivity; the opt-out is app-wide
   and explicit, never an absent attribute read as a default.
2. Activity exact: one activity, MainActivity, singleTask,
   portrait, exported true, configChanges keyboard,
   keyboardHidden, orientation, screenSize, screenLayout,
   uiMode, smallestScreenSize and assetsPaths, windowSoftInputMode
   adjustResize, two intent filters, launcher and the
   enetworkhub scheme; no second activity, activity-alias,
   fragment host or dialog activity stands for cross-activity
   back to land on.
3. Native callback exact: MainActivity.kt overrides
   invokeDefaultOnBackPressed only, moving the task to back
   on Android R and lower when moveTaskToBack succeeds and
   delegating to super above R; OnBackPressedCallback,
   OnBackPressedDispatcher, OnBackInvokedCallback,
   OnBackInvokedDispatcher, handleOnBackStarted,
   handleOnBackProgressed, handleOnBackCancelled, BackEvent,
   BackEventCompat, KEYCODE_BACK and onKeyDown count zero in
   the app native sources, and MainApplication.kt carries no
   back road at all.
4. JavaScript back exact: BackHandler, hardwareBackPress,
   exitApp, onBackPressed and KEYCODE_BACK count zero across
   App.tsx, index.ts and src; no subscription exists to
   return true, so no JavaScript road intercepts, confirms
   or reroutes a back press or edge swipe anywhere.
5. Navigation stack exact: no react-navigation, expo-router,
   navigation container, stack, tab navigator library or
   history object stands in package.json, which holds five
   runtime dependencies, expo, expo-file-system,
   expo-status-bar, react and react-native; navigation is
   one useState tab in App.tsx starting at Home, six visible
   tabs with Rewards flag-hidden, four E School lanes and a
   Galactic and ESC game toggle, none of it a back stack.
6. Tab and lane back standing: switching tab, lane or game
   pushes nothing, so back from Ideas, Watchlist, E School,
   Pro or More, from any lane and from either game, has no
   in-app destination named in source; the only named
   outcomes are the framework default and the root
   invokeDefaultOnBackPressed road, and no source line
   promises back-to-Home, back-to-previous-tab or exit
   confirmation.
7. Modal sheet drawer exact: Modal, Alert, onRequestClose,
   BottomSheet, Drawer, presentationStyle and transparent
   overlay count zero across the tsx sources; no dialog,
   sheet or drawer exists for back to dismiss first, and
   the React Native modal warning, that BackHandler
   publishes no events while a Modal is open, has no
   surface to bite on today.
8. Gesture surface exact: PanResponder, gesture and swipe
   count zero, horizontal count zero as a scroll prop, one
   vertical ScrollView in the shell with RefreshControl
   pull-to-refresh, keyboardDismissMode on-drag and
   keyboardShouldPersistTaps handled; no edge-swipe,
   swipe-to-dismiss, carousel or horizontal pager competes
   with the system left and right edge back gesture in
   source, and no exclusion rect or gesture inset road
   stands either.
9. Finder and keyboard exact: the Surface Finder is an
   inline card, never a modal or overlay, one of 25
   TextInput sites with 20 in E School, 3 in Watchlist, 1
   in More and 1 in the Finder; Keyboard.dismiss stands at
   two shared sites, the search return key opens the top
   match or dismisses, and no back road names the Finder
   query, the open keyboard or a focused field, so back
   with the keyboard up is system behavior, unclaimed here.
10. Deep link back exact: enetworkhub tab, lane and surface
    links land through Linking getInitialURL and the url
    event into the same tab state, singleTask keeps one
    task, and no source line names what back does after a
    deep link landing, cold or warm; back, gesture,
    predictive-back, drawer, modal, sheet, exit, close,
    return, previous, cancel, dismiss, edge and swipe deep
    routes all parse null, while home, more, market and
    surface/settings resolve exact.
11. Finder doors and labels exact: gesture, predictive,
    drawer, modal, sheet, navigation, exit, close, search,
    keyboard, swipe, button, previous and dismiss Finder
    searches land no door; back lands save-transfer on the
    backup wording, edge lands enet-ledger, quiz and
    streak-sync, return lands daily-checklist and
    command-deck and cancel lands streak-sync, all false
    positives named exact; 278 accessibilityLabel sites in
    the tsx sources name no back, gesture or exit state,
    and the one Back to E School button is a navigate tap,
    never a system back claim.
12. State on back exact: unsaved text in the 25 fields,
    destructive arm and confirm states, cart and order
    state, profile switch state and scroll position carry
    no back guard, discard prompt or save-on-back road in
    source; saves write on their own actions, settings
    write on toggle, and back at the root reaches the
    framework default with the task outcome, background or
    finish, decided by Android version and the
    invokeDefaultOnBackPressed override, never by a prompt
    this app shows.

## Roads held apart, never one

The manifest opt-out, the AndroidX callback road, the
platform invoked-callback road, the React Native
BackHandler road, the framework always-enabled callback,
the tab state road and the system animation road are seven
different roads. Flipping the flag to true without a
callback changes the animation question, not the tab
question. Adding a BackHandler listener intercepts at
press time and, on the installed framework shape, still
leaves the ahead-of-time signal with the always-enabled
ReactActivity callback. An OnBackPressedCallback enabled
only while a named state needs protection is the shape
the platform migration names, and it is a native change
with a device proof, never a JavaScript one-liner. Tab
back, lane back, Finder back, keyboard back, modal back
and root exit are separate picks; granting one grants
none of the others. Gesture back and button back share
the callback road but not the animation road, and
three-button navigation never shows the predictive
preview. allowBackup itself and the four retention calls
stay pending beside every road here, none pre-selected.

## Risk rows exact, ten

1. Silent root exit: back from any tab reaches the default
   with no confirmation, no back-to-Home and no spoken
   warning; a player deep in E School loses the screen to
   one edge swipe, and the save standing is whatever the
   last action wrote.
2. Opt-out debt: enableOnBackInvokedCallback false is the
   temporary shape the platform names; at derived target
   36 the opt-out still stands in the manifest while the
   framework registers its always-enabled callback, so the
   animation and interception story must be re-read on the
   rebuilt build, never inherited from this packet.
3. Framework callback trap: React Native 0.88.2 registers
   an enabled callback at target 36 that replays
   onBackPressed; even with zero app listeners, the system
   may read back as intercepted ahead of time, and no
   source line in this tree can settle whether the
   back-to-home preview appears.
4. Press-time handler trap: a future BackHandler listener
   decides at press time, which is the old model; added
   carelessly it blocks exit with a dead back button, and
   added for one tab it silently governs every tab because
   subscriptions are global and reverse-ordered.
5. Modal-first trap: the first Modal, sheet or drawer
   added later changes back ordering at once, BackHandler
   publishes no events while a Modal is open, and
   onRequestClose becomes the road; none of that is priced
   until the surface exists.
6. Keyboard and Finder trap: back with the keyboard up,
   a Finder query typed or a field focused has no named
   outcome; dismiss, exit and nothing are all plausible
   system readings, and a typed query counted never echoed
   is lost either way with no restore road.
7. Deep link trap: a warm deep link replaces the tab in
   the same task, so back after landing cannot return to
   the pre-link tab; a cold deep link makes the landed tab
   the root, and back exits toward the linking app or
   home with no in-app step between.
8. Unsaved state trap: profile names, save codes, coach
   questions, cart state and destructive arm states carry
   no back guard; one edge swipe during a paste or an
   armed delete reaches the default with the state exactly
   as exposed as the census names.
9. Edge competition trap: no horizontal surface competes
   today, so the first carousel, pager, swipe row or
   edge-adjacent control inherits the system gesture
   conflict whole, including exclusion-rect limits this
   tree has never needed.
10. Claim trap: predictive back support, back-to-home
    animation, gesture readiness and Android 14 back
    compliance are all unproven on a device; the AEP
    guideline is a program bar, not a Play deadline, and
    any store, support or listing line claiming the
    animation today would outrun the evidence log below.

## Back checks exact, ten, none run this lane

1. Cold start on Home, gesture back from each edge and
   button back in three-button navigation, on Android 14,
   15 and 16 devices, recording preview, outcome and task
   standing each time.
2. Back from Ideas, Watchlist, E School on each lane and
   game, Pro and More, gesture and button, recording exit,
   background or any in-app landing exact.
3. Back with the keyboard up in the Finder and in an
   E School field, query typed and empty, recording
   dismiss against exit and the query standing after.
4. Back during pull-to-refresh, during a scroll-anchor
   glide and during the gold pulse, recording whether the
   gesture cancels, exits or waits.
5. Cold and warm deep link landings on a tab, a lane and
   a surface card, then back, recording the destination
   and whether the pre-link tab is reachable.
6. Back with a destructive action armed, a cart standing,
   a profile switch half-typed and a save code pasted,
   recording state loss exact per surface.
7. Share sheet open from each of the six share sites,
   then back, recording sheet dismissal against app exit;
   external browser door open, then back into the hub.
8. TalkBack on, back gesture and button from Home and
   E School, recording spoken outcome and focus standing
   on return.
9. Rebuilt build manifest read direct for
   enableOnBackInvokedCallback, target SDK and the merged
   activity flag, beside the framework callback behavior
   observed in checks 1 and 2.
10. Rewards tab absent, no rewards request made, and back
    behavior identical with the flag-hidden build, so no
    back road leaks a hidden surface.

## Evidence log exact, twelve rows, all empty

1. Android 14 gesture back preview and outcome: empty.
2. Android 15 back-to-home animation standing: empty.
3. Android 16 target 36 back behavior with opt-out: empty.
4. Three-button back outcome per tab: empty.
5. Keyboard-up back outcome in Finder and fields: empty.
6. Deep link cold and warm back destination: empty.
7. Armed destructive and unsaved text back outcome: empty.
8. Share sheet and external door back outcome: empty.
9. TalkBack back outcome and focus standing: empty.
10. Merged manifest flag and target read on rebuilt build: empty.
11. Framework callback animation effect observed: empty.
12. Rewards absence under back checks: empty.

## Copyable pick lines held, twenty-two, none pre-selected

Manifest flag: [keep enableOnBackInvokedCallback false / flip true app-wide / flip true on MainActivity only]
Root back outcome: [default exit or background / back to Home first / confirm exit prompt]
Tab back: [no tab history / previous tab history / Home then exit]
Lane and game back: [no lane history / lane to Play / lane to Home]
Finder back: [system default / clear query first / dismiss keyboard first]
Keyboard back: [system default / dismiss only, never exit on first back]
Unsaved text guard: [none / discard prompt on named fields / autosave draft]
Destructive arm guard: [none / back disarms first / back blocked while armed]
Callback road: [none / BackHandler listener / native OnBackPressedCallback / platform OnBackInvokedCallback]
Callback enabled shape: [always enabled / enabled only while a named state needs protection]
Progress animation: [system animation only / custom handleOnBackProgressed animation / none]
Modal sheet drawer rule: [no such surface / back dismisses surface first when one lands]
Edge gesture surfaces: [none / exclusion rects for named controls / no edge-adjacent controls]
Deep link back: [default / return to pre-link tab warm / Home after surface landing]
Exit confirmation copy: [none / named prompt with spoken label]
Spoken back labels: [none / label every back-affected state]
AEP guideline: [not enrolled, no claim / enroll and meet predictive back bar]
Framework watch: [stay on React Native 0.88.2 shape / re-read callback on every RN upgrade]
Device matrix: [Android 14, 15 and 16 gesture and button / named narrower matrix]
Evidence host: [this packet / named log with device, build and date per row]
AllowBackup itself: [still pending beside this packet, none pre-selected]
Retention calls: [four calls still pending, none pre-selected]

## Built, proposed, gated

Built: the explicit app-wide opt-out in the manifest, one
singleTask activity, the invokeDefaultOnBackPressed root
road, tab and lane state with no stack, zero BackHandler
listeners, zero modal, sheet, drawer and gesture surfaces,
and the Finder, keyboard and deep link standings exactly
as censused. Proposed: nothing in this lane; every road
above is a pick line, not a plan. Gated: the manifest
flag, any callback, any BackHandler listener, any tab or
lane history, any guard, any animation claim, the AEP
bar, allowBackup itself and the four retention calls, all
held for Aerick with none pre-selected, version 1.1.7
(versionCode 9), READY, NOT BUMPED, zero bundle bytes,
C1 to C5 uncut, Hermes S103 verifies the census on the
rebuilt build before any back claim stands.
