# Deep-link and App Links readiness audit packet (Jan 1, 2027; Lane 4ay, 1.1.7 source, not published)

Scope: the link roads stand measured before any verified-link
claim does, custom scheme, Android App Links, iOS Universal
Links, intent filters, parser routes, assetlinks and signing
fingerprints, every row tied to a file read this lane or an
official source read this lane, nothing invented and no https
link claimed live. Shell (App.tsx, 15,346 bytes) and Rewards
modules untouched; Rewards stays flag-hidden and absent from
every draft. Version stays 1.1.7 (versionCode 9), READY, NOT
BUMPED. Catalog stands 51 catalogued and 50 visible, live
short still 118, notifications standing carried exact from
Lane 4ax: no notification road built, no permission, channel,
credential or sender standing. Pending picks stand exactly as
filed: Lane 4ah short description, Lane 4ai privacy hosting,
Lane 4aj target audience, Lane 4al store graphics, Lane 4an
What's New and tester list, Lane 4ao account facts and recruit
target, Lane 4ap countries, ladder, halt count, managed
publishing, log owner and feedback channel, Lane 4aq watch
cadence, amber lines, daily check owner, reply holder, support
email, timing and approval rule, Lane 4ar notice owner,
cadence, buffers, evidence host and account holder, Lane 4as
platform picks, Lane 4at signing picks, Lane 4au posture
picks, Lane 4av language picks, Lane 4aw update picks, Lane
4ax notification picks, allowBackup, and the four Lane 4am
retention calls undecided with no default pre-filled. No
publish, Play Console entry, domain purchase or registration,
DNS change, hosting change, account, spend, APK or AAB build
claim, device run claim, WebP swap, rewards decision, copy
change, retention enactment, allowBackup flip, signing move,
fingerprint registration, version bump, dependency install or
config change in this lane. No string, config, manifest,
gradle or code value changed this lane; this packet audits
readiness and holds every move for Aerick.

Official sources, read Jan 1, 2027: Android Developers, Create
deep links,
https://developer.android.com/training/app-links/create-deeplinks
Android Developers, Verify App Links,
https://developer.android.com/training/app-links/verify-android-applinks
Android Developers, Add Android App Links,
https://developer.android.com/studio/write/app-link-indexing
Android Developers, Unsafe use of deep links,
https://developer.android.com/privacy-and-security/risks/unsafe-use-of-deeplinks
Expo, Android App Links,
https://docs.expo.dev/linking/android-app-links.md
Expo, Linking into your app,
https://docs.expo.dev/linking/into-your-app.md
Expo, Linking overview,
https://docs.expo.dev/linking/overview.md
Google Play Console Help, Use Play app signing,
https://support.google.com/googleplay/android-developer/answer/9842756
Re-read them against the actual build, the domain in hand and
the device in hand before any link call; the platform wording
that day governs over this packet, and no deadline, turnaround
or rule stands here that a source above does not state.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: config rows
read app.json, eas.json and package.json parsed whole this
lane; code rows count literal term sites across App.tsx plus
src; native rows read the manifest, both Kotlin files and both
gradle files whole; hosting rows search the repo tree for
.well-known and public paths. A zero below means the term
stands nowhere in that read set, never a guess about a merged
build or a live website, because no build ran and no site was
entered this lane.

| # | Surface | Value exact | Evidence read Jan 1, 2027 | Standing |
| --- | --- | --- | --- | --- |
| 1 | Package, version, scheme | com.thenetwork.hub, 1.1.7, versionCode 9, scheme enetworkhub, Expo SDK 58 line at expo ~58.1.4, React Native 0.88.2 | app.json, package.json, android/app/build.gradle | Built, READY NOT BUMPED |
| 2 | Expo link config | No android.intentFilters key, no ios.associatedDomains key, no plugins, extra or updates key in app.json | app.json parsed whole | Absent; config road unbuilt |
| 3 | Manifest intent filters | Two filters on MainActivity: MAIN plus LAUNCHER, and VIEW plus DEFAULT plus BROWSABLE with data scheme enetworkhub only; zero autoVerify, zero android:host, zero https data row | AndroidManifest.xml read whole | Custom scheme built; App Links absent |
| 4 | Activity standing | MainActivity exported true, launchMode singleTask, portrait; MainActivity.kt reads no intent data natively, React Native Linking carries the URL to JS | AndroidManifest.xml, MainActivity.kt | Built |
| 5 | Parser routes | parseHubRoute accepts enetworkhub with two or three slashes, lowercases, ignores query and fragment; 21 tab slugs, 4 lane slugs, tab prefix form, e-school lane form, bare lane form, surface form; anything else returns null | src/navigation.ts read whole | Built, navigation only |
| 6 | Surface resolution | resolveHubLink resolves surface ids against the catalog, 51 catalogued and 50 visible, unknown id returns null, Rewards routes gated while the flag hides the tab | src/commandDeck.ts, src/buildFlags.ts | Built |
| 7 | Shell landing | Cold start reads Linking.getInitialURL, warm links ride addEventListener url, both through resolveHubLink into navigate with tab, lane and surface anchor scroll | App.tsx lines 193 to 194 | Built |
| 8 | Https parser gap | The parser regex anchors on the enetworkhub scheme, so an https URL returns null today; no expo-linking dependency stands, five runtime deps exact, React Native Linking is the only link client | src/navigation.ts, package.json | Gap named exact |
| 9 | Assetlinks and domain | No assetlinks term, no .well-known path, no public folder in the repo; the only E Network web address in code is discord.me/TheENetwork, a third-party host the hub cannot publish a well-known file on | Repo tree search, src/navigation.ts | Absent; no owned domain evidenced |
| 10 | Fingerprints and signing | No sha256_cert_fingerprints, delegate_permission or fingerprint value anywhere in config, code or manifest; release build type still signs with the debug config, the Lane 4at defect carried exact | Repo search, android/app/build.gradle | Absent; registration gated |
| 11 | iOS standing | bundleIdentifier com.thenetwork.hub, supportsTablet true, no associatedDomains, no apple-app-site-association file in the repo | app.json, repo tree search | Absent |
| 12 | Outgoing doors and permissions | Manifest queries declare VIEW plus BROWSABLE plus https for outgoing links; INTERNET and VIBRATE only, legacy storage removed, allowBackup true carried undecided | AndroidManifest.xml | Built; allowBackup pending |

## Three roads, never one

Three roads, never one. Road one, the custom scheme, stands
built: enetworkhub links open tabs, lanes and surfaces, no
website needed, and the parser refuses everything that is not
navigation. Its limits stand exact too: any app can register
the same scheme and trigger the disambiguation dialog, a link
tapped without the app installed simply fails, and websites
cannot open it reliably; Android names custom deep links
powerful for sources you control, never standard web links.
Road two, Android App Links, stands unbuilt: verified https
links need an intent filter with autoVerify true, VIEW,
DEFAULT and BROWSABLE, an https scheme and a host the hub
owns, plus the two-way association, an assetlinks.json file
the domain serves naming this package and the signing
fingerprint; only then does Android route the domain straight
to the app and skip the dialog, and on Android 12 and higher
an unverified web link generally opens in the browser instead.
Road three, iOS Universal Links, stands unbuilt beside it:
associatedDomains in app config and an
apple-app-site-association file on the same owned domain, or
the https link stays a web link on iOS however verified it is
on Android. Expo says most apps want App and Universal Links
instead of or alongside the custom scheme; which roads this
hub runs is Aerick's pick below, and no road borrows another
road's claim.

## Parser and route honesty

The parser is the guard, and it reads strict: scheme anchored,
segments limited to lowercase letters, digits, hyphen and
slash after lowercasing, surface ids in kebab form resolved
against the catalog, query and fragment ignored so no
parameter can claim, buy, sign or publish, unknown routes
return null and the app stays where it is. Two collisions
stand named: bare play stays the legacy Rewards alias, so the
Play lane is reached as e-school/play and never by stealing
it, and Rewards slugs return null while the flag hides the
tab, so a shared earn or cashout link lands nowhere rather
than on a hidden surface. The https gap is the load-bearing
one: adding an autoVerify filter alone would open the app and
land nowhere, because parseHubRoute rejects https today; the
https road needs a parser extension in the same change set,
host checked exact against the picked domain, path mapped to
the same tab, lane and surface grammar, allowlist only, the
Android unsafe-deep-links guidance applied word for word:
validate every incoming value against predefined expected
values, never echo a refused route into copy, and let no link
carry an action. Percent-encoded and unicode segments fail
the regex today and must keep failing closed after any
extension.

## Intent filter and config honesty

Config first, manifest second, or the next prebuild eats the
work: Expo carries App Links through android.intentFilters in
app config with autoVerify true, action VIEW, category
BROWSABLE and DEFAULT, data scheme https, host and pathPrefix
exact; the checked-in manifest filter for the custom scheme
stands hand-written beside the scheme key, and a clean
prebuild regenerates native files from config, so an https
filter typed only into the manifest is a filter with an expiry
date. Separate filters per unique scheme and host combination,
because multiple data elements in one filter merge and accept
cross combinations nobody declared; the custom scheme never
rides inside the autoVerify filter, and autoVerify never
spreads to hosts or paths the app cannot answer. Path scope
is a pick, not a default: a whole-host claim swallows every
https link on that domain into the app, including pages meant
for the browser, so pathPrefix rows name exactly the routes
the parser answers. Native change means new build: scheme,
intentFilters and associatedDomains compile into the binary,
Expo Go cannot carry them, and no over-the-air update adds
them later.

## Assetlinks, domain and fingerprint honesty

The association file is small and unforgiving:
https://HOST/.well-known/assetlinks.json on every host in the
filter, served over HTTPS with content type application/json
and no redirects, relation
delegate_permission/common.handle_all_urls, namespace
android_app, package_name com.thenetwork.hub, and
sha256_cert_fingerprints naming the certificate that signs
the installed app. The fingerprint trap stands named exact:
with Play App Signing, Google signs the final APKs delivered
to devices, so the fingerprint from a local keystore usually
does not match the one on users' devices; the value comes
from the Play Console app signing page, and the debug
fingerprint from the current release-on-debug defect must
never be registered as production truth. Multiple fingerprints
may ride the array for variants, upload, internal and app
signing keys each named for the build they sign, and every
registration is its own explicit call. Domain honesty rides
beside it: discord.me is a third-party host, no well-known
file can be published there, and no owned E Network domain
stands evidenced in the repo today; the Lane 4ai privacy
hosting pick and this domain pick meet at the same host
decision, and a shared github.io user host would claim links
at a root the hub does not solely own, so host, subdomain and
path scope get picked together or not at all. Verification
timing reads exact from Android: wait at least 20 seconds
after install, check with adb shell pm get-app-links, verified
is the only passing state, none means the agent has not
finished, legacy_failure and codes of 1024 or higher mean it
could not be performed; assetlinks changes take up to seven
days to propagate on Android 15 and higher and are typically
picked up on install or update on Android 14 and lower, so a
fingerprint fix is never instant on installed devices.

## Risk rows exact, ten

| # | Risk | Evidence exact | Standing |
| --- | --- | --- | --- |
| 1 | Custom scheme claimed by another app, dialog or hijack | Scheme filter stands with no verification possible, census row 3 | Built clean: navigation only, nothing sensitive rides a scheme link |
| 2 | Https filter added without parser extension, app opens and lands nowhere | Parser rejects https today, census row 8 | Gated: filter and parser land in one change set |
| 3 | Manifest-only filter eaten by clean prebuild | No intentFilters in app.json, census row 2 | Gated: config first, manifest read back after prebuild |
| 4 | Whole-host claim swallows browser pages into the app | No path scope picked yet | Proposed: pathPrefix rows exact, held below |
| 5 | Debug or upload fingerprint registered, Play installs never verify | Release-on-debug defect, census row 10 | Gated: Play app signing fingerprint only for production |
| 6 | Assetlinks redirect, wrong content type or missing host breaks verification silently | No file stands, census row 9 | Gated: direct 200, application/json, every host |
| 7 | Third-party or shared host claimed as owned domain | discord.me only address in code, census row 9 | Parked: owned domain pick first, held below |
| 8 | Link parameter smuggles an action, claim, sign or publish | Query and fragment ignored today, census row 5 | Built clean: allowlist grammar, no action route ever |
| 9 | Rewards or hidden surface reached by shared link | Rewards slugs gated, surface catalog 50 visible, census row 6 | Built clean: flag gate rides every route |
| 10 | Verification assumed from file upload, devices still unverified for days | Android timing exact above | Gated: get-app-links verified read on device, evidence below |

## Device and CI checks exact, ten, none run this lane

Run on the rebuilt build only, never the stale APK; a check
not run proves nothing, and every frame names device, build
version, versionCode, Android version and link standing exact.
1. CI source grep gate: scheme enetworkhub in app.json, custom
filter in the manifest, no autoVerify, intentFilters,
associatedDomains or assetlinks term standing, catalog 51 and
50, until a link lane lands and re-pins this census in the
same change set.
2. Custom scheme pass: adb VIEW intents for a tab, a lane, a
surface, an unknown route and a Rewards slug land exact cold
and warm, unknown stays put, Rewards stays absent.
3. Config readback, only if Aerick opens the https road: after
prebuild, the merged manifest intent filters read exact
against app.json intentFilters, separate filters per host,
custom scheme outside the autoVerify filter.
4. Assetlinks fetch read: every picked host serves
/.well-known/assetlinks.json direct 200 over HTTPS,
application/json, no redirect, package and fingerprints exact
against the signing page read.
5. Verification pass: install, wait at least 20 seconds, adb
shell pm get-app-links reads verified for every picked host;
none, legacy_failure or a code of 1024 or higher reads as not
verified, never rounded up.
6. Https landing pass: verified links for tab, lane and
surface paths land through the parser exact cold and warm, a
path outside the picked scope stays in the browser, a refused
route lands safe and echoes nothing.
7. Unverified honesty pass: with verification reset, the same
https link opens in the browser on Android 12 or higher and
the app claims nothing; user association through Open by
default settings reads exact if offered.
8. Fingerprint variant pass: Play-track install, internal
install and sideload each verify only against the fingerprint
named for their signing key, debug fingerprint absent from
the production file.
9. iOS pass, only if Aerick opens that road: associatedDomains
read back from the built app, association file served exact,
https link opens the app installed and the website without it.
10. Hermes S46 on the rebuilt build: scheme landings, parser
refusals, catalog doors and Rewards absence read exact; frame
columns stay blank until the device run fills them.

## Evidence log exact, twelve rows, all empty

| # | Evidence | Date | Read back exact | Standing |
| --- | --- | --- | --- | --- |
| 1 | CI grep gate census match read |  |  | Empty |
| 2 | Custom scheme cold warm refused read |  |  | Empty |
| 3 | Config and merged manifest filter read |  |  | Empty |
| 4 | Assetlinks fetch headers and body read |  |  | Empty |
| 5 | get-app-links verified state read |  |  | Empty |
| 6 | Https tab lane surface landing read |  |  | Empty |
| 7 | Unverified browser fallback read |  |  | Empty |
| 8 | Fingerprint per variant read |  |  | Empty |
| 9 | iOS association read |  |  | Empty |
| 10 | Domain ownership and DNS read |  |  | Empty |
| 11 | Hermes S46 columns filled |  |  | Empty |
| 12 | Link road pick landed in one change set |  |  | Empty |

## Copyable pick lines held, sixteen, none pre-selected

Road: [AERICK: custom scheme only, scheme plus App Links, scheme plus App and Universal Links, none yet, or hold]
Domain: [AERICK: owned domain exact, register new exact, subdomain of picked host exact, or hold]
Hosts: [AERICK: host list exact, www and bare both, subdomain only, or hold]
Paths: [AERICK: pathPrefix rows exact per route family, whole host, or hold]
Scheme keep: [AERICK: keep enetworkhub, rename exact with migration, retire after https, or hold]
Parser https: [AERICK: host exact plus tab lane surface grammar, surface only, or hold]
Fallback web: [AERICK: landing page per path exact, store link, plain page, or hold]
Fingerprints: [AERICK: Play app signing value source exact, upload and internal named, or hold]
Variants: [AERICK: which builds verify against which fingerprint exact, or hold]
iOS: [AERICK: Universal Links same domain, later, never, or hold]
Deferred: [AERICK: no deferred linking, named service exact, or hold]
Attribution: [AERICK: no link analytics, named tool exact with privacy line, or hold]
Share copy: [AERICK: which surfaces share https links exact, scheme links internal only, or hold]
Verification owner: [AERICK: who reads get-app-links and assetlinks after each release exact, or hold]
Rollback: [AERICK: remove filter, empty association, path shrink rule exact, or hold]
Promotion: [AERICK: link packet gates upload, advisory only, or hold]

## Built, proposed, gated

Built: this packet, twelve guards, README top section,
checklist built and decide entries, bundle audit zero bundle
bytes with C1 to C5 uncut, next-cuts note, Hermes S46. The
custom scheme road itself stands built from earlier lanes and
is audited here, not rebuilt.
Proposed: https App Links lane with config intentFilters,
parser extension, owned domain, assetlinks hosting and Play
fingerprint registration in one change set, iOS Universal
Links beside it, each held above for Aerick.
Gated: domain purchase or registration, DNS and hosting
change, app.json intentFilters and associatedDomains, parser
change, manifest change, signing move, fingerprint
registration, Play Console entry, device and emulator runs,
every pick line, publish.
Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED,
catalog 51 catalogued and 50 visible, live short still 118.
