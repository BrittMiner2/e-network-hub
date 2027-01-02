# NFC, Bluetooth and nearby-connectivity readiness audit packet (Jan 1, 2027; Lane 4d1, 1.1.7 source, not published)

Scope: every tap, scan, pair and nearby road this hub has, hides or lacks, NFC, Bluetooth classic and BLE, Wi-Fi Direct, Nearby Connections, Quick Share and UWB, measured in source before any Console, hosting, account, spend or device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Prior check exact: docs holds device hardware, sensors and runtime permissions (Lane 4bq, permission neighbours whole), location, maps and geofencing (Lane 4c9, place neighbours whole), referrals and invites (Lane 4c8, bring-a-person neighbours whole), Play Integrity and anti-tamper (Lane 4c6, trust neighbours whole), feature flags and staged rollout (Lane 4c5, flag neighbours whole), share sheet and shortcuts (Lane 4az, hand-off neighbours whole) and voice, speech, TTS and STT (Lane 4d0, spoken neighbours whole), but no prior packet takes NFC, Bluetooth and nearby connectivity whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch, never redoing them. Every Lane 4ah to 4d0 pick, allowBackup itself and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4d0 at 224 files hash-matched against the main tree with zero clobbered files to restore, tmp/hub-4d0-recovery.zip test-clean at 262 entries and 224 files, 5,926,127 bytes, SHA-256 a9998a3f46789a84272116ebbfba8e851c1554551e512ccd875e16624f06c67f, the e-network-hub-ci-verify copy hash-matched to the same digest, logic 2,108 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, Hermes S1 to S84, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console entry, hosting, account, spend, build, device run, NFC enactment, Bluetooth enactment, pairing enactment, nearby enactment, UWB enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: Android Developers NFC overview, https://developer.android.com/develop/connectivity/nfc
Android Developers Bluetooth permissions, https://developer.android.com/develop/connectivity/bluetooth/bt-permissions
Android Developers CompanionDeviceManager, https://developer.android.com/reference/kotlin/android/companion/CompanionDeviceManager
Google Nearby Connections get started, https://developers.google.com/nearby/connections/android/get-started
Android Developers Wi-Fi Direct service discovery, https://developer.android.com/develop/connectivity/wifi/nsd-wifi-direct
Android Developers foreground service types, connected device, https://developer.android.com/develop/background-work/services/fgs/service-types
Google Play foreground service declaration, https://support.google.com/googleplay/android-developer/answer/16965181?hl=en-GB&ref_topic=12798386
Static census only; no tag read, scan result, paired device, nearby peer or ranging fix exists in Console, on a server or on device. Console absent is the standing fact of this lane, and nothing here is legal advice.

## Census exact, twelve rows

1. Permissions exact. The main manifest declares internet and vibrate only, with legacy read and write external storage removed by tools node remove and blocked again in app.json, zero uses-feature, zero service element, one queries block for a browsable https view, and two intent filters, launcher and the enetworkhub scheme. Zero NFC, BLUETOOTH, BLUETOOTH_ADMIN, BLUETOOTH_SCAN, BLUETOOTH_CONNECT, BLUETOOTH_ADVERTISE, NEARBY_WIFI_DEVICES, UWB_RANGING, ACCESS_WIFI_STATE, CHANGE_WIFI_STATE, ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION or FOREGROUND_SERVICE permission stands in the manifest, app.json or source, and five runtime dependencies hold no connectivity SDK. Public copy says it plain, permissions are internet and vibrate only, no storage, location, camera, microphone, contacts or notification permission, and that sentence is true of this build exactly. A merged-manifest surprise from a future connectivity SDK would break that copy first, so any nearby road starts by re-reading the merged manifest, never by trusting the source manifest alone.
2. NFC read and write exact. Zero NfcAdapter, reader mode, foreground dispatch, NDEF_DISCOVERED, TECH_DISCOVERED or TAG_DISCOVERED intent, tag technology, NDEF record parse or write, formatable-tag road or NFC settings deep link stands in source, manifest, app.json or dependencies, and the word nfc itself counts zero in App.tsx plus src. The substring ndef hides inside undefined 138 times, a type word, never a tag record, and tap counts 157 word hits for finger taps on cards and buttons, never a tag held to the phone. The official road is real and named: reader and writer mode reads and writes passive tags, reader mode limits the controller to that work while the activity sits foreground and switches peer-to-peer and card emulation off, and the NFC permission plus an honest uses-feature line gate the whole road. None of that is built here, no tag opens a surface, claims a quest or moves a point, and no copy promises tap-to-anything. A tag road picked later starts with what a tag may carry, what it may never carry, and a forged-tag refusal, written before the first read.
3. Card emulation and Beam legacy exact. Zero HostApduService, OffHostApduService, BIND_NFC_SERVICE service, AID group, apdu service xml, card-emulation mode, secure-element road or wallet-role claim stands anywhere in the tree, and no service element of any kind sits in the manifest to hide one. Android Beam counts zero too, no peer-to-peer push, no setNdefPushMessage road and no legacy share-by-tap claim, which fits the platform, since Beam left modern Android and reader mode disables it outright. The official line stands named: host-based card emulation lets an app answer an external reader as a card without a secure element, which makes it a payment-grade trust surface, not a sticker trick. This hub signs nothing, holds no card and answers no terminal, and it must never be sold as a tap-to-pay or tap-to-enter road. Emulation picked later is a fraud, relay and certification build before it is a feature.
4. Bluetooth classic and BLE exact. Zero bluetooth word, BluetoothAdapter, BluetoothDevice, BluetoothGatt, GATT service or characteristic, BLE scanner, advertiser, RFCOMM socket, bonded-device list, adapter state read or enable-Bluetooth prompt stands in source, manifest or dependencies, and ble as a word counts zero, its letters hiding inside claimable, live and table words. The official split stands named: targeting Android 12 or higher, looking for devices declares BLUETOOTH_SCAN, making this device discoverable declares BLUETOOTH_ADVERTISE, talking to paired devices declares BLUETOOTH_CONNECT, all three runtime permissions in the Nearby devices group, legacy declarations capped at maxSdkVersion 30, and scan results used to derive physical location pull ACCESS_FINE_LOCATION back in, with neverForLocation asserted only when that derivation truly never happens. None of that is asked here, no scan runs, no peripheral connects, no battery or signal strength is read. A Bluetooth road picked later names its exact permission subset first, scan only, connect only or advertise too, never the whole group by habit.
5. Pairing and companion device exact. Zero CompanionDeviceManager, AssociationRequest, device filter, association, createBond call, pairing dialog, presence listener or companion profile stands in the build, and no FEATURE_COMPANION_DEVICE_SETUP uses-feature sits in the manifest. The word pairing survives once, a gradient pairing comment in design tokens, pair survives five times as query-string pairs and an older token pair, and companion counts 125 hits, every one a game companion, growth vault companion or quest companion, never a headset, watch or wearable. The official road is named: companion association lets the system run the scan and picker for Bluetooth, BLE or Wi-Fi devices, bonding inside ten minutes of approval can skip the pairing confirmation for consent-variant devices, and association alone creates no connection and no continuous scan. No device is associated, trusted or woken here, and no copy implies a wearable sync. Pairing picked later starts with impersonation, a lookalike name in the picker is not proof, and the user confirms the exact device every time.
6. Wi-Fi Direct exact. Zero WifiP2pManager, peer discovery, service discovery, group owner, P2P connection, socket road or Wi-Fi state read stands in source or manifest, and wifi survives only as a self-selected carrier bucket, Wi-Fi only, in the device-perks house lane, a label the user picks, never a radio the app touches. The official manifest line stands named: Wi-Fi P2P asks CHANGE_WIFI_STATE, ACCESS_WIFI_STATE, ACCESS_FINE_LOCATION and INTERNET, targeting Android 13 or higher adds NEARBY_WIFI_DEVICES, neverForLocation only when location is never derived, and discoverPeers, discoverServices and requestPeers also need Location Mode on. This build holds internet alone from that list, discovers no peer, joins no group and opens no local socket. A P2P road picked later is a local-network trust build, who joins, what crosses, how it ends, before it is a transfer button.
7. Nearby Connections and Quick Share exact. Zero Nearby Connections client, advertising, discovery, endpoint, payload, strategy or Play Services nearby SDK stands in five runtime dependencies, source or manifest, and nearby and quick share count zero words in App.tsx plus src. The six Share.share hand-offs are text only, save export, opponent snapshot, creator drop draft, sponsor draft, order packet and emoji name, each placed by the user in an app they choose, and share in the Finder lands shared-wallet, a wallet neighbour, never a Quick Share door. The official permission stack stands named: Nearby Connections refuses to advertise or discover when required runtime permissions are denied, and its manifest road runs through Bluetooth, Wi-Fi state, location on older versions, NEARBY_WIFI_DEVICES from Android 13 and neverForLocation flags that must be true, not decorative. No endpoint is advertised, no payload crosses, no file moves phone to phone from this hub. A nearby road picked later decides payload, identity shown to strangers and accept-or-refuse flow before the first advertisement.
8. UWB exact. Zero UWB word, UwbManager, ranging session, controller or controllee role, distance or angle read, or out-of-band discovery handoff stands anywhere in the build, and ranging survives once inside a home-grid layout line in the multiverse game, arranging furniture in a save, never measuring a room. No UWB_RANGING permission, no uses-feature and no hardware capability check stands, so the hub neither knows nor claims whether this phone carries UWB silicon. The official shape stands named: UWB_RANGING is a runtime Nearby devices permission, UWB carries no native discovery of its own, so a road like Nearby Connections finds the peer first and ranging measures after, on hardware that may simply not exist on the phone in hand. No distance, direction or presence claim is made here. UWB picked later starts with a hardware-absent state that still reads clean, never a dead button.
9. Background, foreground service and battery exact. Zero foreground service of any type, zero connectedDevice type, zero FOREGROUND_SERVICE_CONNECTED_DEVICE, zero background scan, wake-on-presence, boot receiver or persistent connection notification stands in the build, because no radio road exists to keep alive. The official line stands named before any ask is built: from Android 14 every foreground service declares its type in the manifest and requests the matching permission, connectedDevice covers interactions needing Bluetooth, NFC, IR, USB or network, its runtime prerequisite is a declared NFC or Wi-Fi state permission or a granted BLUETOOTH_CONNECT, BLUETOOTH_ADVERTISE, BLUETOOTH_SCAN or UWB_RANGING grant, and Play Console wants a declaration with description, deferral impact and a demonstration video per type. Background Bluetooth scanning is throttled and battery-priced by the platform, so scan windows, duty cycle and a stop road belong in the design, not in a later patch. Foreground first, tap first, user-started and user-stoppable, is the standing order.
10. Privacy, Data Safety and Play declarations exact. No device identifier, Bluetooth address, scan result, nearby endpoint name, tag identifier or ranging fix is collected or shared by this build, on device or off it, because no permission, radio road or SDK stands to collect it with, and the declaration road itself stays gated with the Lane 4ai packet, hosting and Console entry still pending. Scan results and nearby names can place a person and fingerprint a room, so a future road treats them as personal data from the first line: what is seen, what is kept, how long, who receives it, how the user deletes it, and identifiers rotated or dropped wherever the feature allows. Permission declarations, foreground-service declarations, privacy copy, store listing and Data Safety move together in one change set, never one ahead of the others, and a permission with no core feature behind it does not ship.
11. Spoken labels exact. The one voice that can speak this hub today is the system voice, not an app voice: 278 accessibilityLabel sites, 25 accessibilityRole sites and 12 polite live regions give TalkBack exact words to read, and zero of those labels name a tag, scan, pairing, nearby peer or ranging state, because no such state exists to speak. That road belongs to Lane 4bi and Lane 4d0 and it is real, but it speaks cards, tabs and readiness lines, never a discovered device. If a nearby road ever lands, its spoken labels land with it, device name, signal standing, accept and refuse actions in words a screen-reader user can act on at the same speed as a sighted tap, and a stranger device name is read as data, never as instruction. Nothing here claims a spoken pairing flow today.
12. Finder exact. Finder doors land the neighbours and invent no nearby road: ble lands claimables, live-market and live-news by substring inside claimable and live words, companion lands growth-vault and esc-home for game companions, share lands shared-wallet, device lands device-perks, settings and profiles, card lands evolution and bazaar-mira among game cards, and privacy lands privacy-terms then device-perks, none of them a radio door. Nfc, bluetooth, nearby, quick share, quick, wifi, wi-fi, wifi direct, uwb, pairing, pair, tap, ndef, beam, gatt, connect, scan and tag find no Finder door, and nfc, bluetooth, ble, nearby, quick-share, wifi-direct, uwb, pairing and tap slugs all parse null. Catalog stands 51 catalogued and 50 visible with Rewards flag-hidden, and no Finder door promises a tap, scan or pair this build cannot open.

## Risk rows

| # | Risk | Standing |
| 1 | Connectivity SDK quietly adding nearby permissions to the merged manifest | Named, unbuilt |
| 2 | Forged or cloned NFC tag opening a surface or moving points | Named, unbuilt |
| 3 | Card emulation claimed without fraud, relay and certification work | Named, unbuilt |
| 4 | Bluetooth permission group asked whole when one subset would do | Named, unbuilt |
| 5 | Lookalike device name winning the pairing picker | Named, unbuilt |
| 6 | Wi-Fi Direct group joined by a stranger on a local socket | Named, unbuilt |
| 7 | Nearby payload accepted from an endpoint never truly identified | Named, unbuilt |
| 8 | UWB promised on hardware the phone in hand does not carry | Named, unbuilt |
| 9 | Background scan draining battery past its stated duty cycle | Named, unbuilt |
| 10 | Scan results kept as identifiers past their stated purpose | Named, unbuilt |

## Nearby checks exact, ten, none run this lane

1. Permissions: internet and vibrate only, zero nearby permission.
2. NFC: zero adapter, reader mode, NDEF or tag road.
3. Emulation: zero HCE service, AID or Beam legacy road.
4. Bluetooth: zero scan, connect, GATT or advertise road.
5. Pairing: zero companion association or bond road.
6. Wi-Fi Direct: zero P2P manager, peer or group road.
7. Nearby: zero endpoint, payload or Quick Share road.
8. UWB: zero ranging session, distance or angle road.
9. Background: zero connected-device service or scan.
10. Finder slugs: neighbours land, nearby words no door, nulls.

## Evidence log

| # | Evidence | Standing |
| 1 | Permission absence device read | Empty |
| 2 | NFC absence read | Empty |
| 3 | Card emulation absence read | Empty |
| 4 | Bluetooth absence read | Empty |
| 5 | Pairing absence read | Empty |
| 6 | Wi-Fi Direct absence read | Empty |
| 7 | Nearby absence read | Empty |
| 8 | UWB absence read | Empty |
| 9 | Background standing read | Empty |
| 10 | Privacy declaration standing read | Empty |
| 11 | Spoken label standing read | Empty |
| 12 | Finder nearby-door read | Empty |

## Copyable pick lines

Nearby road: [zero road stands / foreground picked / undecided]
NFC read: [zero tag road stands / reader picked / undecided]
NFC write: [zero write stands / writer picked / undecided]
Card emulation: [zero HCE stands / emulation picked / undecided]
Bluetooth scan: [zero scan stands / scan picked / undecided]
Bluetooth connect: [zero connect stands / connect picked / undecided]
Advertise: [zero advertise stands / advertise picked / undecided]
Pairing: [zero pairing stands / companion picked / undecided]
Wi-Fi Direct: [zero P2P stands / P2P picked / undecided]
Nearby Connections: [zero endpoint stands / nearby picked / undecided]
Quick Share: [text share stands / quick share picked / undecided]
UWB: [zero ranging stands / ranging picked / undecided]
Background service: [zero service stands / connected-device picked / undecided]
Retention: [nothing stored stands / retention terms picked / undecided]
Finder door: [no door stands / nearby door picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S85, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 2,108 and rewards 31 plus 8 verified against staging tmp/hub-4d0 and the recovery zip before the packet.
Proposed: every foreground-nearby, reader, writer, emulation, scan, connect, advertise, companion, P2P, nearby, quick-share, ranging, connected-device, retention-terms and Finder-door road held as picks.
Gated: publish, Console entry, hosting, account, spend, build, device run, NFC enactment, Bluetooth enactment, pairing enactment, nearby enactment, UWB enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S85 verifies permission absence, NFC absence, emulation absence, Bluetooth absence, pairing absence, Wi-Fi Direct absence, nearby absence, UWB absence, background standing, privacy standing, spoken-label standing, Finder doors and Rewards absence on the rebuilt build. Nothing enacted.
