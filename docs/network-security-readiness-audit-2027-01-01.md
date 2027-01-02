# Network-security readiness audit packet (Jan 1, 2027; Lane 4bc, 1.1.7 source, not published)

Scope: every road this hub uses to talk to a network, what
protects that talk today, and what would have to change
before any stronger claim stands, every row tied to a file
read this lane or an official source read this lane,
nothing invented and no network claim device-tested. Shell
(App.tsx, 15,346 bytes) and Rewards modules untouched;
Rewards stays flag-hidden and absent from every draft.
Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED.
Catalog stands 51 catalogued and 50 visible, live short
still 118, allowBackup true with no rules and no
app.json key, ten Paths.document files exact. Pending
picks stand exactly as filed: Lane 4ah short description,
Lane 4ai privacy hosting, Lane 4aj target audience, Lane
4al store graphics, Lane 4an What's New and tester list,
Lane 4ao account facts and recruit target, Lane 4ap
countries, ladder, halt count, managed publishing, log
owner and feedback channel, Lane 4aq watch cadence, amber
lines, daily check owner, reply holder, support email,
timing and approval rule, Lane 4ar notice owner, cadence,
buffers, evidence host and account holder, Lane 4as
platform picks, Lane 4at signing picks, Lane 4au posture
picks, Lane 4av language picks, Lane 4aw update picks,
Lane 4ax notification picks, Lane 4ay link picks, Lane 4az
share, shortcut and widget picks, Lane 4ba allowBackup,
cloud and transfer sets, second copies, quarantine,
neighbours, rules shape, legacy rules, encryption gate,
cache placement, version stamp, BackupAgent, deletion copy,
save card copy, config road and promotion, Lane 4bb
account stance, profile wording, erase all, only profile,
reset recovery, quarantine, neighbours, order history,
settings reset, export scope, export format, export
protection, deletion page, Data safety deletion, Rewards
future and promotion, allowBackup itself, and the four
Lane 4am retention calls undecided with no default
pre-filled. No publish, Play Console entry, domain
purchase or registration, DNS change, hosting change,
account, spend, APK or AAB build claim, device run claim,
WebP swap, rewards decision, copy change, retention or
deletion enactment, allowBackup flip, signing move,
fingerprint registration, version bump, dependency
install, config change, pinning enactment or Network
Security Config enactment in this lane. No string, config,
manifest, gradle, resource or code value changed this
lane; this packet audits readiness and holds every move
for Aerick.

Official sources, read Jan 1, 2027: Android Developers,
Network security configuration,
https://developer.android.com/privacy-and-security/security-config
Android Developers, Improve your app's security,
https://developer.android.com/privacy-and-security/security-best-practices
Android Developers, Manage WebView objects,
https://developer.android.com/develop/ui/views/layout/webapps/managing-webview
Android Developers, Create deep links,
https://developer.android.com/training/app-links/create-deeplinks
Google Play Console Help, Provide information for Google
Play's Data safety section,
https://support.google.com/googleplay/android-developer/answer/10787469
React Native, Networking,
https://reactnative.dev/docs/network.html
Expo, app.json / app.config.js,
https://docs.expo.dev/versions/latest/config/app/
Expo, BuildProperties,
https://docs.expo.dev/versions/unversioned/sdk/build-properties/
Expo, Configure with app config,
https://docs.expo.dev/workflow/configuration/
Re-read them against the actual build, the SDK in hand
and the device in hand before any network call; the Expo
BuildProperties page read is the unversioned next-SDK line
while this hub runs expo ~58.1.4, react-native 0.88.2 and
no expo-build-properties dependency at all, so it prices
a road not taken, never a value in this build. SDK levels
below are derived from the installed Expo defaults, not
read from a merged manifest or an AAB, because no build
ran this lane; every derived row says so exact. This
packet is readiness evidence, never legal advice and
never a Console answer entered.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: config
rows read app.json, eas.json, package.json,
.env.example, android/gradle.properties and both gradle
files parsed whole this lane; code rows count literal
term sites across App.tsx plus src; native rows read the
main, debug and debugOptimized manifests whole plus both
Kotlin entry files; disclosure rows read
src/publicCopy.ts, docs/privacy-policy.html and the Lane
4ai packet whole. A zero below means the term stands
nowhere in that read set, never a guess about a merged
build, a library manifest, a provider redirect or a
device, because no build ran and no device was touched
this lane.

| # | Surface | Value exact | Evidence read Jan 1, 2027 | Standing |
| --- | --- | --- | --- | --- |
| 1 | Cleartext and Network Security Config | Main manifest carries no usesCleartextTraffic and no networkSecurityConfig attribute, no res/xml folder stands, and app.json carries no plugins array and no cleartext key; debug and debugOptimized overlays each set usesCleartextTraffic true with tools:replace, so cleartext opens in debug-shaped builds only; derived target 36 from installed Expo defaults means the platform default blocks cleartext in release, derived not verified against a merged manifest | AndroidManifest.xml x3, app.json, ExpoModulesCorePlugin defaults | Built default; explicit stance held below |
| 2 | TLS trust, pinning, user CA | Zero pin-set, CertificatePinner, TrustManager, HostnameVerifier, trust-anchors, debug-overrides or custom CA site in source, manifest or config; trust is the platform default whole, system CAs only at derived target 36, user-added CAs untrusted by default, no certificate transparency opt-in and no pinning anywhere | term census App.tsx, src, android/app/src, app.json | Built default; pinning held below |
| 3 | Feed and market endpoints | Five automatic GET endpoints, every one https: api.coingecko.com markets with a fixed public coin id list, CoinDesk, Cointelegraph, Decrypt and BBC Business RSS; accept header only, no account, save, token or API key rides along; market every 60 seconds, news every 5 minutes, shared in-flight, 429 backoff with Retry-After capped at 30 minutes | src/liveData.ts, src/LivePanels.tsx | Built https only; IP exposure row 9 |
| 4 | Rewards endpoints, flag-hidden | EXPO_PUBLIC_EPLAY_API_URL empty in .env.example, so no rewards request fires; the client resolver demands https, allows http only for localhost and LAN hosts, and rejects credentials embedded in the URL; bearer authorization header stands in rewardsClient and rewardsAuth behind unavailable token stores, flag-hidden, no UI caller in the visible build | .env.example, rewardsClient, rewardsAuth, buildFlags | Built gated; switch-on reopens packet |
| 5 | Redirects | Zero redirect option, redirect handler or final-URL check stands in source; fetch follows the platform stack default whole, so an https feed redirecting to http, to another host or in a loop is answered by the stack and the cleartext default, never inspected by hub code; React Native states redirect manual does not work with fetch, so no manual road is claimed | term census src, React Native Networking | Gap named: redirect policy held below |
| 6 | WebView and in-app browser | Zero WebView, react-native-webview, expo-web-browser, Custom Tabs, mixedContent, javaScriptEnabled or allowFileAccess site; images are bundled local sources with zero remote uri image site, so mixed content has no surface to stand on today; every web door leaves for the browser or the matching app | term census App.tsx, src, package.json | Built absent; future road held below |
| 7 | External open doors | Ten Linking.openURL sites exact: one news story, one Facebook, seven E School, one More channel row; channel and checker readiness reads refuse a non-https address in words, but the More and checker tap handlers open the address without re-checking that readiness state, safe today only because every registered address is https or mailto; news links pass a parser that accepts http or https and the story tap opens the feed-supplied link unchecked | LivePanels, Ideas, ESchool, More, navigation, claimables, liveData parseRss | Built mostly gated; two gaps held below |
| 8 | Deep link and App Links | Custom scheme enetworkhub only, browsable filter in the main manifest, parser accepts tab, lane and surface slugs exact and ignores query and fragment whole, so no link parameter can claim, buy, sign or publish; zero autoVerify, https intent filter, associatedDomains or assetlinks standing, and the https queries block only asks which apps can open https; E Rainbow erainbow scheme door carries the public watch address as a query value when linked | AndroidManifest.xml, navigation, erainbow, ESchool | Built scheme only; https road Lane 4ay |
| 9 | IP location and Data Safety | Privacy copy and host-ready policy name IP address, standard headers and approximate location plain; Lane 4ai draft declares approximate location collected and shared with the five feed providers, encrypted in transit Yes, required for the live boards with no in-app off switch, games and saves working offline; nothing hosted or entered, hosting still pending | publicCopy, privacy-policy.html, Lane 4ai packet | Drafted exact; entry gated |
| 10 | Offline and stale labelling | Restored last-good board and headlines enter as stale with fetch time on their face, failure demotes live to stale and never erases real data, badge reads UNREACHABLE with its reason and never OFFLINE, stale quotes never travel downstream as live, attribution rides every state; no in-app fetch off switch stands, offline is a device state the boards survive labelled | liveData, LivePanels, publicCopy | Built honest; off switch held below |
| 11 | Error surfaces and logging | Live errors surface provider name and HTTP status exact, failureInfo passes a non-LiveFetchError message through raw, link fallbacks print the full address including any feed-supplied query, rewards server error text surfaces uncapped while reasons cap at six rows of 120; zero console, analytics, crash, Sentry, Crashlytics, Firebase or advertising SDK site, five runtime deps exact, and EX_DEV_CLIENT_NETWORK_INSPECTOR true stands in gradle.properties as a dev inspector flag whose release reach is derived, not verified | liveData, LivePanels, rewardsClient, rewardsAuth, package.json, gradle.properties | Built quiet; caps held below |
| 12 | Share, export and catalog | Six Share.share sites, title plus message only; export code plain-text JSON envelope, SHA-256 checksum integrity never encryption, anyone holding the code able to import, so the network-adjacent risk is bearer text in whatever channel the user picks, never a hub transmission; catalog 51 catalogued and 50 visible, shell 15,346 bytes, live short still 118 | ESchool, Pro, More, saveTransfer, commandDeck | Built bearer named; protection Lane 4bb |

## The default is the policy, applied exact

No Network Security Config stands in this build, so the
platform default is the whole network policy and it must
be read as a choice, never as an absence. Android states
the default for apps targeting API 28 and higher as
cleartextTrafficPermitted false with system trust anchors
only, and apps targeting API 24 and higher do not trust
the user-added CA store by default; at the derived target
36 this hub inherits both, derived from the installed
Expo defaults and not verified against a merged manifest,
an AAB or a device this lane. That default is strong and
blunt at once: it blocks accidental cleartext from a
feed-supplied or backend-supplied URL, and it also means
no per-domain exception, no pin, no transparency opt-in
and no debug CA road exists until Aerick picks one and a
config file lands with guards re-pinned in the same
change set. The debug overlays cut the other way on
purpose: usesCleartextTraffic true in debug and
debugOptimized lets a local dev server answer over http,
and those overlays must never ride a release variant,
which is a merged-manifest read on the rebuilt build,
never a source read alone. Expo config carries no
cleartext key and no plugins array today, and
expo-build-properties is not installed, so a manifest-only
edit would expire under a future prebuild exactly like
the allowBackup trap in Lane 4ba; any explicit stance
lands config-first or not at all.

## Endpoints, redirects and the doors out

The automatic surface is five https GETs and nothing
else: one market print, four headline wires, accept
header only, no credential, no save, no profile name, no
wallet address. What leaves the device is the request
itself, IP address, standard headers and timing, which is
why the Data Safety draft declares approximate location
collected and shared and why a flat No would be false
while the boards auto-fetch. Redirects are the uninspected
middle: hub code sets no redirect option and checks no
final URL, so a provider redirect to another host is
followed by the stack, a redirect down to http meets the
cleartext default and fails closed at derived target 36,
and a redirect loop ends as a fetch failure labelled
unreachable with last-good data kept stale. None of that
was observed on a device this lane; it is the documented
stack behaviour applied to this code, labelled derived.
The tap doors are narrower and mostly gated in words
before the tap: channel rows and the official checker
speak the exact https address and refuse a non-https
route in their readiness read, but the tap handlers open
without re-checking that state, so the gate is spoken,
not enforced, and stays safe only while every registered
address stays https or mailto. News story links are the
widest door: the parser accepts http or https links from
four public feeds and the tap opens the feed-supplied
address unchecked in the browser, where the destination
sees IP and headers under its own policy and an http
story would travel cleartext in the browser, outside hub
cleartext policy entirely. The deep-link door inbound is
the tightest: scheme only, slug allowlist, query and
fragment ignored whole, Rewards slugs dead while the flag
hides the tab, and no verified https App Link exists
until Lane 4ay picks land with domain, assetlinks and
fingerprint registration as their own explicit calls.

## Pinning, trust and what stronger would cost

Pinning is absent and, for the five public feeds, mostly
unneeded: the data is public, no credential rides along,
and a fraudulent certificate from a trusted CA would
cost wrong public prints labelled with their source,
bounded by stale labelling and attribution, never a
leaked secret. Android warns pinning without a backup
key strands connectivity until an app update ships, and
these are third-party hosts whose keys Aerick does not
control, so a pin here buys outage risk against a narrow
threat. The calculus flips the day Rewards switch-on
sends a bearer token to a server Aerick controls: then a
pin-set with backup pin and expiration, or a limited
trust-anchor set, becomes a real pick with rotation
ownership named, and this packet reopens before that
build ships, never after. Certificate transparency
opt-in rides the same config file and the same pick;
Android 16 makes it available, later defaults enable it,
and custom trust anchors skip it, so it is priced here
and held, never silently assumed. User CA trust stays
off by default and no debug-overrides road stands; a
debug CA for proxy inspection is a legitimate dev pick
that must land debug-only, because a release build
trusting user CAs would reopen the on-path road the
default closed. WebView absence is the quiet win: no
mixed content, no JavaScript bridge, no Safe Browsing
surface, no in-app browsing history to declare; any
future in-app browser reopens this packet plus the Data
Safety app-activity answer in one change set.

## Errors, logs and the bearer text beside the network

Error copy is honest and mostly bounded: provider name,
HTTP status, rate-limit backoff and stale standing read
exact, and no error prints a token, header or request
body because the visible build sends none. Three edges
stand named. failureInfo passes a raw non-LiveFetchError
message to the badge, so a native stack message carrying
a URL would surface whole. Link fallbacks print the full
address, including any query a feed attached to a story
link. Rewards server error text surfaces uncapped while
its reasons cap at six rows of 120, a hidden-tab edge
that matters only at switch-on. Logging is quiet by
construction: zero console site in App.tsx plus src, zero
analytics, crash or advertising SDK in five runtime deps,
so nothing uploads diagnostics and the Data Safety app
info answer stays No; the network inspector flag in
gradle.properties is a dev tool whose release reach is
derived, not verified, and confirming it stays out of
release is a rebuilt-build check below. Beside the
network sits the bearer text: six share sites move plain
text only, the export code imports for anyone holding
it, and its checksum proves integrity, never encryption,
so the channel the user picks is the transport security
for that code and the copy already says keep codes
private. Offline honesty closes the loop: last-good
prints restore labelled stale with fetch time, failure
keeps real data and names unreachable with its reason,
and no stale quote is handed downstream as live.

## Risk rows exact, ten

| # | Risk | Evidence exact | Standing |
| --- | --- | --- | --- |
| 1 | Platform default read as verified policy while target and merged manifest stay derived, and a library manifest could add cleartext or a config the source census cannot see | Census rows 1 and 2, no build ran | Gap named: merged read check below |
| 2 | Debug cleartext overlay rides a release-shaped variant and opens http whole | Census row 1, debug overlays true | Gap named: variant read check below |
| 3 | Feed redirect to another host followed uninspected, or down to http failing closed as unexplained unreachable | Census row 5, zero redirect site | Gap named: redirect pick held below |
| 4 | News story http link opens cleartext in the browser, outside hub policy, with feed query attached | Census rows 7 and 11, parser accepts http | Gap named: scheme pick held below |
| 5 | Spoken https gate not enforced at the tap for channel and checker doors if a future address lands non-https | Census row 7, handlers open unchecked | Gap named: enforcement pick held below |
| 6 | Pinning added to third-party feeds without backup key or rotation owner strands the boards | Census rows 2 and 3, Android pinning warning | Proposed: no-pin stance held below |
| 7 | Rewards switch-on sends bearer tokens with no pin, no capped server error and LAN http still accepted by the resolver | Census rows 4 and 11 | Gated: packet reopens before switch-on |
| 8 | Raw native error message or full link query surfaces on screen and in screenshots | Census row 11, failureInfo passthrough | Gap named: cap pick held below |
| 9 | Encrypted-in-transit Yes entered while a cleartext, redirect or browser door contradicts it in the actual AAB | Census rows 1, 5, 7 and 9, hosting pending | Gated: one change set against the AAB |
| 10 | Future WebView or analytics SDK lands without reopening mixed content, browsing history and Data Safety answers | Census rows 6 and 11, zero sites today | Gated: packet reopens before either lands |

## Device and CI checks exact, ten, none run this lane

Run on the rebuilt build only, never the stale APK; a
check not run proves nothing, and every frame names
device, build version, versionCode, Android version and
network standing exact. Proxy and cleartext checks run
on a test device and a test network, never against a
provider account or a real token.
1. CI source grep gate: main manifest no cleartext and
no networkSecurityConfig, debug overlays cleartext true,
no res/xml, five https feed endpoints, zero WebView,
console, analytics or pinning site, ten Linking.openURL
sites, six Share.share sites, catalog 51 and 50, until a
network lane lands and re-pins this census in the same
change set.
2. Merged manifest pass: rebuilt release AAB manifest
read exact for usesCleartextTraffic, networkSecurityConfig,
debuggable, target SDK and every library-added attribute,
standing named against census rows 1 and 2.
3. Cleartext pass: release build pointed at a local http
test endpoint in a test harness fails closed labelled
unreachable, debug build reaches it, standing read exact
either way.
4. TLS pass: feed fetch through a test proxy with a
user-installed CA fails in release and the boards keep
last-good stale, never a silent accept.
5. Redirect pass: test endpoints redirecting https to
https other host, https to http and in a loop, each
standing read exact with badge wording matched.
6. Door pass: channel, checker and news story taps open
the exact spoken address in the browser, an http story
link standing named, fallback note read exact on a
device with no browser.
7. Deep-link pass: enetworkhub tab, lane and surface
landings cold and warm, query and fragment ignored,
unknown and Rewards slugs refused, https link opens the
browser and never the hub.
8. Error pass: rate limit, HTTP failure, airplane mode
and malformed payload each read exact on the badge, no
URL query, token, header or body on screen.
9. Disclosure pass: privacy card, hosted policy when it
lands, Data safety draft and merged manifest read side
by side, IP, approximate location and encrypted-in-transit
answers matching word for word in meaning.
10. Hermes S50 on the rebuilt build: live and stale board
badges, news story door, channel doors, privacy lines,
deep-link landings, catalog doors and Rewards absence
read exact; frame columns stay blank until the device
run fills them.

## Evidence log exact, twelve rows, all empty

| # | Evidence | Date | Read back exact | Standing |
| --- | --- | --- | --- | --- |
| 1 | CI grep gate census match read |  |  | Empty |
| 2 | Merged release manifest network attributes read |  |  | Empty |
| 3 | Release cleartext fail-closed read |  |  | Empty |
| 4 | User CA proxy refusal read |  |  | Empty |
| 5 | Redirect three-shape standing read |  |  | Empty |
| 6 | External door exact address read |  |  | Empty |
| 7 | Deep-link query ignored and https browser read |  |  | Empty |
| 8 | Error surface no leak read |  |  | Empty |
| 9 | Policy, Data safety and manifest match read |  |  | Empty |
| 10 | Network inspector release absence read |  |  | Empty |
| 11 | Hermes S50 columns filled |  |  | Empty |
| 12 | Network picks landed in one change set |  |  | Empty |

## Copyable pick lines held, sixteen, none pre-selected

NSC stance: [AERICK: platform default only, explicit base-config cleartext false, per-domain config exact, or hold]
Cleartext explicit: [AERICK: manifest false explicit, config file only, default silent, or hold]
Debug cleartext: [AERICK: keep debug overlays, narrow to named dev hosts exact, remove, or hold]
Feed pinning: [AERICK: no pin public feeds, pin with backup and owner exact, or hold]
Rewards pinning: [AERICK: pin-set at switch-on exact, limited trust anchors exact, none, or hold]
Trust and transparency: [AERICK: system only, transparency opt-in exact, debug CA road exact, or hold]
News link scheme: [AERICK: https only parser, keep http with warning exact, open as today, or hold]
Door enforcement: [AERICK: tap re-checks readiness exact, spoken gate only, or hold]
Redirect policy: [AERICK: stack default named, final host allowlist exact, fail on downgrade wording exact, or hold]
Error caps: [AERICK: cap raw message and server error exact, strip link query in fallback exact, keep, or hold]
Logging inspector: [AERICK: confirm dev only exact, remove flag, add crash road exact, or hold]
WebView future: [AERICK: never in-app browser, Custom Tabs road exact, WebView with allowlist exact, or hold]
Deep link https: [AERICK: scheme only, App Links with Lane 4ay picks exact, or hold]
Data safety transit: [AERICK: encrypted Yes wording exact, revisit after merged read, or hold]
Offline switch: [AERICK: in-app fetch off switch exact, device offline only, or hold]
Promotion: [AERICK: packet gates upload, advisory only, or hold]

## Built, proposed, gated

Built: this packet, twelve guards, README top section,
checklist built and decide entries, bundle audit zero
bundle bytes with C1 to C5 uncut, next-cuts note, Hermes
S50. The https feeds, stale labelling, spoken door gates,
scheme parser and quiet logging themselves stand built
from earlier lanes and are audited here, not rebuilt.
Proposed: an explicit Network Security Config stance,
news https-only parsing, tap-level door enforcement,
redirect and error-cap policy, an offline switch, and
pinning priced for Rewards switch-on, each held above
for Aerick.
Gated: pinning enactment, Network Security Config
enactment, config change, dependency install, copy
change, privacy hosting, Play Console entry, domain and
DNS, fingerprint registration, Rewards switch-on, device
and emulator runs, every pick line, publish. Version
stays 1.1.7 (versionCode 9), READY, NOT BUMPED, catalog
51 catalogued and 50 visible, live short still 118.
