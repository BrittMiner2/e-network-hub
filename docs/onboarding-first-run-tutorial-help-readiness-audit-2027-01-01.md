# Onboarding, first-run, tutorial and help readiness audit packet (Jan 1, 2027; Lane 4c2, 1.1.7 source, not published)

Scope: every onboarding, first-launch, splash, Home hero, Finder door, tooltip, coach-mark, tutorial, quest, help, FAQ, support, empty-state, permission-prompt, account and guest, hidden Rewards, deep-link, version and whats-new road this hub has, hides or lacks, measured in source before any device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Prior check exact: docs holds settings (Lane 4bl), support and bug report (Lane 4bn), empty and loading (Lane 4bv), permissions (Lane 4bq), accounts and guest (Lane 4c0), deep-link (Lane 4ay), search (Lane 4bw), splash display (Lane 4bu), release notes and whats-new (Lane 4an) and multiplayer (Lane 4c1), but no prior packet takes onboarding, first-run, tutorial and help whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch, never redoing them. Every Lane 4ah to 4c1 pick, allowBackup itself and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4c1 at 215 files hash-matched against the main tree outside android build outputs with zero clobbered files to restore, hub-4c1-recovery zip test-clean at 253 entries and 215 files, 5,829,678 bytes, SHA-256 105461f4664a8c29656602f9f4729f510e397c31d87f3589f00aeb04db519c3d, logic 2,000 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console, hosting, account, spend, build, device run, onboarding enactment, tutorial enactment, help enactment, manifest change, rewards decision, copy change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: Apple Developer, https://developer.apple.com/design/human-interface-guidelines/onboarding
Expo, https://docs.expo.dev/versions/v57.0.0/sdk/splash-screen/
Android Developers, https://developer.android.com/training/permissions/requesting
Static census only; no first-launch, splash, tutorial or help result exists on device. Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. First launch exact. Zero welcome carousel, sign-in wall, age gate, consent wall, language picker, goal picker or forced setup stands; first launch lands Home eager, Ideas, Watchlist, E School, Pro and More lazy on first open, Rewards flag-hidden, and fresh settings default showOnboarding true with onboardingDone empty. No save reads as no save, never invented progress: Command Deck headline opens the multiverse door lit, first action claim the first login reward at urgency 90, fresh start 600 E Points with a ready starter deck named exact. Zero first-launch analytics event, install referrer read, or first-open timestamp road stands.
2. Splash exact. Splash is config only: app.json splash image ./assets/icon.png, resizeMode contain, backgroundColor #05050D, adaptive icon foreground the same icon on the same ground, Android activity theme Theme.App.SplashScreen, portrait singleTask. Zero expo-splash-screen dependency, preventAutoHide, hide call, animated splash, splash copy, splash timer or branded intro road stands in source; splash appears once in app.json and zero times in src and App.tsx, so nothing holds the first screen hostage and nothing teaches on it either.
3. Home hero and doors exact. Home opens HeroBanner hero-network.jpg with icon emblem, kicker EST. IN PUBLIC; BUILT DAILY, title THE E NETWORK, tagline and sub naming free to play, no account, progress on this device, ENET not deployed, nothing takes payment. Below stand live market, live news, Command Deck top five ranked moves, Surface Finder, then START HERE every-surface card with five doors, E School, Watchlist, Ideas, Pro and More, plus a deep-link chip. The First Steps checklist sits below the doors, not above the hero, so a new player meets live boards and ranked moves before the checklist; zero hero call-to-action button stands on the banner itself.
4. First Steps checklist exact. Five steps stand in ONBOARDING_STEPS: claim-daily, first-battle, first-skill, send-minion, export-save, each title, where and why, ordered earn, play, train, send, back up, each completable in under a minute by the source comment, no reward granted for onboarding itself. Completion is self-marked by Mark done tap, never verified against the save, unknown and duplicate ids refused, done ids deduped and capped at 32 on normalize, progress done of total with next door named, fifth completion flips showOnboarding false, and Hide first steps plus the More settings switch hide or reshow it with done count spoken. Zero reset-onboarding door, per-profile onboarding, step deep-link per row, or completion celebration stands; settings are device-wide, so one profile finishing hides it for every profile.
5. Tooltips and coach marks exact. Zero tooltip, coachmark, coach mark, walkthrough, guided tour, spotlight, overlay, popover, Modal or Alert road stands; tooltip, walkthrough and guided tour each appear zero times in source. Teaching rides inline instead: accessibilityHint stands 38 occurrences, readiness labels speak verb, subject and standing before the tap, empty states name the next step, and the anchor pulse rings a landed card gold, still outline on reduce motion. The AI Coach is a Tools-lane lesson bank, not a coach mark: eight authored lessons, wallet safety to study method, keyword retrieval plus real-save next move, allowed help read, explain, draft and recommend only, marking a lesson complete is the player word and pays no E Points.
6. Tutorial and quests exact. Zero forced tutorial, tutorial battle script, practice mode, sandbox, hint system or fail-state lesson stands; tutorial appears once in source, as a Finder keyword on first-steps. Learning by doing carries it: starter deck ready for the first Galactic battle against AI tiers, ESC skills train toward 99, daily quest board, weekly quest board, daily checklist and return circuit, expedition, quiz, achievements and weekly league board, ESC quest chain and home rooms, builder quests and E Rainbow quests. Quest appears across the tree as real bounded loops paying their own rewards, never as a tutorial gate locking a tab, lane or door.
7. Help, FAQ and support exact. Zero FAQ screen, help center, searchable help, contact form, bug-report form, diagnostics bundle, review prompt or in-app support chat stands; FAQ appears zero times in source and help lands only the AI Coach in Finder. Support rides channels whole: More Channels card with Facebook, X, Discord and business contact mailto doors speaking the external step before the tap, About card, privacy and terms cards, and the error boundary naming restart, save export and the support email on a render failure. Lane 4bn support packet cross-referenced whole, never redone; no help road asks for a seed, key, password or payment.
8. Empty states exact. EmptyState stands in the design components with uses across E School, Pro and LivePanels: market connecting and unreachable, news pulling and unreachable, cart and orders empty, collection filter empty, minion trips, GE orders, vault stakes, trades, furniture, sockets, inventory and quest passport empties, each naming honest standing and next step, never invented data. Finder blank shows starter searches and no results until typed, no-match shows verified near-miss chips, Command Deck fresh install shows the first door, and Home save row reads none yet; fresh start ready. Zero sample-data mode, demo save, seeded fake progress or skeleton-shimmer road stands.
9. Permissions prompts exact. Zero runtime permission prompt stands on first run or anywhere: no PermissionsAndroid, requestPermission, camera, location, contacts, microphone or notification road in source or dependencies, five runtime dependencies total. Manifest asks INTERNET and VIBRATE only, legacy READ and WRITE external storage stripped with tools node remove, blockedPermissions naming both in app.json. Permission in Finder lands standing-permission, the idea-stream rules card, never a system prompt; device perks opt-in is self-selected carrier and plan buckets with no IMEI, phone number, location or carrier account read. Nothing to grant, nothing to deny, no primer screen needed or present.
10. Account, guest and Rewards hidden exact. Guest is the whole road, cross-referenced to Lane 4c0: no account, no login, five local profiles on this device, hero and About say so plain, progress stays on this device and the export-save step teaches the backup code as the transfer key. Rewards stays flag-hidden through onboarding: no Rewards tab, no earn door in First Steps, Finder rewards and cashout find no door, deep-link rewards and earn parse null, and no first-run copy promises cashout, gift cards or sponsor quests. No rewards decision rides on this packet.
11. Deep link first run exact. A cold deep link lands its tab, lane and surface card through getInitialURL, warm links through the url listener, navigation only, query and fragment ignored, unknown slugs stay put. Surface links reach first-steps, about-version and ai-coach exact as enetworkhub://surface/first-steps and kin, while bare onboarding, tutorial, help, faq, support, first-steps, welcome, guide, whats-new, changelog and guest slugs all parse null. Zero deferred deep link, install-time route, first-run attribution, or link that claims, buys, signs or publishes stands; a new player arriving by link skips no gate because no gate stands.
12. Version, whats new and Finder exact. Version truth stands 1.1.7 and versionCode 9 in package, app.json and About card, Finder version and about land about-version, and zero whats-new screen, changelog, release-notes card, update prompt, forced upgrade or version-gated onboarding stands in the app; whats new, changelog and get started each appear zero times in source, Lane 4an release-notes packet holds the store-side road. Finder exact: onboarding, tutorial, first steps, start and begin land first-steps, new lands live-news then first-steps, help, coach and lesson land ai-coach, account lands profiles, permission lands standing-permission, quest lands esc-home first, and faq, support, guide, welcome, whats new, changelog, guest, empty, rewards and cashout find no Finder door. Catalog stands 51 catalogued and 50 visible with Rewards flag-hidden, and no Finder door promises a tutorial or help road this build cannot open.

## Risk rows

| # | Risk | Standing |
| 1 | Checklist sits below hero, boards, deck, Finder and doors, easy to miss | Named, unbuilt |
| 2 | Step completion is self-marked, never verified against the save | Named, unbuilt |
| 3 | Onboarding is device-wide, one profile finishing hides it for all | Named, unbuilt |
| 4 | No reset door once complete or hidden beyond the More switch | Named, unbuilt |
| 5 | Zero tooltip or coach-mark road for first battle and first skill | Named, unbuilt |
| 6 | FAQ, support and guide find no Finder door, help lands coach only | Named, unbuilt |
| 7 | Bare onboarding, help and tutorial deep-link slugs parse null | Named, unbuilt |
| 8 | No whats-new or changelog road after an update lands | Named, unbuilt |
| 9 | Splash is icon on dark ground, no teaching and no brand line | Named, unbuilt |
| 10 | Fresh-start 600 points and starter deck named before E School opens | Named, unbuilt |

## Onboarding checks exact, ten, none run this lane

1. First launch: fresh install lands Home, hero, boards, deck, checklist shown.
2. Splash: icon on dark ground, no hold, no copy, Home follows clean.
3. Checklist: five steps mark, hide, reshow, complete flips hidden.
4. Command Deck fresh: no save, first door lit, 600 points named exact.
5. Coach: eight lessons, keyword answer, mark complete pays nothing.
6. Help doors: Channels, mailto, About, boundary email read exact.
7. Empty states: market, news, cart, collection, Finder blank honest.
8. Permissions absence: no prompt on launch, tab, lane or door.
9. Finder doors: onboarding lands first-steps, faq and support none.
10. Rewards absence: no tab, earn door or cashout promise first run.

## Evidence log

| # | Evidence | Standing |
| 1 | First launch read | Empty |
| 2 | Splash read | Empty |
| 3 | Home hero doors read | Empty |
| 4 | Checklist read | Empty |
| 5 | Tooltip absence read | Empty |
| 6 | Tutorial quest read | Empty |
| 7 | Help support read | Empty |
| 8 | Empty state read | Empty |
| 9 | Permission absence read | Empty |
| 10 | Deep-link read | Empty |
| 11 | Catalog doors | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Onboarding stance: [checklist stands / welcome flow picked / undecided]
First launch: [Home direct stands / setup gate picked / undecided]
Splash: [icon config stands / branded splash picked / undecided]
Checklist place: [below doors stands / above hero picked / undecided]
Step proof: [self-marked stands / save-verified picked / undecided]
Profile scope: [device-wide stands / per-profile picked / undecided]
Tooltips: [none stands / coach marks picked / undecided]
Tutorial: [learn by doing stands / scripted tutorial picked / undecided]
Help and FAQ: [channels stand / help center picked / undecided]
Support: [mailto stands / bug form picked / undecided]
Empty states: [honest empties stand / sample data picked / undecided]
Permissions: [no prompt stands / primer picked / undecided]
Account guest: [guest whole stands / account prompt picked / undecided]
Deep links: [surface only stands / bare slugs picked / undecided]
Whats new: [none stands / changelog picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S76, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 2,000 and rewards 31 plus 8 verified against staging tmp/hub-4c1 and the recovery zip before the packet.
Proposed: every welcome-flow, splash, checklist-place, step-proof, per-profile, tooltip, tutorial, help-center, support-form, sample-data, permission-primer, account-prompt, bare-slug and whats-new road held as picks.
Gated: publish, Console, hosting, account, spend, build, device run, onboarding enactment, tutorial enactment, help enactment, manifest change, rewards decision, copy change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S76 verifies first launch, splash, checklist, deck fresh, coach, help doors, empty states, permission absence, Finder doors and Rewards absence on the rebuilt build. Nothing enacted.
