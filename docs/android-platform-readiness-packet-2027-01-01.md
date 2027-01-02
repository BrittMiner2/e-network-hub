# Android platform readiness packet (Jan 1, 2027; Lane 4as, 1.1.7 source, not published)

Scope: the platform floor stands measured before any upload
does, SDK levels, edge-to-edge, predictive back, 16 KB pages,
permissions, backup, cleartext, exported doors and signing,
every row tied to a file read this lane and nothing invented.
Derived values say derived, stale build values say stale, and
no fresh APK, AAB or device run stands behind any line here.
Shell (App.tsx, 15,346 bytes) and Rewards modules untouched;
Rewards stays flag-hidden and absent from every draft. Version
stays 1.1.7 (versionCode 9), READY, NOT BUMPED. Pending picks
stand exactly as filed: Lane 4ah short description (live short
still 118), Lane 4ai privacy hosting, Lane 4aj target audience,
Lane 4al store graphics, Lane 4an What's New and tester list,
Lane 4ao account facts and recruit target, Lane 4ap countries,
ladder, halt count, managed publishing, log owner and feedback
channel, Lane 4aq watch cadence, amber lines, daily check owner,
reply holder, support email, timing and approval rule, Lane 4ar
notice owner, cadence, buffers, evidence host and account
holder, allowBackup, and the four Lane 4am retention calls
undecided with no default pre-filled. No publish, Play Console
entry, account, spend, APK or AAB build claim, device run claim,
WebP swap, rewards decision, copy change or retention enactment
in this lane.

Official sources, read Jan 1, 2027: Google Play Console Help,
Target API level requirements for Google Play apps,
https://support.google.com/googleplay/android-developer/answer/11926878?hl=en-GB
Android Developers, Support 16 KB page sizes,
https://developer.android.com/guide/practices/page-sizes
Behavior changes: Apps targeting Android 16 or higher,
https://developer.android.com/about/versions/16/behavior-changes-16?authuser=2
Android 15 features and changes list,
https://developer.android.com/about/versions/15/summary
Add support for the predictive back gesture,
https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture
Minimize your permission requests,
https://developer.android.com/privacy-and-security/minimize-permission-requests
Notification runtime permission,
https://developer.android.com/develop/ui/compose/notifications/notification-permission
Behavior changes: apps targeting API level 28+,
https://developer.android.com/about/versions/pie/android-9.0-changes-28?authuser=0000&auto_signin=false
Re-read them against the actual AAB and Play Console messages
before any upload call; the Console wording at upload time
governs over this packet, and no deadline stands here that a
source above does not state.

## Census exact, twelve rows

| # | Surface | Value exact | Evidence read Jan 1, 2027 | Standing |
| --- | --- | --- | --- | --- |
| 1 | Package and version | com.thenetwork.hub, 1.1.7, versionCode 9 | app.json, package.json, android/app/build.gradle | Built, READY NOT BUMPED |
| 2 | Stack | Expo ~58.1.4, React Native 0.88.2, React 19.3.0, expo-file-system ~58.0.18, expo-status-bar ~58.0.6 | package.json | Built |
| 3 | SDK levels | minSdk 24, targetSdk 36, compileSdk 37 derived; buildTools 37.0.0, NDK 27.1.12297006 derived | ExpoRootProjectPlugin defaults in node_modules; app build.gradle reads rootProject.ext only | Derived, not verified on a fresh build |
| 4 | SDK cross-check | minSdk 24, targetSdk 36 in the stale merged manifest | android/app/build merged manifest, versionName 1.1.6, versionCode 8 | Stale evidence only, predates this source |
| 5 | Toolchain | Gradle wrapper 9.4.1, AGP 9.2.1 from the React Native version catalog, Hermes on, new architecture on, release minify on | gradle-wrapper.properties, react-native libs.versions.toml, gradle.properties | Built |
| 6 | Architectures | armeabi-v7a, arm64-v8a, x86, x86_64 | gradle.properties reactNativeArchitectures | Built |
| 7 | Permissions declared | INTERNET and VIBRATE only; READ and WRITE external storage removed with tools:node remove and blocked in app.json | android/app/src/main/AndroidManifest.xml, app.json blockedPermissions | Built |
| 8 | Application flags | allowBackup true, supportsRtl true, enableOnBackInvokedCallback false, portrait, singleTask, adjustResize | source manifest, app.json orientation | Built; allowBackup decision pending, not changed |
| 9 | Edge-to-edge | edgeToEdgeEnabled true, transparent status and navigation bars, StatusBar light, bottom inset floor 48, content paddingTop 56 fixed | gradle.properties, styles.xml, App.tsx, src/screens/shared.tsx | Built; top inset is a fixed number, not a measured inset |
| 10 | Background census | No service, receiver, exact alarm, foreground service, boot, wake lock or notification declaration in the source manifest; no BackHandler, notification, alarm or picker code in App.tsx or src | source manifest and code search this lane | Built clean; merged result still needs the fresh build |
| 11 | Cleartext | No usesCleartextTraffic in the release manifest; cleartext true and SYSTEM_ALERT_WINDOW only in debug and debugOptimized manifests; every live feed URL read is https | source, debug and debugOptimized manifests, src/liveData.ts | Built; release merge must prove debug doors stay out |
| 12 | Signing | Release build type signs with the debug signing config; eas.json production autoIncrement true, submit block empty, preview builds an APK | android/app/build.gradle signingConfigs, eas.json | Gated; no upload stands on a debug key |

## Requirement rows exact, eight

1. Target API: Play requires new apps and app updates to target
Android 16, API level 36 or higher from August 31, 2026, and
existing apps to target Android 15, API level 35 or higher to
remain available to new users on newer devices; the extension
road to November 1, 2026 is past. Derived targetSdk 36 meets
the line if the fresh AAB confirms it; the source read alone
proves nothing to Play. No API 37 deadline stands in the
sources read, so none is asserted here.
2. Edge-to-edge: apps targeting Android 15, API 35 are displayed
edge-to-edge by default on Android 15 and higher, and for apps
targeting Android 16, API 36 the opt-out attribute is
deprecated and disabled. This tree opts in already with
edgeToEdgeEnabled true and carries no opt-out attribute, so
the exposure is inset math, not enforcement surprise.
3. Predictive back: for apps targeting API 36 on Android 16 or
higher, predictive back system animations run by default,
onBackPressed is not called and KEYCODE_BACK is not dispatched;
Google names enableOnBackInvokedCallback false as a temporary
opt-out. This tree holds that opt-out today, so back-to-home
animation stays off and OnBackPressedCallback calls still run.
Temporary is Google's word; the migration call stays Aerick's.
4. 16 KB pages: all apps targeting API 35 and higher must
support 16 KB memory page sizes on 64-bit devices on Google
Play, and starting February 1, 2027 updates without that
support cannot be released. Native code is present, so the
rule bites; the stale APK read below is a floor, not a pass.
5. Photo and media: the photo picker needs no runtime
permission and grants temporary read access to picked items
only; broad media permissions are the road Google tells apps
to leave. This tree declares no media permission and ships no
picker; photo-review builder quests stay human-gated with no
upload, so no permission debt stands.
6. Notifications: Android 13 and higher gates non-exempt
notifications behind the POST_NOTIFICATIONS runtime permission,
off by default on a fresh install. This tree declares no such
permission and posts no notification, so nothing asks, nothing
promises, and any future notification lane starts from zero.
7. Exact alarm and foreground service: no SCHEDULE_EXACT_ALARM,
USE_EXACT_ALARM or FOREGROUND_SERVICE permission, no service
element and no foreground service type stands in the source
manifest, so no Play declaration for either surface is owed
on current evidence; the merged manifest on the fresh build
is the proof, not this sentence.
8. Cleartext and exported doors: targeting API 28 or higher,
cleartext traffic is off by default and needs an explicit
network security opt-in per domain; this tree carries none in
release and every feed read is https. MainActivity is the one
exported door in the source manifest, launcher plus the
enetworkhub deep link; the stale merged manifest adds two
providers exported false and the profile installer receiver
exported true behind the DUMP permission, library doors to
re-verify on the fresh merge.

## 16 KB evidence exact, stale floor and open proof

The APK on disk is 1.1.6, versionCode 8, built December 31,
2026, and predates Lanes 4g to 4as; reading it proves the old
build, never this source. It carries 64 native libraries
across four architectures; all 16 arm64-v8a libraries read
LOAD alignment 0x4000, the 16 KB line, this lane. Packaging
reads right for the rule: expo.useLegacyPackaging false, the
stale merged manifest reads extractNativeLibs false, and AGP
9.2.1 stands past the 8.5.1 floor Google names for 16 KB zip
alignment of uncompressed libraries. What cannot be verified
without a fresh AAB or APK: ELF alignment of the libraries
this source actually ships, zip alignment of the package,
bundle PAGE_ALIGNMENT_16K config, x86_64 alignment, and the
Play Console bundle explorer verdict. No compliance claim
stands until those reads land on the rebuilt artifact.

## Risk rows exact, ten

| # | Risk | Evidence | Fix road |
| --- | --- | --- | --- |
| 1 | Derived SDK levels drift from the shipped AAB | build.gradle reads rootProject.ext; values live in Expo plugin defaults | Proposed: pin or print SDK levels in CI on the fresh build, aapt badging read exact |
| 2 | Fixed paddingTop 56 under a taller status bar or cutout | shared content style, no safe-area inset read in code | Proposed: device check S40 first, measured inset only if the check names overlap |
| 3 | Bottom inset floor 48 overpads gesture navigation | App.tsx BOTTOM_INSET math, floor named for the 3-button bar | Proposed: S40 both navigation modes, trim only on device evidence |
| 4 | Predictive back opt-out held past its temporary road | enableOnBackInvokedCallback false, no BackHandler in JS, MainActivity back override | Aerick pick: migrate and test, or hold the opt-out named with a revisit date |
| 5 | 16 KB proof rests on a stale APK | 1.1.6 artifact, 16 arm64 libraries at 0x4000, no fresh bundle read | Gated: fresh AAB checks below before any upload call |
| 6 | Release signs with the debug key | signingConfigs debug wired into the release build type | Gated: upload keystore and Play App Signing call, Aerick hands only |
| 7 | Debug cleartext and overlay doors leak into release | debug and debugOptimized manifests carry both | Proposed: merged manifest grep on the fresh build, fail the lane if either appears |
| 8 | allowBackup true ships undecided | source manifest true, checklist decision open | Aerick pick held: keep, set false, or keep with backup rules; not changed here |
| 9 | Portrait lock meets large screens | orientation portrait in app.json and manifest, no resizability read this lane | Proposed: S40 fold and tablet posture check, claim nothing until seen |
| 10 | Library doors grow in the merge unseen | stale merge added providers and a DUMP receiver no source line names | Proposed: merged manifest census diff every rebuild, new door named before upload |

## Fix steps exact, built proposed gated

Built this lane: census, requirement and risk rows above,
guards pinning the packet to the manifest, config and code
reads, README, checklist, bundle and next-cuts notes, Hermes
S40. Zero bundle bytes; shell and Rewards untouched.
Proposed, held for Aerick or the fresh build: SDK level print
in CI, measured top inset, gesture-nav inset trim, predictive
back migration, merged manifest census diff, large-screen
posture check. Each lands as its own change set with guards
re-pinned, none rides this packet silently.
Gated, Aerick hands or explicit call only: fresh APK or AAB
build, device run, upload keystore, Play App Signing, Play
Console entry, allowBackup flip, publish. Nothing here builds,
signs, uploads or decides.

## Check commands exact, eight, for Aerick or CI

Run on the fresh artifact, never the stale APK, and paste the
output back exact; a command not run proves nothing.
1. aapt dump badging app-release.aab, read package, versionCode,
versionName, sdkVersion and targetSdkVersion lines exact.
2. check_elf_alignment.sh on the fresh APK; every arm64-v8a and
x86_64 library must read ALIGNED.
3. llvm-objdump -p on each 64-bit library; every LOAD line
align 2**14 or higher, 2**13 or lower fails.
4. zipalign -v -c -P 16 4 on the fresh APK; Verification
successful or the lane stops.
5. bundletool dump config on the fresh AAB; PAGE_ALIGNMENT_16K
named, PAGE_ALIGNMENT_4K stops the lane.
6. apksigner verify --print-certs on the fresh APK; signer
named exact, debug certificate stops any upload road.
7. Merged manifest grep for READ_EXTERNAL_STORAGE,
WRITE_EXTERNAL_STORAGE, SYSTEM_ALERT_WINDOW, POST_NOTIFICATIONS,
SCHEDULE_EXACT_ALARM, FOREGROUND_SERVICE and usesCleartextTraffic;
every hit named, silence read exact.
8. Play Console app bundle explorer read after upload to a
closed or internal track; 16 KB verdict and target API line
copied verbatim, never paraphrased.

## Copyable pick lines held, sixteen, none pre-selected

SDK pin: [AERICK: pin SDK levels in gradle, print in CI only, or hold derived]
Top inset: [AERICK: measured inset now, S40 device check first, or hold 56]
Bottom inset: [AERICK: trim gesture floor on evidence, or hold 48]
Predictive back: [AERICK: migrate and test, hold opt-out with revisit date, or hold unnamed]
Back behavior: [AERICK: back exits to home, back returns to Home tab, or decide on device]
16 KB proof: [AERICK: fresh AAB checks before upload, or accept Console verdict only]
Signing: [AERICK: upload keystore holder, backup road, Play App Signing yes or no]
allowBackup: [AERICK: keep true, set false, or keep true with backup rules]
Cleartext: [AERICK: release grep gate in CI, manual read, or hold]
Merged census: [AERICK: diff every rebuild, release builds only, or hold]
Large screen: [AERICK: portrait hold, adaptive pass, or decide after S40]
Photo road: [AERICK: photo picker when photo review builds, no picker ever, or hold]
Notification road: [AERICK: no notifications, briefing alerts later, or hold]
Alarm road: [AERICK: no exact alarms, revisit with a named feature, or hold]
Foreground road: [AERICK: no foreground service, revisit with a named feature, or hold]
Promotion: [AERICK: platform packet gates upload, advisory only, or hold]

## Built, proposed, gated

Built: this packet, twelve guards, README top section,
checklist built and decide entries, bundle audit zero bundle
bytes with C1 to C5 uncut, next-cuts note, Hermes S40.
Proposed: SDK print, inset work, predictive back migration,
merged census diff, large-screen check, each held above.
Gated: fresh build, device run, signing, Console entry,
allowBackup flip, every pick line, publish. Version stays
1.1.7 (versionCode 9), READY, NOT BUMPED, catalog 51
catalogued and 50 visible, live short still 118.
