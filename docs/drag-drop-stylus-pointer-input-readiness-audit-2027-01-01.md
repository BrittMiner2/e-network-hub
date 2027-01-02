# Drag and drop, stylus and pointer input readiness audit packet (Jan 1, 2027; Lane 4f4, 1.1.7 source, not published)

Scope: drag and drop whole as one family, the View.OnDragListener and
onDragEvent roads, startDragAndDrop and the deprecated startDrag road,
DragEvent actions, ClipData and ClipDescription drag payloads, the
DragShadowBuilder shadow road, drop targets inside the app and across
apps in multi-window, DRAG_FLAG_GLOBAL and URI grant flags,
requestDragAndDropPermissions, expo and React Native drag libraries,
PanResponder, gesture-handler and reanimated gesture roads, long-press
handlers as drag starters, reorderable and sortable list roads, deck and
card drag implications, stylus and pointer input whole beside it,
MotionEvent tool types, TOOL_TYPE_STYLUS, TOOL_TYPE_ERASER,
TOOL_TYPE_MOUSE and TOOL_TYPE_FINGER, pressure, size, tilt and
orientation reads, hover and ACTION_HOVER roads, pointer capture, stylus
buttons, palm rejection, handwriting input into text fields, InputDevice
sources, mouse right-click and context menu roads, trackpad scroll,
keyboard focus and D-pad seeds, the JavaScript touch model under every
surface, Pressable and Touchable counts, onPressIn, onPressOut and
onLongPress sites, hitSlop, pressRetentionOffset and delayLongPress
standing, ScrollView gesture competition, and the Finder, deck and quiz
interaction surfaces exact, measured in source before any dependency,
manifest, theme, layout, behavior, account, server, spend or device
claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden
and absent from every draft. Version 1.1.7 (versionCode 9), READY, NOT
BUMPED. Catalog 51 catalogued and 50 visible (Rewards flag-hidden).
Prior check exact: docs holds clipboard text selection input keyboard
forms, non-Btn Pressable, text field image interactive census,
accessibility inclusive design, large screen foldable posture, TV Wear
Auto form factor, predictive back gesture, edge-to-edge, splash,
launcher icon (Lane 4f2) and audio focus media session volume keys (Lane
4f3), but no prior packet takes the drag and drop, stylus and pointer
input mechanism itself whole, so this packet takes that family and
cross-references those lanes, never redoing the clipboard census or the
D-pad seed census. Every Lane 4ah to 4f3 pick, allowBackup itself and
the four retention calls still pending, none pre-selected. Baseline
first, file-loss named exact: staging workspace/tmp/hub-4f3 stood at 247
files hash-matched file by file against the main tree with zero
clobbered or missing files restored, recovery zip
workspace/tmp/hub-4f3-recovery.zip at 285 entries, 6,186,523 bytes,
SHA-256
a2ad14431d8c23f5b6b0131a285d04d3c4ca17d731fcf0af63edf7cc6bcba413,
testzip clean, and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4f3-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified direct
by count, size and digest before this packet. Logic 2,384 PASS
enumerated and rewards 31 plus 8 re-enumerated, typecheck clean, Hermes
S1 to S107, Finder 51 catalogued and 50 visible, App.tsx 15,346 bytes,
before this packet. Restore check first in the exec-created writer, and
restore-check, write and verify ran as one act. No publish, Console
entry, dependency, manifest, theme, layout, permission, behavior,
account, server, spend, signing, version bump or device run in this
lane. This packet audits readiness and holds every move for Aerick, the
tap-only deck and the long-press copy road with no handler first among
them.

Official sources, read Jan 1, 2027: Android Developers, Drag and drop in
multi-window mode,
https://developer.android.com/develop/ui/views/touch-and-input/drag-drop/multi-window
Android Developers, Advanced stylus features,
https://developer.android.com/develop/ui/views/touch-and-input/stylus-input/advanced-stylus-features
Android Developers, Large screen app quality, last updated 2026-01-21,
https://developer.android.com/docs/quality-guidelines/archive/adaptive/large-screen-app-quality
Re-read them against the actual build, the Play Console project in hand
and the device in hand before any input call; the platform wording that
day governs over this packet, and no deadline, quota, limit or rule
stands here that a source above does not state. Drag facts used: devices
on Android 7.0, API 24, or higher support multi-window drag and drop
between apps; the source app provides the data and should set
DRAG_FLAG_GLOBAL to let data cross to another app; cross-app data rides
a content URI with DRAG_FLAG_GLOBAL_URI_READ,
DRAG_FLAG_GLOBAL_URI_WRITE, or both; the target app calls
requestDragAndDropPermissions immediately before handling dropped data
and releases the permission when done, or the system releases it when
the activity is destroyed; the source starts the road with
startDragAndDrop carrying ClipData, a DragShadowBuilder and flags, and
the target answers through View.OnDragListener on DragEvent actions such
as ACTION_DROP. Stylus facts used: MotionEvent exposes stylus pressure,
orientation, tilt, hover and palm detection; getToolType separates
TOOL_TYPE_STYLUS from TOOL_TYPE_ERASER; AXIS_PRESSURE, AXIS_ORIENTATION,
AXIS_TILT and AXIS_DISTANCE carry the axis data, pressure commonly 0 to
1 with higher values possible by calibration, tilt 0 perpendicular and
pi over 2 flat, hover distance manufacturer dependent and never precise
enough for app-critical calls; palm rejection cancels the unwanted
motion set through ACTION_CANCEL, and FLAG_CANCELED from Android 13, API
33, marks a pointer up as unintentional so the app undoes that motion
set. Large screen quality facts used: Tier 3 basic support names
keyboard, mouse, trackpad and stylus; LS-I2 asks basic mouse or trackpad
click, select and scroll; LS-S1 says basic stylus input is the same as
touch input and all apps support it with no special development, and
LS-S1.1 says EditText components support stylus writing in text fields
by default on Android 14, API 34, and higher; Tier 2 LS-I7 asks options
menus by right-click, LS-I9 asks hover states on actionable elements;
Tier 1 LS-D1 asks drag and drop between views and across apps by touch,
mouse, trackpad and stylus, LS-S2 drawing and erasing, LS-S3 stylus drag
and drop, and LS-S4 low latency, pressure, tilt and palm rejection. AEP
standing exact: no AEP input, stylus or drag guideline stood in the AEP
guideline search read this lane, the large screen tiers are a quality
guideline and not an AEP enrollment, and no enrollment stands in this
tree, so the tier lines stand as pick floors, never a present failure
claim. Whether a named stylus hovers, a palm cancels, a mouse
right-click answers, a trackpad scrolls the one ScrollView, or
handwriting lands in a React Native text field is device evidence owed,
and nothing in this packet claims a gesture outcome it has not felt.

## Census exact, twelve rows

1. SDK, config and manifest exact: android/app/build.gradle reads
   compileSdk, minSdkVersion and targetSdkVersion from rootProject.ext
   with no literal values in the app tree; the installed React Native
   0.88.2 version catalog derives compileSdk 37, targetSdk 36 and minSdk
   24, so the API 24 multi-window drag road covers the whole supported
   range, FLAG_CANCELED palm marking covers API 33 and higher, and
   default EditText handwriting covers API 34 and higher, each as
   platform standing and never app code. app.json carries name The E
   Network, slug e-network-hub, version 1.1.7, orientation portrait,
   userInterfaceStyle dark, scheme enetworkhub, android package
   com.thenetwork.hub, versionCode 9 and blockedPermissions
   READ_EXTERNAL_STORAGE and WRITE_EXTERNAL_STORAGE exact; permissions
   counts zero, plugins stands absent, and no drag, stylus, pointer,
   mouse or input config stands anywhere in app.json, with no app.config
   file in the tree. The single manifest declares INTERNET once, VIBRATE
   once, and the two legacy storage permissions each once with tools
   node remove; uses-feature counts zero, so no
   android.hardware.touchscreen, stylus or mouse feature declaration
   stands, no service or receiver element stands, the two intent filters
   stand launcher and the enetworkhub scheme exact, queries names https
   VIEW exact, portrait orientation stands on the activity, and
   allowBackup true stands retained undecided.

2. Native drag and drop exact: MainActivity.kt carries setTheme before
   super.onCreate, createReactActivityDelegate and
   invokeDefaultOnBackPressed exact, and MainApplication.kt carries the
   React Native load road exact. OnDragListener counts zero in both
   files, setOnDragListener counts zero, onDragEvent counts zero,
   startDragAndDrop counts zero, startDrag counts zero, DragEvent counts
   zero, ClipData and ClipDescription count zero, DragShadowBuilder
   counts zero, ACTION_DRAG and ACTION_DROP count zero, DRAG_FLAG_GLOBAL
   and every URI grant flag count zero, requestDragAndDropPermissions
   counts zero, DragStartHelper counts zero, and no drag source, drag
   shadow, drop target or cross-app permission road stands in app native
   code, the manifest, app.json or the gradle files. A card, code, link
   or file dragged from another app therefore has no declared target to
   land on in source, and nothing in the hub can start a system drag;
   what a long-press on selectable text does inside a text view is row
   4, named apart and never a drag road.

3. JavaScript drag and gesture exact: the five runtime dependencies
   stand expo, expo-file-system, expo-status-bar, react and
   react-native, and react-native-gesture-handler,
   react-native-reanimated, react-native-draggable-flatlist, every
   reorderable, sortable and drag package counts zero in package.json,
   package-lock.json and node_modules alike. Across App.tsx, index.ts
   and src, PanResponder counts zero, GestureDetector and GestureHandler
   count zero, gesture-handler and reanimated count zero,
   useAnimatedGesture, useAnimatedStyle and withSpring count zero,
   Draggable and draggable count zero, reorderable, Reorderable,
   sortable and Sortable count zero, onDrag counts zero, and the word
   gesture counts zero and swipe counts zero as words. Animated stands
   only on the anchor pulse in scrollAnchors, three Animated calls with
   one useNativeDriver and one Animated.View at pointerEvents none, a
   highlight ring and never a dragged element. No gesture recognizer,
   pan road, fling road or reorder road stands in any JavaScript or
   TypeScript source; every movement a user makes today is the one
   ScrollView scroll or a press, row 9 exact.

4. Long-press exact: onLongPress counts zero across App.tsx, index.ts
   and src, delayLongPress counts zero, onLongClick counts zero, and no
   long-press handler stands on any Pressable, Btn, card, tab or row.
   The long-press road that does stand is selectable text copy: four
   Text selectable sites exact, save export code, streak sync code and
   PvP snapshot code in ESchool and the Discord emoji code in More, with
   long-press wording on six lines case-insensitive, save code ready,
   streak sync note, streak readiness detail, More copy route comment,
   More note state and the Discord code line itself, each naming
   long-press to copy exact. Clipboard counts zero, setStringAsync and
   getStringAsync count zero, and Share.share stands six times as the
   other copy-adjacent road. So the only long-press a user can perform
   is the platform text selection road on four code lines, unnamed by
   any app handler, with no delay setting, no haptic, no spoken label
   naming the copy state, and no drag starter behind it; whether a named
   device shows selection handles, a copy toolbar, or a stylus selection
   road is device evidence owed.

5. Deck, card and reorder exact: the collection deck toggles by tap
   exact, one Pressable per shown card calling toggleDeck on press with
   selected state spoken through deckCardReadiness, deck.includes
   filtering the deck array in place, and copy naming tap a card above
   to deck it. Sort stands as a cycling Btn through CARD_SORTS, type and
   rarity filters cycle by Btn, shuffle stands five times as game
   dealing wording, and sort calls stand 34 times as data ordering in
   logic, false positives exact and never a user reorder. No card can be
   dragged into the deck, no deck order can be rearranged by hand, no
   hand, lineup, binder or loadout order is user-set beyond tap
   inclusion, and the Finder collection-deck door names deckbuilder,
   hand, loadout, binder and lineup keywords for a tap surface. Quiz
   answers stand as Btn taps exact, Answer label per option with attempt
   standing spoken, no drag answer, no swipe answer and no long-press
   answer. A future drag deck would be a new interaction model over the
   same toggle state, not a switch on an existing road, and its
   accidental-drag against scroll cost is the first risk row.

6. Stylus and pointer native exact: MotionEvent counts zero in app
   native and JavaScript sources, getToolType counts zero,
   TOOL_TYPE_STYLUS, TOOL_TYPE_ERASER, TOOL_TYPE_MOUSE and
   TOOL_TYPE_FINGER count zero each, getPressure, getSize,
   getOrientation and getAxisValue count zero, AXIS_TILT,
   AXIS_ORIENTATION, AXIS_PRESSURE and AXIS_DISTANCE count zero,
   ACTION_HOVER, ACTION_HOVER_ENTER, ACTION_HOVER_MOVE and
   ACTION_HOVER_EXIT count zero, BUTTON_STYLUS_PRIMARY and
   BUTTON_STYLUS_SECONDARY count zero, InputDevice counts zero,
   SOURCE_STYLUS, SOURCE_MOUSE, SOURCE_TRACKBALL and SOURCE_TOUCHPAD
   count zero, palm counts zero, handwriting counts zero, and the words
   stylus, mouse, trackpad, hover and tilt count zero in app source, pen
   counts zero as a word, and pressure stands four times as timer
   pressure, comeback pressure and a Finnhub snapshot field, false
   positives exact. No app code can tell a stylus from a finger, an
   eraser from a nib, or a mouse from a touch today; basic
   stylus-as-touch stands on platform standing alone, row 12 exact, and
   every advanced axis is unread.

7. Hover, mouse and context exact: onHoverIn and onHoverOut count zero
   in app source, hovered counts zero, onPointerDown, onPointerEnter,
   onPointerMove and every onPointer handler counts zero, pointer
   capture counts zero in every spelling, setPointerCapture and
   releasePointerCapture count zero, onContextMenu and contextMenu count
   zero, right-click wording counts zero, BUTTON_SECONDARY counts zero,
   and pointerEvents stands once exact, none on the anchor pulse ring so
   the ring never eats a touch. No hover state, tooltip, fly-out, cursor
   shape, context menu or secondary-button road stands on any Btn, tab,
   card or link; a mouse user gets press and scroll roads only, with
   focus standing from row 8 as the only pre-press signal, and that
   signal rides keyboard focus, never hover. Trackpad two-finger scroll,
   pinch, secondary tap and mouse wheel standing over the one ScrollView
   is device evidence owed, and LS-I7 right-click menus and LS-I9 hover
   states stand unmet in source as Tier 2 pick floors.

8. JavaScript touch model exact: Pressable JSX stands 12 times exact,
   tab bar in App, retry and news link in LivePanels, Rewards sub-tab
   and cashout rail flag-hidden, design components, resume fight, E
   School lane tabs and deck card in ESchool, emoji design and channel
   link in More, and the shared Btn definition; Btn JSX stands 227
   times, 191 in ESchool, 10 in App, 10 in Pro, 7 in More, 3 each in
   Ideas, Watchlist and shared, and onPress assignment stands 251 times.
   TouchableOpacity, TouchableHighlight, TouchableWithoutFeedback and
   TouchableNativeFeedback count zero each. onPressIn counts zero,
   onPressOut counts zero, delayPressIn and delayPressOut count zero,
   pressRetentionOffset counts zero, delayLongPress counts zero,
   android_ripple counts zero, onResponder and every responder handler
   counts zero, and onTouchStart, onTouchMove and onTouchEnd count zero.
   hitSlop stands once exact, hitSlop 4 on the shared Btn, so every Btn
   carries the same four-unit slop and the eleven other Pressable sites
   carry none. Installed Pressability defaults read direct stand
   delayLongPress 500 ms, minPressDuration 130 ms, press rect offsets
   bottom 30 left 20 right 20 top 20, and long-press deactivation
   distance 10, all inherited and unnamed in app source. onFocus and
   onBlur stand twice each exact, shared Btn gold focus ring and Finder
   search field border, focusable counts zero, nextFocus counts zero,
   hasTVPreferredFocus counts zero and autoFocus counts zero, so D-pad
   and keyboard focus seeds stand as two focus rings with no focus order
   map.

9. Scroll and gesture competition exact: ScrollView JSX stands once
   exact, the App shell scroll wrapping every tab, with
   keyboardShouldPersistTaps handled, keyboardDismissMode on-drag,
   onScroll writing scrollYRef at scrollEventThrottle 64, and a
   RefreshControl pull road; ScrollView word stands four times, import,
   JSX, closing tag and the scrollAnchors type road. FlatList,
   SectionList and VirtualizedList count zero, nestedScrollEnabled
   counts zero, horizontal counts zero, pagingEnabled counts zero,
   scrollEnabled counts zero, directionalLockEnabled counts zero, and
   onScrollBeginDrag, onScrollEndDrag and momentum handlers count zero.
   Finder results, deck cards, quiz options, settings toggles and every
   Btn therefore compete inside one vertical scroll with no nested
   gesture arena, no horizontal lane and no swipe surface; a press that
   moves becomes scroll by platform responder standing, a pull at the
   top becomes refresh, and keyboard dismissal rides the drag itself
   through on-drag, the one drag word in app source exact. Any future
   drag, reorder or swipe road must win its gesture against this one
   scroll and the refresh pull without stealing either, and that contest
   is unbuilt and unmeasured.

10. Finder, deck, quiz and text surfaces exact: Surface Finder stands in
   shared with one TextInput search field, returnKeyType search,
   onSubmitEditing opening the top match, Clear Btn keeping focus,
   starter and suggestion Btn rows, and result Btn rows navigating to
   tab, lane and card anchor; no result can be dragged, long-pressed,
   hovered or right-clicked in source. TextInput JSX stands 25 times,
   keyboardType 10 times, returnKeyType 3 times, onSubmitEditing once,
   and no handwriting, stylus or input-method setting stands on any
   field, so Android 14 EditText handwriting standing meets React Native
   fields whose handwriting behavior is device evidence owed, never a
   source claim. Deck surface exact stands row 5, quiz surface exact
   stands row 5, settings stand four toggles exact, confirmDestructive,
   largeText, reduceMotion and showOnboarding, with no drag, stylus,
   hover, mouse, long-press or pointer field, and the More settings card
   rows stand the same four exact. No app road lets Aerick or a user arm
   a drag, tune a long-press, silence a hover, or name a pointer
   preference; every standing rides platform and framework defaults,
   unnamed in source.

11. Deep link, Finder and labels exact: drag, drop, stylus, pen, mouse,
   pointer, hover, pressure, reorder, swipe and gesture deep routes all
   parse null, ten exact, while home, more and market resolve exact and
   surface/settings resolves exact. Finder drag, stylus, mouse, pointer,
   hover, pressure, reorder, swipe, gesture, touch, tap, keyboard,
   focus, trackpad, handwriting, palm, eraser and tilt searches land no
   door, seventeen exact; drop lands creator-studio, esc-combat,
   claimables and erainbow on creator drop, monster drops and airdrop
   keywords, pen lands daily-checklist on open and done substrings,
   scroll lands esc-combat and esc-crafting on scroll wording, deck
   lands collection-deck, command-deck and galactic-battle, card lands
   eight card surfaces, and quiz lands quiz, false positives named exact
   and never an input door. 278 accessibilityLabel sites in the tsx
   sources name no drag, stylus, pen, mouse, pointer, hover, pressure,
   reorder, swipe, gesture or scroll state; drop stands on six label
   lines as Drop title and drop draft wording, copy on two as recovery
   copy and share copy, and tap on fourteen as tap again confirm
   wording, false positives exact.

12. Framework and program standing exact: installed expo is 58.1.4,
   react-native is 0.88.2, expo-modules-core is 58.2.3 and the five
   runtime dependencies stand expo, expo-file-system, expo-status-bar,
   react and react-native, with no gesture, drag, reorder or stylus
   package in package, lockfile or node_modules. Installed React Native
   PointerEvent read direct maps TOOL_TYPE_FINGER to touch,
   TOOL_TYPE_STYLUS to pen and TOOL_TYPE_MOUSE to mouse, and every other
   tool type, eraser included, to unknown; tiltX, tiltY, twist and
   tangentialPressure stand hardcoded 0, pressure stands synthetic 0.5
   in active button state and 0 otherwise with the source comment
   assuming pressure unsupported, width and height ride touchMajor
   except mouse and click at 1, and hover support rides a MotionEvent
   flag or SOURCE_MOUSE exact. Installed Pressability carries onHoverIn
   and onHoverOut roads the app never names, PanResponder ships in the
   framework and the app never imports it, and the long-press, press
   rect and min duration defaults stand row 8 exact. LS-S1 basic
   stylus-as-touch and LS-I2 basic mouse click, select and scroll stand
   as platform and framework inheritance, LS-D1 drag, LS-S2 drawing,
   LS-S3 stylus drag, LS-S4 advanced stylus, LS-I7 right-click and LS-I9
   hover stand unmet in source, and no AEP input guideline or enrollment
   stands, so every tier line is a pick floor and an upgrade can move
   the pointer mapping, pressure synthesis or hover road with no diff in
   app source to review.

## Roads held apart, never one

The system drag and drop road, the in-app reorder road, the long-press
handler road, the selectable text copy road, the stylus axis road, the
hover road, the mouse context road, the handwriting road, the scroll
road and the press road are ten different roads. A reorderable deck
without system ClipData drag moves cards inside one screen and settles
nothing across apps; system drag without a drop target starts a shadow
with nowhere to land; a long-press handler without a drag starter is a
second press, never a drag. Selectable copy is a platform text road with
no app handler, and naming it settles nothing about deck drag. Basic
stylus-as-touch presses every Btn today on platform standing, while
pressure, tilt, eraser and palm roads read nothing, and arming one axis
settles nothing about the others. Hover parity without right-click menus
still leaves the secondary button dead, and handwriting into text fields
settles nothing about drawing. The one ScrollView owns every vertical
movement today, and any drag road must take its gesture from that scroll
in the open. allowBackup itself and the four retention calls stay
pending beside every road here, none pre-selected.

## Risk rows exact, ten

1. Accidental drag against scroll: the first future drag or reorder road
   inside the one ScrollView fights scroll, refresh pull and keyboard
   on-drag dismissal on the same movement; a deck card that lifts when
   the user meant to scroll, or scrolls when the user meant to lift,
   breaks the tap deck that works today, with no gesture arena in source
   to copy.

2. Stylus palm standing: no palm rejection, ACTION_CANCEL handling or
   FLAG_CANCELED read stands in app source, so a resting palm during any
   future drawing, handwriting or stylus drag road lands as touch input
   the app cannot tell from intent, and the framework pointer road
   already maps eraser to unknown.

3. Mouse hover dead road: onHoverIn, hovered state, tooltip and cursor
   roads count zero, so a mouse or trackpad user gets no pre-press
   signal on any Btn, tab or card; LS-I9 hover states and LS-I7
   right-click menus stand unmet, and a desktop or ChromeOS reviewer
   finds press-only surfaces with focus rings built for keyboard.

4. Long-press discoverability: the only long-press road is selectable
   copy on four code lines with wording on six lines and no handler,
   label or hint naming the state; a user who never long-presses never
   finds copy, a TalkBack user hears no copy state, and the first future
   onLongPress would collide with text selection timing nobody measured.

5. Claim trap: deckbuilder, hand, loadout and binder keywords, card
   surfaces and quiz surfaces read like drag surfaces to a store or
   support reader, while every one answers tap only; any listing,
   support or store line claiming drag and drop, reorder, stylus drawing
   or hover today would outrun the evidence log below.

6. Eraser and pressure trap: installed PointerEvent maps eraser to
   unknown, hardcodes tilt and twist to 0 and synthesizes pressure at
   0.5 or 0, so a future stylus feature built on JavaScript pointer
   events alone would ship eraser blindness and fake pressure unless a
   native MotionEvent road is picked and measured.

7. Right-click and context dead road: context menu, secondary button and
   options menu roads count zero, so mouse right-click, trackpad
   secondary tap and stylus barrel button presses land on no app answer;
   a future context road must also answer long-press and TalkBack custom
   actions or it splits the same verb three ways.

8. Reorder expectation: sort cycles and tap inclusion stand where users
   expect drag reorder on deck, lineup and collection surfaces; shipping
   drag reorder without an undo, a spoken order and a non-drag
   alternative would strand TalkBack, switch and keyboard users on a
   gesture-only road.

9. Handwriting field standing: 25 TextInput fields carry no handwriting
   setting, and Android 14 EditText handwriting standing may or may not
   reach React Native fields on a named device; claiming stylus writing
   in Finder, save import or coach fields today outruns every row above.

10. Framework inheritance trap: pointer type mapping, synthetic
   pressure, hover support, long-press delay, press rect and
   PanResponder availability all arrive from installed React Native
   source, never app-named; an upgrade can move them with no app source
   diff to review, and the LS tier lines already hide how much standing
   is inherited.

## Input checks exact, ten, none run this lane

1. Stylus tap, scroll and long-press on tabs, Btn rows, deck cards and
   quiz options on a named stylus device, recording press, scroll and
   copy standing exact.

2. Finger, stylus, eraser and palm contact on selectable code lines and
   text fields, recording selection, copy toolbar and cancel standing
   exact.

3. Mouse click, wheel scroll, right-click and hover over every tab and
   Btn row, recording hover signal, context answer and scroll standing
   exact.

4. Trackpad two-finger scroll, secondary tap and pinch over the one
   ScrollView, recording scroll, zoom and context standing exact.

5. Long-press every Pressable, Btn, deck card, tab and Finder result,
   recording any handler, haptic, menu or drag starter exact.

6. Drag a card, code line, link and Finder result inside the app and
   from another app in multi-window, recording shadow, target and drop
   standing exact.

7. Handwriting into Finder search, save import, coach and streak fields
   on Android 14 and higher, recording ink, conversion and field
   standing exact.

8. Keyboard and D-pad focus order through tabs, Finder, deck and quiz,
   recording focus ring, activation key and trapped focus standing
   exact.

9. Finder drag, drop, stylus, pen, scroll and deck searches and the ten
   input deep routes on device, recording doors and false positives
   exact.

10. Rewards tab absent, no rewards request made, and input standing
   identical with the flag-hidden build, so no input road leaks a hidden
   surface.

## Evidence log exact, twelve rows, all empty

1. Stylus tap, scroll and long-press standing: empty.

2. Eraser, palm and selectable copy standing: empty.

3. Mouse hover, wheel and right-click standing: empty.

4. Trackpad scroll, secondary tap and pinch standing: empty.

5. Long-press handler standing per surface: empty.

6. In-app and cross-app drag shadow and drop standing: empty.

7. Handwriting field standing per Android version: empty.

8. Keyboard and D-pad focus order standing: empty.

9. Finder and deep link input doors on device: empty.

10. Deck reorder and quiz drag standing: empty.

11. Merged manifest feature declarations on rebuilt build: empty.

12. Rewards absence under input checks: empty.

## Copyable pick lines held, twenty-two, none pre-selected

Drag road: [none, tap stands / in-app reorder only / system drag and drop named]
Drop target: [none / in-app targets named / cross-app multi-window target named]
Drag payload: [none / ClipData text named / content URI with grant flags named]
Reorder road: [tap inclusion and sort cycle stand / drag reorder with undo / button reorder named]
Long-press road: [selectable copy only stands / onLongPress named per surface / no long-press verb]
Copy road: [selectable text stands / clipboard button named / share sheet only]
Stylus road: [basic stylus-as-touch stands / native MotionEvent axes / JavaScript pointer events named]
Eraser road: [unknown stands / TOOL_TYPE_ERASER named native / no eraser verb]
Pressure road: [synthetic framework pressure stands / native AXIS_PRESSURE named / no pressure verb]
Palm road: [unnamed stands / ACTION_CANCEL and FLAG_CANCELED named / stylus-only canvas named]
Hover road: [none / onHoverIn hover states named / tooltip parity named]
Mouse road: [press and scroll only stand / right-click context menus named / cursor shapes named]
Trackpad road: [unnamed stands / wheel and pinch named / secondary tap menus named]
Handwriting road: [unnamed stands / field handwriting verified named / handwriting opt-out named]
Gesture library: [none / PanResponder named / gesture-handler and reanimated named]
Press timing: [framework 500 ms and rect defaults stand / delayLongPress named / hitSlop per surface named]
Focus road: [two focus rings stand / D-pad order map named / nextFocus chain named]
Finder door: [no door stands / drag door named / stylus door named]
Deep routes: [input routes null stand / input route named]
Spoken input labels: [none / label every drag, hover and copy state]
AllowBackup itself: [still pending beside this packet, none pre-selected]
Retention calls: [four calls still pending, none pre-selected]

## Built, proposed, gated

Built: derived target 36 with no drag, stylus, pointer, mouse or input
feature declared, INTERNET and VIBRATE declared with legacy storage
removed, no native or JavaScript drag, gesture, stylus, hover or context
call, no gesture-handler, reanimated or drag dependency, tap-only deck
and quiz surfaces, selectable copy on four code lines with long-press
wording and no handler, 12 Pressable JSX sites and 227 Btn sites with
hitSlop 4 on Btn only, one vertical ScrollView owning movement with
refresh pull and keyboard on-drag dismissal, two keyboard focus rings
with no focus order map, 25 text fields with no handwriting setting,
four settings toggles with no input field, framework pointer mapping
with eraser unknown and synthetic pressure inherited unnamed, and the
Finder, deep link and label standings exactly as censused. Proposed:
nothing in this lane; every road above is a pick line, not a plan.
Gated: any drag source, drop target, ClipData payload, reorder road,
long-press handler, clipboard road, stylus axis read, eraser, pressure,
palm, hover, mouse, trackpad or handwriting road, gesture library, press
timing change, focus order map, Finder or deep route door, the large
screen tier bar, allowBackup itself and the four retention calls, all
held for Aerick with none pre-selected, version 1.1.7 (versionCode 9),
READY, NOT BUMPED, zero bundle bytes, C1 to C5 uncut, Hermes S108
verifies the census on the rebuilt build before any input claim stands.
