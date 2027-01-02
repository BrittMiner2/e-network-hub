# Edge-to-edge, system bars and window insets readiness audit packet (Jan 1, 2027; Lane 4f0, 1.1.7 source, not published)

Scope: edge-to-edge whole as one family, the enforced drawing behind
the status bar, navigation bar and display cutout at derived target
SDK 36, the windowOptOutEdgeToEdgeEnforcement theme road and its
Android 16 limit, enforceNavigationBarContrast, statusBarColor and
navigationBarColor, windowLightStatusBar and
windowLightNavigationBar, fitsSystemWindows and
decorFitsSystemWindows, WindowInsets and
OnApplyWindowInsetsListener, WindowCompat and enableEdgeToEdge,
systemUiVisibility and SYSTEM_UI_FLAG, WindowInsetsController hide
and show, layoutInDisplayCutoutMode with shortEdges, always and
never, the Expo and React Native StatusBar roads, SafeAreaView,
useSafeAreaInsets and SafeAreaProvider, fixed header, content and
tab bar padding, keyboard and IME overlap, gesture and exclusion
rects, splash and launch theme standing, spoken labels naming a
system bar or inset state, and the Finder and deep link doors for
every edge word, measured in source before any dependency, manifest,
theme, native, layout, behavior, account, server, spend or device
claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched,
flag-hidden and absent from every draft. Version 1.1.7 (versionCode
9), READY, NOT BUMPED. Catalog 51 catalogued and 50 visible (Rewards
flag-hidden). Prior check exact: docs holds Android platform
readiness (Lane 4as, SDK levels, edge-to-edge insets and the
predictive back opt-out named in one row), display theme typography
font scaling motion, large-screen foldable posture, accessibility
inclusive design, clipboard text selection input keyboard forms, app
lifecycle, deep-link and App Links, settings preferences deep and
predictive back (Lane 4e9), but no prior packet takes the
edge-to-edge, system bars and window insets mechanism itself whole,
so this packet takes that family and cross-references those lanes,
never redoing the Lane 4as platform census. Every Lane 4ah to 4e9
pick, allowBackup itself and the four retention calls still pending,
none pre-selected. Baseline first, file-loss named exact: staging
workspace/tmp/hub-4e9 stood at 243 files hash-matched file by file
against the main tree with zero clobbered or missing files restored,
recovery zip workspace/tmp/hub-4e9-recovery.zip at 281 entries,
6,132,899 bytes, SHA-256
df5fad66df1d2c7aa2efcda04be226b901ffb0614ae984a4b648504ce3a4d3bf,
and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4e9-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified
direct by count, size and digest before this packet. Logic 2,336
PASS enumerated and rewards 31 plus 8 re-enumerated, typecheck
clean, Hermes S1 to S103, Finder 51 catalogued and 50 visible,
App.tsx 15,346 bytes, before this packet. Restore check first in the
exec-created writer, and restore-check, write and verify ran as one
act. No publish, Console entry, dependency, manifest, theme, native
insets listener, safe-area road, layout padding, permission,
behavior, account, server, spend, signing, version bump or device
run in this lane. This packet audits readiness and holds every move
for Aerick, the inset road first among them.

Official sources, read Jan 1, 2027: Android Developers, Set up
Edge-to-edge,
https://developer.android.com/develop/ui/compose/system/setup-e2e
Android Developers, Android system bars,
https://developer.android.com/design/ui/mobile/guides/foundations/system-bars
Android Developers, Support display cutouts,
https://developer.android.com/develop/ui/views/layout/display-cutout
Android Developers, Android excellent experiences, Edge to Edge,
https://developer.android.com/quality/excellent/delightful?authuser=1&auto_signin=false
Re-read them against the actual build, the Play Console project in
hand and the device in hand before any edge call; the platform
wording that day governs over this packet, and no deadline, quota,
limit or rule stands here that a source above does not state.
Platform facts used: once an app targets SDK 35 or higher on a
device running Android 15 or higher, the app is displayed
edge-to-edge and the window spans the display by drawing behind the
system bars; system bars include the status bar, caption bar and
navigation bar. Opt-out facts used: Android 15 let an app opt out
with windowOptOutEdgeToEdgeEnforcement, and for apps targeting
Android 16 (API level 36) that attribute is deprecated and disabled
on Android 16 devices, while it continues to work on an Android 15
device; at derived target 36 the opt-out is debt with a shrinking
floor, never a road this packet recommends or pre-selects. Insets
facts used: system bars insets pad tappable views that must not be
obscured, display cutout insets cover the camera area, system
gesture insets cover the home and back gesture areas, and IME insets
cover the keyboard; backgrounds may draw behind the bars while
critical and interactive content stays clear. Contrast facts used:
enableEdgeToEdge makes the system bars transparent except in
three-button navigation, where a translucent scrim protects
contrast, and removing that protection is the
enforceNavigationBarContrast false road. Program facts used: the
Apps Experience Program excellent experiences page names Edge to
Edge as a delightful bar, a program guideline and not a Play policy
deadline, and no enrollment stands in this tree. Installed framework
facts read direct in node_modules, not from a web page: React Native
0.88.2 ReactActivityDelegate calls updateEdgeToEdgeFeatureFlag on
create, and Expo modules core carries an EdgeToEdgePackage listener
that invokes the same method by reflection; at target SDK 35 or
higher the flag turns on, on Android 16 it always turns on, and on
Android 15 it reads windowOptOutEdgeToEdgeEnforcement from the theme
with default false. When the flag is on, the framework
enableEdgeToEdge sets decorFitsSystemWindows false, status and
navigation bar colors transparent, status bar contrast enforcement
false, navigation bar contrast enforcement from the theme attribute
with default true, light navigation appearance from dark mode when
contrast is enforced, and layoutInDisplayCutoutMode always on
Android 11 and higher or shortEdges on Android 9 and 10. That is
framework behavior read in installed source; whether any named
control sits clear of a named bar on a named device is device
evidence owed, and nothing in this packet claims a screenshot, a tap
target or a spoken outcome it has not seen.

## Census exact, twelve rows

1. SDK, gradle and theme exact: android/app/build.gradle reads
   compileSdk, minSdkVersion and targetSdkVersion from
   rootProject.ext with no literal values in the app tree; the
   installed React Native 0.88.2 version catalog derives
   compileSdk 37, targetSdk 36 and minSdk 24, and the Expo root
   project plugin sources those defaults from that catalog.
   android/gradle.properties carries edgeToEdgeEnabled=true once,
   with the comment that the app draws behind system bars. The
   manifest carries no windowOptOutEdgeToEdgeEnforcement,
   enforceNavigationBarContrast, fitsSystemWindows or
   decorFitsSystemWindows, and no uses-sdk element of its own.
   styles.xml holds AppTheme with parent
   Theme.AppCompat.DayNight.NoActionBar, editTextBackground,
   colorPrimary #023c69, android:statusBarColor transparent once
   and android:navigationBarColor transparent once;
   windowLightStatusBar, windowLightNavigationBar and
   enforceNavigationBarContrast count zero.
   Theme.App.SplashScreen has parent AppTheme and one item,
   android:windowBackground splashscreen_logo; colors.xml holds
   splashscreen_background #FFFFFF, iconBackground #050505 and
   colorPrimary, while app.json splash backgroundColor is #05050D
   with resizeMode contain, userInterfaceStyle dark and
   orientation portrait.
2. Native app exact: WindowInsets, OnApplyWindowInsetsListener,
   setDecorFitsSystemWindows, WindowCompat, enableEdgeToEdge,
   systemUiVisibility, SYSTEM_UI_FLAG, WindowInsetsController,
   layoutInDisplayCutoutMode, shortEdges, hide and show of system
   bars count zero in MainActivity.kt and MainApplication.kt; the
   one inset word in res is the edit text drawable inset element
   with four abc_edit_text_inset dimensions, a text field
   background and never a window inset. MainActivity sets theme
   AppTheme before super.onCreate, with the comment naming
   background, status bar and navigation bar coloring for
   expo-splash-screen, then the splash theme hands off in source
   only. The single MainActivity is singleTask, portrait,
   exported true, configChanges keyboard, keyboardHidden,
   orientation, screenSize, screenLayout, uiMode,
   smallestScreenSize and assetsPaths, windowSoftInputMode
   adjustResize, two intent filters, launcher and the enetworkhub
   scheme; no second activity, dialog activity or floating window
   stands for a caption bar or cutout road to land on.
3. Framework road exact: installed React Native 0.88.2 and Expo
   SDK 58.1.4 source, read direct, turn the edge flag on at
   derived target 36 as the official facts above name;
   ReactActivityDelegate calls updateEdgeToEdgeFeatureFlag in
   onCreate and the Expo EdgeToEdgePackage listener invokes the
   same method by reflection, so the call stands twice in
   framework source and zero times in app source. The framework
   road sets decorFitsSystemWindows false, both bar colors
   transparent, status contrast enforcement false, navigation
   contrast enforcement from the absent theme attribute at its
   default true, and cutout mode always on Android 11 and higher.
   No app line names, overrides or observes any of it; the app
   inherits the standing and cannot state from its own source
   which bar, scrim or cutout shape a device showed.
4. StatusBar exact: package.json holds five runtime dependencies,
   expo, expo-file-system, expo-status-bar 58.0.6, react and
   react-native 0.88.2. App.tsx imports StatusBar from
   expo-status-bar once and renders it once as style light, with
   hidden, translucent, backgroundColor and barStyle props zero,
   StatusBar.setStyle and setHidden zero, and no second mount in
   any tab. React Native StatusBar is imported as RNStatusBar and
   read once, currentHeight inside the bottom inset formula; it
   is never rendered. The installed expo-status-bar native
   listener hides the status bar only when the theme attribute
   expoStatusBarHidden reads true, and that attribute stands
   nowhere in styles.xml, so no hidden-bar road is armed in
   source.
5. Safe area exact: SafeAreaView, useSafeAreaInsets and
   SafeAreaProvider count zero across App.tsx, index.ts and src;
   react-native-safe-area-context stands in neither package.json
   nor node_modules, and the React Native core SafeAreaView is
   never imported. No insets hook, provider, context or listener
   exists in JavaScript, so no component can read a status,
   navigation, cutout, gesture or IME inset value at runtime;
   every clearance below is a fixed constant or one height
   subtraction, named exact and never a live inset.
6. Top clearance exact: the shell root is flex 1 on the bg color,
   the one vertical ScrollView carries contentContainerStyle
   styles.content with padding 20, paddingTop 56 and
   paddingBottom 36, and no contentInset,
   contentInsetAdjustmentBehavior,
   automaticallyAdjustContentInsets or
   automaticallyAdjustKeyboardInsets stands anywhere. The 56 top
   constant is the whole status bar and cutout clearance for
   every tab, hero included; it never reads
   RNStatusBar.currentHeight for the top, never branches on
   Platform.OS for the top, and no header component adds its own
   top inset. A taller status bar, a deeper cutout or a caption
   bar eats into that fixed 56 in silence, and a shorter one
   leaves dead space; source cannot settle either.
7. Bottom and tab bar exact: BOTTOM_INSET is computed once at
   module load, Platform.OS android once in the whole app, as the
   greater of 48 and Dimensions screen height minus window height
   minus RNStatusBar.currentHeight, or 18 off Android;
   Dimensions.get stands twice, screen and window,
   useWindowDimensions zero and no Dimensions change listener.
   The tab bar is a sibling below the ScrollView with paddingTop
   8, paddingHorizontal 6 and paddingBottom BOTTOM_INSET; tab
   buttons stand minHeight 48 with paddingVertical 8. The 48
   floor is the three-button navigation height named in the shell
   comment; gesture navigation, a taller bar, split screen, fold
   posture or a rotation the portrait lock refuses all read the
   same module-load number, and the home indicator clearance is
   that constant, never a measured inset.
8. Keyboard and IME exact: windowSoftInputMode adjustResize
   stands once in the manifest; KeyboardAvoidingView,
   keyboardVerticalOffset and ime padding count zero, the one
   ScrollView sets keyboardShouldPersistTaps handled and
   keyboardDismissMode on-drag, and 25 TextInput sites stand
   across the tabs with the Finder inline. The tab bar sits
   outside the ScrollView, so an open keyboard resizes the window
   against a fixed bottom inset computed before the keyboard
   existed; no source line names whether the focused field, the
   Finder results or the tab bar stays clear of the IME, and no
   inset animation road stands.
9. Cutout, gesture and immersive exact: orientation portrait
   stands in app.json and screenOrientation portrait in the
   manifest, so landscape cutout standing is locked out in source
   and unproven if a large-screen device overrides it.
   layoutInDisplayCutoutMode, shortEdges, always and never as app
   values count zero; the framework always mode above is
   inherited, never chosen. Fullscreen, immersive, hide and show
   of bars, systemGestureExclusionRects, gesture and exclusion
   count zero across App.tsx and src; no horizontal ScrollView,
   carousel or pager stands, and no edge-adjacent control names a
   gesture inset or an exclusion rect.
10. Contrast and theme exact: userInterfaceStyle dark stands once
   in app.json, the theme parent is DayNight, the StatusBar style
   is light, and both bar colors are transparent over the root bg
   #05050D at the top and bgRaised #0D0A1F behind the tab bar.
   Known contrast failures stand beside the bars, measured on
   card #16102B: indigo #5E35B1 at 2.29 to 1, magentaDeep #C51162
   at 3.18 to 1 and the line border #3A2C66 at 1.52 to 1;
   transparent bars over scrolling nebula and aurora gradient
   bands put system icons over those same families with no scrim
   named in app source. enforceNavigationBarContrast is absent,
   so the framework default true and its three-button scrim are
   inherited, while status contrast enforcement is set false by
   the framework road; the splash background #FFFFFF in
   colors.xml against the #05050D app splash is a launch flash
   question no source line settles.
11. Deep link, Finder and labels exact: edge, insets, inset,
   status, navigation, bar, cutout, notch, fullscreen, immersive,
   contrast, theme, status-bar, navigation-bar and safe-area deep
   routes all parse null, fifteen exact, while home, more, market
   and surface/settings resolve exact. Finder inset, status,
   navigation, bar, cutout, notch, fullscreen, immersive,
   contrast, safe and area searches land no door, eleven exact;
   edge lands enet-ledger, quiz and streak-sync, false positives
   on ledger and streak wording, named exact and never an edge
   door. 278 accessibilityLabel sites in the tsx sources name no
   status bar, navigation bar, system bar, inset, cutout, notch,
   fullscreen, immersive or edge-to-edge state.
12. Resize and state exact: configChanges names orientation,
   screenSize, screenLayout, smallestScreenSize and uiMode, so
   the activity survives those changes without recreation, while
   BOTTOM_INSET, the 56 top constant and the 36 bottom content
   constant never recompute. No inset value is stored, logged,
   spoken or restored; scroll position, Finder query, focused
   field and tab standing carry no bar or cutout guard. A fold,
   split window, caption bar, font scale change or navigation
   mode switch mid-session meets constants computed for another
   window, and the first evidence either way is a device run this
   lane did not make.

## Roads held apart, never one

The platform enforcement road, the framework flag road, the theme
color road, the Expo StatusBar road, the fixed padding road, the
height subtraction road, the safe-area dependency road and the
opt-out road are eight different roads. Derived target 36 enforces
edge-to-edge on Android 15 and higher whether the app names it or
not; edgeToEdgeEnabled true in gradle.properties and the framework
flag agree today, and neither one pads a single control. Transparent
bar colors draw the background behind the bars and say nothing about
whether text, tabs or fields stay clear. Style light colors the
status icons and hides nothing. The 56 top constant and the 48 floor
bottom constant are layout guesses with exact values and no live
reading; a safe-area provider would replace the guess with a
measurement and is a dependency pick, never a rename.
windowOptOutEdgeToEdgeEnforcement is disabled at target 36 on
Android 16 and buys time only on Android 15, so granting it grants
no Android 16 standing. Cutout always, gesture insets, IME insets
and caption bar insets are separate picks; portrait lock settles
none of them on a device that overrides orientation. allowBackup
itself and the four retention calls stay pending beside every road
here, none pre-selected.

## Risk rows exact, ten

1. Content under bars: at derived target 36 the window draws
   behind both bars on Android 15 and higher, and the only
   clearances are the fixed 56 top, 36 bottom content and 48
   floor tab constants; a taller status bar, caption bar or
   navigation bar puts hero type, first cards or tab labels under
   system icons with no inset reading to catch it.
2. Contrast interaction: transparent bars over scrolling gradient
   bands meet known failures on card, indigo 2.29 to 1,
   magentaDeep 3.18 to 1 and border 1.52 to 1; light status icons
   over a bright band and navigation icons over the tab bar gold
   border are legibility questions source cannot settle, and the
   inherited three-button scrim is the only protection named
   anywhere.
3. Keyboard overlap: adjustResize with no KeyboardAvoidingView,
   no IME inset and a module-load bottom constant leaves the
   focused field, Finder results and tab bar standing against the
   keyboard unnamed; the first field near the bottom of a long
   tab is where the overlap shows.
4. Tab bar and home indicator: the 48 floor over-pads gesture
   navigation and may under-pad a taller three-button bar, a
   caption bar or split screen; tab targets at minHeight 48
   sitting inside the system gesture area invite home and back
   gestures where a tap was meant, and no exclusion rect stands.
5. Cutout landscape: portrait is locked in app and manifest, the
   framework cutout mode is always, and no cutout inset is read;
   a large-screen or foldable device that overrides orientation,
   or a corner cutout in portrait, draws content into the camera
   area against the fixed 56.
6. Opt-out debt: adding windowOptOutEdgeToEdgeEnforcement now
   would work on Android 15, fail silent on Android 16 at target
   36, and mask the inset work until the device mix turns; the
   debt reads as a fix in every test that runs on the older
   device.
7. Stale constants: BOTTOM_INSET computes once at module load
   with no Dimensions listener; navigation mode switches, fold
   posture, split windows and font scale changes mid-session keep
   the first window numbers, and configChanges survival means no
   recreation recomputes them.
8. Splash flash: colors.xml splashscreen_background #FFFFFF
   against the #05050D splash and dark root is a white launch
   frame candidate, and the splash theme carries no bar color,
   light bar or contrast item of its own; the handoff to AppTheme
   in MainActivity is source, never a seen launch.
9. Framework inheritance trap: the flag, decorFits, bar colors,
   contrast defaults and cutout mode all arrive from installed
   framework source, twice called and never app-named; an RN or
   Expo upgrade can move any default and this tree would change
   standing with no diff in app source to review.
10. Claim trap: edge-to-edge ready, inset safe, cutout safe,
   immersive and Android 15 or 16 display compliance are all
   unproven on a device; the AEP edge bar is a program guideline,
   not a Play deadline, and any store, support or listing line
   claiming clear bars today would outrun the evidence log below.

## Edge checks exact, ten, none run this lane

1. Cold start on Home in gesture and three-button navigation on
   Android 15 and 16 devices, recording status icons, hero type
   and first card against the 56 top constant exact.
2. Tab bar standing in gesture and three-button modes, recording
   tab labels, tap targets and home indicator clearance against
   the 48 floor exact, then switch navigation mode mid-session
   and record again.
3. Scroll every tab to top and bottom, recording content under
   both bars, last card clearance against the 36 bottom constant
   and gradient bands behind system icons.
4. Keyboard up in the Finder and in a bottom E School field,
   recording focused field, results and tab bar against the IME,
   query typed and empty.
5. Cutout device in portrait, then any large-screen or fold
   posture that overrides orientation, recording camera area
   against hero and tab bar exact.
6. Split screen and resized window, recording top and bottom
   constants, caption bar standing and whether BOTTOM_INSET
   recomputes or stands stale.
7. Launch from cold and warm, recording splash background, bar
   colors and icon style through the splash to AppTheme handoff,
   frame by frame where a flash stands.
8. TalkBack on, swipe order at the top card and tab bar with bars
   visible, recording spoken outcome and whether any label names
   bar or inset state.
9. Rebuilt build merged manifest and theme read direct for target
   SDK, opt-out absence, bar colors and contrast items, beside
   the framework flag behavior observed in checks 1 and 2.
10. Rewards tab absent, no rewards request made, and bar standing
   identical with the flag-hidden build, so no inset road leaks a
   hidden surface.

## Evidence log exact, twelve rows, all empty

1. Android 15 gesture navigation bar clearance: empty.
2. Android 16 target 36 enforced edge standing: empty.
3. Three-button navigation scrim and tab clearance: empty.
4. Status icons over gradient bands legibility: empty.
5. Keyboard and IME overlap in Finder and fields: empty.
6. Cutout portrait and overridden landscape standing: empty.
7. Split screen, fold and caption bar constants: empty.
8. Navigation mode switch mid-session recompute: empty.
9. Splash background and bar handoff frames: empty.
10. TalkBack bar and inset spoken standing: empty.
11. Merged manifest, theme and target read on rebuilt build:
   empty.
12. Rewards absence under edge checks: empty.

## Copyable pick lines held, twenty-two, none pre-selected

Opt-out attribute: [absent, enforced standing / windowOptOutEdgeToEdgeEnforcement true for Android 15 only]
Inset road: [fixed constants stand / react-native-safe-area-context provider / native WindowInsets listener]
Top clearance: [paddingTop 56 stands / live status and cutout inset / named scrim behind status bar]
Bottom clearance: [48 floor height subtraction stands / live navigation inset / gesture and button values apart]
Tab bar padding: [BOTTOM_INSET stands / inset plus named minimum / home indicator value apart]
StatusBar road: [Expo style light only / hidden on named surfaces / translucent named]
Bar colors: [transparent both stand / named scrim colors / contrast enforcement false]
Light bar items: [absent, framework standing / windowLightStatusBar named / windowLightNavigationBar named]
Contrast enforcement: [absent, default true inherited / enforceNavigationBarContrast false / true named in theme]
Cutout mode: [framework always inherited / shortEdges named / never named]
Keyboard road: [adjustResize only / KeyboardAvoidingView / IME inset padding]
Gesture rects: [none / exclusion rects for named edge controls / no edge-adjacent controls]
Immersive road: [bars always visible / hide on named surfaces / fullscreen named]
Splash standing: [white splashscreen_background stands / dark splash background / bar items on splash theme]
Resize road: [module-load constants stand / Dimensions listener recompute / live insets on every change]
Contrast repairs: [known ratios stand / indigo magentaDeep border raised / scrim first]
Spoken bar labels: [none / label every bar-affected state]
AEP guideline: [not enrolled, no claim / enroll and meet edge-to-edge bar]
Framework watch: [stay on React Native 0.88.2 shape / re-read flag defaults on every RN or Expo upgrade]
Device matrix: [Android 15 and 16 gesture and button / named narrower matrix]
AllowBackup itself: [still pending beside this packet, none pre-selected]
Retention calls: [four calls still pending, none pre-selected]

## Built, proposed, gated

Built: derived target 36 with edgeToEdgeEnabled true, transparent
status and navigation bar colors in AppTheme, the splash theme
handoff in MainActivity, Expo StatusBar style light mounted once,
the fixed 56 top and 36 bottom content constants, the 48 floor
BOTTOM_INSET height subtraction under the tab bar, adjustResize with
one ScrollView, portrait lock, and the Finder, deep link and label
standings exactly as censused. Proposed: nothing in this lane; every
road above is a pick line, not a plan. Gated: the opt-out attribute,
any safe-area dependency, any native insets listener, any padding
change, any bar color, light bar or contrast item, any cutout,
keyboard, gesture or immersive road, any splash change, any contrast
repair, the AEP bar, allowBackup itself and the four retention
calls, all held for Aerick with none pre-selected, version 1.1.7
(versionCode 9), READY, NOT BUMPED, zero bundle bytes, C1 to C5
uncut, Hermes S104 verifies the census on the rebuilt build before
any edge claim stands.
