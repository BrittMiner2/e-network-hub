# Large-screen and foldable posture audit packet (Jan 1, 2027; Lane 4au, 1.1.7 source, not published)

Scope: the wide screen stands measured before any wide claim
does, config, manifest, layout code, fixed widths, split-screen,
picture-in-picture and multi-window, every row tied to a file
read this lane or an official source read this lane, nothing
invented and no tier claimed. Shell (App.tsx, 15,346 bytes) and
Rewards modules untouched; Rewards stays flag-hidden and absent
from every draft. Version stays 1.1.7 (versionCode 9), READY,
NOT BUMPED. Pending picks stand exactly as filed: Lane 4ah
short description (live short still 118), Lane 4ai privacy
hosting, Lane 4aj target audience, Lane 4al store graphics,
Lane 4an What's New and tester list, Lane 4ao account facts
and recruit target, Lane 4ap countries, ladder, halt count,
managed publishing, log owner and feedback channel, Lane 4aq
watch cadence, amber lines, daily check owner, reply holder,
support email, timing and approval rule, Lane 4ar notice
owner, cadence, buffers, evidence host and account holder,
Lane 4as platform picks, Lane 4at signing picks, allowBackup,
and the four Lane 4am retention calls undecided with no default
pre-filled. No publish, Play Console entry, account, spend, APK
or AAB build claim, device run claim, WebP swap, rewards
decision, copy change, retention enactment, allowBackup flip,
signing move or version bump in this lane. No orientation,
layout, manifest or config value changed this lane; this packet
audits posture and holds every move for Aerick.

Official sources, read Jan 1, 2027: Android Developers, Large
screen app quality,
https://developer.android.com/docs/quality-guidelines/archive/adaptive/large-screen-app-quality
Behavior changes: Apps targeting Android 16 or higher,
https://android-dot-devsite-v2-prod.appspot.com/about/versions/16/behavior-changes-16
Support multi-window mode,
https://developer.android.google.cn/develop/ui/views/layout/support-multi-window-mode?hl=en
Use window size classes,
https://developer.android.com/develop/ui/views/layout/use-window-size-classes
Prepare your app for the resizability and orientation changes
in Android 17,
https://developer.android.com/blog/posts/prepare-your-app-for-the-resizability-and-orientation-changes-in-android-17
The future is adaptive: Changes to orientation and
resizability APIs in Android 16,
https://android-developers.googleblog.com/2025/01/orientation-and-resizability-changes-in-android-16.html
Re-read them against the actual AAB and the device in hand
before any posture call; the platform wording that day governs
over this packet, and no deadline, turnaround or rule stands
here that a source above does not state.

## Census exact, twelve rows

| # | Surface | Value exact | Evidence read Jan 1, 2027 | Standing |
| --- | --- | --- | --- | --- |
| 1 | Package and version | com.thenetwork.hub, 1.1.7, versionCode 9 | app.json, package.json, android/app/build.gradle | Built, READY NOT BUMPED |
| 2 | Orientation lock | app.json orientation portrait; manifest MainActivity screenOrientation portrait; one activity only | app.json, android/app/src/main/AndroidManifest.xml | Built; ignored on large screens at derived target 36, row 2 below |
| 3 | Resizability attributes | No resizeableActivity, minAspectRatio or maxAspectRatio anywhere in the source manifest; no appCategory; no PROPERTY_COMPAT_ALLOW_RESTRICTED_RESIZABILITY opt-out | Source manifest search this lane | Built absent; default and ignore rules below govern |
| 4 | Config changes | configChanges keyboard, keyboardHidden, orientation, screenSize, screenLayout, uiMode, smallestScreenSize, assetsPaths; launchMode singleTask; windowSoftInputMode adjustResize | Source manifest MainActivity | Built; activity handles the named changes itself |
| 5 | Picture-in-picture | No supportsPictureInPicture in the manifest; no enterPictureInPictureMode, isInPictureInPictureMode or isInMultiWindowMode call in App.tsx or src | Manifest and code search this lane | Not built; no video surface named in the tree |
| 6 | Window layout element | No layout element, no minWidth or minHeight manifest value, no defaultWidth, defaultHeight or gravity | Source manifest search this lane | Built absent; no minimum window size declared |
| 7 | Shell layout | One ScrollView in App.tsx wraps every tab; content padding 20, paddingTop 56, paddingBottom 36; no maxWidth anywhere in App.tsx or src | App.tsx, src/screens/shared.tsx styles.content | Built single column; wide windows stretch the column |
| 8 | Tab bar | Bottom tabBar flex row, six visible tabs (Home, Ideas, Watchlist, E School, Pro, More), each tabBtn flex 1, minHeight 48, paddingHorizontal 6 on the bar; Rewards hidden by flag | App.tsx TABS, src/screens/shared.tsx tabBar and tabBtn, src/buildFlags.ts | Built; bar stretches full width, no rail |
| 9 | Breakpoints | Zero useWindowDimensions, zero breakpoint or WindowSize code, zero numColumns, zero FlatList, zero Modal in App.tsx and src; Dimensions.get called twice, both for the static bottom inset | Code search this lane, App.tsx BOTTOM_INSET | Built absent; layout never reads window width |
| 10 | Hero art | HeroBanner on Home and E School only; heroWrap marginHorizontal -20, marginTop -56; heroImg minHeight 340; heroText paddingTop 120; both heroes 1080 by 608 JPEG, resizeMode cover | src/design/components.tsx, App.tsx, src/screens/ESchool.tsx, assets listing | Built; cover crop widens with the window, height floor fixed |
| 11 | SDK levels | minSdk 24, targetSdk 36, compileSdk 37 derived; app build.gradle reads rootProject.ext only | Lane 4as packet derivation, android/app/build.gradle | Derived, not verified on a fresh build |
| 12 | Tablet flag | app.json ios supportsTablet true beside orientation portrait; no Android tablet or foldable flag stands in app.json | app.json ios and orientation fields | Built as filed; iOS flag proves no Android posture |

## Requirement rows exact, eight

1. Quality tiers: Tier 3 (basic) large screen ready means the
app runs full screen or full window in multi-window mode, is
not letterboxed, does not run in compatibility mode, completes
critical flows with a less than optimal layout, and gives basic
keyboard, mouse, trackpad and stylus support. Tier 2 (better)
large screen optimized means layout optimizations for all
screen sizes and configurations plus enhanced external input.
Tier 1 (best) large screen differentiated means an experience
designed for tablets, foldables and ChromeOS, with multitasking,
foldable postures, drag and drop and stylus where applicable.
No tier is claimed for this tree; the census above is the
evidence a tier call would have to stand on.
2. Target 36 ignore rule: for apps targeting Android 16, API
level 36, orientation, resizability and aspect ratio
restrictions no longer apply on displays with smallest width
at or above 600dp; apps fill the entire display window
regardless of aspect ratio or preferred orientation, and
pillarboxing is not used. The ignored manifest attributes and
runtime APIs are screenOrientation, resizeableActivity (spelled
resizableActivity on the behavior page), minAspectRatio,
maxAspectRatio, setRequestedOrientation and
getRequestedOrientation; the ignored orientation values include
portrait and landscape with their reverse, sensor and user
variants. This tree derives targetSdk 36 and locks portrait in
two places, so on a tablet or unfolded foldable at or above
600dp smallest width the lock is ignored and the single column
fills the window, if the fresh AAB confirms the derived target.
3. Exceptions exact: the ignore rule does not apply to games
based on the android:appCategory flag, to users who explicitly
opt in to the app default behavior in device aspect ratio
settings, or to screens smaller than sw600dp. This tree sets no
appCategory, so no game exception stands on current evidence,
and the portrait lock still governs phones below sw600dp.
4. Temporary opt-out and its end: at target 36 an activity or
the whole application can temporarily opt out with the
PROPERTY_COMPAT_ALLOW_RESTRICTED_RESIZABILITY manifest property
set true, which places the app in compatibility mode under the
previous behavior. The Android 17 source states API level 37
removes the developer opt-out for orientation and resizability
restrictions on large screen devices, and an app that opted out
at target 36 is impacted only after it targets API level 37.
This tree carries no opt-out today; adding one is a pick below,
never a silent default.
5. Multi-window defaults: resizeableActivity defaults to true
for apps targeting API level 24 or higher when unspecified, and
this tree derives minSdk 24 and targetSdk 36 with the attribute
absent, so split-screen and desktop windowing entry stands
allowed by default. On large screens at target 31 or higher all
apps support multi-window regardless of configuration, with
compatibility mode when resizeableActivity is false; at target
36 the attribute is ignored at or above 600dp smallest width.
On small screens, resizeableActivity false would block
multi-window regardless of minimum size; this tree does not set
it false.
6. Continuity bar: Tier 3 LS-C1 asks the app to fill the
available area, handle configuration changes and retain or
restore state through rotation, folding and unfolding, and
window resizing in split-screen and desktop windowing, with
scroll position maintained, typed text retained and keyboard
state restored; LS-C2 asks combinations, resizing followed by
rotation or rotation followed by folding. This tree declares
configChanges for orientation, screenSize, screenLayout and
smallestScreenSize, so the activity is not destroyed for those
changes on current manifest evidence; scroll, typed text and
keyboard survival across a real fold, rotate and resize still
needs the device checks below, and no survival is claimed here.
7. Tier 2 layout bar: responsive and adaptive layouts by window
size class, navigation rails that expand on larger windows,
grid columns that scale with window size, two-pane layouts
where appropriate, bottom sheets and buttons and text fields
that do not stretch full width on large screens, images at
proper resolution not stretched or cropped, touch targets at
least 48dp. Window size classes read compact width below
600dp, medium width 600dp to below 840dp, expanded width 840dp
to below 1200dp, large width 1200dp to below 1600dp. This tree
has no breakpoint, no rail, no pane and no maxWidth, so Tier 2
layout work is proposed below, not built.
8. Picture-in-picture bar: Tier 1 LS-M3 names picture-in-picture
entry and exit in portrait and landscape, folded and unfolded,
and in multi-window, where applicable; the multi-window source
ties PiP to continued video playback and the manifest attribute
supportsPictureInPicture on the activity. This tree declares
no PiP attribute, makes no PiP call and names no video playback
surface, so PiP stands not applicable on current evidence and
no PiP claim, badge or store line is owed until a video surface
exists and Aerick picks the road.

## Screen and component census exact

Counts read from source this lane; Card counts include the
shared Card wrapper, GlowCard counts the design component
direct, Rewards counts stand flag-hidden and unshipped in the
Play-default build.

| Screen | File bytes | Cards | Buttons | Rows | Text inputs | Layout note exact |
| --- | --- | --- | --- | --- | --- | --- |
| Home (shell) | App.tsx 15,346 whole shell | 5 Card | 10 Btn | 6 Row | 0 | HeroBanner, MarketPanel, NewsPanel, Command Deck, Surface Finder, single column |
| Ideas | 2,633 | 2 Card | 3 Btn | 1 Row | 0 | Text hero at 38, single column |
| Watchlist | 8,997 | 3 Card | 3 Btn | 4 Row | 3 | Text hero at 38, dated board rows, single column |
| E School | 293,659 | 62 Card | 191 Btn | 175 Row | 20 | HeroBanner, Play World Daily Tools lanes, 62 btnRow groups, single column |
| Pro | 9,801 | 5 Card | 10 Btn | 7 Row | 0 | Text hero at 38, catalog and cart, single column |
| More | 12,809 | 6 Card | 7 Btn | 6 Row | 1 | Text hero at 38, emoji grid width 22 percent, single column |
| Rewards (flag-hidden) | 21,465 | 11 GlowCard | 0 Btn, 2 Pressable | 22 Row | 0 | Chip row wraps, sub bar row, absent unless the flag is true |
| LivePanels (Home) | 18,083 | 2 GlowCard | 0 Btn, 2 Pressable | 0 | 0 | Quote head row space-between, single column |
| Shared primitives | 13,573 | 1 Card in Finder | 3 Btn in Finder | 1 Row in Finder | 1 Finder search | Row flexShrink 1 both sides, btnRow wraps with gap 8 |
| Design components | 13,140 | GlowCard definition | PillButton definition | none | 0 | Hero, section rule width 72, sparkline flex bars |

Fixed and fluid widths exact, the whole list: section rule
width 72; emblem ring size 74 on Home and 64 default, image
size minus 10; emblem dot 13 by 13; live dot 9 by 9; sparkline
bar flex 1 with minWidth 3, the one minWidth in the tree; card
crown width 100 percent; progress bar fill width by percent;
emoji tile width 22 percent with minHeight 84 and emoji image
52 by 52; tab button flex 1 with minHeight 48; content padding
20 with no maxWidth; hero minHeight 340 with paddingTop 120.
No other fixed width, maxWidth or column count stands in
App.tsx or src. Rows survive width by flexShrink on both sides;
buttons survive by wrap in btnRow groups; text fields, cards
and the tab bar stretch to the full window width with no cap.

## Risk rows exact, ten

| # | Risk | Evidence | Fix road |
| --- | --- | --- | --- |
| 1 | Portrait lock read as large-screen behavior | Portrait in app.json and manifest, derived target 36 | Proposed: posture pick below; lock ignored at or above 600dp if target confirms |
| 2 | Single column stretches unreadable wide | One ScrollView, padding 20, zero maxWidth, zero breakpoints | Proposed: maxWidth cap or two-pane road, Aerick pick, device proof first |
| 3 | Buttons and text fields stretch full width | Btn and saveInput carry no maxWidth; Tier 2 names both | Proposed: cap widths at medium and expanded classes, held below |
| 4 | Bottom tab bar strands on wide windows | Six flex tabs, no rail, Tier 2 names rails on larger windows | Proposed: rail at medium or expanded, or keep bar by pick |
| 5 | Hero crop and height floor misread wide | 1080 by 608 cover, minHeight 340, paddingTop 120 fixed | Proposed: wide hero check on tablet and foldable frames below |
| 6 | State loss on fold, rotate or resize | configChanges declared, no device survival read stands | Gated: device checks 3 to 6 below before any continuity claim |
| 7 | Split-screen divider crushes rows and fields | No layout minimum declared, rows flexShrink, fields uncapped | Gated: split checks below; minimum size is a pick, not a default |
| 8 | Bottom inset stale after resize or fold | BOTTOM_INSET computed once at module load from Dimensions.get, floor 48 | Proposed: reactive inset road held below; no shell edit this lane |
| 9 | Game exception assumed without appCategory | No appCategory in manifest, games in E School only | Built clean: no exception claimed; category pick held below |
| 10 | PiP or tier badge claimed without a surface | No PiP attribute, call or video surface; no tier evidence run | Built clean: no claim stands; PiP road held below |

## Device and CI checks exact, ten, none run this lane

Run on the rebuilt build only, never the stale APK; a check
not run proves nothing, and every frame names device, window
size in dp, orientation, posture and build version exact.
1. Tablet emulator or device at or above 600dp smallest width,
portrait and landscape: Home, E School, Watchlist and More fill
the window with no letterbox, tab bar reachable, hero crop and
type legible, Rewards tab absent.
2. Foldable emulator or device folded, unfolded, tabletop and
book posture where the device offers them: same four tabs fill
each window, no clipped card, button or field at any posture.
3. Continuity pass: scroll E School mid-card, type in the
Finder and a save field, then rotate, fold, unfold and resize;
scroll position, typed text and keyboard state read exact
against LS-C1, combinations against LS-C2.
4. Split-screen pass: enter split from Recents beside a second
app, drag the divider larger and smaller both orientations,
exit by divider; no crash, essential controls visible, rows
and fields readable at the smallest split the device allows.
5. Desktop windowing pass where the device offers it: freeform
resize across compact, medium and expanded widths, rapid
resizes in succession; layout, tab bar and hero read exact at
600dp and 840dp boundaries.
6. Keyboard and pointer pass: external keyboard text entry and
Tab order on Finder and E School fields, mouse or trackpad
click, select and scroll; basic Tier 3 input read exact, no
hover or shortcut claim beyond what the run shows.
7. CI manifest read on the fresh merged manifest: screenOrientation,
resizeableActivity, supportsPictureInPicture, appCategory and
the opt-out property read exact as merged, targetSdk read from
the artifact, derived values replaced by artifact values.
8. CI source grep gate: orientation values in app.json and
manifest agree, zero maxWidth and breakpoint claims match the
packet census until a layout lane lands, catalog 51 and 50.
9. Screenshot frames for the store packet: tablet portrait,
tablet landscape, foldable unfolded and split-screen frames
captured on the rebuilt build only, stale 1.1.0 root shots
never upload, framing pick from Lane 4al still held.
10. Hermes S42 on the rebuilt build: large-screen landings,
split and resize survival notes and Rewards absence read exact;
frame columns stay blank until the device run fills them.

## Evidence log exact, twelve rows, all empty

| # | Evidence | Date | Read back exact | Standing |
| --- | --- | --- | --- | --- |
| 1 | Fresh AAB targetSdk and merged manifest read |  |  | Empty |
| 2 | Tablet portrait and landscape frames |  |  | Empty |
| 3 | Foldable folded and unfolded frames |  |  | Empty |
| 4 | Tabletop and book posture read |  |  | Empty |
| 5 | Rotate fold resize continuity read |  |  | Empty |
| 6 | Split-screen divider pass |  |  | Empty |
| 7 | Desktop windowing boundary pass |  |  | Empty |
| 8 | External keyboard and pointer pass |  |  | Empty |
| 9 | Hero crop wide read |  |  | Empty |
| 10 | Tab bar or rail wide read |  |  | Empty |
| 11 | Store frames captured and Hermes S42 columns filled |  |  | Empty |
| 12 | Posture pick landed in one change set |  |  | Empty |

## Copyable pick lines held, sixteen, none pre-selected

Posture: [AERICK: Tier 3 ready road, Tier 2 optimized road, Tier 1 differentiated road, or hold]
Orientation: [AERICK: keep portrait lock, drop lock all sizes, sensor road, or hold]
Opt-out: [AERICK: no opt-out, activity opt-out at target 36, application opt-out, or hold]
Content cap: [AERICK: maxWidth cap exact dp, full width stretch, two-pane road, or hold]
Breakpoints: [AERICK: 600 and 840 classes, 600 only, custom exact, or hold]
Navigation: [AERICK: bottom bar all sizes, rail at medium, rail at expanded, or hold]
Panes: [AERICK: single column, list-detail where named, supporting pane, or hold]
Buttons fields: [AERICK: cap exact dp, stretch full width, grid road, or hold]
Hero wide: [AERICK: cover as built, taller wide hero, capped hero width, or hold]
Emoji grid: [AERICK: 22 percent tiles, fixed column count by class, or hold]
Split minimum: [AERICK: no minimum, layout minWidth exact, layout minHeight exact, or hold]
Picture-in-picture: [AERICK: not applicable no video, PiP road with video surface, or hold]
App category: [AERICK: no category, game category road, other exact category, or hold]
Inset road: [AERICK: static floor as built, reactive inset lane, or hold]
Evidence owner: [AERICK: Aerick runs device checks, Verdaura logs frames exact, or hold]
Promotion: [AERICK: posture packet gates upload, advisory only, or hold]

## Built, proposed, gated

Built: this packet, twelve guards, README top section,
checklist built and decide entries, bundle audit zero bundle
bytes with C1 to C5 uncut, next-cuts note, Hermes S42.
Proposed: content cap, breakpoints, rail, panes, button and
field caps, wide hero, split minimum and reactive inset roads,
each held above for Aerick.
Gated: orientation or manifest move, opt-out property, layout
lane, device and emulator runs, screenshot capture, tier or
PiP claim, Play Console entry, every pick line, publish.
Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED,
catalog 51 catalogued and 50 visible, live short still 118.
