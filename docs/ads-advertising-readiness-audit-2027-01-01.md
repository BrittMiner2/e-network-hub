# Ads and advertising readiness audit packet (Jan 1, 2027; Lane 4c4, 1.1.7 source, not published)

Scope: every ad SDK, mediation, rewarded, interstitial, banner, native, app-open, offerwall, app-ads.txt, ads ID, advertising ID, consent, UMP, ATT, tracking, privacy, Data Safety, Families, rewarded cashable policy, sponsor, house ad, affiliate and cross-promotion road this hub has, hides or lacks, measured in source before any account, Console, hosting or device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Prior check exact: docs holds monetization and Play Billing (Lane 4bo, priced doors, never ads whole), privacy and Data Safety (Lane 4ai), target audience and content rating (Lane 4aj), Play Console declarations (Lane 4ak, advertising ID named inside), analytics (Lane 4bp, AdMob named inside one census row), UGC and community safety (Lane 4c3), multiplayer (Lane 4c1) and accounts (Lane 4c0), but no prior packet takes ads and advertising whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch, never redoing them. Every Lane 4ah to 4c3 pick, allowBackup itself and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4c3 at 217 files hash-matched against the main tree outside android build outputs with zero clobbered files to restore, tmp/hub-4c3-recovery.zip test-clean at 255 entries and 217 files, 5,847,521 bytes, SHA-256 6358f7b35f435fa332d7d6c0dc3084a61df4234f17d983eb50b1b5979d82812a, while the e-network-hub-ci-verify copy of the hub-4c3 recovery zip stands missing on disk, a file-loss note verified direct against staging, never papered over, logic 2,024 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console entry, hosting, account, spend, build, device run, ads enactment, advertising enactment, manifest change, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: Google Play, Families Policy Requirements, https://support.google.com/googleplay/android-developer/answer/9893335
Google AdMob Help, Comply with Google Play families policy using AdMob, https://support.google.com/admob/answer/6223431?hl=en-GB
Static census only; no ad, consent, tracking or Families result exists on device, server or Console. Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Ad SDKs exact. Zero ad SDK stands in the tree: package.json carries five runtime dependencies, expo, expo-file-system, expo-status-bar, react and react-native, and two dev dependencies, with no google-mobile-ads, AdMob, AppLovin MAX, Unity LevelPlay, ironSource, Tapjoy, adjoe or any mediation adapter; android gradle names react-android, fresco, hermes-android and the JSC flavour only; app.json carries no plugins array, no AdMob app ID and no config plugin; the manifest carries no com.google.android.gms.ads.APPLICATION_ID meta-data and no AD_ID permission, granted permissions stand INTERNET and VIBRATE with legacy storage removed. Nothing initializes, preloads, caches or requests an ad at launch or anywhere else, so no SDK data collection, identifier read or network call to an ad network exists to declare today.
2. Mediation catalog exact. The only mediation road is an interface catalog in the hidden Rewards seam: eight provider entries, three mediation, Google AdMob mediation, AppLovin MAX and Unity LevelPlay, two offerwall, Tapjoy and adjoe, and three payout, Tremendous, Tango and Giftbit, each with required public config keys and a named account gate. EMPTY_PROVIDER_CONFIG carries zero ID values and six approval flags all false, provider accounts, SSV and postback server, payout production, legal review, Play policy review and server ledger; gate evaluation fails closed, secret-shaped config values are refused, and the gated provider objects refuse load, show, offerwall and payout even if every flag read clear, because no native SDK is bundled. IDs alone can never fake an ad view, and no bidding, waterfall, mediation group, eCPM floor or adapter version stands configured anywhere.
3. Rewarded exact. Three rewarded placements stand named, daily-bonus, quest-boost and revive, opt-in moments only, never forced or interrupting, each with plain optional copy, inside the flag-hidden Rewards screen. The ledger logic caps rewarded ads at 20 per day, shares 50 percent of net ad revenue to players, and credits only on server-verified SSV completion, never a client claim; the SSV payload validator checks shape only, signature presence included, and returns verified false always. Tapping a placement today reaches the gated refusal and credits nothing; no test ad unit, live ad unit, reward amount per network, frequency cap per placement, preload, retry or no-fill road stands built.
4. Interstitial, banner, native and app-open exact. Zero interstitial, banner ad, native ad, app-open ad, rewarded interstitial or cross-promotion placement stands: interstitial, native ad and app-open appear zero times in source, and banner appears only as the house HeroBanner, a dungeon loot name, alliance tier and furniture, never an ad container. No full-screen break, launch ad, exit ad, sticky slot, in-feed slot, ad label, close button, skip timer or mute control stands, so no accidental-click, ad-stacking, unexpected-ad or close-confusion surface exists; any future format is a fresh placement, frequency, labelling and policy decision, never a switch already in the build.
5. app-ads.txt and ads ID exact. Zero app-ads.txt file stands in the repo, zero seller, reseller or certification-authority line stands written, and no developer website hosting road is enacted in this lane to serve one from; the AdMob app ID and rewarded unit ID config keys stand empty strings by absence, and no ads.txt, sellers.json or authorized-seller claim exists. The Play Contains Ads declaration and the advertising ID declaration stand unentered in Console, cross-referenced to Lane 4ak where the advertising ID answer reads no use on current source; the moment any SDK lands, app-ads.txt hosting, store listing website, Contains Ads and advertising ID answers all move together or the listing lies.
6. Consent and UMP exact. Zero User Messaging Platform, consent management platform, consent form, privacy options entry, personalized versus non-personalized switch, tagForUnderAgeOfConsent or EEA, UK and Switzerland consent road stands; UMP appears zero times in source. The only consent in the tree is the device-perks house lane, consent version house-lane-v1 over coarse self-selected buckets on this device, plus the Rewards disclosure line, neither of which is ad consent. No consent state is stored, refreshed at launch, revoked or read before an ad request because no ad request exists; a future personalized-ads road needs a certified consent road and a privacy options door before the first request, not after.
7. ATT and tracking exact. Zero App Tracking Transparency prompt, NSUserTrackingUsageDescription, IDFA read, SKAdNetwork identifier, tracking domain or cross-app tracking road stands; app.json iOS carries bundle identifier com.thenetwork.hub and supportsTablet only, no infoPlist, and no ios directory stands checked in. Tracking appears zero times in source and the privacy copy says no analytics upload and no advertising ID. Any iOS ad SDK would bring the ATT prompt decision, privacy nutrition labels and tracking declaration with it; none of that is pre-built, pre-worded or pre-approved in this build.
8. Privacy and Data Safety exact. Privacy copy stands five lines and legal copy six lines in More: device-only storage, no account, no cloud sync, no analytics upload, no advertising ID, live-board fetches, export codes, coarse device buckets, permissions, no affiliate links in this build, and hidden Rewards with no ad, offerwall, sponsor or payout provider connected and Reward Points with no cash value today. The Lane 4ai Data Safety packet answers purpose as app functionality only, never advertising, analytics, personalization or sale, on the strength of zero ads or analytics SDK. One ad SDK flips that packet: device or other IDs, app activity, approximate location and data sharing answers, the privacy policy page and the in-app copy would all need rewriting from the SDK data map before any release carrying it.
9. Families and age exact. Zero age gate, birthdate field, neutral age screen, child-directed treatment tag, maximum ad content rating or Families self-certified SDK selection stands, cross-referenced to Lanes 4aj and 4c3 where the target-audience pick stands pending and finance, crypto, commerce and external-door evidence is named against a young-children claim. The Rewards disclosure says 18 plus only inside hidden logic, with no gate enforcing it. If children or unknown-age users ever stand in the audience, Families duties bite whole: self-certified ads SDKs only, no personalized or interest-based ads, no remarketing, child-appropriate content and formats, and no advertising ID transmission for those users; none of that machinery exists today because no ads and no child audience claim exist today.
10. Rewarded cashable policy exact. The cashable line stands written plain in source and screen copy: Google policy bars direct monetary rewards, cash, crypto or gift cards, from Google-served rewarded ads, so Google placements pay in-app boosts only, never cashable RP; AppLovin MAX and Unity LevelPlay notes each demand cashable-reward terms confirmed in writing before any RP placement. Reward Points stand at 1,000 per dollar floor value in logic, pool coverage floor 1.2, pool unfunded, no cash value today, no earnings promised, daily caps 20 rewarded ads and 24 playtime RP, SSV-only credit and reversal roads named. Zero invalid-traffic, self-click, incentivized-install, test-device or ad-review road stands, because zero live inventory stands to protect.
11. Sponsor, house and affiliate exact. Sponsor roads stand labelled and gated, never live ads: three Pro catalog sponsor slots, briefing mention, app placement and presenting partner, priced on device with sponsors labelled as sponsors and placement never buying a recommendation, paid checkout not connected; the sponsor quest draft validator refuses an unlabelled sponsored draft, a blank sponsor name, a non-positive pool or zero quests, and sharing a draft contacts no sponsor. House roads are not ads: three house perks stand sponsored false, cosmetic, quest and education only, sponsor offers and prize pool flags false, house liquidity is a labelled game book, and the hero banner is house art. Affiliate stands zero links with copy promising labelling where a future commission link appears; no house ad, cross-promotion, paid placement or sponsor creative renders anywhere in the build.
12. Finder and deep-link exact. Finder exact: ads, advertising, admob, mediation, rewarded, interstitial, banner, native, app-ads, consent, ump, tracking, families, cashable, offerwall, rewards and cashout find no Finder door, sponsor lands creator-studio, affiliate lands pro-catalog, perk and perks land device-perks, privacy and terms land privacy-terms, and the bare ad and att queries land only on substring neighbours, achievements, combat, claimables, collection, alliance, market, skills, battle and builder quests, never an ad road. Bare ads, advertising, admob, mediation, rewarded, interstitial, banner, consent, sponsor, affiliate and offerwall deep-link slugs all parse null. Catalog stands 51 catalogued and 50 visible with Rewards flag-hidden, and no Finder door promises an ad, consent or sponsor road this build cannot open.

## Risk rows

| # | Risk | Standing |
| 1 | An ad SDK lands without app-ads.txt, Contains Ads and ads ID moving together | Named, unbuilt |
| 2 | Mediation IDs pasted in read as live while approvals and SSV stay open | Named, unbuilt |
| 3 | Rewarded placements credit from a client tap instead of server SSV | Named, unbuilt |
| 4 | Interstitial or banner formats arrive without frequency and label rules | Named, unbuilt |
| 5 | Personalized ads serve with no UMP consent or privacy options door | Named, unbuilt |
| 6 | iOS tracking starts with no ATT prompt or nutrition label update | Named, unbuilt |
| 7 | Data Safety and privacy copy keep saying no advertising after an SDK lands | Named, unbuilt |
| 8 | Children or unknown-age users meet ads with no Families machinery | Named, unbuilt |
| 9 | Google rewarded inventory pays cashable RP against network policy | Named, unbuilt |
| 10 | Sponsor or affiliate creative renders unlabelled beside house content | Named, unbuilt |

## Ads checks exact, ten, none run this lane

1. SDK absence: five dependencies, no ads plugin, no APPLICATION_ID meta.
2. Mediation gates: eight entries, empty config, six approvals false.
3. Rewarded: three opt-in placements, cap 20, SSV-only credit.
4. Formats: interstitial, banner, native and app-open none built.
5. app-ads.txt: no file, no seller line, declarations unentered.
6. Consent: no UMP form, no privacy options door, perks consent local.
7. ATT: no prompt, no IDFA, no SKAdNetwork, no tracking road.
8. Privacy: five and six copy lines, Data Safety never advertising.
9. Families: age pick pending, no child-directed tag, 18 plus ungated.
10. Finder doors: ads terms none, sponsor creator-studio, affiliate pro.

## Evidence log

| # | Evidence | Standing |
| 1 | Ad SDK dependency read | Empty |
| 2 | Mediation catalog gate read | Empty |
| 3 | Rewarded placement read | Empty |
| 4 | Format absence read | Empty |
| 5 | app-ads.txt absence read | Empty |
| 6 | Consent UMP absence read | Empty |
| 7 | ATT tracking absence read | Empty |
| 8 | Privacy Data Safety read | Empty |
| 9 | Families age read | Empty |
| 10 | Cashable policy read | Empty |
| 11 | Sponsor house affiliate read | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Ads stance: [zero ads stand / ads picked / undecided]
Ad network: [none stands / AdMob picked / mediation picked / undecided]
Rewarded format: [gated placements stand / rewarded live picked / undecided]
Interstitial banner native: [none stands / formats picked / undecided]
app-ads.txt: [no file stands / hosting picked / undecided]
Contains Ads declaration: [unentered stands / declared picked / undecided]
Consent road: [none stands / UMP picked / undecided]
ATT tracking: [none stands / ATT picked / undecided]
Data Safety rewrite: [never advertising stands / SDK map picked / undecided]
Families stance: [age pick pending stands / Families picked / undecided]
Cashable rewarded: [boosts only stands / written terms picked / undecided]
Sponsor creative: [labelled gated stands / live sponsor picked / undecided]
House ads: [house perks stand / house ads picked / undecided]
Affiliate links: [zero links stand / labelled affiliate picked / undecided]
Test ads and review: [none stands / test road picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S78, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 2,024 and rewards 31 plus 8 verified against staging tmp/hub-4c3 and the recovery zip before the packet.
Proposed: every ad SDK, mediation, rewarded-live, interstitial, banner, native, app-open, app-ads.txt, Contains Ads, consent, UMP, ATT, tracking, Data Safety rewrite, Families, cashable-rewarded, sponsor-creative, house-ad and affiliate road held as picks.
Gated: publish, Console entry, hosting, account, spend, build, device run, ads enactment, advertising enactment, manifest change, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S78 verifies SDK absence, mediation gates, rewarded placements, format absence, app-ads.txt absence, consent absence, ATT absence, privacy copy, Families standing, cashable line, sponsor and house roads, Finder doors and Rewards absence on the rebuilt build. Nothing enacted.
