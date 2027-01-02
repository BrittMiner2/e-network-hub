# Accessibility service provider readiness audit packet (Jan 1, 2027; Lane 4g0, 1.1.7 source, not published)

Scope: accessibility service provider readiness whole as its own
provider family, the hub as an AccessibilityService other apps and
the system would trust, BIND_ACCESSIBILITY_SERVICE in the manifest,
the android.accessibilityservice.AccessibilityService intent filter,
res/xml accessibility service config and AccessibilityServiceInfo,
AccessibilityEvent callbacks, AccessibilityNodeInfo window content,
gestures and global actions, isAccessibilityTool standing, and Play
declaration, prominent disclosure and consent roads, measured in
source before any dependency, manifest, service, layout, behavior,
account, server, spend or device claim. This packet distinguishes
the accessibility client packet (Lane 4bi, inclusive design) whole:
labels, hints, roles, state, live regions, focus landing and
AccessibilityInfo queries are the hub being read by a service the
user chose, never the hub being that service. Shell (App.tsx,
15,346 bytes) and Rewards untouched, flag-hidden and absent from
every draft. Version 1.1.7 (versionCode 9), READY, NOT BUMPED.
Catalog 51 catalogued and 50 visible (Rewards flag-hidden). Prior
check exact: docs holds accessibility inclusive design (Lane 4bi,
client labels and TalkBack standing), accessibility bundle audit
(Lane 4f, client fixes), voice speech TTS STT (Lane 4d0, captions
absence), drag stylus pointer (Lane 4f4), spell text services IME
(Lane 4f9, S113) and managed device policy (Lane 4f7), but no prior
packet takes the hub as accessibility service provider whole, so
this packet takes that family and cross-references those lanes,
never redoing the label census beyond the exact client boundary.
Every Lane 4ah to 4f9 pick, allowBackup itself and the four
retention calls still pending, none pre-selected. Baseline first,
file-loss named exact: staging workspace/tmp/hub-4f9 stood at 253
files hash-matched file by file against the recovery zip with zero
clobbered or missing files in staging, recovery zip
workspace/tmp/hub-4f9-recovery.zip at 291 entries (253 files, 38
directories), 6,274,544 bytes, SHA-256
09112b8b7a8a5d672be84f8e1c5a5977885495facaae156b7c8834a6f1bd1cbc,
testzip clean, and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4f9-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified
direct by count, size and digest before this packet; the main tree
matched staging file for file apart from build artifacts, so
restore copied zero files and clobbered zero files. Logic 2,456
PASS enumerated and rewards 31 plus 8 re-enumerated, typecheck
clean, Hermes S1 to S113, Finder 51 catalogued and 50 visible,
App.tsx 15,346 bytes, before this packet. Restore check first in
the exec-created writer, and restore-check, write and verify ran
as one act. No publish, Console entry, dependency, manifest,
service, permission, layout, behavior, account, server, spend,
signing, version bump or device run in this lane. This packet
audits readiness and holds every move for Aerick, the absent
provider service and the Play declaration road first among them.

Official sources, read Jan 1, 2027: Android Developers, create an
accessibility service guide,
https://developer.android.com/guide/topics/ui/accessibility/service
Android Developers, create your own accessibility service (Views),
https://developer.android.com/guide/topics/ui/accessibility/views/service
Google Play Console Help, use of the AccessibilityService API,
https://support.google.com/googleplay/android-developer/answer/10964491
Google Accessibility Help, Android accessibility overview,
https://support.google.com/accessibility/answer/6006564?hl=en-GB
Google Accessibility Help, use accessibility features on Android,
https://support.google.com/accessibility/android/answer/16323943
Re-read them against the actual build, the Play Console project in
hand and the device in hand before any accessibility service call;
the platform and policy wording that day governs over this packet,
and no deadline, quota, limit or rule stands here that a source
above does not state. Provider facts used: an accessibility
service enhances the user interface to assist users with
disabilities or who may temporarily be unable to fully interact
with a device; to create one a class extends AccessibilityService,
overrides onAccessibilityEvent and onInterrupt, and is declared as
a service element in the manifest protected by
BIND_ACCESSIBILITY_SERVICE so only the system binds to it, with
the android.accessibilityservice.AccessibilityService intent
filter and meta-data naming res/xml config, conventionally
accessibility_service_config.xml, whose accessibility-service
attributes set event types, feedback type, package names,
notification timeout, description, settings activity and
capabilities such as canRetrieveWindowContent and
canPerformGestures, mirrored at runtime by AccessibilityServiceInfo
and setServiceInfo. The system binds after the user enables the
service in Settings; it is not started like an ordinary service.
Events arrive as AccessibilityEvent, the source and window content
are AccessibilityNodeInfo trees, actions run through performAction
on a node, and dispatchGesture and performGlobalAction are the
gesture and system-action roads. Play facts used: Play restricts
the AccessibilityService API and the isAccessibilityTool flag;
only services designed to help people with disabilities access
their device or overcome disability challenges are eligible to
declare isAccessibilityTool true in the config metadata, apps so
declared are exempt from the prominent disclosure and consent
requirement, and apps targeting Android 12 and using the API
complete the declaration form and receive approval; apps not
eligible must document use, show a prominent in-app disclosure in
normal usage describing data accessed and how it is used or
shared, separate from other disclosures and not only in the
listing, privacy policy or terms, and require affirmative consent;
automation use must be narrow and clearly understood, and an app
that autonomously initiates, plans and executes actions or
decisions is prohibited outside verified accessibility tools, with
deterministic rule-based automation named apart. Client facts
used: TalkBack is the screen reader giving spoken feedback and
alerts, Switch Access interacts through one or more switches or a
keyboard instead of the touchscreen, Voice Access controls the
device by voice, magnification temporarily zooms the screen, and
captions, Live Caption and Live Transcribe put words on screen;
Android Accessibility Suite carries Accessibility Menu, Select to
Speak, Switch Access and TalkBack. None of these client roads,
and no label, hint or focus call in this hub, makes the hub an
accessibility service, an accessibility tool or an automation
agent.

## Census exact, twelve rows
1. SDK and manifest standing: derived compileSdk 37, targetSdk 36,
minSdk 24 from the React Native version catalog read direct,
manifest INTERNET and VIBRATE only as granted permissions with
legacy storage tools:node remove rows standing, four expo updates
meta-data, allowBackup true standing undecided, singleTask
MainActivity exported true, portrait screenOrientation, no service
element at all and no res/xml folder at all, so no service of any
family, accessibility included, is declared.
2. Provider class absence exact: AccessibilityService 0 as a word
in JavaScript, native Kotlin, manifest and resources,
BIND_ACCESSIBILITY_SERVICE 0, android.accessibilityservice 0,
AccessibilityServiceInfo 0, onAccessibilityEvent 0,
onServiceConnected 0 and onInterrupt 0; the hub cannot be enabled
in Accessibility settings, holds no label or description there,
and no system bind road exists for another app screen to reach it.
3. Config xml absence exact: accessibility_service_config 0,
accessibility-service element 0, SERVICE_META_DATA 0,
isAccessibilityTool 0, canRetrieveWindowContent 0,
canPerformGestures 0, canRequestTouchExplorationMode 0,
canRequestFilterKeyEvents 0, eventTypes 0, feedbackType 0 and
notificationTimeout 0 in hub code and resources; no event type,
package scope, feedback road or capability is declared anywhere,
so the narrowest-scope question has no current answer to widen.
4. Node and event absence exact: AccessibilityNodeInfo 0,
AccessibilityWindowInfo 0, AccessibilityRecord 0, rootInActiveWindow
0, findAccessibilityNodeInfosByText 0, performAction 0,
performGlobalAction 0, dispatchGesture 0 and GestureDescription 0;
AccessibilityEvent as a class stands at 0, its only substring
hits being sendAccessibilityEvent twice in src/scrollAnchors.tsx,
one comment and one client focus call, a false positive exact and
never an event callback receiving another app screen.
5. Client labels exact, distinguished: 278 accessibilityLabel, 38
accessibilityHint, 25 accessibilityRole, 10 accessibilityState,
12 accessibilityLiveRegion every one polite, 7
importantForAccessibility and accessibilityActions 0 across App.tsx
and src, the Lane 4bi census standing unchanged; these name hub
controls for a reader the user chose, carry no spoken state about
any provider, and being well labelled is client readiness, never
provider eligibility.
6. Client query standing exact: AccessibilityInfo 7 hits in two
files, isScreenReaderEnabled and isReduceMotionEnabled with
screenReaderChanged and reduceMotionChanged listeners in
src/osAccessibility.ts, tri-state null when unread, and the one
sendAccessibilityEvent focus call gated on a known screen reader
in src/scrollAnchors.tsx; announceForAccessibility 0 and
AccessibilityManager 0 in hub code, so the hub asks whether a
reader is on and moves its own focus, and never enumerates,
binds or impersonates the reader.
7. TalkBack distinction held: TalkBack 9 hits, every one a comment
in anchors, buildFlags, commandDeck, liveData, scrollAnchors and
watchlist naming focus landing, spoken snapshot age and label
wording; no TalkBack copy faces the user, no screen reader claim
stands in listing or settings copy, and TalkBack itself remains
the user system service reading this hub, not a road this hub
provides, bundles or replaces.
8. Switch and Voice Access distinction held: Switch Access 0,
Voice Access 0, Select to Speak 0, Braille 0, switch wording as an
input road 0 and voice control wording 0 in code counted; shared
controls, 48dp-class targets and labels from the client packet are
what a switch scan or voice command would land on, unmeasured on
device, and no scanning, numbering, dictation or switch settings
road is built, owed as device evidence before any claim.
9. Magnification and display distinction held: magnification 0,
Magnification 0, zoom gesture wording 0 and largeText standing as
the in-app 1.18 text road beside uncapped OS scaling from Lane
4bi; portrait dark only, no light or high-contrast road, and
system magnification remains a user display feature over hub
pixels, never a hub overlay, window or service, with overlay in
code meaning the anchor highlight ring only, a false positive
exact.
10. Captions distinction held: caption 1 hit, the idea caption
sentence in src/screens/Ideas.tsx, Caption 0, Live Caption 0,
Live Transcribe 0, CaptioningManager 0 and subtitle or transcript
roads 0; the song layer is text on screen, no audio plays, no
caption track, caption preference or transcription service exists,
and system Live Caption over other audio is not evidence for any
hub caption claim, exactly as Lane 4d0 measured.
11. Finder, deep links and labels standing: Finder queries
accessibility service, accessibility, talkback, screen reader,
switch access, voice access, magnification, captions, live
caption, select to speak, braille, accessibility tool, automation,
overlay and gesture return no door, settings lands settings as the
one local false positive exact, deep accessibility,
accessibility-service, talkback, screen-reader, switch-access,
voice-access, magnification, captions, live-caption, braille,
automation and overlay routes null while home, more and
surface/settings resolve and cashout and rewards stay null, and
278 accessibility labels stand with no provider state spoken.
12. Framework and Rewards standing: five dependencies held (expo
~58.1.4, expo-file-system ~58.0.18, expo-status-bar ~58.0.6, react
19.3.0, react-native 0.88.2), no plugins and no permissions key in
app.json, framework BIND_ACCESSIBILITY_SERVICE and provider
AccessibilityService absent in installed React Native and Expo
Android source read direct, while React Native AccessibilityInfo
client code does read direct as an AccessibilityManager listener
named ReactAccessibilityServiceChangeListener answering isEnabled
and screen reader and reduce motion queries, which is the client
road rows 5 and 6 ride, never a provider service, and Rewards
flag-hidden and absent from every draft.

## Roads held apart, never one
Being read by TalkBack, being scanned by Switch Access, being
commanded by Voice Access, being magnified, being captioned by
Live Caption, querying AccessibilityInfo, sending one focus event
and being the AccessibilityService the system binds for every app
are eight different roads with eight different consent, privacy,
policy and Play surfaces. accessibilityLabel answers what a chosen
reader speaks for a hub control; BIND_ACCESSIBILITY_SERVICE
answers who the system trusts to see and act on every app screen.
isScreenReaderEnabled answers whether a reader is on;
isAccessibilityTool answers whether Play accepts this app core
function as directly supporting people with disabilities.
sendAccessibilityEvent answers where hub focus lands;
onAccessibilityEvent answers what another app just did. A caption
in idea copy answers where the fun fact rides; CaptioningManager
answers whose caption preferences govern media. None of these is
evidence for another, and no copy may borrow the strongest word,
accessibility service, for the weakest road, a labelled button.

## Risk rows exact, ten
1. Identity risk: adding a provider service by config plugin turns
a content hub into a system accessibility candidate in Settings;
the enable warning, service label, description and support burden
arrive before any assistive function does, and users who enable it
expect help across every app, not one tab.
2. Policy risk: isAccessibilityTool is restricted to core
disability support; a hub whose core is news, games and briefings
claiming the flag, or using the API for automation, monitoring,
cleaning, launching or assisting outside that core, invites
rejection, removal or account action, and the declaration form
answer must match the shipped service exact.
3. Privacy risk: canRetrieveWindowContent sees other apps text,
including messages, codes, addresses and wallet screens this hub
tells people never to share; collection, retention, sharing and
Data Safety truth need prominent disclosure and affirmative
consent roads before any bind, never a privacy policy paragraph
alone.
4. Automation risk: performAction, dispatchGesture and
performGlobalAction can tap, scroll, type and navigate for the
user; autonomous initiation, planning and execution outside a
verified accessibility tool is prohibited, and even deterministic
automation must stay narrow, clearly understood and consented, so
no agent, coach or rewards road may borrow this surface.
5. Security risk: a service that reads windows and performs
actions is a high-value abuse target and a tapjacking and
credential-theft shape in reviewers eyes; narrower APIs first,
package scoping, event-type minimalism and no settings-changing
or uninstall-blocking behavior are owed design answers, not
afterthoughts.
6. Client regression risk: provider work must not break the
client standing that actually serves people today, 278 labels, 38
hints, polite live regions, focus landing and reduce motion;
TalkBack, Switch Access, Voice Access, magnification and largest
text device evidence is still owed from Lane 4bi and outranks any
provider sketch.
7. Enablement risk: users must find, read about and enable the
service in system Settings, restricted-settings and OEM wording
vary by device, and a service that stops, is killed or loses
permission mid-task strands the people relying on it; lifecycle,
restart and failure copy are product work, never a manifest row.
8. Battery and latency risk: an enabled service receives events
while the hub is not open and answers across every app; event
volume, node traversal cost, gesture latency and low-power
behavior are owed measurements on device, never a config file
with hope sprinkled on.
9. Prebuild risk: service elements, bind permissions and res/xml
config added by hand can be eaten or duplicated by Expo prebuild
unless the config road is picked first; config-first stands for
every native row in this family, with merged manifest proof
before any settings claim.
10. Store risk: accessibility tool, screen reader, switch, voice
control, magnification and caption claims in listing copy without
the mechanism and declaration behind them invite rejection and
refunds of trust; listing words wait for the shipped road, its
Play approval and its device evidence, allowBackup and quarantine
retention still pending beside them.

## Accessibility checks exact, ten, none run this lane
1. Settings absence: on the rebuilt build, open Accessibility
settings, confirm The E Network is absent from installed services
and record the enabled service names exact without changing them.
2. TalkBack walk: with TalkBack on, walk every tab in swipe order,
record label, role and state spoken per control against the 278
label census, and confirm focus landing after a card scroll.
3. Switch Access walk: scan and select through tabs, Finder and
one game surface with Switch Access, record unreachable or
unlabelled stops exact, no hub scanning road claimed.
4. Voice Access walk: command open, tap by label and scroll with
Voice Access, record which labelled controls answer by name and
which need numbers, exact per surface.
5. Magnification and largest text: magnify every tab and run
largest OS text plus in-app largeText, record clipping, overlap
and focus visibility exact against the Lane 4bi standing.
6. Captions absence: play no hub audio, confirm no caption track,
caption preference or Live Caption claim appears from the hub, and
record system caption settings untouched.
7. Reduce motion matrix: OS and in-app switches in all four
combinations, record glide, pulse, still outline and pressed scale
exact, screen reader focus timing included.
8. Merged manifest dump: from the rebuilt build, dump the merged
manifest and confirm no service element, no
BIND_ACCESSIBILITY_SERVICE and no res/xml config rides in from a
library, exact against row 1.
9. Play declaration read: in Play Console, read the accessibility
declaration questions against this packet without answering, and
record which answers a provider road would force, exact.
10. Hermes S114 exactness: run profile:hermes S1 to S114 on the
rebuilt build and fill the S114 row from device truth only.

## Evidence log exact, twelve rows, all empty
1. Accessibility settings absence record: [ ]
2. TalkBack walk record: [ ]
3. Switch Access walk record: [ ]
4. Voice Access walk record: [ ]
5. Magnification largest-text record: [ ]
6. Captions absence record: [ ]
7. Reduce motion matrix record: [ ]
8. Merged manifest service permission dump: [ ]
9. Play Console accessibility declaration read: [ ]
10. Accessibility Scanner or pre-launch grade record: [ ]
11. Disclosure consent copy review record: [ ]
12. Hermes S114 device row: [ ]

## Copyable pick lines held, twenty-two, none pre-selected
Provider stance: [ ] client only / provider later / never provider
Service class: [ ] no AccessibilityService / native service build / partner service
Tool flag: [ ] never isAccessibilityTool / claim with core-function proof / decide later
Play declaration: [ ] none needed client only / declaration plus approval / decide later
Disclosure road: [ ] none / prominent in-app plus affirmative consent / tool-exempt proof
Event scope: [ ] none / named event types only / all events with justification
Package scope: [ ] none / named packages only / all packages with justification
Window content: [ ] never retrieve / retrieve with privacy pass / decide later
Node actions: [ ] none / performAction narrow list / no action road
Gestures: [ ] none / dispatchGesture narrow list / no gesture road
Global actions: [ ] none / named globals only / no global road
Automation stance: [ ] never automate / deterministic narrow script / verified tool only
TalkBack client: [ ] labels stand / device walk fixes first / decide after evidence
Switch client: [ ] targets stand / scan fixes first / decide after evidence
Voice client: [ ] labels stand / command fixes first / decide after evidence
Magnification: [ ] system only / layout fixes first / decide after evidence
Captions: [ ] no caption claim / caption tracks with media / decide later
Settings activity: [ ] none / service settings screen / decide with provider pick
Config road: [ ] config-first plugin / hand manifest / no native rows
Privacy copy: [ ] no screen-content claim / claim shipped road only / decide later
Listing claim: [ ] no accessibility service words / claim approved road only / decide later
Tier pick: [ ] client evidence first / provider build later / never provider

## Built, proposed, gated
Built: this audit packet, twelve census rows, ten risk rows, ten
device checks none run, twelve empty evidence rows, twenty-two
copyable pick lines held, twelve guards, Hermes S114, README and
checklist mirror, audit-bundle and bundle-next zero-byte lines, C1
to C5 uncut, audit priced at zero bundle bytes. Proposed: nothing
in product; every provider service, config, node, gesture,
automation, tool flag, disclosure, TalkBack, Switch Access, Voice
Access, magnification and caption road above is a pick line, not a
plan. Gated: Aerick picks first, then config-first native rows,
merged manifest proof, Play declaration and approval, prominent
disclosure and consent where owed, device evidence from the ten
checks, and a fresh approval before any accessibility service,
bind permission, window-content access, gesture automation or
listing claim. Nothing published, no Play Console entry, no
dependency, manifest, service, layout, permission, behavior,
account, server, spend, signing or version change; allowBackup
itself and the four retention calls still pending, none
pre-selected, READY, NOT BUMPED at 1.1.7 and versionCode 9, logic
2,468 PASS after the twelve guards, rewards 31 plus 8, typecheck
clean.
