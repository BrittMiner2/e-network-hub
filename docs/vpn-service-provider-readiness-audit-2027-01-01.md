# VPN service provider readiness audit packet (Jan 1, 2027; Lane 4g2, 1.1.7 source, not published)

Scope: VPN service provider readiness whole as its own provider
family, the hub as the VpnService other apps and the system would
trust with device traffic, BIND_VPN_SERVICE in the manifest, the
android.net.VpnService SERVICE_INTERFACE intent filter,
VpnService.prepare consent, the Builder TUN interface with
addAddress, addRoute, addDnsServer, setMtu, setSession and
establish, protect on the tunnel socket, packet read and write on
the interface file descriptor, onRevoke, always-on with
SERVICE_META_DATA_SUPPORTS_ALWAYS_ON, isAlwaysOn and
isLockdownEnabled, per-app allowed and disallowed application
lists with allowBypass, and the gateway, protocol and encryption
roads behind any tunnel, measured in source before any
dependency, manifest, service, layout, behavior, account, server,
spend or device claim. This packet distinguishes two neighbour
families whole: the managed configuration work profile device
policy packet (Lane 4f7, S111), where an admin or DPC could force
an always-on or per-app VPN over this hub and the hub is the
managed client, never the provider; and the network security
packet (Lane 4bc), where Network Security Config, cleartext,
pinning and TLS protect this hub own fetch traffic and no tunnel
for other apps exists. Neither makes the hub the VPN service.
Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden
and absent from every draft. Version 1.1.7 (versionCode 9),
READY, NOT BUMPED. Catalog 51 catalogued and 50 visible (Rewards
flag-hidden). Prior check exact: docs holds managed configuration
work profile device policy (Lane 4f7, per-app and always-on VPN
distinguished in one row as admin roads), network security (Lane
4bc, hub own traffic), security privacy threat model, offline
airplane mode, install delivery, and the provider pattern packets
accessibility service provider (Lane 4g0, S114) and autofill
service provider (Lane 4g1, S115), but no prior packet takes the
hub as VPN service provider whole, so this packet takes that
family and cross-references those lanes, never redoing the managed
census or the network-security census beyond the exact provider
boundary. Every Lane 4ah to 4g1 pick, allowBackup itself and the
four retention calls still pending, none pre-selected. Baseline
first, file-loss named exact: staging workspace/tmp/hub-4g1 stood
at 255 files hash-matched file by file against the main tree with
zero clobbered or missing files in staging, recovery zip
workspace/tmp/hub-4g1-recovery.zip at 293 entries (255 files, 38
directories), 6,284,871 bytes, SHA-256
1a9febe11ef260578bba05a4554e10b1982b4a74d1249a863a8dc29178e71102,
testzip clean, and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4g1-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified
direct by count, size and digest before this packet; the main tree
matched staging file for file apart from build artifacts, so
restore copied zero files and clobbered zero files. Logic 2,480
PASS enumerated and rewards 31 plus 8 re-enumerated, typecheck
clean, Hermes S1 to S115, Finder 51 catalogued and 50 visible,
App.tsx 15,346 bytes, before this packet. Restore check first in
the exec-created writer, and restore-check, write and verify ran
as one act. No publish, Console entry, dependency, manifest,
service, permission, layout, behavior, account, server, spend,
signing, version bump or device run in this lane. This packet
audits readiness and holds every move for Aerick, the absent
provider service and the absent gateway first among them.

Official sources, read Jan 1, 2027: Android Developers, VPN
developer guide,
https://developer.android.com/develop/connectivity/vpn
Android Developers, VpnService API reference,
https://developer.android.com/reference/android/net/VpnService
Android Developers, networking and telephony for device policy
controllers, https://developer.android.com/work/dpc/network-telephony
Google Play Console Help, understanding Google Play VpnService
policy,
https://support.google.com/googleplay/android-developer/answer/12564964
Android Developers, network security configuration,
https://developer.android.com/privacy-and-security/security-config
Re-read them against the actual build, the Play Console project in
hand and the device in hand before any VPN service call; the
platform wording that day governs over this packet, and no
deadline, quota, limit or rule stands here that a source above
does not state. Provider facts used: VpnService is the base class
for applications to extend and build their own VPN solutions; it
creates a virtual network interface, configures addresses and
routing rules and returns a file descriptor to the application,
and the app reads outgoing IP packets from that descriptor,
encrypts and sends them to a VPN gateway, and writes incoming
decrypted packets back. A provider declares a service element
whose android:name points to its VpnService subclass, whose
android:permission is BIND_VPN_SERVICE so only the system can
bind, and whose intent-filter action matches SERVICE_INTERFACE,
android.net.VpnService; the system can then start and stop the
service when needed, always-on included. Consent facts used: user
action is required the first time an application creates a VPN
connection, VpnService.prepare returns an activity intent when
the person has not already given permission and null when already
prepared, only one app can be the current prepared VPN service
per user or profile, starting a new service automatically stops
an existing one, prepare must be called every time because the
person might have set a different app since, and the right can be
revoked at any time with onRevoke closing the descriptor and
shutting the tunnel down gracefully. Connect order used: call
prepare and launch the returned intent if non-null, start the
service when prepared, protect the tunnel socket so its traffic
stays outside the system VPN and avoids a circular connection,
connect the socket to the gateway, supply negotiated parameters
to a Builder and call establish, then move packets; the app also
owes manual start and stop controls, first-time configuration
before always-on connects, and a non-dismissible notification
while active, and on Android 8.0 and higher a system-started VPN
app must promote itself to the foreground or the system shuts it
down. Always-on and lockdown facts used: always-on VPN, from
Android 7.0, lets the system start the service when the device
boots and keep it running while the device or work profile is on,
the person or an IT admin can force all traffic to use the VPN
with the block connections without VPN switch, which is lockdown,
and the system then blocks any network traffic that does not use
the VPN; an app that cannot support always-on can opt out on
Android 8.1 and higher by setting the
SERVICE_META_DATA_SUPPORTS_ALWAYS_ON meta-data to false, which
disables the Settings options controls, and isAlwaysOn and
isLockdownEnabled report the mode to the service. Per-app facts
used: a VPN app can filter which installed apps send traffic
through the connection with an allowed list or a disallowed list
but not both, no list sends all traffic through the VPN, the
lists are set on the Builder before establish and a new
connection is needed to change them, allowBypass lets apps bypass
the VPN and select their own network, and under lockdown apps
outside the lists lose their network connection. Managed facts
used, distinguished: a device policy controller in device owner
or profile owner mode can force work traffic through a specified
always-on VPN app that cannot be bypassed, setAlwaysOnVpnPackage
names that package, lockdown stops leaks when the service
disconnects, and on a company-owned device the user is not
required to confirm a consent dialog for an always-on VPN; being
forced through another app tunnel, and being the tunnel, are
opposite roads, and Lane 4f7 holds the first. Network security
facts used, distinguished: Network Security Config, cleartext
policy, trust anchors and pinning govern how this hub own HTTPS
fetch traffic is protected on whatever network carries it, VPN or
not; none of them creates an interface, routes another app
packets or encrypts traffic to a gateway, and Lane 4bc holds that
census. Play policy facts used: every app that uses VpnService
must complete the Play Console declaration form, only apps that
use VpnService and have VPN as their core functionality can
create a secure device-level tunnel to a remote server, the
service cannot collect personal and sensitive user data without
prominent disclosure and consent or redirect or manipulate other
apps traffic for monetisation, use must be documented in the Play
listing, data from the device to the tunnel endpoint must be
encrypted, and the prominent disclosure must sit inside the app
in normal usage, describe the data accessed through the API and
how it is used or shared, require affirmative consent, and stand
apart from the privacy policy and other disclosures. None of
these managed, network-security or policy roads, and no fetch,
link or anti-fraud word in this hub, makes the hub a VPN service,
a VPN client or a tunnel endpoint.

## Census exact, twelve rows
1. SDK and manifest standing: derived compileSdk 37, targetSdk 36,
minSdk 24 from the React Native version catalog read direct, so
the Android 7.0 always-on floor sits at minSdk exact and the
Android 8.0 foreground promotion and 8.1 opt-out roads need API
gates above it, manifest INTERNET and VIBRATE only as granted
permissions with legacy storage tools:node remove rows standing,
four expo updates meta-data, allowBackup true standing undecided,
singleTask MainActivity exported true, portrait
screenOrientation, no service element at all and no res/xml
folder at all, so no service of any family, VPN included, is
declared, and no networkSecurityConfig attribute stands either.
2. Provider class absence exact: VpnService 0 as a word in
JavaScript, native Kotlin, manifest and resources,
BIND_VPN_SERVICE 0, android.net.VpnService 0, SERVICE_INTERFACE
0, SERVICE_META_DATA_SUPPORTS_ALWAYS_ON 0 and onRevoke 0; the hub
cannot be prepared, bound or started as the device VPN service,
holds no label there, and no system bind road exists for another
app traffic to reach it.
3. Prepare and consent absence exact: prepare as a VpnService call
0, consent activity 0, connection request dialog road 0, manual
start and stop controls 0 and non-dismissible active notification
0 in hub code; the hub never asks to become the current VPN
service, never displaces another VPN app, and no consent funnel
exists to measure.
4. Builder and tunnel absence exact: VpnService.Builder 0 with
Builder hits standing only as Builder Quests and deck builder
copy, establish 0, addAddress 0, addRoute 0, addDnsServer 0,
setMtu 0, setSession 0, setConfigureIntent 0, setBlocking 0,
addFamily 0, ParcelFileDescriptor 0 and TUN interface 0; no
virtual interface is configured, no packet is read, encrypted or
written, and no gateway socket exists to protect, protect
standing once inside replay protection copy exact.
5. Always-on and lockdown absence exact: always-on VPN 0 as a
phrase, alwaysOnVpn 0, isAlwaysOn 0, isLockdownEnabled 0,
lockdown 0, block connections without VPN 0 and supports
always-on meta-data 0; the system cannot start this hub at boot
as a VPN, no lockdown exemption or block stands, and no opt-out
meta-data is declared because no service exists to opt out.
6. Per-app absence exact: per-app VPN 0 as a phrase,
addAllowedApplication 0, addDisallowedApplication 0, allowBypass
0 and allowed or disallowed application list 0; no installed app
is filtered into or out of a hub tunnel, and the split routing
question has no current answer to widen.
7. Managed distinction held: DevicePolicyManager 0,
setAlwaysOnVpnPackage 0, isAlwaysOnVpnLockdownEnabled 0, profile
owner and device owner 0 from Lane 4f7 standing; if an admin
forces an always-on VPN over the work profile, hub traffic rides
another app tunnel as managed client, and nothing in this hub
sets, names or detects that package today.
8. Network security distinction held: networkSecurityConfig 0,
cleartextTrafficPermitted 0, usesCleartextTraffic 0, certificate
pinning 0, private DNS road 0 and ConnectivityManager,
NetworkCapabilities and TRANSPORT_VPN 0 in hub code, fetch
standing 3 as the live data and flag-hidden Rewards seams over
HTTPS with http 0; TLS on hub own fetches is Lane 4bc standing,
never a device tunnel, and the hub does not even detect whether
a VPN carries it today.
9. Protocol and gateway absence exact: WireGuard 0, OpenVPN 0,
IKEv2 0, IPsec 0, tun2socks 0, gateway 0 in code, tunnel 1 as a
flag-hidden Rewards comment that a tunnel drop must not sign you
out, proxy 1 and VPN 1 together in flag-hidden Rewards anti-fraud
wording naming VPN and proxy signals holding payouts for review,
false positives exact and never a tunnel; no server, endpoint,
key exchange, account or encryption road stands anywhere.
10. Foreground and lifecycle absence exact: foreground service
type for VPN 0, FOREGROUND_SERVICE permission 0, boot receiver 0
and setUnderlyingNetworks 0; no background start, promotion,
network handover or restart road exists, because no service
exists to start.
11. Finder, deep links and labels standing: Finder queries vpn,
virtual private network, tunnel, proxy, always-on, lockdown,
per-app, gateway, dns, security, connectivity and internet return
no door, network lands emoji-pack and about-version, settings
lands settings, wallet lands erainbow and shared-wallet and
privacy lands privacy-terms and device-perks as the local false
positives exact, deep vpn, vpn-service, tunnel, proxy, always-on,
lockdown, per-app-vpn, gateway, dns, network and connectivity
routes null while home, more and surface/settings resolve and
cashout and rewards stay null, and 278 accessibility labels stand
with no VPN state spoken.
12. Framework and Rewards standing: five dependencies held (expo
~58.1.4, expo-file-system ~58.0.18, expo-status-bar ~58.0.6, react
19.3.0, react-native 0.88.2), no plugins and no permissions key in
app.json, framework VpnService and BIND_VPN_SERVICE absent in
installed React Native and Expo Android source and manifests read
direct, so no library tunnel ships by accident, and Rewards
flag-hidden and absent from every draft, its VPN anti-fraud
wording gated and unshipped.

## Roads held apart, never one
Riding a VPN an admin forced, fetching over TLS, detecting a VPN
transport, asking prepare consent, being the VpnService the
system binds for the whole device, running always-on under
lockdown and filtering per-app lists are seven different roads
with seven different consent, privacy, policy and Play surfaces.
INTERNET permission answers that hub fetches may leave the device;
BIND_VPN_SERVICE answers who the system trusts to route every app
traffic. Network Security Config answers how hub own HTTPS is
verified; Builder establish answers whose packets enter a TUN
interface. setAlwaysOnVpnPackage answers which package an admin
forces; SERVICE_META_DATA_SUPPORTS_ALWAYS_ON answers whether
this service can be that package. A VPN word in anti-fraud copy
answers what holds a payout for review; prepare answers who may
displace the current VPN. None of these is evidence for another,
and no copy may borrow the strongest word, VPN, for the weakest
road, an HTTPS fetch that a stranger tunnel might carry.

## Risk rows exact, ten
1. Identity risk: adding a provider service by config plugin turns
a content hub into the device VPN candidate in Settings; the
consent dialog, service label, settings presence and support
burden arrive before any gateway does, and users who prepare it
expect every app traffic carried, not one tab protected.
2. Core functionality risk: Play policy lets only apps with VPN as
core functionality create a secure device-level tunnel, with a
declaration form, listing documentation and endpoint encryption
owed; a hub whose core is news, games and briefings cannot borrow
the tunnel for a side feature without the policy answer first.
3. Custody risk: a provider sees device traffic metadata and, where
TLS ends or DNS runs through it, far more; logging, retention,
sharing and Data Safety truth need prominent disclosure and
affirmative consent inside the app before any bind, never a
privacy policy paragraph alone.
4. Displacement risk: only one VPN service runs per user or
profile, so preparing this hub stops the VPN the person relies
on, and being displaced mid-task strands traffic; lifecycle,
revoke, restart and failure copy are product work, never a
manifest row.
5. Lockdown risk: always-on with block connections without VPN
turns a tunnel failure into a device-wide outage, apps outside
per-app lists lose connectivity exact, and captive portal,
metered and roaming roads need named answers before any
always-on claim.
6. Per-app risk: allowed and disallowed lists are mutually
exclusive, set before establish and changed only by a new
connection; a wrong list leaks the apps meant to be protected or
breaks the apps meant to bypass, and split routing copy must say
which, exact.
7. Gateway risk: protocol, endpoint, key exchange, DNS handling,
IPv6, MTU and packet loop performance are the product; a Builder
interface with no audited gateway and no encryption proof is a
black hole with a consent dialog, and battery and thermal cost
land on the person.
8. Managed collision risk: a work profile always-on VPN set by a
DPC and a personal provider service in the same hub answer to
different owners; consent, lockdown and per-app answers must not
merge, and Lane 4f7 picks stand beside this packet, never inside
it.
9. Prebuild risk: service elements, bind permissions, intent
filters and meta-data added by hand can be eaten or duplicated by
Expo prebuild unless the config road is picked first; config-first
stands for every native row in this family, with merged manifest
proof before any Settings claim.
10. Store risk: VPN, tunnel, private, secure and no-log words in
listing copy without the mechanism, gateway, disclosure and
device evidence behind them invite rejection and refunds of
trust; listing words wait for the shipped road and its evidence,
allowBackup and quarantine retention still pending beside them.

## VPN checks exact, ten, none run this lane
1. Settings absence: on the rebuilt build, open VPN settings,
confirm The E Network is absent from installed VPN apps and
record the active VPN name exact without changing it.
2. Consent absence: walk every visible surface and record that no
VPN connection request dialog, prepare prompt or start stop
control appears, Rewards flag-hidden.
3. Always-on absence: record that no always-on or block
connections without VPN control exists for this hub in Settings,
exact against row 5.
4. Managed ride: under a test work profile with an always-on VPN
forced by a DPC, walk live boards and record traffic standing as
managed client only, exact against Lane 4f7.
5. Lockdown ride: with a third-party always-on VPN and lockdown
on, record hub fetch standing and failure copy exact, with no hub
exemption claimed.
6. Per-app ride: with a third-party per-app VPN excluding and then
including this hub, record fetch standing per list exact.
7. Network security distinction: confirm hub fetches stay HTTPS
with no cleartext under VPN and non-VPN networks alike, exact
against Lane 4bc.
8. Merged manifest dump: from the rebuilt build, dump the merged
manifest and confirm no service element, no BIND_VPN_SERVICE and
no always-on meta-data rides in from a library, exact against
row 1.
9. Play declaration read: in Play Console, read the VpnService
declaration and data safety questions against this packet without
answering, and record which answers a provider road would force.
10. Hermes S116 exactness: run profile:hermes S1 to S116 on the
rebuilt build and fill the S116 row from device truth only.

## Evidence log exact, twelve rows, all empty
1. VPN settings absence record: [ ]
2. Consent dialog absence record: [ ]
3. Always-on control absence record: [ ]
4. Managed always-on ride record: [ ]
5. Lockdown ride record: [ ]
6. Per-app list ride record: [ ]
7. HTTPS under VPN record: [ ]
8. Merged manifest service permission dump: [ ]
9. Play Console declaration read: [ ]
10. Gateway encryption design review record: [ ]
11. Disclosure consent copy review record: [ ]
12. Hermes S116 device row: [ ]

## Copyable pick lines held, twenty-two, none pre-selected
Provider stance: [ ] never provider / provider later / partner service
Service class: [ ] no VpnService / native service build / decide later
Bind permission: [ ] never BIND_VPN_SERVICE / declare with policy proof / decide later
Config road: [ ] config-first plugin / hand manifest / no native rows
Prepare consent: [ ] never prepare / consent funnel design first / decide later
Core functionality: [ ] VPN never core / VPN core pivot / permitted category named
Gateway road: [ ] no gateway / owned gateway design / partner gateway
Protocol road: [ ] none / named protocol with audit / decide with gateway pick
Encryption proof: [ ] none / endpoint encryption proof / decide later
Always-on stance: [ ] opt out meta-data / support always-on / never provider
Lockdown stance: [ ] never lockdown / lockdown with outage copy / decide later
Per-app lists: [ ] no lists all traffic / allowed list / disallowed list
Bypass road: [ ] no allowBypass / bypass named apps / decide later
DNS road: [ ] system DNS stands / tunnel DNS design / decide later
Logging stance: [ ] no tunnel no logs / no-log design proof / decide later
Disclosure road: [ ] no traffic claim / prominent disclosure first / decide later
Managed road: [ ] Lane 4f7 picks stand / DPC road later / never managed
Network security road: [ ] Lane 4bc picks stand / config later / decide later
Detection road: [ ] never detect VPN / transport detection later / decide later
Privacy copy: [ ] no VPN claim / claim shipped road only / decide later
Listing claim: [ ] no VPN words / claim shipped road only / decide later
Tier pick: [ ] client evidence first / provider build later / never provider

## Built, proposed, gated
Built: this audit packet, twelve census rows, ten risk rows, ten
device checks none run, twelve empty evidence rows, twenty-two
copyable pick lines held, twelve guards, Hermes S116, README and
checklist mirror, audit-bundle and bundle-next zero-byte lines, C1
to C5 uncut, audit priced at zero bundle bytes. Proposed: nothing
in product; every provider service, consent, Builder tunnel,
gateway, protocol, always-on, lockdown, per-app, bypass, DNS,
logging, disclosure, managed and detection road above is a pick
line, not a plan. Gated: Aerick picks first, then Play core
functionality and declaration answers, config-first native rows,
merged manifest proof, gateway and encryption design, prominent
disclosure and consent where owed, device evidence from the ten
checks, and a fresh approval before any VPN service, bind
permission, device traffic access or listing claim. Nothing
published, no Play Console entry, no dependency, manifest,
service, layout, permission, behavior, account, server, spend,
signing or version change; allowBackup itself and the four
retention calls still pending, none pre-selected, READY, NOT
BUMPED at 1.1.7 and versionCode 9, logic 2,492 PASS after the
twelve guards, rewards 31 plus 8, typecheck clean.
