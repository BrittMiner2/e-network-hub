# Push notifications and FCM readiness audit packet (Jan 1, 2027; Lane 4d9, 1.1.7 source, not published)

Scope: every road that could interrupt this hub from outside itself, ask for notification permission, register a device with Firebase Cloud Messaging, subscribe it to a topic, deliver a notification or data message, or land a tap back inside a named surface, measured in source before any Console, Firebase, hosting, account, spend or device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Prior check exact: docs holds notifications (Lane 4ax, notice, local scheduling, exact-alarm and foreground-service neighbours whole), background work, WorkManager and sync (Lane 4d8, background neighbours whole), accounts, authentication, session and cloud sync (Lane 4c0, account neighbours whole), privacy and data safety, settings and preferences deep, support and feedback, feature flags and remote config, and referrals and invites growth loops, but no prior packet takes push notifications and FCM readiness whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch, never redoing them. Every Lane 4ah to 4d8 pick, allowBackup itself and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4d8 at 232 files hash-matched against the main tree with zero clobbered files to restore, tmp/hub-4d8-recovery.zip test-clean at 270 entries and 232 files, 6,016,551 bytes, SHA-256 a9921f2507f4d84b052d63ff1229d9af8d41a97a7592d8d34fee60e8ffdcedeb, the e-network-hub-ci-verify copy hash-matched to the same digest, logic 2,204 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, Hermes S1 to S92, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console entry, Firebase entry, Expo entry, hosting, account, spend, build, device run, POST_NOTIFICATIONS enactment, channel enactment, FCM enactment, token enactment, topic enactment, data-message enactment, rationale enactment, spam-policy enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: Android Developers notification runtime permission, https://developer.android.com/develop/ui/compose/notifications/notification-permission
Android Developers create a notification, https://developer.android.com/develop/ui/compose/notifications/create-notification
Firebase Cloud Messaging, https://firebase.google.com/docs/cloud-messaging
Firebase send a message using the FCM HTTP v1 API, https://firebase.google.com/docs/cloud-messaging/send/v1-api
Firebase send messages to topics, https://firebase.google.com/docs/cloud-messaging/send-topic-messages
Firebase send a message using the Admin SDK, https://firebase.google.com/docs/cloud-messaging/send/admin-sdk
Firebase set the lifespan of a message, https://firebase.google.com/docs/cloud-messaging/customize-messages/setting-message-lifespan
Expo Notifications, https://docs.expo.dev/versions/latest/sdk/notifications/
Expo send notifications with FCM and APNs, https://docs.expo.dev/push-notifications/sending-notifications-custom/
Google Play Console Help unauthorised use or imitation of system functionality, https://support.google.com/googleplay/android-developer/answer/9969861?hl=en-GB&ref_topic=9969691
Google Play Console Help spam, https://support.google.com/googleplay/android-developer/answer/9899034?hl=en-GB
Google Play Console Help deceptive behaviour, https://support.google.com/googleplay/android-developer/answer/17006354?hl=en-GB
Re-read them against the actual build, the Firebase project in hand and the device in hand before any push call; the platform wording that day governs over this packet, and no deadline, quota or rule stands here that a source above does not state.

## Census exact, twelve rows

1. Manifest and package standing: AndroidManifest.xml is 2,753 bytes with 4 uses-permission lines, INTERNET and VIBRATE granted in source and READ_EXTERNAL_STORAGE and WRITE_EXTERNAL_STORAGE present only as tools:node remove lines, zero service element, zero receiver element, zero provider element, one exported MainActivity, allowBackup true standing untouched; package.json holds 5 runtime dependencies, expo, expo-file-system, expo-status-bar, react and react-native, zero expo-notifications, zero expo-device and zero firebase package; app.json declares no notification icon, color, mode or permission and blockedPermissions names only the two storage lines; android/app/google-services.json does not exist and neither gradle file names google-services or firebase. Nothing in the manifest, package or gradle can register, receive or display a push.
2. POST_NOTIFICATIONS and permission-ask absence: POST_NOTIFICATIONS, PermissionsAndroid, requestPermissions, areNotificationsEnabled and shouldShowRequestPermissionRationale each count zero across src, App.tsx, index.ts, package.json, app.json and the manifest; permission counts 17 in src and means standing-permission copy and plain words, rationale counts zero. Officially Android 13 (API level 33) and higher supports a runtime permission for sending non-exempt notifications, POST_NOTIFICATIONS, a newly installed app on Android 13 or higher has notifications off by default, and an app targeting Android 13 or higher has complete control over when the dialog is displayed and should explain why it needs the permission first. No declaration, no ask, no rationale road and no denied-state copy stands here, and the public copy already says no notification permission, so adding the ask reopens that copy in the same change set.
3. Notification channel absence: NotificationChannel, createNotificationChannel, NotificationManager and NotificationCompat each count zero in the same census; channel counts 21 in src and means Discord and More channel link rows, never a notification channel. Officially a notification channel must be created before posting notifications on Android 8.0 and higher, the builder requires a channel ID, and channel importance, not per-notification priority, decides intrusiveness from Android 8.0 on. No channel id, name, description, importance, sound, vibration pattern, badge or lock-screen visibility is declared, so there is no user-visible category in Android Settings to tune, silence or trust.
4. FCM client and service absence: firebase, FCM, FirebaseMessaging, FirebaseMessagingService, onMessageReceived, RemoteMessage, messaging and google-services each count zero across src, App.tsx, index.ts, package.json, app.json, the manifest and the gradle files. Officially an FCM implementation includes a trusted environment to build, target and send messages and a client app that receives messages via the platform transport, and messages can be sent with the Firebase Admin SDK or the FCM server protocol. Neither half stands: no client SDK, no messaging service, no trusted sender, no server credential road, and no service-account material may ever ship inside the app.
5. Token and installation-id absence: onNewToken, getToken and registration token each count zero; token counts 150 in src and means crypto tokens, the watchlist and ENET ledger, never a device registration. Officially a message targets exactly one of a Firebase Installation ID, a registration token, a topic or a condition, current Admin SDK guidance marks FID recommended and the registration token deprecated, and a token or FID is per app installation, not per person. No identifier is fetched, stored, refreshed, uploaded, deleted on sign-out or pruned when FCM reports it invalid, so no single-device road exists and no identifier data-safety row is owed today.
6. Topic and condition absence: subscribeToTopic, unsubscribeFromTopic, topic and topics each count zero in src. Officially client apps must be subscribed to a topic before topic messages reach them, FCM delivers a topic message to all subscribed client app instances, and a condition can combine topics. No topic name, opt-in toggle, default subscription, unsubscribe road or condition expression stands, so no broadcast audience exists to spam or to serve; any future topic must be opt-in by named category, never a silent all-users subscription at first launch.
7. Notification message versus data message absence: notification message and data message each count zero; notification counts 1 in src, the public-copy line saying no notification permission, and alert counts 1, watchlist alerts inside a Pro plan note, neither a built road. Officially FCM can send notification messages displayed to the user or data messages where application code determines completely what happens, a payload can carry a notification part, a data part or both, and the data payload ceiling named by Firebase is 4096 bytes. No payload schema, foreground handler, background handler, killed-state road, collapse key, time-to-live, priority or expiry stands, so foreground, background, force-stopped and Doze behavior are all unbuilt, not merely untested.
8. Tap, deep-link and inbox absence: PendingIntent counts zero, no notification tap road exists, and deep links parse only the named tab and surface roads already built, with notification, push, fcm, firebase, alert and reminder deep links parsing null. No inbox, unread count, mark-read, snooze, action button, inline reply or dismissal tracking stands; badge counts 38 in src and means live-board stale and status badges, never a launcher badge count. A push that cannot land on the exact surface it names, with the exact stale or live standing spoken, is a door to nowhere and stays unbuilt.
9. Cadence, spam and consent standing: spam, unsubscribe and quiet hours each count zero in src; opt-in counts 20 and means Growth Fee and rewards opt-in roads behind their flags, never a notification opt-in. Officially Play does not allow apps that spam users, system-level notifications may only be used for an app integral features, notifications must be clearly attributed to the app, must not promote a different app or third-party service, and must not mimic system notifications or warnings. No send cadence, frequency cap, quiet-hours window, category opt-out, promotional-versus-transactional split or sender identity stands, so the only honest send volume today is zero.
10. Local reminder and exact-alarm boundary: reminder counts zero in src, AlarmManager and exact-alarm roads stand absent under Lane 4d8, and the foreground timers, market 60 seconds and news 5 minutes, die with the process. A local reminder, a daily briefing nudge and a watchlist price alert are three different roads with three different permissions, channels and cadences; none is built, and the watchlist alerts words in the Pro note must never be read as a delivered alert feature. Any reminder pick reopens the exact-alarm argument from Lane 4d8, never USE_EXACT_ALARM by habit.
11. Declaration, privacy and spoken-label standing: no POST_NOTIFICATIONS declaration, no FCM identifier, no topic subscription and no sender means no Play notification declaration, no identifier collection row and no marketing-consent row is owed by this surface today; adding any one road reopens its permission justification, data-safety answers, privacy copy and the public-copy no-notification-permission line in the same change set. Spoken labels stand at 278 accessibilityLabel sites and speak zero notification, channel, token, topic or permission states, because no such state exists to speak; a future ask must speak what will be sent, how often, and how to turn it off before the system dialog, not after.
12. Finder push and FCM doors: notification, notifications, push, alert, alerts, reminder, reminders, fcm, firebase, topic, topics, sound, vibrate, spam, inbox, message, messages, quiet, opt-in and unsubscribe find no door; channel lands channels, token lands enet-ledger and watchlist-board, badge lands live-market and live-news, permission lands standing-permission, daily lands briefings, daily-checklist, quiz, achievements and streak-sync, and every notification, push, fcm, firebase, alert, reminder, topic, spam and inbox deep link parses null while channels parses More. Catalog stays 51 catalogued and 50 visible; no push door is invented and no existing door is stolen.

## Risk rows

| # | Risk | Standing |
| 1 | Permission asked cold at first launch | Android 13 notifications are off by default and the app controls dialog timing; an unexplained first-launch ask burns the one clean chance and a denial then needs rationale and Settings roads that do not stand |
| 2 | Channel sprawl or one catch-all channel | Channel importance is user-controlled after creation; one channel for briefings, alerts and promos forces all-or-nothing silence, while invented channels clutter Settings with categories nobody picked |
| 3 | Token treated as a person | A registration token or FID is per installation, rotates and dies on uninstall; mapping it to a person without refresh, sign-out deletion and invalid pruning sends one user notices to another device |
| 4 | Silent topic subscription read as spam | Topic delivery reaches every subscribed instance; subscribing all installs by default, or promoting a third party, breaks Play spam and system-notification rules and the integral-features line |
| 5 | Data message assumed displayed | Data messages hand control to app code and notification messages behave differently foreground, background and killed; a schema without all three handlers drops, duplicates or double-banners the same send |
| 6 | High priority and no expiry | Priority, collapse key and time-to-live decide Doze wakeups and stale delivery; a price alert delivered hours late at high priority is worse than none, and Firebase stores undelivered messages up to four weeks by default |
| 7 | Tap lands nowhere or on stale copy | No PendingIntent, inbox or notification deep link stands; a tap that opens Home, or a board labelled live after its timestamp aged, breaks trust faster than no push at all |
| 8 | Sender credential inside the app | FCM sending needs a trusted environment; a service-account key or server credential bundled in the APK lets anyone send as the app, so the sender road is server-side or it is nothing |
| 9 | Public copy contradicted by the ask | Public copy says no notification permission today; shipping POST_NOTIFICATIONS, a token upload or a topic without rewriting that line, privacy and data-safety answers in the same change set is a false statement |
| 10 | Watchlist alerts copy read as built | The Pro note names watchlist alerts while no alert road stands; selling or promising alerts before permission, channel, sender, cadence cap and tap landing exist repeats the placeholder failure |

## Push and FCM checks exact, ten, none run this lane

1. Permission check: on a rebuilt build targeting Android 13 or higher, fresh install, record notifications off by default, the rationale shown before the dialog, allow, deny and swipe-away outcomes, and the Settings road after denial.
2. Channel check: create each picked channel, record id, name, description and importance in Android Settings, change importance as the user, and record that the app cannot override the user setting.
3. Registration check: fetch the picked FID or token, record refresh on reinstall and data clear, upload, sign-out deletion and invalid-identifier pruning, with no identifier in logs or copy.
4. Topic check: opt in to one picked topic, record subscribe, delivery, unsubscribe and zero delivery after, and record that no topic is subscribed by default at first launch.
5. Message-type check: send notification, data and combined payloads foreground, background, killed and force-stopped, and record display, handler, duplicate and drop behavior for each state.
6. Priority and lifespan check: send normal and high priority with collapse key and short time-to-live through Doze and offline, and record expiry, collapse and no stale alert delivered as fresh.
7. Tap landing check: tap each picked category and record the exact surface, tab, timestamp standing and spoken label, including a tap after the named board went stale.
8. Spam and cadence check: run the picked frequency cap, quiet hours and category opt-outs against a burst, and record attribution, integral-feature wording and zero third-party promotion.
9. Sender check: send only from the trusted environment through the HTTP v1 API or Admin SDK, record credential custody outside the app, dry-run validation and invalid-target cleanup.
10. Finder and spoken check: search notification, push, alert, reminder, fcm, firebase, topic and spam, and record doors, deep-link refusals and spoken labels naming no state that does not exist.

## Evidence log

| # | Evidence | Standing |
| 1 | Manifest and package absence read | Empty |
| 2 | POST_NOTIFICATIONS permission-ask absence read | Empty |
| 3 | Notification channel absence read | Empty |
| 4 | FCM client and service absence read | Empty |
| 5 | Token and installation-id absence read | Empty |
| 6 | Topic and condition absence read | Empty |
| 7 | Notification versus data message absence read | Empty |
| 8 | Tap deep-link inbox absence read | Empty |
| 9 | Cadence spam consent standing read | Empty |
| 10 | Local reminder exact-alarm boundary read | Empty |
| 11 | Declaration privacy spoken standing read | Empty |
| 12 | Finder push FCM door read | Empty |

## Copyable pick lines

POST_NOTIFICATIONS declaration: [no declaration stands / declaration picked / undecided]
Permission ask timing and rationale: [no ask stands / rationale ask picked / undecided]
Denied-state Settings road: [no road stands / settings road picked / undecided]
Notification channels by category: [no channel stands / channels picked / undecided]
Channel importance sound badge: [no channel stands / importance picked / undecided]
Expo notifications road: [no package stands / expo picked / undecided]
Native FCM client road: [no client stands / native fcm picked / undecided]
Firebase project and google-services: [no project stands / project picked / undecided]
FID versus registration token: [no identifier stands / fid picked / token picked / undecided]
Identifier storage refresh deletion: [nothing stored stands / lifecycle picked / undecided]
Topic subscriptions opt-in: [no topic stands / topics picked / undecided]
Topic conditions: [no condition stands / conditions picked / undecided]
Notification message payload: [no payload stands / notification picked / undecided]
Data message payload schema: [no schema stands / data picked / undecided]
Priority collapse time-to-live: [nothing sent stands / delivery picked / undecided]
Tap landing and inbox: [no tap road stands / landing picked / undecided]
Cadence cap quiet hours opt-out: [zero sends stands / cadence picked / undecided]
Trusted sender server road: [no sender stands / sender picked / undecided]
Local reminder versus push: [no reminder stands / local picked / push picked / undecided]
Finder door: [no door stands / push door picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Twenty-one lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, twenty-one pick lines, Hermes S93, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 2,204 and rewards 31 plus 8 verified against staging tmp/hub-4d8 and the recovery zip before the packet.
Proposed: every declaration, rationale-ask, Settings-road, channels, importance, Expo, native-FCM, Firebase-project, FID-versus-token, identifier-lifecycle, topics, conditions, notification-payload, data-schema, delivery, tap-landing, cadence, trusted-sender, local-reminder, Finder-door and promotion road named above, each as its own pick with its permission justification, privacy and data-safety answers, public-copy rewrite and device check in the same change set.
Gated: publish, Console entry, Firebase entry, Expo entry, hosting, account, spend, build, device run, POST_NOTIFICATIONS enactment, channel enactment, FCM enactment, token enactment, topic enactment, data-message enactment, rationale enactment, spam-policy enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install and config change.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S93 verifies manifest absence, permission absence, channel absence, FCM absence, identifier absence, topic absence, message-type absence, tap absence, spam standing, reminder boundary, declaration and spoken-label standing, Finder doors and Rewards absence on the rebuilt build, zero bundle bytes.
