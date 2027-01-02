# Google Play Instant and instant app readiness audit packet (Jan 1, 2027; Lane 4e6, 1.1.7 source, not published)

Scope: Google Play Instant whole as one family, the
instant-enabled app bundle and its base and feature modules,
dist module and dist instant manifest declarations, the
15 MB total download and 150 MB storage limits, URL entry
points and routing, verified App Links and assetlinks
association, the SELinux sandbox and its supported
permissions, background service and notification limits,
sign-in inside an instant experience, install prompt and
data transfer to the installed app, Try Now and market
launch doors, interplay with the prior Play Core split
install and asset delivery packet and the bundle next-cut
candidates C1 to C5, Finder doors, deep links and spoken
labels naming instant states, and the privacy and Data
Safety shape of a no-install first run, measured in source
before any Console, dependency, native, manifest, account,
server, spend or device claim. Shell (App.tsx, 15,346 bytes)
and Rewards untouched, flag-hidden and absent from every
draft. Version 1.1.7 (versionCode 9), READY, NOT BUMPED.
Catalog 51 catalogued and 50 visible (Rewards flag-hidden).
Prior check exact: docs holds Play Core in-app updates
review split install asset delivery (Lane 4e1, split and
asset whole), deep-link App Links (Lane 4ay, parser and
verified-link whole), install delivery (Lane 4bd, bundle
and ABI whole), Play Install Referrer attribution UTM
deferred (Lane 4e5, googlePlayInstantParam named inside
ReferrerDetails), background work sync, push notifications
FCM, accounts session, backup restore, privacy Data Safety
(Lane 4ai) and performance startup, but no prior packet
takes Google Play Instant and instant app readiness whole,
so this packet takes that family and cross-references those
lanes, never redoing the split pick, the App Links pick or
the attribution pick. Every Lane 4ah to 4e5 pick,
allowBackup itself and the four retention calls still
pending, none pre-selected.
Baseline first, file-loss named exact: staging tmp/hub-4e5
is lost, so the direct baseline stands from the tree and
the handed figures, 239 files by the snapshot method,
recovery zip 277 entries, 6,096,254 bytes,
SHA-256 70672fe9c317ed9102bfcc95e3f9a571a0e9b644c724bcbe2f7d7313af47489f,
the ci-verify copy matched to the same digest, logic 2,288
PASS enumerated and rewards 31 plus 8 re-enumerated,
typecheck clean, Hermes S1 to S99, Finder 51 catalogued
and 50 visible, before this packet. Restore check first in
the exec-created writer, and restore-check, write and
verify ran as one act; with staging lost there was no
staging copy to restore from and no clobbered file was
invented back. No publish, Console entry, form factor,
dependency, instant module, dist declaration, feature
module, manifest, permission, asset pack, split install,
URL route, App Link domain, assetlinks file, install
prompt, cookie or storage transfer, native, config,
behavior, account, server, spend, signing, version bump
or device run in this lane. This packet audits readiness
and holds every move for Aerick, and the first finding
gates the family: the official sources below state Google
Play Instant will no longer be available, starting
December 2025 Instant Apps cannot be published through
Google Play, all Google Play services Instant APIs will
no longer work, and users will no longer be served Instant
Apps by Play using any mechanism. On Jan 1, 2027 that door
stands closed by the platform, not by this tree; the census
below measures what would have been owed and what the
regular app and deeplink road carries instead.

Official sources, read Jan 1, 2027: Android Developers,
Overview of Google Play Instant,
https://developer.android.com/topic/google-play-instant/overview
Android Developers, Create an instant-enabled app bundle,
https://developer.android.com/topic/google-play-instant/getting-started/instant-enabled-app-bundle
Android Developers, Google Play Instant technical
requirements checklist,
https://developer.android.com/topic/google-play-instant/tech-requirements
Android Developers, Reduce the size of your instant app,
https://developer.android.com/topic/google-play-instant/guides/reduce-module-size
Play Console Help, Distribute your instant experience,
https://support.google.com/googleplay/android-developer/answer/7381861?hl=en-GB&ref_topic=7072031
Android Developers, Create deep links,
https://developer.android.com/training/app-links/create-deeplinks
Android Developers, Configure on demand delivery,
https://developer.android.com/guide/playcore/feature-delivery/on-demand
Re-read them against the actual build, the Play Console
project in hand and the device in hand before any instant
call; the platform wording that day governs over this
packet, and no deadline, quota, limit or rule stands here
that a source above does not state. Shutdown facts used:
starting December 2025 Instant Apps cannot be published
through Google Play, all Google Play services Instant APIs
will no longer work, users will no longer be served Instant
Apps by Play using any mechanism, and developers are
encouraged to refer users to their regular app or game
using deeplinks to specific journeys or features.
Bundle facts used: an instant experience is included as
part of an Android App Bundle, an instant-enabled app
bundle; a base module is instant-enabled by a dist module
declaration with dist instant true in its manifest under
the distribution namespace; multiple modules can support
multiple instant entry points; the instant version code
needs to be less than the installable version code; the
manifest targets the sandbox with targetSandboxVersion;
the Instant APIs dependency line names
com.google.android.gms:play-services-instantapps:17.0.0.
Size facts used: total download size to individual devices
must be less than or equal to 15 MB, enforced during
upload of the App Bundle and estimable with bundletool
plus brotli at the highest compression; the instant app
must not consume more than 150 MB of storage; uncached
engagement in less than 15 seconds over LTE or 4G is best
practice; the total size of a feature module plus the base
module must be less than 15 MB to release that module as
instant. Sandbox facts used: instant bundles run in a
special SELinux sandbox, only listed permissions are
supported and INTERNET and VIBRATE stand on that list,
external storage is not accessible, background services
cannot be used, notifications cannot be sent when running
in the background, and interaction with installed apps is
limited to visibleToInstantApps activities, browsable
intent filters and send actions. Entry facts used: each
feature module takes a starting activity and a unique URL,
multiple entry points give different instant experiences
from the same app, Try Now needs a default main activity,
exit in 2 clicks or fewer is required, and an install or
pre-register button must be clearly marked where offered.
Transfer facts used: with targetSandboxVersion 2 on
Android 8.0 or higher user data transfers automatically to
the full version, otherwise the Cookie API or Storage API
carries it manually; the instant experience stays
downloaded until its cache is garbage-collected or the
device restarts, and low storage can remove its user data,
so periodic server sync is the recommended preservation.
Console facts used: a first instant experience must use
the Android App Bundle, Google Play Instant is added as a
form factor and release type in Advanced settings, instant
releases run on internal, closed and production tracks
under an Instant apps only filter, and instant availability
is defined by the instant manifest, not device exclusions.
App Link facts used: App Links are verified web links
through website association that route directly to the app
skipping the disambiguation dialog, recommended for deep
links to a developer's own website or domains; a custom
scheme alone is not a verified web link. Split facts used:
feature modules separate features and resources from the
base module for Play Feature Delivery, on-demand delivery
is declared with a dist delivery on-demand element, and
that road serves the installed app after base install, a
different door from an instant entry point.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: code rows
count case-insensitive whole-word occurrences across App.tsx,
index.ts and src (47 files) unless a substring count is named;
config and native rows read app.json, eas.json, package.json,
the main AndroidManifest, settings.gradle and build.gradle
parsed or read whole. A zero means the term stands nowhere
in that read set, never a guess about a Console state,
because no Console was entered this lane.

1. Package, version and manifest substrate exact:
com.thenetwork.hub, 1.1.7, versionCode 9, five runtime
dependencies (expo ~58.1.4, expo-file-system, expo-status-bar,
react 19.3.0, react-native 0.88.2), eas production
autoIncrement true and submit production empty. The manifest
grants INTERNET and VIBRATE only, both on the instant
supported-permission list, strips legacy storage with
tools:node remove, sets allowBackup true with no backup
rules, supportsRtl true, portrait, one exported launcher
activity, one browsable https queries intent and the
enetworkhub browsable scheme filter. No dist namespace, no
targetSandboxVersion and no visibleToInstantApps stands in
the manifest, so no instant experience is declared and the
launcher activity is a regular-app entry only, never a
Try Now door by construction.
2. Instant module and feature module absence exact:
settings.gradle includes the single app module beside the
React Native and Expo plugin builds, dynamicFeatures
counts 0, com.android.dynamic-feature counts 0, dist
counts 0 whole-word with 82 substring hits inside distance
and distribution wording, module counts 21 as JS module
wording, feature counts 2 whole-word with 118 substring
hits, and no feature module directory, feature manifest or
dist module declaration stands in the native tree. The six
lazy tabs are Metro lazy roots inside one JS bundle; lazy
defers evaluation, not bundle bytes, and no lazy tab is a
Gradle feature module an instant entry point could load.
3. Instant API and dependency absence exact, false
positives named: InstantApps, isInstantApp,
showInstallPrompt, play-services-instantapps,
targetSandboxVersion, visibleToInstantApps, sandbox,
cookie, tryNow and googlePlayInstantParam each count 0,
instant counts 5 as reduce-motion instant card landings
and instant landings wording, instantly counts 3 in
comments, and no Kotlin or Java bridge, Expo config plugin
or native module for the Instant APIs stands beside
MainActivity and MainApplication. No instant-state check,
install prompt, cookie transfer or storage transfer stands
anywhere to audit as behavior, and the Lane 4e5 referrer
road that would read googlePlayInstantParam is likewise
unbuilt.
4. Size standing exact, limit unproven: app source
1,190,152 bytes across 47 files, bundled assets 431,423
bytes across 19 files, hero art 275,523 bytes with staged
WebP 200,202 bytes unswapped, emoji 138,678 bytes, the
last release JS bundle on disk 1,745,356 bytes and stale,
and the release APK on disk 67,124,558 bytes across four
architectures (armeabi-v7a, arm64-v8a, x86, x86_64) and
stale. Size counts 24 as layout and catalog wording and
download counts 0 whole-word. No bundletool device APK,
brotli estimate, per-device download figure or storage
figure stands in tree, so the 15 MB total and 150 MB
storage limits are neither met nor failed on evidence;
the four-architecture APK proves nothing about a
per-device instant download either way.
5. URL routing and entry point standing exact: url counts
64, entry counts 221 as catalog, ledger and record entries,
launch counts 15 as launch copy and launchMode wording,
and market counts 55 as market board wording. The parser
accepts enetworkhub tab, lane and surface routes only,
ignores query and fragment exactly, returns null for https
URLs and unknown slugs, and the shell reads getInitialURL
once plus a url listener, navigation only, no parameter
able to claim, buy, sign or publish. No unique URL per
feature module, no default-url, no market launch link and
no play.google.com listing link stands in code, so no web
URL today routes a stranger into any instant entry point,
because none exists and the scheme needs the installed app.
6. App Links association absence exact: assetlinks counts
0, autoVerify counts 0, https counts 21 with ten https URLs
in code, five feed endpoints, Discord, Facebook, X and two
E Rainbow GitHub doors, web counts 8 and browser counts 7
as external-link wording. No owned-domain intent filter,
no Digital Asset Links file, no signing fingerprint
registration and no verified link stands in tree; the
Discord door is a channel address, not a website
association for this package. The Lane 4ay pick (domain,
paths, fingerprints, https parser) still gates every
verified-link road, instant or regular, and a custom
scheme cannot substitute for it.
7. Split and asset delivery interplay exact: split counts
36 as string split calls, asset counts 5 whole-word with
40 substring hits, delivery counts 6, on-demand and
install-time count 0, bundle counts 23 as JS bundle and
bundle audit wording, aab counts 0 whole-word with 1
substring hit inside aabds, and apk counts 0. Lane 4e1
already measured SplitInstallManager and AssetPackManager
at zero with 22 assets bundled in tree; this lane adds
that no dist delivery element stands either, so neither
on-demand feature delivery nor asset packs can shrink an
instant download that was never declared. Next-cut
candidates C1 to C5 stay uncut and Hermes-gated; cutting
one would move JS evaluation or art bytes, never create
an instant module.
8. Sandbox, background and sign-in standing exact:
background counts 1 whole-word with 34 substring hits
inside backgroundColor, notification counts 1 in the
public-copy no-notification-permission line, permission
counts 14, account counts 54 as local profile and negation
wording, and sign-in counts 19 in flag-hidden Rewards
seams. No background service, foreground service, push
road or notification channel stands in the regular app,
which would have fit the sandbox limits, and no Smart
Lock or Play Games sign-in stands for an instant session
either. The live boards fetch over INTERNET in the
foreground only; nothing here needs a background road an
instant sandbox would refuse.
9. Data transfer, save and cache standing exact: save
counts 467, transfer counts 11 as save export and import
wording, cache counts 9 in live panels, offline counts 35
and fallback counts 26. The save lives in app-private
document storage with hand-carried export codes, no
account and no cloud sync, and allowBackup true stands
with its pick still pending. No cookie API, storage API,
server sync or instant-to-installed transfer stands, so a
hypothetical instant session's progress would ride the
instant cache until garbage collection, restart or low
storage removed it, with no road into the installed save
except the export code the user carries by hand.
10. Finder doors exact, false positives named: catalog 51
catalogued, 50 visible; split lands growth-vault, deep
lands about-version, link lands about-version, channels
and erainbow, offline lands minions, privacy lands
privacy-terms and device-perks, account lands profiles,
save and transfer land save-transfer, play lands local-pvp
and game surfaces, store lands esc-crafting and
save-transfer, market lands live-market and grand-exchange
and launch lands pro-catalog, while instant, instant app,
try now, sandbox, module, feature, asset, delivery,
bundle, aab, apk, entry, url, https, assetlinks,
autoVerify, install, download, size, cache, background,
notification, consent, cookie, google, web, browser,
fallback, exit, dist, on-demand, default-url,
showInstallPrompt and isInstantApp land no door at all.
The Finder serves the app in hand; no instant door is owed
by default and a Try Now door would be a picked surface,
never a keyword accident.
11. Deep links exact, instant routes null: enetworkhub
instant, instant-app, try-now, sandbox, module, feature,
split, asset, delivery, bundle, aab, apk, entry, url,
https, assetlinks, autoverify, install, download, size,
offline, cache, cookie, google, play, store, web,
browser, fallback, exit, launch, dist and on-demand each
parse null, while enetworkhub market resolves Watchlist,
enetworkhub home and channels resolve their tabs,
enetworkhub e-school/play resolves the E School Play lane
and enetworkhub surface/about-version resolves its catalog
id, and an https Discord URL parses null exactly. No
instant entry route, install-prompt return or transfer
landing stands in the parser, and any future deeplink road
to a specific journey would need a picked, allowlisted
destination, never a raw parameter trusted on arrival.
12. Spoken labels, privacy and Data Safety exact:
accessibilityLabel occurs 278 times across App.tsx and src;
zero labels name an instant app, Try Now, sandbox, module
download, install prompt or transfer state, because no
such state exists in the app to speak, and the five instant
words in code are reduce-motion landing wording. The
standing copy names local-only saves, live-board IP and
header exposure, no account, no cloud sync, no analytics
upload and no advertising ID, and the Lane 4ai Data Safety
packet answers from that truth. A no-install first run
would have added instant cache data, a possible cookie
transfer, install-prompt attribution and live-board
fetches from a session the user never installed; each is a
new collection and sharing answer, a retention call and a
deletion road owed in the same change set, never a silent
form factor with old copy standing over it.

## Roads held apart, never one

Google Play Instant, on-demand feature delivery, asset
packs, verified App Links and regular deeplinks are five
roads with five evidence shapes; picking one picks none of
the others, and the first now stands closed by the
platform starting December 2025. A dist instant declaration
without a Console form factor serves nobody. An on-demand
module serves the installed app, never a stranger. An
asset pack shrinks an install, never creates an entry
point. A verified App Link routes a web URL to the
installed app and is the road the shutdown guidance names
beside deeplinks to specific journeys. The custom scheme
serves people who already hold the app. Rewards stays
flag-hidden and absent from every draft, and no instant
state may gate the local save, the hand-carried code or
the offline boards without a named pick.

## Risk rows exact, ten

1. Dead-door build: declaring dist instant, adding the
Instant APIs dependency or enabling a Console form factor
for a surface the platform stopped publishing and serving
in December 2025, spending a release on a door that cannot
open.
2. Size theatre: reading the stale four-architecture APK
or the stale JS bundle as proof for or against the 15 MB
per-device limit, when no bundletool device APK or brotli
estimate stands in evidence.
3. Lazy-module confusion: calling a Metro lazy tab a
feature module, when Hermes ships every module in one
bundle and no Gradle module boundary exists to download.
4. Scheme substitution: treating enetworkhub links as
verified web routing, when no autoVerify filter, owned
domain or assetlinks association stands behind them.
5. Save evaporation: instant progress held only in the
instant cache, removed by garbage collection, restart or
low storage, with no cookie, storage or server transfer
into the installed save.
6. Sandbox surprise: a background service, background
notification or external-storage road added for the
regular app silently breaking the instant sandbox shape,
or the reverse, sandbox limits freezing regular features.
7. Install-prompt pressure: a Try Now or install button
claiming a no-install trial, gated content or Rewards
value the flag-hidden build does not carry.
8. Version-code trap: an instant variant at or above the
installable versionCode 9 breaking the update-shaped move
from instant to installed the platform expects.
9. Privacy drift: instant cache, cookie transfer or
install attribution collecting session data the local-only
copy and Lane 4ai Data Safety answers never named.
10. Split interplay break: an on-demand module or asset
pack cut for size that strands the base module, the Finder
catalog or a deep-link landing when the module is absent.

## Instant checks exact, ten, none run this lane

1. Platform standing readback: Instant publishing and
serving status re-read on the official sources before any
instant claim, shutdown wording quoted exact.
2. Module proof only if a road reopens: base and feature
manifests carry dist instant exact, settings includes
every module, no module stands undeclared.
3. Size proof only if picked: bundletool device APK per
architecture, brotli estimate at or under 15 MB total,
storage at or under 150 MB, figures dated.
4. URL routing proof: each entry URL lands its starting
activity, unknown and gated URLs refuse exact, exit in
2 clicks or fewer spoken plain.
5. App Links proof only if picked: autoVerify filter,
assetlinks association and fingerprint read back on the
owned domain before any link carries traffic.
6. Sandbox proof: INTERNET and VIBRATE only, no background
service, no background notification, no external storage,
installed-app interaction limits named.
7. Transfer proof only if picked: instant progress lands
in the installed save by the named road, cache eviction
and restart each read their picked shape.
8. Install prompt proof: clearly marked Install or
Pre-register button, no gated or Rewards claim, version
code below the installable code exact.
9. Privacy proof: Data Safety answers, retention and
deletion roads re-read against instant cache, cookie and
attribution data the picked road collects or shares.
10. Finder deep link and spoken label proof on the rebuilt
build, instant states spoken exact or absent exact.

## Evidence log exact, twelve rows, all empty

1. Platform shutdown standing readback:
2. Instant module manifest proof if reopened:
3. Bundletool per-device size proof:
4. Storage and engagement-time proof:
5. Entry URL routing and exit proof:
6. App Links association proof if picked:
7. Sandbox permission and background proof:
8. Data transfer and cache eviction proof:
9. Install prompt and version-code proof:
10. Split and asset interplay proof:
11. Data Safety and retention re-read:
12. Finder deep link and spoken label proof:

## Copyable pick lines held, twenty-two, none pre-selected

Road scope: [no instant road, platform closed stands / watch for reopening held / full family held]
Regular deeplink road: [custom scheme stands / verified App Links held / held]
Entry journey: [none / specific journey deeplink held / held]
Module shape: [single app module stands / feature modules held / held]
Dist declaration: [none / dist instant held / held]
Size budget: [unproven stands / bundletool proof held / held]
Asset road: [bundled stands / asset packs held / held]
Split road: [none / on-demand delivery held / held]
Next-cut road: [C1 to C5 uncut stands / named cut held / held]
URL shape: [enetworkhub only stands / https paths held / held]
Domain road: [none / owned domain assetlinks held / held]
Sandbox stance: [regular app shape stands / sandbox limits held / held]
Background road: [none / foreground only held / held]
Sign-in road: [no account stands / Smart Lock held / held]
Install prompt: [none / marked Install held / held]
Transfer road: [export code stands / cookie storage held / held]
Version shape: [1.1.7 vc9 stands / instant below installable held / held]
Console form factor: [none / Google Play Instant held / held]
Retention: [local save stands / instant cache rule held / held]
Deletion road: [local delete stands / instant data deletable held / held]
Privacy set: [Data Safety re-answer held / retention deletion held / held]
Finder door: [no door stands / instant door held / held]

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten
checks, twelve empty evidence rows, twenty-two pick lines,
Hermes S100, bundle and next-cut lines at zero bundle
bytes, twelve logic guards, baseline 2,288 and rewards 31
plus 8 verified against the direct tree and the handed
239-file, 277-entry, 6,096,254-byte recovery figures
before the packet, staging tmp/hub-4e5 lost and named.
Proposed: every instant module, dist declaration, size
proof, URL entry, App Links, split, asset, sandbox,
sign-in, install prompt, transfer and privacy road above,
each held for Aerick with no default pre-selected, and the
platform shutdown stands over the whole family. Gated:
publish, Console entry, form factor, dependency, instant
module, feature module, manifest, permission, asset pack,
split install, URL route, App Link domain, assetlinks
file, install prompt, cookie or storage transfer, backend
or server build, copy, Data Safety entry, version bump,
signing and device evidence, each its own exact gate.
Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED.
