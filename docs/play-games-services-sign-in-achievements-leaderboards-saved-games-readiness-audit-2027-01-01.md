# Play Games Services sign-in, achievements, leaderboards and saved games readiness audit packet (Jan 1, 2027; Lane 4e2, 1.1.7 source, not published)

Scope: Google Play Games Services whole as one family, SDK
dependency, games app ID and OAuth credential needs, automatic
versus explicit sign-in, achievements, leaderboards, saved
games snapshots and conflict resolution, events and quests,
player stats, friends and social graph, anti-cheat and
server-side verification beside Play Integrity, privacy and
Data Safety deltas, account deletion interplay, offline
behavior, Finder doors, deep-link parse behavior and spoken
labels naming Play Games states, measured in source before any
Console, account, dependency, native, spend or device claim.
Shell (App.tsx, 15,346 bytes) and Rewards untouched,
flag-hidden and absent from every draft. Version 1.1.7
(versionCode 9), READY, NOT BUMPED. Catalog 51 catalogued and
50 visible (Rewards flag-hidden). Prior check exact: docs
holds accounts authentication session cloud-sync (Lane 4c0),
multiplayer PvP leaderboards social (Lane 4c1), Play Integrity
attestation anti-tamper anti-cheat (Lane 4c6), privacy Data
Safety, account data-deletion export, backup restore data
transfer, biometric Credential Manager passkey, and Play Core
updates review split asset (Lane 4e1), but no prior packet
takes Play Games Services whole, so this packet takes that
family and cross-references those lanes, never redoing local
PvP, Rewards auth or Integrity seams. Every Lane 4ah to 4e1
pick, allowBackup itself and the four retention calls still
pending, none pre-selected. Baseline first: staging
tmp/hub-4e1 at 235 files hash-matched against the main tree
with zero clobbered files to restore,
tmp/hub-4e1-recovery.zip test-clean at 273 entries,
6,049,712 bytes,
SHA-256 0fde9a561e70cb66c5416a9d4b3700ecc37490a7811926cbc9695511b4ac1a6d,
the e-network-hub-ci-verify copy hash-matched to the same
digest, logic 2,240 PASS enumerated and rewards 31 plus 8
re-enumerated, typecheck clean, Hermes S1 to S95, before this
packet. Restore check first in the exec-created writer, and
restore-check, write and verify ran as one act. No publish,
Console entry, games project creation, OAuth client creation,
fingerprint registration, tester addition, dependency install,
native module, config, manifest, gradle, resource, string,
copy, asset, behavior, account, sign-in, achievement,
leaderboard, saved-game, event, stats, friends, anti-cheat,
privacy, deletion, retention, allowBackup, signing or version
change in this lane. This packet audits readiness and holds
every move for Aerick.

Official sources, read Jan 1, 2027: Android Developers,
Google Play Games Services overview,
https://developer.android.com/games/pgs/overview
Android Developers, Set up Google Play Games Services,
https://developer.android.com/games/pgs/console/setup
Android Developers, Cloud save,
https://developer.android.com/games/pgs/savedgames?auto_signin=false
Google Play Help, Play Games profile privacy and other
settings,
https://support.google.com/googleplay/answer/3129346?hl=en-GB
Re-read them against the actual build, the Play Console
project in hand and the device in hand before any Play Games
call; the platform wording that day governs over this packet,
and no deadline, quota, limit or rule stands here that a
source above does not state. Setup source facts used: a game
project and linked credentials in Play Console, an OAuth 2.0
client ID to authenticate and authorize calls, scopes
including games and games_lite, testers before publication,
and the numeric application (project) ID referenced from the
Android manifest. Cloud-save source facts used: Saved Games
is one cloud-save road among others, a saved game is an
unstructured binary blob plus structured metadata, and a
conflict-resolution policy must cover multiple accounts and
local-versus-cloud state, with guest progress never silently
overwritten. Privacy source facts used: a Play Games profile
shows play stats, progress and achievements across devices,
and Google may receive from participating developers
achievements, leaderboard rankings, events and saved progress.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: code rows
count case-insensitive whole-word occurrences across App.tsx,
index.ts and src unless a substring count is named; native
rows read the manifest (2,753 bytes), settings.gradle, both
app gradle files and both Kotlin files whole; config rows
read app.json, eas.json and package.json parsed whole. A zero
means the term stands nowhere in that read set, never a guess
about a merged build, because no build ran this lane.

1. Package and version exact: com.thenetwork.hub, 1.1.7,
versionCode 9, five runtime dependencies (expo ~58.1.4,
expo-file-system, expo-status-bar, react 19.3.0,
react-native 0.88.2), eas production autoIncrement true and
submit production empty; no Play track, games project or
tester value stands in tree, so every Play Games flow today
would meet an app Play has never served.
2. Play Games SDK dependency zero: PlayGames, GamesServices,
play-games, com.google.android.gms.games, GamesSignInClient,
PlayGamesSdk, AchievementsClient, LeaderboardsClient,
SnapshotsClient, EventsClient, PlayersClient,
PlayerStatsClient and GamesMetadataClient each count 0
whole-word and 0 substring across code, manifest and gradle;
no play-services-games coordinate in android/app/build.gradle,
no games term in app.json or eas.json, package.json games
hits are test:logic source paths only, and the root gradle
already lists google() twice, the repository such a library
would ship from. The one play games substring hit is
pass-and-play games in the local PvP record row, never the
platform.
3. Games app ID, OAuth and fingerprint absence exact: no
com.google.android.gms.games.APP_ID meta-data, no games
project ID string resource, no OAuth client ID, no SHA-1 or
fingerprint value in manifest, gradle, config or code; the
manifest carries only internet and vibrate live, two removed
legacy storage permissions, four expo updates meta-data rows,
allowBackup true, one exported singleTask portrait activity
and the enetworkhub scheme filter. A future road needs, in
order, a Play Console games project, Android OAuth credential
bound to package plus each signing SHA-1 (debug, upload and
Play app signing are different fingerprints), a web or game
server credential only if server-side verification is picked,
testers, then the manifest app ID; none stands here, and no
fingerprint may be invented from a debug build.
4. Sign-in absence exact, false positives named: sign-in
counts 19, every hit in RewardsScreen, rewardsAuth or
rewardsClient (flag-hidden E Play Rewards Google and magic
link seams, gated on secure storage); sign counts 64 as
wallet signing, coach sign and Rewards copy; signin substring
counts 30, all inside signing; signed in counts 18, all
Rewards session copy. No automatic sign-in on launch, no
explicit Play Games button, no isAuthenticated check, no
player ID read and no sign-out road stands in the visible
app, whose hero copy says no account and progress stays on
this device. Automatic-versus-explicit is therefore an
unmade pick, not a behavior to describe.
5. Local achievements exact, mapping substrate only:
achievement counts 10, achievements 11, substring achievement
48; src/games/esc.ts defines 26 ACHIEVEMENTS with local ids
(first-catch to event tiers), metric, target, E Points reward
and title, plus 12 GOALS resetting by calendar period;
achievementStatus and achievementTier (Bronze, Silver, Gold
by target) are pure local helpers, claimAchievement claims
once ever into claimedAchievements in the local save and pays
local E Points. No Console achievement ID, no unlock,
increment or reveal call, no hidden or incremental flag and
no backfill of already-claimed local achievements exists; a
mapping table local id to Console id, reward double-pay
guard and already-earned backfill policy are all owed before
any unlock call.
6. Leaderboards absence exact, local board named:
leaderboard counts 3 (one Finder keyword row, public copy
saying leaderboards require a backend not live, and a
saveTransfer comment saying no leaderboard), leaderboards
counts 1 in that same public copy; score counts 79, scores 3,
rank 32 and ranking 1 as local score, Watchlist rank and
Finder keywords. The Weekly League Board in the achievements
Finder row is a local weekly board on this device with crowns
and standings copy, never a submitted score; no board ID, no
submitScore, no time span, collection, ordering, format or
tamper-protection setting and no score cap or sanity bound
stands anywhere.
7. Saved games absence exact, hand-carried code named: cloud
counts 13, every hit a negation (no cloud, no cloud sync,
server accounts and cloud sync need backend); sync counts 61
as streak sync, Rewards sync and async words; snapshot counts
170 and snapshots 6 as PvP opponent snapshots, profile switch
snapshots, market snapshots and period snapshots, never a
SnapshotsClient snapshot; saved counts 37, save 467 and saves
15 as the local save. The real road is hand-carried: SAVE_VERSION
1 JSON envelope with SHA-256 checksum over the payload,
export share sheet, paste, verify, preview, confirm overwrite,
pre-import recovery copy, up to 5 local profiles each with its
own progress, and a streak-sync code carried from Discord or
Telegram with preview before merge. No snapshot filename, no
metadata description, progress value, played time or cover
image, no commit or open call and no conflict policy stands.
8. Events, quests and player stats absence exact: quest
counts 223 and quests 88 as local quest chain, builder quests,
claimables and Rewards quests; event counts 56 and events 22
as weekly events, claimedEvents and UI events; stats counts 1,
a Finder keyword on the Local Profiles row; player counts 40
and players 54 as local player, PvP and profile copy. No
EventsClient increment, no Game Stats event definition, no
PlayerStats read, no session length, spend or churn signal
and no quest definition in Play Console stands; local quest
claims must never be reported as platform events without an
event taxonomy pick.
9. Friends and social graph absence exact: friend and friends
count 0 whole-word, the one friend substring hit is friendly
local fight in pvp.ts; social counts 2 (Channels Finder
keywords and a quiz answer); alliance counts 107 and guild 1
as the local faction and alliance card whose gate says online
alliance and trading need backend. No friends list load, no
consent or visibility resolution, no player profile read, no
follow, invite or compare road stands, and no social data may
be retained or used beyond a picked, consented purpose.
10. Anti-cheat and server verification absence exact: no
server auth code request, no player ID verification on a
server, no score or achievement server check, no tamper
setting and no Play Integrity token in the visible app (the
Rewards integrity seam is flag-hidden and Lane 4c6 owns that
family). Local guards are checksum only: the save checksum
catches corruption, not editing, anyone holding a save code
can import it, and local points, claims and scores are
client-trusted. Submitting any of them to a public board
without server-side verification, bounds and rate limits
would publish editable numbers as competition.
11. Privacy, Data Safety, deletion and offline standing
exact: public copy says stored on this device only, no
account, no cloud sync, no analytics upload and no
advertising ID; profiles delete locally with backup purge and
recovery deletion, quarantine retention still Aerick-held, and
an exported save code already shared cannot be recalled.
Play Games would add a Google account identity, gamer profile,
achievements, rankings, events and saved progress leaving the
device, so privacy policy, Data Safety answers, account
deletion interplay (local profile delete versus Play Games
profile and saved-game deletion, which are different acts)
and target-audience answers all change together or not at
all. Offline today is whole: local play, claims and saves
work with no network, boards fetch public data and label
stale; a Play Games road must keep guest local play whole
offline, queue or drop unlocks and scores honestly, and never
block launch on sign-in.
12. Finder, deep-link and spoken-label standing exact:
catalog 51 catalogued, 50 visible; achievements and
achievement land the achievements surface first, leaderboard,
score and rank land that same local surface, sync lands
streak-sync, stats lands profiles, quest and quests land
local quest surfaces and streak lands streak-sync, while
games, game, play games, saved games, cloud, sign-in,
leaderboards, trophy and friends land no door at all, and
sign in lands quest-passport and esc-home as plain words,
never a sign-in door. Deep links: enetworkhub://games parses
to E School as a tab alias, enetworkhub://surface/achievements
resolves surfaceId achievements with no tab, and
enetworkhub://achievements, leaderboard, sign-in, cloud and
play-games each parse null; no callback, auth return or
games route exists to hijack. Spoken labels: accessibilityLabel
occurs 529 times, achievement labels speak claimed, ready or
incomplete with reward and progress, and zero labels name a
Play Games signed-in, signed-out, syncing, conflict or
offline state, because no such state exists to speak.

## Roads held apart, never one

Sign-in identity, achievements, leaderboards, saved games,
events and stats, friends, and server verification are seven
roads with seven consent and data shapes; picking one picks
none of the others. Local achievements, the local weekly
board, local quests, streak sync and the hand-carried save
code stay the truth until a picked road replaces or mirrors
them with a named migration, and Rewards auth stays its own
flag-hidden family, never merged into a gamer identity by
assumption. Guest local play is the floor every road must
preserve.

## Risk rows exact, ten

1. Fingerprint mismatch: debug, upload and Play app signing
SHA-1 values differ; registering one and testing another
reads as broken sign-in. Evidence names which certificate
signed the tested build.
2. Silent identity change: automatic sign-in under a
different Google account than the local profile owner can
attach progress to the wrong player; multiple-account and
guest-link conflict handling is owed before first sync.
3. Double-pay achievements: local claim pays E Points once
ever; a platform unlock backfill that re-pays or re-claims
breaks the economy and the claimed set.
4. Editable scores published: checksum-only local scores on a
public board invite edited save codes to top it; bounds,
tamper settings and server verification precede any board.
5. Cloud overwrite: most-recent or highest-progress conflict
policies can silently replace richer local progress,
including a guest save with significant history; manual
choice with summaries is the safe default to pick or refuse.
6. Profile multiplicity: 5 local profiles against one gamer
identity has no mapping; switching profiles must never leak
one profile progress into another player snapshot.
7. Privacy drift: no-account and no-cloud copy, Data Safety
and deletion answers become false the day sign-in ships
without a same-change-set rewrite.
8. Offline regression: launch, claim or save blocking on
sign-in or network would break the offline-whole standing
players already have.
9. Social consent: friends data read without visibility
consent, retained too long or used for growth pressure breaks
platform rules and trust; no road stands today.
10. Rewards confusion: E Play Rewards sign-in, points and
integrity seams are a separate gated family; merging gamer
identity, E Points and payout identity by copy or code would
create claims none of the lanes made.

## Play Games checks exact, ten, none run this lane

1. Console project, credential and tester readback against
package and each SHA-1, on the actual signing certificates.
2. Automatic sign-in cold start, explicit sign-in tap,
declined, signed-out and account-switch landings on device.
3. Achievement unlock, increment, reveal and already-earned
backfill against the 26 local ids, reward paid exactly once.
4. Leaderboard submit, read, time spans and collections
against bounds, edited-save and offline-queue cases.
5. Saved-game open, commit, delete and two-device conflict
under the picked policy, guest progress never overwritten.
6. Event and stats submission against the picked taxonomy,
nothing reported that local copy does not name.
7. Friends visibility consent, decline and unavailable
landings, retention and deletion of any social data read.
8. Server-side verification of player identity, score and
achievement claims beside the Play Integrity verdict.
9. Privacy policy, Data Safety, deletion page and in-app copy
read against the shipped data flows, word by word.
10. Airplane-mode launch, play, claim, save and relaunch,
then reconnect sync with honest queued or dropped states.

## Evidence log exact, twelve rows, all empty

1. Games project and app ID readback:
2. OAuth credentials and SHA-1 set:
3. Tester list and track standing:
4. Sign-in automatic and explicit frames:
5. Achievement mapping and backfill proof:
6. Leaderboard board settings and submits:
7. Saved-game snapshot and conflict proof:
8. Events and player stats definitions:
9. Friends consent and visibility proof:
10. Server verification and Integrity interplay:
11. Privacy, Data Safety and deletion readback:
12. Offline and reconnect device proof:

## Copyable pick lines held, twenty-two, none pre-selected

Road scope: [none / achievements only / leaderboards only / saved games only / full family held]
Sign-in mode: [automatic on launch / explicit button only / automatic plus explicit fallback held]
Guest floor: [local guest whole always / sign-in required held / held]
Credential set: [debug plus upload plus Play signing / Play signing only held / held]
Server credential: [none / web client for verification held / held]
Achievement mapping: [all 26 mapped / subset held / local only]
Achievement backfill: [unlock already-earned silently / ask first / no backfill held]
Achievement reward: [local E Points once only / platform only held / both named held]
Leaderboard boards: [none / weekly league mirrored held / score boards held]
Score bounds: [server verified bounds / client caps only held / held]
Tamper protection: [on held / off held / held]
Saved games: [none, hand-carried code stays / one snapshot held / per-profile snapshots held]
Conflict policy: [manual choice with summaries / most recent held / highest progress held]
Profile mapping: [active profile only / five snapshots held / held]
Events taxonomy: [none / quest and milestone events held / held]
Player stats: [none / Game Stats held / held]
Friends road: [none / consented friends list held / held]
Anti-cheat: [server verification plus Integrity / client only held / held]
Privacy change set: [policy plus Data Safety plus deletion together / held]
Offline queue: [queue and sync honestly / drop with copy held / held]
Finder doors: [add games and cloud doors held / keep no door / held]
Evidence owner: [device frames held / Console readback held / Aerick review held]

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten
checks, twelve empty evidence rows, twenty-two pick lines,
Hermes S96, bundle and next-cut lines at zero bundle bytes,
twelve logic guards, baseline 2,240 and rewards 31 plus 8
verified against staging tmp/hub-4e1 and the recovery zip
before the packet. Proposed: every sign-in, achievement,
leaderboard, saved-game, event, stats, friends and
verification road above, each held for Aerick with no default
pre-selected. Gated: publish, Console entry, games project,
OAuth clients, fingerprint registration, testers, dependency
install, native module, manifest app ID, achievement and
board creation, saved-games enablement, privacy and Data
Safety entry, version bump, signing and device evidence, each
its own exact gate. Version stays 1.1.7 (versionCode 9),
READY, NOT BUMPED.
