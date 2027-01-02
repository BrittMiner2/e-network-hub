# Play Licensing (LVL), DRM, license check and entitlement verification readiness audit packet (Jan 1, 2027; Lane 4e4, 1.1.7 source, not published)

Scope: Google Play Licensing whole as one family, the License
Verification Library (LVL), LicenseChecker and its Policy,
Obfuscator and DeviceLimiter roads, the
com.android.vending.CHECK_LICENSE permission, paid-app license
checks, entitlement verification for in-app products and
subscriptions, DRM and Widevine media protection, sideload and
piracy standing, tamper interplay with the Play Integrity
packet, free-versus-paid standing, offline grace and cached
license responses, server-side verification, Finder doors, deep
links and spoken labels naming license states, and the privacy
and Data Safety shape of every identifier a license road would
touch, measured in source before any Console, dependency,
native, manifest, account, server, spend or device claim.
Shell (App.tsx, 15,346 bytes) and Rewards untouched,
flag-hidden and absent from every draft. Version 1.1.7
(versionCode 9), READY, NOT BUMPED. Catalog 51 catalogued and
50 visible (Rewards flag-hidden). Prior check exact: docs
holds Play Integrity attestation anti-tamper anti-cheat (Lane
4c6, verdicts and tamper whole), monetization Play Billing
subscriptions (Lane 4bo, products and entitlement doors
whole), open-source licenses attribution (Lane 4bm, third-party
notices whole, a different license family from Play app
licensing), privacy Data Safety (Lane 4ai), security privacy
threat model, network security, Play App Signing key
management, accounts session, offline airplane-mode and media
rendering playback packets, but no prior packet takes Play
Licensing, LVL, DRM and entitlement verification whole, so
this packet takes that family and cross-references those
lanes, never redoing the integrity verdict pick, the billing
product pick or the notices inventory. Every Lane 4ah to 4e3
pick, allowBackup itself and the four retention calls still
pending, none pre-selected.
Baseline first: staging tmp/hub-4e3 at 237 files hash-matched
against the main tree with zero clobbered files to restore,
tmp/hub-4e3-recovery.zip test-clean at 275 entries,
6,061,424 bytes,
SHA-256 adffa24b6606bd7bda8e702c210ea422562db5b66d28a268638a9a577d625a0e,
the e-network-hub-ci-verify copy hash-matched to the same
digest, logic 2,264 PASS enumerated and rewards 31 plus 8
re-enumerated, typecheck clean, Hermes S1 to S97, Finder
51 catalogued and 50 visible, before this packet. Restore
check first in the exec-created writer, and restore-check,
write and verify ran as one act. No publish, Console entry,
free or paid selection, price entry, dependency, LVL import,
license check, entitlement grant, DRM or Widevine road,
native, config, manifest, permission, asset, behavior,
account, server, spend, signing, version bump or device run
in this lane. This packet audits readiness and holds every
move for Aerick.

Official sources, read Jan 1, 2027: Android Developers,
Adding Client-Side License Verification to Your App,
https://developer.android.com/google/play/licensing/client-side-verification
Android Developers, Adding Server-Side License Verification
to Your App,
https://developer.android.com/google/play/licensing/server-side-verification
Android Developers, Licensing Reference,
https://developer.android.com/google/play/licensing/licensing-reference
Android Developers, Fight fraud and abuse, Play Billing,
https://developer.android.com/google/play/billing/security
Android Developers, Subscription lifecycle,
https://developer.android.com/google/play/billing/lifecycle/subscriptions
Android Developers, MediaDrm API reference,
https://developer.android.com/reference/android/media/MediaDrm
Play Console Help, Set up your app prices,
https://support.google.com/googleplay/android-developer/answer/6334373
Android Developers Blog, Play Integrity API stronger threat
detection,
https://developer.android.com/blog/posts/stronger-threat-detection-simpler-integration-protect-your-growth-with-the-play-integrity-api
Re-read them against the actual build, the Play Console
project in hand and the device in hand before any licensing
call; the platform wording that day governs over this packet,
and no deadline, quota, limit or rule stands here that a
source above does not state. LVL source facts used: client
license verification is easier for attackers to modify or
remove, server-side verification is strongly encouraged, the
app must declare com.android.vending.CHECK_LICENSE in its own
manifest or the LVL throws a security exception, a Policy
implementation decides allowAccess from the server response
or cache, ServerManagedPolicy uses server settings for local
storage, validity and retry while StrictPolicy takes a direct
server response only with no caching or retry, an Obfuscator
is owed when a Policy caches response data, and DeviceLimiter
is optional and not recommended for most applications.
Licensing reference facts used: LVL classes stand in the
com.android.vending.licensing package, signedData carries
responseCode, nonce, packageName, versionCode, userId,
timestamp and extras, LICENSED means purchased or authorized
for alpha or beta, and validity period, retry grace period
and maximum retry count ride the response extras. Server-side
facts used: the app asks Play, receives a signed ResponseData,
asks a private server to verify it, and replay defence reads
the timestamp for freshness and verifies the signature, with
only the LVL block signed. Entitlement facts used: verify
purchases before granting entitlements on a backend, send the
purchaseToken to the backend, reject a token seen before,
verify through Purchases.products:get or
Purchases.subscriptionsv2:get, grant only in PURCHASED state
with PENDING handled apart, then acknowledge or consume
immediately after granting, server-side where possible;
subscription grace keeps entitlement during payment recovery
and account hold follows it. Free and paid facts used: an
app can change from paid to free, once offered free it cannot
change to paid on the same package, and charging then needs a
new app with a new package name. MediaDrm facts used:
MediaDrm with MediaCrypto obtains keys for decrypting
protected media, licenses come from a license server through
key request and response, provisioning may distribute
device-unique credentials, and offline license states stand
apart from app purchase licensing. Integrity facts used:
Play Integrity accountDetails helps determine whether the
user installed or paid for the app on Google Play, appIntegrity
names an unmodified recognized binary, GET_LICENSED guides a
user back to a licensed and recognized state, and existing
apps are encouraged toward modern integrity solutions instead
of the legacy Play licensing library.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: code rows
count case-insensitive whole-word occurrences across App.tsx,
index.ts and src (47 files) unless a substring count is named;
config and native rows read app.json, eas.json, package.json,
the main AndroidManifest and build.gradle parsed or read
whole. A zero means the term stands nowhere in that read set,
never a guess about a Console state, because no Console was
entered this lane.

1. Package, version and manifest substrate exact:
com.thenetwork.hub, 1.1.7, versionCode 9, five runtime
dependencies (expo ~58.1.4, expo-file-system, expo-status-bar,
react 19.3.0, react-native 0.88.2), eas production
autoIncrement true and submit production empty. The manifest
grants INTERNET and VIBRATE only, strips legacy storage with
tools:node remove, sets allowBackup true with no backup
rules, supportsRtl true, portrait, one exported launcher
activity and the enetworkhub browsable scheme filter. No
CHECK_LICENSE, no BILLING permission, no licensing meta-data,
no Play public key, no free or paid value and no price stands
in tree, so every licensing flow today would meet an app Play
has never served and a manifest that cannot ask the question.
2. LVL and LicenseChecker absence exact, false positives
named: LicenseChecker counts 0, com.android.vending.licensing
counts 0, CHECK_LICENSE counts 0, license, licenses, licensed
and licensing each count 0 whole-word, and LVL counts 12
whole-word with every hit a level variable in E School recipe,
minion, skill and fish rows, never the library. Policy counts
11 as retention, swap, ad-network, Play-policy-review and
privacy policy wording; ServerManagedPolicy, StrictPolicy,
allowAccess, checkAccess, Obfuscator, DeviceLimiter and
public key each count 0, and RSA counts 0 whole-word with
substring hits inside ordinary words. No Policy decision, no
cached response, no obfuscation salt, no device limit and no
license dialog stands anywhere to audit as behavior.
3. Entitlement absence exact, commerce substrate named:
entitlement and entitlements count 0, purchaseToken,
acknowledge, queryPurchases and BillingClient count 0, and
Play Billing counts 2, both in src/commerce.ts naming a
provider not connected. The commerce substrate is real and
local: 12 catalog items from pro-monthly at 849 cents to
sponsor-presenting at 85,000 cents, cart cap 10, order expiry
7 days, and order states awaiting_external_payment, cancelled
and expired only, with no paid or fulfilled transition in the
build by design. Purchase counts 24 and purchases 0, product
0 whole-word with 12 substring, subscription 1 in a flag-hidden
Rewards comment and subscriptions 0. An entitlement today
would have nothing verified to grant and no account to grant
it to; the Lane 4bo product and backend picks stand ahead of
any verification road.
4. DRM and Widevine absence exact, media substrate named:
DRM, Widevine and MediaDrm each count 0, encrypted counts 0,
decrypt counts 9 in wallet and rewards seams, video counts 1
as a rewarded-video comment in flag-hidden Rewards, audio 0,
streaming 0, media 0 whole-word with substring hits inside
immediate and a support address, and image 18 and photo 9 as
hero, emoji and profile art. Bundled assets are the icon, two
hero photographs and sixteen emoji tiles, none encrypted, no
license server URL, no key request, no provisioning road and
no protected stream stands in tree. DRM would be a media
rights road for content this hub does not ship, never a
substitute for app licensing or purchase entitlement.
5. Sideload, piracy and installer standing exact: sideload
counts 1, the E School save copy naming the day the Play Store
build replaces this sideload build and telling the user to
export a save code first; piracy and pirate count 0, installer
counts 0, origin counts 0 whole-word, install counts 44 as
install-id, reinstall and install copy, and no install-source,
referrer or package-installer read stands in code. The app
today cannot tell a Play install from a sideloaded copy, a
shared APK from a purchased one, or a first install from a
reinstall, and its honest copy already plans for the move
instead of pretending the move is policed.
6. Tamper interplay exact, checksum-deep and no deeper:
tamper counts 1 in a tamper-evident checksum comment and
tampered counts 4, checksum counts 49, signature counts 24 in
wallet and save seams, nonce counts 36 in rewards and wallet
seams and replay counts 5, none of them a license response
field. Save exports, opponent snapshots, watchlist records
and local records carry checksums that catch corruption and
casual edits and say plain they do not prevent editing;
allowBackup stands true, the save is plain JSON in the
app-private document directory, and no code-signing self-check,
bundle hash pin or runtime integrity read stands in the app.
The Lane 4c6 packet owns the verdict road: Play Integrity
accountDetails and appIntegrity, GET_LICENSED included, stand
unbuilt beside this packet, and LVL client logic alone would
be the easiest layer for an attacker to strip.
7. Free versus paid standing exact, one-way door named: free
counts 28 in app copy and none in store copy, paid counts 42
as game floors, order wording and negations, premium counts 0,
trial counts 1 as a quiz buff, refund counts 6 in draft terms
and game escrow, and no price, currency or paid-app claim
stands in STORE_LISTING title, short, full or screenshot
lines. No Console free or paid selection stands in tree. The
source fact governs the pick order: paid can move to free,
free cannot move to paid on com.thenetwork.hub, so the first
Console pricing selection is a one-way door and a paid-app
license check only has meaning if that door is picked paid
before any free offering.
8. Offline grace and cache standing exact, license cache
absent: offline counts 35 as dated-board and airplane honesty,
grace counts 18 with every hit the flag-hidden Rewards
refresh-grace seam, cache counts 9 as live-panel short success
cache and a design-token palette cache, cached counts 0, and
expiry counts 24, expire 15 and expires 19 across orders,
offers and sessions. No license validity timestamp, retry
grace, maximum retry count, cached signed response or
offline entitlement window stands anywhere. The app already
knows how to speak stale and dated for boards; a license road
would owe the same honesty for a cached LICENSED answer, its
age, and the day grace runs out, never a silent lockout.
9. Server verification standing exact, no backend of record:
server counts 155, verification 6, verify 22 and verified 45,
standing in Rewards seams, wallet copy, coach lessons and
negations; account counts 54 and accounts 17 as local profiles
and no-account copy, userId counts 70 in flag-hidden Rewards
and local records, deviceId 5 and installId 6 in Rewards
seams, and ten https URLs stand in code, five feed endpoints,
Discord, Facebook, X and two E Rainbow GitHub doors. No
licensing server, entitlement backend, purchase-token store,
service account, RTDN receiver or signed-response verifier
stands in tree. Server-side verification is the encouraged
road and also the unbuilt one; client-only checks would grant
on logic the device owner can edit.
10. Finder doors exact, false positives named: catalog 51
catalogued, 50 visible; free lands pro-catalog, purchase lands
enet-ledger, pro lands pro-catalog, proof-grader, profiles,
quest-passport, shared-wallet and standing-permission, verify
lands quest-passport, account lands profiles, privacy lands
privacy-terms and device-perks, checksum lands proof-grader,
own lands achievements and builder-quests, cart and checkout
land pro-catalog, order lands grand-exchange and pro-catalog,
store lands esc-crafting and save-transfer, while license,
licensing, entitlement, drm, widevine, sideload, piracy,
tamper, paid, premium, unlock, trial, refund, cache, server,
verified, install, origin, signature, policy, grace, expiry,
owned, subscription, product, commerce and billing land no
door at all. The Finder serves the app in hand; no licensing
door is owed by default and a locked-state door would be a
picked surface, never a keyword accident.
11. Deep links exact, license routes null: enetworkhub://
license, licensing, entitlement, drm, widevine, sideload,
piracy, tamper, premium, unlock, verify, billing, checkout,
commerce, privacy, account and offline each parse null, while
enetworkhub://pro resolves the Pro tab and surface routes for
privacy-terms, pro-catalog, about-version and channels resolve
their surface with no tab. No license callback, entitlement
restore link, purchase return or DRM license URL stands in
the parser, and any future return road would need a picked,
allowlisted route with the token verified server-side, never
a raw parameter trusted on arrival.
12. Spoken labels, privacy and Data Safety exact:
accessibilityLabel occurs 278 times across App.tsx and src;
zero labels name a license, entitlement, DRM, Widevine,
piracy, sideload, tamper, premium or billing state, because no
such state exists in the app to speak. Privacy counts 14,
consent 2, tracking 0 and identifier 0 whole-word; the standing
copy names local-only saves, live-board IP and header exposure
and no account, and the Lane 4ai Data Safety packet answers
from that truth. A license road would add a per-app userId in
signedData, purchase tokens on a backend, install-source and
integrity verdicts and possibly device-unique DRM credentials;
each is a new collection and sharing answer, a retention call
and a deletion road owed in the same change set, never a
silent permission with old copy standing over it.

## Roads held apart, never one

Paid-app licensing, in-app entitlement, Play Integrity
account verdicts, Widevine media DRM and open-source notices
are five roads with five evidence shapes; picking one picks
none of the others. A free app with in-app products needs
billing entitlement verification, not LVL. A paid app needs
the free-or-paid door picked before first offering. Protected
video needs a license server this hub has no content for.
Rewards stays flag-hidden and absent from every draft, and no
license state may gate the local save, the hand-carried code
or the offline boards without a named pick.

## Risk rows exact, ten

1. One-way pricing door: offering the app free first, then
wanting a paid download on com.thenetwork.hub, cannot be
undone; the paid road then needs a new package and a new
listing life.
2. Client-only stripping: LVL logic, a cached LICENSED flag
or an entitlement boolean on device can be modified or
removed by the device owner; client checks deter casual
copying and prove nothing to a server.
3. False lockout: a strict policy, an expired cache, a Play
outage, a refund window or a second account on the device
locks a paying user out of local progress with no appeal road.
4. Grace dishonesty: an offline window with no spoken age,
expiry or retry count either locks silently or grants forever;
both break the dated, stale-honest standing the boards keep.
5. Entitlement replay: a purchase token granted twice, a
pending purchase granted early, or an unacknowledged purchase
refunded by Play after grant, each pays out on a proof that
was never settled.
6. Account mismatch: entitlement bound to a Play account,
a local profile, an install id or a device with no restore
road strands the buyer on reinstall, phone switch or the
sideload-to-Play move the save copy already plans for.
7. DRM overreach: Widevine keys, provisioning credentials or
offline media licenses added for unprotected art and text
collect device-unique data and break playback on uncertified
devices for no rights gain.
8. Tamper confusion: checksum-evident saves read as
tamper-proof, or an integrity verdict read as a purchase
proof, grants or denies on evidence that names a different
fact than the decision needs.
9. Privacy drift: userId, purchase tokens, verdicts or DRM
credentials retained past purpose, shared with analytics or
left out of Data Safety answers turn a licensing road into a
declaration strike.
10. Piracy theatre: sideload blocking, installer checks or
license dialogs aimed at a free local app punish testers,
the moto g smoke road and save-code carriers while a repacked
build walks past every client gate.

## Licensing checks exact, ten, none run this lane

1. Console readback of free or paid selection, price and
package standing against this packet before any offering.
2. Manifest readback on the rebuilt build: CHECK_LICENSE
present only if the paid road is picked, absent otherwise.
3. License check proof on device: licensed, not licensed,
old key, retry and error answers each spoken plain.
4. Offline proof: cached answer age, validity end, grace end
and retry count read on device in airplane mode.
5. Entitlement proof: purchase token verified on backend,
pending held, grant once, acknowledge or consume read back.
6. Restore proof: reinstall, second device and sideload-to-Play
move each restore entitlement and local save apart.
7. Refund and revoke proof: refunded, revoked, expired and
account-hold states each land their picked access shape.
8. Integrity interplay proof: accountDetails and appIntegrity
verdicts read beside license state, neither standing in for
the other.
9. DRM proof only if protected media is picked: license
server, key request, offline state and uncertified-device
fallback read on device.
10. Privacy proof: Data Safety answers, retention and
deletion roads re-read against every identifier the picked
road collects.

## Evidence log exact, twelve rows, all empty

1. Free or paid Console selection readback:
2. Manifest permission readback on rebuilt build:
3. License check answers on device:
4. Offline cache and grace proof:
5. Backend purchase verification proof:
6. Acknowledge or consume readback:
7. Restore and reinstall proof:
8. Refund revoke and expiry proof:
9. Integrity verdict interplay proof:
10. DRM license server proof if picked:
11. Data Safety and retention re-read:
12. Finder deep link and spoken label proof:

## Copyable pick lines held, twenty-two, none pre-selected

Road scope: [no licensing road / paid-app LVL held / entitlement only held / full family held]
Free or paid door: [free stands / paid before offering held / held]
License road: [none / Play Integrity account verdict held / LVL held / server verification held]
Policy shape: [server-managed held / strict held / custom held]
Offline grace: [validity and grace spoken held / strict online held / held]
Cache road: [obfuscated cache held / no cache held / held]
Device limit: [none / limiter held / held]
Lockout shape: [local save always open held / full lock held / appeal road held]
Entitlement home: [backend account held / on-device read held / held]
Token road: [backend verify grant acknowledge held / held]
Pending shape: [grant on purchased only held / held]
Restore road: [query on start held / manual restore held / held]
Refund shape: [revoke on refund held / grace held / held]
Subscription grace: [entitlement through grace held / held]
Sideload stance: [open with save-code move held / installer check held / held]
Tamper road: [checksum stands / integrity verdict held / held]
DRM road: [none / Widevine protected media held / held]
Media scope: [art and text unprotected / protected video held / held]
Privacy set: [Data Safety re-answer held / retention deletion held / held]
Finder door: [no door stands / license door held / held]
Deep link road: [none / allowlisted restore held / held]
Evidence owner: [Console readback held / device proof held / Aerick review held]

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten
checks, twelve empty evidence rows, twenty-two pick lines,
Hermes S98, bundle and next-cut lines at zero bundle bytes,
twelve logic guards, baseline 2,264 and rewards 31 plus 8
verified against staging tmp/hub-4e3 and the recovery zip
before the packet. Proposed: every paid-app, LVL, entitlement,
DRM, sideload, grace, restore and privacy road above, each
held for Aerick with no default pre-selected. Gated: publish,
Console entry, free or paid selection, price entry, dependency,
LVL import, manifest permission, license check, entitlement
grant, backend or server build, DRM or Widevine road, copy,
Data Safety entry, version bump, signing and device evidence,
each its own exact gate. Version stays 1.1.7 (versionCode 9),
READY, NOT BUMPED.
