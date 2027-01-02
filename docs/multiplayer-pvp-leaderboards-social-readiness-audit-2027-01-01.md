# Multiplayer, PvP, leaderboards and social-graph readiness audit packet (Jan 1, 2027; Lane 4c1, 1.1.7 source, not published)

Scope: every multiplayer, PvP, matchmaking, real-time transport, leaderboard, alliance, friend, invite, chat, messaging, user-generated-content, moderation, tournament, prize and social-graph road this hub has, hides or lacks, measured in source before any server or device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Prior check exact: docs holds accounts, authentication, session and cloud sync (Lane 4c0), deletion and export (Lane 4bb), privacy and Data Safety (Lane 4ai), target audience (Lane 4aj), deep-link (Lane 4ay), security threat model (Lane 4bh), monetization (Lane 4bo), search and ranking (Lane 4bw) and lifecycle (Lane 4bz), but no prior packet takes multiplayer, PvP, leaderboards and the social graph whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch, never redoing them. Every Lane 4ah to 4c0 pick, allowBackup itself and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4c0 at 214 files hash-matched against the main tree outside android build outputs with zero clobbered files to restore, hub-4c0-recovery zip test-clean at 252 entries and 214 files, 5,821,559 bytes, SHA-256 9a6e524a1e2988d95fc7bda58f2870536621e0fd477e0914ec11f8d0698ca4ca, logic 1,988 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console, hosting, account, spend, build, device run, multiplayer enactment, social enactment, manifest change, rewards decision, copy change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: Android Developers, https://developer.android.com/games/playgames/leaderboards
Apple Developer, https://developer.apple.com/documentation/gamekit
IETF RFC 6455, https://datatracker.ietf.org/doc/html/rfc6455.txt
Static census only; no multiplayer, matchmaking, leaderboard, chat or social result exists on device or server. Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. PvP session and battle exact. One local PvP engine in src/pvp.ts carries two modes, pass-and-play on one device and snapshot auto-battle against a saved opponent deck, both at 30 health, 3 energy and 3 cards in hand, name cap 24 chars, snapshot version 1, auto-play guard 12, deterministic seeded shuffle and greedy pilot, base card effects and capped keywords only with collection bonuses excluded. A live fight persists in the local save through normalizePvpSession in src/games/session.ts and resumes after close; finished fights restore as null, unknown cards drop and numbers clamp. Zero online session, lobby, room code, spectator, rematch-over-network or cross-device battle road stands, and the opening log line itself says not online PvP.
2. Opponents AI and local exact. Opponents stand three ways and no fourth: a second human on the same device, one human playing both sides, or a pasted opponent snapshot code piloted deterministically on this device, highest affordable power first. Snapshot export carries profile name, deck and export time under a checksum that catches corruption and never proves authorship, so a snapshot can be edited before sharing and the code says so. Galactic AI battle stands separate in session state; zero named online opponent, bot ladder dressed as people, ghost fleet, or fake online player stands anywhere, and copy refuses to fake one.
3. Matchmaking exact. Zero matchmaking road stands across 47 source files and five runtime dependencies: zero queue, rating, MMR, Elo, skill bracket, region, ping preference, party size, ranked or casual split, invite code match, or wait-time estimate. The word matchmaking appears zero times in source. Deck legality is the only gate before a local fight, distinct known cards inside the deck bounds, and no opponent is ever found, assigned or waited for by the app.
4. Real-time transport exact. Zero WebSocket, socket.io, server-sent events, long-polling, polling loop, push-triggered game state, or presence heartbeat road stands; WebSocket and polling each appear zero times in source, and the single setInterval in the tree drives local board tickers, never game state. Fetch stands at three call sites for public boards and hidden Rewards only. A turn therefore moves only when a hand on this device taps, and no state leaves the device during a fight.
5. Turns, timers and disconnect exact. Turns alternate strictly, active side flips on end turn, turn count rises when side zero opens, burn ticks and decays before the next side opens, energy refills to 3, hand refills toward 3, and exhaustion with no hand and no draw pile loses stated in the log. Zero turn timer, chess clock, timeout forfeit, disconnect grace, reconnect, concede-over-network, draw offer, or simultaneous-move road stands; abandon is a local destructive one-tap with no confirmation and writes no record for an unfinished fight.
6. Anti-cheat and integrity exact. Zero anti-cheat road stands: no server authority, signed move, replay verification, deck-commit hash, rate limit, emulator check, or tamper attestation, and anti-cheat appears zero times in source. Integrity is local honesty only, illegal plays return an error and leave state untouched, snapshot checksum catches corruption not editing, save normalizers clamp impossible boards, and no E Points are paid for local PvP so self-play cannot farm the wallet. Any future prize or ranked road would need server authority before a result could be trusted.
7. Leaderboards local and global exact. Zero global leaderboard stands and no score ever leaves the device; the local weekly league board is a Finder door into achievements, goals and weekly quests on this device, gated in catalog copy as online league and leaderboard need backend. The PvP record is four local counters, snapshot wins, losses, draws and pass-and-play games, normalized from the save with no rank, percentile, season, division table, or other-player row. Leaderboard appears four times in source, every one a gate, keyword or no-leaderboard statement, never a board of other people.
8. Alliance members exact. Alliance shape is seven fields, name, members, contributed, claimedTiers, weeklyKey, weeklyClaimed and weeklySnapshot, name cap 32 chars, member cap 20, members plain local strings seeded with You plus local profile names, contribute step 100 inside 10 to 500, three project tiers at 500, 1,500 and 4,000 contributed, weekly goal 25 combined actions for 200 E Points armed from local counters. Zero member id, role, permission, kick, invite, online presence, alliance chat, shared treasury, or server roster stands; forming one says local only, online alliances arrive with the backend, nothing is faked.
9. Friends, invites, chat, messaging, UGC, moderation, report and block exact. Zero friend list, friend request, invite, direct message, chat room, group chat, voice chat, emoji reaction to another player, or social feed stands; invite, messaging and moderation each appear zero times in source, friend appears once inside friendly local fight, and chat appears only in wallet-safety and emoji-pack copy. User-generated content stands only as local names, decks, snapshot codes and export codes a user shares by hand through the system share sheet; zero upload, public posting, content review, report, block, mute, filter, or takedown road stands, so enacting any social surface would first need moderation, reporting and blocking built before it opened.
10. Tournaments exact. Zero tournament road stands: no bracket engine, seeding, elimination, Swiss round, entry check-in, prize table, or scheduled event, and tournament copy stands only as backend-gated promise, a commerce catalog entry at 849 cents noting entry when tournaments open with the backend, and hidden Rewards sponsor and entrant-rate model lines. Finder tournament lands the local achievements board on keyword standing, a false door named exact, never a bracket.
11. Rewards, prizes and identity exact. Local PvP pays zero E Points, alliance tiers and weekly goals pay local E Points from local counters, and no prize, cashout, entry-fee pool, or sponsor-funded purse can be won in the visible build. Identity cross-references Lane 4c0 whole: guest whole, five local profiles at four fields each, hidden Rewards auth seam no screen can feed, zero visible login, and profile name is a local string capped at 24 chars in PvP and 32 in alliance, never a verified identity, handle registry, avatar service, or cross-device name claim. Hidden Rewards stays flag-hidden and no rewards decision rides on this packet.
12. Backend endpoints and Finder exact. Backend paths stand eleven hidden Rewards paths against five public live endpoints, one CoinGecko markets URL and four RSS feeds, keyless and accountless; zero multiplayer, matchmaking, leaderboard, alliance, friend, chat, tournament, or presence endpoint stands in client config, env keys stand three with zero client secret, and no game server address is configured. Finder exact: pvp, versus and opponent land local-pvp, leaderboard, ranking, tournament, rank, league and bracket land achievements, alliance and guild land faction-alliance, social lands channels, and multiplayer, online, friend, friends, invite, chat, message, rewards and cashout find no Finder door; pvp, multiplayer, leaderboard, tournament, alliance, friend, chat and social deep-link slugs all parse to null. Catalog stands 51 catalogued and 50 visible with Rewards flag-hidden, and no Finder door promises a multiplayer road this build cannot open.

## Risk rows

| # | Risk | Standing |
| 1 | Local PvP copy could be misread as online while zero transport stands | Named, unbuilt |
| 2 | Snapshot checksum catches corruption, never authorship or editing | Named, unbuilt |
| 3 | No server authority, so no result could carry rank or prize trust | Named, unbuilt |
| 4 | Weekly league Finder door lands local quests, not other players | Named, unbuilt |
| 5 | Alliance members are plain strings with no role, kick or presence | Named, unbuilt |
| 6 | Social surface would open UGC before moderation, report or block | Named, unbuilt |
| 7 | Tournament entry sits in commerce copy with no bracket behind it | Named, unbuilt |
| 8 | Profile names are unverified local strings, never identity | Named, unbuilt |
| 9 | No turn timer, disconnect or reconnect rule for any future online road | Named, unbuilt |
| 10 | Self-play record counters can be farmed locally, worth zero points | Named, unbuilt |

## Multiplayer checks exact, ten, none run this lane

1. Local PvP: pass-and-play and snapshot battle open, play and finish on device.
2. Snapshot code: export, paste, checksum refusal and edited deck read exact.
3. Session resume: live fight survives close, finished fight restores as null.
4. Matchmaking absence: no queue, rating or opponent search door anywhere.
5. Transport absence: no socket, polling or presence road during a fight.
6. Leaderboard local: weekly board and PvP record show this device only.
7. Alliance local: form, contribute, tier and weekly goal stay on device.
8. Social absence: no friend, invite, chat, report or block door anywhere.
9. Finder doors: pvp lands local, multiplayer and friend find none.
10. Rewards absence: no multiplayer, prize or social door while flag-hidden.

## Evidence log

| # | Evidence | Standing |
| 1 | Local PvP read | Empty |
| 2 | Snapshot code read | Empty |
| 3 | Session resume read | Empty |
| 4 | Matchmaking absence read | Empty |
| 5 | Transport absence read | Empty |
| 6 | Leaderboard local read | Empty |
| 7 | Alliance local read | Empty |
| 8 | Social absence read | Empty |
| 9 | Finder door read | Empty |
| 10 | Tournament absence read | Empty |
| 11 | Catalog doors | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Multiplayer stance: [local only stands / online road picked / undecided]
Matchmaking: [none stands / queue picked / undecided]
Transport: [none stands / websocket picked / undecided]
Turn rules: [local turns stand / timer picked / undecided]
Anti-cheat: [local honesty stands / server authority picked / undecided]
Leaderboards: [local board stands / global board picked / undecided]
Alliance: [local strings stand / server roster picked / undecided]
Friends and invites: [none stands / social graph picked / undecided]
Chat and messaging: [none stands / chat picked / undecided]
UGC moderation: [share by hand stands / moderation picked / undecided]
Report and block: [none stands / safety tools picked / undecided]
Tournaments: [gated copy stands / bracket picked / undecided]
Prizes: [zero PvP points stands / prize pool picked / undecided]
Identity: [Lane 4c0 guest stands / account identity picked / undecided]
Backend: [no game server stands / game backend picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S75, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 1,988 and rewards 31 plus 8 verified against staging tmp/hub-4c0 and the recovery zip before the packet.
Proposed: every multiplayer, matchmaking, transport, leaderboard, alliance-server, social-graph, chat, moderation, tournament and prize road held as picks.
Gated: publish, Console, hosting, account, spend, build, device run, multiplayer enactment, social enactment, manifest change, rewards decision, copy change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S75 verifies local PvP, snapshot code, session resume, matchmaking absence, transport absence, leaderboard local, alliance local, social absence, Finder doors and Rewards absence on the rebuilt build. Nothing enacted.
