# Notification listener service provider readiness audit packet (Jan 1, 2027; Lane 4g3, 1.1.7 source, not published)

Scope: notification listener service provider readiness whole as
its own provider family, the hub as the NotificationListenerService
the system would bind to receive other apps notifications posted,
removed or ranking-changed, BIND_NOTIFICATION_LISTENER_SERVICE in
the manifest, the android.service.notification.NotificationListenerService
SERVICE_INTERFACE intent filter, notification access granted by the
person in Settings, onListenerConnected and onListenerDisconnected,
onNotificationPosted and onNotificationRemoved, getActiveNotifications
and StatusBarNotification content, Ranking and RankingMap with
getCurrentRanking and onNotificationRankingUpdate, snoozeNotification
and getSnoozedNotifications, cancelNotification and
cancelAllNotifications dismissal, requestInterruptionFilter and
getCurrentInterruptionFilter with the INTERRUPTION_FILTER roads,
requestListenerHints with the HINT_HOST_DISABLE roads, default and
disabled filter types meta-data, and the retention, disclosure and
consent roads behind reading another app notification at all,
measured in source before any dependency, manifest, service, layout,
behavior, account, server, spend or device claim. This packet
distinguishes the push neighbour family whole: the push notifications
and FCM packet (Lane 4d9) and the notifications packet (Lane 4ax),
where POST_NOTIFICATIONS, channels, FCM registration, topics and tap
landing would let this hub send or display its own notices, never
read, rank, snooze or dismiss another app notice. Sending own push
and listening to every app are opposite roads. Shell (App.tsx,
15,346 bytes) and Rewards untouched, flag-hidden and absent from
every draft. Version 1.1.7 (versionCode 9), READY, NOT BUMPED.
Catalog 51 catalogued and 50 visible (Rewards flag-hidden). Prior
check exact: docs holds push notifications FCM (Lane 4d9, own-send
roads whole), notifications (Lane 4ax, local scheduling, exact-alarm
and foreground-service neighbours), privacy data safety, security
privacy threat model, settings preferences deep, and the provider
pattern packets accessibility service provider (Lane 4g0, S114),
autofill service provider (Lane 4g1, S115) and VPN service provider
(Lane 4g2, S116), but no prior packet takes the hub as notification
listener service provider whole, so this packet takes that family
and cross-references those lanes, never redoing the push census
beyond the exact provider boundary. Every Lane 4ah to 4g2 pick,
allowBackup itself and the four retention calls still pending, none
pre-selected. Baseline first, file-loss named exact: staging
workspace/tmp/hub-4g2 stood at 256 files hash-matched file by file
against the main tree with zero clobbered or missing files in
staging, recovery zip workspace/tmp/hub-4g2-recovery.zip at 294
entries (256 files, 38 directories), 6,295,929 bytes, SHA-256
01e89694c3dfe4793c1a2c99971c2730059b2d0725890e4c09d731501cdb4614,
testzip clean, and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4g2-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified
direct by count, size and digest before this packet; the main tree
matched staging file for file apart from build artifacts, so
restore copied zero files and clobbered zero files. Logic 2,492
PASS enumerated and rewards 31 plus 8 re-enumerated, typecheck
clean, Hermes S1 to S116, Finder 51 catalogued and 50 visible,
App.tsx 15,346 bytes, before this packet. Restore check first in
the exec-created writer, and restore-check, write and verify ran
as one act. No publish, Console entry, dependency, manifest,
service, permission, layout, behavior, account, server, spend,
signing, version bump or device run in this lane. This packet
audits readiness and holds every move for Aerick, the absent
provider service and the absent notification access first among them.

Official sources, read Jan 1, 2027: Android Developers,
NotificationListenerService API reference,
https://developer.android.com/reference/android/service/notification/NotificationListenerService
Google for Developers, developer guidance for Google Play Protect
warnings, https://developers.google.com/android/play-protect/warning-dev-guidance
Google Play Console Help, declare permissions for your app,
https://support.google.com/googleplay/android-developer/answer/9214102?hl=en-GB
Android Developers, notification runtime permission,
https://developer.android.com/develop/ui/compose/notifications/notification-permission
Firebase Cloud Messaging, https://firebase.google.com/docs/cloud-messaging
Re-read them against the actual build, the Play Console project in
hand and the device in hand before any notification listener call;
the platform wording that day governs over this packet, and no
deadline, quota, limit or rule stands here that a source above
does not state. Provider facts used: a NotificationListenerService
is a service that receives calls from the system when new
notifications are posted or removed, or their ranking changed; to
extend it, the service must be declared in the manifest with the
BIND_NOTIFICATION_LISTENER_SERVICE permission and an intent filter
with the SERVICE_INTERFACE action, android.service.notification.NotificationListenerService,
the official example declaring the service exported false with a
label and default_filter_types and disabled_filter_types meta-data
naming conversations, alerting, ongoing and silent types. Lifecycle
facts used: the service should wait for onListenerConnected before
performing any operations, requestRebind is the only method safe to
call before onListenerConnected or after onListenerDisconnected,
notification listeners cannot get notification access or be bound by
the system on low-RAM devices running Android Q and below, the
system ignores notification listeners running in a work profile and
a DevicePolicyManager might block notifications originating from a
work profile, and from Android N onward all callbacks are called on
the main thread. Ranking facts used: Ranking stores ranking related
information on a currently active notification, RankingMap provides
access to ranking information on currently active notifications,
getCurrentRanking returns current ranking information,
getActiveNotifications requests the list of outstanding notifications
visible to the current user, and onNotificationRankingUpdate reports
ranking change. Snooze and dismissal facts used: snoozeNotification
informs the notification manager about snoozing a specific
notification, getSnoozedNotifications stands beside it, REASON_SNOOZED
names a snoozed removal, cancelNotification informs the manager
about dismissal of a single notification and cancelAllNotifications
about dismissal of all notifications. DND facts used:
getCurrentInterruptionFilter gets the current notification
interruption filter active on the host, requestInterruptionFilter
asks for a filter change, the filters stand as INTERRUPTION_FILTER_ALL
normal, INTERRUPTION_FILTER_PRIORITY priority, INTERRUPTION_FILTER_NONE
no interruptions, INTERRUPTION_FILTER_ALARMS alarms only and
INTERRUPTION_FILTER_UNKNOWN when unavailable, onInterruptionFilterChanged
reports change, and listener hints HINT_HOST_DISABLE_EFFECTS,
HINT_HOST_DISABLE_CALL_EFFECTS and HINT_HOST_DISABLE_NOTIFICATION_EFFECTS
ask the primary device UI to disable effects without themselves
being the interruption filter. Policy facts used: Play Protect
guidance names NOTIFICATION_LISTENER among sensitive permissions
frequently abused for financial fraud, with internet-sideloaded apps
declaring it blocked at install, and names allowed bind notification
listener examples as health and fitness apps relaying notifications
to wearable hardware, apps aggregating notifications to help users
focus, and apps showing notifications on alternate user interfaces
such as widgets or launchers, against disallowed access to
notification content without explicit user consent and hiding or
preventing notifications from other apps without prior consent;
Play Console permission requests are evaluated during release and
high-risk or sensitive permissions may require the Permissions
declaration form and approval. Push facts used, distinguished:
POST_NOTIFICATIONS is the Android 13 runtime permission for sending
non-exempt own notifications, channels govern own notification
importance, and FCM delivers messages to a client app that receives
them via the platform transport; none of those reads, ranks, snoozes
or dismisses another app notification, and Lane 4d9 holds that
census. None of these push, policy or hint roads, and no vibrate,
ranking or notification word in this hub, makes the hub a
notification listener, a focus aggregator or a DND controller.

## Census exact, twelve rows
1. SDK and manifest standing: derived compileSdk 37, targetSdk 36,
minSdk 24 from the React Native version catalog read direct, so
the Android N main-thread callback floor sits at minSdk exact and
the low-RAM Android Q listener bar and filter-type meta-data roads
need device and API answers above it, manifest INTERNET and VIBRATE
only as granted permissions with legacy storage tools:node remove
rows standing, four expo updates meta-data, allowBackup true
standing undecided, singleTask MainActivity exported true, portrait
screenOrientation, no service element at all and no res/xml folder
at all, so no service of any family, notification listener
included, is declared.
2. Provider class absence exact: NotificationListenerService 0 as
a word in JavaScript, native Kotlin, manifest and resources,
BIND_NOTIFICATION_LISTENER_SERVICE 0,
android.service.notification.NotificationListenerService 0 and
SERVICE_INTERFACE 0; the hub cannot be bound by the system as a
notification listener, holds no label there, and no system bind
road exists for another app notification to reach it.
3. Notification access absence exact: ACTION_NOTIFICATION_LISTENER_SETTINGS
0, enabled_notification_listeners 0, notificationListener 0,
requestRebind 0, onListenerConnected 0, onListenerDisconnected 0
and listener settings activity 0 in hub code; the hub never asks
for notification access, never sends the person to the special
Settings grant, and no consent funnel exists to measure.
4. Posted, removed and active absence exact: onNotificationPosted 0,
onNotificationRemoved 0, getActiveNotifications 0,
StatusBarNotification 0 and notification content read 0; no other
app title, text, package, key or action is received, stored,
shown, relayed or deleted anywhere in this hub.
5. Ranking absence exact: Ranking 0, RankingMap 0, getCurrentRanking
0, getRankingMap 0, onNotificationRankingUpdate 0 and
NotificationRankingUpdate 0, ranking standing 1 only as an
achievements Finder keyword beside rank and leaderboard copy, false
positive exact; no active notification order, importance or
suppressed standing is read or reordered.
6. Snooze and dismissal absence exact: snooze 0, snoozeNotification
0, getSnoozedNotifications 0, REASON_SNOOZED 0, cancelNotification 0,
cancelAllNotifications 0 and dismissNotification 0; the hub cannot
snooze, dismiss, clear or hide any notification, its own included,
because it posts none and listens to none.
7. DND interruption absence exact: requestInterruptionFilter 0,
getCurrentInterruptionFilter 0, onInterruptionFilterChanged 0,
INTERRUPTION_FILTER_ALL 0, INTERRUPTION_FILTER_PRIORITY 0,
INTERRUPTION_FILTER_NONE 0, INTERRUPTION_FILTER_ALARMS 0,
INTERRUPTION_FILTER_UNKNOWN 0, DND 0, doNotDisturb 0 and zenMode 0;
no Do Not Disturb state is read, requested or spoken, and no focus
mode road exists.
8. Listener hints and DND policy distinction held:
requestListenerHints 0, getCurrentListenerHints 0,
HINT_HOST_DISABLE_EFFECTS 0, HINT_HOST_DISABLE_CALL_EFFECTS 0,
HINT_HOST_DISABLE_NOTIFICATION_EFFECTS 0,
ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS 0,
isNotificationPolicyAccessGranted 0 and NotificationPolicyAccess 0;
silencing effects as a listener hint, changing the interruption
filter as a listener, and holding notification policy access to
change DND rules are three different roads, and none stands here.
9. Push distinction held: POST_NOTIFICATIONS 0, NotificationChannel
0, NotificationManager 0, NotificationCompat 0, PendingIntent 0,
FirebaseMessagingService 0, onMessageReceived 0, RemoteMessage 0
and expo-notifications 0 from Lane 4d9 standing, notification
standing 1 only as public copy saying no notification permission
and vibrate 1 in that same permissions line beside manifest VIBRATE
1, false positives exact; the hub neither sends own push nor reads
other app notices, and the public copy already promises the first.
10. Filter types and profile absence exact: default_filter_types 0,
disabled_filter_types 0, META_DATA_DEFAULT_FILTER_TYPES 0,
META_DATA_DISABLED_FILTER_TYPES 0, META_DATA_DEFAULT_AUTOBIND 0,
FLAG_FILTER_TYPE_ALERTING 0, FLAG_FILTER_TYPE_CONVERSATIONS 0,
FLAG_FILTER_TYPE_ONGOING 0, FLAG_FILTER_TYPE_SILENT 0,
setNotificationsShownInGroups 0 and updateNotificationChannel 0;
no conversation, alerting, ongoing or silent type is requested,
excluded or grouped, and work-profile and low-RAM listener bars
have no current surface to answer on.
11. Finder, deep links and labels standing: Finder queries
notification, notifications, notification listener, notification
access, listener, snooze, dnd, do not disturb, interruption, status
bar, dismiss and push return no door, ranking and rank land
achievements, settings lands settings and privacy lands
privacy-terms and device-perks as the local false positives exact,
deep notification, notification-listener, listener, snooze, ranking,
dnd, do-not-disturb, interruption, notification-access and push
routes null while home, more and surface/settings resolve and
cashout and rewards stay null, and 278 accessibility labels stand
with no listener, ranking, snooze or DND state spoken.
12. Framework and Rewards standing: five dependencies held (expo
~58.1.4, expo-file-system ~58.0.18, expo-status-bar ~58.0.6, react
19.3.0, react-native 0.88.2), no plugins and no permissions key in
app.json, framework NotificationListenerService and
BIND_NOTIFICATION_LISTENER_SERVICE absent in installed React Native
and Expo Android source and manifests read direct, so no library
listener ships by accident, and Rewards flag-hidden and absent from
every draft.

## Roads held apart, never one
Posting own notification under POST_NOTIFICATIONS, receiving own
push through FCM, being bound as the NotificationListenerService
for every app, reading RankingMap order, snoozing one notification,
dismissing all notifications, requesting an interruption filter,
hinting the host to disable effects and holding notification policy
access for DND rules are nine different roads with nine different
consent, privacy, policy and Play surfaces. VIBRATE answers that
the hub may vibrate; BIND_NOTIFICATION_LISTENER_SERVICE answers who
the system trusts with every app notices. A channel answers how
own notices interrupt; Ranking answers how active notices stand.
Snooze answers when one notice returns; cancel answers that it is
gone. INTERRUPTION_FILTER_NONE answers that nothing interrupts;
HINT_HOST_DISABLE_EFFECTS answers that effects stay quiet while the
filter stands. Notification access in Settings answers who may
listen; POST_NOTIFICATIONS answers who may post. None of these is
evidence for another, and no copy may borrow the strongest word,
focus or DND, for the weakest road, a vibrate permission and a
ranking keyword.

## Risk rows exact, ten
1. Identity risk: adding a provider service by config plugin turns
a content hub into a notification access candidate in Settings;
the special grant, service label, settings presence and support
burden arrive before any focus feature does, and users who grant
it expect every app notice handled, not one tab informed.
2. Custody risk: a listener can receive other app notification
content, where message previews, codes and financial alerts may
ride; logging, retention, sharing and Data Safety truth need
prominent disclosure and explicit consent before any bind, never
a privacy policy paragraph alone.
3. Sensitive permission risk: NOTIFICATION_LISTENER stands named
among sensitive permissions abused for financial fraud, sideloaded
declaration can block install under Play Protect, and Play release
evaluation may force a Permissions declaration; a hub whose core
is news, games and briefings cannot borrow listening for a side
feature without the policy answer first.
4. Consent risk: notification access is a special Settings grant,
not a runtime dialog; sending the person there without naming
exactly what is read, kept, relayed and deleted, and how to revoke,
burns trust and invites the disallowed access-without-consent line.
5. Dismissal risk: snooze and cancel act on other apps notices;
hiding or preventing notifications without prior consent stands
disallowed in official guidance, and a wrong key, group or timing
erases the alert the person needed.
6. Ranking risk: RankingMap order and suppressed standing are
system truth, not hub opinion; reordering, filtering by type or
showing grouped notices wrongly misstates what the device decided
and can bury conversations under silent or ongoing noise.
7. DND risk: requesting INTERRUPTION_FILTER_NONE or priority turns
a listener into a focus controller; alarms, calls and priority
exceptions need named answers, and hints that disable effects must
never be sold as Do Not Disturb itself.
8. Profile and device risk: listeners are ignored in work profiles,
a DevicePolicyManager might block work notifications, and low-RAM
devices on Android Q and below cannot bind listeners at all; a
feature promised without those bars fails exactly where managed
and low-end users stand.
9. Prebuild risk: service elements, bind permissions, intent
filters, labels and filter-type meta-data added by hand can be
eaten or duplicated by Expo prebuild unless the config road is
picked first; config-first stands for every native row in this
family, with merged manifest proof before any Settings claim.
10. Store risk: notification access, focus, DND, smart silence and
never-miss words in listing copy without the mechanism, consent,
retention proof and device evidence behind them invite rejection
and refunds of trust; listing words wait for the shipped road and
its evidence, allowBackup and quarantine retention still pending
beside them.

## Notification listener checks exact, ten, none run this lane
1. Settings absence: on the rebuilt build, open notification
access settings, confirm The E Network is absent from the listener
list and record enabled listeners exact without changing any.
2. Consent absence: walk every visible surface and record that no
notification access ask, Settings deep link or focus promise
appears, Rewards flag-hidden.
3. Posted removal absence: post and dismiss test notifications
from another app and record that the hub shows, stores and speaks
none of their content.
4. Ranking absence: with several active notifications standing,
record that no hub surface names their order, importance or
suppressed standing, exact against row 5.
5. Snooze dismissal absence: snooze and dismiss a test notification
in the shade and record that the hub neither caused, mirrored nor
reversed either act.
6. DND ride: turn Do Not Disturb on and off in each interruption
filter the device offers and record hub standing exact, with no
hub filter request or hint claimed.
7. Push distinction: confirm no POST_NOTIFICATIONS ask, channel,
FCM registration or own notification appears under any filter,
exact against Lane 4d9.
8. Merged manifest dump: from the rebuilt build, dump the merged
manifest and confirm no service element, no
BIND_NOTIFICATION_LISTENER_SERVICE and no filter-type meta-data
rides in from a library, exact against row 1.
9. Play declaration read: in Play Console, read the sensitive
permission and data safety questions against this packet without
answering, and record which answers a listener road would force.
10. Hermes S117 exactness: run profile:hermes S1 to S117 on the
rebuilt build and fill the S117 row from device truth only.

## Evidence log exact, twelve rows, all empty
1. Notification access settings absence record: [ ]
2. Consent ask absence record: [ ]
3. Posted removed content absence record: [ ]
4. Ranking absence record: [ ]
5. Snooze dismissal absence record: [ ]
6. DND filter ride record: [ ]
7. Push distinction record: [ ]
8. Merged manifest service permission dump: [ ]
9. Play Console declaration read: [ ]
10. Content retention design review record: [ ]
11. Disclosure consent copy review record: [ ]
12. Hermes S117 device row: [ ]

## Copyable pick lines held, twenty-two, none pre-selected
Provider stance: [ ] never provider / provider later / partner service
Service class: [ ] no NotificationListenerService / native service build / decide later
Bind permission: [ ] never BIND_NOTIFICATION_LISTENER_SERVICE / declare with policy proof / decide later
Config road: [ ] config-first plugin / hand manifest / no native rows
Access consent: [ ] never ask access / consent funnel design first / decide later
Core functionality: [ ] listening never core / focus aggregator core / permitted category named
Content road: [ ] read nothing / metadata only design / content with consent proof
Retention road: [ ] store nothing / named retention design / decide later
Relay road: [ ] no relay / wearable relay design / alternate UI design
Ranking road: [ ] never read ranking / ranking display design / decide later
Filter types: [ ] none requested / named default types / named disabled types
Snooze road: [ ] never snooze / snooze with prior consent / decide later
Dismissal road: [ ] never cancel / dismissal with prior consent / decide later
DND filter road: [ ] never request filter / filter request design / decide later
Hints road: [ ] never hint effects / hints design / decide later
Policy access road: [ ] never policy access / DND policy design / decide later
Push road: [ ] Lane 4d9 picks stand / own push later / never push
Profile road: [ ] personal only named / work profile bar named / decide later
Disclosure road: [ ] no listening claim / prominent disclosure first / decide later
Privacy copy: [ ] no access claim / claim shipped road only / decide later
Listing claim: [ ] no focus DND words / claim shipped road only / decide later
Tier pick: [ ] client evidence first / provider build later / never provider

## Built, proposed, gated
Built: this audit packet, twelve census rows, ten risk rows, ten
device checks none run, twelve empty evidence rows, twenty-two
copyable pick lines held, twelve guards, Hermes S117, README and
checklist mirror, audit-bundle and bundle-next zero-byte lines, C1
to C5 uncut, audit priced at zero bundle bytes. Proposed: nothing
in product; every provider service, access consent, content read,
ranking, snooze, dismissal, DND filter, hints, policy access,
filter-type, relay, retention, disclosure and push road above is a
pick line, not a plan. Gated: Aerick picks first, then Play
sensitive permission and declaration answers, config-first native
rows, merged manifest proof, content custody and retention design,
prominent disclosure and explicit consent where owed, device
evidence from the ten checks, and a fresh approval before any
notification listener service, bind permission, other app
notification access or listing claim. Nothing published, no Play
Console entry, no dependency, manifest, service, layout,
permission, behavior, account, server, spend, signing or version
change; allowBackup itself and the four retention calls still
pending, none pre-selected, READY, NOT BUMPED at 1.1.7 and
versionCode 9, logic 2,504 PASS after the twelve guards, rewards
31 plus 8, typecheck clean.
