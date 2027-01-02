# Dream screensaver service provider readiness audit packet (Jan 1, 2027; Lane 4g4, 1.1.7 source, not published)

Scope: dream and screensaver service provider readiness whole as
its own provider family, the hub as the DreamService the system
would bind and launch as an interactive screensaver when a charging
device is idle or docked, BIND_DREAM_SERVICE in the manifest, the
android.service.dreams.DreamService SERVICE_INTERFACE intent filter
with category DEFAULT, exported true with icon and label, the
android.service.dream meta-data pointing at res/xml dream metadata,
previewImage for the screensavers grid in Settings, settingsActivity
for the Settings button beside the dream listing,
showClockAndComplications on large-screen devices, the lifecycle
onAttachedToWindow, onDreamingStarted, onDreamingStopped and
onDetachedFromWindow with setContentView, interactive standing
through setInteractive and isInteractive with finish and wakeUp
dismissal, fullscreen and screen-bright standing through
setFullscreen, isFullscreen, setScreenBright and isScreenBright,
system gesture exclusion for interactive swipes, and the selection,
battery, burn-in, privacy and consent roads behind occupying the
idle screen at all, measured in source before any dependency,
manifest, service, layout, behavior, account, server, spend or
device claim. This packet distinguishes the wallpaper and home
neighbour family whole: the home screen, launcher and wallpaper
packet (Lane 4f8, S112), where CATEGORY_HOME, ROLE_HOME,
WallpaperManager, SET_WALLPAPER, WallpaperService and BIND_WALLPAPER
would make the hub answer Home or draw behind every app, never
stand as the chosen screensaver on an idle charging screen. A
wallpaper is behind the work; a dream replaces the work when the
device rests; a home app answers the Home gesture. Three different
surfaces, three different selections. Shell (App.tsx, 15,346 bytes)
and Rewards untouched, flag-hidden and absent from every draft.
Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51
catalogued and 50 visible (Rewards flag-hidden). Prior check exact:
docs holds home screen launcher wallpaper (Lane 4f8, S112, home and
wallpaper roads whole), splash screen launch, edge-to-edge system
bars, HDR display color, battery power thermal background execution,
display theme typography, settings preferences deep, and the
provider pattern packets accessibility service provider (Lane 4g0,
S114), autofill service provider (Lane 4g1, S115), VPN service
provider (Lane 4g2, S116) and notification listener service provider
(Lane 4g3, S117), but no prior packet takes the hub as dream
screensaver service provider whole, so this packet takes that family
and cross-references those lanes, never redoing the wallpaper or
home census beyond the exact provider boundary. Every Lane 4ah to
4g3 pick, allowBackup itself and the four retention calls still
pending, none pre-selected. Baseline first, file-loss named exact:
staging workspace/tmp/hub-4g3 stood at 257 files hash-matched file
by file against the main tree with zero clobbered or missing files
in staging, recovery zip workspace/tmp/hub-4g3-recovery.zip at 295
entries (257 files, 38 directories), 6,318,496 bytes, SHA-256
8645338926ccba2eb986dfc215216f0d80fc9a8b8032046fe6e8f15116bf4fbd,
testzip clean, and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4g3-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified
direct by count, size and digest before this packet; the main tree
matched staging file for file apart from build artifacts, so
restore copied zero files and clobbered zero files. Logic 2,504
PASS enumerated and rewards 31 plus 8 re-enumerated, typecheck
clean, Hermes S1 to S117, Finder 51 catalogued and 50 visible,
App.tsx 15,346 bytes, before this packet. Restore check first in
the exec-created writer, and restore-check, write and verify ran
as one act. No publish, Console entry, dependency, manifest,
service, permission, layout, behavior, account, server, spend,
signing, version bump or device run in this lane. This packet
audits readiness and holds every move for Aerick, the absent
provider service and the absent screensaver selection first among
them.

Official sources, read Jan 1, 2027: Android Developers,
DreamService API reference,
https://developer.android.com/reference/android/service/dreams/DreamService
Android Developers, WallpaperService API reference, cited from Lane
4f8,
https://developer.android.com/reference/kotlin/android/service/wallpaper/WallpaperService
Android Developers, RoleManager ROLE_HOME reference, cited from
Lane 4f8,
https://developer.android.com/reference/kotlin/androidx/core/role/RoleManagerCompat
Re-read them against the actual build, the Play Console project in
hand and the device in hand before any dream call; the platform
wording that day governs over this packet, and no deadline, quota,
limit or rule stands here that a source above does not state.
Provider facts used: extend DreamService to implement a custom
dream, available to the user as a Daydream; dreams are interactive
screensavers launched when a charging device is idle, or docked in
a desk dock, an exhibition and lean-back modality. Declaration
facts used: to be available to the system the DreamService should
be declared in the manifest exported true with icon, label and the
android.permission.BIND_DREAM_SERVICE permission, required when
targeting API level 21 and above, an intent filter with action
android.service.dreams.DreamService and category DEFAULT, and
optional meta-data android.service.dream pointing at a res/xml
dream element; SERVICE_INTERFACE names the intent that must be
declared as handled and DREAM_META_DATA names the meta-data.
Settings facts used: previewImage specifies a preview image to
display in the screensavers grid in Settings, settingsActivity
makes a Settings button available alongside the dream listing in
system settings and opens the specified activity when pressed, and
showClockAndComplications true indicates a clock and other
complications may be shown above the screensaver, currently only
available on large-screen devices. Lifecycle facts used:
onAttachedToWindow for initial setup such as setContentView,
onDreamingStarted when the dream has started and animations or
other behaviors should begin, onDreamingStopped to stop what
started, onDetachedFromWindow to dismantle resources and detach
handlers and listeners, with onCreate and onDestroy also called
but initialization and teardown belonging in the hooks above;
setContentView requires a window, usually during
onAttachedToWindow and never during onCreate. Interactive facts
used: setInteractive marks the dream as interactive to receive
input events, non-interactive dreams are the default and dismiss
on the first input event, interactive dreams should call finish
to dismiss themselves, wakeUp wakes the dream gently through
onWakeUp for an exit transition and then finish, and interactive
screensavers swiping near system gesture areas can use
Window.setSystemGestureExclusionRects. Display facts used:
setFullscreen controls FLAG_FULLSCREEN on the dream window,
setScreenBright marks the dream as keeping the screen bright
while dreaming with preview mode always allowed to dim and
overriding the value, and isInteractive, isFullscreen and
isScreenBright report each standing. Wallpaper and home facts
used, distinguished from Lane 4f8: WallpaperService shows a live
wallpaper behind applications through its Engine, static setting
rides WallpaperManager with SET_WALLPAPER, and ROLE_HOME qualifies
through ACTION_MAIN with CATEGORY_HOME while CATEGORY_LAUNCHER
only lists an activity in the top level launcher. None of those
roads, and no Home tab, sleep keyword, idle game word or always-on
comment in this hub, makes the hub a dream, a screensaver, a
wallpaper or a home app.

## Census exact, twelve rows
1. SDK and manifest standing: derived compileSdk 37, targetSdk 36,
minSdk 24 from the React Native version catalog read direct, so the
API 21 BIND_DREAM_SERVICE declaration floor sits below minSdk exact
and every dream road is a declaration and selection question, never
an SDK reach question, manifest INTERNET and VIBRATE only as granted
permissions with legacy storage tools:node remove rows standing,
four expo updates meta-data, allowBackup true standing undecided,
singleTask MainActivity exported true, portrait screenOrientation,
no service element at all and no res/xml folder at all, so no
service of any family, dream included, is declared.
2. Provider class absence exact: DreamService 0 as a word in
JavaScript, native Kotlin, manifest and resources,
BIND_DREAM_SERVICE 0, android.service.dreams.DreamService 0,
SERVICE_INTERFACE 0, dream 0, screensaver 0, daydream 0 and
Daydream 0; the hub cannot be bound by the system as a dream, holds
no icon or label in any screensavers grid, and no system bind road
exists for an idle charging screen to reach it.
3. Settings selection and metadata absence exact:
ACTION_DREAM_SETTINGS 0, android.service.dream meta-data 0,
DREAM_META_DATA 0, previewImage 0, settingsActivity 0,
showClockAndComplications 0 and dream settings activity 0 in hub
code, manifest and resources, settings standing 70 only as the hub
own Settings surface and copy, false positive exact; the hub never
asks to be chosen as screensaver, never sends the person to dream
Settings, offers no preview, no Settings button and no clock or
complications standing, and no selection funnel exists to measure.
4. Lifecycle absence exact: onAttachedToWindow 0,
onDreamingStarted 0, onDreamingStopped 0, onDetachedFromWindow 0,
setContentView 0, addContentView 0 and requireViewById 0; no dream
window is attached, no animation starts or stops with dreaming, no
handler or listener is detached on wake, and the React Native
activity lifecycle stands apart from a service window lifecycle the
hub does not hold.
5. Interactive absence exact: setInteractive 0, isInteractive 0,
interactive 0, wakeUp 0, onWakeUp 0 and
setSystemGestureExclusionRects 0, finish standing 36 only as game
and progression wording and wake standing inside waken game wording
109, false positives exact; no input event is received as a dream,
no first-touch dismissal is configured, no interactive exit calls
finish as a dream, and no gesture exclusion rect is claimed.
6. Fullscreen and screen-bright absence exact: setFullscreen 0,
isFullscreen 0, setScreenBright 0, isScreenBright 0, fullscreen 0,
fullScreen 0, bright 0, FLAG_FULLSCREEN 0, FLAG_KEEP_SCREEN_ON 0,
keepAwake 0, KeepAwake 0, expo-keep-awake 0, WakeLock 0 and
PowerManager 0; the hub neither hides system UI as a dream nor
keeps the screen bright while dreaming, holds no wake lock, and
preview dimming has no surface to answer on.
7. Charging, idle and dock trigger absence exact: charging 0, dock
0, docked 0 and desk dock 0, idle standing 4 only as idle rpg
keyword and idle minion game wording and sleep standing 4 only as
sleep keyword, moon night after hours sleep Finder keyword and
sleeps game wording, false positives exact; no charging state,
dock state or device idle state is read, and the system launch
condition for a dream has no hub surface behind it.
8. Wallpaper distinction held: WallpaperService 0, BIND_WALLPAPER
0, WallpaperManager 0, SET_WALLPAPER 0, wallpaper 0 and live
wallpaper 0 re-counted from Lane 4f8 standing; a dream chosen for
the idle screen, a live wallpaper drawn behind applications and a
static wallpaper picture set through the manager are three
different roads, and the hub stands on none of them, hero art and
icon art remaining in-app and launcher art only.
9. Home and launcher distinction held: CATEGORY_HOME 0,
category.HOME 0, ROLE_HOME 0 and RoleManager 0, category.LAUNCHER
exactly 1 in the MAIN intent filter listing The E Network in
another launcher, Home standing 66 only as hub Home tab and copy
wording, false positives exact; being listed by a launcher, being
the home app and being the chosen screensaver are three selections
in three Settings places, and none is evidence for another.
10. Ambient, always-on and lock screen distinction held: ambient
0, always-on 0, alwaysOn 0, doze 0, lockscreen 0, lockScreen 0 and
lock screen 0, always on standing 1 only as a registration comment
in surface code, false positive exact; an always-on display, a
lock screen surface, a doze state and a dream are different power
and visibility roads, and no clock, complication or ambient claim
stands in this hub.
11. Finder, deep links and labels standing: Finder queries dream,
dreams, screensaver, screen saver, daydream, dream service,
ambient, always-on, lockscreen, charging, dock and wallpaper
return no door, sleep lands esc-home, settings lands settings and
home lands esc-home, command-deck, briefings, esc-skills,
first-steps and live-market as the local false positives exact,
deep dream, dreams, screensaver, screen-saver, daydream,
dream-service, ambient, always-on, lockscreen, charging, dock and
wallpaper routes null while home, more and surface/settings
resolve and cashout and rewards stay null, and 278 accessibility
labels stand with no dream, screensaver, interactive or
screen-bright state spoken.
12. Framework and Rewards standing: five dependencies held (expo
~58.1.4, expo-file-system ~58.0.18, expo-status-bar ~58.0.6, react
19.3.0, react-native 0.88.2), no plugins and no permissions key in
app.json, framework DreamService and BIND_DREAM_SERVICE absent in
installed React Native and Expo Android source and manifests read
direct, so no library dream ships by accident, and Rewards
flag-hidden and absent from every draft.

## Roads held apart, never one
Being chosen as the screensaver in dream Settings, being listed by
a launcher, being the home app, serving a live wallpaper, setting a
static wallpaper, keeping the screen awake in the foreground,
showing on the lock screen, holding an always-on ambient surface
and dismissing on first touch are nine different roads with nine
different selection, battery, privacy and Play surfaces.
BIND_DREAM_SERVICE answers who the system may launch when the
charging device rests; BIND_WALLPAPER answers who draws behind the
work all day. CATEGORY_LAUNCHER answers who lists the hub;
CATEGORY_HOME answers who answers Home. setInteractive answers
whether touch dismisses or plays; setScreenBright answers whether
the resting screen stays bright. previewImage answers what the
Settings grid shows; settingsActivity answers where its Settings
button lands. A sleep keyword answers what a Finder search matches;
a dream answers what the idle screen becomes. None of these is
evidence for another, and no copy may borrow the strongest word,
screensaver, for the weakest road, a moon keyword and a Home tab.

## Risk rows exact, ten
1. Identity risk: adding a provider service by config plugin turns
a content hub into a screensaver candidate in Settings; the grid
listing, preview image, label and support burden arrive before any
lean-back feature does, and users who choose it expect the idle
screen handled, not one tab informed.
2. Selection risk: a dream runs only where the person chose it in
system Settings; sending the person there without naming exactly
when it launches, what it shows, how touch dismisses it and how to
unchoose it burns trust and invites the takeover reading.
3. Battery and heat risk: a dream occupies a charging idle screen
for hours; animation frame rate, network fetch, screen-bright
standing and thermal behavior are owed measurements, never a hero
image with motion sprinkled on, and charging is not free power.
4. Burn-in and dimming risk: static gold, magenta and emerald
elements held bright on an OLED resting screen can mark the panel;
preview dimming, screen-bright defaults, pixel movement and dark
room behavior need named answers before any always-visible claim.
5. Privacy risk: an exhibition surface shows whatever it renders to
anyone passing the docked device; briefings, market boards, saves
and rewards-adjacent truth must never ride a lean-back screen
without a redaction pick, and Rewards stays flag-hidden apart.
6. Interactive risk: setInteractive true keeps input events inside
the dream and finish becomes the only exit; a stuck interactive
dream, a gesture exclusion mistake or a missing wakeUp transition
traps the person on a surface that was supposed to rest.
7. Lifecycle risk: onDreamingStarted work that onDreamingStopped
and onDetachedFromWindow do not stop leaks handlers, timers and
fetches into the sleeping device; teardown proof is owed per
resource, and setContentView before the window exists fails exact.
8. Wallpaper and home confusion risk: screensaver, wallpaper and
home words in listing copy without the mechanism behind them claim
three selections at once; each road needs its own declaration,
preview, settings and evidence, and Lane 4f8 picks stay unopened
by this packet.
9. Prebuild risk: service elements, bind permissions, intent
filters, labels, icons and res/xml dream metadata added by hand can
be eaten or duplicated by Expo prebuild unless the config road is
picked first; config-first stands for every native row in this
family, with merged manifest proof before any Settings claim.
10. Store risk: screensaver, ambient, always-on, clock and
lean-back words in listing copy without the selection, battery,
burn-in and device evidence behind them invite rejection and
refunds of trust; listing words wait for the shipped road and its
evidence, allowBackup and quarantine retention still pending
beside them.

## Dream checks exact, ten, none run this lane
1. Settings absence: on the rebuilt build, open screensaver
settings, confirm The E Network is absent from the dream grid and
record the chosen dream exact without changing any.
2. Selection absence: walk every visible surface and record that
no screensaver ask, Settings deep link or ambient promise appears,
Rewards flag-hidden.
3. Idle charging absence: leave the rebuilt build installed on a
charging idle device and record that no hub surface launches as a
dream, exact against row 2.
4. Dock absence: dock or simulate the desk dock posture the device
offers and record hub standing exact, with no dream launch claimed.
5. Interactive absence: touch, swipe and wake the resting device
and record that the hub neither received the input as a dream nor
dismissed through finish or wakeUp.
6. Brightness ride: run the chosen system dream bright and dimmed
where the device offers it and record hub standing exact, with no
hub screen-bright or fullscreen claim.
7. Wallpaper home distinction: confirm no wallpaper set, live
wallpaper listing or default-home prompt appears under any route,
exact against Lane 4f8.
8. Merged manifest dump: from the rebuilt build, dump the merged
manifest and confirm no service element, no BIND_DREAM_SERVICE and
no android.service.dream meta-data rides in from a library, exact
against row 1.
9. Play declaration read: in Play Console, read the declaration
and data safety questions against this packet without answering,
and record which answers a dream road would force.
10. Hermes S118 exactness: run profile:hermes S1 to S118 on the
rebuilt build and fill the S118 row from device truth only.

## Evidence log exact, twelve rows, all empty
1. Screensaver settings absence record: [ ]
2. Selection ask absence record: [ ]
3. Idle charging launch absence record: [ ]
4. Dock posture absence record: [ ]
5. Interactive dismissal absence record: [ ]
6. Brightness fullscreen ride record: [ ]
7. Wallpaper home distinction record: [ ]
8. Merged manifest service permission dump: [ ]
9. Play Console declaration read: [ ]
10. Battery burn-in design review record: [ ]
11. Preview settings copy review record: [ ]
12. Hermes S118 device row: [ ]

## Copyable pick lines held, twenty-two, none pre-selected
Provider stance: [ ] never provider / provider later / partner service
Service class: [ ] no DreamService / native service build / decide later
Bind permission: [ ] never BIND_DREAM_SERVICE / declare with proof / decide later
Config road: [ ] config-first plugin / hand manifest / no native rows
Selection consent: [ ] never ask selection / selection funnel design first / decide later
Core functionality: [ ] screensaver never core / lean-back core / category named
Content road: [ ] show nothing / redacted boards design / full surface design
Interactive road: [ ] non-interactive default / interactive with finish proof / decide later
Fullscreen road: [ ] never fullscreen / fullscreen design / decide later
Screen-bright road: [ ] dim by default / bright with burn-in proof / decide later
Preview road: [ ] no preview image / preview design / decide later
Settings activity: [ ] no settings button / settings activity design / decide later
Clock complications: [ ] never show clock / large-screen design / decide later
Gesture road: [ ] no gesture exclusion / exclusion rects design / decide later
Battery road: [ ] no idle work / named frame budget design / decide later
Burn-in road: [ ] no static bright art / pixel movement design / decide later
Wallpaper road: [ ] Lane 4f8 picks stand / wallpaper later / never wallpaper
Home road: [ ] Lane 4f8 picks stand / home later / never home
Disclosure road: [ ] no screensaver claim / prominent disclosure first / decide later
Privacy copy: [ ] no ambient claim / claim shipped road only / decide later
Listing claim: [ ] no screensaver ambient words / claim shipped road only / decide later
Tier pick: [ ] client evidence first / provider build later / never provider

## Built, proposed, gated
Built: this audit packet, twelve census rows, ten risk rows, ten
device checks none run, twelve empty evidence rows, twenty-two
copyable pick lines held, twelve guards, Hermes S118, README and
checklist mirror, audit-bundle and bundle-next zero-byte lines, C1
to C5 uncut, audit priced at zero bundle bytes. Proposed: nothing
in product; every provider service, selection consent, lifecycle,
interactive, fullscreen, screen-bright, preview, settings activity,
clock complications, gesture, battery, burn-in, wallpaper, home and
disclosure road above is a pick line, not a plan. Gated: Aerick
picks first, then Play declaration answers, config-first native
rows, merged manifest proof, battery and burn-in design, prominent
disclosure where owed, device evidence from the ten checks, and a
fresh approval before any dream service, bind permission,
screensaver selection or listing claim. Nothing published, no Play
Console entry, no dependency, manifest, service, layout,
permission, behavior, account, server, spend, signing or version
change; allowBackup itself and the four retention calls still
pending, none pre-selected, READY, NOT BUMPED at 1.1.7 and
versionCode 9, logic 2,504 PASS before and 2,516 PASS after the
twelve guards, rewards 31 plus 8, typecheck clean.
