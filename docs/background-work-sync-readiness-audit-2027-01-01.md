# Background work, WorkManager and sync readiness audit packet (Jan 1, 2027; Lane 4d8, 1.1.7 source, not published)

Scope: every road that could run this hub when nobody is looking at it, defer work until conditions suit, wake it at an exact minute, hold it in the foreground under a notification, expedite a job past the queue, repeat on a period, or sync an account through the system, measured in source before any Console, hosting, account, spend or device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Prior check exact: docs holds battery, power, thermal and background execution (Lane 4bs, power neighbours whole), notifications (Lane 4ax, notice and exact-alarm neighbours whole), accounts, authentication, session and cloud sync (Lane 4c0, account neighbours whole), offline and airplane mode (Lane 4bj, offline neighbours whole), app lifecycle and process death (Lane 4bz, lifecycle neighbours whole), performance, startup, memory and battery (Lane 4be, performance neighbours whole) and TV, Wear, Auto and form factor (Lane 4d7, form-factor neighbours whole), but no prior packet takes background work, WorkManager and sync readiness whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch, never redoing them. Every Lane 4ah to 4d7 pick, allowBackup itself and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4d7 at 231 files hash-matched against the main tree with zero clobbered files to restore, tmp/hub-4d7-recovery.zip test-clean at 269 entries and 231 files, 6,006,176 bytes, SHA-256 6bdf240b19fedfe24810771b01f5f98e8f4a171dce31eaa5d16586af15c5088f, the e-network-hub-ci-verify copy hash-matched to the same digest, logic 2,192 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, Hermes S1 to S91, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console entry, hosting, account, spend, build, device run, WorkManager enactment, JobScheduler enactment, alarm enactment, foreground-service enactment, expedited enactment, periodic enactment, sync-adapter enactment, account enactment, background-fetch enactment, boot-receiver enactment, wake-lock enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: Android Developers define work requests, https://developer.android.com/develop/background-work/background-tasks/persistent/getting-started/define-work
Android Developers WorkManager API reference, https://developer.android.com/reference/kotlin/androidx/work/WorkManager?authuser=0&auto_signin=false
Android Developers long-running workers, https://developer.android.com/develop/background-work/background-tasks/persistent/how-to/long-running
Android Developers foreground service types, https://developer.android.com/develop/background-work/services/fgs/service-types
Android Developers foreground service timeouts, https://developer.android.com/develop/background-work/services/fgs/timeout
Android Developers restrictions on starting a foreground service from the background, https://developer.android.com/develop/background-work/services/fgs/restrictions-bg-start
Android Developers AlarmManager API reference, https://developer.android.com/reference/kotlin/android/app/AlarmManager
Android Developers Android 14 behavior changes, exact alarms denied by default, https://developer.android.com/about/versions/14/behavior-changes-all
Android Developers sync adapters training index, https://developer.android.com/training/sync-adapters/llms.txt
Google Play Console Help, exact alarm permission and foreground service requirements preview, https://support.google.com/googleplay/android-developer/answer/16909972?hl=en-GB
Google Play Console Help, understanding foreground service and full-screen intent requirements, https://support.google.com/googleplay/android-developer/answer/16965181?hl=en-GB&ref_topic=12798386

## Census exact, twelve rows

1. Manifest and package standing: AndroidManifest.xml is 2,753 bytes with 4 uses-permission lines, INTERNET and VIBRATE granted in source and READ_EXTERNAL_STORAGE and WRITE_EXTERNAL_STORAGE present only as tools:node remove lines, zero service element, zero receiver element, zero provider element, one exported MainActivity, allowBackup true standing untouched; package.json holds 5 runtime dependencies, expo, expo-file-system, expo-status-bar, react and react-native, zero WorkManager, zero expo-task-manager, zero expo-background-fetch and zero expo-notifications; app.json declares no background mode, no exact-alarm permission and no foreground-service permission. Nothing in the manifest can wake, hold or sync this app while it is closed.
2. WorkManager absence: WorkManager, Worker, CoroutineWorker, ListenableWorker, OneTimeWorkRequest, PeriodicWorkRequest and WorkRequest each count zero across src, App.tsx, index.ts, package.json, app.json, the manifest and android/app/src; work counts 190 in src and means network, homework, artwork and plain English, job counts zero. Officially WorkManager is the recommended library for persistent work, scheduled work is guaranteed to execute sometime after its Constraints are met, it uses JobScheduler on API 23 and above, and all background work is given a maximum of ten minutes before the worker is signalled to stop. None of that machinery stands here, so no deferrable guaranteed road exists to claim.
3. JobScheduler absence: JobScheduler, JobService, JobInfo and JobIntentService each count zero in the same census, and no job id, persisted job, minimum latency, override deadline or required network type is declared anywhere. Direct JobScheduler would duplicate what WorkManager wraps; picking it raw over WorkManager is a named road below, never a silent default, and today neither road is built.
4. AlarmManager and exact alarm absence: AlarmManager, setExact, setExactAndAllowWhileIdle, setAlarmClock, setWindow, setRepeating, SCHEDULE_EXACT_ALARM, USE_EXACT_ALARM and canScheduleExactAlarms each count zero, and alarm counts zero in src. Officially exact alarms are meant for user-intentioned notifications or actions that need a precise time, SCHEDULE_EXACT_ALARM is denied by default for most newly installed apps targeting Android 13 and higher on Android 14, and Play restricts USE_EXACT_ALARM to apps whose core user-facing functionality genuinely requires precise timing, like a dedicated alarm, timer or calendar app. This hub is none of those, so the exact-alarm road starts from no, and any future reminder must argue SCHEDULE_EXACT_ALARM with a user grant and a canScheduleExactAlarms check before every setExact call, never USE_EXACT_ALARM by habit.
5. Foreground service absence: foregroundService, FOREGROUND_SERVICE, startForegroundService and startForeground each count zero, the manifest holds zero service element, and service counts 5 in src as plain words. Officially, from Android 14 every foreground service must declare an appropriate type in the manifest and request the matching type permission beside FOREGROUND_SERVICE, Play Console requires a declaration per type with functionality, deferral and interruption impact and a demonstration video, and dataSync and mediaProcessing services targeting Android 15 run a total of 6 hours in a 24-hour period before onTimeout demands stopSelf within seconds. No type is declared here, dataSync included, so no long-running sync, upload or playback hold exists.
6. Expedited work and quota absence: setExpedited, OutOfQuotaPolicy and expedited each count zero. Officially expedited work suits important or user-initiated short tasks that start immediately and complete within a few minutes, a system-level quota based on standby bucket and process importance decides whether an expedited job can start, quota does not refresh on demand, and OutOfQuotaPolicy decides whether an out-of-quota request runs as non-expedited work or not at all; on platform versions older than Android 12 WorkManager may run it as a foreground service with a notification, so getForegroundInfo is part of the road. With zero expedited requests, no quota is spent and no user-initiated upload or send can claim immediate background execution.
7. Periodic work and constraints absence: periodic, Constraints, NetworkType, constraint and quota each count zero in src. Officially a PeriodicWorkRequest repeats on an interval with a 15 minutes minimum periodic interval, constraints defer work until network, charging, idle, battery-not-low or storage-not-low conditions hold, flex intervals narrow the run window inside the period, and unique periodic work with a keep or replace policy stops duplicates stacking. The live boards refresh every 60 seconds for market and 5 minutes for news in the foreground, both under the periodic floor, so periodic work could never honestly carry those cadences; it could only carry a slower background refresh whose staleness copy says so.
8. Sync adapter and account absence: SyncAdapter, AbstractThreadedSyncAdapter, AccountManager, AccountAuthenticator, requestSync, syncadapter and authenticator each count zero, and the manifest holds zero provider for a sync authority. Sync counts 222 in src and means the streak-sync code the user carries by hand, the Rewards sync state behind its flag and plain words; account counts 86 in src and means local profiles, no server account copy and wallet words. Officially a sync adapter road needs a stub authenticator, a stub content provider, an account type and a sync service bound to the system; none stands, so Android Settings holds no E Network account and no system sync toggle exists to claim.
9. Foreground refresh standing, the only timer road built: setInterval counts 1, the 5,000 millisecond checker in LivePanels useLive that reloads when the current delay has elapsed, setTimeout counts 7 across abort timers and anchor focus timers, AppState counts zero, MARKET_REFRESH_MS is 60_000, NEWS_REFRESH_MS is 5 times 60_000, market stale at 5 minutes, news stale at 30 minutes, last-good market board kept 7 days and last-good news kept 72 hours, both restored labelled stale never live. Retry counts 77 and backoff counts 14, all foreground: a 429 or failure backs off with a countdown on the badge and taps wait it out. When the process dies every timer dies with it; nothing resumes, catches up or fires while closed, and the copy already says stale with its timestamp instead of pretending otherwise.
10. Boot, wake lock and battery-exemption absence: BOOT_COMPLETED, RECEIVE_BOOT_COMPLETED, WAKE_LOCK and REQUEST_IGNORE_BATTERY_OPTIMIZATIONS each count zero, background counts 34 in src and means backgroundColor 30 times plus plain words, never a background task. WorkManager reschedules its own work across reboot and time changes when it exists; here nothing is scheduled, so reboot, force-stop, app standby bucket, Doze and battery saver have nothing to defer, drop or exempt, and no exemption ask can be justified.
11. Declaration, permission and spoken-label standing: no foreground-service type, no exact-alarm permission and no sync account means no Play Console foreground-service declaration, no exact-alarm declaration and no account data-safety row is owed by this surface today; adding any one road reopens its declaration, its permission justification and its data-safety answers in the same change set. Spoken labels name refresh, retry countdowns and stale ages in the foreground and speak zero background job, alarm, quota or sync-account states, because no such state exists to speak.
12. Finder background and sync doors: background, job, alarm, scheduled, worker, periodic, foreground, service, cloud, battery, notification, reminder and timer find no door; sync lands streak-sync alone, schedule lands briefings, account lands profiles, refresh lands live-market, work lands about-version, emoji-pack and esc-home as plain-word false positives, and every background, sync-adapter, workmanager, jobscheduler, alarm, foreground-service, expedited and periodic deep link parses null. Catalog stays 51 catalogued and 50 visible; no background door is invented and no existing door is stolen.

## Risk rows

| # | Risk | Standing |
| 1 | Foreground cadence read as background sync | Market 60 seconds and news 5 minutes run only while the panel lives; copy and badges already label stale with timestamps, and no background claim may borrow the foreground numbers |
| 2 | Periodic floor breaks a promised cadence | Periodic work cannot run under a 15 minutes interval, so any background refresh pick must reword cadence and staleness before it ships, never after |
| 3 | Expedited quota spent on routine refresh | Expedited quota is finite, standby-bucket based and meant for user-initiated work; routine board refresh through it would starve the one send that matters and fail silently out of quota |
| 4 | Exact alarm permission refused or policy-rejected | SCHEDULE_EXACT_ALARM is denied by default and USE_EXACT_ALARM is Play-restricted to alarm, timer and calendar cores; a reminder road without a grant check crashes or a declaration without a core need is disallowed |
| 5 | Foreground service type mismatch | A dataSync service without the type declaration, matching permission and Play declaration throws or is rejected, and the 6 hours in 24 timeout kills a hold that never implements onTimeout |
| 6 | Background start restriction | From Android 12 a foreground service cannot start from the background outside named exemptions; a boot receiver or alarm that assumes it can will throw ForegroundServiceStartNotAllowedException |
| 7 | Sync adapter account without a server | A stub authenticator and provider would plant an account in Android Settings with nothing behind it; account, deletion, export and data-safety roads must land together or not at all |
| 8 | Duplicate work stacking | Without unique work names and keep or replace policies, every app open can enqueue another refresh chain; duplicates burn quota, battery and rate limits at once |
| 9 | Retry and backoff double-counted | Foreground backoff already waits out 429 cooldowns; a background worker retrying on its own clock against the same feeds would hammer the rate limit the badge is counting down |
| 10 | Wake lock and exemption creep | A manual wake lock or battery-exemption ask for deferrable work fails battery quality review; WorkManager constraints exist so neither is needed |

## Background and sync checks exact, ten, none run this lane

1. WorkManager check: on a rebuilt build with a picked worker, enqueue unique one-time work with network constraint, kill the app, and record that it runs sometime after constraints hold, never at an exact minute.
2. Periodic check: schedule periodic work at or above 15 minutes with a flex window, leave the app closed across two periods, and record run times, staleness copy and duplicate absence.
3. Expedited check: fire user-initiated expedited work until quota is spent, and record OutOfQuotaPolicy behavior, notification standing on older Android and no silent drop.
4. Constraint check: hold charging, network and battery conditions unmet one at a time, and record that work defers without wake locks, then runs when each condition lands.
5. Exact alarm check: with SCHEDULE_EXACT_ALARM denied, record the grant ask, the canScheduleExactAlarms check, the inexact fallback and zero crash; with it granted, record delivery at the picked minute.
6. Foreground service check: start a picked dataSync service from the foreground, background the app, and record the notification, the type declaration, onTimeout handling and stopSelf inside the limit.
7. Background start check: attempt every picked background start road, boot, alarm and push, and record which exemption carries it or the exact exception, never a silent no-op.
8. Sync adapter check: add the picked account in Android Settings, toggle system sync, and record requestSync, periodic sync, account removal and deletion copy end to end.
9. Reboot and force-stop check: reboot and force-stop with work pending, and record what reschedules, what waits for next open and what the copy admits.
10. Finder and spoken check: search background, sync, job, alarm, schedule and periodic, and record doors, deep-link refusals and spoken labels naming no state that does not exist.

## Evidence log

| # | Evidence | Standing |
| 1 | Manifest and package absence read | Empty |
| 2 | WorkManager absence read | Empty |
| 3 | JobScheduler absence read | Empty |
| 4 | AlarmManager exact-alarm absence read | Empty |
| 5 | Foreground service absence read | Empty |
| 6 | Expedited quota absence read | Empty |
| 7 | Periodic constraints absence read | Empty |
| 8 | Sync adapter account absence read | Empty |
| 9 | Foreground refresh standing read | Empty |
| 10 | Boot wake-lock exemption absence read | Empty |
| 11 | Declaration permission spoken standing read | Empty |
| 12 | Finder background sync door read | Empty |

## Copyable pick lines

WorkManager one-time deferrable work: [no worker stands / workmanager picked / undecided]
Periodic background refresh: [foreground only stands / periodic picked / undecided]
Expedited user-initiated work: [no expedited stands / expedited picked / undecided]
Work constraints network charging idle: [no constraints stand / constraints picked / undecided]
Unique work duplicate policy: [nothing enqueued stands / unique picked / undecided]
Direct JobScheduler: [no job stands / jobscheduler picked / undecided]
Exact alarm reminder: [no alarm stands / exact alarm picked / undecided]
SCHEDULE_EXACT_ALARM grant ask: [no ask stands / grant ask picked / undecided]
USE_EXACT_ALARM declaration: [no declaration stands / use exact picked / undecided]
Foreground service dataSync: [no service stands / dataSync picked / undecided]
Foreground service other type: [no type stands / other type picked / undecided]
Play foreground-service declaration: [declaration gated stands / declaration picked / undecided]
Sync adapter account: [no account stands / sync adapter picked / undecided]
Stub authenticator and provider: [no stub stands / stub picked / undecided]
Expo background fetch task: [no task stands / background fetch picked / undecided]
Boot receiver reschedule: [no receiver stands / boot picked / undecided]
Wake lock or battery exemption: [no exemption stands / exemption picked / undecided]
Finder door: [no door stands / background door picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Nineteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, nineteen pick lines, Hermes S92, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 2,192 and rewards 31 plus 8 verified against staging tmp/hub-4d7 and the recovery zip before the packet.
Proposed: every WorkManager-one-time, periodic-refresh, expedited, constraints, unique-work, JobScheduler, exact-alarm, grant-ask, USE_EXACT_ALARM, dataSync, other-type, Play-declaration, sync-adapter, stub-authenticator, background-fetch, boot-receiver, wake-lock-exemption, Finder-door and promotion road named above, each as its own pick with its declaration, permission, cadence copy and device check in the same change set.
Gated: publish, Console entry, hosting, account, spend, build, device run, WorkManager enactment, JobScheduler enactment, alarm enactment, foreground-service enactment, expedited enactment, periodic enactment, sync-adapter enactment, account enactment, background-fetch enactment, boot-receiver enactment, wake-lock enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install and config change.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S92 verifies manifest absence, WorkManager absence, JobScheduler absence, alarm absence, exact-alarm absence, foreground-service absence, expedited quota absence, periodic constraints absence, sync-adapter absence, foreground refresh standing, declaration and spoken-label standing, Finder doors and Rewards absence on the rebuilt build, zero bundle bytes.
