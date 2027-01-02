# Managed configuration, work profile and device policy readiness audit packet (Jan 1, 2027; Lane 4f7, 1.1.7 source, not published)

Scope: managed configuration, work profile and device policy whole as
one family, RestrictionsManager and application restrictions, the
android.content.APP_RESTRICTIONS meta-data and the managed
configuration schema XML in res/xml, getApplicationRestrictions and
the ACTION_APPLICATION_RESTRICTIONS_CHANGED receiver road,
DevicePolicyManager, device admin receiver and BIND_DEVICE_ADMIN,
work profile and managed profile standing, cross-profile apps and
intents, profile owner, device owner, organization-owned and
company-owned and fully managed standing, DPC, EMM and MDM roads,
managed Google Play and private app distribution, per-app VPN and
always-on VPN with setAlwaysOnVpnPackage and VpnService, config
values in JavaScript and settings that an admin could one day set,
sponsor and device-carrier perks implications with no carrier names
named, and framework React Native and Expo defaults read direct in
installed source, measured in source before any dependency, manifest,
theme, layout, behavior, account, server, spend or device claim.
Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden and
absent from every draft. Version 1.1.7 (versionCode 9), READY, NOT
BUMPED. Catalog 51 catalogued and 50 visible (Rewards flag-hidden).
Prior check exact: docs holds privacy and Data Safety, security
privacy threat model, network security, backup restore data transfer,
settings preferences, feature flags remote config, install delivery,
accounts authentication, Play Console declarations, store listing,
splash screen launch, predictive back, audio focus (Lane 4f3), drag
drop stylus pointer input (Lane 4f4), HDR refresh rate display color
(Lane 4f5) and screenshot recording recents privacy (Lane 4f6), but
no prior packet takes managed configuration, work profile and device
policy mechanism itself whole, so this packet takes that family and
cross-references those lanes, never redoing the feature-flag census,
the settings census or the capture census. Every Lane 4ah to 4f6
pick, allowBackup itself and the four retention calls still pending,
none pre-selected. Baseline first, file-loss named exact: staging
workspace/tmp/hub-4f6 stood at 250 files hash-matched file by file
against the main tree with zero clobbered or missing files restored,
recovery zip workspace/tmp/hub-4f6-recovery.zip at 288 entries,
6,228,966 bytes, SHA-256
46195d3d4a02c5a7aff0c10487fb5669436a26dd2e5d6424371c6a601a59cb8a,
testzip clean, and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4f6-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified
direct by count, size and digest before this packet. Logic 2,420
PASS enumerated and rewards 31 plus 8 re-enumerated, typecheck
clean, Hermes S1 to S110, Finder 51 catalogued and 50 visible,
App.tsx 15,346 bytes, before this packet. Restore check first in
the exec-created writer, and restore-check, write and verify ran as
one act. No publish, Console entry, dependency, manifest, theme,
layout, permission, behavior, account, server, spend, signing,
version bump or device run in this lane. This packet audits
readiness and holds every move for Aerick, the absent schema and
the unmeasured work-profile install first among them.

Official sources, read Jan 1, 2027: Android Developers, Build a
device policy controller,
https://developer.android.com/work/dpc/build-dpc.html?authuser=2
Android Developers, What's in Android 9 for enterprise apps,
https://developer.android.com/work/versions/android-9.0
Android Developers, What's new in Android 8.0 for enterprise,
https://developer.android.com/work/versions/android-8.0
Android Developers, What's new in Android 7.0 for enterprise,
https://developer.android.com/work/versions/android-7.0?hl=en
Android Developers, What's new for enterprise in Android 10,
https://developer.android.com/work/versions/android-10
Google for Developers, Work profile detection, Android Management
API, https://developers.google.com/android/management/work-profile-detection
Google for Developers, Android Enterprise feature list,
https://developers.google.com/android/work/requirements
Google for Developers, Work profile on company-owned device,
https://developers.google.com/android/work/requirements/work-profile-corporate
Re-read them against the actual build, the Play Console project in
hand and the device in hand before any managed call; the platform
wording that day governs over this packet, and no deadline, quota,
limit or rule stands here that a source above does not state.
Managed configuration facts used: managed configurations,
previously application restrictions, allow an organization IT admin
to remotely specify settings for apps; apps define the options in a
managed configuration schema XML file declared in the manifest
application element with meta-data android.content.APP_RESTRICTIONS
pointing at res/xml, the admin reads the schema through Google Play
APIs, whenever the app resumes it uses RestrictionsManager to check
the current configuration and conform UI and behavior, and it
listens for ACTION_APPLICATION_RESTRICTIONS_CHANGED; a DPC or EMM
applies configurations through the Play EMM API atomically at
install or directly from the DPC. Work profile facts used: a work
profile separates work apps and data from personal use on the same
device, a profile owner DPC provisions and manages it through
DevicePolicyManager, fully managed and company-owned devices can
also carry a work profile, cross-profile app switching rides
CrossProfileApps getTargetUserProfiles, getProfileSwitchingLabel
and startMainActivity for the same app installed in the other
profile, and work profile detection itself rides
DevicePolicyManager isProfileOwnerApp or a cross-profile intent
query, never a hub guess. Device policy facts used: device owners
and profile owners set policy through DevicePolicyManager, a DPC
declares a device admin receiver guarded by BIND_DEVICE_ADMIN,
owners can require work apps to connect through a specified VPN by
setAlwaysOnVpnPackage with lockdown exemptions on later versions,
and managed Google Play distributes approved and private apps to
managed profiles with silent install and managed configuration
management as EMM features. AEP standing exact: the Android
Enterprise feature list and partner program lines read this lane
govern EMM solutions and their solution sets, work profile on
personally-owned, work profile on company-owned, fully managed and
dedicated, and no AEP enrollment, EMM listing or managed
configuration guideline stands in this tree as a hub obligation, so
those lines stand as pick floors, never a present failure claim.
Whether a named device installs the hub into a work profile, an
admin schema renders in an EMM console, a restrictions change
broadcast arrives, cross-profile intents forward, or an always-on
VPN carries hub traffic is device evidence owed, and nothing in
this packet claims a managed outcome it has not seen.

## Census exact, twelve rows

1. SDK, config and manifest exact: android/app/build.gradle reads
   compileSdk, minSdkVersion and targetSdkVersion from
   rootProject.ext with no literal values in the app tree; the
   installed React Native 0.88.2 version catalog derives compileSdk
   37, targetSdk 36 and minSdk 24, so every managed configuration,
   work profile and device policy road named above sits inside the
   supported range as platform standing and never app code.
   app.json carries name The E Network, slug e-network-hub, version
   1.1.7, orientation portrait, userInterfaceStyle dark once,
   scheme enetworkhub, android package com.thenetwork.hub,
   versionCode 9, splash backgroundColor #05050D, adaptive icon
   backgroundColor #05050D and blockedPermissions
   READ_EXTERNAL_STORAGE and WRITE_EXTERNAL_STORAGE exact;
   permissions counts zero, plugins stands absent, and no managed,
   enterprise, work profile, device policy, VPN or restrictions
   config stands anywhere in app.json, with no app.config file in
   the tree. The single manifest declares INTERNET once, VIBRATE
   once, and the two legacy storage permissions each once with
   tools node remove; meta-data stands four times exact, every one
   expo.modules.updates, APP_RESTRICTIONS counts zero,
   BIND_DEVICE_ADMIN counts zero, no receiver, service or provider
   element stands, the two intent filters stand launcher and the
   enetworkhub scheme exact, queries names https VIEW exact,
   launchMode singleTask and portrait orientation stand on the
   activity, configChanges carries uiMode among its eight values,
   and allowBackup true stands retained undecided.

2. Managed configuration schema exact: no res/xml directory stands
   in android/app/src/main/res, which holds drawable, mipmap and
   values only, so no app_restrictions.xml, no restrictions schema,
   no restriction element, no restrictionType, no key, title or
   description schema field and no bundle or bundle_array road
   stands in the tree. APP_RESTRICTIONS counts zero in manifest,
   native and JavaScript sources, app_restrictions counts zero,
   RestrictionsManager counts zero, getApplicationRestrictions
   counts zero, applicationRestrictions counts zero, managed
   configuration counts zero as a phrase, managedConfiguration
   counts zero, managed config counts zero, restriction counts zero
   and restrictions counts zero in App.tsx, index.ts and src. An IT
   admin therefore has no schema to read through Google Play, no
   key to set in an EMM console and no value the hub would ever
   read on resume; managed configuration today is absent whole,
   not defaulted, not empty-valued and not silently conforming.

3. Restrictions change receiver exact:
   ACTION_APPLICATION_RESTRICTIONS_CHANGED counts zero in manifest,
   native and JavaScript sources, no broadcast receiver element
   stands, no RestrictionsReceiver, no permission request road, no
   notifyPermissionResponse and no dynamic restriction request
   stands in source, and onResume counts zero in JavaScript with
   AppState counts zero, so no app road is told when an admin
   changes a value, re-reads a bundle or changes what the activity
   displays next. Even a future schema without this receiver and a
   resume re-read would apply only at the next cold start the
   platform chooses, and the packet names that gap exact rather
   than calling a schema alone managed support.

4. DevicePolicyManager and device admin exact: DevicePolicyManager
   counts zero in app native and JavaScript sources,
   DeviceAdminReceiver counts zero, BIND_DEVICE_ADMIN counts zero,
   device_admin counts zero, DEVICE_POLICY_SERVICE counts zero,
   isProfileOwnerApp counts zero, isDeviceOwnerApp counts zero,
   setApplicationRestrictions counts zero, setAlwaysOnVpnPackage
   counts zero, wipeData counts zero, lockNow counts zero and
   setLockTaskPackages counts zero. MainActivity.kt carries
   setTheme before super.onCreate, createReactActivityDelegate and
   invokeDefaultOnBackPressed with moveTaskToBack exact, and
   MainApplication.kt carries the React Native load road exact; no
   admin component, provisioning intent, GET_PROVISIONING_MODE
   filter or policy call stands beside them. The hub is therefore
   never a DPC, never a profile owner, never a device owner and
   never a device admin in source, and no policy it sets can be
   claimed, because it sets none.

5. Work profile and cross-profile exact: work profile counts zero
   as a phrase in app native and JavaScript sources, workProfile
   counts zero, managed profile counts zero, managedProfile counts
   zero, cross-profile counts zero, crossProfile counts zero,
   CrossProfileApps counts zero, getTargetUserProfiles counts
   zero, startMainActivity counts zero, profile owner counts zero,
   profileOwner counts zero, device owner counts zero, deviceOwner
   counts zero, organization-owned counts zero, company-owned
   counts zero, fully managed counts zero, enterprise counts zero
   and organization counts zero. Profile stands 360 times and
   Profile 194 times in JavaScript, every one local game profile,
   perk profile or profile switcher wording, false positives
   exact and never a managed profile; work lands Finder doors on
   network and framework wording, false positive exact. The hub
   therefore neither detects a work profile, switches to its other
   instance, forwards a cross-profile intent, nor names which
   profile its save lives in; installed into a work profile by an
   admin it would run on platform separation alone, unmeasured.

6. DPC, EMM, MDM and managed Play exact: DPC counts zero in app
   native and JavaScript sources, EMM counts zero, MDM counts
   zero, managed Google Play counts zero as a phrase,
   managedGooglePlay counts zero, private app counts zero,
   enterprise binding counts zero, silent install counts zero and
   no Play EMM API, Android Management API, enrollment token, QR
   provisioning or zero-touch road stands in source, app.json or
   the gradle files. The five runtime dependencies stand expo,
   expo-file-system, expo-status-bar, react and react-native, and
   no enterprise, device policy, managed configuration or MDM
   package stands in package.json, package-lock.json or
   node_modules. Distribution today is the public road only as
   censused in prior lanes; no private app track, managed catalog
   approval, forced install or admin uninstall road exists to
   claim, and a sponsor or organization asking for managed
   distribution meets an absent road, not a configured one.

7. Per-app VPN and always-on VPN exact: per-app VPN counts zero as
   a phrase, always-on VPN counts zero, alwaysOnVpn counts zero,
   setAlwaysOnVpnPackage counts zero, VpnService counts zero,
   BIND_VPN_SERVICE counts zero and vpn counts zero lowercase in
   JavaScript, with VPN standing once exact in rewards anti-fraud
   wording naming VPN and proxy signals holding payouts for
   review, false positive exact and never a tunnel. No VPN app,
   tunnel, lockdown exemption, per-app allowed list or network
   policy stands in source; if an admin forces an always-on VPN on
   a work profile holding the hub, hub traffic rides that tunnel
   on platform standing alone, live boards, wallet reads and
   rewards calls alike, with no hub road detecting, exempting or
   naming it, and whether that breaks a fetch is device evidence
   owed.

8. Config values in JavaScript and settings exact: the only
   build-time config roads are EXPO_PUBLIC_REWARDS_VISIBLE gating
   Rewards flag-hidden, EXPO_PUBLIC_ANCHOR_FOCUS_TARGET defaulting
   wrapper, and EXPO_PUBLIC_EPLAY_API_URL unset in every current
   build, each inlined at bundle time and none readable or
   settable by an admin after install. Settings stand four toggles
   exact, confirmDestructive, largeText, reduceMotion and
   showOnboarding, with no managed, enterprise, work, policy,
   admin, VPN or restrictions field; config stands 75 times in
   JavaScript as build config, provider config keys and
   configuration wording in native gradle only, false positives
   exact and never a managed value. Policy stands 10 times as
   quarantine retention policy, Play policy review and network
   policy wording, and admin stands four times as server admin
   and emoji upload permission wording, false positives exact. No
   server URL, feature switch, sync rule or content gate in the
   tree can be admin-set today; every value an organization might
   want to govern is either build-time, user-set or hardcoded.

9. Sponsor and device-carrier perks implications exact, no carrier
   names: carrier stands 56 times, sponsor 149 times and perks 38
   times in JavaScript, every one the opt-in coarse bucket road,
   self-selected maker, tier, carrier and plan buckets stored
   locally, sponsorOffersEnabled false and prizePoolEnabled false
   exact, house perks cosmetic, quest and education only, no
   device identifiers, no carrier account access, no dangerous
   permission and no network in that lane. A managed deployment
   changes none of that in source: an admin cannot pre-opt a user
   in, cannot set or read a bucket through a schema that does not
   exist, cannot enable a sponsor offer by policy, and cannot
   turn a work-profile install into a sponsor cohort without the
   user's own opt-in tap, while a device-carrier sponsor asking
   for managed pre-configuration, silent enrollment or bucket
   reporting meets the same absent schema as row 2. The save
   export carries opted-in perk buckets exact as censused in Lane
   4f6, and a work-profile save export crosses the profile
   boundary only by the user's share tap, unmeasured on device.

10. Finder and labels exact: managed, managed config, work
    profile, enterprise, policy, admin, device policy,
    organization, company, vpn, config, restriction, restrictions,
    private app and google play Finder searches land no door,
    fifteen exact; work lands about-version, emoji-pack and
    esc-home on network wording, carrier and perks land
    device-perks, sponsor lands creator-studio, settings lands
    settings, profile lands profiles and shared-wallet, device
    lands device-perks, settings and profiles, and play lands six
    game doors, false positives and local doors named exact and
    never a managed door. 278 accessibilityLabel sites in the tsx
    sources name no managed, policy, admin, enterprise,
    organization, vpn or config state, zero each on label lines;
    label lines name work five times, profile 52 times, carrier
    nine times, sponsor 50 times, perk 36 times and settings 25
    times, so TalkBack speaks local profile, perk and sponsor
    standing exact while no spoken managed standing exists beside
    it.

11. Deep link and public copy exact: managed, work-profile,
    enterprise, policy, admin, organization, vpn, carrier, sponsor,
    perks, config, restriction, private-app and device-policy deep
    routes all parse null, fourteen exact, while home and more
    resolve exact and surface/settings, surface/device-perks and
    surface/profiles resolve exact, with bare cashout and rewards
    null flag-hidden. No link can enroll, provision, set a policy,
    opt into perks or enable a sponsor offer, navigation only,
    query and fragment ignored exact. Public copy names local
    profiles, settings, coarse device buckets, permissions
    internet and vibrate only and no account standing as censused
    in prior lanes; no managed configuration, work profile, device
    policy, enterprise, EMM, MDM or managed Google Play claim
    stands in public copy, store listing or legal copy. Any
    listing claiming enterprise-ready, work-profile support,
    managed deployment or admin control today would outrun this
    census whole.

12. Framework and program standing exact: installed expo is
    58.1.4, react-native is 0.88.2, expo-modules-core is 58.2.3 and
    the five runtime dependencies stand expo, expo-file-system,
    expo-status-bar, react and react-native, with no enterprise,
    policy or managed package in package, lockfile or
    node_modules. RestrictionsManager, APP_RESTRICTIONS,
    DevicePolicyManager, BIND_DEVICE_ADMIN, DeviceAdminReceiver,
    CrossProfileApps, setAlwaysOnVpnPackage, isProfileOwnerApp and
    ACTION_APPLICATION_RESTRICTIONS_CHANGED count zero in the
    installed React Native Android sources and zero in the
    installed Expo, expo-modules-core, expo-status-bar and
    expo-file-system sources read direct this lane, so no
    framework default declares a schema, registers a receiver,
    detects a profile or sets a policy behind app source. No AEP
    enrollment, EMM listing or managed guideline obligation stands
    in this tree, and an upgrade can add a managed road, a config
    plugin or a profile default with no diff in app source to
    review.

## Roads held apart, never one

The schema road, the restrictions read road, the change receiver
road, the work profile install road, the cross-profile road, the
device policy road, the managed distribution road, the VPN road,
the build-time config road and the sponsor perks road are ten
different roads. A schema without a RestrictionsManager read
declares keys nobody obeys; a read without a schema obeys keys no
admin can discover; either without the change receiver applies
late or never. Installing into a work profile separates data by
platform standing and configures nothing; cross-profile switching
moves the user between instances and moves no save with it. Being
managed by a DPC and being a DPC are opposite roads, and the hub
stands on neither. Managed Google Play distributes the binary and
sets no value by itself; an always-on VPN tunnels traffic and
governs no setting. Build-time EXPO_PUBLIC values freeze at bundle
time where an admin value must move after install, and sponsor
perks opt-in is a user consent road no policy road may silently
replace. allowBackup itself and the four retention calls stay
pending beside every road here, none pre-selected.

## Risk rows exact, ten

1. Schema absence sold as support: no APP_RESTRICTIONS meta-data,
   no res/xml schema and no RestrictionsManager read stand, while
   settings, config and profile wording reads enterprise-ready to
   a sponsor or organization reader; any managed claim today
   outruns the evidence log below whole.

2. Work-profile save separation surprise: profile wording is local
   game profiles only, with no work profile detection or
   cross-profile switch; a user with the hub in both profiles
   meets two separate saves, two perk opt-ins and no road naming
   which instance holds what.

3. Admin change silence: ACTION_APPLICATION_RESTRICTIONS_CHANGED,
   receiver, AppState and onResume re-read all count zero, so even
   a future schema applied by an EMM would change nothing the app
   notices until a cold start the platform chooses.

4. Policy collision unmeasured: a profile owner can disable
   capture, restrict sharing, force a VPN or wipe the work profile
   around the hub, and no hub road detects, names or degrades for
   any of it; save export, share sheets and live fetches ride
   policy standing alone.

5. Always-on VPN fetch break: setAlwaysOnVpnPackage and VpnService
   count zero and VPN stands once as anti-fraud wording, so a
   forced tunnel with lockdown can carry or block CoinGecko, RSS,
   wallet and rewards traffic with no hub exemption, detection or
   honest offline naming tied to the tunnel.

6. Sponsor pre-configuration ask: carrier, sponsor and perks
   roads are opt-in coarse buckets with sponsor offers and prize
   pool false exact; a device-carrier sponsor asking for managed
   pre-opt-in, silent bucket reporting or policy-enabled offers
   meets no schema, and building one would cut against the
   consent road as written.

7. Private distribution gap: DPC, EMM, MDM, managed Google Play
   and private app count zero, so an organization cannot silently
   install, force-update, catalog-approve or admin-remove the hub
   through any road this tree declares; public distribution is
   the only road standing.

8. Build-time config freeze: EXPO_PUBLIC values inline at bundle
   time and settings hold four user toggles only, so a server URL,
   rewards visibility or anchor target change for one organization
   means a new build today, never an admin value.

9. Rewards unhide under management: cashout, age, tax and
   anti-fraud VPN wording sit flag-hidden with no managed gate; an
   admin deployment unhiding Rewards by build flag would ship the
   money surface into a work profile with no policy, schema or
   profile standing named.

10. Framework inheritance trap: work profile separation, managed
    install, VPN tunneling and policy enforcement all arrive from
    platform and admin standing, never app-named; an upgrade or an
    EMM policy can move them with no app source diff to review,
    and the absent schema hides how much standing is inherited.

## Managed checks exact, ten, none run this lane

1. Install into a work profile beside a personal install, recording
   save, profile, perk opt-in and settings separation exact per
   instance.

2. Managed Google Play catalog and private app standing for the
   package, recording approval, silent install and forced update
   standing exact.

3. EMM console schema read for the package, recording no schema
   rendered and no key settable standing exact.

4. Restrictions change broadcast with no receiver standing,
   recording app silence and cold-start standing exact.

5. Cross-profile intent and app switch attempt between instances,
   recording forwarder, landing and save standing exact.

6. Always-on VPN with lockdown over live boards, wallet reads and
   rewards calls, recording carried, blocked and offline naming
   standing exact.

7. Profile owner capture, share and clipboard policy around save
   export, recording refused, blank or carried standing exact.

8. Finder managed, work profile, enterprise, policy, admin, vpn
   and config searches, recording no-door and false positive
   standing exact.

9. Settings four toggles and TalkBack order with managed state
   unnamed, recording spoken local standing exact.

10. Rewards tab absent, no rewards request made, and managed
    standing identical with the flag-hidden build, so no managed
    road leaks a hidden surface.

## Evidence log exact, twelve rows, all empty

1. Work profile install and save separation standing: empty.

2. Managed Google Play and private app standing: empty.

3. EMM console schema standing: empty.

4. Restrictions change receiver standing: empty.

5. Cross-profile switch and intent standing: empty.

6. Always-on VPN traffic standing per surface: empty.

7. Profile owner policy collision standing: empty.

8. Deep link managed landing standing: empty.

9. Finder managed doors on device: empty.

10. Spoken managed state standing: empty.

11. Merged manifest APP_RESTRICTIONS standing on rebuilt build:
    empty.

12. Rewards absence under managed checks: empty.

## Copyable pick lines held, twenty-two, none pre-selected

Schema road: [no schema stands / app_restrictions schema named / schema refused named]
Schema keys road: [none / server and feature keys named / content gate keys named]
Restrictions read road: [none / RestrictionsManager resume read named / native module named]
Change receiver road: [none / ACTION_APPLICATION_RESTRICTIONS_CHANGED named / cold start only named]
Work profile road: [platform separation stands / detection named / profile naming named]
Cross-profile road: [none / CrossProfileApps switch named / intent forwarding named]
Device policy road: [never a DPC stands / profile owner named / device admin named]
Provisioning road: [none / QR named / zero-touch named]
Managed distribution road: [public only stands / managed Google Play named / private app named]
EMM road: [none / EMM console support named / Android Management API named]
Per-app VPN road: [none stands / VPN app named / allowed list named]
Always-on VPN road: [admin tunnel rides stands / exemption named / detection named]
Config values road: [build-time stands / admin-set values named / user settings only named]
Settings road: [four toggles stand / managed field named / admin lock named]
Sponsor perks road: [opt-in buckets stand / managed pre-config named / sponsor schema refused named]
Carrier bucket road: [self-selected stands / admin-set refused named / reporting named]
Rewards managed road: [flag-hidden stands / managed gate before unhide named / policy check named]
Deep route road: [managed routes null stands / managed door named / enrollment route refused named]
Finder door: [no door stands / managed door named / enterprise door named]
Spoken managed labels: [none / label every managed, work and policy state]
Claim road: [no claim stands / enterprise claim named with evidence]
Tier road: [feature list stands as pick floor / AEP enrollment named]

## Built, proposed, gated

Built: derived target 36 with no managed configuration, work
profile or device policy feature declared, INTERNET and VIBRATE
declared with legacy storage removed, four expo updates meta-data
exact with APP_RESTRICTIONS and BIND_DEVICE_ADMIN zero, no res/xml
schema, no RestrictionsManager read, no restrictions change
receiver, no DevicePolicyManager, device admin, DPC, EMM or MDM
road, no work profile detection or cross-profile switch, no
managed Google Play or private app road, no per-app or always-on
VPN road with VPN anti-fraud wording false positive exact,
build-time EXPO_PUBLIC config and four settings toggles exact,
sponsor and device-carrier perks opt-in coarse buckets with
sponsor offers and prize pool false exact and no carrier names
named, rewards flag-hidden, deep managed routes null with local
surfaces resolving and cashout null flag-hidden, 278 labels naming
local standing with no managed state, framework managed roads
absent in installed source read direct, and the Finder, deep link
and label standings exactly as censused. Proposed: nothing in
this lane; every road above is a pick line, not a plan. Gated: any
schema, schema keys, restrictions read, change receiver, work
profile, cross-profile, device policy, provisioning, managed
distribution, EMM, per-app VPN, always-on VPN, config values,
settings, sponsor perks, carrier bucket, rewards managed, deep
route, Finder, spoken label, claim or tier move, allowBackup
itself and the four retention calls, all held for Aerick with none
pre-selected, version 1.1.7 (versionCode 9), READY, NOT BUMPED,
zero bundle bytes, C1 to C5 uncut, Hermes S111 verifies the census
on the rebuilt build before any managed claim stands.
