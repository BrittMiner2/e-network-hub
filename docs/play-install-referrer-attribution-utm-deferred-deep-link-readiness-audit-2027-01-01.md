# Play Install Referrer, attribution, UTM and deferred deep link readiness audit packet (Jan 1, 2027; Lane 4e5, 1.1.7 source, not published)

Scope: Google Play Install Referrer whole as one family,
InstallReferrerClient and its connection, response and
disconnect roads, the referrer parameter on a Play Store
listing link, UTM source, medium, campaign, term and content
tagging, click identifiers gclid and fbclid and their kin,
deferred deep linking through install, clipboard-carried
context, fingerprint and probabilistic matching against
deterministic referral, attribution and conversion reporting,
Finder doors, deep links and spoken labels naming attribution
states, and the privacy and Data Safety shape of every
identifier an attribution road would touch, measured in source
before any Console, dependency, native, manifest, account,
server, spend or device claim. Shell (App.tsx, 15,346 bytes)
and Rewards untouched, flag-hidden and absent from every
draft. Version 1.1.7 (versionCode 9), READY, NOT BUMPED.
Catalog 51 catalogued and 50 visible (Rewards flag-hidden).
Prior check exact: docs holds referrals invites growth loops
(Lane 4c8, share and invite whole), deep-link App Links
(Lane 4ay, parser and verified-link whole), analytics
telemetry experimentation (Lane 4bp, measurement whole),
ads advertising (Lane 4c4, advertising ID whole), clipboard
text selection input (Lane 4bx, clipboard whole), privacy
Data Safety (Lane 4ai), store listing experiments (Lane 4e3,
utm and referrer zero named inside), security privacy threat
model, accounts session and Play Licensing (Lane 4e4,
installer zero named inside), but no prior packet takes Play
Install Referrer, attribution, UTM and deferred deep link
readiness whole, so this packet takes that family and
cross-references those lanes, never redoing the referral
pick, the App Links pick or the analytics pick. Every Lane
4ah to 4e4 pick, allowBackup itself and the four retention
calls still pending, none pre-selected.
Baseline first: staging tmp/hub-4e4 at 238 files hash-matched
against the main tree with zero clobbered files to restore,
tmp/hub-4e4-recovery.zip test-clean at 276 entries,
6,073,566 bytes,
SHA-256 bfbd283c6cb1ad8698510b1e056a82b90b7af35ad80d0a8f6b91bde6970c935b,
the e-network-hub-ci-verify copy hash-matched to the same
digest, logic 2,276 PASS enumerated and rewards 31 plus 8
re-enumerated, typecheck clean, Hermes S1 to S98, Finder
51 catalogued and 50 visible, before this packet. Restore
check first in the exec-created writer, and restore-check,
write and verify ran as one act. No publish, Console entry,
campaign link, dependency, InstallReferrerClient import,
referrer read, UTM tag, click identifier, deferred route,
clipboard read, fingerprint road, attribution SDK, native,
config, manifest, permission, asset, behavior, account,
server, spend, signing, version bump or device run in this
lane. This packet audits readiness and holds every move for
Aerick.

Official sources, read Jan 1, 2027: Android Developers,
Play Install Referrer Library,
https://developer.android.com/google/play/installreferrer/library
Android Developers, Integrate the Google Play Install
Referrer Library into your app,
https://developer.android.com/games/playgames/native-pc/install_referrer
Play Console Help, Understand and grow your app's user base,
https://support.google.com/googleplay/android-developer/answer/9859173?hl=en-GB
Android Developers, Create deep links,
https://developer.android.com/training/app-links/create-deeplinks
Android Developers, Best practices for unique identifiers,
https://developer.android.com/identity/user-data-ids
Android Developers, Secure Clipboard Handling,
https://developer.android.com/privacy-and-security/risks/secure-clipboard-handling
Play Console Help, Provide information for Google Play's
Data safety section,
https://support.google.com/googleplay/android-developer/answer/10787469?hl=iw
Analytics Help, How app key events are attributed,
https://support.google.com/analytics/answer/10311900?hl=en&authuser=4&ref_topic=14710097
Re-read them against the actual build, the Play Console
project in hand and the device in hand before any attribution
call; the platform wording that day governs over this packet,
and no deadline, quota, limit or rule stands here that a
source above does not state. Install Referrer facts used:
the Play Store Install Referrer API securely retrieves
referral content from Google Play, the client library wraps
the AIDL interface, the dependency line names
com.android.installreferrer:installreferrer:2.2, connection
is asynchronous through InstallReferrerStateListener with
OK, FEATURE_NOT_SUPPORTED and SERVICE_UNAVAILABLE answers,
a lost connection restarts through startConnection before
further requests, ReferrerDetails carries the install
referrer string, referrer click timestamp, install begin
timestamp and the Google Play Instant parameter, and
endConnection closes the service connection against leaks
and performance problems. Listing-link facts used: the store
URL carries id for the package name and referrer for a
string representing the referral source, and after install
and launch the same string passed in the referrer parameter
can be retrieved and attached to an analytics install event.
Console facts used: listing conversion analysis can filter
by traffic source, store listing, country, language, UTM
source and campaign, or acquisition state, and store listing
reports cover the listing surface, not every Play surface.
Deep-link facts used: custom schemes take a user to specific
content, web links use http and https, App Links are
verified web links through website association that route
directly to the app skipping the disambiguation dialog, and
App Links are recommended for deep links to a developer's
own website or domains; no source above makes a verified
link, by itself, carry a pre-install click through install
into first launch. Identifier facts used: for tracking
conversions to detect whether a marketing strategy is
successful, the recommended identifier is the Advertising ID
or the Play install referrer APIs, and an ID used for
advertising use cases must be the Advertising ID because the
user can reset it. Clipboard facts used: from Android 12,
accessing clipboard data and pasting shows a toast to the
user, and sensitive clipboard content can be flagged so the
preview is obfuscated. Data Safety facts used: developers
declare how their apps collect and handle user data,
including data collected and handled through third-party
libraries or SDKs, and the developer alone is responsible
for complete and accurate declarations.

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
activity, one browsable https queries intent and the
enetworkhub browsable scheme filter. No installreferrer
dependency, no attribution meta-data, no campaign link and
no Play Store listing URL stands in tree, so every install
today arrives unattributed by construction, not by a failed
read.
2. InstallReferrerClient absence exact, false positives
named: InstallReferrerClient, InstallReferrerStateListener,
ReferrerDetails and installreferrer each count 0, referrer
counts 0 whole-word, and no AIDL interface, native module,
Expo config plugin or Kotlin and Java bridge for the Play
Store service stands in the native tree. Install counts 44
as install-id, reinstall and install copy for E Rainbow and
emoji routes, installs counts 1 and installer counts 0, none
of them an install-source read. No connection, no response
code handling, no disconnect restart, no endConnection and
no first-launch referrer read stands anywhere to audit as
behavior.
3. UTM and campaign tagging absence exact: utm counts 0
whole-word with 8 substring hits inside timeoutMs in the
flag-hidden Rewards client and auth seams, utm_source,
utm_medium, utm_campaign, utm_term and utm_content each
count 0, medium counts 0, campaign counts 1 as an esc-home
Finder keyword beside quest chain and storyline, campaigns
counts 0, and source counts 159 as news source, balance
source, reduce-motion source and data-source wording, never
a utm_source value. No play.google.com listing link, no
referrer parameter and no tagged channel link stands in
code; the six channel doors carry bare Facebook, X, Discord,
E Rainbow and mailto addresses with no campaign string
riding along, so a shared link today can credit nobody.
4. Click identifier absence exact: gclid, fbclid, msclkid
and ttclid each count 0, click counts 0 whole-word with
1 substring hit, clicks counts 0, conversion counts 2 as an
allocation conversion-rate note and a flag-hidden Rewards
provider event word, conversions counts 0, attributed
counts 1 as CoinGecko data attributed on the board, and
promo counts 0. No ad click, social click or search click
identifier is captured, stored, forwarded or joined to an
install anywhere; a future gclid or fbclid road would be a
new identifier collection with its own consent, retention
and Data Safety answer, never a free parameter in a link.
5. Deferred deep link absence exact, parser standing named:
deferred counts 0, deepLink counts 4 in E Rainbow route
helpers, assetlinks counts 0 and autoVerify counts 0. The
hub parser accepts enetworkhub tab, lane and surface routes
only, ignores query and fragment exactly, returns null for
https URLs and unknown slugs, and the shell reads
getInitialURL once plus a url listener, navigation only, no
parameter able to claim, buy, sign or publish. A pre-install
click therefore lands nowhere after install: no destination
is stored by Play for this app, no referrer destination is
parsed on first launch, and no verified App Link domain
stands to carry the click in the first place.
6. Clipboard, fingerprint and probabilistic absence exact:
clipboard counts 0, fingerprint counts 6 as the deterministic
FNV-1a board fingerprint shown on Watchlist and E School
rows, fingerprinting counts 0, probabilistic counts 0,
deterministic counts 14 as game engine, calendar rotation
and checksum wording, branch counts 2 as quest branch and
price branch with substring hits inside questBranch, and
AppsFlyer, Adjust, Kochava, Firebase, DynamicLinks and MMP
each count 0. SDK counts 15 as Expo SDK and flag-hidden
Rewards provider seams that fail closed with no SDK bundled.
No clipboard token is planted or read, no device signal is
hashed to guess an install, and no probabilistic match can
miscredit a stranger to a campaign in this build.
7. Attribution and analytics absence exact: attribution
counts 5 as CoinGecko and news source credit lines and their
style, tracking counts 0, tracker counts 0, analytics counts
1 in the public copy negation no analytics upload, firstOpen
and first_open count 0, and ten https URLs stand in code,
five feed endpoints, Discord, Facebook, X and two E Rainbow
GitHub doors. No analytics SDK, attribution backend, event
pipeline, install event, conversion postback or campaign
dashboard stands in tree. Play Console listing reports, if
the app is ever published, would be the first attribution
surface, and they read the listing, not this code.
8. Identifier and privacy standing exact: advertisingId,
adId and GAID each count 0, identifier counts 0 whole-word
with 1 substring hit, identifiers counts 1 in the perks
negation no device identifiers, installId counts 6, deviceId
counts 5 and userId counts 70 in flag-hidden Rewards seams
and local records, consent counts 2 in coarse perk bucket
copy, and privacy counts 14. The standing public copy names
no account, no cloud sync, no analytics upload and no
advertising ID, and live boards disclose IP and header
exposure to feed providers. An attribution road that joins
a referrer string to installId, deviceId, userId or an
advertising ID rewrites that copy and the Lane 4ai Data
Safety answers in the same change set, or it does not ship.
9. Share and referral substrate exact, credit absent: share
counts 91 and sharing counts 5 across six Share.share sites,
save export, opponent snapshot, drop draft, sponsor draft,
order packet and emoji text, referral and referrals count 0,
invite and invites count 0, channel counts 3 and channels
counts 13 as the six More channel rows and their labels, and
origin counts 0 whole-word with 16 substring hits. Every
share hands text to the system sheet and stops; no invite
code, referral link, share token or return credit stands
behind any of them, so the growth loops of Lane 4c8 remain
hand-carried words, never measured installs.
10. Finder doors exact, false positives named: catalog 51
catalogued, 50 visible; campaign lands esc-home, source
lands about-version and esc-crafting, channel and channels
land channels, share lands shared-wallet, privacy lands
privacy-terms and device-perks, link lands about-version,
channels and erainbow, deep lands about-version and store
lands esc-crafting and save-transfer, while referrer, utm,
medium, gclid, fbclid, deferred, clipboard, fingerprint,
attribution, tracking, analytics, referral, invite,
conversion, click, install, origin, consent, identifier,
advertising, deterministic, probabilistic, branch, appsflyer,
adjust, firebase, promo and google land no door at all. The
Finder serves the app in hand; no attribution door is owed
by default and a campaign door would be a picked surface,
never a keyword accident.
11. Deep links exact, attribution routes null: enetworkhub
referrer, utm, campaign, attribution, deferred, clipboard,
fingerprint, tracking, analytics, referral, invite,
conversion, gclid, fbclid, install, origin, privacy, share
and link each parse null, with or without a utm_source and
utm_campaign query riding along, while enetworkhub channels
resolves the More tab and enetworkhub home with a UTM query
resolves Home with the query ignored exactly. No referrer
callback, deferred destination, campaign landing or invite
return stands in the parser, and any future deferred road
would need a picked, allowlisted destination read from the
referrer string, never a raw parameter trusted on arrival.
12. Spoken labels, privacy and Data Safety exact:
accessibilityLabel occurs 278 times across App.tsx and src;
zero labels name a referrer, UTM, campaign, attribution,
deferred, clipboard, fingerprint, tracking or conversion
state, because no such state exists in the app to speak.
The standing copy names local-only saves, live-board IP and
header exposure, no account, no analytics upload and no
advertising ID, and the Lane 4ai Data Safety packet answers
from that truth. An attribution road would add a referrer
string, click and install timestamps, campaign values and
possibly click identifiers or an advertising ID joined to
an install; each is a new collection and sharing answer, a
retention call and a deletion road owed in the same change
set, never a silent dependency with old copy standing over
it.

## Roads held apart, never one

Console UTM reporting, in-app Install Referrer reads,
deferred deep linking, clipboard context and probabilistic
matching are five roads with five evidence shapes; picking
one picks none of the others. Tagged listing links can feed
Console conversion filters with no app code at all. An
in-app referrer read can route first launch or credit a
referral only with a dependency, a parser and a retention
call. A deferred destination needs that read plus an
allowlisted route. Clipboard and fingerprint roads guess or
borrow context the user never handed this app and stand
apart from deterministic Play referral. Rewards stays
flag-hidden and absent from every draft, and no campaign
state may gate the local save, the hand-carried code or the
offline boards without a named pick.

## Risk rows exact, ten

1. Silent zero: publishing with untagged links, then reading
Console or an in-app referrer as proof a channel sent nobody,
when the tag was never on the link that carried the install.
2. Encoding break: utm values placed beside id instead of
inside one encoded referrer string, or inner separators left
unencoded, so only the first value survives and the campaign
reads as a different campaign.
3. Identifier creep: a referrer string joined to installId,
deviceId, userId or an advertising ID turns a channel tag
into a person record with no consent, retention or deletion
road named.
4. Click identifier capture: gclid or fbclid stored or
forwarded because a link carried it, collecting an ad
identifier the privacy copy and Data Safety form never named.
5. Deferred misroute: a referrer destination trusted raw on
first launch lands a new install on a gated, paid, claim or
signature surface the parser today refuses by design.
6. Clipboard surprise: reading the clipboard on first launch
to recover context shows the Android paste toast, reads
whatever the user copied last, and breaks trust for a guess.
7. Probabilistic miscredit: fingerprint matching credits an
install, a referral reward or a sponsor claim to the wrong
click, device or person, with no deterministic proof to audit.
8. SDK sprawl: an attribution SDK collects identifiers, IP
and app activity beyond the referrer string, and its Data
Safety answers become this app's answers whether read or not.
9. Reinstall and sideload blindness: referrer reads name a
Play install path only; sideload, reinstall, second device
and the save-code move the copy already plans for read as
organic or vanish, and decisions ride on the gap.
10. Campaign theatre: UTM names invented per post with no
naming rule, no owner and no readback turn source, medium
and campaign into noise no later report can compare.

## Attribution checks exact, ten, none run this lane

1. Console readback of listing conversion filters by UTM
source and campaign against tagged-link evidence.
2. Tagged link proof: one listing link with encoded referrer
read back character exact before any post carries it.
3. Install Referrer proof on device only if picked: OK,
FEATURE_NOT_SUPPORTED, SERVICE_UNAVAILABLE and disconnect
answers each spoken plain.
4. Referrer string proof: source, medium, campaign, term and
content parsed exact, unknown keys held, nothing joined to
an identifier without the named pick.
5. Deferred proof only if picked: pre-install click lands
the allowlisted destination on first launch, gated and
unknown destinations refuse exact.
6. Clipboard proof only if picked: paste toast, sensitive
flag and user-handed context read on device, never silent.
7. Fingerprint refusal proof: no probabilistic match credits
an install, referral or sponsor claim in the picked road.
8. Reinstall proof: reinstall, second device and
sideload-to-Play move each read their picked attribution
shape beside the local save.
9. Privacy proof: Data Safety answers, retention and
deletion roads re-read against every identifier the picked
road collects or shares.
10. Finder deep link and spoken label proof on the rebuilt
build, attribution states spoken exact or absent exact.

## Evidence log exact, twelve rows, all empty

1. Console UTM source and campaign readback:
2. Tagged listing link encoding proof:
3. Install Referrer answers on device:
4. Referrer parse and unknown-key proof:
5. Deferred destination landing proof:
6. Clipboard toast and consent proof if picked:
7. Fingerprint refusal proof:
8. Reinstall and sideload attribution proof:
9. Click identifier handling proof:
10. SDK data collection readback if picked:
11. Data Safety and retention re-read:
12. Finder deep link and spoken label proof:

## Copyable pick lines held, twenty-two, none pre-selected

Road scope: [no attribution road / Console UTM only held / in-app referrer held / full family held]
Link tagging: [untagged stands / encoded referrer UTM held / held]
UTM naming: [source medium campaign rule held / held]
Referrer read: [none / first launch only held / every launch held]
Parser shape: [allowlisted keys held / raw string held / held]
Identifier join: [none / installId held / advertising ID held / held]
Click identifiers: [refuse gclid fbclid held / capture held / held]
Deferred road: [none / allowlisted destination held / held]
App Links road: [custom scheme stands / verified domain held / held]
Clipboard road: [none / user-handed paste held / held]
Fingerprint road: [none / probabilistic held / held]
SDK road: [none / attribution SDK held / held]
Analytics road: [none / install event held / held]
Referral credit: [none / deterministic referrer credit held / held]
Retention: [read and discard held / stored campaign held / held]
Deletion road: [campaign record deletable held / held]
Consent shape: [no identifier no prompt held / prompt held / held]
Reinstall shape: [organic stands / restore credit held / held]
Sideload stance: [unattributed stands / manual code held / held]
Privacy set: [Data Safety re-answer held / retention deletion held / held]
Finder door: [no door stands / attribution door held / held]
Evidence owner: [Console readback held / device proof held / Aerick review held]

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten
checks, twelve empty evidence rows, twenty-two pick lines,
Hermes S99, bundle and next-cut lines at zero bundle bytes,
twelve logic guards, baseline 2,276 and rewards 31 plus 8
verified against staging tmp/hub-4e4 and the recovery zip
before the packet. Proposed: every Console UTM, Install
Referrer, deferred, clipboard, fingerprint, SDK, referral
credit and privacy road above, each held for Aerick with no
default pre-selected. Gated: publish, Console entry,
campaign link, dependency, InstallReferrerClient import,
referrer read, UTM tag, click identifier capture, deferred
route, clipboard read, fingerprint road, attribution SDK,
backend or server build, copy, Data Safety entry, version
bump, signing and device evidence, each its own exact gate.
Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED.
