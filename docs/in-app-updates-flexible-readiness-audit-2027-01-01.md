# In-app updates and flexible update readiness audit packet (Jan 1, 2027; Lane 4aw, 1.1.7 source, not published)

Scope: the update roads stand measured before any update claim
does, Expo updates config, runtimeVersion, channels, EAS update
code, the Play native module road and flexible flow, every row
tied to a file read this lane or an official source read this
lane, nothing invented and no update road claimed live. Shell
(App.tsx, 15,346 bytes) and Rewards modules untouched; Rewards
stays flag-hidden and absent from every draft. Version stays
1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog stands 51
catalogued and 50 visible, live short still 118, localization
standing carried exact from Lane 4av: supportsRtl true in the
manifest and 4,617 spaced strings hardcoded English. Pending
picks stand exactly as filed: Lane 4ah short description, Lane
4ai privacy hosting, Lane 4aj target audience, Lane 4al store
graphics, Lane 4an What's New and tester list, Lane 4ao account
facts and recruit target, Lane 4ap countries, ladder, halt
count, managed publishing, log owner and feedback channel, Lane
4aq watch cadence, amber lines, daily check owner, reply holder,
support email, timing and approval rule, Lane 4ar notice owner,
cadence, buffers, evidence host and account holder, Lane 4as
platform picks, Lane 4at signing picks, Lane 4au posture picks,
Lane 4av language picks, allowBackup, and the four Lane 4am
retention calls undecided with no default pre-filled. No publish,
Play Console entry, Expo account entry, account, spend, APK or
AAB build claim, device run claim, WebP swap, rewards decision,
copy change, retention enactment, allowBackup flip, signing
move, version bump, dependency install or config change in this
lane. No string, config, manifest, gradle or code value changed
this lane; this packet audits readiness and holds every move
for Aerick.

Official sources, read Jan 1, 2027: Expo, Expo Updates,
https://docs.expo.dev/versions/latest/sdk/updates/
Expo, Using Expo Update,
https://docs.expo.dev/build/updates/
Expo, Send over-the-air updates,
https://docs.expo.dev/deploy/send-over-the-air-updates/
Expo, Rollbacks,
https://docs.expo.dev/eas-update/rollbacks/
Expo, Error recovery,
https://docs.expo.dev/eas-update/error-recovery/
Android Developers, Support in-app updates (Kotlin or Java),
https://developer.android.com/guide/playcore/in-app-updates/kotlin-java
Google Play Console Help, Device and network abuse,
https://support.google.com/googleplay/android-developer/answer/16559646?hl=en-GB
Re-read them against the actual build and the device in hand
before any update call; the platform wording that day governs
over this packet, and no deadline, turnaround or rule stands
here that a source above does not state.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: config rows
read app.json, eas.json and package.json parsed whole this lane;
code rows count literal term sites across App.tsx plus src, 46
files in all; native rows read the manifest, both Kotlin files
and both gradle files whole. A zero below means the term stands
nowhere in that read set, never a guess about a merged build,
because no build ran this lane.

| # | Surface | Value exact | Evidence read Jan 1, 2027 | Standing |
| --- | --- | --- | --- | --- |
| 1 | Package and version | com.thenetwork.hub, 1.1.7, versionCode 9, Expo SDK 58 line at expo ~58.1.4, React Native 0.88.2 | app.json, package.json, android/app/build.gradle | Built, READY NOT BUMPED |
| 2 | expo-updates dependency | No expo-updates in package.json, five runtime deps in all, and no node_modules/expo-updates folder in this tree; the Expo page read this lane names ~58.0.25 as the recommended version for this SDK line | package.json, tree listing | Built absent; the library that fetches updates is not in the app |
| 3 | Expo updates config | No updates key, no runtimeVersion key, no extra key and no plugins key anywhere in app.json, so no updates.url, no runtime version and no EAS project id stand declared | app.json parsed whole | Built absent; both core config values missing |
| 4 | Native updates metadata | Manifest carries four expo.modules.updates meta-data rows: ENABLED false, ENABLE_BSDIFF_PATCH_SUPPORT true, EXPO_UPDATES_CHECK_ON_LAUNCH ALWAYS, EXPO_UPDATES_LAUNCH_WAIT_MS 0; no EXPO_UPDATE_URL, no EXPO_RUNTIME_VERSION, no request headers row for a channel name, no code signing row | AndroidManifest.xml | Built disabled; the rows look configured and fetch nothing |
| 5 | EAS profiles and channels | eas.json holds development, preview and production build profiles and no channel field on any of the three; production carries autoIncrement true, submit production stands empty, cli floor >= 12.0.0, and no .eas workflows folder stands in the tree | eas.json, tree listing | Built channel-free; no build points at an update channel |
| 6 | EAS update code | Zero sites across App.tsx and src for expo-updates, checkForUpdateAsync, fetchUpdateAsync, reloadAsync, useUpdates and updateId; no update check, prompt, progress or reload code stands anywhere | Code search this lane | Built absent; even a configured server would meet no client code |
| 7 | Play native module | No com.google.android.play dependency in android/app/build.gradle, no AppUpdateManager, InstallStateUpdatedListener or activity result launcher in MainActivity.kt or MainApplication.kt, the two Kotlin files in the tree, and no onResume update check; the root gradle already lists the google() repository the Play library ships from | build.gradle files, Kotlin files | Built absent; flexible and immediate flows have no native door |
| 8 | Version display | 1.1.7 stands at one in-app site in src/screens/More.tsx beside the package, app.json, gradle and CI version gates; no runtime version, channel or update id display stands anywhere, so a user or tester cannot read which update a build runs | Code search this lane, CI workflow | Built version only; update identity unreadable in app |
| 9 | Env flags an update could carry | EXPO_PUBLIC sites stand in App.tsx, RewardsScreen, buildFlags, rewardsAuth and rewardsClient; Rewards visibility, anchor focus target and the rewards API base ride bundle-time env, and .env.example names two of the three, so any future update bundle carries whatever env its publish step inlines | Code search this lane, .env.example | Built flag-hidden; an update publish is a flag surface |
| 10 | Save and restart standing | Local saves ride Paths.document at 14 sites in src/storage.ts with writeSave in storage and E School, and no AppState listener stands anywhere in App.tsx or src, so nothing flushes or re-reads state on an update restart today | Code search this lane | Built local only; save survival across reload or completeUpdate unproven |
| 11 | Build and CI road | The GitHub workflow builds an APK with assembleRelease, gates version 1.1.7 and versionCode 9 by grep, and runs no eas update, no channel step and no update publish; the android folder stands checked in and no ios folder stands in the tree | .github/workflows/android.yml, tree listing | Built APK road only; no update publish step exists to guard |
| 12 | Carried standing | Catalog 51 catalogued and 50 visible, shell 15,346 bytes, Rewards flag-hidden, supportsRtl true, 4,617 spaced strings hardcoded English, live short still 118 | Lane 4av packet, commandDeck, manifest | Built carried exact; this lane moves none of it |

## Requirement rows exact, eight

1. Two roads, never one: Play in-app updates move the native
binary through Google Play, flexible in the background or
immediate full screen, while Expo Update moves JavaScript and
assets over the air to a binary whose runtime version matches.
Neither road does the other road's work. A native library,
permission or SDK change still needs a Play release, and a Play
release still waits on review and rollout before a JS fix rides
it. This tree stands on neither road today: no expo-updates
library, no Play app-update dependency, and the manifest
updates rows disabled. Picking one road, both roads or neither
is the first held call below, and the packet prices both so the
pick lands informed.
2. Expo core config exact: the Expo page names two core
required values, updates.url where the library fetches and
runtimeVersion naming the native runtime an update targets, and
both stand absent here. The eas update:configure step adds the
update URL and runtime version to app config and a channel field
to each eas.json build profile, and new builds must follow
before any update can land, because the values embed at build
time. updates.enabled defaults true in config, yet this manifest
pins ENABLED false, so a configure lane must reconcile the
checked-in native rows with the config it writes and prove the
merged result, never assume the generator won.
3. Runtime version discipline: a remote update loads only on
binaries with a matching runtime version, and Expo recommends a
different runtime version for each binary version, incremented
whenever the native runtime changes, because a JS bundle calling
a native function the binary lacks can break or crash the app.
The policy roads read this lane stand three: appVersion derives
from the version field, nativeVersion from version plus
versionCode, and fingerprint hashes the project through SDK and
native changes. This tree bumps version by hand in five places
with guards, which suits appVersion or nativeVersion, while
fingerprint trades that hand discipline for hash truth; the pick
stays held, and whichever road wins, a runtime bump rule joins
the release checklist in the same change set.
4. Channels and launch behavior: each eas.json build profile can
carry a channel, Expo Build embeds that channel in the native
project at build time, and eas update --channel production makes
an update available to builds configured for that channel, with
the update applying on the second launch under the default check
on launch flow. checkAutomatically and fallbackToCacheTimeout
tune that startup behavior, and the manifest rows here already
read ALWAYS and 0, the launch-wait floor, beside ENABLED false.
No profile here carries a channel, so no build could pull a
named channel today, and channel names, which profile points
where, and whether preview and production ever share a channel
all stay held picks.
5. Play flexible flow exact: the Android guide wires the Play
In-App Update library at com.google.android.play:app-update:2.1.0
with the Kotlin extensions beside it, checks AppUpdateManager
for UPDATE_AVAILABLE plus isUpdateTypeAllowed for the flexible
type, and starts the flow through an activity result launcher.
Consent comes first, the download then runs in the background
while the user keeps using the app, an install state listener
reports progress, and at the DOWNLOADED state the app prompts
for restart and calls completeUpdate, because Play does not
restart a flexible update on its own. Every foreground return
rechecks for a downloaded update waiting, or the download sits
in storage uninstalled. None of that code stands here, and in a
React Native tree it lands as native Kotlin plus a bridge the
JS side can call, a native module lane of its own.
6. Immediate, staleness and priority: the immediate flow takes
the full screen and requires update and restart to continue, so
the guide prices it for critical fixes, with a stalled
DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS state resumed on
foreground return and a decline path the app must handle plain.
clientVersionStalenessDays and updatePriority steer which flow
fires: priority runs 0 to 5, set through the Play Developer API
when the release rolls out, and cannot be changed later, and the
priority a user sees spans every version code between installed
and latest across tracks. A priority chosen careless at rollout
therefore steers prompts long after the moment passes, so the
ladder, the staleness days and the immediate trigger all stay
held picks beside the Lane 4ap rollout ladder.
7. Policy line exact: Play device and network abuse policy bars
an app from modifying, replacing or updating itself by any
method other than Play's update mechanism and bars downloading
executable code such as dex, JAR or .so files from outside Play,
with the restriction lifted for code running in a virtual
machine or interpreter with indirect Android API access, the
JavaScript shape this app runs. Interpreted code loaded at run
time must still not allow potential Play policy violations, so
an over-the-air bundle carries the same policy weight as the
uploaded bundle: it must never flip Rewards visible, open a
payment or data surface review never saw, or move a permission,
and the env flag census in row 9 names exactly where that line
could slip.
8. Rollout, rollback and honest testing: Expo Update rolls a
channel out in percentages and rolls back two ways, republishing
a previous update or instructing clients to run the embedded
update, with the next publish reaching every client again.
Error recovery catches early fatal JS errors inside a short
window and can roll back or fix forward, yet a broken update
that already rewrote persistent state can make rollback unsafe,
which is why the save census in row 10 gates any publish road.
The full Updates API stands only in release builds, debug and
Expo Go runs simulate at best, and the Play flexible flow only
proves itself against a Play-served higher versionCode, so both
roads demand rebuilt, store-shaped builds and evidence rows
filled from real runs, never from this packet.

## Road census exact

Expo road missing pieces, counted: one library install at the
SDK-matched version, two core config values, one channel field
per build profile that should pull updates, one enabled-state
reconciliation in the checked-in manifest, one client code path
if prompts or manual checks are wanted, and one publish step
with rollout and rollback owners named. Play road missing
pieces, counted: one gradle dependency pair, one native module
bridging AppUpdateManager to JS or driving the flow from
MainActivity, one activity result launcher, one install state
listener with progress and downloaded prompt copy, one
foreground recheck, and one priority and staleness rule wired to
the rollout ladder. Shared missing pieces: an update identity
read in app, a save survival proof across both restart shapes,
and evidence from a rebuilt build on a real device. Nothing on
either list stands built today, and every item is a dependency,
config or native change this lane is gated from making.

## Risk rows exact, ten

| # | Risk | Evidence | Fix road |
| --- | --- | --- | --- |
| 1 | Manifest rows look configured while updates fetch nothing | Four meta-data rows stand with ENABLED false and no URL, runtime or channel row, census row 4 | Proposed: enabled-state reconciliation with merged-manifest proof in the configure lane, held below |
| 2 | JS bundle lands on a binary whose native runtime cannot run it | No runtimeVersion stands anywhere, census row 3, and Expo names crash as the mismatch cost | Proposed: runtime policy pick plus bump rule in the release checklist, held below |
| 3 | Update reaches the wrong audience through a shared or misnamed channel | No channel stands on any profile, census row 5, and channels embed at build time | Proposed: channel map per profile with production protected, held below |
| 4 | Over-the-air bundle flips a flag or policy surface review never saw | Env flags ride the bundle, census row 9, Rewards flag-hidden today | Gated: publish checklist naming env readback and Rewards absence before any update ships |
| 5 | Broken update rewrites saves and rollback turns unsafe | Local saves with no AppState flush, census row 10, error recovery window short | Proposed: save survival proof and fix-forward drill before first publish, held below |
| 6 | Flexible download finishes and never installs, prompt forgotten | No listener, prompt or foreground recheck stands, census row 7 | Proposed: downloaded prompt plus foreground recheck in the native module lane |
| 7 | Immediate flow traps or fatigues users on a non-critical release | No trigger rule stands anywhere in the tree | Proposed: immediate reserved for critical fixes with a decline path, held below |
| 8 | Priority set at rollout steers prompts wrong and cannot change later | Priority spans version codes across tracks and locks at rollout, requirement row 6 | Proposed: priority ladder decided with the Lane 4ap rollout picks, held below |
| 9 | Restart mid-game loses progress on reload or completeUpdate | writeSave paths exist, no restart flush or restore proof stands, census row 10 | Proposed: save gate check across both restart shapes before either road opens |
| 10 | Two roads confused, native change pushed over the air or JS fix waiting on Play | Neither road stands built, census rows 2 and 7, policy line in requirement row 7 | Built clean in this packet: roads named apart, every move held for Aerick |

## Device and CI checks exact, ten, none run this lane

Run on the rebuilt build only, never the stale APK; a check
not run proves nothing, and every frame names device, build
version, versionCode, channel and runtime version exact.
1. CI source grep gate: expo-updates absent, updates and
runtimeVersion absent in app.json, channel absent in eas.json,
ENABLED false once in the manifest, Play app-update absent in
gradle, catalog 51 and 50, until an update lane lands and
re-pins this census in the same change set.
2. Configure readback, only if Aerick opens the Expo road:
after eas update:configure, app config, eas.json channels and
the merged manifest read exact, enabled state reconciled, and
the diff reviewed line by line before any build.
3. Embedded identity read: a release build shows its runtime
version, channel and update id in app or in a tester read, and
the values match the profile that built it.
4. Preview channel update pass: an update published to the
preview channel applies on the second launch of a preview
release build, production builds read untouched, and Rewards
stays absent with env flags read exact.
5. Rollback drill: republish the previous update and roll back
to the embedded update on a tester build, saves intact both
ways, then publish forward and watch every client converge.
6. Flexible flow pass on a Play-served higher versionCode:
consent dialog, background download with progress, app usable
throughout, downloaded prompt, completeUpdate restart into the
new version with saves intact.
7. Flexible edge pass: cancel at consent, fail the download,
background the app at DOWNLOADED and return, and read the
foreground prompt and storage standing exact each time.
8. Immediate flow pass: critical-priority release takes the
full screen, decline path reads plain, a stalled in-progress
update resumes on foreground return, and no non-critical
release can trigger the flow.
9. Save survival pass: mid-game state, profile registry and
settings read exact across an over-the-air reload, a flexible
completeUpdate restart and an immediate restart, with the
export code taken before and compared after.
10. Hermes S44 on the rebuilt build: update identity landings,
prompt and progress standing and Rewards absence read exact;
frame columns stay blank until the device run fills them.

## Evidence log exact, twelve rows, all empty

| # | Evidence | Date | Read back exact | Standing |
| --- | --- | --- | --- | --- |
| 1 | CI grep gate census match read |  |  | Empty |
| 2 | Configure diff and merged manifest read |  |  | Empty |
| 3 | Embedded runtime channel update id read |  |  | Empty |
| 4 | Preview channel second launch update read |  |  | Empty |
| 5 | Rollback republish and embedded drill read |  |  | Empty |
| 6 | Flexible consent download complete read |  |  | Empty |
| 7 | Flexible cancel fail downloaded return read |  |  | Empty |
| 8 | Immediate critical decline resume read |  |  | Empty |
| 9 | Save survival across three restarts read |  |  | Empty |
| 10 | Env flag and Rewards absence publish read |  |  | Empty |
| 11 | Hermes S44 columns filled |  |  | Empty |
| 12 | Update road pick landed in one change set |  |  | Empty |

## Copyable pick lines held, sixteen, none pre-selected

Road: [AERICK: Expo over-the-air only, Play in-app only, both roads, neither yet, or hold]
Expo project: [AERICK: account and project link exact, self-hosted update server, or hold]
Runtime policy: [AERICK: appVersion, nativeVersion, fingerprint, manual string, or hold]
Channels: [AERICK: profile to channel map exact, production protected, or hold]
Check timing: [AERICK: on launch as built, manual check in More, on error recovery only, never, or hold]
Reload prompt: [AERICK: apply next launch silent, prompt to reload, forced reload, or hold]
Code signing: [AERICK: signing certificate road exact, unsigned, or hold]
Rollout: [AERICK: percentage ladder and hold hours exact, full publish, or hold]
Rollback owner: [AERICK: who republishes or rolls back, drill cadence, or hold]
Play module: [AERICK: hand Kotlin bridge, community library named exact, MainActivity driven, or hold]
Flexible trigger: [AERICK: staleness days and priority floor exact, every update, or hold]
Immediate trigger: [AERICK: critical only definition exact, never immediate, or hold]
Priority ladder: [AERICK: priority per release class exact with Lane 4ap ladder, or hold]
Prompt copy: [AERICK: downloaded restart wording exact, progress wording, or hold]
Save gate: [AERICK: survival proof gates first publish, advisory only, or hold]
Promotion: [AERICK: update packet gates upload, advisory only, or hold]

## Built, proposed, gated

Built: this packet, twelve guards, README top section,
checklist built and decide entries, bundle audit zero bundle
bytes with C1 to C5 uncut, next-cuts note, Hermes S44.
Proposed: Expo configure lane with runtime policy and channel
map, client check and prompt code, Play native module with
flexible listener and foreground recheck, priority and
staleness ladder, update identity read, save survival proof,
each held above for Aerick.
Gated: dependency install, app.json and eas.json config,
manifest enabled flip, gradle dependency, native module code,
Expo account entry, eas update publish, Play Console entry,
priority entry, device and emulator runs, every pick line,
publish.
Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED,
catalog 51 catalogued and 50 visible, live short still 118.
