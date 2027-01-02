# Screenshot, screen recording and recents privacy readiness audit packet (Jan 1, 2027; Lane 4f6, 1.1.7 source, not published)

Scope: screenshot, screen recording and recents privacy whole as one
family, FLAG_SECURE and the secure window flag, Android 14 screenshot
detection with registerScreenCaptureCallback and
unregisterScreenCaptureCallback, DETECT_SCREEN_CAPTURE and
DETECT_SCREEN_RECORDING permissions, screen capture and MediaProjection
recording roads, the recents thumbnail and snapshot, excludeFromRecents,
maxRecents, task description and setRecentsScreenshotEnabled, prevent
screenshot libraries with expo-screen-capture named exact, the sensitive
surfaces a capture would carry, wallet and ENET and backup exact-contents
copy with seed never shown, rewards cashout, profile and settings
standing, deep link sensitive routes, clipboard copies, share sheets,
TalkBack labels naming sensitive state, and framework React Native and
Expo defaults read direct in installed source, measured in source before
any dependency, manifest, theme, layout, behavior, account, server, spend
or device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched,
flag-hidden and absent from every draft. Version 1.1.7 (versionCode 9),
READY, NOT BUMPED. Catalog 51 catalogued and 50 visible (Rewards
flag-hidden). Prior check exact: docs holds privacy and Data Safety,
security privacy threat model, network security, backup restore data
transfer, clipboard text selection, share sheet shortcuts widgets,
settings preferences, accessibility inclusive design, splash screen
launch, predictive back, audio focus (Lane 4f3), drag drop stylus pointer
input (Lane 4f4) and HDR refresh rate display color (Lane 4f5), but no
prior packet takes screenshot, recording and recents mechanism itself
whole, so this packet takes that family and cross-references those lanes,
never redoing the clipboard census, the share census or the backup
census. Every Lane 4ah to 4f5 pick, allowBackup itself and the four
retention calls still pending, none pre-selected. Baseline first,
file-loss named exact: staging workspace/tmp/hub-4f5 stood at 249 files
hash-matched file by file against the main tree with zero clobbered or
missing files restored, recovery zip
workspace/tmp/hub-4f5-recovery.zip at 287 entries, 6,215,173 bytes,
SHA-256
c2485d54b4c3b53000672c505ba376201520e65b7d7346fa4d2e4b64745e6b54,
testzip clean, and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4f5-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified direct
by count, size and digest before this packet. Logic 2,408 PASS
enumerated and rewards 31 plus 8 re-enumerated, typecheck clean, Hermes
S1 to S109, Finder 51 catalogued and 50 visible, App.tsx 15,346 bytes,
before this packet. Restore check first in the exec-created writer, and
restore-check, write and verify ran as one act. No publish, Console
entry, dependency, manifest, theme, layout, permission, behavior,
account, server, spend, signing, version bump or device run in this
lane. This packet audits readiness and holds every move for Aerick, the
unsecured save-code surface and the unmeasured recents thumbnail first
among them.

Official sources, read Jan 1, 2027: Android Developers, Detect when
users take device screenshots,
https://developer.android.com/about/versions/14/features/screenshot-detection?authuser=0
Android Developers, Activity.ScreenCaptureCallback API reference,
https://developer.android.com/reference/android/app/Activity.ScreenCaptureCallback
Android Developers, Recents screen,
https://developer.android.google.cn/guide/components/activities/recents?hl=en
Android Developers, MediaProjection API reference,
https://developer.android.com/reference/android/media/projection/MediaProjection?authuser=8&hl=ko
Android Developers, Foreground service types,
https://developer.android.com/develop/background-work/services/fgs/service-types
Expo documentation, ScreenCapture,
https://docs.expo.dev/versions/latest/sdk/screen-capture/
Re-read them against the actual build, the Play Console project in hand
and the device in hand before any capture call; the platform wording
that day governs over this packet, and no deadline, quota, limit or rule
stands here that a source above does not state. Detection facts used:
Android 14 introduces a privacy-preserving screenshot detection API that
lets apps register callbacks on a per-activity basis, invoked with the
user notified when the user takes a screenshot while that activity is
visible; in Android 14 the system API only detects a screenshot if the
user performs a specific combination of hardware button presses, and it
does not detect screenshots taken through ADB test commands or
instrumentation tests; implementation declares the DETECT_SCREEN_CAPTURE
install-time permission, registers in onStart with
registerScreenCaptureCallback, and unregisters in onStop with
unregisterScreenCaptureCallback; the callback is not invoked if the
activity window has WindowManager.LayoutParams.FLAG_SECURE set.
Prevention facts used: if the contents of an activity should not appear
in screenshots or on non-secure displays, set the FLAG_SECURE display
flag on the window; prevention and detection are different roads, and a
secure window answers blank or refused capture where an unsecured window
answers a full image. Recents facts used: the Recents screen is a
system-level UI listing recently accessed activities and tasks; a task
can be excluded entirely with android:excludeFromRecents true,
android:maxRecents caps the task count with default 16 and maximum 50,
finishAndRemoveTask removes the task with its activities, and
setRecentsScreenshotEnabled false tells the system it should never take
a screenshot of the activity to use as its representation in recents.
Recording facts used: MediaProjection is a token granting the ability to
capture screen contents and record system audio through a user consent
intent, and the mediaProjection foreground service type requires the
FOREGROUND_SERVICE_MEDIA_PROJECTION permission with the consent intent
created before the service starts; a hub that declares neither road
records nothing itself, and another app recording the hub rides the
secure flag standing, not a hub permission. Expo facts used:
expo-screen-capture allows protecting screens from being captured or
recorded and being notified if a screenshot is taken while foregrounded,
with preventScreenCaptureAsync, allowScreenCaptureAsync,
usePreventScreenCapture and a screenshot listener, and on Android app
switcher protection is automatically provided by
preventScreenCaptureAsync using the FLAG_SECURE window flag, which shows
a blank screen in the recent apps preview; the package is a dependency
decision, never a config line, and it stands absent from this tree. AEP
standing exact: no AEP screenshot, screen recording or recents privacy
guideline stood in the AEP guideline search read this lane, the Android
14 detection guide and the recents guide are platform guides and not an
AEP enrollment, and no enrollment stands in this tree, so those lines
stand as pick floors, never a present failure claim. Whether a named
device blanks a secure window, fires the detection callback, holds a
recents thumbnail after backgrounding, or records the save code in a
third-party recorder is device evidence owed, and nothing in this packet
claims a capture outcome it has not seen.

## Census exact, twelve rows

1. SDK, config and manifest exact: android/app/build.gradle reads
   compileSdk, minSdkVersion and targetSdkVersion from rootProject.ext
   with no literal values in the app tree; the installed React Native
   0.88.2 version catalog derives compileSdk 37, targetSdk 36 and minSdk
   24, so the API 33 setRecentsScreenshotEnabled road and the Android 14
   API 34 screenshot detection road each cover only part of the
   supported range, as platform standing and never app code. app.json
   carries name The E Network, slug e-network-hub, version 1.1.7,
   orientation portrait, userInterfaceStyle dark once, scheme
   enetworkhub, android package com.thenetwork.hub, versionCode 9,
   splash backgroundColor #05050D, adaptive icon backgroundColor
   #05050D and blockedPermissions READ_EXTERNAL_STORAGE and
   WRITE_EXTERNAL_STORAGE exact; permissions counts zero, plugins
   stands absent, and no screenshot, capture, recording, recents or
   secure config stands anywhere in app.json, with no app.config file
   in the tree. The single manifest declares INTERNET once, VIBRATE
   once, and the two legacy storage permissions each once with tools
   node remove; DETECT_SCREEN_CAPTURE counts zero,
   DETECT_SCREEN_RECORDING counts zero,
   FOREGROUND_SERVICE_MEDIA_PROJECTION counts zero, FOREGROUND_SERVICE
   counts zero, excludeFromRecents counts zero, maxRecents counts zero,
   noHistory counts zero, taskAffinity counts zero,
   autoRemoveFromRecents counts zero, finishOnTaskLaunch counts zero,
   clearTaskOnLaunch counts zero, documentLaunchMode counts zero, no
   service or receiver element stands, the two intent filters stand
   launcher and the enetworkhub scheme exact, queries names https VIEW
   exact, launchMode singleTask and portrait orientation stand on the
   activity, configChanges carries uiMode among its eight values, and
   allowBackup true stands retained undecided.

2. Secure flag native exact: MainActivity.kt carries setTheme before
   super.onCreate, createReactActivityDelegate and
   invokeDefaultOnBackPressed with moveTaskToBack exact, and
   MainApplication.kt carries the React Native load road exact.
   FLAG_SECURE counts zero in both files, the manifest, styles.xml and
   colors.xml, secure flag counts zero, SecureFlag counts zero,
   setFlags counts zero, addFlags counts zero, clearFlags counts zero,
   getWindow counts zero, FLAG_ counts zero, and no window secure
   request, read or override stands in app native code, the manifest,
   app.json or the gradle files. The window therefore asks for no
   secure standing in source; what the framework does with that silence
   is row 12 exact, and whether a named device screenshots, records or
   thumbnails the hub whole is device evidence owed.

3. Screenshot detection exact: registerScreenCaptureCallback counts
   zero in app native and JavaScript sources,
   unregisterScreenCaptureCallback counts zero, ScreenCaptureCallback
   counts zero, onScreenCaptured counts zero, DETECT_SCREEN_CAPTURE
   counts zero, screenshot counts zero as a word in App.tsx, index.ts
   and src, with screenshots standing once as the store listing
   screenshots field in publicCopy, false positive exact, capture
   counts zero as a word, screenCapture counts zero, ScreenCapture
   counts zero, and no MediaStore screenshot observer, content observer
   or screenshot listener stands in source. No app road is told when a
   screenshot happens, warns another user, logs a capture event or
   changes what the activity displays next; detection today is absent
   whole, and the Android 14 hardware-button limit means even a future
   callback would never name ADB or instrumentation captures.

4. Recording and MediaProjection exact: MediaProjection counts zero in
   app native and JavaScript sources, mediaProjection counts zero,
   createScreenCaptureIntent counts zero, getMediaProjection counts
   zero, recording counts zero as a word, screen recording counts zero,
   record stands 258 times as a word and Record 252 times as type,
   ledger and order-record wording, false positives exact, and no
   virtual display, screen share, cast or recorder road stands in
   source. The five runtime dependencies stand expo, expo-file-system,
   expo-status-bar, react and react-native, and expo-screen-capture,
   react-native-screen-capture, prevent screenshot libraries and every
   capture or recording package count zero in package.json,
   package-lock.json and node_modules alike, with expo-screen-capture
   standing only inside the installed expo bundledNativeModules list
   and a plugin test, never installed. The hub records nothing itself;
   a third-party recorder, cast target or screen share capturing the
   hub rides the unsecured window standing in row 2, and whether it
   carries the save code whole is device evidence owed.

5. Recents, task and thumbnail exact: recents counts zero in app
   native and JavaScript sources, Recents counts zero,
   excludeFromRecents counts zero, FLAG_ACTIVITY_EXCLUDE_FROM_RECENTS
   counts zero, taskDescription counts zero, TaskDescription counts
   zero, setTaskDescription counts zero, setRecentsScreenshotEnabled
   counts zero, thumbnail counts zero, finishAndRemoveTask counts zero
   in JavaScript, AppState counts zero, onPause, onStop and onResume
   count zero in JavaScript, and snapshot stands 232 times with
   snapshot 170 times as a word, every one market snapshot, opponent
   snapshot code or save snapshot wording, false positives exact and
   never a recents snapshot. The singleTask MainActivity therefore
   stands in recents on platform standing alone, with no excluded task,
   no capped task count, no custom task label, icon or color, no
   recents screenshot opt-out and no background blur, blank or lock
   road in source; what the thumbnail shows after backgrounding from
   the save code, wallet card or cashout card is device evidence owed.

6. Wallet, ENET and backup exact-contents copy exact: the save export
   label names its contents exact before the share sheet opens,
   saveContentsLine carrying linked public read-only wallet watch
   addresses shortened to first six and last four characters, malformed
   watch values carried untouched and never echoed, opted-in perk
   profiles with coarse maker, tier, carrier and plan buckets and
   claimed house perks, and ENET reserved intents with E Points
   reserved and ENET quoted, cancelled intents and ledger entries, with
   no seed or private key stored or carried named in the same line.
   Recovery metadata names profile names, profile count, E Points on
   the active profile, cards in collection, deck size and linked wallet
   watch addresses exact; quarantine copy speaks source, date and
   character counts only, the corrupt text never shown, exported or
   restored. Seed never shown stands exact: seed phrase stands 23
   times, private key 24 times and mnemonic once, every one negation,
   guardrail or quiz wording, the hub never takes, stores or sends
   seeds or keys, seed-shaped and key-shaped pastes are refused counted
   never echoed, and the coach redacts seed-shaped and key-shaped text.
   A screenshot of this surface therefore carries profile names,
   points, collection, deck, shortened public address, perk buckets
   and ENET intent figures, and never a seed, because no seed exists in
   the tree to capture; the full save code itself is row 8 exact.

7. Rewards cashout, profile and settings exact: Rewards stands
   flag-hidden behind EXPO_PUBLIC_REWARDS_VISIBLE true as the only way
   in, tab, deep links and Finder entry all gated, catalog 51 and
   visible 50. Inside the hidden surface, cashout stands 42 times with
   Earn, Quests, Cashout and Pool sub-tabs, cashout rails with minimum
   dollars, a cashout check naming ready dollars plus fee dollars or
   blocked standing, 18+ age confirmation, tax information collected by
   the payout provider only at 600 dollars a year, prototype intent
   only with no money moved, and Reward Points separate from E Points
   with RP never converting to ENET. Profile surfaces name local
   profile names, active profile, E Points, reset and delete armed
   states exact; settings stand four toggles exact, confirmDestructive,
   largeText, reduceMotion and showOnboarding, with no screenshot,
   recording, recents, secure or privacy field, and secure stands 21
   times with Secure twice as secure storage wording in rewardsAuth,
   false positives exact and never a window flag. A capture of the
   hidden cashout card, a profile card or the settings card carries
   balances, rails, names and toggle states, and no app road blanks,
   detects or excludes any of them.

8. Clipboard copies and share sheets exact: clipboard counts zero in
   App.tsx, index.ts and src, Clipboard counts zero, setStringAsync
   counts zero, and no clipboard library stands in package, lockfile or
   node_modules; copy stands 110 times and Copy 43 times as visible
   copy, recovery copy and card copy wording, false positives exact.
   The copy road that stands is selectable text: selectable stands
   eight times, four Text selectable sites exact, the full export save
   code, the streak sync code, the opponent snapshot code and the
   Discord emoji code, each long-press to copy with the code shown
   whole on screen while it stands. Share.share stands six times exact,
   save export, opponent snapshot, drop draft, sponsor draft, emoji
   share and order packet, each opening the system share sheet outside
   the hub with the user choosing the recipient, share sheet standing
   18 times as that wording. Anyone holding the save code can import
   the progress, named exact in the export message; a screenshot,
   recording or recents thumbnail taken while the selectable code
   stands carries the whole code, and no secure flag, detection
   callback or auto-clear road stands beside it.

9. Deep link sensitive routes exact: screenshot, capture, recording,
   recents, privacy, secure, wallet, backup, profile and seed deep
   routes all parse null, ten exact, while home, more and market
   resolve exact and surface/settings resolves exact. Sensitive doors
   that do resolve stand named exact: surface/save-transfer lands E
   School Tools, surface/erainbow lands E School Tools,
   surface/enet-ledger lands E School Tools, surface/profiles lands E
   School Tools, surface/shared-wallet lands E School and
   surface/privacy-terms lands More, while surface/e-play-rewards
   resolves null flag-hidden and bare cashout, rewards, earn and quests
   routes parse null flag-hidden. No link can trigger a purchase,
   claim, signature or publish, navigation only, query and fragment
   ignored exact; a deep link therefore opens the sensitive card for
   whoever holds the device, and the capture standing of that card is
   rows 2 to 5 exact, never a route guard.

10. Finder and labels exact: screenshot, screen, capture, recording,
    recents, recent, secure, clipboard, copy, seed, thumbnail and
    cashout Finder searches land no door, twelve exact; record lands
    pro-catalog on order record wording, privacy lands privacy-terms
    and device-perks, wallet lands erainbow and shared-wallet, save and
    backup land save-transfer, snapshot lands local-pvp, share lands
    shared-wallet, profile lands profiles and shared-wallet, settings
    lands settings, and enet lands enet-ledger and about-version, false
    positives and sensitive doors named exact and never a capture door.
    278 accessibilityLabel sites in the tsx sources name no screenshot,
    capture, recording, recents or secure state, zero each on label
    lines; label lines name wallet once, seed four times, backup once,
    save code three times, cashout twice, profile 21 times, settings
    six times, share 13 times, snapshot 15 times, ENET six times and
    points 54 times, so TalkBack speaks the sensitive standing exact
    while no spoken capture standing exists beside it. TextInput stands
    30 times with secureTextEntry zero, autoComplete zero and
    textContentType zero, so pasted address and code fields show their
    text whole to any capture road.

11. Public copy and claim standing exact: privacy copy names stored
    progress, profiles, settings, cart, order records, last-good market
    board, any public wallet address pasted for read-only mirroring,
    pasted heartbeat data, coarse device buckets and the Rewards
    prototype ledger where enabled, export codes created only on tap
    with anyone holding a code able to import, Android Auto Backup
    standing, permissions internet and vibrate only, and the hub never
    asking for a seed phrase, private key or wallet password. No
    screenshot, recording, recents, secure window or capture claim
    stands in public copy, store listing or legal copy; screenshots
    stands once as the six store screenshot captions exact, Home, E
    School battle, ESC, Multiverse, Watchlist and More, false positive
    exact. Any listing claiming screenshot protection, recording
    blocking, recents privacy or capture detection today would outrun
    this census whole.

12. Framework and program standing exact: installed expo is 58.1.4,
    react-native is 0.88.2, expo-modules-core is 58.2.3 and the five
    runtime dependencies stand expo, expo-file-system, expo-status-bar,
    react and react-native, with no screen capture, recording or secure
    package in package, lockfile or node_modules. Installed React
    Native ReactModalHostView read direct carries the one framework
    FLAG_SECURE road: isFlagSecureSet reads the activity window flags,
    and a modal dialog window inherits FLAG_SECURE only when the
    activity already has it set; Modal counts zero in App.tsx and src,
    Alert.alert counts zero, and MainActivity sets no flag, so the
    inheritance road never fires in this tree and the window stands
    unsecured by framework silence. registerScreenCaptureCallback,
    excludeFromRecents, setRecentsScreenshotEnabled and MediaProjection
    count zero in the installed React Native, Expo, expo-modules-core,
    expo-status-bar and expo-file-system sources read this lane;
    expo-screen-capture stands only in the expo bundledNativeModules
    list and a plugin test, never installed. No AEP capture guideline
    or enrollment stands, and an upgrade can add a capture road, a modal
    default or a recents default with no diff in app source to review.

## Roads held apart, never one

The secure flag road, the screenshot detection road, the recording road,
the recents thumbnail road, the exclude-from-recents road, the task
description road, the clipboard road, the share sheet road and the
spoken label road are nine different roads. FLAG_SECURE without
detection blanks capture and tells the app nothing; detection without
FLAG_SECURE reports a hardware-button screenshot after the image already
exists and never fires for a secure window, ADB or instrumentation.
Excluding a task from recents removes the door and the return path
together; setRecentsScreenshotEnabled false keeps the task and drops the
thumbnail; a task description names the task and protects no pixel.
Selectable copy and share sheets move the code by the user's own tap and
no flag recalls it; TalkBack labels speak sensitive standing to the user
holding the device and no capture road silences them. Seed never shown
stands on its own road: no flag protects a seed the hub never holds, and
no seed absence protects the save code the hub does show. allowBackup
itself and the four retention calls stay pending beside every road here,
none pre-selected.

## Risk rows exact, ten

1. Save code capture: the full export save code stands selectable and
   whole on screen with anyone holding the code able to import the
   progress; a screenshot, recording or recents thumbnail taken while
   it stands carries the whole code, with no secure flag, detection
   callback or auto-clear beside it.

2. Recents thumbnail leak: the singleTask activity stands in recents on
   platform standing alone, no excludeFromRecents, no
   setRecentsScreenshotEnabled, no background blur or lock; backgrounding
   from save transfer, wallet, ENET, profile or cashout can leave the
   sensitive card readable in the thumbnail to whoever opens recents.

3. Recording and cast carry: no MediaProjection road stands in the hub
   and no secure flag stands on the window, so a third-party recorder,
   screen share or non-secure display can carry balances, profile
   names, shortened address, perk buckets and ENET figures whole, with
   no app road told it happened.

4. Detection silence: registerScreenCaptureCallback, DETECT_SCREEN_CAPTURE
   and every screenshot listener count zero, so the app never learns a
   capture happened, never warns, never logs and never changes the
   surface; adding detection later still misses ADB, instrumentation
   and every non-hardware-button road.

5. Claim trap: privacy copy, seed negation, secure storage wording and
   store screenshots read like capture protection to a store or support
   reader, while every one answers unsecured, undetected and unexcluded;
   any listing claiming screenshot blocking, recording protection or
   recents privacy today would outrun the evidence log below.

6. Clipboard and share recall: selectable codes copy by long-press and
   six Share.share sites send codes and packets where the user picks,
   with clipboard counts zero and no expiry, watermark or recall road;
   a copied save code outlives every future flag, and the share sheet
   itself is a capture surface no hub road governs.

7. Deep link sensitive landing: surface/save-transfer, erainbow,
   enet-ledger, profiles and shared-wallet resolve exact while bare
   capture routes parse null, so a link opens the sensitive card for
   whoever holds the device; navigation only stops the tap, never the
   screenshot after landing.

8. Label and field exposure: 278 labels speak wallet, seed, save code,
   cashout, profile, ENET and points standing with no capture state
   named, and 30 TextInput fields carry secureTextEntry zero, so spoken
   and typed sensitive standing rides every capture road whole.

9. Rewards unhide capture: cashout balances, rails, fees, age and tax
   standing sit flag-hidden today with no secure, detection or recents
   road; unhiding Rewards without a capture pick ships the most
   money-shaped surface in the tree on the same unsecured window.

10. Framework inheritance trap: modal FLAG_SECURE inheritance, recents
    thumbnail, screenshot and recording standing all arrive from
    installed framework and platform source, never app-named; an upgrade
    can move them with no app source diff to review, and the absent
    expo-screen-capture package hides how much standing is inherited.

## Capture checks exact, ten, none run this lane

1. Screenshot on Home, E School Tools save transfer with export code
   standing, wallet card, ENET ledger and profile card, recording image
   standing exact per surface.

2. Screen recording and cast or screen share over the same surfaces,
   recording blank, carried or refused standing exact.

3. Background to recents from each sensitive card, recording thumbnail
   readable, blank or absent standing exact, then return standing.

4. Android 14 hardware-button screenshot with detection absent today,
   recording callback silence and user notice standing exact.

5. Selectable save, streak and snapshot codes long-press copied, then
   clipboard contents and paste standing exact outside the hub.

6. Six Share.share sites opened and cancelled, recording sheet contents,
   recipient choice and code standing exact.

7. Deep links surface/save-transfer, erainbow, enet-ledger, profiles,
   shared-wallet and privacy-terms, plus bare cashout and rewards null,
   recording landing and capture standing exact.

8. Finder screenshot, capture, recording, recents, secure, clipboard and
   seed searches, recording no-door and false positive standing exact.

9. Settings four toggles and TalkBack order with capture state unnamed,
   recording spoken sensitive standing exact.

10. Rewards tab absent, no rewards request made, and capture standing
    identical with the flag-hidden build, so no capture road leaks a
    hidden surface.

## Evidence log exact, twelve rows, all empty

1. Screenshot standing per sensitive surface: empty.

2. Recording and cast standing per sensitive surface: empty.

3. Recents thumbnail standing per sensitive card: empty.

4. Android 14 detection callback standing: empty.

5. Secure flag blank or refused standing: empty.

6. Clipboard copy standing outside the hub: empty.

7. Share sheet contents standing per site: empty.

8. Deep link sensitive landing standing: empty.

9. Finder capture doors on device: empty.

10. Spoken capture state standing: empty.

11. Merged manifest capture permission standing on rebuilt build: empty.

12. Rewards absence under capture checks: empty.

## Copyable pick lines held, twenty-two, none pre-selected

Secure flag road: [unsecured stands / FLAG_SECURE whole window named / FLAG_SECURE sensitive surfaces named]
Detection road: [none / registerScreenCaptureCallback Android 14 named / screenshot listener named]
Detection permission: [none / DETECT_SCREEN_CAPTURE named / DETECT_SCREEN_RECORDING named]
Recording road: [third-party carries stands / secure flag named / recording warning named]
MediaProjection road: [none stands / projection feature named with consent and service type]
Recents road: [thumbnail stands / setRecentsScreenshotEnabled false named / excludeFromRecents named]
Task description road: [platform stands / label icon color named / sensitive label refused named]
Background road: [no blur stands / blur on background named / lock on background named]
Library road: [none / expo-screen-capture named / native flag only named]
Save code road: [selectable whole stands / auto-clear named / secure surface named]
Clipboard road: [selectable long-press stands / clipboard expiry named / copy refused named]
Share road: [six sites stand / share warning named / code share gated named]
Wallet ENET copy road: [exact contents stand / shortened further named / hidden until tap named]
Rewards cashout road: [flag-hidden unsecured stands / secure before unhide named / detection before unhide named]
Profile settings road: [named standing stands / capture field named / secure surface named]
Deep route road: [sensitive surfaces resolve stands / capture routes named / sensitive landing gated named]
Finder door: [no door stands / capture door named / privacy door named]
Spoken capture labels: [none / label every screenshot, recording and recents state]
Claim road: [no claim stands / protection claim named with evidence]
Tier road: [platform guides stand as pick floor / AEP capture guideline named]
AllowBackup itself: [still pending beside this packet, none pre-selected]
Retention calls: [four calls still pending, none pre-selected]

## Built, proposed, gated

Built: derived target 36 with no capture, recording or recents feature
declared, INTERNET and VIBRATE declared with legacy storage removed, no
native or JavaScript FLAG_SECURE, screenshot detection, MediaProjection,
excludeFromRecents, task description or recents screenshot call, no
expo-screen-capture or capture dependency, wallet ENET and backup
exact-contents copy with seed never shown and shortened public address
exact, rewards cashout flag-hidden with balances and rails gated,
profile and settings standing named exact, deep link sensitive surfaces
resolving with capture routes null and cashout null flag-hidden,
clipboard absent with four selectable code sites and six Share.share
sites exact, 278 labels naming sensitive state with no capture state,
framework modal FLAG_SECURE inheritance inherited unnamed and never
firing, and the Finder, deep link and label standings exactly as
censused. Proposed: nothing in this lane; every road above is a pick
line, not a plan. Gated: any secure flag, detection callback, detection
permission, recording, MediaProjection, recents, task description,
background, library, save code, clipboard, share, wallet ENET copy,
rewards cashout, profile settings, deep route, Finder, spoken label,
claim or tier move, allowBackup itself and the four retention calls, all
held for Aerick with none pre-selected, version 1.1.7 (versionCode 9),
READY, NOT BUMPED, zero bundle bytes, C1 to C5 uncut, Hermes S110
verifies the census on the rebuilt build before any capture claim stands.
