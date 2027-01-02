# Accounts, authentication, session and cloud-sync readiness audit packet (Jan 1, 2027; Lane 4c0, 1.1.7 source, not published)

Scope: every account, sign-in, session, credential, profile-identity and cloud-sync road this hub has, hides or lacks, measured in source before any server or device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Prior check exact: docs holds account deletion and export (Lane 4bb), backup and restore (Lane 4ba), privacy and Data Safety (Lane 4ai), target audience (Lane 4aj), deep-link (Lane 4ay), WebView outbound (Lane 4by), security threat model (Lane 4bh), settings (Lane 4bl), monetization (Lane 4bo) and lifecycle (Lane 4bz), but no prior packet takes accounts, authentication, session and cloud sync whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch, never redoing them. Every Lane 4ah to 4bz pick, allowBackup itself and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4bz at 213 files hash-matched against the main tree outside android build outputs, hub-4bz-recovery zip test-clean at 251 entries and 213 files, 5,810,804 bytes, SHA-256 622b6a9af732dd3521bae7b43cfbf96942dd45ae5e7ec69a4651477862a44599, logic 1,976 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console, hosting, account, spend, build, device run, auth enactment, sync enactment, manifest change, rewards decision, copy change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: Android Developers, https://developer.android.com/identity/credential-manager
Expo, https://docs.expo.dev/versions/unversioned/sdk/securestore/
Google Play Console Help, https://support.google.com/googleplay/android-developer/answer/13327111
IETF RFC 8252, https://datatracker.ietf.org/doc/html/rfc8252.txt
Static census only; no account, sign-in, session, credential-store or cloud-sync result exists on device or server. Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Visible account roads exact. Zero login, signup, logout, password, biometric, two-factor, passkey, OAuth or social sign-in road stands in the visible build across 47 source files and five runtime dependencies; 25 TextInput sites carry zero secureTextEntry, zero autofill credential hint and zero email keyboard road, the word password appears only in no-password copy, a wallet-password warning and a URL credential rejection, and Home says no account with progress on this device. The one sign-in button and one conditional sign-out button live inside flag-hidden Rewards; sign-in only sets a gated note, and sign-out renders only when authState mode is signed-in, a state the shipped unavailable store cannot reach.
2. Hidden Rewards auth seam exact. One manager in src/rewardsAuth.ts carries nine methods; init, getState, getAccessToken and handleUnauthorized read or refresh, signInWithGoogle takes an idToken nobody supplies, requestMagicLink and redeemMagicLink take an email and token no screen collects, logout has one conditional Rewards caller, and deleteAccount has zero screen caller. Zero Google, Apple, Facebook, X or Discord sign-in SDK, button, client id, authorization URL, PKCE verifier, state, nonce or browser auth session stands; the seam posts a supplied Google idToken or magic token to the server and nothing in this build can mint either one.
3. Credential storage exact. Zero expo-secure-store dependency or import, zero Keychain or Keystore call, zero AsyncStorage and zero localStorage stand; expo-secure-store is named in five comments across two files as gated native work. Token and install-id stores ship unavailable, load null and save throwing, with memory stores for tests and session-only dev that die with the app and say so; tokens never enter the plain save, settings, commerce, rewards or last-good files by design, and ten named document files stand exact, save, backup, pre-import, two corrupt quarantine slots, settings, commerce, last-good board, last-good news and hidden rewards. allowBackup true with no rules file is Lane 4ba ground; a future secure store still needs its backup exclusion named before tokens land.
4. Token, session, refresh and expiry exact. Session shape is five fields, userId, accessToken, refreshToken, accessExpiresAtMs and generation; UI auth state is eight fields and never carries a token, modes are five, signed-out, signed-in, auth-gated, offline and storage-unavailable. Tokens parse at 8 to 4,096 chars with no whitespace, server access TTL parses above zero to 3,600 seconds, refresh fires inside a 60,000 ms skew, auth timeout is 8,000 ms, refresh is single-flight, generation at or below the held generation never overwrites, 401 clears, offline, timeout and 503 keep, malformed refresh clears, and a lost refresh response sets refreshOutcomeUnknown with retry only on the next explicit ask. Header comments name a 15 minute access token and rotating 30 day refresh token server-side; the client holds no refresh expiry field, no idle timeout, no absolute session cap and no clock-skew road beyond the skew window. Install id is inst_ plus 32 hex chars from 128 random bits behind the same unavailable store, so zero install id is minted or sent and zero family binds in this build.
5. Account profile fields and guest exact. The visible app is guest whole; every tab, game, profile, cart and board works with no account and no guest-to-account merge road. Local profile shape is four fields, id, name, createdAt and save, registry shape is two fields, activeId and profiles, cap is five profiles, name cap is 24 chars, duplicate names refuse case-insensitive, and the server session and balance carry userId alone with zero email, display name, avatar, date of birth, address, phone or locale field in client types. Hidden Rewards local ledger user is the constant local-player, age confirmation is one session boolean, and taxInfoOnFile is hardcoded false at both cashout call sites.
6. E School profile and alliance identity exact. Create, switch, rename, delete inactive and reset active stand local, switching snapshots the outgoing flat save first, a new profile starts fresh at 600 E Points and never copies another profile, and the active profile cannot be deleted. Alliance shape is seven fields, name, members, contributed, claimedTiers, weeklyKey, weeklyClaimed and weeklySnapshot, name cap 32 chars, member cap 20, members are plain strings seeded with You plus local profile names, faction shape is four fields, and zero member id, invite, role, permission, online presence, alliance chat or server roster stands; online alliance, trading, PvP and leaderboard copy stays backend-gated and local snapshot modes say so.
7. Save ownership exact. The main save carries the flat active profile plus profileRegistry snapshots for every local profile, so game progress, collection, deck, skills, ENET ledger, wallet watch address, perk buckets and alliance state ride the profile save and the export code. Settings at five fields, commerce cart and orders, hidden rewards ledger and both last-good boards are device-wide named files, owned by no profile and no account, so switching profile moves none of them and deleting a profile purges none of them. Zero owner id, account id, device id, updated-at version vector or per-field provenance stands on the save; profile id is a timestamp-shaped local string, never a credential and never proof of ownership.
8. Cloud sync, backup servers, conflict and multi-device exact. Zero cloud-sync server, sync queue, outbox, background upload, push-triggered sync or account backup road stands for save, settings, commerce or rewards; Android Auto Backup under allowBackup true is an OS road to the reader Google account, Lane 4ba ground, never an E Network server. Manual transfer is the multi-device road; export envelope is five fields, app, saveVersion, exportedAt, checksum and payload, checksum catches corruption and never proves authorship, import previews then overwrites whole after confirm with a pre-import recovery copy kept, and zero field merge, last-write-wins clock, vector clock, tombstone or conflict screen stands for saves. The one true merge is streak standing, preview then confirm, points never move; hidden Rewards server balance and local RP are never added, stale server data labels stale, and refresh generation is the one conflict guard in the tree.
9. Recovery, deletion and export exact. Local recovery stands as rotating backup, pre-import copy, two bounded quarantine slots and an export code anyone holding can import, so the code is a bearer copy with no password, expiry or revocation. Zero visible account recovery, password reset, email verification, phone verification or support identity check stands; magic link is the hidden recovery-shaped road with zero screen, zero callback and zero token entry. deleteAccount posts DELETE to the server only after a live session refresh and clears local state only on server confirm, with zero screen caller today; local profile delete and reset purge the on-device backup forward, clearSave stays unreachable, and Lane 4bb owns the deletion and export map. If account creation ever enacts, Play needs a readily discoverable in-app deletion path plus an external web resource entered in Console, with associated data deleted and retention disclosed; none of that is built or entered here.
10. Age gate, consent, privacy and Data Safety exact. Zero visible age gate, date-of-birth field, parental consent road or account consent screen stands; hidden Rewards cashout asks one 18 or older self-confirm tap held in useState, cleared on unmount, with production age verification named as payout-provider work and no face scan. Device perks carry the one consent version, opt-in coarse buckets stored per local profile with delete road, and privacy copy states no account, no cloud sync, no analytics upload and no advertising ID, guard-pinned in Lane 4ai. Enacting auth or sync would move email, userId, install-id binding, session metadata, balance and cashout records, plus IP and request headers every server call already exposes, into privacy policy, Data Safety, deletion and retention answers; target audience stays Lane 4aj ground and no answer changes on this packet.
11. Deep-link callback, WebView, API keys and backend endpoints exact. Scheme enetworkhub parses tab, lane and surface only, query and fragment are ignored, and account, login, signin, sign-in, sync, cloud, profile, password, auth, callback, magic-link, google, logout, session and token all parse to null; a token query on Home navigates Home and is never read, stored or redeemed. Zero WebView component or dependency stands, ten openURL sites hand off to the external browser or app, and RFC 8252 native-app OAuth belongs in that external user-agent, never an embedded WebView, if OAuth ever enacts. Env keys stand three, EXPO_PUBLIC_EPLAY_API_URL, EXPO_PUBLIC_ANCHOR_FOCUS_TARGET and EXPO_PUBLIC_REWARDS_VISIBLE, zero API key, client secret, admin token or provider secret stands in client config, provider config carries eleven public ID keys across eight providers with a secret-like rejection guard, and backend paths stand eleven hidden Rewards paths, six auth paths and five client paths, against five public live endpoints, one CoinGecko markets URL and four RSS feeds, keyless and accountless. Rewards base URL is unconfigured in this build, HTTPS is required with plain HTTP only for localhost or LAN dev, embedded URL credentials reject, and Bearer headers ride hidden Rewards calls only.
12. Finder exact. Account lands profiles, profile lands profiles then shared-wallet, sync lands streak-sync, and login, signin, cloud, password, logout, guest and session find no Finder door; sign in lands quest-passport then esc-home on substring standing, unsigned and assignment, a false door named exact, never an auth road. Profiles gate copy already says server accounts and cloud sync need backend, catalog stands 51 catalogued and 50 visible with Rewards flag-hidden, and no Finder door promises an account this build cannot open.

## Risk rows

| # | Risk | Standing |
| 1 | Hidden auth seam reads built while zero screen can supply a Google or magic token | Named, unbuilt |
| 2 | No secure store, so any future token would tempt a plain file or env key | Named, unbuilt |
| 3 | Refresh expiry, idle cap and absolute session cap unnamed client-side | Named, unbuilt |
| 4 | Guest progress has no merge road if an account ever lands | Named, unbuilt |
| 5 | Settings, commerce and rewards sit device-wide outside profile ownership | Named, unbuilt |
| 6 | Export code is a bearer copy with no password, expiry or revocation | Named, unbuilt |
| 7 | Save import overwrites whole with no field merge or conflict screen | Named, unbuilt |
| 8 | Magic-link callback slug parses null, token in a link goes nowhere | Named, unbuilt |
| 9 | Age self-confirm is session-only while cashout identity stays provider-gated | Named, unbuilt |
| 10 | Sign in Finder false doors land quest passport and ESC home | Named, unbuilt |

## Account and sync checks exact, ten, none run this lane

1. Guest whole: every visible tab and game opens with no account prompt.
2. Local profiles: create, switch, rename, delete inactive and reset stay on device.
3. Rewards gate: sign-in tap states the gate, sign-out never renders signed-out.
4. Session seam: refresh rotation, generation guard and 401 clear read exact.
5. Credential store: unavailable store mints no install id and stores no token.
6. Export and import: checksum, preview, overwrite confirm and recovery copy exact.
7. Streak merge: preview merges nothing, confirm merges standing only.
8. Deep-link callback: auth slugs refuse, token query navigates only.
9. Finder doors: account and profile land local, login and cloud find none.
10. Rewards absence: no account, sync or session door while flag-hidden.

## Evidence log

| # | Evidence | Standing |
| 1 | Guest whole read | Empty |
| 2 | Local profile read | Empty |
| 3 | Rewards gate read | Empty |
| 4 | Session seam read | Empty |
| 5 | Credential store read | Empty |
| 6 | Export import read | Empty |
| 7 | Streak merge read | Empty |
| 8 | Deep-link callback read | Empty |
| 9 | Finder door read | Empty |
| 10 | Age consent read | Empty |
| 11 | Catalog doors | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Account stance: [no account stands / account road picked / undecided]
Sign-in roads: [hidden seam stands / Google email picked / undecided]
Password and passkey: [none stands / passkey picked / undecided]
Biometric and two-factor: [none stands / step-up picked / undecided]
Secure storage: [unavailable stands / secure store picked / undecided]
Session lifetime: [seam bounds stand / named caps picked / undecided]
Guest merge: [guest whole stands / merge road picked / undecided]
Profile linking: [local profiles stand / account link picked / undecided]
Cloud sync scope: [manual code stands / server sync picked / undecided]
Conflict rule: [overwrite confirm stands / merge rule picked / undecided]
Multi-device: [export code stands / live sync picked / undecided]
Recovery: [local copies stand / account recovery picked / undecided]
Deletion and export: [Lane 4bb map stands / account roads picked / undecided]
Age and consent: [self-confirm stands / provider gate picked / undecided]
Callback and WebView: [external browser stands / callback picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S74, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 1,976 and rewards 31 plus 8 verified against staging tmp/hub-4bz and the recovery zip before the packet.
Proposed: every account, authentication, session, credential, profile-linking and cloud-sync road held as picks.
Gated: publish, Console, hosting, account, spend, build, device run, auth enactment, sync enactment, manifest change, rewards decision, copy change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S74 verifies guest whole, local profiles, Rewards gate, session seam, credential store, export and import, streak merge, deep-link callback, Finder doors and Rewards absence on the rebuilt build. Nothing enacted.
