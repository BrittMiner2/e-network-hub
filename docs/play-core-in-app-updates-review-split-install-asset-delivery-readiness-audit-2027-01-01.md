# Play Core in-app updates, in-app review, split install and asset delivery readiness audit packet (Jan 1, 2027; Lane 4e1, 1.1.7 source, not published)

Scope: every Play Core road that could move this hub after
install, flexible and immediate in-app updates, the in-app
review card, Play Feature Delivery split install for on-demand
modules, and Play Asset Delivery asset packs, measured in
source before any Console, hosting, account, spend or device
claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched,
flag-hidden and absent from every draft. Version 1.1.7
(versionCode 9), READY, NOT BUMPED. Catalog 51 catalogued and
50 visible. Prior check exact: docs holds in-app updates and
flexible readiness (Lane 4aw, Expo OTA beside Play flexible
whole), install and delivery (Lane 4bd, splits packs modules
priced whole), feature flags remote config staged rollout,
Play production rollout, Play post-launch vitals review
response, monetization Play Billing, support feedback, data
migration version upgrade, and widgets shortcuts Glance
(Lane 4e0), but no prior packet takes Play Core whole as one
family, flexible beside immediate, review beside update,
split install beside asset delivery, so this packet takes
that whole family and cross-references those lanes where the
boundaries touch, never redoing Expo OTA or bundle sizing.
Every Lane 4ah to 4e0 pick, allowBackup itself and the four
retention calls still pending, none pre-selected. Baseline
first: staging tmp/hub-4e0 at 234 files hash-matched against
the main tree with zero clobbered files to restore,
tmp/hub-4e0-recovery.zip test-clean at 272 entries and 234
files, 6,038,648 bytes,
SHA-256 3bded0f66874a6b4383d9b8dbac8d0c0d4bbb8af50d81a9df895d6e0fa70c7ae,
the e-network-hub-ci-verify copy hash-matched to the same
digest, logic 2,228 PASS and rewards 31 plus 8
re-enumerated, typecheck clean, Hermes S1 to S94, before this
packet. Restore check first in the exec-created writer, and
restore-check, write and verify ran as one act. No publish,
Console entry, hosting, account, spend, build, device run,
update enactment, review enactment, split enactment, asset
pack enactment, priority enactment, staleness enactment,
quota enactment, module enactment, rewards decision, copy
change, asset change, behavior change, retention or deletion
enactment, allowBackup flip, signing move, fingerprint
registration, version bump, dependency install or config
change in this lane. No string, config, manifest, gradle,
resource or code value changed this lane; this packet audits
readiness and holds every move for Aerick.

Official sources, read Jan 1, 2027: Android Developers,
Support in-app updates (Kotlin or Java),
https://developer.android.com/guide/playcore/in-app-updates/kotlin-java
Android Developers, Integrate in-app reviews,
https://developer.android.com/guide/playcore/in-app-review/unreal-engine
Android Developers, Play Feature Delivery,
https://developer.android.com/guide/playcore/feature-delivery
Android Developers, Play Asset Delivery,
https://developer.android.com/guide/playcore/asset-delivery
Android Developers, About Android App Bundles,
https://developer.android.com/guide/app-bundle
Re-read them against the actual build, the Play track in
hand and the device in hand before any Play Core call; the
platform wording that day governs over this packet, and no
deadline, turnaround or rule stands here that a source above
does not state.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: config
rows read app.json, eas.json and package.json parsed whole
this lane; code rows count case-insensitive whole-word
occurrences across App.tsx, index.ts and src; native rows
read the manifest, settings.gradle, both app gradle files
and both Kotlin files whole. A zero below means the term
stands nowhere in that read set, never a guess about a
merged build, because no build ran this lane.

1. Package and version exact: com.thenetwork.hub, 1.1.7,
versionCode 9, five runtime dependencies, expo ~58.1.4,
react-native 0.88.2, eas production autoIncrement true and
submit production empty; no Play track, release or priority
value stands in tree, so every Play Core flow today would
meet an app Play has never served.
2. Play Core dependencies zero: no com.google.android.play
line in android/app/build.gradle for app-update, review,
feature-delivery or asset-delivery, no play core term in
package.json, and the root gradle already lists the google()
repository those libraries ship from; the official update
guide names app-update 2.1.0 with its ktx beside it, the
native guide lists review 2.0.2 and asset-delivery 2.3.0,
and none of those coordinates stands here.
3. Flexible update absence exact: flexible counts 0,
AppUpdateManager, AppUpdateInfo, InstallStateUpdatedListener,
startUpdateFlowForResult and completeUpdate count 0 across
code, manifest and gradle; update counts 15 and updates 2
as settings and commerce state setters plus newer-version
save rejection copy, never a Play update check, consent
dialog, progress listener or downloaded prompt.
4. Immediate, staleness and priority absence exact:
immediate counts 6 as destructive-and-immediate confirmation
copy and a market-order quiz answer, staleness counts 4 as
board age and staleness rows in E School and Watchlist, and
priority counts 0; no clientVersionStalenessDays, no
updatePriority, no inAppUpdatePriority and no
DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS resume stands
anywhere, so no trigger ladder exists to misfire or to save
a critical fix.
5. Expo updates neighbour held apart: manifest 2,753 bytes
carries four expo.modules.updates meta-data rows, ENABLED
false, BSDIFF true, CHECK_ON_LAUNCH ALWAYS, LAUNCH_WAIT_MS
0, with internet and vibrate the only live permissions; that
is the Lane 4aw OTA road disabled, not a Play Core road,
and no string here may be read as update readiness.
6. In-app review absence exact: ReviewManager,
ReviewManagerFactory, requestReviewFlow, launchReviewFlow
and FakeReviewManager count 0; review counts 53 and reviews
3 as coach review after play, claim and wallet review and
sign copy, study-method review and policy review notes,
rating and ratings count 0, and 278 accessibilityLabel sites
name zero review-card, rating or quota states.
7. Split install absence exact: SplitInstallManager,
SplitInstallRequest, SplitCompat, deferredInstall and
startInstall count 0, settings.gradle includes ':app' only
with no dynamic feature module, and the manifest carries no
dist:module, dist:delivery or dist:on-demand element; split
counts 36 as string split calls and the Growth Vault
companion keywords, never a split APK.
8. Asset delivery absence exact: AssetPackManager,
AssetPackLocation, asset-pack gradle plugin and fetch count
0 for packs; asset counts 5 and assets 23 as diversification
copy, bundled asset comments and config paths, delivery
counts 6 as commerce delivery terms and enet delivery
honesty, and assets/ holds 22 files, icon, two heroes,
sixteen emoji, two staged WebP and a manifest, every one
bundled at install today with no install-time, fast-follow
or on-demand pack declared.
9. Version terms census exact: version counts 32 and
versions 1 as save, proof, board and intent schema versions,
the About Version deep-links card and Gboard version copy;
the in-app version read is 1.1.7 beside the package, with no
availableVersionCode, update identity, module version or
pack version read anywhere, so a tester cannot tell from
inside which Play-served build, module or pack a device runs.
10. Install and download terms census exact: install counts
44 and installs 1 as emoji pack install routes and E Rainbow
install page copy, download counts 0 and downloads 3, module
counts 21 and modules 2, pack counts 75 and packs 30 as
emoji pack and collection deck language; every one is a
false positive for Play delivery, and no download progress,
confirmation dialog, cellular confirmation or storage check
stands in code.
11. Native tree exact: MainActivity.kt 2,188 bytes and
MainApplication.kt 1,490 bytes import no Play Core class,
register no activity result launcher, install listener,
review launcher or split listener, and run no onResume
update, downloaded-state or module check; any Play Core road
lands as native Kotlin plus a bridge, a native module lane
of its own, never a JS-only change.
12. Finder doors exact: update, updates, flexible,
immediate, install, asset, assets, delivery, rating,
download and module find no door; review lands
daily-checklist and streak-sync, version, about and deep
land about-version, split lands growth-vault, pack lands
emoji-pack and collection-deck, play lands six game doors
and core lands achievements, every one a neighbour, and
enetworkhub://update, review, version, flexible, immediate,
install, asset, split, delivery, rating, play and rewards
all parse null, catalog 51/50.

## Four roads, never one

Flexible update honesty: consent first, download in the
background while the user keeps using the app, an install
state listener reports bytes and status, and at DOWNLOADED
the app itself prompts for restart and calls completeUpdate,
because Play does not restart a flexible update on its own;
every foreground return rechecks for a downloaded update
waiting or the download sits in storage uninstalled. Each
AppUpdateInfo starts an update only once, a retry requests a
fresh one, and a decline or cancel closes the Play UI and
leaves the next step to the app. None of that code stands
here, so flexible is a designed road, not a built one.

Immediate, staleness and priority honesty: immediate takes
the full screen for the whole download and install, priced
by the guide for critical fixes, with a stalled
DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS state resumed on
foreground return and a decline path the app must handle
plain, letting the user continue where possible or explaining
the required update before prompting again.
clientVersionStalenessDays counts days since Play learnt of
the update and can steer flexible first, immediate later;
updatePriority runs 0 to 5, set through the Play Developer
API inAppUpdatePriority only when the release rolls out,
cannot be changed later, and the priority a user sees spans
every version code between installed and latest across
tracks, so a careless priority steers prompts long after the
moment passes. AllowAssetPackDeletion defaults false and
only when set true may an update clear asset packs under
storage pressure, a deletion call that must never ride
silently on an update pick.

In-app review honesty: the card is Play-owned, requested
through ReviewManager request then launch, shown only under
a time-bound quota whose exact value is an implementation
detail that can change without notice, so calling again in a
short period may show nothing and the flow still completes
with no signal whether a card appeared or a rating landed.
No question before or while the card shows, no do-you-like
pre-prompt filtering happy users, no call-to-action button
triggering the API because quota can make it do nothing, no
incentive, no overlay or restyle, and on failure the app
says nothing and continues its normal flow. The honest
moment is after enough real use, a finished run or a
dismissed summary, never first open, never mid-game, never
beside a rewards, payment or claim surface, and Rewards
absence from every draft holds here exact.

Split install and asset delivery honesty: feature modules
separate code and resources from the base module in the app
bundle; on-demand modules download after base install
through SplitInstallManager startInstall from the
foreground, the request is fire-and-forget so the app must
monitor session state itself, deferredInstall is best-effort
and untracked so presence must be checked before use,
SplitCompat enables access to installed split code and
resources, requesting an installed module completes
instantly, and Play keeps installed modules updated with new
bundles. Asset packs carry assets such as textures, shaders
and sounds but no executable code, in install-time,
fast-follow or on-demand modes, letting games larger than
200MB replace OBB expansion files from one bundle artifact
with Play hosting, compression and delta patching. This hub
has one module, no pack, and heroes plus emoji bundled
small, so both roads price refactoring and state handling
against a size problem this tree does not yet have; a split
or pack invented for fashion would tax every user journey
with download, confirmation, storage and absence states.

## Risk rows exact, ten

| # | Risk | Evidence | Fix road |
| --- | --- | --- | --- |
| 1 | Flexible download finishes and never installs | No listener, prompt or foreground recheck, census row 3 | Proposed: downloaded prompt plus foreground recheck in the native lane, held below |
| 2 | Immediate traps or fatigues users on a non-critical release | No trigger rule stands, census row 4 | Proposed: immediate reserved for critical fixes with decline path, held below |
| 3 | Priority locks at rollout and steers prompts wrong across tracks | Priority spans version codes and cannot change later | Proposed: priority ladder decided with rollout picks, held below |
| 4 | Staleness misread as board staleness or update age guessed | Staleness counts 4 as board rows, census row 4 | Built clean here: terms named apart, no figure invented |
| 5 | Review quota burned on a weak moment or a button that does nothing | No review code, rating counts 0, census row 6 | Proposed: earned moment, no CTA trigger, silent failure, held below |
| 6 | Pre-prompt or incentive manipulates ratings | Review counts 53 as coach and sign copy, no card | Gated: no question, no incentive, no overlay, ever |
| 7 | On-demand module requested and journey stalls unmonitored | No split code or module, census row 7 | Proposed: session monitoring, confirmation and absence states, held below |
| 8 | Deferred module assumed present when best-effort never landed | No deferredInstall stands, census row 7 | Proposed: presence check before every module use, held below |
| 9 | Asset pack splits small bundled art into download and storage states | 22 asset files bundled, census row 8 | Proposed: pack only past a measured size need, held below |
| 10 | Update clears asset packs under storage pressure unnoticed | AllowAssetPackDeletion defaults false, no code | Gated: deletion opt-in named apart from update pick, held below |

## Play Core checks exact, ten, none run this lane

Run on the rebuilt Play-served build only, never the stale
APK; a check not run proves nothing, and every frame names
device, build version, versionCode, track and account exact.
1. CI source grep gate: com.google.android.play absent,
AppUpdateManager, ReviewManager, SplitInstallManager and
AssetPackManager absent, settings includes ':app' only.
2. Flexible flow on an internal track higher versionCode:
consent, background download, progress, DOWNLOADED prompt,
completeUpdate restart, saves intact after.
3. Flexible stall drill: download, background, foreground
return, downloaded prompt still offered, storage read exact.
4. Immediate flow drill: full-screen update, decline path,
cancel path, stalled in-progress resume on foreground.
5. Priority and staleness readback: release priority set at
rollout, updatePriority and staleness days logged on device,
ladder firing flexible before immediate as picked.
6. Review flow on internal track: earned moment only, card
as-is, quota silence handled, normal flow continues either
way, no pre-prompt and no button trigger.
7. Split install drill: foreground request, session states,
confirmation dialog, installed module code and resources
through SplitCompat, absence state honest offline.
8. Deferred split drill: deferred request, presence check
before use, best-effort absence never crashes the journey.
9. Asset pack drill per mode: install-time present,
fast-follow arrival, on-demand fetch with progress, cellular
confirmation and storage failure states read exact.
10. Finder, deep-link and Rewards absence on the rebuilt
build: update review version terms land neighbours only,
every Play Core scheme parses null, Rewards still hidden.

## Evidence log exact, twelve rows, all empty

| # | Evidence | Standing |
| --- | --- | --- |
| 1 | Flexible consent and download frames | Empty |
| 2 | Flexible downloaded prompt and restart proof | Empty |
| 3 | Immediate full-screen and decline frames | Empty |
| 4 | Stalled immediate resume proof | Empty |
| 5 | Priority and staleness device readback | Empty |
| 6 | Review card earned-moment frames | Empty |
| 7 | Review quota silence handling proof | Empty |
| 8 | Split install session state log | Empty |
| 9 | Deferred module presence proof | Empty |
| 10 | Asset pack mode arrival proof | Empty |
| 11 | Save survival across update restart | Empty |
| 12 | Finder and Rewards absence frames | Empty |

## Copyable pick lines held, twenty-one, none pre-selected

Play Core road: [flexible only / flexible plus immediate / review only / split only / asset packs only / staged family / none yet]
Flexible trigger: [on launch check / on foreground check / manual About check / staleness-gated / never]
Flexible prompt copy: [restart now wording held / later wording held / progress bar shown / progress silent]
Immediate trigger: [critical security only / broken-save only / priority threshold / staleness threshold / never]
Immediate decline path: [continue with notice / explain and close / prompt again later / hard block]
Staleness days flexible: [0 / 3 / 7 / 14 / held]
Staleness days immediate: [7 / 14 / 30 / never / held]
Priority ladder: [0 default all / medium flexible / high immediate / per-release table held]
Priority owner: [Aerick at rollout / release checklist gate / API script held]
Asset pack deletion on update: [never, default false / opt-in under storage pressure / held]
Review moment: [finished run summary / streak milestone / session count / never]
Review frequency guard: [quota only / own cooldown held / once per version / held]
Review surface exclusion: [never beside rewards payment claim / never mid-game / both held]
Split module candidate: [none / E School lane held / emoji pack held / hero art held]
Split delivery mode: [install-time / conditional / on-demand / deferred preload / none]
Split absence copy: [download prompt held / offline honest held / silent retry never]
Asset pack candidate: [none / heroes held / emoji held / future large art held]
Asset pack mode: [install-time / fast-follow / on-demand / none]
Cellular confirmation: [Play dialog as-is / wifi-only guidance held / held]
Native bridge shape: [Kotlin module plus JS bridge / MainActivity driven / Expo module held]
Evidence owner: [device frames held / track readback held / Aerick review held]

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten
checks, twelve empty evidence rows, twenty-one pick lines,
Hermes S95, bundle and next-cut lines at zero bundle bytes,
twelve logic guards, baseline 2,228 and rewards 31 plus 8
verified against staging tmp/hub-4e0 and the recovery zip
before the packet. Proposed: every flexible, immediate,
review, split and asset pack road above, each held for
Aerick with no default pre-selected. Gated: publish, Console
entry, track creation, priority setting, dependency install,
native module, module split, asset pack declaration, version
bump, signing and device evidence, each its own exact gate.
Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED.
