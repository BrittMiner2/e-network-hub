# Widgets, app shortcuts and Glance surfaces readiness audit packet (Jan 1, 2027; Lane 4e0, 1.1.7 source, not published)

Scope: every road that could put this hub on a home screen it
does not own, a home-screen widget rendered by a launcher host,
a static, dynamic or pinned app shortcut behind a long press or
as its own icon, and a Jetpack Glance surface composing either
one, measured in source before any Console, hosting, account,
spend or device claim. Shell (App.tsx, 15,346 bytes) and Rewards
untouched, flag-hidden and absent from every draft. Version
1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51 catalogued
and 50 visible. Prior check exact: docs holds share sheet, app
shortcuts and widgets (Lane 4az, the combined first pass whole),
deep link and app links (Lane 4ay, scheme parser and https
absence whole), notifications (Lane 4ax), background work and
sync (Lane 4d8, WorkManager neighbours whole), push and FCM
(Lane 4d9), display theme and large-screen posture, tv wear auto
form factor (Lane 4d6), privacy and data safety, and settings
deep, but no prior packet takes widgets, app shortcuts and
Glance surfaces whole as one home-screen surface, so this packet
takes that whole surface and cross-references those lanes where
the boundaries touch, never redoing the share sheet. Every Lane
4ah to 4d9 pick, allowBackup itself and the four retention calls
still pending, none pre-selected. Baseline first: staging
tmp/hub-4d9 at 233 files hash-matched against the main tree with
zero clobbered files to restore, tmp/hub-4d9-recovery.zip
test-clean at 271 entries and 233 files, 6,026,868 bytes,
SHA-256 2c83d00ecd1a7bdea1e5a1c892b55fe6d9e6f5382aba3aa5292808aeeec48e7c,
the e-network-hub-ci-verify copy hash-matched to the same digest,
logic 2,216 PASS and rewards 31 plus 8 re-enumerated, typecheck
clean, Hermes S1 to S93, before this packet. Restore check first
in the exec-created writer, and restore-check, write and verify
ran as one act. No publish, Console entry, hosting, account,
spend, build, device run, widget enactment, shortcut enactment,
Glance enactment, pin enactment, icon enactment, launcher
enactment, rewards decision, copy change, asset change, behavior
change, retention or deletion enactment, allowBackup flip,
signing move, fingerprint registration, version bump, dependency
install or config change in this lane. No string, config,
manifest, gradle, resource or code value changed this lane; this
packet audits readiness and holds every move for Aerick.

Official sources, read Jan 1, 2027: Android Developers, Create
an app widget with Glance,
https://developer.android.com/develop/ui/compose/glance/create-app-widget
Android Developers, Create a widget with Glance codelab,
https://developer.android.com/codelabs/glance
Android Developers, AppWidgetProviderInfo API reference,
https://developer.android.com/reference/android/appwidget/AppWidgetProviderInfo.html#WIDGET_CATEGORY_HOME_SCREEN
Android Developers, Add generated previews to your widget picker,
https://developer.android.com/develop/ui/compose/glance/generated-previews
Android Developers, Create shortcuts,
https://developer.android.com/develop/ui/compose/system/shortcuts/creating-shortcuts
Google Play Console Help, Deceptive behaviour,
https://support.google.com/googleplay/android-developer/answer/17006354?hl=en-GB
Re-read them against the actual build, the launcher in hand and
the device in hand before any widget, shortcut or Glance call;
the platform wording that day governs over this packet, and no
deadline, turnaround or rule stands here that a source above
does not state.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: config rows
read app.json, eas.json and package.json parsed whole this lane;
code rows count literal term sites across App.tsx plus src;
native rows read the manifest, both Kotlin files, both gradle
files and the res tree whole. A zero below means the term stands
nowhere in that read set, never a guess about a merged build or
a launcher, because no build ran and no device was touched.

1. Package and version: com.thenetwork.hub, 1.1.7, versionCode
9, scheme enetworkhub, five runtime dependencies exact (expo,
expo-file-system, expo-status-bar, react, react-native), zero
expo-quick-actions, zero react-native widget or glance package,
zero plugins, extra or updates key in app.json and zero widget,
shortcut or glance key in app.json or eas.json. Built, READY
NOT BUMPED; the config road stands unbuilt.
2. Manifest whole: 2,753 bytes, one activity exact
(MainActivity, exported true, MAIN plus LAUNCHER and VIEW plus
DEFAULT plus BROWSABLE on enetworkhub), zero receiver, zero
service, zero provider, zero activity-alias, four uses-permission
rows of which INTERNET and VIBRATE stand and legacy storage
stands removed, allowBackup true carried undecided. No widget
receiver and no shortcut meta-data can hide in it.
3. Widget provider absence: zero AppWidgetProvider, zero
android.appwidget term, zero APPWIDGET_UPDATE action, zero
appwidget-provider element, zero android.appwidget.provider
meta-data and zero RemoteViews term across code, config,
manifest and gradle, and no res/xml folder stands at all in the
res tree, so no provider-info file, sizing row, preview row or
initialLayout stands anywhere. Absent; no widget picker entry.
4. Glance absence: zero GlanceAppWidget, zero
GlanceAppWidgetReceiver, zero androidx.glance term and zero
glance dependency in either gradle file, whose dependencies are
react-android plus conditional fresco rows only; glance counts 3
in source and every hit is English prose, at a glance in a
progression comment, a watchlist comment and the PROFILE; BOTH
GAMES AT A GLANCE card title. Absent; no Glance surface stands.
5. Static shortcut absence: zero android.app.shortcuts
meta-data on the launcher activity, zero shortcuts.xml, zero
shortcutId and zero shortcutShortLabel term, and the singular
shortcut counts 0 in source while shortcuts counts 1, portal
shortcuts home/base in a multiverse card line, game freight and
never a launcher door. Absent; long press is launcher default.
6. Dynamic shortcut absence: zero ShortcutManager, zero
ShortcutInfo, zero pushDynamicShortcut and zero dynamicShortcut
term across code, config, manifest and gradle, and neither
Kotlin file reads intent extras, shortcut ids or widget
broadcasts. Absent; no context row can be pushed, updated,
removed or disabled because no manager code stands.
7. Pinned shortcut absence: zero requestPinShortcut, zero
isRequestPinShortcutSupported and zero pinShortcut term, and
pinned counts 2 in source, both guard-pinned comments in
commandDeck and publicCopy about constants pinned to source,
never a home-screen pin. Absent; nothing can ask a launcher to
pin, and no in-app pin prompt stands.
8. Native tree whole: two Kotlin files exact, MainActivity at
2,188 bytes and MainApplication at 1,490 bytes, neither imports
a widget, shortcut or glance class; launcher counts 5 in the
native read set, the LAUNCHER category, its comment and the two
adaptive icon files, and home screen counts 0. The icon itself
stands built, adaptive foreground and round rows in
mipmap-anydpi-v26, and it is the only home-screen surface today.
9. Tap-target substrate: the custom scheme parser answers tab,
lane and surface links against 51 catalogued and 50 visible,
Rewards refused while flag-hidden, query and fragment ignored,
https returns null today, so any future widget or shortcut tap
can navigate on enetworkhub links and can never claim, buy,
sign, publish or trade. Built; navigation only, Lane 4ay carried.
10. Data truth substrate: boards are dated prints fetched
in-app, saves live in app-private storage a native receiver
reads natively or not at all, live news and market carry their
fetch standing in-app, and no widget state store, DataStore
preference, shared preference or glance state term stands for a
receiver to read. A widget figure today would have no honest
source, date or stale standing to render.
11. Spoken and preview substrate: 278 accessibilityLabel sites
name zero widget, shortcut, glance, picker or resize states,
preview counts 81 in source as in-app card previews and never a
widget picker preview, resize counts 0, picker counts 0, and
long-press counts 6 as in-app gestures, never a launcher menu.
No picker description, preview image, preview layout or
generated preview stands.
12. Finder and link doors: widget, widgets, shortcut,
shortcuts, glance, pinned, pin, launcher, icon, resize, picker,
long-press, long press, quick, home screen, homescreen, app
widget and remoteviews find no Finder door; home lands
esc-home, command-deck, briefings, esc-skills, first-steps and
live-market, preview lands daily-checklist and streak-sync,
actions lands command-deck, streak lands streak-sync and
daily-checklist, briefing lands briefings, news lands live-news,
market lands live-market and grand-exchange, watchlist lands
watchlist-board, live-market and proof-grader, and the scheme
parser returns null for widget, shortcut, glance, pinned and
launcher while home, news, market and watchlist land and
rewards and play return null. No door promises a surface that
does not stand.

## Three surfaces, never one

Three surfaces, never one. Surface one, the widget, is a second
rendered app the launcher host draws: it needs a receiver
exported for the APPWIDGET_UPDATE broadcast, android.appwidget.
provider meta-data pointing at an appwidget-provider file in
res/xml, sizing rows both targetCell on Android 12 and higher
and minWidth plus minHeight below it, resize bounds, a picker
description and preview, an initialLayout, and an update cadence
the framework floors at 30 minutes for updatePeriodMillis, with
WorkManager the road for anything fresher and battery the price
named. Surface two, app shortcuts, is three doors behind one
name: static rows are XML the version ships and cannot change at
runtime, dynamic rows are ShortcutManager code the app pushes as
context changes, pinned rows are separate launcher icons the
user confirms, and most launchers display four shortcuts at
once, so the pick is four doors at most, never the 50 visible
surfaces. Surface three, Glance, is not a surface at all but a
Kotlin library with a Compose-like API whose GlanceAppWidget
composables are not the app React components and whose receiver
extends AppWidgetProvider underneath; choosing Glance chooses an
implementation road for surface one, never a claim beside it,
and RemoteViews is the other road to the same host. No surface
borrows another surface claim, and the adaptive icon standing
today is none of the three.

## Widget honesty

Data truth is the hard part, not the layout. The hub boards are
dated prints, prices and briefings carry fetch standing in-app,
saves and streaks live behind the app process, and a widget
showing a price, streak, points or briefing figure without its
date and stale standing breaks the same dated-truth rule the
in-app cards keep; the widget must render its empty, offline,
never-opened and aged states before it renders a number, and a
doors-only widget with no figure is an honest first shape.
Update honesty rides beside it: updatePeriodMillis below 30
minutes is not honoured, a receiver callback is short background
work and longer network or database work belongs in WorkManager
with the result stored before the update is requested, Doze and
battery saver defer every road, and no cadence line may promise
a live figure the framework will not deliver. Sizing honesty is
picker honesty: targetCell and minWidth rows, min and max resize
bounds, description, previewLayout or previewImage and, on
Android 15 and higher, a generated preview with a previewImage
fallback, each captured or rendered from the real widget on
device, never a mock standing as the picker. Configuration is
its own activity and its own consent: a configure activity with
configuration_optional and reconfigurable standing named exact,
or no configuration at all, never a half-configured widget
claiming a board it was never pointed at. Tap targets ride the
scheme parser like shortcuts, navigation only, Rewards absent
from every widget draft while flag-hidden, and RemoteViews
memory limits apply to bitmaps on either road, so hero art rides
downsampled or not at all.

## Shortcut honesty

Static first is the cheap road and still native: meta-data on
MainActivity, res/xml/shortcuts.xml with shortcutId and
shortcutShortLabel required, short label near 10 characters and
long near 25, an intent per shortcut, adaptive icon where
possible, and the four-door pick spent on doors the catalog
already serves best, named exact with labels and icons held
below. The intent target decides everything: a VIEW intent on
an enetworkhub surface link lands through the Lane 4ay parser
exact, tab, lane and surface, Rewards refused, query ignored,
so a shortcut can navigate and can never claim, buy, sign,
publish or trade; an https intent lands nowhere today because
the parser rejects https, so targets stay scheme links until
the Lane 4ay https road is picked and built. Dynamic shortcuts
are context code: ShortcutManagerCompat push, update and remove,
ids stable across updates or pinned copies break, disabled
shortcuts owe a disabled message a user can read, rate limits
apply to pushes, and every dynamic row is a state claim, current
level, next briefing, dated board, that must stay true between
launches or stand removed. Pinned shortcuts are the user home
screen, not the app: isRequestPinShortcutSupported checked
first, requestPinShortcut only on an explicit tap, the launcher
confirmation is the consent and a denied pin sends no callback,
so no success may be claimed from the request returning, and a
pinned copy outlives the context that made it, so its target
must stay a stable door. Play deceptive behaviour policy names
shortcuts, icons, widgets and home screen presentation as device
features that change only with the user knowledge and consent
and stay easily reversible, so no silent pin, no incentivised
pin, no icon swap or activity-alias second launcher entry riding
a shortcut lane, and nothing placed as a service to a third
party or for advertising.

## Glance and config honesty

Glance is a dependency decision before it is a design one:
androidx.glance coordinates in gradle, Compose support in the
build, a GlanceAppWidget, a GlanceAppWidgetReceiver, the same
manifest receiver and provider-info XML every widget owes, a
glance_default_loading_layout or own initialLayout, state in
Glance preferences or DataStore read natively, and action
callbacks that navigate or run bounded work, never the React
tree re-rendered by wish. Its composables, theme and responsive
size modes are a second design system to keep in step with the
hub tokens, and every figure it renders owes the same date and
stale standing as RemoteViews. Config first or prebuild eats it:
a receiver, meta-data row, shortcuts.xml or provider-info file
typed only into the checked-in native tree has an expiry date
under Continuous Native Generation, so each lands through a
config plugin or a named native-tree decision in the same change
set, read back from the merged manifest after prebuild, with the
Expo SDK in hand governing any library version. A quick-actions
or widget library install is the same native change: new binary,
no over-the-air arrival, permissions and merged manifest read
back exact, and iOS widgets and quick actions are a separate
extension target and a separate pick, never implied by an
Android lane.

## Risk rows exact, ten

| # | Risk | Evidence exact | Standing |
| --- | --- | --- | --- |
| 1 | Widget shows undated price, streak or points as live truth | Dated boards in-app, census rows 10 and 3 | Gated: date and stale standing on the widget face or no number |
| 2 | Update cadence promised below the 30 minute framework floor | updatePeriodMillis floor, census row 3 | Gated: cadence line names the floor, WorkManager exact or on-open only |
| 3 | Silent or incentivised pin or widget placement reads as deceptive device change | Play policy source above, census rows 3 and 7 | Built clean: user adds and pins, app never places |
| 4 | Shortcut or widget tap targets https and lands nowhere | Parser rejects https, census row 9 | Gated: scheme targets until Lane 4ay https road lands |
| 5 | Manifest-only receiver or shortcuts rows eaten by clean prebuild | No plugins key, census row 1 | Gated: config first, merged manifest read back |
| 6 | Dynamic shortcut ids churn, pinned copies break or point at hidden surfaces | No shortcut code, census rows 6 and 7 | Proposed: stable ids, disabled message, Rewards never a target |
| 7 | Four shortcut slots spent on doors the catalog already serves, long-press menu misleads | 50 visible surfaces, census row 12 | Proposed: four doors picked exact, held below |
| 8 | Picker preview is a mock the real widget never matches | No preview stands, census row 11 | Gated: preview rendered from the real widget on device |
| 9 | Glance state reads app-private saves wrong, stale or after clear | No state store stands, census row 10 | Gated: native state road named, empty and cleared states render first |
| 10 | Widget or shortcut claims Rewards, trade, claim or publish on tap | Parser navigation only, census row 9 | Built clean: navigation only, Rewards absent while flag-hidden |

## Widget and shortcut checks exact, ten, none run this lane

Run on the rebuilt build only, never the stale APK; a check not
run proves nothing, and every frame names device, build version,
versionCode, Android version and launcher exact.
1. CI source grep gate: zero AppWidgetProvider, GlanceAppWidget,
androidx.glance, android.appwidget, RemoteViews, ShortcutManager,
ShortcutInfo, requestPinShortcut and android.app.shortcuts, no
res/xml folder, catalog 51 and 50, until a widget or shortcut
lane lands and re-pins this census in the same change set.
2. Picker absence pass: the launcher widget picker lists no hub
widget and long press shows no hub shortcut today, read exact
on the named launcher, until a picked road lands.
3. Static shortcut pass, only if Aerick opens that road: long
press shows the picked static shortcuts exact with labels and
icons, each lands its tab, lane or surface cold and warm,
Rewards never appears, https never targets.
4. Dynamic shortcut pass, only if picked: pushed, updated and
removed rows read exact in the launcher, disabled row shows its
message, stale context never stands, push rate named.
5. Pinned shortcut pass, only if picked: support check, explicit
tap, launcher confirmation, denied pin claims nothing, pinned
copy survives update and its data-clear standing named exact.
6. Widget picker pass, only if Aerick opens that road: picker
lists the widget with description and preview exact, add, resize
both axes inside bounds, remove and re-add read clean, empty and
never-opened states render before any number.
7. Widget truth pass, only if picked: every figure carries its
date and stale standing, offline and aged frames read exact, tap
lands through the scheme parser, update cadence and battery cost
named from the run, never below the framework floor by claim.
8. Glance or RemoteViews pass, only if picked: receiver,
provider-info, sizing, initialLayout and state road read back
from the merged manifest after prebuild, bitmap memory named,
configuration activity standing exact or absent exact.
9. Consent and reversibility pass: user adds, pins, removes and
unpins with no silent or incentivised placement, no icon swap,
no second launcher entry, Play deceptive behaviour standing read
exact against the shipped surface.
10. Hermes S94 on the rebuilt build: picker and long-press
absence or picked rows exact, widget dated truth, shortcut
landings, pin consent, Finder doors and Rewards absence read
exact; frame columns stay blank until the device run fills them.

## Evidence log exact, twelve rows, all empty

| # | Evidence | Date | Read back exact | Standing |
| --- | --- | --- | --- | --- |
| 1 | CI grep gate census match read |  |  | Empty |
| 2 | Picker and long-press absence read |  |  | Empty |
| 3 | Static shortcut landing read |  |  | Empty |
| 4 | Dynamic shortcut context read |  |  | Empty |
| 5 | Pinned consent and denial read |  |  | Empty |
| 6 | Widget picker preview and resize read |  |  | Empty |
| 7 | Widget dated truth and aged frame read |  |  | Empty |
| 8 | Update cadence and battery read |  |  | Empty |
| 9 | Merged manifest config readback |  |  | Empty |
| 10 | Consent and reversibility read |  |  | Empty |
| 11 | Hermes S94 columns filled |  |  | Empty |
| 12 | Widget shortcut glance pick landed in one change set |  |  | Empty |

## Copyable pick lines held, twenty-one, none pre-selected

Widget road: [no widget stands / glance picked / remoteviews picked / undecided]
Widget content: [no widget stands / doors only / dated board / streak / briefing time / undecided]
Widget size and resize: [no widget stands / cells and bounds picked / undecided]
Widget preview: [no preview stands / previewLayout picked / previewImage picked / generated preview picked / undecided]
Widget configuration: [no configure activity stands / configuration picked / no configuration picked / undecided]
Widget update cadence: [nothing updates stands / hourly picked / daily picked / on app open only / WorkManager picked / undecided]
Widget state road: [no state store stands / glance preferences picked / datastore picked / undecided]
Widget tap targets: [no tap stands / scheme doors picked / undecided]
Static shortcuts road: [no static shortcut stands / static picked / none yet / undecided]
Shortcut doors: [no door stands / four doors picked / fewer picked / undecided]
Shortcut labels and icons: [no label stands / labels icons picked / undecided]
Dynamic shortcuts road: [no dynamic shortcut stands / dynamic picked / never / undecided]
Dynamic context: [no context stands / context picked / undecided]
Disabled shortcut message: [no disabled row stands / message picked / undecided]
Pinned prompt: [no pin prompt stands / in-app pin offer picked / never prompt / undecided]
Pin target stability: [no pin stands / stable doors only picked / undecided]
Glance dependency: [no glance dependency stands / glance picked / undecided]
Config road: [no plugin stands / config plugin picked / named native-tree decision / undecided]
Library road: [no library stands / quick-actions picked / widget library picked / native only / undecided]
iOS surfaces: [no ios surface stands / same lane picked / later / never / undecided]
Promotion: [hold packet / enact picked roads / undecided]
Twenty-one lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten
checks, twelve empty evidence rows, twenty-one pick lines,
Hermes S94, bundle and next-cut lines at zero bundle bytes,
twelve guards. The adaptive icon and scheme parser stand built
from earlier lanes and are audited here, not rebuilt.
Proposed: a dated-truth or doors-only widget on a picked Glance
or RemoteViews road, static shortcuts on scheme targets, dynamic
context rows with stable ids, and a consented pinned prompt,
each held above for Aerick.
Gated: publish, Console entry, hosting, account, spend, build,
device run, widget enactment, shortcut enactment, Glance
enactment, pin enactment, icon enactment, dependency install,
config plugin, manifest and resource change, native Kotlin, copy
change, every pick line. Catalog 51/50, shell 15,346 bytes, C1
to C5 uncut, Hermes S94 verifies provider absence, glance
absence, static absence, dynamic absence, pinned absence, native
tree, tap substrate, data truth, preview substrate, consent
standing, Finder doors and Rewards absence on the rebuilt build.
Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED.
