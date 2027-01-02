# Feature flags, remote config and staged rollout readiness audit packet (Jan 1, 2027; Lane 4c5, 1.1.7 source, not published)

Scope: every feature flag, remote config, staged rollout, kill switch, experiment, env key, compile-time constant, user toggle, cache, default, rollback and percentage road this hub has, hides or lacks, measured in source before any Console, hosting, account or device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Prior check exact: docs holds analytics, telemetry and experimentation (Lane 4bp, measurement whole, flags named only at the boundary), Play production rollout and staged release (Lane 4ap, Console percentages whole), in-app updates (Lane 4aw), settings and preferences deep (Lane 4bl), ads and advertising (Lane 4c4) and accounts (Lane 4c0), but no prior packet takes feature flags, remote config and staged rollout whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch, never redoing them. Every Lane 4ah to 4c4 pick, allowBackup itself and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4c4 at 218 files hash-matched against the main tree with zero clobbered files to restore, tmp/hub-4c4-recovery.zip test-clean at 256 entries and 218 files, 5,856,893 bytes, SHA-256 b3d7ad09d25d977587dd335f9a436b4d0c81f93dd83eb8f7e5e4ff4e7b1c7f9b, the e-network-hub-ci-verify copy hash-matched to the same digest, logic 2,036 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console entry, hosting, account, spend, build, device run, flag enactment, remote-config enactment, rollout enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: Expo, What every dev should know about using Environment Variables, https://expo.dev/blog/what-are-environment-variables
Google Play Console Help, Halting a fully rolled-out release, https://support.google.com/googleplay/android-developer/answer/16285429
Static census only; no flag, remote-config, rollout, kill-switch or experiment result exists on device, server or Console. Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Rewards visibility flag exact. One true build flag gates a whole surface: rewardsVisible in src/buildFlags.ts reads EXPO_PUBLIC_REWARDS_VISIBLE and returns true only for the exact string true, so false, TRUE, 1, empty and unset all hide Rewards; REWARDS_VISIBLE is computed once at module load, visibleTabs strips the Rewards tab, App.tsx renders the lazy Rewards screen only when the flag reads true, navigation parses every Rewards deep link to null while hidden, and the Finder catalog stands 51 catalogued and 50 visible. The flag is build-time only, inlined into the bundle, never fetched, never cached and never flippable on a shipped build; hidden is not removed, because the lazy Rewards modules still ship in the bundle until a build-variant decision cuts them.
2. Env keys exact. Three EXPO_PUBLIC keys stand in .env.example, all empty: EXPO_PUBLIC_EPLAY_API_URL, EXPO_PUBLIC_ANCHOR_FOCUS_TARGET and EXPO_PUBLIC_REWARDS_VISIBLE, with copy warning that anything public in the bundle is public to everyone who downloads the app and no token or secret ever belongs there. Two keys are read in buildFlags by static process.env dot access, the Rewards visibility key and the anchor focus key, where only the exact string header moves TalkBack focus from the Anchor wrapper to the card header and every other value keeps the wrapper. The third key is read in rewardsClient through a bracket lookup on a named constant, env?.[EPLAY_API_URL_ENV], not a static dot reference, so whether Metro inlines it into a shipped bundle stands unverified in this lane; unset or un-inlined both resolve to not-configured and zero rewards requests, fail-closed either way.
3. Constants exact. Compile-time constants carry the rest of the switching surface: ENET_DEPLOYED stands false as the sole exported boolean constant, the perks flags object stands deviceCarrierPerksEnabled true with sponsorOffersEnabled and prizePoolEnabled false, the Rewards provider config stands empty IDs with six approval flags false, and refresh and stale windows stand as named constants, market refresh 60 seconds and stale 5 minutes, news refresh 5 minutes and stale 30 minutes, rewards client timeout 8 seconds. None of these reads a server, a file or a setting at runtime; changing any one is a source edit, a rebuild and a store release, never a console flip, and no constant registry, owner, expiry or cleanup date stands written for any of them.
4. Toggles and settings exact. Four user toggles stand in HubSettings, confirmDestructive default true, largeText false, reduceMotion false and showOnboarding true, plus the onboardingDone list; toggleSetting flips exactly one key, normalizeSettings falls back per-field to the defaults on junk, and the whole object persists on device in e-network-settings.json, cross-referenced to Lane 4bl where the settings surface stands whole. These are user preferences with visible More switches, not feature flags: no hidden toggle, developer menu, debug screen, long-press unlock or remote override can reach them, and no setting gates Rewards, providers, perks sponsor offers or any monetization road.
5. Kill switch exact. Zero kill switch stands: no killSwitch, remote disable, emergency off, maintenance mode or server-driven shutdown road exists in source, and no surface can be turned off on a shipped build without a new release. The nearest roads are all build-time or fail-closed by construction: the Rewards visibility flag hides the tab in builds that never set it, provider gates refuse load, show, offerwall and payout even with IDs present, sponsor and prize perks stand false, and the rewards client refuses every request while not-configured. A live defect in a shipped surface rides the Play halt and fixed-release road of Lane 4ap, never an in-app switch.
6. Remote fetch exact. Zero remote-config fetch stands: no Firebase Remote Config, LaunchDarkly, Statsig, GrowthBook, Unleash, Optimizely or homegrown config endpoint, no config polling, ETag, websocket, push-triggered refresh or fetch-on-launch config read, and feature flag, remote config and kill switch appear zero times in source. The only fetch roads are the live boards, CoinGecko market plus four RSS wires in liveData, and the gated Rewards client and auth seams, which make zero requests while no server URL stands configured. Nothing a server says today can change what a shipped build shows, enables or hides.
7. Cache and defaults exact. No flag cache stands because no flag is fetched: the only caches are the in-memory shared loaders, market 45 seconds and news 120 seconds, stamped with true fetch time, plus last-good board and news files on device that restore labelled stale with their real timestamp, never live. Defaults fail safe at every seam counted: Rewards hidden, anchor wrapper, provider IDs empty and approvals false, sponsor and prize perks false, rewards server not-configured, settings defaults per-field on junk. A future remote road would need its own cache, staleness, offline and first-launch default rules written before the first fetch, because today there is no cached value to fall back to and no default table to fall back from.
8. Rollback exact. Zero in-app rollback stands: expo-updates is absent from the five runtime dependencies, app.json carries no updates block and no runtimeVersion, and no over-the-air channel, branch or update check exists, cross-referenced to Lane 4aw. Rollback is therefore the store road only, Lane 4ap whole: halt stops new users receiving a build, users who already updated stay on it, and the fix is a new release with a higher versionCode, with a fully rolled-out halt falling back to the previous release for new and not-yet-updated users where one exists. Settings and save files carry no flag state, so no rollback can strand a user on a flag value the older build never knew, and no downgrade road is promised anywhere.
9. Experiment exact. Zero experiment machinery stands: no A/B assignment, variant bucketing, percentage split, exposure log, holdout or results read exists, and the word experiment appears only as three Galactic card flavour lines, Field Alchemy Tent, Tidepool Experiment Bench and Aetherian Drift Lab. No user is bucketed by install, account, device or hash, because no account or install identifier road stands either, Lane 4c0 whole. Any future experiment needs assignment, consent, exposure measurement and a stop rule picked together, or it is a silent split with no read at the end.
10. Staged rollout exact. The staged road is Console-side only, Lane 4ap whole: no percentage, cohort, country or track targeting stands in code, eas.json carries three build profiles, development and preview internal and production with autoIncrement, with no channel or branch naming, and app.json stands version 1.1.7, versionCode 9, READY, NOT BUMPED. Internal testing stands packeted at Lane 4an and closed testing at Lane 4ao, both unentered. A staged percentage can slow a bad build reaching users, but it cannot change behavior inside a build already shipped; that line is the whole difference between rollout and remote config, and this hub has only the first, unentered.
11. Analytics cross-reference exact. Lane 4bp stands whole and this packet redoes none of it: zero analytics or telemetry SDK in five dependencies, privacy copy promising no analytics upload and no advertising ID, perks consent local under house-lane-v1, and no exposure, outcome or crash read tied to any flag value. That means a flag flipped today, build-time or remote, could not be measured: no denominator, no variant read, no guardrail metric. One remote-config or experimentation SDK would flip the Lane 4ai Data Safety packet, the privacy copy and the consent road together, so measurement and flagging stand or fall as one pick, never two.
12. Finder and deep-link exact. Finder exact: flags, flag, feature flags, remote config, remote, config, kill switch, experiment, experiments, rollout, staged rollout, rollback, toggles, rewards, analytics, telemetry, ab test, variant, percentage, canary, beta, internal testing, update and updates find no Finder door, settings lands the settings card in More, and toggle lands only on game-toggle neighbours, esc-combat, collection-deck, esc-crafting, esc-skills, esc-fishing and galactic-battle, never a flag road. Bare flags, flag, remote-config, remote, config, kill-switch, experiment, rollout, rollback, toggle, settings, rewards, analytics, canary and beta deep-link slugs all parse null. Catalog stands 51 catalogued and 50 visible with Rewards flag-hidden, and no Finder door promises a flag, config or rollout road this build cannot open.

## Risk rows

| # | Risk | Standing |
| 1 | Rewards flag set true in a public build before provider and policy gates close | Named, unbuilt |
| 2 | Bracket env lookup never inlines and the rewards server reads not-configured live | Named, unbuilt |
| 3 | A secret pasted into an EXPO_PUBLIC key ships readable in the bundle | Named, unbuilt |
| 4 | Constants multiply with no registry, owner, expiry or cleanup date | Named, unbuilt |
| 5 | A shipped defect needs an off switch and only the store halt road exists | Named, unbuilt |
| 6 | Remote config lands with no cache, staleness or first-launch default rules | Named, unbuilt |
| 7 | Rollback promised in-app while no OTA road and no downgrade path exist | Named, unbuilt |
| 8 | An experiment splits users with no assignment, consent or exposure read | Named, unbuilt |
| 9 | Staged percentage read as behavior control inside builds already shipped | Named, unbuilt |
| 10 | A flag SDK flips Data Safety and privacy copy nobody rewrote | Named, unbuilt |

## Feature-flag checks exact, ten, none run this lane

1. Rewards visibility: exact true only, tab, link and Finder hidden.
2. Env keys: three empty keys, two dot reads, one bracket lookup.
3. Constants: ENET false, perks flags, provider approvals false.
4. Toggles: four settings defaults, one-key flip, device file.
5. Kill switch: none built, fail-closed seams counted instead.
6. Remote fetch: no config SDK, boards and gated seams only.
7. Cache defaults: loader windows, last-good stale, safe defaults.
8. Rollback: no OTA, halt and fixed release road only.
9. Experiment: three flavour lines, no assignment or exposure.
10. Finder doors: flags terms none, settings card, toggle games.

## Evidence log

| # | Evidence | Standing |
| 1 | Rewards visibility flag read | Empty |
| 2 | Env key and inlining read | Empty |
| 3 | Constants registry read | Empty |
| 4 | Toggles settings read | Empty |
| 5 | Kill switch absence read | Empty |
| 6 | Remote fetch absence read | Empty |
| 7 | Cache defaults read | Empty |
| 8 | Rollback OTA absence read | Empty |
| 9 | Experiment analytics read | Empty |
| 10 | Staged rollout Console read | Empty |
| 11 | Finder doors read | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Flag stance: [build-time only stands / remote flags picked / undecided]
Rewards visibility: [hidden stands / internal true picked / undecided]
Env inlining: [bracket lookup stands / static read picked / undecided]
Constants registry: [none stands / registry picked / undecided]
Kill switch: [none stands / kill switch picked / undecided]
Remote config road: [none stands / SDK picked / homegrown picked / undecided]
Cache and defaults: [no flag cache stands / cache rules picked / undecided]
Rollback road: [store halt stands / OTA picked / undecided]
Experiment road: [none stands / experiment picked / undecided]
Staged rollout: [Console packet stands / percentage picked / undecided]
Analytics tie-in: [no measurement stands / exposure read picked / undecided]
Settings scope: [user prefs stand / flag toggles picked / undecided]
Internal testing: [packet stands / track entered picked / undecided]
Data Safety rewrite: [no upload stands / SDK map picked / undecided]
Finder door: [no door stands / flags door picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S79, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 2,036 and rewards 31 plus 8 verified against staging tmp/hub-4c4 and the recovery zip before the packet.
Proposed: every remote-flag, kill-switch, remote-config, cache-rule, OTA-rollback, experiment, staged-percentage, exposure-measurement, internal-track and Finder-door road held as picks.
Gated: publish, Console entry, hosting, account, spend, build, device run, flag enactment, remote-config enactment, rollout enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S79 verifies Rewards visibility, env keys, constants, toggles, kill-switch absence, remote-fetch absence, cache defaults, rollback absence, experiment absence, staged standing, analytics standing, Finder doors and Rewards absence on the rebuilt build. Nothing enacted.
