# Location, maps and geofencing readiness audit packet (Jan 1, 2027; Lane 4c9, 1.1.7 source, not published)

Scope: every location permission, approximate and precise read, IP-derived place, GPS and fused fix, map surface, places and geocoding road, geofence, background-location and location-triggered road this hub has, hides or lacks, measured in source before any Console, hosting, account, spend or device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Prior check exact: docs holds device hardware, sensors and runtime permissions (Lane 4bq, permission neighbours whole), battery and background execution (Lane 4bs, background neighbours whole), privacy and Data Safety (Lane 4ai, declaration neighbours whole), time and timezone (Lane 4br, clock neighbours whole), network security, notifications and referrals, but no prior packet takes location, maps and geofencing whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch, never redoing them. Every Lane 4ah to 4c8 pick, allowBackup itself and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4c8 at 222 files hash-matched against the main tree with zero clobbered files to restore, tmp/hub-4c8-recovery.zip test-clean at 260 entries and 222 files, 5,906,461 bytes, SHA-256 493bf3c658d494382c8d3c9104390a402770db6b9172b295c482eee03deb770e, the e-network-hub-ci-verify copy hash-matched to the same digest, logic 2,084 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console entry, hosting, account, spend, build, device run, location enactment, maps enactment, geofence enactment, background-location enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: Android Developers Declare your app's data use, https://developer.android.com/privacy-and-security/declare-data-use
Android Developers Behavior changes, approximate location, https://developer.android.com/about/versions/12/behavior-changes-all
Google Play location in the background permissions, https://support.google.com/googleplay/android-developer/answer/9799150?hl=en.Prominent%20in-app%20disclosure
Google Play services GeofencingClient, https://developers.google.com/android/reference/com/google/android/gms/location/GeofencingClient
Google Maps SDK for Android setup and API key, https://developers.google.com/maps/documentation/android-sdk/get-api-key
Static census only; no location fix, map tile, place result, geofence transition or background-location approval exists in Console, on a server or on device. Console absent is the standing fact of this lane, and nothing here is legal advice.

## Census exact, twelve rows

1. Permissions exact. The main manifest declares internet and vibrate only, with legacy read and write external storage removed by tools node remove and blocked again in app.json, and zero ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION, ACCESS_BACKGROUND_LOCATION or ACCESS_MEDIA_LOCATION stands in the manifest, app.json or source. No location uses-feature, runtime permission request, rationale screen, settings deep link or permission-denied state stands anywhere, because no feature asks. Public copy says it plain, permissions are internet and vibrate only, no storage, location, camera, microphone, contacts or notification permission, and that sentence is true of this build exactly. A merged-manifest surprise from a future SDK would break that copy first, so any location road starts by re-reading the merged manifest, never by trusting the source manifest alone.
2. Approximate and precise exact. The official split stands named before any ask is built: approximate is user or device physical location to an area greater than or equal to 3 square kilometers, such as the city, or what ACCESS_COARSE_LOCATION provides; precise is within an area less than 3 square kilometers, or what ACCESS_FINE_LOCATION provides. On Android 12 and higher the user can grant approximate only even when precise is requested, so a precise road must also request coarse in the same runtime request and must work degraded, never punish the approximate choice. This build requests neither, holds no accuracy setting, no coarse fallback, no one-time grant handling and no degraded mode, so there is no approximate or precise read to degrade. Coarse first is the standing rule if a road is ever picked, precise only where coarse cannot do the named job.
3. IP and network inference exact. Live boards fetch public data only, CoinGecko market prices in fixed US dollars and headlines from CoinDesk, Cointelegraph, Decrypt and BBC Business RSS, and privacy copy discloses plain that like any web request the provider sees the IP address and standard request headers under its own policy. The hub derives no city, region, country, timezone or place from that IP, stores no IP, sends no account, save or personal data with the request, and personalizes nothing by network address; briefing times ride the fixed America/New_York wall clock whatever the device zone, and the market board quotes dollars for every user. The official Data Safety line counts deriving location from an IP address or access point name as location collection, so the line here is exact: providers seeing an IP to answer a request is disclosed, the hub deriving a place from it would be a new collection road needing its own consent and declaration first.
4. Data Safety exact. No approximate location and no precise location is collected or shared by this build, on device or off it, because no permission, fix, derivation, SDK or upload stands to collect it with. The declaration road itself stays gated with the Lane 4ai packet, hosting and Console entry still pending, and nothing in this packet enters a form. If a location road is ever picked, the form answer changes with it: collected or shared, required or optional, purpose named, and SDK behaviour counted as the app behaviour, because a library deriving or sending location is declared by the developer who shipped it. Privacy copy, store listing and Data Safety must move together in one change set, never one ahead of the others.
5. GPS and fused exact. Zero expo-location, LocationManager, fused location provider, current-location call, location updates stream, latitude, longitude, altitude, bearing, speed or accuracy field stands in five runtime dependencies, App.tsx, src, app.json or the manifest. No satellite, Wi-Fi scanning, cell, Bluetooth beacon or sensor-fusion read stands behind any screen, and no location history, trail, check-in or visit log is stored in the local save. The word location survives in source only inside privacy and perk copy saying it is never read, which is the honest shape of this build: the absence is stated where a user can read it, not merely true in code nobody sees.
6. Maps SDK exact. Zero Maps SDK, react-native-maps, map view, tile source, marker, polyline, camera control or offline map pack stands in the build, and no Google Maps API key metadata, Cloud project, billing account or key restriction stands in the manifest, config or dependencies. The official road needs all of that before the first tile: a Cloud project with billing enabled, the SDK enabled, an API key restricted by package name and signing fingerprint, and spend exposure owned by Aerick. The maps that do exist are game freight, mystery rifts, treasure maps and journeys in the Multiverse and the realm travel map to Aetheria, fictional places on local save state with no real-world coordinate anywhere. A real map is a spend and account decision before it is a screen, and no key rides in this packet.
7. Places, geocoding and directions exact. Zero Places SDK, place search, autocomplete, nearby search, place details, geocoding, reverse geocoding, address form, postal code field, directions, routing, distance matrix or travel-time road stands in the build. The only address the hub takes is a public read-only wallet address the user pastes for mirroring, validated as 0x plus 40 hex characters, which locates nothing on Earth and must never be read as a postal or place address. Channel doors open Facebook, X, Discord and E Rainbow outside the app with the domain spoken before the tap, and no door carries a coordinate, place id or directions intent. Nearby, local and around-me claims have no road to stand on today, and none is made.
8. Geofence exact. Zero geofence, GeofencingClient, geofencing request, transition receiver, dwell, enter or exit event, radius, expiration or pending intent stands in source, manifest or dependencies. The official road needs fine location and, for most geofencing APIs, background location together, which puts any geofence behind the heaviest permission and declaration gate in this packet, not in front of it. No home, store, event or neighbourhood boundary is defined, monitored or remembered, and no notification, reward, quest or streak fires from crossing a real-world line; every trigger in this build is a tap, a timer on device, or a dated board refresh. A geofence picked later needs its places, radius, retention and off switch written before the first boundary is registered.
9. Background location exact. Zero background location stands: no ACCESS_BACKGROUND_LOCATION, no foreground service of location type, no background updates, no always-on tracking and no location read while the app is closed or not in use. The official line is strict and stands named: background location only where it is required for core functionality, prominently documented, with a significant user benefit, never for advertising or analytics alone, approved through the Play permissions declaration with a prominent in-app disclosure before the runtime prompt, and device location never sold. This hub core is games, boards and briefings that work with the app open, so no core-function case exists today and none is claimed. Foreground first, and background only if a future core feature cannot work without it, is the standing order.
10. Manual and coarse alternatives exact. The place-shaped facts this build does hold are user-chosen or fixed, never sensed: opt-in device perk buckets are maker, tier, self-selected carrier and plan, coarse, local, deletable, with cohort counts under 25 never reported as numbers, and never IMEI, IMSI, ICCID, phone number, SIM data, location or carrier account. Briefings ride fixed Eastern labels, prices ride fixed dollars, and no city picker, postal entry or region selector stands to imitate a location the user never gave. The official guidance prefers exactly this ladder, manual entry or coarse where it suffices, precise only where the job needs it, and this build sits at the bottom rung with nothing sensed at all. Any future local feature starts from a user-typed place or a coarse grant, never from silent precision.
11. Privacy, consent and retention exact. No location consent flow, prominent disclosure, purpose string, retention window, deletion road, sharing partner or sale stands, because no location data exists to consent to, retain, delete, share or sell. Local profiles and saves stay on this device, export codes go only where the user sends them, and a save code carries progress and perk buckets, never a coordinate or place history. If a road is ever picked, its terms land before it runs: what is read, approximate or precise, foreground or background, where it is stored, how long it lives, who receives it, how the user turns it off and deletes it, and the disclosure shown in the normal flow before any system prompt, in words that say location and say when the app is closed if that is true. Location tied to rewards, sponsor targeting or advertising would break the standing privacy copy and needs its own gate, never a quiet add.
12. Finder exact. Finder doors land the neighbours and invent no location road: map lands realm-travel then rifts-maps, maps and treasure land rifts-maps, travel and realm land realm-travel, carrier lands device-perks, device lands device-perks then settings then profiles, privacy lands privacy-terms then device-perks, perks lands device-perks, and world lands builder-quests, evolution, bazaar-mira, faction-alliance, grand-exchange and minions. Location, gps, geofence, geofencing, nearby, place, places, address, directions, route, city, region, country, timezone and permissions find no Finder door, and location, map, maps, gps, geofence, nearby, places, address and directions slugs all parse null. Catalog stands 51 catalogued and 50 visible with Rewards flag-hidden, and no Finder door promises a map, a nearby result or a place trigger this build cannot open.

## Risk rows

| # | Risk | Standing |
| 1 | SDK quietly adding a location permission to the merged manifest | Named, unbuilt |
| 2 | Precise asked where coarse or manual entry would do the job | Named, unbuilt |
| 3 | IP-derived place collected without consent or declaration | Named, unbuilt |
| 4 | Data Safety, privacy copy and listing drifting out of sync | Named, unbuilt |
| 5 | Maps API key or billing exposure opened without a spend gate | Named, unbuilt |
| 6 | Wallet address mistaken for a postal or place address | Named, unbuilt |
| 7 | Geofence registered before places, retention and off switch written | Named, unbuilt |
| 8 | Background location claimed without a core-function case | Named, unbuilt |
| 9 | Location history retained, shared or sold past its stated purpose | Named, unbuilt |
| 10 | Nearby or local claim made with no road to stand on | Named, unbuilt |

## Location checks exact, ten, none run this lane

1. Permissions: internet and vibrate only, zero location permission.
2. Approximate precise: 3 square kilometer split named, neither asked.
3. IP inference: provider sees IP disclosed, hub derives no place.
4. Data Safety: no location collected or shared, form still gated.
5. GPS fused: zero fix, stream, coordinate or history road.
6. Maps SDK: zero map view, key, Cloud project or billing road.
7. Places directions: zero search, geocode, route or nearby road.
8. Geofence: zero boundary, transition or crossing trigger road.
9. Background: zero background read, no core-function case claimed.
10. Finder slugs: game maps land, location words no door, nulls.

## Evidence log

| # | Evidence | Standing |
| 1 | Permission absence device read | Empty |
| 2 | Approximate precise standing read | Empty |
| 3 | IP inference standing read | Empty |
| 4 | Data Safety location read | Empty |
| 5 | GPS absence read | Empty |
| 6 | Maps SDK absence read | Empty |
| 7 | Places absence read | Empty |
| 8 | Geofence absence read | Empty |
| 9 | Background location standing read | Empty |
| 10 | Manual alternative standing read | Empty |
| 11 | Privacy consent standing read | Empty |
| 12 | Finder location-door read | Empty |

## Copyable pick lines

Location road: [zero road stands / foreground picked / undecided]
Precision: [none asked stands / coarse first picked / undecided]
Precise grant: [no ask stands / precise with coarse picked / undecided]
IP place: [no derivation stands / IP place picked / undecided]
Data Safety: [no location stands / declaration update picked / undecided]
GPS fused: [zero fix stands / fused road picked / undecided]
Maps SDK: [zero map stands / Maps SDK picked / undecided]
Maps billing: [no Cloud stands / billing account picked / undecided]
Places search: [zero places stands / places road picked / undecided]
Geocoding: [zero geocode stands / geocode road picked / undecided]
Geofence: [zero boundary stands / geofence picked / undecided]
Background: [zero background stands / declaration road picked / undecided]
Manual place: [fixed labels stand / city entry picked / undecided]
Retention: [nothing stored stands / retention terms picked / undecided]
Finder door: [no door stands / location door picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S83, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 2,084 and rewards 31 plus 8 verified against staging tmp/hub-4c8 and the recovery zip before the packet.
Proposed: every foreground-location, coarse-first, precise-grant, IP-place, declaration-update, fused-fix, Maps-SDK, maps-billing, places-search, geocoding, geofence, background-declaration, manual-place, retention-terms and Finder-door road held as picks.
Gated: publish, Console entry, hosting, account, spend, build, device run, location enactment, maps enactment, geofence enactment, background-location enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S83 verifies permission absence, approximate precise standing, IP inference standing, Data Safety standing, GPS absence, maps absence, places absence, geofence absence, background standing, manual alternatives, privacy standing, Finder doors and Rewards absence on the rebuilt build. Nothing enacted.
