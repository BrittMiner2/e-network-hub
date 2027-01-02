# UGC, moderation and community safety readiness audit packet (Jan 1, 2027; Lane 4c3, 1.1.7 source, not published)

Scope: every user-generated-content, user text input, profile name, alliance name and member, snapshot import, save and streak share and export, draft share, news headline, idea stream, channel door, external link, profanity filter, report, block, mute, moderation queue, age, child safety, CSAM, policy, terms and community-guideline road this hub has, hides or lacks, measured in source before any server, Console or device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Prior check exact: docs holds multiplayer and social graph (Lane 4c1, UGC named inside one census row, never whole), target audience and content rating (Lane 4aj), privacy and Data Safety (Lane 4ai), accounts and guest (Lane 4c0), support (Lane 4bn), WebView and outbound links (Lane 4by), share sheet (Lane 4az), search (Lane 4bw), input and forms (Lane 4bx), onboarding (Lane 4c2) and security threat model (Lane 4bh), but no prior packet takes UGC, moderation and community safety whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch, never redoing them. Every Lane 4ah to 4c2 pick, allowBackup itself and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4c2 at 216 files hash-matched against the main tree outside android build outputs with zero clobbered files to restore, hub-4c2-recovery zip test-clean at 254 entries and 216 files, 5,838,461 bytes, SHA-256 3139749662405b9da2088feb900062ee820490267bb9a89705fe399980beef59, logic 2,012 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console, hosting, account, spend, build, device run, UGC enactment, moderation enactment, community-safety enactment, manifest change, rewards decision, copy change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: Google Play, User Generated Content, https://support.google.com/googleplay/android-developer/answer/9876937
Google Play, Child endangerment and child safety standards, https://support.google.com/googleplay/android-developer/answer/9878809?hl=en-GB
Apple Developer, App Review Guidelines safety update, https://developer.apple.com/news?id=vvzx6cul
Static census only; no moderation, report, block or child-safety result exists on device or server. Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Hosted UGC exact. Zero hosted user-generated content stands: no server account, no publish, post, comment section, forum, feed, chat room, direct message, group chat, voice chat, upload, photo or image picker, camera or microphone road, and nothing typed is shown to another user by the app. Guest is the whole road, cross-referenced to Lane 4c0, progress on this device, Rewards flag-hidden. What users make here is local names, local drafts and bearer codes they carry by hand through the share sheet, so the Play UGC duties that bite on hosted, visible-to-others content have no hosted surface to bite on today; the moment a backend, chat, comment or public profile road opens, terms acceptance, objectionable-content definition, moderation, report and block become launch gates, not polish.
2. User text inputs exact. Twenty-five TextInput elements stand, E School 20, Watchlist 3, More 1 and Surface Finder 1, cross-referenced to Lanes 4ad and 4bx. Free-text roads are alliance name, profile name, coach ask, investment-insight ask, drop title and sponsor name; paste roads are heartbeat contents, save import code, streak sync code and opponent snapshot code; address roads are two public 0x fields refusing seed-shaped and key-shaped pastes by shape and count; search roads are Finder, card and emoji queries counted, never echoed; the rest are numeric. Typing alone commits nothing, paired buttons commit, and no field sends text to a server, a feed or another user.
3. Profile names exact. Five local profiles maximum, name cap 24 characters, cleanProfileName trims, collapses whitespace and slices to cap, blank and duplicate names refused case-insensitive, default Player 1. Zero profanity, slur, reserved-name, impersonation, trademark or contact-info filter stands on the name, and zero avatar, bio, status or public profile page stands beside it. The name is local until the player exports a save code or snapshot code carrying it, then it rides as plain text inside a bearer code the player chose to send; no report, rename-by-moderator or name-reset road exists because no other user sees it inside the app.
4. Alliance exact. Alliance name cap 32 characters, blank rides the default Hearth Alliance, member cap 20, members plain local strings led by You and local profile names, contributed points, claimed tiers and weekly snapshot local counters. Zero invite, join request, member chat, alliance feed, officer role, kick, ban, report or block road stands; online alliances are named backend-gated in copy and in legal lines, nothing faked. The same zero filter as profile names stands on the alliance name, so an objectionable local name can sit on this device and inside an exported save, visible to nobody else through the app.
5. Snapshot import exact. Opponent snapshot code carries name cap 24, a deck of distinct known cards and an export date, JSON envelope with app id, kind, version 1 and SHA-256 checksum. Decode refuses wrong app, wrong kind, newer version, checksum mismatch, missing name and invalid deck, in that gate order. Checksum catches corruption, never authorship: anyone can author a snapshot with any name the cap allows, zero profanity or impersonation filter reads the imported name, and the loaded name renders in readiness labels and the battle log on this device. Loading is previewed exact, replaces or clears the standing opponent by name, and no block-list can refuse a repeat snapshot from the same hand.
6. Save, streak, share and export exact. Six Share.share sites stand: save export, opponent snapshot, drop draft, sponsor draft, emoji text and Pro order packet. Save export code carries every local profile name and progress under a checksum, streak sync and save import preview contents and confirm overwrite with a pre-import recovery copy preserved first, and privacy copy says anyone holding a code can import that progress, so keep codes private. Zero revocation, expiry, recipient binding, block or report road stands on a sent code; the share sheet recipient is the player choice outside the hub, and moderation of what a recipient does with a code lives entirely outside this app.
7. Drafts exact. Drop title needs at least 3 characters with supply 1 to 10,000, price at or above 0 and royalty 0 to 25 percent; sponsor draft needs a sponsor name, funded pool above 0, at least one quest and the labelled-sponsored gate. Validation is bounds and labels only: zero profanity, claim, impersonation, intellectual-property or contact-info filter reads a drop title or sponsor name before the share sheet carries the draft text out. Emoji share is authored catalog text, sixteen designs, name, meaning, Discord code and install route, image file not attached; order packet is a fixed invoice-request text with order facts. No draft publishes, lists, mints or posts from inside the hub.
8. News and ideas exact. Live news is third-party content rendered in app: four RSS feeds, CoinDesk, Cointelegraph, Decrypt and BBC Business, up to 12 items parsed per feed and 14 merged, attribution line standing, refresh five minutes, last-good restored stale up to 72 hours. Headlines arrive unmoderated by the hub, zero profanity, graphic-content or age filter reads a headline, and a story tap leaves for the publisher site. Ideas tab reports the stream rules and publishing runs on Facebook, never from this app: zero in-app idea post, comment, reaction or report road, one external Facebook door speaking the external step before the tap.
9. Channels and external links exact. Six channel links stand in More: Facebook, X, Discord, E Rainbow install, E Rainbow source repo and business-contact mailto, ten Linking.openURL sites across the tree, every door speaking external step, fallback address and nothing sent, signed or posted by the tap, verify-domains copy standing. Community life on Facebook, X and Discord is moderated by those platforms and by Aerick there, never by this app: zero in-app report, block, mute or appeal road reaches an external post, message or member, and the mailto road writes nothing until the player writes and sends in their own mail app.
10. Filter, report, block, mute and queue exact. Zero profanity filter, objectionable-content filter, report-content road, report-user road, block-user road, mute road, moderation queue, moderator role, enforcement action, appeal road or response-time promise stands; profanity, moderation, moderator, harassment, spam, abuse and objectionable each appear zero times in source, report appears only as error-boundary and server-verdict wording, block only as blockchain and blocked-permission wording, mute only inside the muted colour token. The AI Coach guardrails classify asks into allowed help, read, explain, draft and recommend only, a local lesson engine, never a content filter on user text shown to others.
11. Age, child safety and CSAM exact. Zero age gate, birthdate field, age assurance, parental consent, child account or under-13 road stands; target audience and content rating picks stand pending in Lane 4aj, five age options priced, none selected, finance, crypto, commerce and external-door evidence named against a young-children claim. Zero child-safety standards page, CSAE prohibition line, CSAM handling process, NCMEC or regional-authority reporting process, or child-safety point of contact stands in source or copy, CSAM, CSAE, child safety and age gate each zero times. No camera, picker, upload or messaging road exists for CSAM to enter or be hosted through the app; external channel doors and unmoderated headlines are the child-safety exposure that remains, and both ride the pending age pick.
12. Policy, terms, guidelines and Finder exact. Privacy copy stands five lines and legal copy six lines in More, privacy-terms anchor, covering device-only storage, live-board fetches, export codes, coarse device buckets, permissions, E Points, no payment, education-only boards, backend-gated online modes, affiliate labelling and hidden Rewards. Zero community guidelines, objectionable-content definition, zero-tolerance line, terms-of-use acceptance gate, conduct rule, enforcement ladder or safety contact stands; guideline, community guideline, terms of use and zero tolerance each zero times in source. Finder exact: ugc, moderation, moderator, report, block, mute, profanity, community, guidelines, guideline, safety, child, children, chat, comment, message, abuse, spam, harassment, filter, conduct, rewards and cashout find no Finder door, terms and privacy land privacy-terms, social and channels land channels, alliance lands faction-alliance, profile lands profiles, snapshot lands local-pvp, share lands shared-wallet, export and import land save-transfer, news lands live-news, ideas lands idea-stream, rules lands standing-permission, and age lands builder-quests on a keyword neighbour, never an age road. Bare ugc, moderation, report, block, mute, community, guidelines, safety, terms, privacy, chat, social, alliance and snapshot deep-link slugs all parse null. Catalog stands 51 catalogued and 50 visible with Rewards flag-hidden, and no Finder door promises a moderation or safety road this build cannot open.

## Risk rows

| # | Risk | Standing |
| 1 | Profile, alliance and snapshot names carry zero profanity or impersonation filter | Named, unbuilt |
| 2 | Bearer save and snapshot codes cannot be revoked, expired or blocked | Named, unbuilt |
| 3 | Drop and sponsor drafts share out with bounds checks only, no claim filter | Named, unbuilt |
| 4 | RSS headlines render unmoderated with no age or graphic-content filter | Named, unbuilt |
| 5 | External Facebook, X and Discord life has no in-app report or block road | Named, unbuilt |
| 6 | Zero report, block, mute, queue or appeal road if a social surface opens | Named, unbuilt |
| 7 | No community guidelines or objectionable-content definition stands in copy | Named, unbuilt |
| 8 | No terms acceptance gate stands before names, drafts or codes are made | Named, unbuilt |
| 9 | Age pick pending while external doors and headlines ride every install | Named, unbuilt |
| 10 | No child-safety standards, CSAM process or safety contact stands named | Named, unbuilt |

## Community safety checks exact, ten, none run this lane

1. Hosted absence: no post, comment, chat, upload or public profile door.
2. Text inputs: 25 fields, typing commits nothing, nothing sent out.
3. Names: profile cap 24, alliance cap 32, duplicate and blank refused.
4. Snapshot: checksum, deck and name gates refuse in exact order.
5. Share codes: six share sites, recipient chosen outside the hub.
6. Drafts: drop and sponsor bounds refuse, share carries text only.
7. News and ideas: four feeds attributed, Facebook door external exact.
8. Channels: six links speak external step, fallback address shown.
9. Safety absence: no filter, report, block, mute or queue door.
10. Finder doors: moderation and safety none, terms lands privacy-terms.

## Evidence log

| # | Evidence | Standing |
| 1 | Hosted UGC absence read | Empty |
| 2 | Text input census read | Empty |
| 3 | Profile name read | Empty |
| 4 | Alliance read | Empty |
| 5 | Snapshot import read | Empty |
| 6 | Share export read | Empty |
| 7 | Draft share read | Empty |
| 8 | News ideas read | Empty |
| 9 | Channel link read | Empty |
| 10 | Filter report block absence read | Empty |
| 11 | Age child safety read | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

UGC stance: [local names and codes stand / hosted UGC picked / undecided]
Name filter: [none stands / profanity filter picked / undecided]
Impersonation: [none stands / reserved names picked / undecided]
Snapshot trust: [checksum stands / signed snapshots picked / undecided]
Code revocation: [bearer stands / expiry picked / undecided]
Draft filter: [bounds stand / claim filter picked / undecided]
Headline filter: [unmoderated stands / headline filter picked / undecided]
External community: [platform moderation stands / in-app road picked / undecided]
Report road: [none stands / report picked / undecided]
Block and mute: [none stands / block mute picked / undecided]
Moderation queue: [none stands / queue picked / undecided]
Guidelines: [legal copy stands / community guidelines picked / undecided]
Terms gate: [no gate stands / acceptance picked / undecided]
Age gate: [none stands / age gate picked / undecided]
Child safety: [no page stands / standards page picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S77, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 2,012 and rewards 31 plus 8 verified against staging tmp/hub-4c2 and the recovery zip before the packet.
Proposed: every hosted-UGC, name-filter, impersonation, signed-snapshot, code-revocation, draft-filter, headline-filter, report, block, mute, moderation-queue, guidelines, terms-gate, age-gate and child-safety road held as picks.
Gated: publish, Console, hosting, account, spend, build, device run, UGC enactment, moderation enactment, community-safety enactment, manifest change, rewards decision, copy change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S77 verifies hosted absence, text inputs, names, snapshot gates, share codes, drafts, news and channel doors, safety absence, Finder doors and Rewards absence on the rebuilt build. Nothing enacted.
