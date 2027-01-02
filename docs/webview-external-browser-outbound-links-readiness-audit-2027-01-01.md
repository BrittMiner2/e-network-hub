# WebView, external browser handoff and outbound links readiness audit packet (Jan 1, 2027; Lane 4by, 1.1.7 source, not published)

Scope: every road this hub takes out of itself, measured in source before any device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Deep-link and App Links inbound, network security, share and shortcuts and widgets, support and search stand covered by their own packets, and the E Rainbow external-link packet covers that wallet road in depth, but no prior packet in docs takes WebView, browser handoff and outbound links whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch. Every Lane 4ah to 4bx pick, allowBackup and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4bx at 211 files hash-matched against the main tree outside android build outputs, hub-4bx-recovery zip test-clean at 249 entries and 211 files, 5,794,128 bytes, SHA-256 cccabc3f3eb302271c02742fff74deea23129db18ab1a2e73cd04c57bcb95a1b, logic 1,952 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console, hosting, account, spend, build, device run, link enactment, URL opened, rewards decision, copy change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: React Native, https://reactnative.dev/docs/linking
Android Developers, https://developer.android.com/training/app-links
Android Developers, https://developer.android.com/develop/ui/views/layout/webapps/webview
Expo, https://docs.expo.dev/versions/latest/sdk/webbrowser/
Static census only; no WebView, browser handoff or outbound link result exists on device. Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Open sites exact. Ten Linking.openURL sites stand in source, E School 7, LivePanels news 1, Ideas 1 and More 1, and the shell carries zero openURL, its two Linking calls reading inbound getInitialURL and addEventListener only, so every outbound road starts on a reader tap inside a tab, never on launch, timer or render.
2. WebView and in-app browser exact. Zero WebView component, react-native-webview or expo-web-browser dependency, Custom Tab, SFSafariViewController or in-app browser road stands among the five runtime dependencies; every web door leaves the hub for the system browser or the matching app, and no page renders inside the hub glass.
3. Fixed URL inventory exact. Six fixed https addresses ride constants, facebook.com profile, x.com handle and discord.me invite in navigation, github.com E Rainbow releases and repo in erainbow, and the one claimables checker repeating the github.com repo; one mailto road rides the business contact constant, and the fetch-only roads, api.coingecko.com plus CoinDesk, Cointelegraph, Decrypt and BBC RSS, are read by code and never opened as pages.
4. Channel and social doors exact. More renders six channel rows from one list, Facebook, X, Discord, E Rainbow install, E Rainbow repo and business email, each a Pressable with link role; Ideas repeats the Facebook door as a button, so Facebook holds two doors and every other fixed address holds one, with no Instagram, TikTok, YouTube, Reddit or store listing door anywhere.
5. Mail, phone and store roads exact. Exactly one mailto road stands, addressed with nothing written or sent by the tap; zero tel, sms, geo, market, intent or Play Store road stands, no rate-the-app, update-in-store or call-support door exists, and support contact rides that single email row plus in-app copy.
6. News story doors exact. Each headline row is a link-role Pressable opening the feed-supplied item.link in the browser; the merge gate keeps https links only from the four named sources, the RSS parser admits http at parse time before that gate, and the tap itself revalidates nothing, so the opened host is whatever an https feed item carries, named source or not.
7. E Rainbow scheme roads exact. Nine erainbow routes stand typed, home, burner-setup, growth-vault, airdrops, enet, swap, heartbeat, quest-proof and e-ai-investments, params URL-encoded with the public watch address riding when linked; quest proof opens its locally verified unsigned intent link, and both roads fall back to the github releases page when the wallet app does not open.
8. Checker door exact. One official checker stands registered, https github.com repo, verified Dec 30, 2026; its readiness read refuses a non-https route in speech and names domain check, burner-only and no address riding along, but the button press opens checker.url unconditionally, so the spoken guard is not a tap guard if a bad route ever registers.
9. Failed-open handling exact. All ten openURL sites carry a catch, nine naming the fallback address in a live-region note with nothing sent or signed, the checker catch naming domain check and burner-only without the address; zero canOpenURL pre-check, success confirmation or retry road stands, and the E Rainbow roads chain a second open to the install page inside the first catch.
10. Allowlist and validation exact. No central outbound allowlist, host list or URL validator module stands; https shape is checked in channel readiness speech, checker readiness speech and the news merge gate, the More press opens its row address unconditionally like the checker, and the manifest queries block declares https VIEW BROWSABLE visibility only, with no mailto or erainbow query declared.
11. Spoken standing exact. Channel, Facebook, E Rainbow page, route and checker labels speak the external step, exact address, verify-the-domain warning and nothing sent, signed, posted or paid before the tap; link accessibility role stands only on the six More rows and news rows, every E School and Ideas door speaking as a button, so role and road disagree outside More and news.
12. Finder terms exact. Browser, web, external and webview find no Finder door, link lands about-version, channels and erainbow, open lands daily-checklist, facebook lands channels first, discord lands channels first, email and channels land channels, wallet lands erainbow first, and browser, web, link, open, external and webview parse to null as deep links, catalog 51 catalogued and 50 visible with Rewards flag-hidden.

## Risk rows

| # | Risk | Standing |
| 1 | Spoken https guard is not a tap guard on channel and checker doors | Named, unbuilt |
| 2 | News tap opens any https host a feed item carries, no host allowlist | Named, unbuilt |
| 3 | No canOpenURL pre-check, failure learned only after the tap | Named, unbuilt |
| 4 | Checker failure note omits the fallback address the other nine name | Named, unbuilt |
| 5 | No WebView or custom tab, every page exit loses hub context | Named, unbuilt |
| 6 | Link role on More and news only, button role on other outbound doors | Named, unbuilt |
| 7 | Manifest queries declare https only, mailto and erainbow undeclared | Named, unbuilt |
| 8 | No store, tel or sms road if support or update ever needs one | Named, unbuilt |
| 9 | Facebook holds two doors, address drift would split the road | Named, unbuilt |
| 10 | Browser and webview find no Finder door for a reader hunting links | Named, unbuilt |

## Outbound checks exact, ten, none run this lane

1. Channel doors: six More rows open browser, app or mail as spoken.
2. Facebook repeat: Ideas door and More row land the same profile.
3. News story tap: https story opens, failure note names the address.
4. E Rainbow routes: nine routes open wallet, install fallback named.
5. Quest proof link: unsigned intent opens, expiry and no-sign spoken.
6. Checker door: https route opens, domain and burner warning spoken.
7. Mailto road: mail app opens addressed, nothing written or sent.
8. Failed opens: no-browser and no-mail states name fallback plain.
9. Finder link search: link, browser and web results read as censused.
10. Rewards absence: no outbound door while flag-hidden.

## Evidence log

| # | Evidence | Standing |
| 1 | Channel door read | Empty |
| 2 | Facebook repeat read | Empty |
| 3 | News story tap read | Empty |
| 4 | E Rainbow route read | Empty |
| 5 | Quest proof link read | Empty |
| 6 | Checker door read | Empty |
| 7 | Mailto road read | Empty |
| 8 | Failed open read | Empty |
| 9 | Finder link search read | Empty |
| 10 | WebView absence | Empty |
| 11 | Catalog doors | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

WebView road: [no WebView stands / WebView picked / undecided]
In-app browser: [system browser stands / custom tab picked / undecided]
Tap guard: [spoken guard stands / press-time https guard picked / undecided]
Host allowlist: [none stands / allowlist picked / undecided]
News host road: [any https feed host stands / named hosts only picked / undecided]
canOpenURL pre-check: [catch only stands / pre-check picked / undecided]
Checker fallback note: [address omitted stands / address named picked / undecided]
Link role scope: [More and news stands / every door picked / undecided]
Manifest queries: [https only stands / mailto and erainbow picked / undecided]
Store road: [none stands / store door picked / undecided]
Tel and sms roads: [none stands / phone roads picked / undecided]
Social door scope: [Facebook X Discord stands / wider doors picked / undecided]
Facebook double door: [two doors stand / single door picked / undecided]
Fallback chaining: [install chain stands / note only picked / undecided]
Finder browser door: [none stands / door picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S72, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 1,952 and rewards 31 plus 8 verified against staging tmp/hub-4bx and the recovery zip before the packet.
Proposed: every WebView, browser handoff and outbound link road held as picks.
Gated: publish, Console, hosting, account, spend, build, device run, link enactment, URL opened, rewards decision, copy change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S72 verifies channel doors, Facebook repeat, news story tap, E Rainbow routes, quest proof link, checker door, mailto road, failed opens, Finder link search and Rewards absence on the rebuilt build. Nothing enacted.
