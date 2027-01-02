# Account, data-deletion and export readiness audit packet (Jan 1, 2027; Lane 4bb, 1.1.7 source, not published)

Scope: whether this hub has an account to delete, what local
data a user can delete or export today, which copies sit
outside those roads, and what Play would require if that
shape ever changes, every row tied to a file read this lane
or an official source read this lane, nothing invented and
no deletion or export claimed device-tested. Shell (App.tsx,
15,346 bytes) and Rewards modules untouched; Rewards stays
flag-hidden and absent from every draft. Version stays 1.1.7
(versionCode 9), READY, NOT BUMPED. Catalog stands 51
catalogued and 50 visible, live short still 118. Pending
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
save card copy, config road and promotion, allowBackup
itself, and the four Lane 4am retention calls undecided
with no default pre-filled. No publish, Play Console entry,
domain purchase or registration, DNS change, hosting
change, account, spend, APK or AAB build claim, device run
claim, WebP swap, rewards decision, copy change, retention
enactment, allowBackup flip, signing move, fingerprint
registration, version bump, dependency install, config
change or deletion enactment in this lane. No string,
config, manifest, gradle, resource or code value changed
this lane; this packet audits readiness and holds every
move for Aerick.

Official sources, read Jan 1, 2027: Google Play Console
Help, Understanding Google Play's app account deletion
requirements,
https://support.google.com/googleplay/android-developer/answer/13327111
Google Play Console Help, User data,
https://support.google.com/googleplay/android-developer/answer/10144311?hl=en-GB
Google Play Console Help, Provide information for Google
Play's Data safety section,
https://support.google.com/googleplay/android-developer/answer/10787469?hl=iw
Android Developers, Access app-specific files,
https://developer.android.com/training/data-storage/app-specific
Android Developers, Android storage use cases and best
practices,
https://developer.android.com/training/data-storage/use-cases
Android Developers, Back up user data with Auto Backup,
https://developer.android.com/identity/data/autobackup
Expo, app.json / app.config.js,
https://docs.expo.dev/versions/latest/config/app/
Expo, FileSystem,
https://docs.expo.dev/versions/unversioned/sdk/filesystem/
React Native, Share,
https://reactnative.dev/docs/share
Re-read them against the actual build, the SDK in hand and
the device in hand before any account, deletion or export
call; the Expo FileSystem page read is the unversioned
next-SDK line while this hub runs expo ~58.1.4 and
expo-file-system ~58.0.18, so the installed module read in
Lane 4ba governs the directory mapping, and no deadline,
quota or rule stands here that a source above does not
state. This packet is readiness evidence, never legal
advice and never a Console answer entered.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: config
rows read app.json, eas.json, package.json and
.env.example parsed whole this lane; code rows count
literal term sites across App.tsx plus src; native rows
read the manifest whole; disclosure rows read
src/publicCopy.ts, docs/privacy-policy.html and the Lane
4ai packet whole. A zero below means the term stands
nowhere in that read set, never a guess about a merged
build, a backup dataset, a share destination or a device,
because no build ran and no device was touched this lane.

| # | Surface | Value exact | Evidence read Jan 1, 2027 | Standing |
| --- | --- | --- | --- | --- |
| 1 | Account identity | No sign-up, login form, password, OTP, SSO, biometric or server identity stands in the visible build; local profiles cap at 5, names cap at 24 characters, no credential is stored, and the daily login streak is a calendar claim, never authentication; Rewards sign-in code stands flag-hidden with unavailable token and install-id stores and no configured API URL | profiles, buildFlags, rewardsAuth, .env.example, App.tsx | Built no-account; offline profiles only |
| 2 | Package, deps, permissions, backup | com.thenetwork.hub, 1.1.7, versionCode 9, five runtime deps exact, INTERNET and VIBRATE only with legacy storage removed, android:allowBackup true the only backup attribute, no fullBackupContent, dataExtractionRules, BackupAgent or res/xml, and no android.allowBackup key in app.json so the Expo default true carries it | app.json, package.json, AndroidManifest.xml | Built true, undecided; Lane 4ba stands |
| 3 | Storage route and inventory | Paths.document at 14 sites, every one in src/storage.ts, installed Expo mapping it to filesDir; zero Paths.cache, AsyncStorage, SecureStore, SQLite, SharedPreferences or localStorage site; ten named files exact: e-network-save.json, e-network-save.backup.json, e-network-save.pre-import.json, e-network-save.corrupt-main.txt, e-network-save.corrupt-backup.txt, e-network-settings.json, e-network-commerce.json, e-network-last-good-board.json, e-network-last-good-news.json, e-network-rewards.json | src/storage.ts, Lane 4ba census | Built; one directory, one default fate |
| 4 | Save and neighbour contents | Main, rotating backup and pre-import recovery carry every local profile snapshot: names, progress, collection, deck, streaks, ENET intents and ledger, public wallet watch address, opt-in coarse perk buckets, pasted heartbeat data and unknown extra keys preserved forward; settings carry four device switches and onboarding, commerce carries cart and unpaid order records, last-good files carry public prints with fetch times, rewards ledger stands only where the hidden tab is enabled | ESchool buildSave, saveTransfer, publicReadiness, commerce, liveData, RewardsScreen | Built; personal in the save, neighbours apart |
| 5 | Export road | Export code is one plain-text JSON envelope, app id com.thenetwork.hub, saveVersion 1, exportedAt, SHA-256 checksum and payload, opened in the system share sheet and shown selectable on screen to copy by hand; six Share.share sites stand in total, title plus message only; zero Clipboard, expo-sharing, FileProvider, Storage Access Framework or download-file site; settings, shop cart and orders, and rewards state are excluded by name | saveTransfer, ESchool save card, Pro, More | Built; checksum is integrity, never encryption |
| 6 | Import road | Import verifies app id, saveVersion ceiling, checksum and known-field shape, previews contents exact, and confirming preserves the standing save as the named pre-import recovery copy first; a legacy raw save payload with a known key and no envelope is still accepted; unknown keys ride forward | saveTransfer decodeSaveImport, ESchool | Built; preview before overwrite |
| 7 | Profile delete | Delete removes one local profile and its saved progress behind the destructive-confirm setting, purges the rotating backup forward to the post-delete save, and deletes any pre-import recovery copy with it; the only local profile cannot be deleted; a corrupt-save quarantine copy is preserved untouched; an exported code already shared is not recalled | profiles, ESchool deleteLocalProfile, storage | Built partial; no erase-all door |
| 8 | Profile reset | Reset replaces the active profile with a fresh 600 E Points start behind the same confirm setting, purges the rotating backup forward, and leaves other profiles untouched; a pre-import recovery copy still holds the old save until replaced or deleted, and quarantine is preserved untouched | profiles resetProfileReadiness, ESchool | Built partial; recovery asymmetry named |
| 9 | Partial deletion roads | Perk profile delete revokes buckets and claimed house perks for the active profile; cart clear empties the cart only; order cancel and expire keep the record in order history; ENET intent cancel releases points and keeps the ledger entry; settings are toggles only with no reset or delete door; no wallet-watch unlink, order-history delete, settings delete, last-good delete or rewards-ledger delete site stands | perks, commerce, Pro, More, ESchool | Built narrow; neighbours mostly OS-only |
| 10 | Full local deletion | clearSave deletes main, rotating backup, pre-import recovery and both quarantine slots, but has no caller outside src/storage.ts and never touches settings, commerce, last-good or rewards files; no in-app erase-all-data door stands; Android removes app-specific files on uninstall, and clear app storage is the OS road the policy names | src/storage.ts, privacy policy | Gap named: dead code is not a user road |
| 11 | Copies outside the app | allowBackup true with no rules sends the ten-file default set to cloud Auto Backup and device transfer; exported codes live wherever the user sent them; six share destinations keep what they received; feed providers see IP address and standard headers and keep their own logs; no hub server copy exists to delete on request, and the policy contact stands mediaetcetera6@gmail.com | Lane 4ba, publicCopy, privacy policy | Built disclosure; deletion reach ends at the device |
| 12 | Disclosure and catalog | Privacy copy says no account, no cloud sync, export codes bearer-equivalent, Auto Backup to the user's own Google account; the host-ready policy names delete, reset, clear storage and uninstall as the deletion path; the Lane 4ai packet answers account creation No, account deletion not applicable, data-deletion request no server copy; catalog 51 catalogued and 50 visible, shell 15,346 bytes, live short still 118, hosting still pending | publicCopy, privacy-policy.html, Lane 4ai packet | Drafted exact; nothing hosted or entered |

## The Play account test, applied exact

Play defines an app account as a unique user identity
serving the user across applications or devices, generally
with an authentication mechanism such as password, phone
OTP, 2FA, biometric or SSO, and account creation counts
whether sign-up completes in the app or the app directs
the user to an outside flow; offering creation anywhere
triggers the duty even where other features work without
an account. The visible hub fails every element of that
test on purpose: a local profile is a name and a save slot
on one device, created and operated offline, with no
credential, no server record and no cross-device identity
except a save code the user personally carries, and Play
states accounts created and operated offline are not app
accounts and do not fall within policy scope. The daily
login streak is a calendar reward, never a sign-in, and
the word profile in the UI is the one reviewer-misread
surface, answered by the create-profile copy itself:
local only, no server account, password or cloud sync.
All developers must still complete the Data deletion
questions in the Data safety form, so the no-account
answer is a declaration owed, never a form skipped; the
in-app deletion path plus functional web deletion resource
duties attach only if account creation is enabled, and no
deletion URL is owed by this build shape. That shape is
load-bearing: Rewards code already carries Google and
magic-link sign-in seams and a deleteAccount client call,
flag-hidden, stores unavailable, API unconfigured and no
UI caller, so switching Rewards on with accounts flips
this packet whole, in-app path, web resource, associated
data deletion, retention disclosure and Data safety
answers together, before that build ships, never after.

## Deletion roads, file by file

Deletion here is a matrix, never one button. Main save:
profile delete and reset rewrite it, clearSave would
delete it but no user can reach clearSave, and OS clear
storage or uninstall removes it. Rotating backup: delete
and reset purge it forward to the new save so the old
progress cannot resurrect locally, and a failed purge
deletes the backup instead of retaining the pre-delete
copy. Pre-import recovery: profile delete deletes it,
reset deliberately preserves it as the undo the reset
copy names, confirming an import replaces it, and
restoring swaps it with the standing save. Quarantine
slots: preserved untouched through delete, reset, import
and restore, replaced only by a newer corruption of the
same source, removed only by the unreachable clearSave or
the OS roads, retention still Aerick's four undecided
calls. Settings, commerce history, last-good prints and
the rewards ledger have no in-app file deletion at all:
toggles flip, cart clears, orders cancel or expire into
history, prints expire by age, and the ledger waits
flag-hidden. The only-profile rule is the sharpest edge:
a single-profile user who wants everything gone has no
in-app road to an empty hub, only reset to a fresh 600
start, OS clear storage, or uninstall, and the privacy
policy already names those OS roads plain. Any erase-all
door built later must name all ten files, the memory
fallback copies, the confirm gate, the export-first
warning and the backup-dataset resurrection limit in one
change set, because wiring clearSave alone would delete
five files, strand five neighbours and call it done.

## Export roads, scope exact

Export is a save code, never a data download. It carries
every local profile snapshot in one plain-text envelope
and excludes settings, shop cart and orders, and rewards
state by name, so a user moving phones keeps progress and
loses device switches, cart, order history and any hidden
ledger standing, exactly as the card states before the
tap. The checksum proves the code was not corrupted or
cut short; it encrypts nothing, signs nothing and binds
nobody, so anyone holding the code can import the
progress and the code is bearer-equivalent until the user
deletes every copy they sent. The share sheet is the only
outbound road plus selectable on-screen text for manual
copy: no file export, no clipboard API, no downloads
folder, no email-to-self flow stands, and React Native
states the Android share promise always resolves
sharedAction, so the app can never claim delivery, only
that the sheet opened and the user chose. Import is the
mirror with a preview, a version ceiling and a recovery
copy preserved first, and its legacy raw-payload rescue
means an old save file pasted as text still lands, a
kindness that also accepts any hand-built object carrying
a known key and sane known fields. A wider export, file
format, encryption, per-profile export or neighbour
inclusion is a product pick below, never a silent widening
of a code users already treat as private progress.

## Requests, retention and external copies

No server copy exists, so a deletion request to Aerick
can delete nothing the user cannot delete faster on the
device; the honest answer is the policy path, delete or
reset a profile, clear app storage, or uninstall, plus
the copies outside hub reach named exact. Auto Backup and
device-transfer datasets live in the user's own Google
account under Google terms while allowBackup true stands
undecided, and a pre-delete dataset restored on a new
device resurrects the deleted profile whole, quarantine
included, against the retention calls still open. Exported
codes and share destinations are the user's copies, not
recallable by the hub. Feed providers and tapped sites
keep IP and header logs under their own policies; the
hub receives none of it and cannot delete it for anyone.
Retention inside the app is therefore short and named:
saves until delete, reset, clear or uninstall; recovery
until replaced, swapped, profile-deleted or OS-removed;
quarantine until same-source replacement or OS removal
with no age timer; order history with no delete road;
last-good prints until their age bound drops them. Play
Data safety counts collection as transmission off device
and sharing as transfer to a third party, with on-device
processing and user-initiated expected transfers outside
the declaration, and asks whether users can request
deletion of their data; the Lane 4ai answer, no server
copy, local controls in the user's hands, must match the
hosted policy and the actual AAB at submission or not be
entered at all, re-verified in one change set with the
allowBackup pick.

## Risk rows exact, ten

| # | Risk | Evidence exact | Standing |
| --- | --- | --- | --- |
| 1 | Reviewer misreads local profiles, daily login or hidden Rewards sign-in code as account creation | Census rows 1 and 12, offline-account scope above | Gap named: wording and declaration picks held below |
| 2 | Single-profile user has no in-app erase-all road; only profile cannot be deleted | Census rows 7 and 10 | Gap named: erase-all pick held below |
| 3 | clearSave wired naively deletes five files, strands five neighbours, claims full deletion | Census row 10, ten-file inventory row 3 | Proposed: ten-file erase spec below |
| 4 | Reset preserves recovery old progress while delete destroys it; expectation splits | Census rows 7 and 8 | Gap named: asymmetry copy or parity pick below |
| 5 | Quarantine survives every in-app deletion road with retention undecided | Census rows 7, 8 and 10, Lane 4am calls open | Gated: retention enactment stays Aerick's |
| 6 | Settings, order history, last-good and rewards ledger have no in-app deletion | Census row 9 | Gap named: neighbour delete picks below |
| 7 | Export read as full data portability while neighbours are excluded and code is plain bearer text | Census rows 5 and 6 | Built disclosure; scope and protection picks below |
| 8 | Deleted profile resurrects from pre-delete backup dataset or shared export code | Census row 11, Lane 4ba deletion resurrection | Gated: allowBackup and copy picks move together |
| 9 | Data safety deletion answer, hosted policy and manifest drift apart | Census rows 2, 11 and 12, hosting pending | Gated: one change set against the AAB |
| 10 | Rewards switch-on enables accounts without in-app plus web deletion roads ready | Census row 1, deleteAccount seam unreachable | Gated: packet reopens before any switch-on build |

## Device and CI checks exact, ten, none run this lane

Run on the rebuilt build only, never the stale APK; a
check not run proves nothing, and every frame names
device, build version, versionCode, Android version and
save standing exact. Deletion checks destroy data, so the
save code is exported first and the test device is never
Aerick's only copy.
1. CI source grep gate: no sign-up or credential surface
in the visible build, MAX_PROFILES 5, clearSave caller
count zero outside storage, deleteAccount caller count
zero, six Share.share sites, ten named files, catalog 51
and 50, until a deletion or export lane lands and re-pins
this census in the same change set.
2. Profile delete pass: two profiles seeded, delete one
with confirm on and off, read main, rotating backup and
recovery standing exact, quarantine untouched, other
profile untouched.
3. Only-profile pass: delete refused exact, reset lands
fresh 600, recovery and quarantine standing read exact
either way.
4. Export pass: code shared to a named destination and
copied by hand from selectable text, contents line
matched against the payload, neighbours absent exact,
dismissed sheet claims no delivery.
5. Import pass: valid code previews then overwrites with
recovery preserved, corrupted checksum refused, future
saveVersion refused, legacy raw payload standing named.
6. Partial deletion pass: perk delete, cart clear, order
cancel and expire into history, ENET cancel into ledger,
each file read back exact.
7. OS road pass: clear app storage, relaunch to fresh
standing, all ten files absent; uninstall and reinstall
with backup off, same read; archive standing named apart
if the device offers it.
8. Resurrection pass: delete a profile, restore from a
pre-delete backup dataset and from a shared export code,
read whether the profile returns and name the standing
exact either way.
9. Disclosure pass: privacy card, hosted policy when it
lands, Data safety draft and manifest read side by side,
account, deletion, export and backup answers matching
word for word in meaning.
10. Hermes S49 on the rebuilt build: profile delete and
reset wording, save card export and recovery standing,
privacy lines, cart and order history, catalog doors and
Rewards absence read exact; frame columns stay blank
until the device run fills them.

## Evidence log exact, twelve rows, all empty

| # | Evidence | Date | Read back exact | Standing |
| --- | --- | --- | --- | --- |
| 1 | CI grep gate census match read |  |  | Empty |
| 2 | Profile delete file standing read |  |  | Empty |
| 3 | Only-profile refusal and reset read |  |  | Empty |
| 4 | Export contents and dismissal read |  |  | Empty |
| 5 | Import verify and recovery read |  |  | Empty |
| 6 | Partial deletion neighbours read |  |  | Empty |
| 7 | Clear storage and uninstall ten-file read |  |  | Empty |
| 8 | Backup and code resurrection read |  |  | Empty |
| 9 | Policy, Data safety and manifest match read |  |  | Empty |
| 10 | Account-creation declaration read |  |  | Empty |
| 11 | Hermes S49 columns filled |  |  | Empty |
| 12 | Deletion and export picks landed in one change set |  |  | Empty |

## Copyable pick lines held, sixteen, none pre-selected

Account stance: [AERICK: declare no account creation, build accounts with both deletion roads, or hold]
Profile wording: [AERICK: keep local profile, rename to save slot exact, strengthen no-account copy exact, or hold]
Erase all: [AERICK: ten-file in-app erase door, OS roads only named louder, none, or hold]
Only profile: [AERICK: deletable into fresh start, keep refusal, erase-all covers it, or hold]
Reset recovery: [AERICK: preserve as undo, delete like profile delete, ask at reset, or hold]
Quarantine: [AERICK: answer Lane 4am four calls exact, keep preserved, or hold]
Neighbours: [AERICK: settings, commerce, last-good and rewards delete doors each exact, or hold]
Order history: [AERICK: delete record door, keep history forever, age bound exact, or hold]
Settings reset: [AERICK: reset switches door, toggles only, or hold]
Export scope: [AERICK: save only, add neighbours exact, per-profile export, or hold]
Export format: [AERICK: text code only, file export road exact, clipboard road exact, or hold]
Export protection: [AERICK: plain bearer named, passphrase encryption exact, signed code exact, or hold]
Deletion page: [AERICK: none owed no-account, optional data-deletion web page exact, or hold]
Data safety deletion: [AERICK: no server copy wording exact, request mechanism claimed exact, or hold]
Rewards future: [AERICK: packet reopens before switch-on, accounts never, or hold]
Promotion: [AERICK: packet gates upload, advisory only, or hold]

## Built, proposed, gated

Built: this packet, twelve guards, README top section,
checklist built and decide entries, bundle audit zero
bundle bytes with C1 to C5 uncut, next-cuts note, Hermes
S49. The profile delete, reset, export, import, partial
deletion and disclosure roads themselves stand built from
earlier lanes and are audited here, not rebuilt.
Proposed: an erase-all ten-file door, only-profile and
reset-recovery parity, neighbour deletion doors, wider or
protected export, an optional data-deletion web page, and
account-stance wording, each held above for Aerick.
Gated: deletion enactment, copy change, privacy hosting,
Play Console entry, domain and DNS, account creation,
Rewards switch-on, allowBackup flip, retention enactment,
device and emulator runs, every pick line, publish.
Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED,
catalog 51 catalogued and 50 visible, live short still
118.
