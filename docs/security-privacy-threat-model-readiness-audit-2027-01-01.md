# Security and privacy threat-model readiness audit packet (Jan 1, 2027; Lane 4bh, 1.1.7 source, not published)

Recovered in Lane 4bj from the Lane 4bh guards, README
and checklist after the original file was lost; every
figure guard-pinned, none upgraded. Shell 15,346
bytes, Rewards flag-hidden, version 1.1.7 versionCode
9 READY NOT BUMPED, catalog 51/50, prior picks and
retention calls pending. No publish, Console, hosting,
account, spend, build, device, WebP, rewards, copy,
allowBackup flip, signing, fingerprint, version,
dependency, config or security enactment.

Official sources, read Jan 1, 2027:
https://mas.owasp.org/MASVS/03-Using_the_MASVS/
https://developer.android.com/identity/data/autobackup
https://developer.android.com/privacy-and-security/security-config
risks/unsafe-use-of-deeplinks
security-best-practices
https://docs.expo.dev/eas/environment-variables/manage/
answer/10787469
Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Assets actors exact. The crown jewels are integrity and privacy
of save, profiles, watch address, typed text; actors
user, other apps, link senders, feed operators, code
holders. Six Share.share, ten Linking.openURL, thirty
TextInput tokens, zero WebView, zero AsyncStorage.
2. Exported exact. One exported activity, scheme
enetworkhub unverified, no autoVerify, any app can claim it;
parser allowlist gates: rewards null, unknown tab null.
3. Save code exact. Plaintext JSON, SHA-256 checksum
only, edited payload recomputed imports clean; checksum
does not prevent editing. Legacy bare payload imports.
4. Import caps absent. No length
cap stands before JSON.parse, no MAX_IMPORT constant.
5. Feeds exact. Five https endpoints, four RSS plus
CoinGecko, http story link passes parser to browser.
6. Wallet exact. Watch address only, seed and 64-hex
key shapes reject, unsigned quest proof,
signing authority user-only external.
7. Rewards exact. Hidden is not absent, 86.3 KiB in
bundle, EXPO_PUBLIC_REWARDS_VISIBLE and
EXPO_PUBLIC_EPLAY_API_URL in .env.example.
8. Storage exact. Ten document
files stand in Paths.document plaintext, allowBackup
true, no dataExtractionRules, zero console sites.
9. Permissions exact. INTERNET, VIBRATE, two blocked
removed tools:node remove, updates disabled,
every fix rides a store release.
10. Supply chain exact. Five dependencies, 492 lock
entries, audit endpoint denied, four CI actions major
tag, contents read, debug keystore storePassword
android. Anyone can
therefore build a package with the same signing identity.
11. Network config exact. No Network Security Config,
no pinning, platform cleartext default, TLS only gate.
12. Evidence absent. No hostile-link, restore, audit
or enrollment result; derived only.

## Risk rows

| # | Risk | Standing |
| 1 | Scheme claimed hostile | Unverified, allowlist only |
| 2 | Edited save imports | Plaintext checksum only |
| 3 | Oversized paste stall | No cap before parse |
| 4 | Http story downgrade | Https feeds, http link passes |
| 5 | Seed key paste | Shapes rejected never echoed |
| 6 | Hidden read absent | 86.3 KiB in bundle |
| 7 | Backup resurrection | allowBackup true no rules |
| 8 | Fix ships slow | Updates disabled store only |
| 9 | Dependency hole unseen | 492 entries audit denied |
| 10 | Same-identity package | Tracked debug keystore |

## Device and build checks exact, ten, none run this lane

1. Hostile scheme claim drill, refusals exact.
2. Edited save recomputed checksum drill.
3. Oversized paste drill.
4. Http story link tap drill.
5. Seed and key shape rejection drill.
6. Rebuilt bundle Rewards and env read.
7. Backup restore and resurrection read.
8. Rebuilt manifest read exact.
9. Dependency audit when endpoint answers.
10. Signing fingerprint read.

## Evidence log

| # | Evidence | Standing |
| 1 | Hostile link drill | Empty |
| 2 | Edited save standing | Empty |
| 3 | Oversized paste | Empty |
| 4 | Http link standing | Empty |
| 5 | Shape rejections | Empty |
| 6 | Bundle Rewards read | Empty |
| 7 | Backup restore | Empty |
| 8 | Manifest read | Empty |
| 9 | Dependency audit | Empty |
| 10 | Fingerprint read | Empty |
| 11 | Threat sign-off | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Threat model: [adopt / census / undecided]
Save code: [signed / checksum stands / undecided]
Import caps: [named / uncapped / undecided]
Backup rules: [named / stands / undecided]
Link trust: [verified links / scheme stands / undecided]
Feed links: [https only / http passes / undecided]
Network config: [named / default / undecided]
Pinning: [pin / none / undecided]
Rewards bundle: [strip / ships hidden / undecided]
Dependency gate: [CI audit / manual / undecided]
Action pinning: [SHA / major tag / undecided]
Repository trust: [protection / stands / undecided]
Signing road: [enrolled / debug stands / undecided]
Update road: [OTA / store only / undecided]
Logging road: [logger / zero stands / undecided]
Promotion: [hold / enact picked / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: packet, twelve census, ten risks, ten checks,
twelve empty evidence, sixteen picks, Hermes S55,
zero bundle bytes, twelve guards. Proposed: roads
held. Gated: publish, Console, hosting, account,
spend, build, device, WebP, rewards, copy, backup,
signing, fingerprint, version, dependency, config,
security enactment. Catalog 51/50, shell 15,346,
C1 to C5 uncut. Nothing enacted.
