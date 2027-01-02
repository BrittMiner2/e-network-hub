# Launcher icon, adaptive icon and themed icon readiness audit packet (Jan 1, 2027; Lane 4f2, 1.1.7 source, not published)

Scope: launcher icon whole as one family, the manifest icon and
roundIcon roads, the adaptive icon foreground, background and
monochrome layers, the themed icon road from Android 13 and the
automatic theming road from Android 16 QPR 2, the legacy and round
mipmap bitmaps under API 26, the Expo icon, adaptiveIcon
foregroundImage, backgroundColor, backgroundImage and
monochromeImage config roads, the web favicon, the notification
icon road, shortcut and widget icons, the splash icon relation,
the in-app E emblem, the Play store icon candidates and the
feature graphic relation, the safe zone geometry and mask crop
risk under circle, squircle, rounded square and teardrop masks,
spoken labels naming an icon state, and the Finder and deep link
doors for every icon word, measured in source and in pixels
before any dependency, manifest, theme, asset, native, layout,
behavior, account, server, spend or device claim. Shell
(App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden and
absent from every draft. Version 1.1.7 (versionCode 9), READY,
NOT BUMPED. Catalog 51 catalogued and 50 visible (Rewards
flag-hidden). Prior check exact: docs holds Android platform
readiness, display theme typography font scaling motion,
store graphics (Lane 4al, which built the 512 candidates and
feature candidates held for Aerick visual pick), widgets app
shortcuts Glance (Lane 4e0, which named the adaptive icon as the
only home-screen surface), edge-to-edge system bars window
insets (Lane 4f0) and splash screen launch experience (Lane
4f1, which flagged the adaptive background #050505, the
unreferenced white ic_launcher_background layer and the icon
serving icon, adaptive foreground, splash and favicon), but no
prior packet takes the launcher, adaptive and themed icon
mechanism itself whole, so this packet takes that family and
cross-references those lanes, never redoing the Lane 4f1 splash
census or the Lane 4al candidate build. Every Lane 4ah to 4f1
pick, allowBackup itself and the four retention calls still
pending, none pre-selected. Baseline first, file-loss named
exact: staging workspace/tmp/hub-4f1 stood at 245 files
hash-matched file by file against the main tree with zero
clobbered or missing files restored, recovery zip
workspace/tmp/hub-4f1-recovery.zip at 283 entries, 6,158,436
bytes, SHA-256
1291018fd059c9ad1fe19cc72aad3218b11b19a11bca596b11f40a26309bb69e,
testzip clean, and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4f1-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified
direct by count, size and digest before this packet. Logic
2,360 PASS enumerated and rewards 31 plus 8 re-enumerated,
typecheck clean, Hermes S1 to S105, Finder 51 catalogued and 50
visible, App.tsx 15,346 bytes, before this packet. Restore
check first in the exec-created writer, and restore-check,
write and verify ran as one act. No publish, Console entry,
dependency, manifest, theme, icon asset, native icon call,
layout, permission, behavior, account, server, spend, signing,
version bump or device run in this lane. This packet audits
readiness and holds every move for Aerick, the missing
monochrome layer and the rings outside the safe zone first
among them.

Official sources, read Jan 1, 2027: Android Developers,
Adaptive icons,
https://developer.android.com/develop/ui/compose/system/icon_design_adaptive
Android Developers, AEP guideline Themed App Icons, last
updated 2026-08-26 UTC,
https://developer.android.com/distribute/aep/aep-req-theme-app-icons
Play Console Help, Add preview assets to showcase your app,
https://support.google.com/googleplay/android-developer/answer/9866151
Re-read them against the actual build, the Play Console project
in hand and the device in hand before any icon call; the
platform wording that day governs over this packet, and no
deadline, quota, limit or rule stands here that a source above
does not state. Platform facts used: an adaptive icon displays
differently by device capability and user theming, primarily on
the launcher and also in shortcuts, Settings, sharing dialogs
and the overview screen; each OEM provides a mask, circle on
one device and squircle on another; the color version takes two
layers, foreground and background, vectors preferred and
bitmaps allowed; all layers size 108 by 108 dp; the 66 by 66
dp safe zone is the area never clipped by a shaped mask; the
logo stands at least 48 by 48 dp and must not exceed 66 by 66
dp; the outer 18 dp on each side is reserved for masking and
visual effects such as parallax or pulsing; layers must carry
clean edges with no masks or background shadows around the
outline. Themed facts used: starting with Android 13, API 33,
users can theme adaptive icons when the setting is enabled and
the launcher supports it, and the system tints the monochrome
layer from the chosen wallpaper and theme; starting with
Android 16 QPR 2, Android automatically themes app icons for
apps that do not provide their own; the home screen shows the
adaptive or standard icon instead when theming is disabled, when
no monochrome layer stands on a device earlier than Android 16
QPR 2, or when the launcher does not support themed icons.
Manifest facts used: adaptive icons are specified with
android:icon, android:roundIcon is optional for launchers that
represent apps with circular icons and such launchers apply a
circular mask to roundIcon; the adaptive definition saves to
res/mipmap-anydpi-v26/ic_launcher.xml with foreground,
background and monochrome inner elements supporting vector and
bitmap images; static shortcut icons can use the adaptive-icon
element and dynamic shortcuts can call
createWithAdaptiveBitmap. AEP facts used: to qualify for the
Apps Experience Program, the launcher icon dynamically adjusts
its tint by including a monochrome drawable layer within the
adaptive icon XML, guideline AEP-TI-GAA, applying to apps that
provide a comparable themed implementation on a non-Android
platform and to all form factors the app is available on, with
no exemptions; AEP is a program guideline and not a Play policy
deadline, and no enrollment stands in this tree. Play facts
used: the store app icon must be provided to publish the store
listing, it does not replace the launcher icon and should be a
higher-fidelity version following the Play icon design
specifications, at 32-bit PNG with alpha, 512 by 512, maximum
1024 KB, with no badges or text suggesting ranking, price or
category; the feature graphic must be provided to publish, at
JPEG or 24-bit PNG with no alpha, 1024 by 500, with prominent
branding similar to the app icon avoided and key elements kept
toward the center away from cutoff zones. Whether any named
launcher shows the rings cropped, the E centered, a tinted
themed mark or an automatic theme on a named device is device
evidence owed, and nothing in this packet claims a mask, a tint
or a spoken outcome it has not seen.

## Census exact, twelve rows

1. SDK and Expo config exact: android/app/build.gradle reads
   compileSdk, minSdkVersion and targetSdkVersion from
   rootProject.ext with no literal values in the app tree; the
   installed React Native 0.88.2 version catalog derives
   compileSdk 37, targetSdk 36 and minSdk 24, so the adaptive
   road covers API 26 and higher in the supported range, the
   legacy bitmap road covers API 24 and 25, the themed road
   opens at API 33, and the automatic theming road opens at
   Android 16 QPR 2. android/gradle.properties carries
   edgeToEdgeEnabled=true once and no icon property. app.json
   carries name The E Network, slug e-network-hub, version
   1.1.7, orientation portrait, userInterfaceStyle dark, scheme
   enetworkhub, icon ./assets/icon.png, android package
   com.thenetwork.hub, versionCode 9, adaptiveIcon
   foregroundImage ./assets/icon.png with backgroundColor
   #05050D, legacy splash image ./assets/icon.png resizeMode
   contain backgroundColor #05050D, and web favicon
   ./assets/icon.png; adaptiveIcon backgroundImage counts zero,
   monochromeImage counts zero, ios icon counts zero,
   notification counts zero, plugins stands absent, so no
   plugin config of any kind is declared in app.json and there
   is no app.config file in the tree. One file, assets/icon.png
   at 1024 by 1024 and 17,222 bytes, serves four named config
   roads at once, app icon, adaptive foregroundImage, legacy
   splash image and web favicon, with no separate foreground,
   monochrome, notification or favicon art anywhere.
2. Manifest icon references exact: the single application
   element carries android:label @string/app_name, android:icon
   @mipmap/ic_launcher once, android:roundIcon
   @mipmap/ic_launcher_round once, android:allowBackup true
   retained undecided, android:theme @style/AppTheme,
   supportsRtl true and enableOnBackInvokedCallback false. The
   single MainActivity carries no android:icon, no roundIcon,
   no label override and no activity-alias stands anywhere, so
   no alternate icon, no per-activity icon and no icon switch
   road exists in source. android:banner counts zero,
   android:logo counts zero, meta-data for shortcuts counts
   zero, and the two intent filters stand launcher and the
   enetworkhub scheme exact. What each launcher picks between
   icon and roundIcon is launcher evidence owed, never a
   source claim.
3. Adaptive icon XML exact: res/mipmap-anydpi-v26 holds exactly
   two files, ic_launcher.xml at 257 bytes and
   ic_launcher_round.xml at 257 bytes, byte for byte the same
   shape, each an adaptive-icon element with background
   @color/iconBackground and foreground
   @mipmap/ic_launcher_foreground, in that order. The
   monochrome element counts zero in both files, monochrome
   counts zero across the manifest, app.json, package.json,
   MainActivity.kt, MainApplication.kt, App.tsx, index.ts and
   src, and no ic_launcher_monochrome file stands in any mipmap
   or drawable directory. No inset element, no vector drawable
   layer and no inline drawable stands in either file; both
   layers ride one color and one bitmap. The themed icon road
   therefore has no app-supplied layer to tint on any API
   level, and the AEP-TI-GAA monochrome line stands unmet in
   source whether or not Aerick ever enrolls.
4. Foreground densities exact: ic_launcher_foreground stands
   in five mipmap densities named .webp while the file magic
   reads PNG in every density, mdpi 108 by 108 at 8,449 bytes,
   hdpi 162 by 162 at 14,214 bytes, xhdpi 216 by 216 at 19,728
   bytes, xxhdpi 324 by 324 at 30,776 bytes and xxxhdpi 432 by
   432 at 41,072 bytes, each RGBA with alpha opaque at every
   pixel, corner pixel 5, 5, 5 and center pixel 255, 196, 0
   gold read direct. The dimensions land exact on the 108 dp
   layer at 1, 1.5, 2, 3 and 4 times, so the layer canvas is
   right and the art inside it is the question. The foreground
   is a full opaque square carrying its own near-black field,
   not a mark on transparency, so the background layer behind
   it shows only where a mask or parallax move exposes an edge
   the opaque foreground does not cover, which is device
   evidence owed.
5. Legacy and round densities exact: ic_launcher stands in
   five densities named .webp with PNG magic, mdpi 48 by 48 at
   2,713 bytes, hdpi 72 by 72 at 4,919 bytes, xhdpi 96 by 96 at
   7,383 bytes, xxhdpi 144 by 144 at 12,401 bytes and xxxhdpi
   192 by 192 at 17,156 bytes, each RGBA fully opaque, corner
   5, 5, 5, center gold. ic_launcher_round stands in the same
   five densities and sizes at 3,029, 5,485, 8,269, 13,750 and
   18,957 bytes, each RGBA with corner alpha 0 and center gold,
   the xxxhdpi round file carrying 8,495 transparent pixels of
   36,864, so the round road is a pre-masked circle cut of the
   same art and the legacy road is the full square. No
   ic_launcher.png legacy file stands anywhere; the legacy
   road rides the .webp-named PNG bitmaps alone, and whether
   every API 24 and 25 launcher and every roundIcon launcher
   renders them as named is device evidence owed.
6. Safe zone geometry exact: assets/icon.png content, pixels
   far from the 5, 5, 5 field, bounds 42, 42 to 982, 982 on
   the 1024 canvas, a 941 pixel mark diameter at 91.9 percent
   of canvas; the gold ring bounds 42 to 982, the emerald ring
   87 to 937 and the violet ring 122 to 902, while the gold E
   itself bounds 373, 298 to 661, 705, at 28.2 percent of
   canvas wide and 39.8 percent tall. Read on the 108 dp
   adaptive canvas, the ring mark spans about 99 dp against
   the 66 dp safe zone and the 72 dp masked viewport, and
   97,236 of 183,044 content pixels, 53.1 percent, sit outside
   the 66 dp safe circle; the xxxhdpi foreground tells the
   same story at 17, 17 to 414, 414 on 432, with 19,745 of
   35,221 content pixels, 56.1 percent, outside the safe
   circle, and the E bounds 158, 126 to 278, 296 inside it.
   The E survives every mask by geometry; all three rings sit
   outside the safe zone by geometry and stand cropped or
   clipped under any mask tighter than the full square, with
   the exact crop per launcher owed as device evidence.
7. Mask shapes exact: circle, squircle, rounded square and
   teardrop masks each cut the 108 dp layers to the OEM shape
   inside the 72 dp viewport, and the ring radii on the 1024
   canvas, gold about 470, emerald about 425 and violet about
   390 pixels from center, all sit beyond the 66 dp safe
   radius of about 313 pixels and beyond the 72 dp viewport
   radius of about 341 pixels at the same scale, so no named
   mask keeps a full ring; a circle mask clips every ring to
   arcs, a squircle and rounded square keep more corner field
   and still cut the rings at the sides, and a teardrop cuts
   one corner deeper than the rest. The near-black field makes
   the crop read as rings running off the edge rather than a
   broken mark, which may be the look Aerick wants, but source
   cannot settle whether it reads intentional or clipped on a
   home screen; that call is Aerick visual pick on device
   evidence, never a source claim. Parallax and pulsing moves
   shift the opaque foreground against the #050505 background
   inside the reserved 18 dp margin, and what edge shows in
   motion is device evidence owed.
8. Themed and automatic theming exact: no monochrome layer
   stands in either adaptive XML, no monochromeImage stands in
   app.json, and no single-color silhouette asset stands in
   assets, so on Android 13 through Android 16 before QPR 2 a
   themed home screen shows this icon in full color beside
   tinted neighbours, and from Android 16 QPR 2 the system
   automatically themes the icon from the existing artwork
   with no app control over the derived mark. The foreground
   art it would derive from is an opaque square with three
   thin rings and a bold E, so the automatic result could read
   as a tinted square, a ring ghost or a clean E, and source
   cannot settle which; device evidence on a themed launcher
   is owed either way. AEP-TI-GAA stands unmet, no enrollment
   stands in this tree, and the guideline applies to all form
   factors with no exemptions if Aerick ever enrolls, so the
   monochrome pick and the enrollment pick stay separate lines
   held apart.
9. Play store icon and feature relation exact:
   docs/store-graphics holds icon-512-a-direct.png at 512 by
   512, RGBA, 65,883 bytes, content bounds 21, 21 to 491, 491,
   and icon-512-b-padded.png at 512 by 512, RGBA, 74,746
   bytes, content bounds 50, 50 to 461, 461, both under the
   1024 KB ceiling, both opaque alpha, both derived from
   assets/icon.png and held for Aerick visual pick, not
   uploaded, with the manifest status
   candidates-held-aerick-visual-pick-not-uploaded exact. The
   store icon does not replace the launcher icon, so picking A
   or B settles the listing face and nothing on the home
   screen; the direct candidate keeps the rings near the edge
   under Play masking and the padded candidate buys margin at
   a smaller E. Feature candidates stand apart at 1024 by 500
   RGB with no alpha, feature-1024x500-a-network.png 820,186
   bytes, feature-1024x500-b-eschool.png 920,141 bytes and
   feature-1024x500-c-network-title.png 795,429 bytes, hero art
   and not icon art, with the Play guidance to avoid prominent
   branding similar to the app icon and keep key elements
   toward the center; no candidate is uploaded and no Console
   entry stands in this lane.
10. Shortcut, widget, notification, favicon and splash relation
    exact: android.app.shortcuts meta-data counts zero, no
    shortcuts.xml stands under res, ShortcutManager and
    ShortcutInfo count zero in native and JavaScript sources,
    and the one shortcut word in src is portal shortcuts home
    in a Multiverse card line, a false positive named exact and
    never a shortcut icon. AppWidgetProvider, android.appwidget
    and APPWIDGET_UPDATE count zero, no res/xml directory
    stands, and no widget preview or widget icon asset exists,
    matching Lane 4e0. Notification icon config counts zero in
    app.json, no notification drawable stands under res, and
    the one notification word in src is the public copy line
    naming no notification permission, a false positive exact.
    The web favicon rides assets/icon.png at 1024 square with
    no small favicon file, and the legacy splash image rides
    the same file contain on #05050D while the generated
    splashscreen_logo bitmaps carry white corners, so launcher,
    splash, favicon and store faces all derive from one mark
    at four crops, and drawable/ic_launcher_background.xml at
    245 bytes, a layer list of splashscreen_background #FFFFFF
    under a centered splashscreen_logo, stands unreferenced by
    every adaptive XML, manifest entry and style, named exact
    and never an icon road.
11. In-app emblem exact: App.tsx requires ./assets/icon.png
    once as E_EMBLEM and passes it to HeroBanner as emblem at
    size 74; src/design/components.tsx EEmblem renders the
    image at size minus 10 with borderRadius half, resizeMode
    cover, inside a gold emblemRing with an emerald emblemDot,
    accessible false and importantForAccessibility
    no-hide-descendants, so the in-app face is the full ring
    mark circle-cropped by the ring frame, the one surface
    where the rings read whole by design. Sixteen emoji assets
    stand in assets/emoji at 128 by 128 RGBA, 3,886 to 14,712
    bytes, transparent corners, e-gold first as the mark
    itself in the emoji pack keywords, and none of them is
    wired as a launcher, monochrome, shortcut or notification
    icon. Colors in order are icon field 5, 5, 5, iconBackground
    #050505, declared adaptive and splash background #05050D,
    splashscreen_background #FFFFFF unreferenced, gold 255, 196,
    0, emerald 0, 230, 118 and violet 179, 136, 255, three
    near-black fields and one white field across the icon
    family in one tree.
12. Deep link, Finder, labels and framework exact: icon, logo,
    brand, launcher, shortcut, theme, adaptive, themed,
    monochrome and favicon deep routes all parse null, ten
    exact, while home, more and market resolve exact and
    surface/settings resolves exact. Finder icon, logo, brand,
    launcher, shortcut, theme, adaptive, themed, monochrome,
    favicon, emblem and mask searches land no door, twelve
    exact; home lands esc-home, command-deck, briefings,
    esc-skills, first-steps and live-market, false positives
    named exact and never an icon door. 278 accessibilityLabel
    sites in the tsx sources name no icon, logo, brand,
    launcher, shortcut or theme state. Installed expo is
    58.1.4, react-native is 0.88.2 and the five runtime
    dependencies are expo, expo-file-system, expo-status-bar,
    react and react-native, with no icon plugin, no alternate
    icon package and no notification package in package,
    lockfile or node_modules; the generated mipmap shape
    arrives from the Expo prebuild template, so an RN or Expo
    upgrade or a prebuild regeneration can move layers, colors
    or densities with no diff in app source to review.

## Roads held apart, never one

The adaptive icon road, the legacy bitmap road, the roundIcon
road, the themed monochrome road, the automatic theming road,
the Play store icon road, the feature graphic road, the web
favicon road, the splash icon road and the in-app emblem road
are ten different roads. The adaptive XML colors API 26 and
higher home screens and says nothing about the listing face;
the 512 candidate settles Play and replaces no launcher icon;
the feature graphic is hero art under its own crop zones and
must not duplicate the icon branding. A monochrome layer gives
Aerick control of the themed mark and meets AEP-TI-GAA; waiting
hands the themed mark to Android 16 QPR 2 automatic theming
and leaves AEP unmet; those are separate picks with separate
floors. Shrinking the foreground art into the safe zone,
accepting rings cropped at the edge, and padding the store
candidate are three different geometry calls on three
surfaces. The favicon and splash image riding the same 1024
file means one art change moves four faces at once unless the
roads are split first. allowBackup itself and the four
retention calls stay pending beside every road here, none
pre-selected.

## Risk rows exact, ten

1. Ring crop: all three rings sit outside the 66 dp safe zone
   and the 72 dp viewport, 53.1 percent of content pixels
   outside the safe circle, so every OEM mask clips the rings;
   whether that reads as bold bleed or broken mark is unproven
   until a home screen shows it.
2. Themed absence: no monochrome layer means full color beside
   tinted neighbours before Android 16 QPR 2 and a system
   derived theme after it, with the opaque square and thin
   rings as the derivation source and no app control either
   way.
3. AEP gap: AEP-TI-GAA requires the monochrome layer with no
   exemptions across form factors if Aerick enrolls; claiming
   AEP or themed readiness today outruns the source, and
   enrollment without the layer fails the guideline exact.
4. Opaque foreground: the foreground carries its own near-black
   field at full alpha, so parallax, pulsing and mask edges
   move a square against the #050505 background; a visible seam
   or edge flash in motion is unproven either way.
5. Field mismatch: icon field 5, 5, 5, iconBackground #050505
   and declared adaptive background #05050D are three
   near-blacks, and the unreferenced white
   ic_launcher_background layer waits to confuse any repair
   that grabs the wrong file.
6. Legacy and round split: API 24 and 25 ride the square
   bitmap, roundIcon launchers ride the pre-masked circle and
   adaptive launchers ride the layered XML, so one repair
   tested on one road can ship the other two broken, and the
   .webp-named PNG magic can confuse tooling that trusts the
   extension.
7. Store and launcher split: the 512 direct candidate keeps
   rings near the Play mask edge while the padded candidate
   shrinks the E; picking for the listing without checking the
   launcher, or the reverse, locks two different faces of one
   mark.
8. One file four faces: icon, adaptive foreground, splash image
   and favicon share assets/icon.png, so a foreground fix for
   the safe zone silently moves the splash contain crop, the
   favicon and the in-app emblem unless the roads split first.
9. Framework inheritance trap: the mipmap densities, adaptive
   XML shape and iconBackground color arrive from the Expo
   prebuild template, never app-named beyond app.json; an
   upgrade or regeneration can move them with no app source
   diff to review.
10. Claim trap: adaptive ready, themed ready, safe zone clean,
    AEP icon standing and store icon final are all unproven on
    a device or in Console; any listing, support or store line
    claiming a finished icon family today would outrun the
    evidence log below.

## Icon checks exact, ten, none run this lane

1. Home screen on circle, squircle, rounded square and
   teardrop mask launchers, recording ring crop, E size and
   field edge against the 66 dp safe zone exact.
2. Themed icons on and off on Android 13 to 15 and on Android
   16 QPR 2, recording full color standing, automatic theme
   result and tint against neighbours exact.
3. Legacy API 24 and 25 launcher and a roundIcon launcher,
   recording square and pre-masked circle rendering exact.
4. Icon drag, place and folder open motion, recording parallax
   edge, pulsing crop and any seam against #050505 exact.
5. Settings, overview, sharing dialog and shortcut surfaces,
   recording which icon road each surface draws exact.
6. Play listing preview with icon A and icon B beside feature
   A, B and C, recording mask margin, E read and branding
   duplication exact, nothing uploaded.
7. Splash icon, launcher icon, favicon and in-app emblem side
   by side, recording crop and field color per face exact.
8. Rebuilt build merged manifest and res read direct for icon,
   roundIcon, adaptive XML layers and any monochrome element
   the build generated.
9. TalkBack on the home screen and in app, recording the icon
   spoken name and whether any label names an icon state.
10. Rewards tab absent, no rewards request made, and icon
    standing identical with the flag-hidden build, so no icon
    road leaks a hidden surface.

## Evidence log exact, twelve rows, all empty

1. Circle mask ring crop and E read: empty.
2. Squircle, rounded square and teardrop mask crops: empty.
3. Themed icons on Android 13 to 15 standing: empty.
4. Android 16 QPR 2 automatic theme result: empty.
5. Legacy API 24 and 25 and roundIcon rendering: empty.
6. Parallax and pulsing edge standing: empty.
7. Settings, overview and sharing icon roads: empty.
8. Play icon A and B and feature candidate preview: empty.
9. Splash, favicon and emblem face comparison: empty.
10. Merged manifest and res on rebuilt build: empty.
11. TalkBack icon spoken standing: empty.
12. Rewards absence under icon checks: empty.

## Copyable pick lines held, twenty-two, none pre-selected

Foreground art: [full ring mark stands / art shrunk into 66 dp safe zone / E only foreground]
Ring crop: [rings bleed off edge accepted / rings kept whole inside mask]
Foreground alpha: [opaque square stands / mark on transparency over background]
Background layer: [iconBackground #050505 stands / #05050D aligned / backgroundImage named]
Monochrome layer: [absent / E silhouette monochromeImage / rings plus E silhouette]
Themed road: [full color then automatic theme stands / app monochrome controls tint]
AEP guideline: [not enrolled, no claim / enroll and meet AEP-TI-GAA]
Round icon: [pre-masked round bitmaps stand / roundIcon removed / round art regenerated]
Legacy road: [.webp-named PNG bitmaps stand / true webp regenerated / png renamed]
Store icon: [A direct 65,883 bytes / B padded 74,746 bytes / new candidate]
Feature graphic: [A network / B e-school / C network title / new candidate]
Favicon road: [1024 icon rides / small favicon split]
Splash icon relation: [one file four faces stands / splash art split from icon]
Emblem relation: [in-app emblem rides icon file / emblem art split]
Unreferenced layer: [ic_launcher_background stands / removed / wired as background]
Shortcut icons: [none / static adaptive shortcut icons / dynamic createWithAdaptiveBitmap]
Widget icon: [none / widget preview and icon named]
Notification icon: [none / monochrome notification drawable named]
Alternate icons: [none / activity-alias alternate set]
Spoken icon labels: [none / label every icon state]
AllowBackup itself: [still pending beside this packet, none pre-selected]
Retention calls: [four calls still pending, none pre-selected]

## Built, proposed, gated

Built: manifest icon @mipmap/ic_launcher and roundIcon
@mipmap/ic_launcher_round, adaptive XML in mipmap-anydpi-v26 at
257 bytes each with background @color/iconBackground #050505
and foreground @mipmap/ic_launcher_foreground in five densities
108 to 432 square, legacy bitmaps 48 to 192 square opaque and
round bitmaps 48 to 192 with transparent corners, Expo icon,
adaptive foregroundImage, splash image and favicon all riding
assets/icon.png 1024 square 17,222 bytes with the E inside the
safe zone and the rings outside it, Play icon candidates A and
B and feature candidates A, B and C held unuploaded, the in-app
E emblem circle-cropped in its gold ring, and the Finder, deep
link and label standings exactly as censused. Proposed:
nothing in this lane; every road above is a pick line, not a
plan. Gated: any monochrome layer or monochromeImage, any
foreground, background, legacy, round, store, feature, favicon,
splash or emblem art change, any shortcut, widget, notification
or alternate icon, the AEP bar, allowBackup itself and the four
retention calls, all held for Aerick with none pre-selected,
version 1.1.7 (versionCode 9), READY, NOT BUMPED, zero bundle
bytes, C1 to C5 uncut, Hermes S106 verifies the census on the
rebuilt build before any icon claim stands.
