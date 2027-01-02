# Corrupt-save quarantine retention policy (Lane 3ao, 3ap metadata, 3aq size, 3ar count, 2027-01-01)

Status: BUILT as bounded preservation plus exact reads and age,
total-size and count review alerts. Retention duration, any count
bound, any deletion door and any profile-delete purge are
PROPOSED only, no defaults chosen, and gated on Aerick's decision
in the packet and reply sheet below. Nothing here publishes,
spends, signs, creates a BotFather bot, moves points, or lets AI
play.

## What stands built

Hub (this app, on device only):

- When the main save or its rotating backup corrupts, recovery
  quarantines the corrupt text before healing or overwriting
  anything. One bounded slot per source, two slots total:
  `e-network-save.corrupt-main.txt` and
  `e-network-save.corrupt-backup.txt`, each holding a one-line JSON
  meta header plus at most 1,048,576 characters of corrupt text.
  Longer corrupt text is truncated at that bound and the meta says
  so with exact original and stored character counts.
- A missing main save with a valid backup now restores the backup,
  the same as a corrupt main does.
- Autosave never rotates a corrupt main over the good backup; it
  quarantines the corrupt main and leaves the backup standing.
- The save card reads the quarantine exact: source, quarantine
  date, stored and original character counts against the bound.
  The corrupt text itself is never shown, exported, or restored
  from the card.
- The next import preserves the quarantined copy untouched, and
  the confirm-import readiness label and the import-complete
  message both say so exact when a copy stands. Restores, resets,
  autosaves and profile deletes preserve it too.
- A slot is replaced only by a newer corruption of the same
  source. The only removals in code are that same-source
  replacement, an explicit full clear (`clearSave`, no UI door
  today), and uninstalling the app. Age alone never deletes one.

Discord E School bot (server side, beside `state.json`):

- Corrupt state copies stay quarantined as
  `state.json.corrupt-<stamp>` and `state.json.bak.corrupt-<stamp>`,
  never overwritten and never auto-deleted (Lane 3an).
- Lane 3ao adds the read-only age alert: `watchdog.sh
  quarantine-health`, and the same line inside every `watchdog.sh
  health` report. The threshold is exact: ALERT when the oldest
  quarantined copy reaches 604,800 seconds (exactly 7 days,
  `ESCHOOL_QUARANTINE_MAX_AGE` overrides), one second under does
  not alert. Age is measured from the UTC filename stamp, with
  file mtime only as a named fallback. The probe reads names and
  timestamps only, never contents, and deletes nothing. An alert
  never makes health fail and never triggers a restart.
- Lane 3ap adds the exact metadata read: `watchdog.sh
  quarantine-metadata` lists each copy by name, source (main or
  backup), filename stamp, age and size in bytes, plus the total.
  Names, stamps and sizes only; contents are never opened, shown
  or shared, and the read deletes nothing.
- Lane 3aq adds the total-size alert beside the age alert, in both
  quarantine-health (and the health line) and quarantine-metadata:
  ALERT when the summed quarantined size reaches 1,048,576 bytes
  (exactly 1 MiB, `ESCHOOL_QUARANTINE_MAX_TOTAL_BYTES` overrides),
  one byte under does not alert. Stat only, contents never opened,
  nothing deleted, alert never fails health or restarts the bot.
- Lane 3ar adds the count alert beside both, in both doors and the
  health line: ALERT when the quarantined copy count reaches
  10 copies (`ESCHOOL_QUARANTINE_MAX_COUNT` overrides), 9 copies
  does not alert, no copies never alerts, independent of the
  604,800s age and 1,048,576-byte size alerts. Names only,
  contents never opened, nothing deleted or moved, alert never
  fails health or restarts the bot; human review only, not a
  count bound. Discord-only, exact: the Hub quarantine above is
  already bounded at two slots total (one per source) with an
  exact save-card read, so a 10-copy count threshold can never
  fire on the Hub and has no clean parity; Hub code, including
  the App.tsx shell, is untouched by this lane.

Hub pre-import recovery metadata (Lane 3ap):

- The named pre-import recovery copy now stands in an exact
  metadata envelope: preserved timestamp, profile names, exact
  counts (profiles, E Points, collection, deck, wallet watch,
  perk and ENET counts) and a SHA-256 checksum over the payload,
  verified exact on every read. Stored names or counts that
  disagree with the payload reject the copy untouched.
- Legacy recovery copies written as the raw save still read
  (backward compatible): metadata is derived, the preserved
  timestamp reads unstated, and the next import or restore
  rewrites the standing copy in the envelope.
- The save card speaks the metadata exact in its note and in the
  restore readiness label; the raw save text is never shown.
- Lane 3aq adds the preserved-age exact read on that card and
  label: whole seconds floored from the preserved timestamp to
  the read moment; a future preserved timestamp (clock skew)
  reads age 0 seconds exact, never negative; legacy copies and
  an empty or unparseable timestamp read preserved age unstated,
  never a guessed age. Computing age is read-only.

## Retention: Aerick's decision, not yet made

No retention duration has been chosen, so none is enforced. Until
Aerick decides otherwise:

- Hub quarantine copies are retained indefinitely inside the
  two-slot bound above, subject only to same-source replacement,
  explicit full clear, and uninstall.
- Discord quarantine copies are retained indefinitely; the 7-day,
  1 MiB total-size and 10-copy count alerts are human-review
  prompts, not deletion timers or bounds. The count is unbounded
  on the Discord side until Aerick sets a bound.
- Quarantined text can contain whatever the save or state held
  (profiles, progress, public wallet watch addresses, perk
  buckets, ENET intents, player records). Treat a quarantined copy
  as private save data: never share the raw text, never paste it
  into a post or chat.

## Proposed, gated on Aerick's decision

Four calls, same order and same letters as the decision packet
([RETENTION_DECISION_PACKET.md](../../e-school-bot/RETENTION_DECISION_PACKET.md))
and reply sheet
([RETENTION_REPLY_SHEET.md](../../e-school-bot/RETENTION_REPLY_SHEET.md)).
No default is pre-filled; a blank call stays undecided and
unbuilt, and silence leaves each surface as today.

1. Call 1, duration and action per surface, Hub and Discord
   split, A-D each: A keep indefinite, alerts only; B fixed
   window (for example 30, 90, or 365 days), then escalate only;
   C fixed window, then archive; D fixed window, then
   auto-delete. Nothing auto-deleted today under any alert.
2. Call 2, Discord count bound and manual deletion procedure,
   A-D: A no bound, manual deletion only on named copies; B soft
   bound, stop and escalate, nothing auto-deletes; C hard bound
   with oldest-first auto-delete; D hard bound that refuses new
   quarantine. The Lane 3ar 10-copy alert threshold is a review
   prompt, not a bound and not a deletion timer. The manual
   procedure verifies live state and backup healthy first, lists
   exact copies from metadata only with contents never opened,
   deletes only the named ones with no wildcard sweep, re-reads
   health and metadata, and logs date, names, sizes and approver.
   No auto-delete is proposed without Aerick's explicit rule.
3. Call 3, Hub quarantine door, A-E, each door its own yes:
   A no door, keep meta only; B inspect meta door, never the
   corrupt text; C export door for one named slot; D delete door
   for one named slot or both; E full-clear door surfacing
   `clearSave`. Each built door needs exact readiness wording
   before the tap. Not built.
4. Call 4, profile delete purges Hub quarantine, A-D: A no, keep
   preserve (today's built behavior, not a chosen default);
   B yes, purge both slots on any profile delete; C ask at
   delete time, with the unarmed state named; D purge only when
   the deleted profile is the last profile. Today it preserves
   the quarantine and says so exact, because the corrupt copy
   can hold every profile, not only the deleted one.

## Neighbours held unchanged

Settings, commerce, rewards, and league health are untouched.
Save-door words stay unaliased on Discord (196 commands in help).
Telegram is untouched and BotFather creation stays Aerick's
hands-on gate. The running Discord bot was not restarted for this
lane; it imports fresh each poll.

## Lane 4am guard reconciliation, Hermes S34 (2027-01-01)

The drift was in the guard, not this policy: the Lane 3ao exact-string
check still expected the earlier one-line status wording after this
doc expanded to name the count bound and profile-delete purge beside
duration and deletion door, all PROPOSED only, no defaults chosen.
Lane 3aw fixed that stale check to the current gated wording; Lane 4am
verified it exact and made no duplicate guard or policy edit. Hub
logic then read 1,490 PASS, 0 FAIL, typecheck clean, before the Lane
4am guards landed.

Standing exact, unchanged by this lane: Discord review prompts ALERT
at 604,800 seconds age, 1,048,576 bytes total size and 10 copies
count; prompts only, not bounds and not deletion timers, contents
never opened, nothing auto-deleted. Hub quarantine stays two slots
total, at most 1,048,576 characters per slot, preserved through
import, autosave, restore, reset and profile delete, removed only by
same-source replacement, explicit full clear or uninstall. The four
calls above stay undecided: Call 1 duration and action per surface,
Call 2 Discord count bound and manual procedure, Call 3 Hub door,
Call 4 profile-delete purge. No default is pre-filled; a blank call
stays undecided and unbuilt, and silence leaves each surface as today.
Decision packet and reply sheet stand at
../../e-school-bot/RETENTION_DECISION_PACKET.md and
../../e-school-bot/RETENTION_REPLY_SHEET.md.

Bundle audit prices Lane 4am at zero bundle bytes, guards and docs
only, C1 to C5 uncut. Hermes S1 to S34 runs on the rebuilt build; S34
verifies the E School save-card quarantine meta line, confirm-import
preserve wording and profile-delete preserve wording, with Rewards
absent, on the rebuilt build. No retention duration, count bound,
deletion door or purge is enacted here; every call stays Aerick-gated.
