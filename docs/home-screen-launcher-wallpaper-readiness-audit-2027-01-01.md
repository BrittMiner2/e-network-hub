# Home screen, launcher and wallpaper readiness audit packet (Jan 1, 2027; Lane 4f8, 1.1.7 source, not published)

Scope: home screen, launcher and wallpaper whole as one family, the
hub as a home app or default launcher, CATEGORY_HOME and ROLE_HOME,
CATEGORY_LAUNCHER standing apart, WallpaperManager static wallpaper
setting and the SET_WALLPAPER permission, WallpaperService live
wallpaper with BIND_WALLPAPER and res/xml wallpaper metadata,
LauncherApps enumeration of other launchable apps, icon badge and
notification dot standing, dynamic color and Material You wallpaper
color extraction, themed icon standing apart from the Lane 4f2 icon
geometry packet, foldable and large-screen home posture, and
framework React Native and Expo defaults read direct in installed
source, measured in source before any dependency, manifest, theme,
layout, behavior, account, server, spend or device claim. Shell
(App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden and absent
from every draft. Version 1.1.7 (versionCode 9), READY, NOT BUMPED.
Catalog 51 catalogued and 50 visible (Rewards flag-hidden). Prior
check exact: docs holds launcher icon adaptive icon themed icon
(Lane 4f2, S106), share sheet shortcuts widgets, widgets app shortcuts
Glance, Android App Links verified links, splash launch, edge-to-edge,
HDR display color, screenshot recents and managed configuration work
profile device policy (Lane 4f7), but no prior packet takes the hub
as home app, wallpaper setting, live wallpaper, launcher enumeration,
badge dot or wallpaper-derived dynamic color whole, so this packet
takes that family and cross-references those lanes, never redoing the
icon geometry census, the shortcut census, the widget census or the
app-links census. Every Lane 4ah to 4f7 pick, allowBackup itself and
the four retention calls still pending, none pre-selected. Baseline
first, file-loss named exact: staging workspace/tmp/hub-4f7 stood at
251 files hash-matched file by file against the recovery zip with
zero clobbered or missing files restored, recovery zip
workspace/tmp/hub-4f7-recovery.zip at 289 entries (251 files, 38
directories), 6,242,021 bytes, SHA-256
52726bd9f44d735fe3e05881734367f7cf28dc96d255302caf94d1106af1a703,
testzip clean, and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4f7-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified
direct by count, size and digest before this packet. Logic 2,432
PASS enumerated and rewards 31 plus 8 re-enumerated, typecheck
clean, Hermes S1 to S111, Finder 51 catalogued and 50 visible,
App.tsx 15,346 bytes, before this packet. Restore check first in
the exec-created writer, and restore-check, write and verify ran as
one act. No publish, Console entry, dependency, manifest, theme,
layout, permission, behavior, account, server, spend, signing,
version bump or device run in this lane. This packet audits
readiness and holds every move for Aerick, the absent HOME category
and the unmeasured default-home prompt first among them.

Official sources, read Jan 1, 2027: Android Developers, RoleManager
ROLE_HOME reference,
https://developer.android.com/reference/kotlin/androidx/core/role/RoleManagerCompat
Android Developers, WallpaperService API reference,
https://developer.android.com/reference/kotlin/android/service/wallpaper/WallpaperService
Android Developers, Themes and dynamic color guide,
https://developer.android.com/design/ui/mobile/guides/styles/themes
Android Developers, Android 13 themed app icons summary,
https://developer.android.com/about/versions/13/summary
Android Developers, Android 16 automatic themed app icons behavior,
https://developer.android.com/about/versions/16/behavior-changes-all
Android Developers, NotificationChannelCompat canShowBadge,
https://developer.android.com/reference/androidx/core/app/NotificationChannelCompat
Android Developers, LauncherApps API reference,
https://developer.android.com/reference/kotlin/android/content/pm/LauncherApps?authuser=4&hl=zh-tw
Re-read them against the actual build, the Play Console project in
hand and the device in hand before any home or wallpaper call; the
platform wording that day governs over this packet, and no deadline,
quota, limit or rule stands here that a source above does not state.
Home facts used: to qualify for ROLE_HOME an application handles
ACTION_MAIN with CATEGORY_HOME, the application then handles that
intent by default and is used as the default home app; CATEGORY_LAUNCHER
is the different, ordinary road that lists an activity in the top
level launcher and never makes the hub the home screen. Wallpaper
facts used: WallpaperService shows a live wallpaper behind
applications, its Engine is the actual implementation returned from
onCreateEngine, and static setting rides WallpaperManager with the
SET_WALLPAPER permission; neither road exists by naming art a
wallpaper in copy. Dynamic color facts used: Material You dynamic
color, from Android 12, derives custom colors from a user wallpaper
for apps and system UI and generates light and dark schemes, only
where the app opts in; themed icons from Android 13 let a
monochromatic layer be styled by that palette, and Android 16 QPR2
can auto-theme an icon with no monochrome layer, so absence of a
monochrome layer is a design-control question, never proof the home
screen leaves the icon alone. Badge facts used: a notification
channel canShowBadge says whether its notifications can appear as
badges in a Launcher application, and badging may be disabled for
other reasons, so a dot is launcher and channel standing, never an
in-app LiveBadge. LauncherApps facts used: it retrieves launchable
activities for the current user and associated managed profiles and
is mainly for use by launchers, which is exactly the surface the hub
does not build today.

## Census exact, twelve rows
1. SDK and manifest standing: derived compileSdk 37, targetSdk 36,
minSdk 24 from the React Native version catalog read direct, manifest
INTERNET and VIBRATE only as granted permissions with legacy storage
tools:node remove rows standing, four expo updates meta-data,
allowBackup true standing undecided, singleTask MainActivity
exported true, portrait screenOrientation, configChanges keyboard
keyboardHidden orientation screenSize screenLayout uiMode
smallestScreenSize assetsPaths, no resizeableActivity row.
2. Home category absence exact: CATEGORY_HOME 0, category.HOME 0,
ROLE_HOME 0 and RoleManager 0 in JavaScript, native Kotlin, manifest
and resources; the hub cannot be chosen as default home app, cannot
request the home role, and Home in copy means the hub Home tab only,
66 Home wording hits counted apart as false positives.
3. Launcher category standing apart: category.LAUNCHER exactly 1 in
the MAIN intent filter, CATEGORY_LAUNCHER code 0; that one row lists
The E Network in another launcher top level, it does not replace
that launcher, host its widgets, draw its wallpaper or answer the
Home gesture, and removing or adding HOME beside it is a product
identity move, never a tidy-up.
4. Static wallpaper absence exact: WallpaperManager 0, SET_WALLPAPER
0, ACTION_SET_WALLPAPER 0, windowShowWallpaper 0 and showWallpaper 0
everywhere counted; no hero art, icon art or staged image can be set
as home or lock wallpaper from the hub, no crop hint, target flag,
backup flag or isSetWallpaperAllowed check exists, and assets hold
icon and hero images only as in-app and launcher art.
5. Live wallpaper absence exact: WallpaperService 0, BIND_WALLPAPER
0, live_wallpaper uses-feature 0, ACTION_CHANGE_LIVE_WALLPAPER 0, no
service element in the manifest, no res/xml folder at all, no Engine,
surface holder, visibility, offset, touch or command road; a live
wallpaper would be a new native service with its own battery,
preview, settings and Play declaration life, not a theme toggle.
6. Launcher enumeration absence exact: LauncherApps 0,
getLaunchableActivities 0, QUERY_ALL_PACKAGES 0, PackageManager
launcher query 0 in code counted, and the only queries block is the
https VIEW BROWSABLE intent; the hub lists no installed apps, reads
no other app icon, label, badge or profile, and package visibility
stays narrow by construction.
7. Shortcut and widget distinction held: ShortcutManager 0,
android.app.shortcuts meta-data 0, requestPinShortcut 0, appwidget 0
and Glance 0 re-counted only to keep the doors apart; static and
dynamic shortcuts, pinned shortcuts and home widgets stand covered
by their own packets, a shortcut tap is not a home role, a widget
host is the user launcher, and neither pick is re-opened here.
8. Badge and notification dot absence exact: setShowBadge 0,
canShowBadge 0, NotificationChannel 0, POST_NOTIFICATIONS 0 and
notification dot wording 0; badge hits in code are the in-app live
status LiveBadge on market and news boards plus the E Rainbow
RECOMMENDED_BADGE row, false positives exact, and no launcher dot,
count or long-press badge can appear from a notification the hub
never posts.
9. Dynamic color absence exact: DynamicColors 0, dynamicColor 0,
system_accent 0, Material You 0 and wallpaper color extraction 0;
palette and gradients are fixed hub tokens, userInterfaceStyle dark
in app.json, AppTheme AppCompat DayNight with fixed colorPrimary
#023c69, iconBackground #050505 and splashscreen_background #FFFFFF
standing apart, so a user wallpaper change recolors nothing in the
hub today and brand contrast never rides an extracted seed.
10. Themed and adaptive icon distinction held: adaptive-icon XML
exactly the launcher and round files, background @color/iconBackground
plus foreground @mipmap/ic_launcher_foreground, monochrome 0,
app.json adaptiveIcon backgroundColor #05050D with foregroundImage
./assets/icon.png and no monochromeImage key; Lane 4f2 owns geometry,
mask and safe zone, this packet owns only that no themed layer is
supplied and Android 16 QPR2 auto-theming is therefore a device
question owed, never a claim either way from source.
11. App links, deep links and foldable posture apart: autoVerify 0
and assetlinks 0 re-counted, BROWSABLE exactly 2 (https queries and
enetworkhub scheme filter), enetworkhub scheme parser answering tab,
lane and surface with Rewards and cashout refused; foldable 0,
FoldingFeature 0 and WindowManager 0, portrait lock standing, so a
foldable home screen, taskbar, drag-to-split or unfolded posture is
unmeasured and the large-screen packets keep their own picks.
12. Finder, labels, framework and Rewards standing: Finder queries
home screen, launcher, wallpaper, live wallpaper, icon, theme,
dynamic color, material you, shortcut, widget, foldable and
notification return no door, home lands local Home surfaces and
badge lands live-market and live-news as false positives exact, deep
launcher wallpaper live-wallpaper badge icon theme shortcut widget
and foldable routes null while home, more and surface/settings
resolve and cashout and rewards stay null, 278 accessibility labels
standing with no home or wallpaper state spoken, five dependencies
held (expo ~58.1.4, expo-file-system ~58.0.18, expo-status-bar
~58.0.6, react 19.3.0, react-native 0.88.2), no plugins and no
permissions key in app.json, framework WallpaperService,
WallpaperManager, CATEGORY_HOME, ROLE_HOME, LauncherApps,
SET_WALLPAPER, DynamicColors and ShortcutManager absent in installed
React Native and Expo Android source read direct, Rewards
flag-hidden and absent from every draft.

## Roads held apart, never one
Being listed by a launcher, being the launcher, setting a static
wallpaper, serving a live wallpaper, enumerating launchable apps,
pinning a shortcut, hosting a widget, showing a notification dot,
extracting wallpaper color and supplying a themed icon are ten
different roads with ten different consent, battery, privacy and
Play surfaces. CATEGORY_LAUNCHER answers who lists the hub;
CATEGORY_HOME answers who answers Home. SET_WALLPAPER answers who
may replace the picture; WallpaperService answers who draws behind
every other app all day. A badge dot answers what the launcher
shows for a notification channel; LiveBadge answers what a board
inside the hub says about its own data. Dynamic color answers whose
palette the hub wears; a monochrome layer answers whose palette the
icon wears. None of these is evidence for another, and no copy may
borrow the strongest word, home, for the weakest road, a tab.

## Risk rows exact, ten
1. Identity risk: adding CATEGORY_HOME by accident or by config
plugin turns a content hub into a home replacement candidate in
system settings; the chooser, default-home prompt and support burden
arrive before any launcher feature does.
2. Consent risk: a default-home request, wallpaper set or live
wallpaper picker taken without a clear Aerick pick reads as taking
over the phone; reversibility and the way back must be copy-exact
before any prompt ships.
3. Battery and surface risk: a live wallpaper Engine draws when the
hub is not open; frame rate, visibility pausing, offset handling and
low-power behavior are owed measurements, never a static image with
motion sprinkled on.
4. Privacy risk: LauncherApps enumeration and package visibility
widen what the hub can see about a person device; QUERY_ALL_PACKAGES
or a broad queries block would need its own declaration, disclosure
and Data Safety pass.
5. Brand risk: dynamic color extraction can wash gold, magenta and
emerald brand tokens into a wallpaper seed and break contrast on
boards that carry money-adjacent truth; fixed tokens stand until a
contrast-measured opt-in is picked.
6. Icon control risk: with no monochrome layer, newer Android can
auto-theme the icon on a themed home screen; the result is unviewed
on device, so neither themed-ready nor theme-proof may be claimed.
7. Badge truth risk: a launcher dot with no notification behind it,
or a count that never clears, teaches people to ignore the icon;
dot, channel, permission and clearing rule land together or not at
all.
8. Foldable risk: portrait lock plus a home role or widget promise
on an unfolded, taskbar or split posture is unmeasured; posture,
resize and multi-window behavior stay owed on real hardware.
9. Prebuild risk: manifest categories, services, permissions and
res/xml metadata added by hand can be eaten or duplicated by Expo
prebuild unless the config road is picked first; config-first stands
for every native row in this family.
10. Store risk: home, wallpaper and launcher claims in listing copy
without the mechanism behind them invite rejection and refunds of
trust; listing words wait for the shipped road and its device
evidence, allowBackup and quarantine retention still pending beside
them.

## Home checks exact, ten, none run this lane
1. Default home chooser: on the rebuilt build, confirm The E Network
is absent from default home app settings and Home gesture returns to
the user launcher, never the hub.
2. Launcher listing: confirm one icon, label and round icon in the
user launcher, long-press menu contents recorded exact, no shortcut
or widget promised by the listing.
3. Wallpaper set attempt: confirm no in-app control offers set as
wallpaper and hero art long-press does nothing home-shaped.
4. Live wallpaper picker: confirm the hub is absent from live
wallpaper choices and no preview or settings activity exists.
5. Badge dot: post nothing, confirm no dot or count on the icon, and
record launcher badge settings state without changing it.
6. Dynamic color: change device wallpaper and Material You palette,
reopen the hub, confirm fixed tokens and contrast unchanged, record
Android version and launcher name.
7. Themed icon: enable themed icons where the launcher offers them,
photograph the icon beside known themed and unthemed apps, record
auto-theme result without claiming a supplied layer.
8. Foldable posture: where hardware allows, open folded, unfolded,
split and taskbar postures, record portrait lock behavior exact;
where no hardware, log owed, never simulated as passed.
9. Package visibility: confirm no installed-app list, picker or
permission prompt appears anywhere in the hub.
10. Hermes S112 exactness: run profile:hermes S1 to S112 on the
rebuilt build and fill the S112 row from device truth only.

## Evidence log exact, twelve rows, all empty
1. Default home settings absence screenshot: [ ]
2. Launcher listing and long-press record: [ ]
3. Wallpaper control absence record: [ ]
4. Live wallpaper picker absence record: [ ]
5. Badge dot absence record: [ ]
6. Wallpaper change dynamic color record: [ ]
7. Themed icon device photograph: [ ]
8. Foldable posture record or owed note: [ ]
9. Package visibility record: [ ]
10. Merged manifest category and permission dump: [ ]
11. Play Console home wallpaper declaration read: [ ]
12. Hermes S112 device row: [ ]

## Copyable pick lines held, twenty-two, none pre-selected
Home stance: [ ] stay listed app only / home candidate later / never home
Home category: [ ] no CATEGORY_HOME / add with launcher build / decide later
Role request: [ ] never prompt / prompt once with way back / settings link only
Launcher listing: [ ] keep one LAUNCHER row / revisit label / revisit round icon
Static wallpaper: [ ] no set road / set hero art / set curated pack
Wallpaper target: [ ] home only / lock only / both with choice
Wallpaper permission: [ ] no SET_WALLPAPER / add normal permission / picker intent only
Live wallpaper: [ ] none / native Engine build / partner wallpaper
Live battery budget: [ ] no build / measured cap / visibility pause only
Live settings: [ ] none / preview only / full settings activity
Launcher enumeration: [ ] none / LauncherApps own profile / broad visibility
Package visibility: [ ] narrow queries stand / widen with declaration / decide later
Shortcut door: [ ] keep prior packet pick / reopen / never pin
Widget door: [ ] keep prior packet pick / reopen / never widget
Badge dot: [ ] no dot / channel dot / count where launcher allows
Notification road: [ ] none / opt-in channel first / decide with push packet
Dynamic color: [ ] fixed tokens stand / opt-in measured / accent only
Material You copy: [ ] no claim / claim when shipped / decide later
Themed icon: [ ] no monochrome layer / supply monochrome / accept auto-theme
Foldable home: [ ] portrait stand / posture build / decide on hardware
Config road: [ ] config-first plugin / hand manifest / no native rows
Listing claim: [ ] no home wallpaper words / claim shipped road only / decide later

## Built, proposed, gated
Built: this audit packet, twelve census rows, ten risk rows, ten
device checks none run, twelve empty evidence rows, twenty-two
copyable pick lines held, twelve guards, Hermes S112, README and
checklist mirror, audit-bundle and bundle-next zero-byte lines, C1
to C5 uncut, audit priced at zero bundle bytes. Proposed: nothing
in product; every home, launcher, wallpaper, live wallpaper,
enumeration, badge, dynamic color, themed icon and foldable road
above is a pick line, not a plan. Gated: Aerick picks first, then
config-first native rows, merged manifest proof, device evidence
from the ten checks, Play declaration and listing truth, and a
fresh approval before any default-home prompt, wallpaper set, live
service, permission or package-visibility widening. Nothing
published, no Play Console entry, no dependency, manifest, theme,
layout, permission, behavior, account, server, spend, signing or
version change; allowBackup itself and the four retention calls
still pending, none pre-selected, READY, NOT BUMPED at 1.1.7 and
versionCode 9, logic 2,444 PASS after the twelve guards, rewards 31
plus 8, typecheck clean.
