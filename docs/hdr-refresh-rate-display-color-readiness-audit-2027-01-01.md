# HDR, refresh rate and display color readiness audit packet (Jan 1, 2027; Lane 4f5, 1.1.7 source, not published)

Scope: HDR whole as one family, window color mode, COLOR_MODE_HDR and
COLOR_MODE_WIDE_COLOR_GAMUT, android:colorMode in the manifest,
setColorMode in native code, wide gamut and Display P3 color, sRGB
standing, color space naming, HDR10, HLG and PQ transfer roads, Ultra
HDR gain map images, tone mapping, refresh rate whole beside it,
preferredDisplayModeId, preferredRefreshRate, frame rate category,
setFrameRate on window, surface and view, adaptive refresh rate and
variable refresh rate standing, 60, 90 and 120 Hz claims, Choreographer
and frame callback roads, vsync, jank and dropped frame measurement,
Reanimated frame processors, brightness and dimming beside that,
screenBrightness, windowBrightness, FLAG_KEEP_SCREEN_ON, wake lock
relation, always-on and ambient display, image color profiles and bit
depth, gradient banding roads, the gold palette exact, contrast known
failures, and the Finder, deep link and label surfaces exact, measured
in source before any dependency, manifest, theme, layout, behavior,
account, server, spend or device claim. Shell (App.tsx, 15,346 bytes)
and Rewards untouched, flag-hidden and absent from every draft. Version
1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51 catalogued and 50
visible (Rewards flag-hidden). Prior check exact: docs holds display
theme typography font scaling motion, edge-to-edge system bars, splash
screen launch, launcher icon (Lane 4f2), media image audio video
rendering, accessibility inclusive design, battery power thermal,
performance startup memory, audio focus (Lane 4f3) and drag drop stylus
pointer input (Lane 4f4), but no prior packet takes HDR, refresh rate
and display color mechanism itself whole, so this packet takes that
family and cross-references those lanes, never redoing the theme census
or the contrast census. Every Lane 4ah to 4f4 pick, allowBackup itself
and the four retention calls still pending, none pre-selected. Baseline
first, file-loss named exact: staging workspace/tmp/hub-4f4 stood at 248
files hash-matched file by file against the main tree with zero
clobbered or missing files restored, recovery zip
workspace/tmp/hub-4f4-recovery.zip at 286 entries, 6,201,125 bytes,
SHA-256
58538143a156cddb33265637bd6eea6b476e4335bf85d9c70824c1220a59ee44,
testzip clean, and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4f4-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified direct
by count, size and digest before this packet. Logic 2,396 PASS
enumerated and rewards 31 plus 8 re-enumerated, typecheck clean, Hermes
S1 to S108, Finder 51 catalogued and 50 visible, App.tsx 15,346 bytes,
before this packet. Restore check first in the exec-created writer, and
restore-check, write and verify ran as one act. No publish, Console
entry, dependency, manifest, theme, layout, permission, behavior,
account, server, spend, signing, version bump or device run in this
lane. This packet audits readiness and holds every move for Aerick, the
unrequested color mode and the unmeasured refresh road first among them.

Official sources, read Jan 1, 2027: Android Developers, Window API
reference, https://developer.android.com/reference/android/view/Window?authuser=8
Android Developers, Optimize refresh rates,
https://developer.android.com/games/optimize/display-refresh-rate-change
Android Open Source Project, Multiple refresh rate,
https://source.android.com/docs/core/graphics/multiple-refresh-rate
Android Developers, Android excellent experiences, delightful,
https://developer.android.com/quality/excellent/delightful?authuser=1&auto_signin=false
Re-read them against the actual build, the Play Console project in hand
and the device in hand before any display call; the platform wording
that day governs over this packet, and no deadline, quota, limit or rule
stands here that a source above does not state. Color facts used:
Window.getColorMode returns one of COLOR_MODE_DEFAULT,
COLOR_MODE_WIDE_COLOR_GAMUT or COLOR_MODE_HDR; setColorMode sets the
requested mode, the request is not guaranteed to be honored, a wide
gamut request may not land depending on device and display support, and
isWideColorGamut tells whether the window is currently in wide gamut
mode; the mode does not impact SurfaceViews or SurfaceControls, which
carry their own color mode and HDR parameters. Refresh facts used:
Android 11 adds multiple refresh rate support with SDK and NDK frame
rate APIs; apps can set preferredDisplayModeId as a preferred display
config, DisplayManager sets policy and SurfaceFlinger picks the rate
from active layers, so a request is a vote and never a guarantee;
Android 15 sets a default 60 Hz refresh rate for games to optimize
power, higher rates such as 120 FPS must be explicitly requested with
the Frame Rate API or Swappy, Display.getSupportedModes tells whether
90 Hz, 120 Hz or another rate exists at all, and the system may still
limit the rate for battery or temperature. Ultra HDR facts used: the
excellent experiences guide names Ultra HDR as storing more information
about the intensity of light for detailed highlights, shadows and
intense colors, a delightful-tier road and never a floor in this tree.
AEP standing exact: no AEP HDR, refresh rate or display color guideline
stood in the AEP guideline search read this lane, the delightful Ultra
HDR line is a quality guide and not an AEP enrollment, and no enrollment
stands in this tree, so that line stands as a pick floor, never a
present failure claim. Whether a named panel honors wide gamut, lifts
HDR headroom, holds 90 or 120 Hz through a scroll, bands the gold ramp,
or dims under battery saver is device evidence owed, and nothing in
this packet claims a display outcome it has not seen.

## Census exact, twelve rows

1. SDK, config and manifest exact: android/app/build.gradle reads
   compileSdk, minSdkVersion and targetSdkVersion from rootProject.ext
   with no literal values in the app tree; the installed React Native
   0.88.2 version catalog derives compileSdk 37, targetSdk 36 and minSdk
   24, so the API 26 wide gamut window road, the API 30 frame rate road
   and the Android 14 Ultra HDR road each cover only part of the
   supported range, as platform standing and never app code. app.json
   carries name The E Network, slug e-network-hub, version 1.1.7,
   orientation portrait, userInterfaceStyle dark once, scheme
   enetworkhub, android package com.thenetwork.hub, versionCode 9,
   splash backgroundColor #05050D, adaptive icon backgroundColor
   #05050D and blockedPermissions READ_EXTERNAL_STORAGE and
   WRITE_EXTERNAL_STORAGE exact; permissions counts zero, plugins
   stands absent, and no color, HDR, refresh, brightness or display
   config stands anywhere in app.json, with no app.config file in the
   tree. The single manifest declares INTERNET once, VIBRATE once, and
   the two legacy storage permissions each once with tools node remove;
   android:colorMode counts zero, uses-feature counts zero, no service
   or receiver element stands, the two intent filters stand launcher
   and the enetworkhub scheme exact, queries names https VIEW exact,
   portrait orientation stands on the activity, configChanges carries
   uiMode among its eight values, and allowBackup true stands retained
   undecided.

2. Window color mode native exact: MainActivity.kt carries setTheme
   before super.onCreate, createReactActivityDelegate and
   invokeDefaultOnBackPressed exact, and MainApplication.kt carries the
   React Native load road exact. colorMode counts zero in both files,
   the manifest, styles.xml and colors.xml, COLOR_MODE_HDR counts zero,
   COLOR_MODE_WIDE_COLOR_GAMUT counts zero, COLOR_MODE_DEFAULT counts
   zero, setColorMode counts zero, getColorMode counts zero,
   isWideColorGamut counts zero, isWideColorGamutEnabled counts zero,
   android:colorMode counts zero, and no window color request, read or
   override stands in app native code, the manifest, app.json or the
   gradle files. The window therefore asks for no HDR and no wide gamut
   in source; what the framework delegate does with that silence is row
   12 exact, and whether a named panel renders the gold ramp in sRGB or
   a wider space is device evidence owed.

3. JavaScript color and gold palette exact: the five runtime
   dependencies stand expo, expo-file-system, expo-status-bar, react and
   react-native, and expo-brightness, expo-keep-awake,
   react-native-reanimated and every color, HDR or display package
   counts zero in package.json, package-lock.json and node_modules
   alike. Across App.tsx, index.ts and src, colorMode counts zero,
   COLOR_MODE counts zero, wide gamut and wideColorGamut count zero,
   Display P3 and displayP3 count zero, sRGB counts zero, color space
   and colorSpace count zero, gamut counts zero as a word, HDR counts
   zero as a word with hdr standing seven times inside withdraw and
   withdrawal wording, false positives exact, HDR10, HLG and PQ count
   zero each, ultra HDR and ultraHdr count zero, gain map and gainMap
   count zero, and tone mapping and toneMapping count zero. The palette
   stands in src/design/tokens.ts exact: gold #FFC400, goldBright
   #FFE082, goldDeep #FF8F00, emerald #00E676, emeraldDeep #00B248,
   cyan #00E5FF, indigo #5E35B1, indigoDeep #1A1033, violet #B388FF,
   magenta #FF4081, magentaDeep #C51162, bg #05050D, bgRaised #0D0A1F,
   card #16102B, cardRaised #1E1640, text #FFF8E1, muted #D8CFF2, ink
   #17102E and line #3A2C66, nineteen tokens, every one an eight-bit hex
   triple with no color space named beside it. Gold word stands 242
   times and color word 531 times as token, prop and copy wording,
   never a color space claim.

4. Gradient and banding roads exact: gradients stand six named stop
   sets exact, sovereign #FF8F00 to #FFC400 to #FFE082 to #00E676,
   aurora, nebula, lagoon, ember and dusk, each stop an eight-bit hex
   triple. gradientBands interpolates stops into sixteen bands by
   default, n equals 16, rounding each channel to a whole rgb triple,
   cached by stops and count with a 32 entry cap; GradientStrip renders
   those bands as sixteen flex Views in a row, twelve GradientStrip
   sites across hero rule, card crowns, section rules and pill crowns,
   heights 3 to 5. banding counts zero as a word, dither counts zero,
   and no gradient library, mesh gradient, shader or blur road stands
   in source. Sixteen flat bands over a 3 to 5 unit strip is the whole
   ramp a user sees; whether the steps read smooth, banded or washed on
   a wide gamut panel, a dim panel or a battery saver panel is device
   evidence owed, and the sovereign gold ramp is the first surface to
   judge.

5. Image color exact: bundled art stands icon.png 1024 by 1024 eight-bit
   RGB PNG with no iCCP, gAMA, sRGB or cHRM chunk and no ICC profile,
   hero-network.jpg and hero-eschool.jpg each 1080 by 608 eight-bit
   three-component baseline JPEG with JFIF header only, no ICC profile
   and no EXIF, sixteen emoji PNGs 128 by 128 RGBA with no ICC profile,
   splash logo PNGs five densities RGBA eight-bit, and launcher WebP
   files five densities with the xxxhdpi foreground 432 by 432 RGBA.
   Staged hero WebP candidates stand hero-network 93,560 bytes and
   hero-eschool 106,642 bytes, VP8 lossy, no ICCP chunk, no EXIF chunk,
   manifest status staged-not-swapped, gate on-device visual check, so
   the shipped heroes stay the JPEGs. colorProfile counts zero, ICC
   stands three times inside ICCID negation copy, false positive exact,
   bitDepth counts zero, gain map counts zero, and no Ultra HDR, HDR10,
   ten-bit or wide gamut asset stands in assets or res. Image and
   ImageBackground sites stand hero banner, emblem and emoji rows with
   resizeMode cover or contain exact; expo.webp.enabled true and
   expo.webp.animated false stand in gradle.properties, a decode road
   and never a color claim.

6. Refresh rate exact: preferredDisplayModeId counts zero in app native
   and JavaScript sources, preferredRefreshRate counts zero,
   frameRateCategory and FRAME_RATE_CATEGORY count zero, setFrameRate
   counts zero, setRequestedFrameRate counts zero,
   getSupportedModes counts zero, supportedModes counts zero, ARR
   stands nine times inside ARRAY and CARRIER wording, false positives
   exact, VRR counts zero, and 60Hz, 90Hz, 120Hz and the spaced forms
   count zero each, so no refresh claim stands in copy, config or code.
   refreshRate and refresh rate count zero, frame word stands twice as
   House Builder Frame cosmetic wording, false positive exact, and
   display word stands ten times as layout wording. No app road asks
   the panel for any rate, reads the current rate, or names a target;
   the rate a scroll rides today is platform and framework standing,
   row 12 exact, and whether it holds 60, 90 or 120 on a named device
   is device evidence owed.

7. Frame, animation and jank exact: Choreographer counts zero in app
   source, frame callback counts zero, requestAnimationFrame counts
   zero, vsync and VSync count zero, jank counts zero, dropped frame
   counts zero, Reanimated and reanimated count zero, frame processor
   counts zero and useFrameCallback counts zero, verified zero in
   package, lockfile and node_modules alike. The one animation road
   stands the anchor pulse in scrollAnchors, one Animated.timing with
   useNativeDriver true, delay 380 ms, duration 1500 ms, two pulses,
   peak opacity 0.95, static outline on reduce motion exact. The one
   ScrollView carries scrollEventThrottle 64 and a RefreshControl pull
   road; refresh word stands 68 times as data refresh wording, market
   auto-refresh 60,000 ms, news 300,000 ms, a five second checker
   interval in LivePanels, false positives exact and never a display
   rate. No frame time, slow frame, frozen frame or jank measurement
   stands in app source; smoothness today is unmeasured, and the Hermes
   packet is the only frame road named.

8. Brightness, dimming and keep-on exact: screenBrightness counts zero
   in app native and JavaScript sources, windowBrightness counts zero,
   FLAG_KEEP_SCREEN_ON counts zero, keepScreenOn counts zero, wake lock
   and WakeLock count zero, brightness counts zero as a word, dim
   stands once inside a longer word and zero times as a word, always-on
   and alwaysOn count zero, ambient display and ambientDisplay count
   zero, expo-brightness and expo-keep-awake count zero, and keepAwake
   and activateKeepAwake count zero. WAKE_LOCK permission counts zero in
   the manifest; INTERNET and VIBRATE stand alone. No app road raises,
   lowers, reads or holds brightness, keeps the screen on through a
   briefing, game or song layer, or answers an always-on surface; the
   panel dims, sleeps and wakes on system standing alone, and whether
   a long E School session times out mid-play on a named device is
   device evidence owed.

9. Contrast and opacity dimming exact: measured pairs on card #16102B
   stand text 17.29, muted 12.36, goldBright 14.20, cyan 11.94, gold
   11.50, emerald 11.01, goldDeep 8.03, violet 6.90 and magenta 5.51,
   each passing, and the known failures stand named unfixed, indigo
   #5E35B1 at 2.29, magentaDeep #C51162 at 3.18 and line border #3A2C66
   at 1.52, inherited from the display and accessibility packets and
   re-derived direct this lane. Ink on gold stands 11.43. Opacity roads
   dim toward the card exact: pressed pill 0.75, disabled pill 0.5,
   sparkline bars 0.45 to 1.0, hero scrim rgba(5,5,13,0.30) over art,
   card surface rgba(22,16,43,0.92), chip rgba(30,22,64,0.85), thirteen
   rgba sites in all, shadow word 31 times, elevation 10 times and glow
   12 times as the colored shadow road. A wider gamut, an HDR headroom
   lift or a system dim each moves these pairs in a direction source
   cannot settle; the three failures fail first under every one.

10. Display surfaces and settings exact: StatusBar style light stands
    once in App through expo-status-bar, RNStatusBar currentHeight
    feeds the bottom inset exact, styles.xml carries transparent
    statusBarColor and navigationBarColor on AppTheme, colors.xml
    carries splashscreen_background #FFFFFF, iconBackground #050505 and
    colorPrimary #023c69 exact, against app.json splash #05050D, so a
    white splash corner and a near-black icon ground stand named from
    the splash and launcher packets, never fixed here. HeroBanner rides
    hero art under the 0.30 scrim with goldBright title, emerald tagline
    and text sub exact. Settings stand four toggles exact,
    confirmDestructive, largeText, reduceMotion and showOnboarding,
    with no HDR, refresh, brightness, gamut, dim or display field, and
    useColorScheme, Appearance and colorScheme count zero, dark word
    stands twice and userInterfaceStyle dark once. No app road lets
    Aerick or a user arm HDR, pick a refresh rate, hold brightness, or
    name a display preference; every standing rides platform and
    framework defaults, unnamed in source.

11. Deep link, Finder and labels exact: hdr, refresh, brightness, color,
    gamut, frame, vsync, dim, display and theme deep routes all parse
    null, ten exact, while home, more and market resolve exact and
    surface/settings resolves exact. Finder brightness, color, gamut,
    frame, vsync, dim, display, screen, theme, dark, light, contrast,
    palette, gradient, tone, ultra, wide, rate, hz, 120, smooth,
    animation, glow and shadow searches land no door, twenty-four exact;
    hdr lands esc-crafting on withdraw substring, refresh lands
    live-market on refreshes wording, gold lands briefings on gold
    standard keywords, motion lands settings on reduce motion keywords,
    and hero lands profiles on hero keyword, false positives named exact
    and never a display door. 278 accessibilityLabel sites in the tsx
    sources name no HDR, brightness, gamut, vsync, refresh rate, dim or
    display state; color stands on label lines only as borderColor prop
    wording, false positive exact.

12. Framework and program standing exact: installed expo is 58.1.4,
    react-native is 0.88.2, expo-modules-core is 58.2.3 and the five
    runtime dependencies stand expo, expo-file-system, expo-status-bar,
    react and react-native, with no brightness, keep-awake, reanimated
    or display package in package, lockfile or node_modules. Installed
    React Native ReactActivityDelegate read direct sets
    COLOR_MODE_WIDE_COLOR_GAMUT on API 26 and higher only when
    isWideColorGamutEnabled returns true, and that method returns false
    by default; the Expo ReactActivityDelegateWrapper mirrors the same
    gate and asks the wrapped delegate, and MainActivity overrides
    neither, so wide gamut stands off by framework default and HDR
    stands unrequested beside it. Installed React Native carries
    Choreographer frame roads in ReactChoreographer, TimingModule,
    NativeAnimatedModule and FabricUIManager, and a dev-only
    FrameTimingsObserver reading display refreshRate with a 60 fallback,
    none of it app-named. No preferredDisplayModeId,
    preferredRefreshRate, setFrameRate or frame rate category road
    stands in the installed delegate paths read this lane. The
    delightful Ultra HDR line stands as a pick floor, no AEP display
    guideline or enrollment stands, and an upgrade can flip the gamut
    default, the frame road or the image decode with no diff in app
    source to review.

## Roads held apart, never one

The window color mode road, the wide gamut road, the HDR headroom road,
the Ultra HDR gain map road, the refresh rate vote road, the frame
pacing road, the brightness road, the keep-screen-on road, the gradient
band road and the contrast road are ten different roads. Wide gamut
without HDR widens color and lifts no highlight; HDR mode without gain
map art or extended-range color lifts nothing the hub draws; a gain map
hero without an HDR window shows its SDR base and settles nothing about
the gold ramp. A refresh vote without frame pacing asks for 120 and
still janks; frame pacing without a vote paces clean at whatever rate
the panel chose. Brightness hold without keep-on still sleeps, and
keep-on without a brightness call holds a dim screen awake at battery
cost. Sixteen gradient bands band or wash on their own road, and the
three contrast failures fail under every display road until a token
pick moves them. allowBackup itself and the four retention calls stay
pending beside every road here, none pre-selected.

## Risk rows exact, ten

1. Gradient banding: sixteen flat bands carry every crown, rule and pill
   ramp, sovereign gold first; on a wide gamut or high brightness panel
   the steps can read as stripes where a smooth ramp was meant, with no
   dither, shader or mesh road in source to copy.

2. Washed gold: gold #FFC400, goldBright #FFE082 and goldDeep #FF8F00
   stand as eight-bit triples with no color space named; a panel that
   maps them wide, lifts HDR headroom, or dims for battery can wash the
   Midas ramp pale or push it orange, and no device read names which.

3. Refresh jank: no refresh vote, frame pacing road or jank measurement
   stands, the one ScrollView carries throttle 64 and the anchor pulse
   rides native driver timing; a 120 Hz panel can still stutter on lazy
   tab mount, and a 60 Hz cap can hide it, with nothing measured either
   way.

4. Brightness battery: the first future brightness hold or keep-on road
   trades panel power for session length on every briefing, game and
   song surface; shipped without a timeout, a battery saver answer and
   a spoken state, it drains the exact users the dark palette serves.

5. Claim trap: gold standard keywords, hero art, glow shadows and a dark
   palette read like HDR, wide gamut and high refresh surfaces to a
   store or support reader, while every one answers SDR, unrequested
   and unmeasured; any listing claiming HDR, 120 Hz, adaptive refresh
   or always-on today would outrun the evidence log below.

6. Contrast under dim: indigo 2.29, magentaDeep 3.18 and line 1.52 fail
   on card today, pressed 0.75 and disabled 0.5 opacity dim further, and
   a system dim, battery saver or outdoor glare road pushes each pair
   lower first, with no high-contrast or brightness answer in source.

7. HDR headroom wash: arming COLOR_MODE_HDR or shipping gain map heroes
   without re-judging scrim, text shadow and card opacity can lift art
   over type, flatten the 0.30 scrim, and move every measured pair, the
   failures first, on panels that honor the request and not on panels
   that refuse it.

8. Splash color split: splashscreen_background #FFFFFF stands against
   app.json splash #05050D and iconBackground #050505, so first frame
   can flash white into a near-black hub; a brighter panel or HDR lift
   makes the split louder, and the fix rides the splash packet picks,
   never this lane.

9. Label silence: 278 labels name no HDR, brightness, gamut, refresh or
   dim state, and settings carry no display field; a TalkBack user
   hears no display standing, and the first future display toggle
   without spoken state splits sighted and spoken roads.

10. Framework inheritance trap: wide gamut off by delegate default,
    Choreographer pacing, dev frame timing with a 60 fallback, WebP
    decode and status bar standing all arrive from installed framework
    source, never app-named; an upgrade can move them with no app source
    diff to review, and the delightful Ultra HDR line hides how much
    standing is inherited.

## Display checks exact, ten, none run this lane

1. Gold ramp, crowns, rules and pill gradients on a wide gamut panel and
   an sRGB panel, recording banding, wash and step standing exact.

2. Hero art, emblem, emoji and splash first frame at low, mid and full
   brightness, recording scrim, type and white corner standing exact.

3. Scroll, tab mount, anchor pulse and refresh pull on 60, 90 and 120 Hz
   panels, recording rate held, jank and dropped frame standing exact.

4. Long E School, briefing and song layer sessions with system timeout,
   recording dim, sleep and wake standing exact.

5. Battery saver, outdoor brightness and always-on surfaces, recording
   contrast pairs, failures first, and label standing exact.

6. Window color mode, wide gamut and HDR headroom read on device through
   platform tooling, recording requested against honored standing exact.

7. Staged WebP heroes against shipped JPEG heroes under scrim and type,
   recording color, banding and sharpness standing exact.

8. Finder hdr, refresh, gold, motion and brightness searches and the ten
   display deep routes on device, recording doors and false positives
   exact.

9. Settings four toggles and TalkBack order with display state unnamed,
   recording spoken standing exact.

10. Rewards tab absent, no rewards request made, and display standing
    identical with the flag-hidden build, so no display road leaks a
    hidden surface.

## Evidence log exact, twelve rows, all empty

1. Wide gamut against sRGB gold ramp standing: empty.

2. HDR headroom and gain map standing: empty.

3. Gradient banding per panel and brightness: empty.

4. Hero, emblem and splash color standing: empty.

5. Refresh rate held per panel through scroll: empty.

6. Jank and dropped frame standing per tab: empty.

7. Brightness, dim and sleep standing per session: empty.

8. Battery saver and always-on contrast standing: empty.

9. Finder and deep link display doors on device: empty.

10. Spoken display state standing: empty.

11. Merged manifest colorMode standing on rebuilt build: empty.

12. Rewards absence under display checks: empty.

## Copyable pick lines held, twenty-two, none pre-selected

Color mode road: [default stands / wideColorGamut manifest named / COLOR_MODE_HDR named]
Gamut override: [framework false stands / isWideColorGamutEnabled true named / per-surface named]
Color space road: [eight-bit hex unnamed stands / Display P3 tokens named / sRGB named explicit]
HDR art road: [SDR heroes stand / Ultra HDR gain map heroes named / HDR10 art named]
Tone mapping road: [platform stands / tone map named per surface / no HDR verb]
Gradient road: [sixteen bands stand / more bands named / shader or mesh gradient named]
Banding road: [unnamed stands / dither named / banding check gate named]
Refresh vote: [none / preferredRefreshRate named / preferredDisplayModeId named]
Frame rate road: [none / setFrameRate named / frame rate category named]
Rate claim: [no claim stands / 90 Hz named with evidence / 120 Hz named with evidence]
Frame pacing: [framework Choreographer stands / Reanimated named / jank budget named]
Brightness road: [system stands / windowBrightness named / expo-brightness named]
Keep-on road: [none / FLAG_KEEP_SCREEN_ON named per surface / expo-keep-awake named]
Dim road: [system timeout stands / dim warning named / always-on surface named]
Contrast road: [failures named unfixed stand / indigo magentaDeep line fix named / high contrast named]
Splash color road: [white split stands / splash background aligned named / icon ground aligned named]
Image road: [JPEG heroes stand / staged WebP swap named / ICC profiled art named]
Finder door: [no door stands / display door named / brightness door named]
Deep routes: [display routes null stand / display route named]
Spoken display labels: [none / label every HDR, refresh and dim state]
AllowBackup itself: [still pending beside this packet, none pre-selected]
Retention calls: [four calls still pending, none pre-selected]

## Built, proposed, gated

Built: derived target 36 with no colorMode, HDR, refresh or brightness
feature declared, INTERNET and VIBRATE declared with legacy storage
removed, no native or JavaScript color mode, gamut, HDR, gain map, tone
mapping, refresh vote, frame rate, brightness, keep-on or ambient call,
no brightness, keep-awake or reanimated dependency, nineteen eight-bit
palette tokens with gold #FFC400 exact, six gradient stop sets rendered
as sixteen bands, eight-bit unprofiled hero, icon, emoji, splash and
launcher art with staged WebP held unswapped, one native-driver anchor
pulse, one ScrollView at throttle 64, data refresh at 60 and 300
seconds named apart from display rate, contrast failures indigo 2.29,
magentaDeep 3.18 and line 1.52 named unfixed, StatusBar light once,
splash white split named, four settings toggles with no display field,
framework wide gamut off by delegate default inherited unnamed, and the
Finder, deep link and label standings exactly as censused. Proposed:
nothing in this lane; every road above is a pick line, not a plan.
Gated: any colorMode, wide gamut override, color space token, HDR art,
gain map, tone mapping, gradient, banding, refresh vote, frame rate,
rate claim, frame pacing, brightness, keep-on, dim, contrast, splash
color, image swap, Finder or deep route door, the delightful Ultra HDR
bar, allowBackup itself and the four retention calls, all held for
Aerick with none pre-selected, version 1.1.7 (versionCode 9), READY,
NOT BUMPED, zero bundle bytes, C1 to C5 uncut, Hermes S109 verifies the
census on the rebuilt build before any display claim stands.
