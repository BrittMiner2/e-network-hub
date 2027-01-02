# Play production rollout + staged release packet (Jan 1, 2027; Lane 4ap, 1.1.7 source, not published)

Scope: the production road after access, exact percentages, halt,
resume and rollback truth, held for Aerick's picks. No claim is
invented: no install base, crash rate, ANR rate, review, country
list, production date or prior live version stands in source, so
every one of those is a bracket or an empty log row below, never a
filled answer. Shell (App.tsx, 15,346 bytes) and Rewards modules
untouched; Rewards stays flag-hidden and absent from every draft.
Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED. Pending
picks stand exactly as filed: Lane 4ah short description (live
short still 118), Lane 4ai privacy hosting, Lane 4aj target
audience, Lane 4al store graphics, Lane 4an What's New and tester
list, Lane 4ao account facts and recruit target, allowBackup, and
the four Lane 4am retention calls undecided with no default
pre-filled. No publish, Play Console entry, account, spend, APK or
AAB, device run, WebP swap, rewards decision, copy change or
retention enactment in this lane.

Official sources, read Jan 1, 2027: Google Play Console Help,
Release app updates with staged roll-outs,
https://support.google.com/googleplay/android-developer/answer/6346149?hl=en-GB
Halting a fully rolled-out release,
https://support.google.com/googleplay/android-developer/answer/16285429
Control when app changes are reviewed and published,
https://support.google.com/googleplay/android-developer/answer/9859654?hl=fa
Monitor your app's technical quality with Android vitals,
https://support.google.com/googleplay/android-developer/answer/9844486?hl=en&authuser=4&ref_topic=7071935
Re-read them in Play Console against the actual account and
release before any percentage is entered; Console wording at
release time governs over this packet.

## Two roads, never blurred

Staged roll-outs can only be used for app updates, not when
publishing an app for the first time. That one Google rule splits
this packet in two, and the split decides where the safety lever
sits.

| # | Road | Percentage lever | Halt lever | Consequence |
| --- | --- | --- | --- | --- |
| 1 | First production release | None: rollout percentage options are unavailable for a first release, and Start rollout to production publishes to all Google Play users in the selected countries or regions | You cannot halt your first release on a track, because there is no previous release to revert to | Blast radius is set before publish by country selection and pre-launch evidence, never after |
| 2 | Later production update, staged | Aerick enters the percentage; it won't increase automatically, every increase is a manual Manage rollout, Update rollout, Confirm update | Manage rollout, Halt rollout stops new recipients; users who already received the version remain on that version | The ladder below governs this road only |
| 3 | Later production update at 100 percent | Already full; increasing an existing staged roll-out to 100 percent is not held back by managed publishing | A fully rolled-out release can be halted on any track excluding internal test tracks; the previous version becomes available to new users and anyone not using the halted version | Halting may not help much if most users already updated |
| 4 | Halted release, resume or fix | Resume to any percentage only if the existing Android App Bundle doesn't have any issues; halt and resume affects the same set of users | If the bundle has an issue, create and roll out a new release with a fixed app bundle and a higher versionCode | Resume never repairs a bad bundle, and no installed user is downgraded |

Eligibility exact: new and existing users are eligible and chosen
at random for each new release roll-out; the update may take time
to reach the full group; users won't be notified. A new staged
release started before the previous roll-out completes uses the
same group of users as the previous release, depending on the
percentage. Country targeting exact: by default staged country
availability matches the production track locations, specific
countries limit the upgrade to Play accounts in those locations,
and once a staged roll-out has started, you can't remove any
countries. If the update requires store listing changes, Google
recommends updating the listing after the release rolls out to
100 percent of users, so the listing never describes a surface a
not-yet-updated user cannot reach. During a staged roll-out,
monitor crash reports and user feedback closely; staged users can
leave public reviews.

## First production release road, proposed exact, held

Because road 1 has no percentage and no halt, its gates carry the
weight the ladder carries later:

1. Production access standing confirmed in Console under the
   Lane 4ao account-facts table; access never assumed granted.
2. Countries or regions picked by Aerick as the blast-radius
   lever: [AERICK: country list, or all production countries
   exact]. A narrow first list is a proposal, not a default.
3. Internal and, if required, closed evidence complete under
   Lanes 4an and 4ao, P0 count zero open, pre-launch report
   standing exact, declarations re-verified against the actual
   AAB, Hermes S1 to S37 run on the rebuilt build.
4. Managed publishing never promised on this road: your app must
   already be available to use managed publishing, and you can't
   use it when publishing an app for the first time.
5. Review timing planned with buffer, never promised: processing
   can take a few hours or up to seven days, or longer in
   exceptional cases, and Google recommends a buffer period of at
   least a week between submitting and going live.
6. Explicit publish approval from Aerick on the exact version,
   versionCode, countries and What's New pick, in one call.
7. First 72 hours watched as a full release, log below filled
   daily; a critical issue on this road is fix-forward only,
   because there is no previous production version to serve.

## Staged ladder for updates, proposed exact, held for Aerick

Google prescribes no percentages; the ladders below are proposals
for Aerick's pick, held not pre-selected. Recommended, held not
pre-selected: ladder B, 5, 10, 25, 50, 100.

| Ladder | Stages, percent of eligible users | Minimum hold before each increase | Fit |
| --- | --- | --- | --- |
| A cautious | 1, 5, 10, 25, 50, 100 | 24 hours at 1, 5, 10, 25 and 50 | Native, permission, save-shape or signing change in the update |
| B recommended | 5, 10, 25, 50, 100 | 24 hours at 5, 10, 25 and 50 | Ordinary feature and content update on a proven prior version |
| C fast | 20, 50, 100 | 24 hours at 20 and 50 | Small fix on a version already proven in closed testing |

Ladder rules exact, whichever ladder Aerick picks:

1. Every increase is Aerick's explicit call on the log evidence;
   the percentage won't increase automatically and no increase is
   scheduled, promised or made on a quiet inbox alone.
2. A hold is a minimum, never a deadline: 24 hours at a stage
   with no usable signal extends the hold, because Android
   vitals is updated daily and a stage read before its first
   daily update is a coverage gap, not a pass.
3. After 100 percent, watch 72 hours on the same log before the
   release is called settled; store listing changes that depend
   on the update land only after 100 percent.
4. Countries stand as picked at start; none is removed mid-roll,
   and any country addition is a separate Aerick call recorded
   in the log.
5. What's New text serves every stage unchanged; release notes
   are not held back by managed publishing, so a mid-roll notes
   edit is a publish act, never a quiet tweak.
6. Managed publishing, once the app is already available, holds
   full and staged roll-outs until Aerick publishes from the
   Publishing overview, with two named exceptions that are not
   held back: increasing an existing staged roll-out to
   100 percent, and updating the Release notes section. The
   100 percent increase is therefore treated as immediate.

## Advance, halt and resume criteria, proposed exact

Advance to the next percentage only when every line stands:

1. Minimum hold met and at least one daily Android vitals update
   covering the stage read in Console.
2. P0 count zero open and no unresolved P1 with the same root
   cause as a prior report, Lane 4an severity definitions.
3. User-perceived crash rate and ANR rate for the new version
   read exact from Console and under the halt lines below, with
   the daily-active-user denominator recorded, never a bare rate.
4. No save loss, save corruption, profile loss or export failure
   reported or reproduced.
5. Rewards tab absent, no rewards request made, no payment,
   earnings, prize or profit claim reachable in the build.
6. Privacy, Data Safety, target audience and store listing still
   match the shipped bundle exact.
7. Reviews and feedback read for the stage; a quiet inbox is
   recorded as a coverage gap with its denominator, not a pass.
8. Aerick's explicit increase call naming the exact percentage.

Halt immediately, before any further increase, when any line
trips:

1. Any P0: crash on cold start, save loss or corruption, wrong
   account or profile data shown, or a surface that cannot open.
2. User-perceived crash rate at or above 1.09 percent of daily
   users overall, or at or above 8 percent for a single device
   model, Google's bad behavior thresholds read Jan 1, 2027.
3. User-perceived ANR rate at or above 0.47 percent of daily
   active users overall, or at or above 8 percent for a single
   device model, same source and date.
4. Three or more independent reports of the same P1 root cause
   at one stage, proposed count held for Aerick's pick.
5. Rewards visible, a rewards request observed, or any payment,
   earnings, cashout, prize or profit claim reachable.
6. Privacy policy, Data Safety, permissions or target audience
   found not matching the shipped bundle.
7. Policy, security or legal notice touching the release.
8. Aerick's halt call for any reason, no evidence threshold owed.

Small-sample care exact: vitals rates ride daily active users, so
at 5 percent of a small base one crash can cross a rate line;
the halt still fires, the log records numerator and denominator,
and resume or fix-forward is decided on the cluster, never on
the rate alone. Google generally considers the last 28 days for
quality and may act sooner on a spike; this packet halts on the
stage evidence, earlier than any discoverability consequence.

Resume only when every line stands:

1. Root cause named from evidence, not guessed from the rate.
2. The existing bundle proven issue-free for the halt cause; if
   the bundle has the issue, resume is forbidden and the road is
   a new fixed release with a higher versionCode.
3. The same set of users understood: resume re-serves the halted
   group first as the percentage rises, it does not pick fresh
   users to hide the signal.
4. Log row written for the halt, the cause and the resume
   percentage before the Console act.
5. Aerick's explicit resume call naming the exact percentage.

## Rollback truth, no downgrade promised

Rollback is the word this packet refuses to misuse. Halting a
staged roll-out stops additional users receiving the version;
users who already received it remain on that version. Halting a
fully rolled-out release stops the halted version being served
and makes the previous version available to new users and anyone
not using the halted version; it does not uninstall, revert or
downgrade anyone already on the halted version, and it cannot
help a first release or a previous release with a policy
violation. The only repair that reaches installed users is
fix-forward: a new release, fixed bundle, higher versionCode,
rolled out on the ladder Aerick picks, with the same-group rule
understood if the prior roll-out never completed.

Save-shape care exact: local saves live on device, and an older
version reading a newer save is unproven in source, so no
rollback line ever promises save compatibility backward. A
fix-forward release must state its save reading exact in the log:
[AERICK: save versions read, migration, quarantine standing],
and the export-code path from Lane 4an stays the user's own
recovery door, never collected by support.

## Rollout log template, empty until evidence stands

One row per stage change and per watch day; every cell is a
bracket until Console or a report produces it.

| Row | Date, time, timezone | Road and stage percent | Version and versionCode | Countries standing | Daily active users, denominator | Crash rate and numerator | ANR rate and numerator | Reviews and feedback IDs | P0 open | P1 open | Decision and who called it |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R01 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| R02 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| R03 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| R04 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| R05 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| R06 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| R07 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| R08 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| R09 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| R10 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |

Never collect save export codes, seed phrases, private keys,
passwords, full wallet addresses, payment details, government
IDs, precise location or a minor's contact details in this log,
any feedback reply or any halt notice.

## Communication drafts, bracketed, held not sent

Internal halt note, held:
Rollout halted at [EVIDENCE: percent] on [EVIDENCE: version and
versionCode], [EVIDENCE: date, time, timezone], cause
[EVIDENCE: halt line number and cluster or report IDs].
Installed users remain on this version; no downgrade is promised.
Next road: [AERICK: resume proof, or fixed release versionCode].

User-facing fix note, held, no claim invented:
A fix is rolling out for [EVIDENCE: issue in plain words]. Update
when Google Play offers it; your local save stays on your device.
No date, percentage or install promise stands in this draft.

Resume note, held:
Rollout resumed at [AERICK: percent] after [EVIDENCE: root cause
and proof the bundle is issue-free for the halt cause], same
user group first. Watch continues on the rollout log.

## Copyable pick lines, held not pre-selected

```text
First release countries: [AERICK: country list, or all production countries exact]
First release publish: only on my explicit call naming version, versionCode, countries, What's New
Update ladder: A cautious 1, 5, 10, 25, 50, 100
Update ladder: B recommended 5, 10, 25, 50, 100
Update ladder: C fast 20, 50, 100
Recommended, held not pre-selected: ladder B with 24 hour minimum holds
Hold rule: minimum 24 hours a stage, longer with no usable signal, 72 hour watch after 100
Advance: every advance line stands and I name the exact percentage
Halt lines: P0 any, crash 1.09 overall or 8 per device, ANR 0.47 overall or 8 per device
Halt P1 repeat count: 3 same root cause at one stage, or [AERICK: count exact]
Managed publishing: on once available, or off, knowing 100 percent increase is not held
Store listing timing: dependent listing changes only after 100 percent
Resume: only with bundle proven issue-free, same group understood, my explicit percent
Fix-forward: new fixed bundle, higher versionCode, ladder re-picked, save reading stated
Rollback wording: halt stops new recipients, installed users remain, no downgrade promised
Log owner: [AERICK: who fills the rollout log each stage and watch day]
Feedback channel: [AERICK: Play reviews plus form or channel exact]
Promotion: production only on my explicit call after access is granted
```

## Built, proposed, gated counts

Built in this lane: 1 packet doc, 4 official sources read and
cited, 4 road rows splitting first release from staged updates,
7 first-release gates, 3 ladders with exact percentages and
holds, 6 ladder rules, 8 advance lines, 8 halt lines with
Google vitals thresholds exact, 5 resume lines, rollback truth
with save-shape care, 10 rollout log rows, 3 communication
drafts, 18 copyable pick lines, logic guards, README and
checklist entries, bundle and next-cuts lines, Hermes S37.
Proposed, not built: every pick line above, each ladder, the
holds, the P1 repeat count, the log itself, any country list,
track creation, percentage entry or publish. Gated, exact
(C1 to C5 uncut): C1 E School lane extraction, C2 commandDeck
catalog split, C3 Rewards bundle bytes, C4 hero WebP swap,
C5 LivePanels and components trim, each on its named Hermes
evidence; plus publish, Play Console entry, account facts,
production access, countries, spend, APK or AAB rebuild, device
smoke, Hermes S1 to S37 on the rebuilt build, short, privacy,
target, graphics, What's New, tester, recruit and allowBackup
picks, and the four retention calls.

## Guards

Logic guards pin the four official sources with URLs, the
updates-only staged rule and first-release split, the 4 road
rows with halt and resume truth, country and same-group rules,
7 first-release gates with managed publishing unavailable first
time, 3 ladders enumerated with exact percentages and holds,
6 ladder rules, 8 advance, 8 halt and 5 resume lines with
1.09, 0.47 and 8 percent thresholds exact, rollback no-downgrade
and save-shape care, 10 log rows with never-collect list,
3 drafts bracketed with banned-claim scan clean, 18 pick lines
held, shell and Rewards byte lengths, catalog 51 and 50,
version 1.1.7 and versionCode 9, live short still 118, and
audit, next-cuts, Hermes S37, README, checklist and this doc.
Typecheck, test:logic and test:rewards green before this lane is
called built; counts reported at close in README and the
checklist, logic enumerated by PASS lines, never inherited.
