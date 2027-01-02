# Share sheet, app shortcuts and widgets readiness audit packet (Jan 1, 2027; Lane 4az, 1.1.7 source, not published)

Scope: the three home-screen and hand-off roads stand measured
before any claim does, outbound share sheet, inbound share
receiving, static, dynamic and pinned app shortcuts, and home
screen widgets, every row tied to a file read this lane or an
official source read this lane, nothing invented and no
shortcut or widget claimed live. Shell (App.tsx, 15,346 bytes)
and Rewards modules untouched; Rewards stays flag-hidden and
absent from every draft. Version stays 1.1.7 (versionCode 9),
READY, NOT BUMPED. Catalog stands 51 catalogued and 50
visible, live short still 118, deep-link standing carried
exact from Lane 4ay: custom scheme enetworkhub built end to
end, https absent, parser rejects https, no domain or
fingerprint standing. Pending picks stand exactly as filed:
Lane 4ah short description, Lane 4ai privacy hosting, Lane
4aj target audience, Lane 4al store graphics, Lane 4an
What's New and tester list, Lane 4ao account facts and
recruit target, Lane 4ap countries, ladder, halt count,
managed publishing, log owner and feedback channel, Lane 4aq
watch cadence, amber lines, daily check owner, reply holder,
support email, timing and approval rule, Lane 4ar notice
owner, cadence, buffers, evidence host and account holder,
Lane 4as platform picks, Lane 4at signing picks, Lane 4au
posture picks, Lane 4av language picks, Lane 4aw update
picks, Lane 4ax notification picks, Lane 4ay link picks,
allowBackup, and the four Lane 4am retention calls undecided
with no default pre-filled. No publish, Play Console entry,
domain purchase or registration, DNS change, hosting change,
account, spend, APK or AAB build claim, device run claim,
WebP swap, rewards decision, copy change, retention
enactment, allowBackup flip, signing move, fingerprint
registration, version bump, dependency install or config
change in this lane. No string, config, manifest, gradle or
code value changed this lane; this packet audits readiness
and holds every move for Aerick.

Official sources, read Jan 1, 2027: Android Developers,
About media sharing,
https://developer.android.com/social-and-messaging/guides/media-sharing
Android Developers, Receive data from other apps,
https://developer.android.com/develop/ui/compose/sharing/receive
Android Developers, Create shortcuts,
https://developer.android.com/develop/ui/compose/system/shortcuts/creating-shortcuts
Android Developers, Create an app widget with Glance,
https://developer.android.com/develop/ui/compose/glance/create-app-widget
React Native, Share,
https://reactnative.dev/docs/share
Expo, Sharing,
https://docs.expo.dev/versions/v55.0.0/sdk/sharing/
Expo, What is Continuous Native Generation,
https://expo.dev/blog/what-is-continuous-native-generation
Google Play Console Help, Deceptive behaviour,
https://support.google.com/googleplay/android-developer/answer/17006354?hl=en-GB
Re-read them against the actual build, the SDK in hand and
the device in hand before any share, shortcut or widget
call; the Expo Sharing page read is the v55 line while this
hub runs expo ~58.1.4, so the SDK-matched page governs any
install, and no deadline, turnaround or rule stands here
that a source above does not state.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: config
rows read app.json, eas.json and package.json parsed whole
this lane; code rows count literal term sites across App.tsx
plus src; native rows read the manifest, both Kotlin files,
both gradle files and the res tree whole. A zero below means
the term stands nowhere in that read set, never a guess
about a merged build or a launcher, because no build ran
and no device was touched this lane.

| # | Surface | Value exact | Evidence read Jan 1, 2027 | Standing |
| --- | --- | --- | --- | --- |
| 1 | Package, version, deps | com.thenetwork.hub, 1.1.7, versionCode 9, scheme enetworkhub, five runtime deps exact, no expo-sharing, no expo-quick-actions, no react-native-share | app.json, package.json | Built, READY NOT BUMPED |
| 2 | Outbound share sites | Six Share.share sites exact: four in ESchool (save export, opponent snapshot, drop draft, sponsor draft), one in Pro (order packet), one in More (emoji text); zero in the shell | src/screens/ESchool.tsx, Pro.tsx, More.tsx, App.tsx | Built, text only |
| 3 | Share payload shape | Every site passes title plus message only; no url field, no file URI, no MIME type, no dialogTitle, no subject; the emoji card states the image file itself is not attached | Six sites read whole, src/emojiPack.ts | Built clean; file share absent |
| 4 | Share result handling | All six sites catch a sheet that did not open with a manual-copy or stays-on-device note; two sites also run then, More says the sheet opened, Pro says the packet shared | Six sites read whole | Gap named exact below |
| 5 | Payload sensitivity | Save code importable by anyone holding it, snapshot carries profile name and deck, order packet carries items, total and the business contact, drafts carry entered title, supply, price, royalty, sponsor name and pool | src/saveTransfer.ts, commerce.ts, dapps.ts, emojiPack.ts | Built; recipient is the user pick |
| 6 | Inbound share receiving | Manifest holds two intent filters exact, MAIN plus LAUNCHER and VIEW plus DEFAULT plus BROWSABLE on enetworkhub; zero SEND or SEND_MULTIPLE filter, zero mimeType row, zero provider, zero receiver, zero FileProvider | AndroidManifest.xml read whole | Absent; hub is not a share target |
| 7 | Expo config surface | No plugins, extra or updates key in app.json, no sharing, shortcut or widget key anywhere in app.json or eas.json | app.json, eas.json parsed whole | Absent; config road unbuilt |
| 8 | App shortcuts | Zero android.app.shortcuts meta-data, no res/xml folder stands at all, zero ShortcutManager, ShortcutInfo or requestPinShortcut term in code, config or manifest | Manifest, res tree, repo search | Absent; long-press menu is launcher default only |
| 9 | Widgets | Zero receiver, zero android.appwidget.provider meta-data, zero AppWidgetProvider or Glance term in code, config, manifest or gradle; the three glance hits are English prose, at a glance | Manifest, gradle files, repo search | Absent; no widget picker entry |
| 10 | Tap-target substrate | Custom scheme parser answers 21 tab slugs, 4 lane slugs and surface ids against 51 catalogued and 50 visible, Rewards slugs refused while flag-hidden, query and fragment ignored, https returns null today | src/navigation.ts, commandDeck.ts, buildFlags.ts | Built; navigation only, Lane 4ay carried |
| 11 | Native tree | Two Kotlin files exact, MainActivity and MainApplication, neither reads intent extras, shortcut ids or widget broadcasts; gradle declares react-android plus conditional fresco rows only, no glance or shortcuts library | android tree read whole | Absent |
| 12 | Permissions and backup | INTERNET and VIBRATE only, legacy storage removed, allowBackup true carried undecided; outbound text share needs no permission and none is declared for it | AndroidManifest.xml | Built; allowBackup pending |

## Three roads, never one

Three roads, never one. Road one, the outbound share sheet,
stands built for text: six sites hand title plus message to
the system sheet and the user picks the recipient there, so
nothing sends, publishes, contacts or charges on the tap
itself. Its limits stand exact too: no file rides any site,
the emoji image is named unattached in the card itself, and
a save code shared to the wrong target is importable by
whoever holds it. Road two, app shortcuts, stands unbuilt:
static shortcuts need an android.app.shortcuts meta-data row
on the launcher activity plus a res/xml/shortcuts.xml the
repo does not hold, dynamic shortcuts need ShortcutManager
code that does not stand, and pinned shortcuts need a
requestPinShortcut call plus launcher support; most
launchers display four shortcuts at once, so the pick is
four doors at most, never the whole catalog. Road three,
widgets, stands unbuilt beside it: a widget needs a
receiver in the manifest, an appwidget-provider metadata
file, and either RemoteViews or a Glance dependency with
its receiver class, none of which stand; a widget is a
second rendered surface with its own update, sizing, preview
and stale-data truth, not a shortcut with a bigger icon.
Inbound share receiving is a fourth door inside road one
and stands absent too: no SEND filter means the hub never
appears in another app's share sheet, however well its own
sheet works. No road borrows another road's claim.

## Share sheet honesty

The result promise is the trap, and React Native states it
exact: on Android Share.share always resolves with
sharedAction, on iOS a dismissed sheet still resolves with
dismissedAction. So a then handler proves the sheet closed,
never that a recipient received anything, and the Pro note
packet shared overclaims on Android the moment the user
backs out of the sheet; the More note sheet opened is the
honest ceiling. Fixing that wording is a copy change held
for Aerick below, not made this lane. Title is Android
content and subject, excludedActivityTypes, tintColor and
anchor are iOS options; no site passes options at all, so
no dialogTitle stands and the sheet title is whatever the
system derives. File sharing is a different build: Android
binary share needs ACTION_SEND with a specific MIME type,
the URI in EXTRA_STREAM, a FileProvider content URI with a
temporary read grant, never a raw file path; Expo Sharing
shareAsync takes a local file URL with mimeType and
dialogTitle, and its receiving road is experimental, config
plugin first, android.enabled with single and multiple MIME
lists, an incoming deep link the parser must answer, and on
iOS a share extension target. None of that stands, the
dependency is not installed, and installing it is a native
change: new binary, no over-the-air arrival, SDK-matched
version read first. Payload honesty rides beside it: the
save export warning anyone holding the code can import this
progress is the load-bearing line and must ride any future
file form too, draft packets state not valid yet inside the
shared text itself, and the order packet states no payment
was taken in the text a recipient actually reads.

## Shortcut honesty

Static first is the cheap road and still native: meta-data
on MainActivity, res/xml/shortcuts.xml with shortcutId and
shortcutShortLabel required, short label near 10 characters
and long near 25, an intent per shortcut, adaptive icon
where possible. The intent target decides everything: a
VIEW intent on an enetworkhub surface link lands through
the Lane 4ay parser exact, tab, lane and surface, Rewards
refused, query ignored, so a shortcut can navigate and can
never claim, buy, sign or publish; an https intent lands
nowhere today because the parser rejects https, so shortcut
targets stay scheme links until the Lane 4ay https road is
picked and built. Dynamic shortcuts are context code:
ShortcutManagerCompat push, update and remove, ids stable
across updates or pinned copies break, disabled shortcuts
owe a disabled message a user can read, and every dynamic
row is a state claim that must stay true between launches.
Pinned shortcuts are the user's home screen, not the app's:
requestPinShortcut only where the launcher supports it,
explicit tap first, and Play deceptive behaviour policy
names shortcuts, icons, widgets and home screen presentation
as device features that change only with the user's
knowledge and consent and stay easily reversible, so no
silent pin, no incentivised pin, no icon swap riding a
shortcut lane. Config first or prebuild eats it: a
shortcuts.xml typed only into the checked-in native tree
has an expiry date under Continuous Native Generation, so
the meta-data and resource land through a config plugin or
a named native-tree decision in the same change set, read
back from the merged manifest after prebuild.

## Widget honesty

A widget is a broadcast surface, and every part is missing
exact: receiver exported with the APPWIDGET_UPDATE action,
android.appwidget.provider meta-data pointing at an
appwidget-provider file, sizing rows both targetCell on
Android 12 and higher and minWidth plus minHeight below it,
resizeMode, description and preview for the picker,
initialLayout, and updatePeriodMillis no more often than
hourly by Android guidance, with WorkManager the road for
anything fresher and battery the price named. Data truth is
the hard part, not the layout: the hub's boards are dated
prints fetched in-app, saves live in app-private storage a
Glance receiver reads natively or not at all, and a widget
showing a price, streak or points figure without its date
and stale standing breaks the same dated-truth rule the
in-app cards keep. Tap targets ride the scheme parser like
shortcuts, navigation only, Rewards absent from every
widget draft while flag-hidden, and a widget must render
its empty, offline and never-opened states before it
renders a number. Glance is a Kotlin dependency with
Compose-like composables that are not the app's React
components, RemoteViews memory limits apply to bitmaps, and
either road is native code in the binary: config plugin or
named native-tree decision, new build, picker preview
captured on device, no claim from a mock. Play consent
rides here too: the user adds the widget from the picker,
the app never places, moves or incentivises one silently.

## Risk rows exact, ten

| # | Risk | Evidence exact | Standing |
| --- | --- | --- | --- |
| 1 | Then handler read as delivery proof, packet shared claimed after a dismissed sheet | Android always resolves sharedAction, census row 4 | Gap named: wording fix held below |
| 2 | Save code shared to a wrong or public target, progress importable by any holder | Payload sensitivity, census row 5 | Built clean: warning rides the card, recipient is the user pick |
| 3 | File share bolted on with a raw file path, crash or unreadable attachment | No FileProvider, census rows 3 and 6 | Gated: content URI, MIME type and read grant or no file road |
| 4 | Inbound SEND filter added without a parser and payload guard, untrusted text lands in-app | No receiving road, census row 6 | Gated: allowlist handling, size bound, nothing auto-imported |
| 5 | Shortcut or widget tap targets https and lands nowhere | Parser rejects https, census row 10 | Gated: scheme targets until Lane 4ay https road lands |
| 6 | Manifest-only shortcut or widget rows eaten by clean prebuild | No plugins key, census row 7 | Gated: config first, merged manifest read back |
| 7 | Dynamic shortcut ids churn, pinned copies break or point at hidden surfaces | No shortcut code, census row 8 | Proposed: stable ids, disabled message, Rewards never a target |
| 8 | Widget shows undated price, streak or points as live truth | Dated boards in-app, census row 9 | Gated: date and stale standing on the widget face or no number |
| 9 | Silent or incentivised pin or widget placement reads as deceptive device change | Play policy source above | Built clean: user adds and pins, app never places |
| 10 | Four shortcut slots spent on doors the catalog already serves, long-press menu misleads | 50 visible surfaces, census row 10 | Proposed: four doors picked exact, held below |

## Device and CI checks exact, ten, none run this lane

Run on the rebuilt build only, never the stale APK; a check
not run proves nothing, and every frame names device, build
version, versionCode, Android version and launcher exact.
1. CI source grep gate: six Share.share sites, title plus
message only, no expo-sharing dependency, no SEND filter,
no android.app.shortcuts, no appwidget term, catalog 51 and
50, until a share, shortcut or widget lane lands and
re-pins this census in the same change set.
2. Outbound text pass: each of the six sites opens the
system sheet on device, recipient pick sends the exact text
read back in the receiving app, dismiss sends nothing and
the standing note claims no delivery.
3. Sheet failure pass: with no receiving app for the text,
each site shows its manual-copy or stays-on-device note and
nothing is lost, published or charged.
4. Payload readback pass: save code warning, snapshot name
and deck only, draft not-valid standing, order no-payment
line and emoji text-only line read exact in the shared text
itself, not only in-app.
5. Inbound absence pass: sharing text and an image from
another app never lists the hub as a target, until a
receiving lane is picked and built.
6. Shortcut pass, only if Aerick opens that road: long-press
shows the picked static shortcuts exact, each lands its tab,
lane or surface cold and warm, Rewards never appears, a
pinned copy survives update and data clear standing named.
7. Dynamic shortcut pass, only if picked: pushed, updated
and removed rows read exact in the launcher, disabled row
shows its message, stale context never stands.
8. Widget picker pass, only if Aerick opens that road:
picker lists the widget with description and preview exact,
add, resize both axes, remove and re-add read clean, empty
and never-opened states render before any number.
9. Widget truth pass, only if picked: every figure carries
its date and stale standing, offline and aged frames read
exact, tap lands through the scheme parser, update cadence
and battery cost named from the run.
10. Hermes S47 on the rebuilt build: six share landings,
sheet dismissal standing, long-press and picker absence or
picked rows exact, Rewards absence read exact; frame
columns stay blank until the device run fills them.

## Evidence log exact, twelve rows, all empty

| # | Evidence | Date | Read back exact | Standing |
| --- | --- | --- | --- | --- |
| 1 | CI grep gate census match read |  |  | Empty |
| 2 | Six outbound sheet send read |  |  | Empty |
| 3 | Dismissal no-delivery-claim read |  |  | Empty |
| 4 | Payload warning lines read |  |  | Empty |
| 5 | Inbound target absence read |  |  | Empty |
| 6 | Static shortcut landing read |  |  | Empty |
| 7 | Dynamic and pinned standing read |  |  | Empty |
| 8 | Widget picker and resize read |  |  | Empty |
| 9 | Widget dated truth read |  |  | Empty |
| 10 | Merged manifest config readback |  |  | Empty |
| 11 | Hermes S47 columns filled |  |  | Empty |
| 12 | Share shortcut widget pick landed in one change set |  |  | Empty |

## Copyable pick lines held, sixteen, none pre-selected

Share result copy: [AERICK: sheet opened wording everywhere, per-site exact, or hold]
File share: [AERICK: emoji image first, save file, order file, none, or hold]
File road: [AERICK: expo-sharing SDK-matched, native FileProvider, or hold]
Inbound share: [AERICK: text only, images, none, or hold]
Inbound landing: [AERICK: handler surface exact, import guard exact, or hold]
Shortcuts road: [AERICK: static only, static plus dynamic, none yet, or hold]
Shortcut doors: [AERICK: four doors exact with labels and icons, fewer exact, or hold]
Dynamic context: [AERICK: which state pushes rows exact, never, or hold]
Pinned prompt: [AERICK: in-app pin offer exact surface, never prompt, or hold]
Widget road: [AERICK: Glance, RemoteViews, none yet, or hold]
Widget content: [AERICK: dated board, streak, briefing time, doors only, or hold]
Widget size: [AERICK: cells and resize exact, or hold]
Widget update: [AERICK: hourly, daily, on app open only, WorkManager exact, or hold]
Config road: [AERICK: config plugin, named native-tree decision, or hold]
iOS: [AERICK: share extension and widgets same lane, later, never, or hold]
Promotion: [AERICK: packet gates upload, advisory only, or hold]

## Built, proposed, gated

Built: this packet, twelve guards, README top section,
checklist built and decide entries, bundle audit zero bundle
bytes with C1 to C5 uncut, next-cuts note, Hermes S47. The
outbound text share road itself stands built from earlier
lanes and is audited here, not rebuilt.
Proposed: share result wording fix, file share through a
picked road, inbound receiving with a payload guard, static
shortcuts on scheme targets, dynamic and pinned rows, and a
dated-truth widget, each held above for Aerick.
Gated: dependency install, config plugin, manifest and
resource change, native Kotlin, copy change, Play Console
entry, device and emulator runs, every pick line, publish.
Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED,
catalog 51 catalogued and 50 visible, live short still 118.
