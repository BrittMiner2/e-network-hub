# Data migration and version-upgrade readiness audit packet (Jan 1, 2027; Lane 4bk, 1.1.7 source, not published)

Scope: what happens to every byte this hub already
holds when the app version moves, measured in source
before any upgrade claim. Shell (App.tsx, 15,346
bytes) and Rewards untouched, flag-hidden. Version
1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog
51/50. Settings and preferences stand partly covered
by Lane 4ae and error copy by Lane 4bf plus the
offline stale-copy audit, so this packet takes the
uncovered road, data migration and version upgrade.
Every Lane 4ah to 4bj pick, allowBackup and the four
retention calls still pending, none pre-selected.
No publish, Console, hosting, account, spend, build,
device run, WebP swap, rewards decision, copy change,
backup flip, signing move, version bump, dependency
install, config change or migration enactment.

Official sources, read Jan 1, 2027: Android
Developers, https://developer.android.com/guide/topics/data/autobackup
https://developer.android.com/training/data-storage/app-specific
Expo, https://docs.expo.dev/versions/latest/sdk/filesystem/
https://docs.expo.dev/versions/latest/config/app/
Google Play Console Help, answer/9842757
Static census only; no upgrade, downgrade, restore
or migration result exists.
Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Version identity exact. 1.1.7 and versionCode 9
stand in package.json, app.json, gradle, the CI
gate and the More About line, guard-pinned to agree;
the 1.1.8 checklist holds the bump as one change set,
READY, NOT BUMPED, so no half-bumped tree ships.
2. Save envelope version exact. Export codes carry
app com.thenetwork.hub, SAVE_VERSION 1, exportedAt,
SHA-256 checksum and payload; import refuses a
saveVersion above 1 with update-first wording, and
accepts 1 and below, so a version 0 or negative
envelope is not refused by the ceiling check alone.
3. Legacy raw rescue exact. A raw save payload with
no envelope imports as legacy when one of eight
legacy keys stands, points, owned, deck, xp, inv,
bank, login or dungeon; shape checks still run, and
the standing save is preserved before overwrite.
4. On-device save unversioned exact. The main save
file carries no version field at all; loadSave
accepts any JSON object, so migration on device is
repair and normalize, never a versioned step chain.
Zero schema, downgrade or rollback term stands in
App.tsx plus src.
5. Repair exact. repairSave clamps 12 numeric
fields, drops malformed entries from 17 record
fields, dedupes 12 array fields, caps points at
10,000,000, trims deck to 30, keeps unknown keys
for forward compatibility and reports every repair
in plain words instead of resetting silent.
6. Normalize web exact. Nineteen exported normalize
functions fill absent fields from defaults on load,
settings, commerce, profiles, games, perks, ENET,
E Rainbow, PvP, coach and rewards among them; an
old save missing a new field wakes with the default,
never a crash, and extraSaveKeys carries the 71-key
known set's unknown neighbours through autosave.
7. Named migrations exact. Three migrat sites stand
in source: pre-reset claimedGoals plain ids pin to
the current period on load, a legacy flat save with
no registry becomes Player 1 holding that save, and
legacy pre-import recovery copies read with derived
metadata and rewrite as envelopes on next import.
8. Neighbour files exact. Ten document files ride
one directory; settings normalize four switches and
onboarding capped at 32, commerce drops unknown
items and malformed orders, last-good board and
news refuse any version but 1 and any age past 7
days or 72 hours, rewards normalize behind the flag.
9. Codec versions exact. Six exported version
constants stand at 1, save, recovery envelope,
last-good board, last-good news, PvP snapshot and
watchlist proof, plus perks consent house-lane-v1;
PvP snapshot import refuses newer with update-first
wording, quest proof refuses any version but 1.
10. Autosave overwrite exact. The first autosave
after an upgrade rewrites the main save in the new
shape and rotates the pre-upgrade save into the one
rotating backup; the next autosave rotates again,
so the pre-upgrade copy survives exactly one write.
No pre-upgrade snapshot door stands.
11. Backup and transfer exact. allowBackup true
with no rules file carries all ten files to Auto
Backup and device transfer, Lane 4ba standing; a
restored older dataset lands in a newer app and
meets the same repair and normalize web, and a
newer dataset restored into an older app meets no
version gate on device at all.
12. Rewards hidden exact. Rewards state normalizes
and its session parses strict, but the tab stands
flag-hidden, zero Rewards fetch fires in the
Play-default build, and no rewards decision rides
on this packet. Catalog 51/50, C1 to C5 uncut.

## Risk rows

| # | Risk | Standing |
| 1 | Unversioned main save, no step chain | Repair and normalize only, zero schema |
| 2 | Pre-upgrade copy rotated away | One rotating backup, gone after second write |
| 3 | Newer data in older app ungated | Envelope refuses, on-device file does not |
| 4 | Version 0 envelope accepted | Ceiling check refuses above 1 only |
| 5 | Unknown keys dropped by a future field | extraSaveKeys carries them today, unpinned |
| 6 | Default fill masks a renamed field | Absent wakes default, old value orphaned |
| 7 | Repair clamps real progress | Points cap 10,000,000, deck trim 30, reported |
| 8 | Restored old dataset meets new shape | Same repair web, no restore test exists |
| 9 | Profile registry cap drops profiles | Normalize keeps first 5, rest silent |
| 10 | Half-bumped version identity | Checklist one change set, guards pin agreement |

## Device and upgrade checks exact, ten, none run this lane

1. Upgrade drill: 1.1.7 save, install bumped build
over it, progress, profiles and settings exact.
2. Downgrade drill: newer save under older build,
standing recorded, no silent reset.
3. Legacy import drill: raw payload and version 1
envelope import, standing save preserved first.
4. Newer envelope drill: saveVersion 2 code refused
update-first, standing save untouched.
5. Repair drill: corrupt numeric, record and array
fields load clamped, repair note exact.
6. Unknown-key drill: future key rides load and
autosave, still present after relaunch.
7. Rotation drill: pre-upgrade copy in backup after
first autosave, replaced after second, recorded.
8. Restore drill: Auto Backup dataset from older
version lands, boards stale, save repaired exact.
9. Neighbour drill: settings, commerce, last-good
and rewards files from older version normalize.
10. Rewards absence: no fetch fires default build.

## Evidence log

| # | Evidence | Standing |
| 1 | Upgrade over standing save | Empty |
| 2 | Downgrade standing | Empty |
| 3 | Legacy import | Empty |
| 4 | Newer envelope refusal | Empty |
| 5 | Repair note read | Empty |
| 6 | Unknown-key survival | Empty |
| 7 | Backup rotation count | Empty |
| 8 | Restored old dataset | Empty |
| 9 | Neighbour normalize | Empty |
| 10 | Rewards absence | Empty |
| 11 | Version identity agreement | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Save version field: [stamp main save / envelope only / undecided]
Migration chain: [step chain named / repair stands / undecided]
Pre-upgrade snapshot: [snapshot door / rotation stands / undecided]
Downgrade gate: [refuse newer data / ungated stands / undecided]
Version floor: [refuse below 1 / ceiling only / undecided]
Unknown keys: [pin carry-through / stands / undecided]
Field rename road: [alias map / default fill / undecided]
Repair caps: [caps stand / retune / undecided]
Profile cap overflow: [warn past 5 / silent stands / undecided]
Restore test gate: [restore pass each build / spot / undecided]
Upgrade copy: [what-changed note / silent / undecided]
Codec versions: [one registry / per-codec stands / undecided]
Consent version: [re-consent on bump / stands / undecided]
Last-good version: [migrate board / refuse stands / undecided]
Bump rehearsal: [rehearse 1.1.8 bump / checklist only / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk
rows, ten checks, twelve empty evidence rows,
sixteen pick lines, Hermes S58, bundle and next-cut
lines at zero bundle bytes, twelve logic guards.
Proposed: every migration road held as picks.
Gated: publish, Console, hosting, account, spend,
build, device run, WebP swap, rewards decision,
copy change, backup flip, signing move, version
bump, dependency install, config change and
migration enactment, each Aerick's call. Catalog
51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes
S58 verifies upgrade over standing save, downgrade
standing, legacy import, newer refusal, repair note,
unknown-key survival and Rewards absence on the
rebuilt build. Nothing enacted.
