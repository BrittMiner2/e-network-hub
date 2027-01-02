# Splash screen and launch experience readiness audit packet (Jan 1, 2027; Lane 4f1, 1.1.7 source, not published)

Scope: splash screen and launch experience whole as one family, the
Android 12 and higher system splash window, the
windowSplashScreenBackground, windowSplashScreenAnimatedIcon,
windowSplashScreenAnimationDuration,
windowSplashScreenIconBackgroundColor, postSplashScreenTheme,
installSplashScreen, setKeepOnScreenCondition and
setOnExitAnimationListener roads, the androidx core-splashscreen
compat road, the Expo legacy splash config and the
expo-splash-screen plugin and module roads,
preventAutoHideAsync, hideAsync and setOptions, the generated
splashscreen_logo drawables and splashscreen_background color, the
Theme.App.SplashScreen windowBackground handoff in MainActivity,
the adaptive icon against the splash icon, first frame readiness
for settings, save, fonts and live feed and market data, dark mode
splash standing, white flash roads, spoken labels naming a launch
state, and the Finder and deep link doors for every launch word,
measured in source before any dependency, manifest, theme, asset,
native, layout, behavior, account, server, spend or device claim.
Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden
and absent from every draft. Version 1.1.7 (versionCode 9), READY,
NOT BUMPED. Catalog 51 catalogued and 50 visible (Rewards
flag-hidden). Prior check exact: docs holds Android platform
readiness, display theme typography font scaling motion,
large-screen foldable posture, performance startup memory battery,
onboarding first-run, error empty loading messaging, app
lifecycle, predictive back (Lane 4e9) and edge-to-edge system bars
window insets (Lane 4f0, which flagged the splash theme
windowBackground only and splashscreen_background #FFFFFF against
the #05050D splash), but no prior packet takes the splash screen
and launch experience mechanism itself whole, so this packet takes
that family and cross-references those lanes, never redoing the
Lane 4f0 insets census. Every Lane 4ah to 4f0 pick, allowBackup
itself and the four retention calls still pending, none
pre-selected. Baseline first, file-loss named exact: staging
workspace/tmp/hub-4f0 stood at 244 files hash-matched file by file
against the main tree with zero clobbered or missing files
restored, recovery zip workspace/tmp/hub-4f0-recovery.zip at 282
entries, 6,145,809 bytes, SHA-256
551dc6279e0711031e98963bb360542193a7dfcb1dad3522b9f2f520f90a16bc,
testzip clean, and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4f0-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified
direct by count, size and digest before this packet. Logic 2,348
PASS enumerated and rewards 31 plus 8 re-enumerated, typecheck
clean, Hermes S1 to S104, Finder 51 catalogued and 50 visible,
App.tsx 15,346 bytes, before this packet. Restore check first in
the exec-created writer, and restore-check, write and verify ran
as one act. No publish, Console entry, dependency, manifest,
theme, splash asset, native splash call, layout, permission,
behavior, account, server, spend, signing, version bump or device
run in this lane. This packet audits readiness and holds every
move for Aerick, the white splash background first among them.

Official sources, read Jan 1, 2027: Android Developers, Splash
screens, https://developer.android.com/develop/ui/views/launch/splash-screen
Android Developers, Android excellent experiences,
https://developer.android.com/quality/excellent/delightful?authuser=1&auto_signin=false
Expo documentation, SplashScreen,
https://docs.expo.dev/versions/v57.0.0/sdk/splash-screen/
Re-read them against the actual build, the Play Console project in
hand and the device in hand before any splash call; the platform
wording that day governs over this packet, and no deadline, quota,
limit or rule stands here that a source above does not state. The
Expo page read is the v57 page the search returned while the tree
runs Expo 58.1.4, so its plugin shape is a lead for the pick lines
and never a version claim for this tree. Platform facts used:
starting in Android 12, apps launch with a system splash screen
showing the app icon, on cold start when the process is not
running and warm start when the activity is not created, never on
hot start; the customizable elements are the app icon, the icon
background and the window background, the window background is a
single opaque color, the launcher icon is the default icon, one
third of the adaptive foreground is masked, and the icon sizes are
240 by 240 dp fitting a 160 dp circle with an icon background and
288 by 288 dp fitting a 192 dp circle without one. Dismissal facts
used: the splash screen is dismissed as the app draws its first
frame, setKeepOnScreenCondition can hold it for a small amount of
local data with the condition evaluated before each frame,
setOnExitAnimationListener can customize the exit with remove
called at the end, and by default SplashScreen uses the theme
windowBackground if it is a single color. Compat facts used: the
core SplashScreen library brings the Android 12 splash to devices
from API 23, the guide names androidx.core:core-splashscreen:1.2.0,
a starting theme inheriting Theme.SplashScreen with
postSplashScreenTheme set, applied in the manifest, and
installSplashScreen called before super.onCreate. Expo facts used:
the expo-splash-screen config plugin is the recommended
configuration road and the other methods are legacy, the plugin
backgroundColor default is #ffffff, preventAutoHideAsync is called
in global scope without awaiting, and from SDK 52 Expo Go and
development builds cannot fully replicate the standalone splash.
Program facts used: the Apps Experience Program excellent
experiences page is a program guideline and not a Play policy
deadline, and no enrollment stands in this tree. Installed
framework facts read direct in node_modules, not from a web page,
stand in census row 12. Whether any named launch shows white,
dark, cropped or timed on a named device is device evidence owed,
and nothing in this packet claims a frame, a duration or a spoken
outcome it has not seen.

## Census exact, twelve rows

1. SDK and config exact: android/app/build.gradle reads
   compileSdk, minSdkVersion and targetSdkVersion from
   rootProject.ext with no literal values in the app tree; the
   installed React Native 0.88.2 version catalog derives
   compileSdk 37, targetSdk 36 and minSdk 24, so the Android 12
   system splash road covers every device at or above API 31 in
   the supported range and the legacy windowBackground road is
   the only named road below it. android/gradle.properties
   carries edgeToEdgeEnabled=true once and no splash property.
   app.json carries name The E Network, slug e-network-hub,
   version 1.1.7, orientation portrait, userInterfaceStyle dark,
   scheme enetworkhub, icon ./assets/icon.png, android package
   com.thenetwork.hub, versionCode 9, adaptiveIcon
   foregroundImage ./assets/icon.png with backgroundColor
   #05050D, and the legacy splash object image
   ./assets/icon.png, resizeMode contain, backgroundColor
   #05050D; plugins stands absent, so no plugin config of any
   kind is declared in app.json and there is no app.config file
   in the tree.
2. Android 12 theme attributes exact: windowSplashScreenBackground,
   windowSplashScreenAnimatedIcon,
   windowSplashScreenAnimationDuration,
   windowSplashScreenIconBackgroundColor,
   windowSplashScreenBrandingImage, windowSplashScreenBehavior
   and postSplashScreenTheme count zero each across styles.xml,
   colors.xml, strings.xml, the manifest, MainActivity.kt,
   MainApplication.kt, App.tsx, index.ts and src. No values-v31
   or values-night directory stands under res; the only values
   directory holds colors.xml, strings.xml and styles.xml. The
   system splash on Android 12 and higher therefore takes no
   named background color, animated icon, animation duration,
   icon background or branding image from this tree, and what it
   draws from the launcher icon and the DayNight theme standing
   is device evidence owed, never a source claim.
3. Compat library exact: core-splashscreen counts zero in
   package.json, package-lock.json, android/app/build.gradle,
   android/build.gradle and the app sources, and no
   androidx.core splash dependency or version stands anywhere
   in the tree. installSplashScreen, setKeepOnScreenCondition,
   keepOnScreenCondition and setOnExitAnimationListener count
   zero each in MainActivity.kt and MainApplication.kt. Theme
   parent Theme.SplashScreen counts zero; the splash theme
   parent is AppTheme, named exact in row 6. No keep-on-screen
   gate, exit animation listener or compat starting theme is
   armed in source on any API level.
4. Expo splash config exact: expo-splash-screen counts zero in
   package.json and package-lock.json, the package stands absent
   from node_modules, and no plugin entry, imageWidth, dark
   variant or fade option stands in app.json. The one splash
   config in the tree is the legacy expo.splash object in row 1,
   image ./assets/icon.png, resizeMode contain, backgroundColor
   #05050D, with no dark image, no dark backgroundColor and no
   tablet or Android-specific splash object. The legacy object
   and the generated native resources in row 6 disagree on
   background, #05050D declared against #FFFFFF generated, and
   no source line reconciles them; which one a rebuilt binary
   shows is build and device evidence owed.
5. Expo splash module exact: preventAutoHideAsync, hideAsync,
   setOptions and SplashScreen count zero each across App.tsx,
   index.ts and src, and no splash import stands in any
   JavaScript or TypeScript source. The word splash counts zero
   in code, once in MainActivity.kt inside the comment naming
   expo-splash-screen as the reason for the theme set, and once
   as the app.json splash key. Nothing holds the splash for
   readiness, nothing hides it on a signal, and nothing sets an
   exit fade or duration from JavaScript; dismissal rides the
   platform first frame road alone.
6. Generated resources exact: styles.xml holds AppTheme with
   parent Theme.AppCompat.DayNight.NoActionBar, editTextBackground,
   colorPrimary #023c69, android:statusBarColor transparent once
   and android:navigationBarColor transparent once, and
   Theme.App.SplashScreen with parent AppTheme and one item,
   android:windowBackground @drawable/splashscreen_logo, the
   splash theme windowBackground only that Lane 4f0 flagged.
   colors.xml holds splashscreen_background #FFFFFF,
   iconBackground #050505 and colorPrimary #023c69.
   splashscreen_logo stands in five densities, mdpi 288 by 288
   at 12,863 bytes, hdpi 432 by 432 at 20,754 bytes, xhdpi 576
   by 576 at 29,081 bytes, xxhdpi 864 by 864 at 47,123 bytes and
   xxxhdpi 1152 by 1152 at 66,529 bytes, each RGBA with corner
   pixel white at full alpha read direct, so the legacy window
   background bitmap carries a white field at its corners
   against the #05050D declared splash and dark root.
   splashscreen_background is referenced twice in res, its
   definition and drawable/ic_launcher_background.xml, and
   splashscreen_logo twice, the windowBackground item and that
   same layer list.
7. Icon against splash icon exact: assets/icon.png is 1024 by
   1024 at 17,222 bytes, RGB, corner pixel 5, 5, 5 near black,
   and it serves four named roads at once, app icon, adaptive
   foregroundImage, legacy splash image and web favicon. The
   adaptive icon xml in mipmap-anydpi-v26, ic_launcher and
   ic_launcher_round alike at 257 bytes each, names background
   @color/iconBackground #050505 and foreground
   @mipmap/ic_launcher_foreground, whose webp stands at 108,
   162, 216, 324 and 432 square across densities with corner
   5, 5, 5. drawable/ic_launcher_background.xml at 245 bytes is
   a layer list of @color/splashscreen_background #FFFFFF under
   a centered splashscreen_logo bitmap, and no adaptive icon,
   manifest entry or style references it; it stands in the tree
   as an unreferenced white layer, named exact and never an
   icon road. The splash bitmap white corners, the adaptive
   background #050505 and the declared splash #05050D are three
   different launch fields in one tree.
8. Launch path native exact: the manifest application theme is
   @style/AppTheme with allowBackup true retained undecided,
   supportsRtl true and enableOnBackInvokedCallback false, and
   the single MainActivity carries theme
   @style/Theme.App.SplashScreen, launchMode singleTask,
   screenOrientation portrait, exported true, windowSoftInputMode
   adjustResize, configChanges keyboard, keyboardHidden,
   orientation, screenSize, screenLayout, uiMode,
   smallestScreenSize and assetsPaths, and two intent filters,
   launcher and the enetworkhub scheme. MainActivity onCreate
   sets theme AppTheme before super.onCreate(null), in that
   order read direct, with the expo-splash-screen comment above
   it, then createReactActivityDelegate returns
   ReactActivityDelegateWrapper around DefaultReactActivityDelegate
   with fabricEnabled. MainApplication onCreate runs
   super.onCreate, release level, loadReactNative and
   ApplicationLifecycleDispatcher.onApplicationCreate, in that
   order, with no splash call at any step. No second activity,
   splash activity, dialog activity or delay handler stands.
9. First frame readiness exact: index.ts registers the root
   component once and holds no splash gate. App first render
   reads settings synchronously through useSettings and
   loadNamedJson, Home reads the save through loadSave inside a
   memo for the command deck, and storage is the expo-file-system
   document file with an in-memory fallback; AsyncStorage counts
   zero, useFonts and expo-font count zero, and no font load
   gates the first frame because type rides system font weights
   in tokens. LivePanels fetchMarket and fetchNews run from
   useEffect after mount, getInitialURL resolves after mount,
   and six lazy tabs ride React.lazy with one Suspense fallback
   naming Loading this tab once. No readiness signal of any
   kind, settings, save, font, feed, market or deep link, gates
   splash dismissal; the first frame can land before live data,
   and the panels carry their own loading and stale honesty
   after it.
10. Color and dark standing exact: the launch fields in order
    are splashscreen_background #FFFFFF, splashscreen_logo white
    corners, iconBackground #050505, declared splash and
    adaptive background #05050D, palette bg #05050D at the shell
    root, bgRaised #0D0A1F behind the tab bar and card #16102B.
    userInterfaceStyle dark stands once, the theme parent is
    DayNight, Expo StatusBar style light mounts once in App.tsx,
    and no values-night color, dark splash image or dark plugin
    variant stands anywhere. A dark mode device, a light mode
    device and the forced dark app standing meet the same white
    generated field in source, and which frame each one shows
    first is device evidence owed.
11. Deep link, Finder and labels exact: splash, launch, loading,
    boot, start, brand, icon, logo, white and flash deep routes
    all parse null, ten exact, while home, more and market
    resolve exact and surface/settings resolves exact. Finder
    splash, loading, boot, brand, icon, logo, white and flash
    searches land no door, eight exact; launch lands pro-catalog
    on its launch keyword and start lands first-steps on its new
    start tutorial begin keywords, false positives named exact
    and never a launch door. 278 accessibilityLabel sites in the
    tsx sources name no splash, launch, loading, boot, brand,
    logo, white or flash state.
12. Framework standing exact: installed expo is 58.1.4,
    react-native is 0.88.2, expo-status-bar is 58.0.6 and the
    five runtime dependencies are expo, expo-file-system,
    expo-status-bar, react and react-native, with
    expo-splash-screen absent from package, lockfile and
    node_modules alike. Installed expo-modules-core 58.2.3
    ModulePriorities names a legacy SplashScreenPackage priority
    entry for the Expo host, a framework string read direct and
    never an app package in this tree. Installed
    @expo/config-plugins base mods carry the
    Theme.App.SplashScreen activity theme in the generated
    manifest template, which is how the checked-in manifest got
    its shape, and no installed source in the tree sets a
    windowSplashScreen attribute for this app. The app inherits
    the platform splash standing whole and cannot state from its
    own source which icon, field or duration a device showed.

## Roads held apart, never one

The Android 12 system splash road, the legacy windowBackground
bitmap road, the core-splashscreen compat road, the Expo legacy
splash config road, the expo-splash-screen plugin road, the Expo
module hide road, the adaptive icon road and the first frame
readiness road are eight different roads. Derived target 36 shows
the system splash on Android 12 and higher whether the app names
it or not; the windowBackground bitmap is the pre-12 field and, not
being a single color, names no system background by the guide
default rule. The legacy app.json splash object declares #05050D
and generates nothing by itself in a checked-in native tree; the
generated #FFFFFF color and white corner bitmap are what the
native resources hold today. Installing expo-splash-screen, adding
core-splashscreen, naming windowSplashScreenBackground and
recoloring splashscreen_background are four separate picks with
four different floors. preventAutoHideAsync holds a splash the
module road owns; setKeepOnScreenCondition holds the platform
splash; neither exists here, so first frame dismissal is the only
standing. The adaptive icon background #050505 colors the launcher
icon and says nothing about the splash field. allowBackup itself
and the four retention calls stay pending beside every road here,
none pre-selected.

## Risk rows exact, ten

1. White flash: splashscreen_background #FFFFFF and white corner
   splashscreen_logo bitmaps stand against the #05050D declared
   splash, #050505 icon background and #05050D root, so a white
   launch frame before the dark shell is the first candidate
   defect, strongest on the legacy road and unproven either way
   on the system road until a device shows it.
2. Icon mismatch and crop: the system splash defaults to the
   launcher icon with one third of the foreground masked, the
   legacy bitmap is a full square white field image, and the
   declared splash image is the 1024 icon contain; three crops
   of one mark can land as three different launches, and the
   unreferenced white ic_launcher_background layer waits to
   confuse any repair that grabs the wrong file.
3. Hide too early: no keep-on-screen gate and no preventAutoHide
   road mean dismissal rides the first frame, before live market
   and news data, deep link resolution and lazy tab evaluation;
   panels pop in after the splash by design today, and any claim
   of a ready first frame outruns row 9.
4. Hide too late: the repair road carries its own trap, a
   keep-on-screen condition or preventAutoHide call whose signal
   never fires on a storage, font or network failure holds the
   splash past every honest loading state; no timeout, failure
   release or error road stands in source to copy.
5. Data pop-in: settings and save read synchronously on first
   render while feed and market fetch after mount, so the deck,
   board and headlines settle in stages behind the splash
   handoff; gating the splash on network data would trade pop-in
   for a held launch on slow or offline starts.
6. Dark mode splash: userInterfaceStyle dark and a DayNight
   parent meet no values-night color and no dark splash variant,
   so light mode, dark mode and forced dark standing can each
   meet a different first field, and the white generated field
   is the only one named in resources.
7. Animation duration: no animated icon, no
   windowSplashScreenAnimationDuration and no setOptions fade
   stand, so any future animation pick starts from zero with
   the guide ceiling of 1,000 ms recommended and a delayed start
   cap of 166 ms; a duration set without an animated icon, or
   an exit listener without remove, is a stuck or silent splash.
8. Legacy and system split: minSdk 24 keeps pre-12 devices on
   the windowBackground bitmap while Android 12 and higher take
   the system window, so one repair tested on one road can ship
   the other road broken, and Expo Go and development builds
   cannot fully replicate the standalone standing from SDK 52.
9. Framework inheritance trap: the splash theme shape, the
   legacy package priority string and the platform defaults all
   arrive from installed framework source, never app-named; an
   RN or Expo upgrade or a prebuild regeneration can move the
   generated color, bitmap or theme with no diff in app source
   to review.
10. Claim trap: splash ready, no white flash, branded launch,
    dark splash, Android 12 splash compliance and AEP launch
    standing are all unproven on a device; the AEP excellent
    experiences page is a program guideline, not a Play
    deadline, and any store, support or listing line claiming a
    clean launch today would outrun the evidence log below.

## Splash checks exact, ten, none run this lane

1. Cold start from launcher on Android 12 and higher and on a
   pre-12 device, recording first field color, icon crop and
   handoff frame by frame against #FFFFFF, #050505 and #05050D
   exact.
2. Warm start and hot start on the same devices, recording
   whether the splash shows, and singleTask relaunch from
   recents and from the enetworkhub scheme exact.
3. Light mode and dark mode cold starts, recording splash field,
   status bar icons and root color through the handoff, forced
   dark app standing named.
4. Slow and offline cold starts, recording splash dismissal
   against first frame, panel loading states and data pop-in,
   with no network gate assumed.
5. Fresh install and upgraded install cold starts, recording
   settings and save read standing, onboarding first frame and
   any blank frame between splash and shell.
6. Deep link cold start to a surface route, recording splash,
   landing tab and anchor glide order exact.
7. TalkBack on cold start, recording first spoken element and
   whether any label names a launch or loading state.
8. Rebuilt build merged manifest, styles and colors read direct
   for splash theme, windowBackground, splashscreen_background
   and any windowSplashScreen attribute the build generated.
9. Launcher icon, adaptive icon and splash icon side by side on
   device, recording mask crop, background field and mark size
   against the 160 and 192 dp circle standing.
10. Rewards tab absent, no rewards request made, and launch
    standing identical with the flag-hidden build, so no splash
    road leaks a hidden surface.

## Evidence log exact, twelve rows, all empty

1. Android 12 and higher system splash field and icon: empty.
2. Pre-12 legacy windowBackground bitmap standing: empty.
3. Cold, warm and hot start splash presence: empty.
4. Light mode and dark mode splash fields: empty.
5. White flash frames through the handoff: empty.
6. Icon mask crop against launcher standing: empty.
7. First frame against feed and market pop-in: empty.
8. Offline and slow start dismissal timing: empty.
9. Deep link cold start launch order: empty.
10. TalkBack launch spoken standing: empty.
11. Merged manifest, theme and colors on rebuilt build: empty.
12. Rewards absence under splash checks: empty.

## Copyable pick lines held, twenty-two, none pre-selected

System background: [absent, platform standing / windowSplashScreenBackground #05050D / named single color apart]
Legacy field: [white bitmap stands / splashscreen_background dark / windowBackground single color]
Splash icon: [launcher icon default / windowSplashScreenAnimatedIcon named / legacy bitmap regenerated]
Icon background: [absent / windowSplashScreenIconBackgroundColor named / adaptive #050505 aligned]
Animation road: [none / animated vector under 1000 ms with duration named / exit fade only]
Compat road: [absent / core-splashscreen starting theme / platform attributes only]
Post splash theme: [absent, setTheme handoff stands / postSplashScreenTheme AppTheme]
Keep on screen: [first frame dismissal stands / setKeepOnScreenCondition local data / timeout release named]
Exit animation: [platform exit stands / setOnExitAnimationListener with remove]
Expo module road: [absent / expo-splash-screen plugin and module / legacy config retired]
Expo hide road: [absent / preventAutoHideAsync with failure release / setOptions fade named]
Dark splash: [one field stands / values-night color / dark plugin variant]
Declared splash: [legacy #05050D object stands / plugin config replaces it / object removed]
Unreferenced layer: [ic_launcher_background stands / removed / wired as icon background]
First frame gate: [none / settings and save only / feed and market gated]
Pop-in road: [panels settle after splash / skeleton first frame / splash held for data]
Spoken launch labels: [none / label every launch state]
AEP guideline: [not enrolled, no claim / enroll and meet launch bar]
Framework watch: [stay on React Native 0.88.2 shape / re-read splash defaults on every RN or Expo upgrade]
Device matrix: [pre-12 and Android 12 and higher, light and dark / named narrower matrix]
AllowBackup itself: [still pending beside this packet, none pre-selected]
Retention calls: [four calls still pending, none pre-selected]

## Built, proposed, gated

Built: derived target 36 with the platform splash standing
inherited, Theme.App.SplashScreen windowBackground
splashscreen_logo in five densities with white corners,
splashscreen_background #FFFFFF, iconBackground #050505, the
legacy app.json splash object at #05050D contain, the adaptive
icon on #050505, the setTheme AppTheme handoff before
super.onCreate in MainActivity, synchronous settings and save
reads on first render, live panels fetching after mount, and the
Finder, deep link and label standings exactly as censused.
Proposed: nothing in this lane; every road above is a pick line,
not a plan. Gated: any windowSplashScreen attribute, any
core-splashscreen or expo-splash-screen dependency or plugin, any
keep-on-screen or preventAutoHide gate, any exit animation, any
splash color, bitmap, icon or dark variant change, any first
frame data gate, the AEP bar, allowBackup itself and the four
retention calls, all held for Aerick with none pre-selected,
version 1.1.7 (versionCode 9), READY, NOT BUMPED, zero bundle
bytes, C1 to C5 uncut, Hermes S105 verifies the census on the
rebuilt build before any splash claim stands.
