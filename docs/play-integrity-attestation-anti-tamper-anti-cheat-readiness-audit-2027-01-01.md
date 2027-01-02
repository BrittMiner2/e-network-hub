# Play Integrity, attestation, anti-tamper and anti-cheat readiness audit packet (Jan 1, 2027; Lane 4c6, 1.1.7 source, not published)

Scope: every integrity, attestation, root, emulator, debugger, tamper, signature, obfuscation, save-editing, PvP-cheating, rewards-fraud and device-binding road this hub has, hides or lacks, measured in source before any Console, hosting, account or device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Prior check exact: docs holds security and privacy threat model (Lane 4bh, actors and surfaces whole), network security (Lane 4bc), Play App Signing and key management (Lane 4at, keys whole), multiplayer and PvP (Lane 4c1, local play whole), accounts and session (Lane 4c0) and feature flags (Lane 4c5), but no prior packet takes Play Integrity, attestation, anti-tamper and anti-cheat whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch, never redoing them. Every Lane 4ah to 4c5 pick, allowBackup itself and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4c5 at 219 files hash-matched against the main tree with zero clobbered files to restore, tmp/hub-4c5-recovery.zip test-clean at 257 entries and 219 files, 5,866,282 bytes, SHA-256 7658db721d8e0d43c8d58e01e170c0a5c02a6ac4be79bae9526441080891c1ef, the e-network-hub-ci-verify copy hash-matched to the same digest, logic 2,048 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console entry, hosting, account, spend, build, device run, integrity enactment, attestation enactment, anti-tamper enactment, anti-cheat enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: Google Play Integrity API overview, https://developer.android.com/google/play/integrity
Android Developers, Enable app optimization with R8, https://developer.android.com/topic/performance/app-optimization/enable-app-optimization
Static census only; no integrity verdict, attestation result, root, emulator, debugger or tamper result exists on device, server or Console. Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Integrity API exact. The client seam stands built and the native road stands absent: rewardsClient carries an optional getIntegrityToken seam bound to one earn or cashout action, withIntegrity sends integrityToken plus clientTimestampMs only when a seam answers, a seam throw or null answer sends no token field at all, and RewardsScreen passes no getIntegrityToken, so this build never mints a token. Verdict words stand ready in plain copy, pass, weak, fail and skipped parsed strict, weak on earn proceeds into hold review, weak on cashout holds the cashout, fail stops the action, skipped names itself prototype rules. Zero Play Integrity dependency stands in five runtime dependencies, no com.google.android.play integrity library in build.gradle, no native module, no Console integrity configuration read, and health flags integrityConfigured and integrityRequired parse absent as unknown, never as configured. The verdict decision belongs on a server that decrypts and checks the token against the action; nothing in this build can ask Google the question yet.
2. SafetyNet exact. Zero SafetyNet stands and zero should ever land: no SafetyNet client, attestation call, nonce road or dependency appears anywhere in source, and the one attestation word in the rewards anti-bot rules names Play Integrity and App Attest, never SafetyNet. SafetyNet Attestation is the retired road, deprecated for Play Integrity and shut down, with calls stopped from Jan 31, 2025, so any guide, snippet or package still wiring SafetyNet is stale on arrival. This hub starts clean on the current road or not at all; there is no legacy verdict to migrate, no old nonce format to honour and no dual-stack period to run.
3. Root exact. Zero root detection stands: no Magisk, Frida, RootBeer, jailbreak, su binary, build-tags or bootloader check exists in source, and the word rooted appears only as card flavour in ESC gear copy. Nothing reads device integrity labels, because no integrity token is minted, so a rooted, unlocked or uncertified device runs this local hub exactly like a certified one today. That standing fits a local single-player build with no account, no leaderboard integrity claim and Rewards flag-hidden; it stops fitting the day cashable rewards, online PvP stakes or prize roads open, and the honest gate then is a server-read device verdict with a hold and appeal road, never a client-side root guess that punishes on a string match.
4. Emulator exact. Zero emulator detection stands: no emulator, virtual-device, fingerprint, hardware-model or sensor-absence check exists in source, and emulator appears only inside the rewards anti-bot rule naming velocity, emulator, VPN and multi-account signals as payout-hold review inputs. No virtual integrity label is read, no farm pattern is counted and no session is challenged. A desktop emulator can run the local game, edit its own save and farm nothing cashable, because E Points pay no money and local PvP pays no points; the emulator road only gains teeth beside server-verified rewards, where the verdict, velocity and payout identity reads belong together on the server.
5. Debugger exact. Zero debugger or instrumentation defence stands: no debugger-attached check, ptrace guard, Frida or hook detection, breakpoint trap or timing tripwire exists in source, and the manifest sets no debuggable attribute, so release debuggability rides the build type default while the checked-in release still signs with the debug key, Lane 4at whole. Hermes bytecode and R8 names raise the reading cost, they stop no attached process on a device the owner controls. Nothing here promises anti-debug protection, and no copy claims it; a future cashable road needs server-side verdicts and transaction binding, because any purely client-side debugger check can be patched out of the same binary it guards.
6. Tamper exact. Tamper evidence stands checksum-deep and no deeper: save exports, opponent snapshots, watchlist records and the unsigned NFT manifest carry SHA-256 or FNV-1a checksums that catch corruption, truncation and casual edits, and the source says plain in each place that a checksum does not prevent editing. No code-signing self-check, bundle hash pin, certificate pin, resource hash or runtime integrity read stands in the app, allowBackup stands true with no backup rules, and the save lives as plain JSON in the app-private document directory. A repacked or modified build is indistinguishable to this code today; Play app-recognition verdicts are the road that names a modified or unrecognized version, and that road is unbuilt.
7. Signature exact. The signing standing is the sharpest line in this packet: build.gradle carries one signing config, debug, with the checked-in debug.keystore, and the release build type signs with that same debug config under a caution comment naming the production keystore still to generate. No release keystore, Play App Signing enrollment read, upload certificate fingerprint or certificate digest stands in source, cross-referenced to Lane 4at where the key packet stands whole. Until a real release key and Play App Signing stand enrolled, app integrity has no recognized certificate to recognize, sideload and store builds cannot be told apart by verdict, and no signature claim of any kind is made in copy.
8. R8 and obfuscation exact. R8 stands switched on for release code and unproven on a built artifact: gradle.properties sets android.enableMinifyInReleaseBuilds=true, the release build type wires minifyEnabled from that property with proguard-android-optimize.txt plus proguard-rules.pro, and shrinkResources rides a separate property that stands absent, so resource shrinking reads false. The keep file holds two broad rules, reanimated and react turbomodule packages kept whole, with no mapping-file custody, deobfuscation upload or keep-rule audit written. Hermes stands enabled, so JavaScript ships as bytecode rather than plain bundle text, and no extra JS obfuscator, string encryption or control-flow flattening stands in five dependencies. Obfuscation raises reverse-engineering cost; it is not attestation, not encryption and not a secret vault, and EXPO_PUBLIC values stay public inside it.
9. Save editing exact. Save editing stands possible by design and priced honest: the export envelope carries app id, save version, exportedAt, a SHA-256 checksum over the payload JSON and the payload itself, import refuses wrong-app, newer-version, malformed and checksum-mismatch codes, and a legacy raw save with known keys still rescues in with no envelope at all. Payload sanity checks points, owned, deck and xp shapes and preserves unknown keys, so a hand-edited save with a recomputed checksum, or a legacy-shaped one, imports clean and the source names that fine for a local single-player save with no account, cloud or leaderboard claim. Five local profiles, alliance strings, streaks and E Points all ride that same editable file; nothing edited locally can mint RP, cash out or move a server balance, because RP and E Points stand separate and the server ledger never reads this file.
10. PvP cheating exact. Local PvP cheating has nothing cashable to steal and the engine stands deterministic: pass-and-play on one device and snapshot battles against a greedy pilot, same decks, same seed, same moves, same result, deck validation demanding distinct known cards inside the size bounds, illegal plays refused with state untouched, collection bonuses excluded so grinding does not decide the fight, and no E Points paid for local PvP so self-play cannot farm the wallet. Snapshot codes carry the same checksum-deep tamper evidence, editing a deck code is possible and named fine for a friendly local fight, and zero online matchmaking, server authority, anti-cheat, timer, disconnect or leaderboard road stands, Lane 4c1 whole. Online stakes would need server-authoritative moves, replayable seeds, rating integrity and verdict-gated entry picked together; none is promised today.
11. Rewards fraud exact. The fraud rules stand written in pure logic and gated in the build: six anti-bot rules name server-side SSV callbacks for every rewarded ad with client claims earning zero, Play Integrity or App Attest attestation with one account per device and payout identity, daily caps of 20 rewarded ads and 24 playtime RP, velocity, emulator, VPN and multi-account holds with an appeal path, no face scan, and AI never playing or farming for a user. Earn paths refuse unverified SSV, duplicate callback refs, duplicate offerwall postbacks and cap overflow, provider callbacks demand a signature the server must verify before credit, pool coverage pauses issuance below 1.2x, and cashout checks age, minimums, tax threshold and pool cover. All of it stands flag-hidden, server-unconfigured and payout-disabled in this build, so the rules are a tested design, never a live fraud defence claim.
12. Device binding and Finder exact. Device binding stands seamed and unbound: the install id shape is inst_ plus 128 bits of hex from WebCrypto randomness with no Math.random fallback, sign-in and refresh would carry it as deviceId for the server to hash and bind the session family to, generation guards refuse stale rotation races, and the shipped stores are the unavailable token and install-id stores, so no id is minted, none is sent, no family binds and sign-in stays gated until secure storage lands as its own dependency and rebuild pick. The id is named a binding, not a secret and not proof of device integrity, in the source itself. Finder exact: integrity, play integrity, attestation, safetynet, root, emulator, debugger, tamper, anti-cheat, cheat, fraud, device binding, signature, obfuscation, r8, rewards, security, binding, verification, authentic, genuine, hack, mod and exploit find no Finder door, save lands save-transfer, pvp lands local-pvp, device lands device-perks then settings then profiles, and verify lands quest-passport, never an integrity road. Bare integrity, play-integrity, attestation, safetynet, root, emulator, debugger, tamper, anti-cheat, cheat, fraud, device-binding, signature, obfuscation, r8, security and rewards deep-link slugs all parse null. Catalog stands 51 catalogued and 50 visible with Rewards flag-hidden, and no Finder door promises an attestation or anti-cheat road this build cannot open.

## Risk rows

| # | Risk | Standing |
| 1 | Integrity seam read as live attestation while no native module mints a token | Named, unbuilt |
| 2 | SafetyNet wired from a stale guide after its shutdown | Named, unbuilt |
| 3 | Root or emulator client guess punishes honest users with no appeal road | Named, unbuilt |
| 4 | Debugger or hook defence claimed from obfuscation alone | Named, unbuilt |
| 5 | Checksum read as tamper-proofing on saves, snapshots or records | Named, unbuilt |
| 6 | Release ships debug-signed with no recognized certificate to attest | Named, unbuilt |
| 7 | R8 keep rules or mapping custody break a release nobody profiled | Named, unbuilt |
| 8 | Edited save or snapshot carried into a future ranked or prize road | Named, unbuilt |
| 9 | Local PvP result trusted online with no server authority or replay | Named, unbuilt |
| 10 | Rewards fraud rules claimed live while flag, server and payout stand gated | Named, unbuilt |

## Integrity checks exact, ten, none run this lane

1. Integrity API: seam optional, no token minted, verdict copy ready.
2. SafetyNet: zero client, retired road named, no migration owed.
3. Root emulator: zero detection, flavour and rule words only.
4. Debugger tamper: zero defence, checksums corruption-deep only.
5. Signature: debug config signs release, Lane 4at keys gated.
6. R8 obfuscation: minify on, shrink off, two keep rules, Hermes.
7. Save editing: envelope checksum, legacy rescue, editable by design.
8. PvP cheating: deterministic local, no points, snapshot editable.
9. Rewards fraud: SSV, duplicates, caps, six anti-bot rules gated.
10. Binding Finder: unavailable stores unbound, integrity no door.

## Evidence log

| # | Evidence | Standing |
| 1 | Integrity token mint read | Empty |
| 2 | Server verdict decode read | Empty |
| 3 | SafetyNet absence read | Empty |
| 4 | Root emulator verdict read | Empty |
| 5 | Debugger tamper read | Empty |
| 6 | Release signature read | Empty |
| 7 | R8 mapping custody read | Empty |
| 8 | Save editing boundary read | Empty |
| 9 | PvP authority read | Empty |
| 10 | Rewards fraud live read | Empty |
| 11 | Device binding Finder read | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Integrity stance: [seam only stands / native module picked / undecided]
Verdict road: [server decode gated / classic nonce picked / undecided]
SafetyNet: [zero stands / never wire picked / undecided]
Root policy: [local open stands / verdict hold picked / undecided]
Emulator policy: [local open stands / virtual hold picked / undecided]
Debugger defence: [none stands / server binding picked / undecided]
Tamper road: [checksum stands / app verdict picked / undecided]
Release signing: [debug stands / release key picked / undecided]
R8 scope: [minify stands / shrink resources picked / undecided]
Save editing: [editable local stands / ranked lock picked / undecided]
PvP authority: [local stands / server authority picked / undecided]
Rewards fraud: [rules gated stand / live defence picked / undecided]
Device binding: [unbound stands / secure store picked / undecided]
Appeal road: [none stands / hold appeal picked / undecided]
Finder door: [no door stands / integrity door picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S80, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 2,048 and rewards 31 plus 8 verified against staging tmp/hub-4c5 and the recovery zip before the packet.
Proposed: every native-integrity, server-verdict, root-policy, emulator-policy, debugger-defence, app-verdict, release-signing, resource-shrink, ranked-save, PvP-authority, live-fraud-defence, secure-binding, appeal and Finder-door road held as picks.
Gated: publish, Console entry, hosting, account, spend, build, device run, integrity enactment, attestation enactment, anti-tamper enactment, anti-cheat enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S80 verifies integrity seam, SafetyNet absence, root absence, emulator absence, debugger absence, tamper boundary, signature standing, R8 standing, save boundary, PvP boundary, rewards fraud rules, device binding, Finder doors and Rewards absence on the rebuilt build. Nothing enacted.
