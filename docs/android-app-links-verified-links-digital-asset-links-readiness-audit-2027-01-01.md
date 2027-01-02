# Android App Links, verified links and Digital Asset Links assetlinks readiness audit packet (Jan 1, 2027; Lane 4e7, 1.1.7 source, not published)

Scope: Android App Links whole as one family, verified web
links against unverified web links and the custom scheme,
intent filters with autoVerify, VIEW, DEFAULT and BROWSABLE,
https scheme, host and pathPrefix, path and pathPattern
scope, separate filters per scheme and host combination,
Digital Asset Links statement lists, relation and target,
delegate_permission/common.handle_all_urls, android_app
namespace, package_name and sha256_cert_fingerprints,
relation_extensions and dynamic App Link rules, include
statements, the .well-known/assetlinks.json location,
content type, redirect and every-host rules, domain
ownership and hosting, signing fingerprint source per
variant, install-time verification, get-app-links states,
user association and Open by default, fallback and chooser
behaviour by Android version, update latency, the https
parser road, Finder doors, deep links and spoken labels
naming verified states, and the privacy and Data Safety
shape of link handling and any link analytics, measured in
source before any Console, dependency, native, manifest,
config, domain, DNS, hosting, account, server, spend or
device claim. Shell (App.tsx, 15,346 bytes) and Rewards
untouched, flag-hidden and absent from every draft. Version
1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51
catalogued and 50 visible (Rewards flag-hidden). Prior check
exact: docs holds deep-link App Links (Lane 4ay, parser,
scheme and verified-link neighbours whole, sixteen picks
held), calendar contacts system intents (Lane 4d3, intent
neighbours), WebView external browser outbound links,
referrals invites growth loops, Play Install Referrer
attribution UTM deferred (Lane 4e5, deferred neighbours),
Google Play Instant (Lane 4e6, deeplink-to-journey
neighbours, platform closed), biometric Credential Manager
passkey (Lane 4d5, get_login_creds and rpId neighbours),
privacy Data Safety (Lane 4ai) and Play app signing, but no
prior packet takes verified links and the Digital Asset
Links statement itself whole, so this packet takes that
family and cross-references those lanes, never redoing the
Lane 4ay road, domain, paths or fingerprint pick. Every
Lane 4ah to 4e6 pick,
allowBackup itself and the four retention calls still pending, none pre-selected.
Baseline first, file-loss named exact: at lane start the
handed /tmp snapshot stood at 240 files and the handed
/tmp recovery zip at 278 entries, 6,108,679 bytes,
SHA-256 b9dc204adbe86b92909eb29750370590c276eccdad9a29c52c7b014aa41f832e,
verified direct by count, size and digest, then the /tmp
copies were lost during the lane before a per-file hash
pass could run, so no per-file snapshot match is claimed
from them. The main tree against the surviving Lane 4e5
staging differed in exactly six files plus the Lane 4e6
packet, 240 files by the snapshot method, and staging was
restored to workspace/tmp/hub-4e6 from that main tree,
240 files hash-matched file by file, recovery zip
recreated at workspace/tmp/hub-4e6-recovery.zip, 278
entries, 6,097,453 bytes,
SHA-256 9c3e554521ff497130071304bf3e167ad476b371c4e4a4bf98316092fd7b8f6b,
test-clean, and the ci-verify copy, absent before this
lane, created at the same digest; the recreated digest
differs from the handed /tmp digest by zip construction,
and content, not container, is the restored truth. Logic
2,300 PASS enumerated and rewards 31 plus 8
re-enumerated, typecheck clean, Hermes S1 to S100, Finder
51 catalogued and 50 visible, before this packet. Restore
check first in the exec-created writer, and restore-check,
write and verify ran as one act. No publish, Console
entry, domain purchase or registration, DNS change,
hosting change, assetlinks file, intent filter, autoVerify
flag, https parser, fingerprint registration, dependency,
native, config, manifest, permission, behavior, account,
server, spend, signing, version bump or device run in this
lane. This packet audits readiness and holds every move
for Aerick, domain and hosting first among them.

Official sources, read Jan 1, 2027: Android Developers,
Create deep links,
https://developer.android.com/training/app-links/create-deeplinks
Android Developers, Verify App Links,
https://developer.android.com/training/app-links/verify-android-applinks
Android Developers, Add Android App Links,
https://developer.android.com/studio/write/app-link-indexing
Google Digital Asset Links, Getting Started,
https://developers.google.com/digital-asset-links/v1/getting-started
Google Digital Asset Links, Statement List Syntax,
https://developers.google.com/digital-asset-links/v1/statements
Expo, Android App Links,
https://docs.expo.dev/linking/android-app-links.md
Android Developers Blog, Dynamic App Links,
https://developer.android.com/blog/posts/dynamic-app-links-elevating-your-android-deep-linking
Re-read them against the actual build, the domain in hand,
the Play Console project in hand and the device in hand
before any verified-link call; the platform wording that
day governs over this packet, and no deadline, quota, limit
or rule stands here that a source above does not state.
Link-type facts used: custom deep links use a custom scheme
and can still trigger the disambiguation dialog if another
app registers the same scheme; web links use http and https
and on Android 12 and higher unverified web links generally
open in the browser; App Links are verified web links since
Android 6.0, website association proves domain ownership,
and once verified the system routes links for that domain
directly to the app skipping the disambiguation dialog.
Filter facts used: VIEW action, BROWSABLE and DEFAULT
categories, data scheme at minimum, host and path, pathPrefix
or pathPattern refine scope with a leading slash required
for pathPrefix, and separate filters declare unique scheme
and host combinations because multiple data elements in one
filter merge across combinations nobody declared.
Verification facts used: autoVerify true in at least one
filter makes install on Android 6.0 or higher verify the
hosts in the filters; the system inspects VIEW, BROWSABLE,
DEFAULT, http or https filters and queries
https://hostname/.well-known/assetlinks.json per unique
hostname; wait at least 20 seconds, then get-app-links
reads verified, none, approved, denied, migrated, restored,
legacy_failure, system_configured or an error code of 1024
or higher, and only verified is a pass. Statement facts
used: a statement list is a JSON array of statements, each
a relation array plus a target object, in a public cleartext
location controlled by the principal; the App Links relation
is delegate_permission/common.handle_all_urls; an Android
app target carries namespace android_app, package_name and
sha256_cert_fingerprints; a website target carries namespace
web and a root site URI, subdomains do not match a root
statement; relation_extensions is optional and clients must
be updated to respect it; include statements point at a
central file, at most 10 included files. Fingerprint facts
used: with Play App Signing the local keytool or openssl
fingerprint usually does not match users' devices, and the
correct Digital Asset Links JSON snippet stands in Play
Console under Release, Setup, App Integrity or App Signing;
multiple fingerprints may ride the array for variants.
Hosting facts used: assetlinks.json stands in /.well-known
on the target website, served over HTTPS with content type
application/json; the official name and location are the
only valid ones for a site. User-association facts used:
DomainVerificationManager reads verified, selected and none
host states at runtime, and ACTION_APP_OPEN_BY_DEFAULT_SETTINGS
opens Open by default where the user turns on Open supported
links and picks domains. Latency facts used: on Android 15
and higher assetlinks changes re-verify periodically and can
take up to seven days to propagate; on Android 14 and lower
updates are typically picked up on install or update, and
server caches can delay even a reinstall. Dynamic facts
used: Dynamic App Links on Android 15 and later let the
Digital Asset Links file specify paths, query parameters,
fragments and exclusions and update link configuration
without an app update. Expo facts used: android.intentFilters
with autoVerify true in app config, data scheme https, host
and pathPrefix, category BROWSABLE and DEFAULT, assetlinks
in public/.well-known for a web build, package_name from
android.package, fingerprint from the signing certificate.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: code rows
count case-insensitive whole-word occurrences across App.tsx,
index.ts and src (47 files) unless a substring count is named;
config and native rows read app.json, eas.json, package.json,
the main AndroidManifest, strings.xml, settings.gradle and
build.gradle parsed or read whole; tree rows enumerate the
repo outside node_modules and build outputs. A zero means
the term stands nowhere in that read set, never a guess
about a Console, domain or device state, because none was
entered this lane.

1. Package, version and manifest substrate exact:
com.thenetwork.hub, 1.1.7, versionCode 9, five runtime
dependencies (expo ~58.1.4, expo-file-system, expo-status-bar,
react 19.3.0, react-native 0.88.2), eas production
autoIncrement true and submit production empty. The manifest
grants INTERNET and VIBRATE only, strips legacy storage with
tools:node remove, sets allowBackup true with no backup
rules, supportsRtl true, portrait, one exported singleTask
launcher activity, one browsable https queries intent for
outgoing links and the enetworkhub browsable scheme filter.
No verified-link substrate stands under any of it.
2. Intent filter and autoVerify absence exact: two intent
filters stand on MainActivity, MAIN plus LAUNCHER and VIEW
plus DEFAULT plus BROWSABLE with data scheme enetworkhub
only; autoVerify counts 0 in code, config and manifest,
android:host counts 0, pathPrefix counts 0 and pathPattern
counts 0, and no https data row stands in any filter, the
single https in the manifest being the outgoing queries
intent. Scheme counts 0 whole-word and 2 substring in code.
Verification therefore never starts: no filter carries the
attribute that makes install query a host, and the custom
scheme filter is unverifiable by construction.
3. Expo config absence exact: app.json carries scheme
enetworkhub once, package com.thenetwork.hub, versionCode 9
and blocked legacy storage permissions; intentFilters counts
0, associatedDomains counts 0, and no plugins, extra or
updates key stands. A filter typed only into the checked-in
manifest would ride a clean prebuild expiry, because Expo
carries this road through android.intentFilters in config;
config first, manifest read back after prebuild, or the work
is temporary. No expo-linking dependency stands either;
React Native Linking is the only link client.
4. Digital Asset Links statement absence exact: assetlinks,
delegate_permission, handle_all_urls, get_login_creds,
sha256_cert_fingerprints, package_name, android_app,
relation_extensions, dynamic_app_links, well-known, statement
and relation each count 0 in code, target counts 221 as UI
and game targets, namespace counts 1 as a wildcard-import
comment, include counts 0 whole-word with 172 substring hits
inside includes calls, and credentials counts 4 in flag-hidden
Rewards seams. No .well-known path, public folder or
assetlinks file stands in the tree, and strings.xml carries
app_name only, no asset_statements string, so neither the
website statement list nor the app-side include pointer
exists in any form.
5. Domain, host and ownership absence exact, false positives
named: domain counts 9 as verify-the-domain wallet and
checker wording, host counts 1 and hostname 1 in rewards
client local-host checks, https counts 21 with ten https
destinations in code, five feed endpoints, Discord,
Facebook, X and two E Rainbow GitHub doors, every one a
third-party host. The only E Network web address in code is
discord.me/TheENetwork, a channel address on a host the hub
cannot publish a well-known file on; no owned domain, DNS
record, hosting root or subdomain stands evidenced anywhere
in tree, and the Lane 4ai privacy hosting pick and the Lane
4ay domain pick meet at the same unmade host decision.
6. Fingerprint and signing standing exact: fingerprint
counts 6, every hit the Watchlist board fingerprint and its
rows, never a certificate; build.gradle signs both debug
and release build types with signingConfigs.debug, storeFile
debug.keystore, keyAlias androiddebugkey, and no upload,
app-signing or Play fingerprint value stands in code, config
or manifest. The debug fingerprint must never be registered
as production truth, a local keystore fingerprint usually
does not match Play-signed installs, and which fingerprint
each variant verifies against is a Console fact no source
file states; registration is gated whole.
7. Https parser gap exact: url counts 64, link 88, links 34,
deep 33 and intent 166 as game and navigation wording. The
parser anchors on enetworkhub with two or three slashes,
lowercases, accepts tab, lane and surface grammar only,
ignores query and fragment exactly and returns null for
https URLs and unknown slugs; the shell reads getInitialURL
once plus a url listener, navigation only, no parameter able
to claim, buy, sign or publish. An autoVerify filter landed
alone would open the app and land nowhere; host-exact https
parsing into the same grammar lands in the same change set
or not at all.
8. Path scope and dynamic rules absence exact: pathPrefix
and pathPattern count 0 everywhere, dynamic and exclusions
count 0, query counts 81 as search and board wording and
fragment 10 as code fragments. No path family is picked, so
a whole-host claim today would swallow every https link on a
future domain, browser pages included, into a parser that
answers tab, lane and surface routes only; relation_extensions
dynamic path, query, fragment and exclusion rules on Android
15 and later are likewise unbuilt and unpicked, and they
never substitute for the base association.
9. Fallback, chooser and user association absence exact:
chooser and disambiguation count 0, fallback counts 26 as
offline and link-fallback notes, browser counts 7 as
external-link wording, DomainVerificationManager,
ACTION_APP_OPEN_BY_DEFAULT_SETTINGS, get-app-links and
verify-app-links each count 0. No Open by default prompt,
trampoline, verified-state read or fallback landing page
stands; today an https link to any future domain opens in
the browser on Android 12 and higher, a scheme link without
the app fails, and a scheme link with a rival claimant can
raise the dialog, each shape unspoken in the app.
10. Finder doors exact, false positives named: catalog 51
catalogued, 50 visible; link and links land about-version,
channels and erainbow, deep lands about-version, verify lands
quest-passport, intent lands enet-ledger and quest-passport,
channels lands channels, privacy lands privacy-terms and
device-perks and market lands live-market and grand-exchange,
while verified, domain, host, https, assetlinks, autoverify,
filter, scheme, path, fingerprint, statement, relation,
namespace, chooser, fallback, browser, web, url, default,
surface, digital, asset, well-known, certificate, signing,
ownership, universal, applinks and android land no door at
all. The Finder serves the app in hand; no verified-link
door is owed by default and one would be a picked surface,
never a keyword accident.
11. Deep links exact, verified routes null: enetworkhub
app-links, applinks, assetlinks, autoverify, verified,
verify, domain, host, https, intent, filter, scheme, path,
fingerprint, statement, relation, namespace, chooser,
fallback, browser, web, url, digital, asset, well-known,
certificate, signing, ownership, universal and android each
parse null, while enetworkhub market resolves Watchlist,
enetworkhub home and channels resolve their tabs,
enetworkhub e-school/play resolves the E School Play lane,
enetworkhub surface/about-version resolves its catalog id
and an https Discord URL parses null exactly. Rewards slugs
stay gated while the flag hides the tab, so no shared link
lands on a hidden surface.
12. Spoken labels, privacy and Data Safety exact:
accessibilityLabel occurs 278 times across App.tsx and src;
zero labels name a verified link, assetlinks, domain
association, chooser, fallback or Open by default state,
because no such state exists in the app to speak, and
verified counts 45 as card-search, save-checksum, checker
and Rewards server-verified wording. The standing copy names
local-only saves, live-board IP and header exposure, no
account, no cloud sync, no analytics upload and no
advertising ID, analytics counts 1 in that negation, utm
counts 0 whole-word inside timeoutMs and referrer counts 0.
A verified-link road adds domain verification fetches by the
system, possible link analytics or attribution and a public
statement naming package and fingerprint; each is a new
collection, sharing, retention and deletion answer owed in
the same change set, never old copy standing over it.

## Roads held apart, never one

Custom scheme, unverified web link, verified App Link,
dynamic App Link rules, user association, iOS Universal
Links, deferred linking and credential sharing through
get_login_creds are eight roads with eight evidence shapes;
picking one picks none of the others. The scheme serves
people who already hold the app and proves nothing. A web
link without verification belongs to the browser on modern
Android. A verified App Link needs filter, statement,
fingerprint and domain together, and any one alone verifies
nothing. Dynamic rules refine a verified association on
Android 15 and later, never create one. User association is
the user's grant, never a claim the app makes about itself.
Rewards stays flag-hidden and absent from every draft, and
no link state may gate the local save, the hand-carried
code or the offline boards without a named pick.

## Risk rows exact, ten

1. Filter without statement: autoVerify declared against a
host serving no assetlinks file, verification failing silent
while copy claims verified links.
2. Statement without filter: assetlinks published for a
package whose manifest never asks, a public fingerprint
with no road behind it.
3. Wrong fingerprint: debug or upload fingerprint registered
while Play-signed installs carry the app-signing certificate,
every production device unverified.
4. Host mismatch: bare domain, www and subdomain treated as
one, when each hostname verifies separately and a root
statement does not cover subdomains.
5. Whole-host swallow: no pathPrefix scope, browser pages,
privacy and support paths pulled into an app parser that
cannot answer them.
6. Merged data cross-claim: scheme, host and path rows in
one filter merging into combinations nobody declared, the
custom scheme riding inside the autoVerify filter.
7. Parser landing nowhere: https filter verified, parser
still scheme-anchored, app opening on a dead landing, or a
raw path parameter trusted on arrival.
8. Hosting break: redirect, wrong content type, login wall,
bot challenge or one missing host breaking verification
with no error the user ever sees.
9. Latency surprise: fingerprint or statement fix assumed
live while Android 15 and higher propagate up to seven days
and Android 14 and lower wait for install or update.
10. Privacy drift: link analytics, attribution or credential
sharing riding the association while local-only copy and
Lane 4ai Data Safety answers never named them.

## Verified-link checks exact, ten, none run this lane

1. Domain readback only if picked: owned host, DNS, hosting
root and every hostname in the filter named exact, www and
bare and subdomains each their own row.
2. Config readback: android.intentFilters in app config,
autoVerify true, VIEW, BROWSABLE, DEFAULT, https, host and
pathPrefix exact, separate filters per combination, merged
manifest read back after prebuild.
3. Statement fetch proof: every host serves
/.well-known/assetlinks.json direct over HTTPS,
application/json, no redirect, relation, namespace,
package_name and fingerprints exact against the signing
source read.
4. Fingerprint variant proof: Play-track, internal and
sideload installs each verify only against the fingerprint
named for their signing key, debug absent from production.
5. Verification state proof: install, wait at least 20
seconds, get-app-links reads verified per host; none,
legacy_failure or 1024 and higher reads not verified.
6. Landing proof: verified tab, lane and surface paths land
cold and warm exact, out-of-scope paths stay in the browser,
refused routes land safe and echo nothing, Rewards absent.
7. Fallback proof: unverified and app-absent shapes read
exact by Android version, browser on Android 12 and higher,
chooser and scheme failure shapes named, fallback page
truthful.
8. User association proof only if picked: Open by default
prompt context, selected and verified states read apart,
no prompt pressure and no claim from a user grant.
9. Update latency proof: statement change propagation read
by Android version, seven-day and install-update shapes
dated, rollback and path-shrink behaviour named.
10. Finder deep link and spoken label proof on the rebuilt
build, verified states spoken exact or absent exact, Data
Safety re-read against link data collected or shared.

## Evidence log exact, twelve rows, all empty

1. Domain ownership, DNS and hosting readback:
2. Intent filter config and merged manifest read:
3. Assetlinks fetch headers and body per host:
4. Fingerprint source per variant read:
5. get-app-links verified state per host:
6. Https tab lane surface landing proof:
7. Out-of-scope and refused route proof:
8. Fallback and chooser shape by version:
9. User association state read if picked:
10. Update latency and rollback proof:
11. Data Safety and retention re-read:
12. Finder deep link and spoken label proof:

## Copyable pick lines held, twenty-two, none pre-selected

Road scope: [custom scheme stands / verified App Links held / dynamic rules held / full family held]
Domain road: [none / owned domain held / subdomain held / held]
Hosts: [none / bare held / www held / subdomain list held / held]
Hosting: [none / picked host held / public well-known held / held]
Filter shape: [none / intentFilters held / manifest only held / held]
Scheme keep: [enetworkhub stands / retire after https held / held]
Path scope: [none / pathPrefix rows held / whole host held / held]
Parser road: [scheme only stands / host-exact https held / held]
Statement shape: [none / single statement held / include held / held]
Relation set: [handle_all_urls held / get_login_creds held / held]
Fingerprint source: [none / Play app signing held / upload held / held]
Variant set: [production held / internal held / sideload held / held]
Dynamic rules: [none / paths held / exclusions held / query held]
Fallback web: [browser stands / landing page held / store held]
Chooser stance: [dialog shape stands / user association held / held]
Apple road: [none / Universal Links held / later held / held]
Deferred road: [none / named service held / held]
Analytics road: [none / link analytics held / attribution held]
Retention: [local save stands / link data rule held / held]
Deletion road: [local delete stands / link data deletable held / held]
Privacy set: [Data Safety re-answer held / retention deletion held / held]
Finder door: [no door stands / verified-link door held / held]

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten
checks, twelve empty evidence rows, twenty-two pick lines,
Hermes S101, bundle and next-cut lines at zero bundle
bytes, twelve logic guards, baseline 2,300 and rewards 31
plus 8 verified against the restored 240-file staging, the
recreated 278-entry recovery zip and the ci-verify copy at
the same digest before the packet, /tmp loss named exact.
Proposed: every domain, hosting, filter, statement,
fingerprint, parser, dynamic, fallback, association, iOS,
deferred, analytics and privacy road above, each held for
Aerick with no default pre-selected. Gated: publish,
Console entry, domain purchase or registration, DNS,
hosting, assetlinks publication, intent filter, autoVerify,
parser change, fingerprint registration, dependency,
native, config, manifest, copy, Data Safety entry, version
bump, signing and device evidence, each its own exact gate.
Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED.
