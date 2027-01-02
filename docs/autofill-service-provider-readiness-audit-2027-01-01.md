# Autofill service provider readiness audit packet (Jan 1, 2027; Lane 4g1, 1.1.7 source, not published)

Scope: autofill service provider readiness whole as its own provider
family, the hub as an AutofillService other apps and the system
would trust with form data, BIND_AUTOFILL_SERVICE in the manifest,
the android.service.autofill.AutofillService intent filter, the
android.autofill meta-data and res/xml service configuration,
onFillRequest and onSaveRequest, FillRequest and FillResponse,
Dataset and SaveInfo, authentication and dataset partitioning, and
the enablement prompt road, measured in source before any
dependency, manifest, service, layout, behavior, account, server,
spend or device claim. This packet distinguishes three neighbour
families whole: the credential and input packets (biometric
credential manager passkey, clipboard text selection input keyboard
forms), where the hub would ask a provider for a credential or
present its own fields, and the spell text services IME packet
(Lane 4f9), where a keyboard or spell checker serves typing; none
of those makes the hub the autofill service filling other apps.
Client autoComplete standing is measured exact because it is the
boundary: what the hub fields ask the system for today, which is
nothing. Shell (App.tsx, 15,346 bytes) and Rewards untouched,
flag-hidden and absent from every draft. Version 1.1.7
(versionCode 9), READY, NOT BUMPED. Catalog 51 catalogued and 50
visible (Rewards flag-hidden). Prior check exact: docs holds
biometric credential manager passkey (credential client, autofill
hints and exclusion picks held there), clipboard text selection
input keyboard forms (Lane 4bx, field census), spell checker text
services IME (Lane 4f9, S113, autofill distinguished in one row),
accessibility service provider (Lane 4g0, S114, the provider
pattern this packet follows) and drag drop stylus pointer input
(Lane 4f4), but no prior packet takes the hub as autofill service
provider whole, so this packet takes that family and
cross-references those lanes, never redoing the credential client
census or the field standing census beyond the exact client
boundary. Every Lane 4ah to 4g0 pick, allowBackup itself and the
four retention calls still pending, none pre-selected. Baseline
first, file-loss named exact: staging workspace/tmp/hub-4g0 stood
at 254 files hash-matched file by file against the main tree with
zero clobbered or missing files in staging, recovery zip
workspace/tmp/hub-4g0-recovery.zip at 292 entries (254 files, 38
directories), 6,285,372 bytes, SHA-256
31dc4e44e6bdbb85bef147f8dca6f9d31a6effaccb2c83b8ab17165f42dbe605,
testzip clean, and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4g0-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified
direct by count, size and digest before this packet; the main tree
matched staging file for file apart from build artifacts, so
restore copied zero files and clobbered zero files. Logic 2,468
PASS enumerated and rewards 31 plus 8 re-enumerated, typecheck
clean, Hermes S1 to S114, Finder 51 catalogued and 50 visible,
App.tsx 15,346 bytes, before this packet. Restore check first in
the exec-created writer, and restore-check, write and verify ran
as one act. No publish, Console entry, dependency, manifest,
service, permission, layout, behavior, account, server, spend,
signing, version bump or device run in this lane. This packet
audits readiness and holds every move for Aerick, the absent
provider service and the absent credential store first among them.

Official sources, read Jan 1, 2027: Android Developers, build
autofill services guide,
https://developer.android.com/identity/autofill/autofill-services
Android Developers, optimize your app for autofill guide,
https://developer.android.com/identity/autofill/autofill-optimize
Android Developers, about Credential Manager,
https://developer.android.com/identity/sign-in/credential-manager
Android Developers, integrate autofill with IMEs and autofill
services, https://developer.android.com/identity/autofill/ime-autofill
React Native, TextInput reference, https://reactnative.dev/docs/textinput.html
Re-read them against the actual build, the Play Console project in
hand and the device in hand before any autofill service call; the
platform wording that day governs over this packet, and no
deadline, quota, limit or rule stands here that a source above
does not state. Provider facts used: an autofill service is an
app that fills forms by injecting data into the views of other
apps and can retrieve user data from views and store it for later,
usually provided by apps that manage user data such as password
managers; the framework is available in Android 8.0 (API level
26) and higher and works only if an app provides autofill
services on the device. A provider declares a service element
whose android:name points to its AutofillService subclass, whose
android:permission declares BIND_AUTOFILL_SERVICE, whose
intent-filter action is android.service.autofill.AutofillService,
with optional meta-data android:name android.autofill pointing at
an XML resource, conventionally res/xml/service_configuration.xml
with an autofill-service element naming a settingsActivity. The
app is used as the autofill service after it declares the
permission and the user enables it in device settings; it can
verify standing with AutofillManager.hasEnabledAutofillServices
and request a change with ACTION_REQUEST_SET_AUTOFILL_SERVICE.
Fill workflow used: the system sends an AssistStructure to
onFillRequest with a FillRequest and CancellationSignal, the
service traverses ViewNode objects, reads autofillHints first and
falls back to its own heuristics over text and hint, packages
matching data in Dataset objects inside a FillResponse, and
answers through FillCallback.onSuccess, passing null when it has
no data, or onFailure on error; multiple datasets show as
multiple options in the system autofill UI. Save workflow used:
to be asked to save, the service includes a SaveInfo in the fill
response naming the SAVE_DATA types and the minimum set of views
that must change to trigger a save request, onSaveRequest is
usually called after the client activity finishes or the client
calls AutofillManager.commit, FLAG_DELAY_SAVE from Android 10
postpones the save UI across multi-screen flows, and services
must encrypt sensitive data before persisting it while labels
must not be encrypted so presentations can show before
authentication. Authentication facts used: a service can require
the user to authenticate before filling, at whole-response level
with FillResponse.Builder.setAuthentication or per dataset with
Dataset.Builder.setAuthentication, returning the populated
FillResponse or Dataset through EXTRA_AUTHENTICATION_RESULT.
Partition facts used: services must organize data in logical
groups that isolate domains, credentials, address and payment
named apart, expose the minimum relevant data per dataset, and
can read the focused field to choose the partition. SMS
one-time-code facts used: a service on Android 9 or higher can
assist with SMS Retriever codes only with user consent and only
when the client app is not already using the SMS Retriever API.
Client facts used: standard views work with the framework
without special configuration, hints come from android:
autofillHints or setAutofillHints with View and AndroidX
HintConstants constants, the framework does not validate hints
and passes them unchanged to the service, AutofillManager.isEnabled
reports whether autofill is enabled for the user, requestAutofill
forces a request, cancel abandons a context, commit finishes it
and triggers the save dialog, data is assumed sensitive by
default, and views not to be filled are tagged importantForAutofill
no, or noExcludeDescendants for a whole activity, which is also
the named workaround for Android 8.0 and 8.1 autofill crashes.
Credential Manager facts used, distinguished: it is the
recommended Jetpack API for credential exchange in the hub own
sign-in, passkeys, Sign-in with Google and other federated
mechanisms, passwords and digital credentials, with credential
providers such as Google Password Manager storing credentials,
and it integrates with autofill to display credentials within the
autofill UI; asking Credential Manager for a passkey, being a
credential provider, and being the AutofillService are three
different roads, and the biometric credential packet holds the
first two. None of these client or credential roads, and no
field, hint or keyboard call in this hub, makes the hub an
autofill service, a password manager or a credential provider.

## Census exact, twelve rows
1. SDK and manifest standing: derived compileSdk 37, targetSdk 36,
minSdk 24 from the React Native version catalog read direct, so
the API 26 autofill floor sits above minSdk and any provider or
client road needs an API gate for API 24 and 25 devices, manifest
INTERNET and VIBRATE only as granted permissions with legacy
storage tools:node remove rows standing, four expo updates
meta-data, allowBackup true standing undecided, singleTask
MainActivity exported true, portrait screenOrientation, no service
element at all and no res/xml folder at all, so no service of any
family, autofill included, is declared.
2. Provider class absence exact: AutofillService 0 as a word in
JavaScript, native Kotlin, manifest and resources,
BIND_AUTOFILL_SERVICE 0, android.service.autofill 0,
android.autofill meta-data 0, onFillRequest 0, onSaveRequest 0,
onConnected 0 and onDisconnected 0; the hub cannot be enabled as
the device autofill service, holds no label or settings activity
there, and no system bind road exists for another app form to
reach it.
3. Config xml absence exact: service_configuration 0,
autofill-service element 0, settingsActivity 0, supportsInline
Suggestions 0 and inline suggestion presentation roads 0 in hub
code and resources; no settings screen, inline keyboard
suggestion road or service configuration is declared anywhere, so
the enablement and settings questions have no current answer to
widen.
4. Fill and save absence exact: FillRequest 0, FillResponse 0,
FillCallback 0, SaveRequest 0, SaveInfo 0, SaveCallback 0,
Dataset 0, AutofillValue 0, AutofillId 0, AssistStructure 0,
ViewNode 0, RemoteViews presentation 0 and
EXTRA_AUTHENTICATION_RESULT 0; no dataset is built, no save type
is declared, no authentication activity exists, and no other app
field value can arrive here to be stored, encrypted or otherwise.
5. Client autoComplete exact, distinguished: 25 TextInput JSX
sites (E School 20, Watchlist 3, More 1, shared Finder 1),
autoComplete 0, importantForAutofill 0, autofillHints 0,
textContentType 0 and secureTextEntry 0 across App.tsx and src,
keyboardType numeric 10 and default 15, autoCorrect false 3 and
autoCapitalize none 3 on the search and address fields; no field
asks the system for a username, password, email, card, address or
one-time code, because no field is any of those things.
6. Framework client default exact: installed React Native
0.88.2 ReactTextInputManager read direct maps an absent or null
autoComplete prop, the off value and any invalid value to
IMPORTANT_FOR_AUTOFILL_NO, maps a known autoComplete value
through its hints map to setAutofillHints with AndroidX
HintConstants, gates both roads at API 26, and exposes
importantForAutofill no, noExcludeDescendants, yes and
yesExcludeDescendants as its own prop; so every hub field today
is explicitly not important for autofill by framework default,
never by a hub decision written in hub code, and the type surface
read direct offers username, current-password, new-password,
email, one-time-code, sms-otp, cc-number and off among its values
with the doc note that Android otherwise attempts heuristics and
off disables autocomplete.
7. Field purpose standing exact: the 25 fields are search,
profile and alliance names, public 0x address paste with never
seed or key placeholder wording, save and sync and snapshot code
paste, heartbeat.json paste, coach and insights questions, drop
title and sponsor name, and numeric amounts, prices, counts and
grading figures; typed and pasted text is counted and never
echoed back by the input readiness standing, and no login form,
sign-up form, payment form or address form exists for a service
to fill or for SaveInfo to save from.
8. Credential distinction held: password 6 hits, every one copy
saying there is no password, no server account and no cloud sync
or the public copy never asks for a seed phrase, private key or
wallet password, credential 3 and Credential 1 in the flag-hidden
Rewards provider and URL guard rows, username 1 in the rewards
client URL embed guard, passkey 0, oneTimeCode 0 and sms-otp 0;
the hub holds no credential store, asks Credential Manager for
nothing, and the biometric credential packet picks stand
undecided beside this packet, never merged into it.
9. Manager and prompt absence exact: AutofillManager 0,
hasEnabledAutofillServices 0, ACTION_REQUEST_SET_AUTOFILL_SERVICE
0, requestAutofill 0, isEnabled autofill query 0, commit and
cancel autofill context calls 0 and AutofillCallback 0 in hub
code; the hub never asks whether autofill is enabled, never
prompts the user to pick a service, and never forces or finishes
an autofill context, so no enablement funnel exists to measure.
10. IME and spell distinction held: InputMethodService and
BIND_INPUT_METHOD 0 from Lane 4f9 standing, inline suggestions
in the keyboard 0, SpellCheckerService and BIND_TEXT_SERVICE 0,
autoCorrect and autoCapitalize standing as row 5; a keyboard
suggesting words, a spell checker correcting them and an autofill
service injecting stored form data are three roads, and the E
Keyboard future gate in the emoji pack is none of them shipped.
11. Finder, deep links and labels standing: Finder queries
autofill, auto fill, password manager, password, credentials,
credential manager, passkey, username, login, one-time code, otp,
credit card and address return no door, settings lands settings
and wallet lands erainbow and shared-wallet as the two local
false positives exact, deep autofill, autofill-service, password,
password-manager, credentials, credential-manager, passkey,
login, sign-in and otp routes null while home, more and
surface/settings resolve and cashout and rewards stay null, and
278 accessibility labels stand with no autofill state spoken.
12. Framework and Rewards standing: five dependencies held (expo
~58.1.4, expo-file-system ~58.0.18, expo-status-bar ~58.0.6, react
19.3.0, react-native 0.88.2), no plugins and no permissions key in
app.json, framework AutofillService and BIND_AUTOFILL_SERVICE
absent in installed React Native and Expo Android source and
manifests read direct, while the React Native client road in row
6 does read direct as the only autofill code that ships, which is
the exclusion road rows 5 and 7 ride, never a provider service,
and Rewards flag-hidden and absent from every draft, its email
magic-link seam and sign-in copy gated and unshipped.

## Roads held apart, never one
Having fields a service could fill, excluding those fields from
autofill, asking Credential Manager for a passkey, storing
credentials as a credential provider, being the AutofillService
the system binds for every app, suggesting words from a keyboard
and correcting them with a spell checker are seven different
roads with seven different consent, privacy, policy and Play
surfaces. autoComplete answers what a hub field asks the system
for; BIND_AUTOFILL_SERVICE answers who the system trusts to see
and fill every app form. importantForAutofill no answers keep
this field out; SaveInfo answers what the service wants to keep.
secureTextEntry answers how typed characters render;
setAuthentication answers what unlocks a stored dataset. A
password word in no-password copy answers what the hub never
asks for; AUTOFILL_HINT_PASSWORD answers what a service may
inject. None of these is evidence for another, and no copy may
borrow the strongest word, password manager, for the weakest
road, a search field the framework already excludes.

## Risk rows exact, ten
1. Identity risk: adding a provider service by config plugin turns
a content hub into a system autofill candidate in Settings; the
enable flow, service label, settings activity and support burden
arrive before any stored data does, and users who enable it
expect their logins filled across every app, not one tab.
2. Custody risk: a provider stores other apps credentials, cards
and addresses; encryption at rest, label handling, backup
standing with allowBackup undecided, device migration and breach
duties are the product, and a hub that today tells people never
to share a seed or key must not drift into holding secrets by
config row.
3. Privacy risk: AssistStructure traversal sees other apps form
structure and, on save, their values, including codes, addresses
and wallet screens; collection, retention, sharing and Data
Safety truth need prominent disclosure roads before any bind,
never a privacy policy paragraph alone.
4. Partition risk: datasets that mix credentials, address and
payment partitions expose more than a request needs; minimum
relevant data per dataset, focused-field reading and
authentication per sensitive dataset are owed design answers, not
builder defaults.
5. Heuristic risk: client apps that omit hints force the service
to guess field meaning from text and hint; wrong guesses fill
passwords into search boxes and addresses into amount fields, and
this hub own 25 excluded fields are the standing example of why
exclusion must be respected exact.
6. Client regression risk: provider or client-hint work must not
break the field standing that serves people today, counted never
echoed, seed and key shapes refused, numeric bounds spoken; an
autoComplete value added to the wrong field invites a service to
offer stored data where paste discipline is the safety road.
7. Enablement risk: users must find, read about and enable the
service in system Settings, only one service is enabled at a
time, and displacing a password manager the user relies on, or
being displaced mid-task, strands logins; lifecycle, restart and
failure copy are product work, never a manifest row.
8. Authentication risk: dataset authentication activities run in
the client task stack; view structure preservation, result
extras, biometric or primary-password unlock and label-only
presentations before unlock are security surfaces owed proof on
device, never a builder call with hope sprinkled on.
9. Prebuild risk: service elements, bind permissions, meta-data
and res/xml config added by hand can be eaten or duplicated by
Expo prebuild unless the config road is picked first;
config-first stands for every native row in this family, with
merged manifest proof before any settings claim.
10. Store risk: password manager, autofill, passkey and credential
claims in listing copy without the mechanism, custody design and
device evidence behind them invite rejection and refunds of
trust; listing words wait for the shipped road and its evidence,
allowBackup and quarantine retention still pending beside them.

## Autofill checks exact, ten, none run this lane
1. Settings absence: on the rebuilt build, open Autofill service
settings, confirm The E Network is absent from installed services
and record the enabled service name exact without changing it.
2. Field exclusion walk: with a test autofill service enabled,
focus every one of the 25 fields and record that no autofill UI,
dataset or save prompt appears, exact per field.
3. Save prompt absence: type in name, address and code fields,
leave each surface, and record that no save for autofill dialog
appears from hub fields.
4. Heuristic probe: with heuristics service from the framework
sample, confirm excluded fields stay out of the AssistStructure
the service receives, exact against row 6.
5. API floor check: on an API 24 or 25 device or emulator, walk
the fields and record no crash and no autofill affordance, exact
against the API 26 gate.
6. Credential absence: confirm no Credential Manager sheet,
passkey prompt or password save prompt appears anywhere in the
visible catalog, Rewards flag-hidden.
7. Keyboard distinction: with inline suggestions enabled in the
system keyboard, type in search fields and record suggestion
standing apart from any autofill dataset claim.
8. Merged manifest dump: from the rebuilt build, dump the merged
manifest and confirm no service element, no
BIND_AUTOFILL_SERVICE and no res/xml config rides in from a
library, exact against row 1.
9. Play declaration read: in Play Console, read the data safety
and sensitive permission questions against this packet without
answering, and record which answers a provider road would force.
10. Hermes S115 exactness: run profile:hermes S1 to S115 on the
rebuilt build and fill the S115 row from device truth only.

## Evidence log exact, twelve rows, all empty
1. Autofill settings absence record: [ ]
2. Field exclusion walk record: [ ]
3. Save prompt absence record: [ ]
4. Heuristic probe structure record: [ ]
5. API floor device record: [ ]
6. Credential sheet absence record: [ ]
7. Keyboard inline suggestion record: [ ]
8. Merged manifest service permission dump: [ ]
9. Play Console declaration read: [ ]
10. Custody encryption design review record: [ ]
11. Disclosure consent copy review record: [ ]
12. Hermes S115 device row: [ ]

## Copyable pick lines held, twenty-two, none pre-selected
Provider stance: [ ] client excluded only / provider later / never provider
Service class: [ ] no AutofillService / native service build / partner service
Bind permission: [ ] never BIND_AUTOFILL_SERVICE / declare with custody proof / decide later
Config road: [ ] config-first plugin / hand manifest / no native rows
Settings activity: [ ] none / service settings screen / decide with provider pick
Enablement prompt: [ ] never prompt / ACTION_REQUEST_SET_AUTOFILL_SERVICE road / decide later
Fill scope: [ ] none / named partitions only / all forms with justification
Save scope: [ ] never save / named SAVE_DATA types only / decide later
Dataset partition: [ ] none / credentials address payment apart / decide with provider pick
Authentication: [ ] none / per dataset unlock / whole response unlock
Custody store: [ ] no store / encrypted store design first / partner custody
Label handling: [ ] none / unencrypted labels presentations only / decide later
Inline suggestions: [ ] none / keyboard inline road / decide with IME pick
SMS code road: [ ] never / consent gated retriever road / decide later
Client autoComplete: [ ] absence stands excluded / explicit off written / named hints per field
Client exclusion: [ ] framework default stands / importantForAutofill written / noExcludeDescendants road
Credential client: [ ] biometric packet picks stand / Credential Manager later / never sign-in
Credential provider: [ ] never provider / provider with custody proof / decide later
Privacy copy: [ ] no form-data claim / claim shipped road only / decide later
Listing claim: [ ] no password manager words / claim shipped road only / decide later
Data Safety: [ ] no collection stands / re-answer with provider road / decide later
Tier pick: [ ] client evidence first / provider build later / never provider

## Built, proposed, gated
Built: this audit packet, twelve census rows, ten risk rows, ten
device checks none run, twelve empty evidence rows, twenty-two
copyable pick lines held, twelve guards, Hermes S115, README and
checklist mirror, audit-bundle and bundle-next zero-byte lines, C1
to C5 uncut, audit priced at zero bundle bytes. Proposed: nothing
in product; every provider service, config, fill, save, dataset,
authentication, custody, inline suggestion, SMS code, client hint
and credential road above is a pick line, not a plan. Gated:
Aerick picks first, then config-first native rows, merged
manifest proof, custody and encryption design, disclosure and
consent where owed, device evidence from the ten checks, and a
fresh approval before any autofill service, bind permission, form
data access, credential store or listing claim. Nothing
published, no Play Console entry, no dependency, manifest,
service, layout, permission, behavior, account, server, spend,
signing or version change; allowBackup itself and the four
retention calls still pending, none pre-selected, READY, NOT
BUMPED at 1.1.7 and versionCode 9, logic 2,480 PASS after the
twelve guards, rewards 31 plus 8, typecheck clean.
