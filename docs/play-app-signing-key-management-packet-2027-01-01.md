# Play App Signing and key management packet (Jan 1, 2027; Lane 4at, 1.1.7 source, not published)

Scope: the keys stand mapped before any key gets made, who
holds what, what a loss costs, what a reset takes, and the
exact road Aerick walks with his own hands. No keystore was
generated, opened or read this lane; no password, keystore
byte or secret value stands anywhere in this packet, and the
census below reads config names only. Shell (App.tsx, 15,346
bytes) and Rewards modules untouched; Rewards stays
flag-hidden and absent from every draft. Version stays 1.1.7
(versionCode 9), READY, NOT BUMPED. Pending picks stand
exactly as filed: Lane 4ah short description (live short
still 118), Lane 4ai privacy hosting, Lane 4aj target
audience, Lane 4al store graphics, Lane 4an What's New and
tester list, Lane 4ao account facts and recruit target, Lane
4ap countries, ladder, halt count, managed publishing, log
owner and feedback channel, Lane 4aq watch cadence, amber
lines, daily check owner, reply holder, support email,
timing and approval rule, Lane 4ar notice owner, cadence,
buffers, evidence host and account holder, Lane 4as platform
picks, allowBackup, and the four Lane 4am retention calls
undecided with no default pre-filled. No publish, Play
Console entry, account, spend, APK or AAB build claim, device
run claim, WebP swap, rewards decision, copy change,
retention enactment, allowBackup flip, signing move or
keystore generation in this lane.

Official sources, read Jan 1, 2027: Google Play Console Help,
Use Play app signing,
https://support.google.com/googleplay/android-developer/answer/9842756?hl=en-GB
Share app bundles and APKs internally,
https://support.google.com/googleplay/android-developer/answer/9844679?hl=en-GB&authuser=2&ref_topic=7071528
Inspect app versions on the Latest releases and bundles page,
https://support.google.com/googleplay/android-developer/answer/9844279?hl=en-GB
Android Developers, Sign your app,
https://developer.android.com/studio/publish/app-signing#generate-key
Build your app from the command line,
https://developer.android.com/build/building-cmdline#sign_cmdline
Upload your app to the Play Console,
https://developer.android.com/studio/publish/upload-bundle
Android App Bundle frequently asked questions,
https://developer.android.com/guide/app-bundle/faq
Add Android App Links,
https://developer.android.com/studio/write/app-link-indexing
Re-read them in Play Console at enrollment time; the Console
wording that day governs over this packet, and no deadline,
turnaround or rule stands here that a source above does not
state.

## Census exact, twelve rows

| # | Surface | Value exact | Evidence read Jan 1, 2027 | Standing |
| --- | --- | --- | --- | --- |
| 1 | Package and version | com.thenetwork.hub, 1.1.7, versionCode 9 | app.json, package.json, android/app/build.gradle | Built, READY NOT BUMPED |
| 2 | Signing configs named | One config named debug; no release config named | android/app/build.gradle signingConfigs block, names only | Gated defect named below |
| 3 | Release build type | Release signs with signingConfigs.debug; the template caution comment still stands above it | android/app/build.gradle buildTypes, names only | Gated; no upload stands on a debug key |
| 4 | Debug keystore file | android/app/debug.keystore present by name; bytes never opened or read | Directory listing, name only | Built for debug only; insecure by design |
| 5 | Upload keystore | No upload keystore, key.properties or credentials.json in the tree | Name search this lane | Not generated; Aerick hands only |
| 6 | EAS profiles | build development, preview, production; preview builds an APK; production autoIncrement true; submit production empty; no credentials profile named | eas.json keys only | Built; no credential road chosen |
| 7 | Ignore guard | .gitignore carried zero keystore patterns at lane open; this lane adds *.jks, *.keystore, *.p12, key.properties and credentials.json with the debug keystore negated back in | .gitignore read and edited this lane | Built this lane; zero bundle bytes |
| 8 | App config | app.json names package, versionCode 9 and blocked permissions; no signing field stands in it | app.json android block | Built; signing lives in gradle and Console |
| 9 | Deep link door | Custom scheme enetworkhub only; no https App Link, no autoVerify, no assetlinks.json in the tree | AndroidManifest.xml, app.json scheme | Built; fingerprint road not owed yet |
| 10 | API key surfaces | No Maps, OAuth, Facebook Login or Firebase config named in manifest or app.json | Name search this lane | Built clean; registration road mapped below |
| 11 | Checklist gate | Keystore backup confirmed and Play App Signing enrollment decision stands as an open release gate | docs/release-1.1.8-checklist.md | Gated; this packet feeds that box |
| 12 | Prior packet line | Lane 4as signing pick held: upload keystore holder, backup road, Play App Signing yes or no | docs/android-platform-readiness-packet-2027-01-01.md | Held; answered only by Aerick below |

## Requirement rows exact, eight

1. Enrollment: Play App Signing is the mandatory way to
upload and sign all new apps since August 2021, and new apps
are required to publish with the Android App Bundle from
August 2021; to use app bundles you must enroll in Play App
Signing. Configuring it takes admin permission. For a new
app Google states automatic enrollment in quantum-ready
hybrid signing with Google-generated keys when the app is
created and again by default when the first bundle uploads,
with a separate classical key for Android 16 and lower.
2. Two keys, two jobs: the upload key is yours, stored in a
Java keystore (.jks or .keystore), RSA 2048 bits or more,
signing the bundle before upload so Google can verify your
identity. The app signing key is Google Play held, RSA
4096-bit when Google generated, RSA 2048-bit or higher when
custom, signing the final APKs delivered to devices. For
maximum security the upload key and app signing key should
be different.
3. Change window: an advanced developer who wants their own
app signing key can change the default before a release rolls
out in the open testing or production track, on the Play app
signing page under Protected with Play, Play Store
protection, Manage Play app signing, choosing the same key
as another app in the account or providing a copy of a key.
After that window the road is key upgrade, not a swap.
4. Lost upload key: if you lose your upload key or suspect
it was compromised, you are not locked out of your app.
Create a new upload key, export its certificate to PEM with
keytool -export -rfc -keystore upload-keystore.jks -alias
upload -file upload_certificate.pem, then on the Play app
signing page, in the Upload key certificate section, click
Request upload key reset, enter the reason, upload the PEM
and click Request. The source states no turnaround time, so
none is promised here; plan a release freeze, not a date.
5. Compromised app signing key: if the app signing key is
compromised or a stronger key is needed, Google offers an
annual key upgrade request, enforced strict on Android 17,
API 37 and higher for the quantum-ready hybrid key, strict
on Android 13 to 16 for the latest classical key, and on
Android 7 to 12 through Play Protect validation unless the
user turns it off. A self-managed app signing key that is
lost cannot be reset; that is the cliff Play App Signing
removes. New fingerprints get registered after any upgrade.
6. Internal app sharing: uploaded artifacts can be signed
with any key and need no production or upload key; Google
re-signs them with an internal app sharing key it creates
for the app, version codes may repeat, debuggable builds may
share, artifacts stay out of the bundle explorer and out of
testing and production releases, at most 100 users download
per link, and links expire 60 days after upload. The test
certificate downloads from the Uploaders and testers tab for
API providers that ask. Sharing proves delivery shape, never
production signing.
7. Bundle and debug truth: every APK must be signed before
install, the bundle is signed with the upload key before
upload, and Play generates and signs the distribution APKs.
The debug certificate is insecure by design and Google Play
does not accept apps signed with a debug certificate for
publishing, so the current release-on-debug wiring is a
named gated defect, not a launch road.
8. Fingerprints: MD5, SHA-1 and SHA-256 fingerprints of the
upload and app signing certificates stand on the Play app
signing page. Services such as Google Maps, OAuth and
Facebook Login authenticate by the app signing key
fingerprint, so the Google-held fingerprint registers with
API providers, not just the local upload key; with
quantum-ready hybrid signing Google states fingerprints for
three keys register. Android App Links take the SHA-256
fingerprint into assetlinks.json at the site well-known
path over HTTPS, and the Play-held fingerprint is the one
users devices carry. This tree owes none of that today:
custom scheme only, no API provider config named.

## Aerick one-step packet exact, ten steps, his hands only

Run offline, in order, and report back names and dates only;
no password or keystore byte ever travels in chat.
1. Pick from the lines below first; enrollment timing,
custodian, backup class and fingerprint surfaces stay his
call, none pre-selected here.
2. Generate the upload keystore offline on a machine he
controls: keytool -genkey -v -keystore upload-keystore.jks
-keyalg RSA -keysize 2048 -validity 10000 -alias upload,
the Google command-line example shape; validity 10,000 days
clears the at-least-25-years guidance on the Sign your app
page. Passwords get typed at the prompt, never pasted into
chat, a doc, a repo or a log.
3. Back the keystore file up in two locations of the class
he picks below, and the passwords into a password manager
entry he controls; two copies, two places, one custodian
named. A single copy is a single point of loss.
4. Verify the backup opens before trusting it: keytool
-list -v on the backup copy, read alias, validity dates and
SHA-1 and SHA-256 fingerprints back to himself, then close
it. Fingerprints are public; the file and passwords are not.
5. Wire signing only in the change set he approves: a
release signing config reading a git-ignored key.properties
or environment values, never literal passwords in gradle,
and the debug config left for debug builds only. That edit
is gated; this packet does not make it.
6. Build the signed bundle in that same gated road and read
the signer back exact with apksigner or keytool printcert;
a debug certificate on a release artifact stops the lane.
7. Enroll at first upload: create the app, upload the
bundle signed with the upload key, and read the Play app
signing page back exact; app signing key certificate and
upload key certificate both named, quantum-ready state
copied verbatim, never paraphrased.
8. Register fingerprints only where a real surface exists:
app signing SHA-1 and SHA-256 into any Maps, OAuth,
Facebook Login or Firebase console he actually uses, and
SHA-256 into assetlinks.json only if an https App Link ever
ships. No surface, no registration, no invented account.
9. Drill the reset road on paper before it is needed: new
key, PEM export command, Console path, reason text drafted,
release freeze accepted. The drill requests nothing; a real
reset is its own explicit call.
10. Log evidence in the table below, names, dates and
fingerprints only, and close the checklist keystore box
only when backup and enrollment both read true.

## Never-collect list exact, eight

1. Keystore or key passwords, in chat, docs, repo, logs,
screenshots or voice notes; password manager only.
2. Keystore file bytes or a copy of the file, by any road;
the PEM public certificate is the only file that travels.
3. Private key material in any form, exported or pasted.
4. Play Console passwords, two-step codes or recovery codes.
5. Backup street addresses or exact storage spots; class
only, such as home safe class or cloud vault class.
6. Password manager master password or vault contents.
7. CI secret values; names only if a CI road is ever picked.
8. Any fingerprint claimed from memory; read it from the
Console page or keytool output that day, or leave it blank.

## Evidence log exact, twelve rows, all empty

| # | Evidence | Date | Read back exact | Standing |
| --- | --- | --- | --- | --- |
| 1 | Upload keystore generated offline |  |  | Empty |
| 2 | Backup copy one placed, class only |  |  | Empty |
| 3 | Backup copy two placed, class only |  |  | Empty |
| 4 | Passwords in password manager |  |  | Empty |
| 5 | Backup opened and alias read |  |  | Empty |
| 6 | Upload SHA-1 and SHA-256 read |  |  | Empty |
| 7 | Release signing config wired, gated |  |  | Empty |
| 8 | Signed bundle signer read exact |  |  | Empty |
| 9 | Play App Signing page read exact |  |  | Empty |
| 10 | App signing fingerprints copied |  |  | Empty |
| 11 | Fingerprint registrations done or none owed |  |  | Empty |
| 12 | Reset drill walked on paper |  |  | Empty |

## Risk rows exact, ten

| # | Risk | Evidence | Fix road |
| --- | --- | --- | --- |
| 1 | Release signs with the debug key | One signing config named debug, release wired to it | Gated: upload keystore plus release config, Aerick hands only |
| 2 | Upload keystore lands in the tree unignored | Zero keystore patterns in .gitignore at lane open | Built this lane: ignore patterns added, debug negated |
| 3 | Single backup copy lost with the machine | No keystore or backup exists yet | Proposed: two locations plus password manager, step 3 above |
| 4 | Passwords typed into chat or a doc for convenience | No road named before this packet | Built: never-collect list above, names and dates only |
| 5 | Upload fingerprint registered where app signing belongs | No API surface today, road unmapped before | Proposed: register Google-held fingerprints, row 8 above |
| 6 | Reset assumed instant in a launch plan | Source states no turnaround time | Proposed: release freeze wording, no date promised |
| 7 | App signing key change window missed | Change allowed only before open or production rollout | Aerick pick: Google-generated held, or own key before rollout |
| 8 | Internal sharing read as production proof | Any key signs, Google re-signs, links expire 60 days | Proposed: sharing for delivery shape only, row 6 above |
| 9 | EAS credential road chosen by default | No credentials profile named in eas.json | Aerick pick: local keystore, EAS credentials, or hold |
| 10 | Quantum-ready fingerprints half registered | Three keys named by Google for hybrid signing | Proposed: copy all fingerprints verbatim at enrollment |

## Check commands exact, eight, for Aerick or CI

Run on the real artifact and keystore he made, never the
stale APK, and paste back names, dates and fingerprints
only; a command not run proves nothing.
1. keytool -list -v -keystore upload-keystore.jks -alias
upload; alias, validity dates, SHA-1 and SHA-256 read exact.
2. keytool -export -rfc -keystore upload-keystore.jks
-alias upload -file upload_certificate.pem; PEM public
certificate only, keystore stays home.
3. apksigner verify --print-certs on the release APK or
keytool -printcert -jarfile on the bundle; signer named
exact, debug certificate stops any upload road.
4. git check-ignore upload-keystore.jks key.properties
credentials.json; every name ignored, silence stops the lane.
5. grep signingConfig android/app/build.gradle; release
names the release config, debug names debug, no literal
password stands in the file.
6. Play app signing page read after first upload; app
signing and upload certificates, MD5, SHA-1 and SHA-256
copied verbatim.
7. Internal app sharing test certificate downloaded only if
an API provider asks; test fingerprint never registered as
production.
8. assetlinks.json fetched over HTTPS only if an App Link
ships; SHA-256 matches the app signing fingerprint exact.

## Copyable pick lines held, sixteen, none pre-selected

Enrollment: [AERICK: enroll at first upload, enroll before first upload, or hold]
App signing key: [AERICK: Google-generated held, own key before rollout, or hold]
Upload key size: [AERICK: RSA 2048, RSA 4096, or hold]
Validity: [AERICK: 10000 days, 25 years exact, or hold]
Custodian: [AERICK: Aerick only, Aerick plus named second, or hold]
Backup one class: [AERICK: home safe class, encrypted drive class, cloud vault class, or hold]
Backup two class: [AERICK: home safe class, encrypted drive class, cloud vault class, or hold]
Password home: [AERICK: password manager entry, sealed paper class, both, or hold]
Signing road: [AERICK: local keystore with key.properties, EAS credentials, CI secrets, or hold]
Fingerprint surfaces: [AERICK: none owed today, Maps or OAuth later, App Links later, or hold]
Internal sharing: [AERICK: delivery-shape test only, skip sharing, or hold]
Reset drill: [AERICK: paper drill before launch, drill after first upload, or hold]
Compromise road: [AERICK: annual key upgrade when Google offers, decide if it happens, or hold]
Two-step: [AERICK: enforce two-step on every Console user, owner only, or hold]
Evidence owner: [AERICK: Aerick logs, Verdaura logs names and dates only, or hold]
Promotion: [AERICK: signing packet gates upload, advisory only, or hold]

## Built, proposed, gated

Built: this packet, twelve guards, .gitignore keystore
patterns with the debug keystore negated, README top section,
checklist built and decide entries, bundle audit zero bundle
bytes with C1 to C5 uncut, next-cuts note, Hermes S41.
Proposed: two-location backup, fingerprint registration
road, reset paper drill, internal sharing limits, each held
above for Aerick.
Gated: keystore generation, release signing config, signed
bundle, Play Console entry, enrollment, fingerprint
registration, every pick line, publish. Version stays 1.1.7
(versionCode 9), READY, NOT BUMPED, catalog 51 catalogued
and 50 visible, live short still 118.
