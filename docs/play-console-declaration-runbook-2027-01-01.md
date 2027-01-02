# Play Console declaration runbook (Jan 1, 2027; Lane 4ak, 1.1.7 source, not published)

Scope: one landing sequence for every Play Console declaration,
store-listing field and release choice, exact field by exact
field, built from the Lane 4ah store packet, the Lane 4ai privacy
and Data Safety packet and the Lane 4aj target-audience and
content-rating packet, cross-checked against source this lane.
Nothing is entered in Play Console. No age claim, rating, contact
detail, country list or account fact is invented; every field only
Aerick can settle stands in brackets like [AERICK: ...]. Shell
(App.tsx, 15,346 bytes), Rewards modules, live store copy and
version are untouched. Version stays 1.1.7 (versionCode 9),
package com.thenetwork.hub. No publish, account signup, spend,
APK or AAB build claim, device run claim, WebP swap, rewards
visibility change or copy change without Aerick's pick.

How to run it: work the steps in order, top to bottom, one clean
pass. Each step names the exact Console field, the proposed
answer, the source evidence behind it, whether Aerick must decide
first, and the blocker if that pick is missing. Console wording
at submission governs; where a form's wording differs from this
runbook, the truthful answer to the wording on screen wins and
the judgment flags below say where to disclose rather than flatten.
Every answer is re-verified against the actual release AAB, never
against this source tree alone: merged manifest, bundled SDKs,
build flags and visible surfaces in the submitted bundle decide.

## Landing sequence at a glance

Step 0 account and app creation gates. Step 1 privacy policy URL.
Step 2 ads declaration. Step 3 app access. Step 4 target audience.
Step 5 content rating questionnaire. Step 6 Data Safety. Step 7
permissions and triggered declarations. Step 8 store listing text.
Step 9 store listing graphics. Step 10 release track and testing.
Step 11 countries and pricing. Step 12 contact details. Step 13
final review and submit gate. Steps 1 to 3 land first because
Play requires the privacy URL, the ads declaration and app-access
instructions before the target-audience section completes.

## Step 0: account and app creation, gates before any declaration

| Field | Proposed answer | Source evidence | Aerick decision | Blocker if missing |
| --- | --- | --- | --- | --- |
| Developer account | [AERICK: existing account, or create one; personal or organization] | No account fact in repo; signup, identity verification and any fee are Aerick's hands-on gate | Yes | Every later step; nothing can be entered |
| App name at creation | The E Network | app.json name, STORE_LISTING.title 13 characters in src/publicCopy.ts | Confirm exact | Listing title mismatch |
| Package name | com.thenetwork.hub, permanent once uploaded | app.json android.package, gradle applicationId and namespace | Confirm exact, irreversible | Wrong package can never be reused or renamed |
| Default language | [AERICK: listing language] | All copy in repo is English; no locale declared | Yes | Creation form incomplete |
| App or game | [AERICK: game-first or hub-first, matching Step 5 category] | Two games lead the listing; market, news, commerce and channel doors ride along, Lane 4aj | Yes | Category and IARC category cannot land |
| Free or paid at creation | Free, proposed; see Step 11 irreversibility | No payment taken in app, no Play Billing, legal copy exact | Yes, irreversible one way | A free app can never become paid later |
| Developer Program Policies and US export laws declarations | [AERICK: read and accept in Console] | Legal attestations only the account holder makes | Yes | Creation form incomplete |
| Play App Signing | [AERICK: enroll, and confirm upload-key custody and backup] | Release build still signs with the debug keystore today, flagged below; keystore backup is a checklist gate | Yes | No uploadable release AAB |
| Release artifact | Signed AAB from bumped, rebuilt source, re-verified merged manifest | CI builds an APK only and the APK on disk predates Lanes 4g to 4ak, flagged below | Yes, build approval | Steps 5 to 7 cannot be verified against the actual AAB |

## Step 1: privacy policy URL, hosting gate first

| Field | Proposed answer | Source evidence | Aerick decision | Blocker if missing |
| --- | --- | --- | --- | --- |
| App content, Privacy policy URL | [AERICK: hosted public URL] for docs/privacy-policy.html, hosted unchanged | Lane 4ai page is host-ready: static, zero scripts, trackers or external assets, names package com.thenetwork.hub and the exact data flow | Yes, hosting pick | Target audience, Data Safety and submission all wait on this URL |
| Hosting route | GitHub Pages from BrittMiner2/e-network-hub, recommended in Lane 4ai; static host or E Network domain as alternates | No new account or spend on the recommended route; discord.me/TheENetwork is a redirect door, not a page we control | Yes | No URL to enter |
| In-app privacy link | Add the hosted URL beside the More privacy card in the same change set as hosting | In-app text half already stands, PRIVACY_COPY in src/publicCopy.ts; the URL half does not exist yet | Yes, with hosting | Play wants the policy linked in the listing and inside the app |
| Policy contact on the page | mediaetcetera6@gmail.com, confirm or replace | BUSINESS_CONTACT_EMAIL in src/navigation.ts, same address on the page and in Pro | Yes, confirm | Page and Console contact could drift |
| Developer name on the page | The E Network by AerickM, confirm it matches the Play developer name exact | Page header and package.json author agree | Yes, confirm | Name mismatch reads as a different developer |
| allowBackup | [AERICK: keep true with disclosure, set false, or backup rules excluding quarantine] | Manifest allowBackup true, page discloses Auto Backup as the user's Google setting | Yes | Page must re-date and re-pin if the manifest changes |

Verify before entering: open the URL logged out, confirm it loads
worldwide with no login, is a web page and not a PDF or download,
and re-date the page to the hosting day if it differs from
January 1, 2027. Until hosting lands, the page is a packet, not a
live policy, and nothing claims otherwise.

## Step 2: ads declaration, No with evidence

| Field | Proposed answer | Source evidence | Aerick decision | Blocker if missing |
| --- | --- | --- | --- | --- |
| App content, Ads: does the app contain ads | No | Runtime dependencies are expo, expo-file-system, expo-status-bar, react and react-native only; no ad, offerwall, sponsor or payout provider connected; legal copy states Rewards hidden with no provider connected | No, answer ready; Aerick enters it | Target audience cannot complete without it |
| Advertising ID declaration, if prompted | No, the app does not use an advertising ID | No AD_ID permission in the manifest, no ads or analytics SDK in the tree, privacy copy says no advertising ID | No | Merged-manifest check at Step 7 must confirm |
| Sponsor slots and sponsor drafts | Not ads; disclose only if wording asks beyond served ads | Sponsor slots are Pro catalog items for sale and sponsor drafts are local text plus share packets; no sponsor is contacted and no ad is served to users | Judgment call at wording | Never answer Yes for catalog items, never hide them if asked wider |

Cross-check exact: the hidden Rewards modules name provider
interfaces (AdMob mediation, Unity LevelPlay, Tapjoy, adjoe) as
configuration seams only. Interfaces are not an SDK, nothing
loads, opens or requests, and the tab is flag-hidden in the Play
build. If any provider, SDK or Rewards switch-on ever ships, this
declaration flips and reopens before that build, same as the
privacy and rating packets.

## Step 3: app access, no-login text exact

| Field | Proposed answer | Source evidence | Aerick decision | Blocker if missing |
| --- | --- | --- | --- | --- |
| App content, App access or Sign-in details | All functionality is available without special access; no account or login exists | No sign-up or login in the Play-default build, 50 visible surfaces of 51 catalogued, tabs Home, Ideas, Watchlist, E School, Pro, More | No, text ready | Target audience cannot complete without it |
| Reviewer instructions text | Proposed exact: no account or login exists; every visible surface is reachable without credentials; the Rewards tab is hidden in the Play build and is not part of the submitted app; daily login in E School is a local streak claim on device, not an account sign-in | Lane 4aj app-access text, plus the loginOffer streak in src/games/progression.ts | No | A reviewer reading daily login as a credential gate is the one confusion this line prevents |
| Test credentials | None; leave credential fields empty | No credential exists to give; inventing one would be false | No | None |

## Step 4: target audience, Aerick picks A, B or C

| Field | Proposed answer | Source evidence | Aerick decision | Blocker if missing |
| --- | --- | --- | --- | --- |
| Target age groups | [AERICK PICK: Option A 18 and over only, Option B 16 to 17 plus 18 and over, or Option C 13 to 15, 16 to 17 and 18 and over] | Lane 4aj evidence: conditional market plays, crypto prices and headlines, wallet and claim doors, priced catalog, external social doors, monster and weapon naming, random packs, daily streaks; text-heavy and abstract | Yes, the pick is the declaration | Section cannot complete; no option is pre-selected here |
| Option D, include 9 to 12 | Do not select on current build | Mixed audience including children brings full Families Policy Requirements and claims a design intent the finance, commerce and external-door surfaces do not carry; needs product changes first | Only with product changes | Selecting it bare risks rejection and Families duties unmet |
| Option E, 6 to 8 or 5 and under | Do not select | Evidence contradicts it: heavy text, search, abstract finance, monsters, weapons, penalties, streak pressure | No | Redesign would have to come first |
| Restrict Minor Access, under Option A only | [AERICK: enable or not, separate checkbox] | Lane 4aj: under-18 users Google identifies cannot search, download or purchase; existing installs keep working | Yes, if A | None; leaving it off is a valid state |
| Child-appealing marketing check | Read store copy and screenshots against the picked groups before landing | Vibrant fantasy art, minions, Candy Factory, emoji designs and the E School name can read younger than declared | Yes, with Step 8 and 9 picks | Listing can be rejected for suggesting a younger audience |

Under-21 selections need a local-law check on who counts as a
child in each distribution country, and any selection including
children brings Families duties. A low content rating never
proves the app was designed for children, and the age pick never
changes a truthful questionnaire answer.

## Step 5: content rating questionnaire, against the actual AAB

| Field | Proposed answer | Source evidence | Aerick decision | Blocker if missing |
| --- | --- | --- | --- | --- |
| IARC category | [AERICK: games-first or hub-first, matching Step 0] | Hybrid hub; answers below hold under any category, Lane 4aj | Yes | Questionnaire cannot start clean |
| IARC correspondence email | [AERICK: monitored email for rating authorities] | No IARC email in repo; do not assume the business contact without Aerick's word | Yes | Questionnaire cannot submit |
| Violence | Yes, fantasy and non-graphic | Card Strike and Pierce, monster defeat and kill counters, bosses, dungeons, death and respawn, weapon names and stats; text and numbers only | No | None |
| Blood and gore | No | No blood or gore in text, art or emoji | No | None |
| Sexual content and nudity | No | None in source or art; faction name Love is a label with a daily quest | No | None |
| Language | No | No profanity in source; DoughDirty is a brand name, no lyrics in the app | No | None |
| Controlled substances | No, with flag | No alcohol, tobacco or real drugs; fantasy potions, elixirs, tonics, herbs and alchemy are stat consumables, disclose if wording counts fictional potion use | Judgment call at wording | Flat No against wider wording would be false |
| Real gambling and cash payouts | No | No casino, wagering, cash prize or payout; dice carry no stake, packs take E Points only | No | None |
| Simulated gambling and gambling-like elements | Judgment call, disclose the packs | Random card packs at 150 E Points for 3 cards with published odds and pity, bounded dice 3 rolls a day paying 5 to 30 E Points, treasure digs and rifts; no cash value, no real-money entry. Simulated gambling only: No. Gambling-like or random-reward wording: Yes, name the packs. Never hide the packs | Judgment call at wording | Hiding the packs is the failure this flag prevents |
| Digital purchases | No in-app purchases, with flag | No Play Billing, checkout or payment taken; Pro catalog shows 12 priced items with cart and unpaid order records expiring in 7 days, invoice requested by share packet. Disclose the catalog if wording asks about buying through the app at all | Judgment call at wording | Same disclosure rule |
| Ads in questionnaire | No | Step 2 evidence; sponsor slots are catalog items, not served ads | No | Must match Step 2 exact |
| User interaction | No in-app, with flag | No chat, comments, forum, online play or messaging; external doors open Facebook, X and Discord outside the app, share packets go where the user sends them | Judgment call at wording | Disclose linked interaction if wording covers it |
| User-generated content sharing | No, with flag | Nothing typed is published or shown to other users; save, snapshot and draft packets are bearer codes shared by the user's own tap | Judgment call at wording | Same disclosure rule |
| Location sharing | No | No location permission, no GPS, no user's location displayed to anyone; IP approximate location is the Step 6 declaration, distinct and consistent | No | The two answers must stay distinct |
| Unrestricted web access | No in-app browser, with flag | Links open in the external browser or matching app; live third-party headlines render in app unmoderated and story taps reach publisher sites | Judgment call at wording | Variable external content is reachable by design |
| Scary or horror content | Mild naming only, lowest truthful rung | Revenant, assassin, warlord, Umbra and Tenebra names; no horror imagery or scare mechanics | No | None |
| Criminal activity, hate, discrimination | No | Order book, escrow and trading are labelled local simulations; market cards educational, no guaranteed profit claim | No | None |

No rating outcome is predicted. Each IARC authority applies its
own methodology, the calculated summary may differ from the
rating shown to users, and an authority may override after
review. A rating that looks wrong against this evidence is fixed
by a fresh questionnaire or the authority appeal link, never by
a quieter answer. Where the form offers intensity or frequency
rungs, pick the lowest truthful rung that covers the evidence.

## Step 6: Data Safety, exact answers

| Field | Proposed answer | Source evidence | Aerick decision | Blocker if missing |
| --- | --- | --- | --- | --- |
| Does the app collect or share required user data types | Yes, one type only | Automatic market and news fetches show each provider the device IP address; a flat No would be false while the boards auto-fetch | No | Form cannot submit |
| Declared type | Location, Approximate location | IP can indicate approximate location; no GPS, no location permission, no precise location ever | No | None |
| Collected | Yes, transmitted off device to the feed providers | CoinGecko markets about every 60 seconds; CoinDesk, Cointelegraph, Decrypt and BBC Business headlines about every 5 minutes; fixed public ids and feed addresses only, no account, save or personal data in any request | No | None |
| Shared | Yes, to CoinGecko, CoinDesk, Cointelegraph, Decrypt and BBC as feed providers, under their own policies | Five endpoints exact in src/liveData.ts and the Lane 4ai packet | No | None |
| Processed ephemerally | No | Provider log retention is theirs to govern; we cannot claim it ephemeral | No | None |
| Required or optional | Required for the live boards | Boards fetch automatically with no in-app off switch; games and saves work offline with stale-labelled boards | No | None |
| Purpose | App functionality only | Never advertising, analytics, personalization or sale; no analytics, ads, crash or tracking SDK in the tree | No | None |
| Encrypted in transit | Yes | Every feed request is HTTPS; no cleartext endpoint in source | No | None |
| Account creation | No | No sign-up or login exists in the Play build | No | Must match Step 3 |
| Account deletion | Not applicable | No account exists; no deletion URL to invent | No | None |
| Data deletion request | No server copy exists to delete; local deletion is delete or reset a profile, clear app storage, or uninstall; Auto Backup copies managed in the user's Google account; provider logs are the providers' | Local saves in app-private Paths.document only; we run no server for this app | Enter the Console wording matching that truth | Wording mismatch with the hosted page |
| Independent security review | No | Never claim one | No | None |
| Every other category | No, reasons on record in Lane 4ai | Precise location, personal info, financial info, health and fitness, messages, photos and videos, audio, files and docs, calendar, contacts, app activity and web browsing, app info and performance, device or other IDs; typed text, pasted address, heartbeat, cart and orders all stay on device, exports move only by user share tap | No | None |
| App interactions judgment call | Primary answer approximate location only; add App activity, app interactions if Console taxonomy wording at submission demands it | No interaction data is sent, only the request itself, its timing and headers, already disclosed on the policy page | Judgment call at wording | Re-check taxonomy before submitting |

The form, the hosted policy page, the ads declaration, the
target-audience pick and the store listing must all tell the same
story at submission, word for word in substance.

## Step 7: permissions and triggered declarations

| Field | Proposed answer | Source evidence | Aerick decision | Blocker if missing |
| --- | --- | --- | --- | --- |
| Declared permissions in the AAB | INTERNET and VIBRATE only | AndroidManifest.xml grants exactly those two; READ_EXTERNAL_STORAGE and WRITE_EXTERNAL_STORAGE carry tools:node remove, app.json blockedPermissions matches; no location, camera, microphone, contacts, notification, storage or advertising-ID permission | No | Merged manifest of the actual AAB must confirm, library manifests included |
| Sensitive or high-risk permission declaration | None triggered | No SMS, call log, location, accessibility or similar permission exists to declare | No | If the merged manifest grows one, this step reopens |
| VIBRATE use | Declared, no Vibration call in source today | Policy page names the permission without claiming a use; keep it that way or wire a real use in its own change set | Optional cleanup, Aerick's call | None; an unused normal permission is not a blocker |
| Financial features declaration, if prompted | [AERICK: confirm at Console wording] proposed truth: education and paper marks only, no trading, signing, custody, lending or payments inside the hub | Watchlist triggers, stops, targets and paper marks labelled education only, never financial advice, no trigger no trade; wallet address is pasted public read-only, routes leave to E Rainbow | Judgment call at wording | Crypto content can trigger the form; answer the wording, never flatten |
| Health declaration, if prompted | [AERICK: confirm at Console wording] proposed truth: pasted heartbeat data stays on device, no health service, no sensor, no health permission | Heartbeat paste is local only in the privacy copy and Data Safety packet | Judgment call at wording | Same rule |
| Government app declaration, if prompted | No | The E Network is Aerick's own network, no government affiliation in source | No | None |
| Target API level | [VERIFY IN AAB: meets the Play target requirement at submission] | targetSdk comes from the Expo and React Native root config, not pinned in this repo's gradle files; the built AAB is the evidence | Build gate | Upload rejects below the floor |

## Step 8: store listing text

| Field | Proposed answer | Source evidence | Aerick decision | Blocker if missing |
| --- | --- | --- | --- | --- |
| App title, 30 limit | The E Network, 13 characters | STORE_LISTING.title in src/publicCopy.ts | Confirm exact | None |
| Short description, 80 limit | [AERICK PICK: one of the eight Lane 4ah options; recommended option 1, exactly 80, Two games, 50 doors, dated market and news. Local saves, no account. Just climb.] | Live short still 118 characters, 38 over the limit, guard-pinned exact in src/publicCopy.ts; options counted 80, 79, 76, 75, 75, 74, 79, 79 in the Lane 4ah packet | Yes, copy pick | The 118 line cannot be entered; listing cannot land without the pick |
| Full description, 4,000 limit | Six paragraphs, 955 characters joined, as verified claim by claim in Lane 4ah | Counts pinned to catalog 50 visible, 72 cards, 14 realms, 14 skills toward 99, 34 fish species; no rewards, earnings, cash value, paid checkout, deployed ENET, affiliate or profit claim | Confirm exact | None, once the short pick lands |
| Category and tags | [AERICK: category matching Step 0 and Step 5; tags from keywords AerickM, DoughDirty, card game, idle rpg, skills, deck builder, multiverse, quests] | STORE_LISTING.keywords; hybrid hub, games lead | Yes | Listing incomplete |
| Listing contact email | [AERICK: confirm mediaetcetera6@gmail.com or name another] | BUSINESS_CONTACT_EMAIL in src/navigation.ts, same on policy page and in Pro | Yes, confirm | Listing requires a contact email |
| Listing website | [AERICK: website URL or leave blank if Console allows] | discord.me/TheENetwork is a redirect door in navigation links, not a controlled page; do not enter it as the developer website without Aerick's word | Yes | None if optional |
| Listing phone | [AERICK: phone or leave blank] | No phone number in repo; never invent one | Yes | None if optional |

The short pick lands as one change set: STORE_LISTING.short
replaced, the 118 guard re-pinned to the picked length, packet
marked picked, checks re-run. Until then live copy stands at 118
and nothing here ships as store copy.

## Step 9: store listing graphics, specs exact

Specs checked Jan 1, 2027 against Play preview-asset guidance;
Console upload validation at submission governs.

| Field | Proposed answer | Source evidence | Aerick decision | Blocker if missing |
| --- | --- | --- | --- | --- |
| App icon, 512 by 512, 32-bit PNG with alpha, 1,024 KB max, full square | Derive the 512 export from assets/icon.png and check the corners survive Play's rounded mask | Source icon is 1024 by 1024 RGB PNG, 17,222 bytes, no alpha channel; it is not upload-ready as-is | Yes, visual check of the export | Listing cannot publish without the icon |
| Feature graphic, 1024 by 500, JPEG or 24-bit PNG, no alpha | [AERICK: approve the art] candidate source hero-network at 1080 by 608 cropped to 1024 by 500, key elements centered, no price or ranking claim in the art | No 1024 by 500 asset exists in the repo; both heroes are 1080 by 608 and the staged WebP pair is not swapped | Yes, art pick | Listing cannot publish without it |
| Phone screenshots, 2 to 8, each side 320 to 3,840, long side at most twice the short side, JPEG or 24-bit PNG no alpha | Six fresh captures on the rebuilt build per the Lane 4ah plan: Home doors and briefings, Galactic battle, ESC skills home fishing, Multiverse minions GE realm map, Watchlist dated board, More settings privacy channels; frame or crop to 1080 by 1920 portrait so the ratio clears | Plan guard-pinned to real tabs and surfaces, Rewards absent from every frame; the four revyl PNGs at repo root are 1080 by 2400 from version 1.1.0, stale and over the ratio, never upload them | Yes, capture approval on device | Fewer than two current screenshots blocks publishing |
| Tablet screenshots | [AERICK: add 7-inch and 10-inch sets, minimum four each at 1080 to 7,680 per side 16:9 or 9:16, or skip] | app.json iOS supportsTablet is not an Android tablet claim; orientation is portrait | Yes | Optional; skipping is valid |
| Promo video | [AERICK: video URL or none] | No video asset or URL in repo | Yes | Optional |

No frame may show a Rewards tab, a paid checkout or a live-price
claim without its dated print. Screenshot capture is a device act
on the rebuilt build, Hermes S29 walks the same six landings; no
screenshot is taken or claimed in this lane.

## Step 10: release track and testing

| Field | Proposed answer | Source evidence | Aerick decision | Blocker if missing |
| --- | --- | --- | --- | --- |
| First track | Internal testing first, up to 100 testers by email list, then closed, open or production by Aerick's call | No track exists yet; internal is the fast smoke lane and the only track exempt from some declaration deadlines | Yes, tester list [AERICK: tester emails] | No release can roll out |
| Closed testing requirement | [AERICK: account type and creation date decide] personal accounts created after November 13, 2023 must run a closed test with at least 12 testers opted in for 14 days before production access | Account facts are not in the repo and are never guessed here | Yes | Production access waits if the rule applies |
| Release name and notes | [AERICK: release name and what-is-new text] version from the bumped build, never 1.1.7 by habit | Checklist holds 1.1.7 versionCode 9 until the one-change-set bump; versionCode must rise with every upload on every track | Yes | Upload rejects a reused versionCode |
| AAB signing | Upload key per Step 0, Play App Signing enrolled, debug keystore never uploads | Release buildType still points at signingConfigs.debug today, flagged below | Yes, keystore gate | Play rejects a debug-signed bundle |
| Managed publishing and rollout | [AERICK: hold for manual release or auto-publish on approval; staged rollout percentage for later updates] | First release cannot stage the way updates can; the choice is Aerick's | Yes | None until submit |
| Pre-launch report and device smoke | Run on the rebuilt build: cold start, save restore, live boards, Rewards absent, lazy tabs, deep links, Hermes S1 to S32 | Checklist release gates; the APK on disk predates Lanes 4g to 4ak | Yes, device gate | Shipping an unsmoked build is the failure this prevents |

## Step 11: countries and pricing, free and irreversible

| Field | Proposed answer | Source evidence | Aerick decision | Blocker if missing |
| --- | --- | --- | --- | --- |
| Price | Free | No payment taken in app, no Play Billing; once offered free, the app can never be changed to paid, while in-app purchases could still be added later under their own gates | Yes, irreversible | Wrong pick cannot be undone in the free direction |
| Countries and regions | [AERICK: country list, all available or a named subset] | No distribution list in repo; feed providers and headline sources are global, local-law child check in Step 4 rides on this list | Yes | Release cannot roll out without distribution |
| EU trader status and contact, if distributing in the EU | [AERICK: trader or non-trader declaration and the contact details Play displays] | Legal status only Aerick can declare; sole proprietorship transitioning to LLC stands in memory, not in repo, so nothing is entered from here | Yes if EU included | EU distribution can be withheld without it |
| Payments profile | Not needed for a free app with no in-app products; [AERICK: only if paid or in-app products ever land] | No checkout, billing library or payment details anywhere | No for free | None |

## Step 12: contact details, bracketed exact

| Field | Proposed answer | Source evidence | Aerick decision | Blocker if missing |
| --- | --- | --- | --- | --- |
| Developer name shown on Play | [AERICK: exact developer name, matching the policy page The E Network by AerickM or corrected together] | package.json author AerickM, The E Network; page header agrees | Yes | Name drift across page, listing and account |
| Support email on listing | [AERICK: confirm mediaetcetera6@gmail.com or name another] | BUSINESS_CONTACT_EMAIL, Pro screen and policy page agree | Yes | Listing incomplete without one |
| Privacy contact | Same confirmation as Step 1 | Lane 4ai decision still open | Yes | Page and form drift |
| IARC correspondence email | [AERICK: monitored email] Step 5 | Not in repo | Yes | Questionnaire cannot submit |
| Website and phone | [AERICK: URL and phone, or blank where optional] Step 8 | No controlled website or phone in repo | Yes | None where optional |
| Account holder legal name and address | [AERICK ONLY: entered by Aerick in Console, never written in this repo] | Identity verification fields belong to the account, not the source tree | Yes | Account cannot finish verification |

## Step 13: final review and submit gate

Walk the App content page top to bottom: no section left in
Needs attention. Re-read the hosted policy, Data Safety answers,
ads No, app-access text, target-audience pick, questionnaire
answers and store listing side by side; one story, no drift.
Confirm the uploaded AAB is the bumped, rebuilt, upload-signed
bundle, merged manifest INTERNET and VIBRATE only, Rewards tab
absent, versionCode fresh. Confirm graphics are the current
build, short description is the picked line at or under 80, and
countries, price and contact fields carry Aerick's picks, not
defaults nobody read. Then [AERICK: explicit publish approval]
is the only door to Send for review. Stop conditions: any
declaration the evidence cannot support, any pick still in
brackets, any mismatch between AAB and answers. Fix the answer
or the build, never paper over it.

## Cross-check against source, contradictions exact

Clean, no contradiction: permissions INTERNET and VIBRATE only
with legacy storage removed in manifest and app.json; ads SDK
absence across dependencies and manifest; account absence in the
visible build; payment absence with cart and order records local
and unpaid; Rewards flag-hidden with REWARDS_VISIBLE default
false, catalog 51 and 50 visible, no provider or server
configured, EXPO_PUBLIC_EPLAY_API_URL unset in current builds.

Flagged exact, each with its landing rule:

- Hidden Rewards code names ads, offerwall, payout and sign-in
  seams. Declaration truth is the submitted AAB behavior with the
  flag off; any switch-on reopens Steps 2, 3, 5 and 6 first.
- Daily login is a local streak, not an account. Step 3 text says
  so plain so a reviewer never hunts for credentials.
- Pro catalog prices and the external invoice route sit beside
  no in-app purchases. Steps 5 and 6 disclose at wider wording.
- Sponsor slots and drafts sit beside ads No. Catalog items and
  local text are not served ads; disclose if wording widens.
- IP approximate location collected and shared sits beside
  location sharing No. Different questions, both true, kept
  distinct in Steps 5 and 6.
- Live short description is 118, over the 80 limit. Step 8 is
  blocked until Aerick picks; live copy untouched this lane.
- Source icon is 1024 by 1024 RGB with no alpha, feature graphic
  does not exist, root screenshots are stale 1.1.0 at 1080 by
  2400. Step 9 derives, creates and recaptures; nothing uploads
  as-is.
- Release buildType signs with the debug keystore and CI builds
  an APK with assembleRelease, not an AAB. Steps 0 and 10 carry
  the upload-key, Play App Signing and bundle gates; no AAB is
  claimed built.
- Target SDK is inherited from Expo and React Native config, not
  pinned in repo gradle files. Step 7 verifies it in the AAB.
- allowBackup true with quarantine copies inside the backup
  scope. Step 1 holds the keep, false or backup-rules pick.

## Aerick decisions, one list

- Developer account: existing or create, personal or
  organization, creation date for the closed-test rule, legal
  identity fields entered by Aerick only.
- App creation: name, package com.thenetwork.hub confirmed,
  language, app or game, free confirmed with irreversibility
  read, policy and export declarations, Play App Signing and
  upload-key custody and backup.
- Privacy hosting pick and final URL, privacy contact,
  developer name exact, allowBackup call.
- Target audience Option A, B or C, Restrict Minor Access under
  A, IARC category and correspondence email, judgment-call
  disclosures at Console wording.
- Store short-description pick from Lane 4ah, category and tags,
  listing email, website and phone or blank.
- Graphics: icon export visual check, feature-graphic art,
  screenshot capture on the rebuilt build, tablet sets or skip,
  promo video or none.
- Release: internal tester list, closed-test path if the rule
  applies, release name and notes, managed publishing and
  rollout, device smoke and Hermes run, explicit publish
  approval.
- Countries list, EU trader declaration if EU is included.

## Proposed, not built

- The landing pass itself: host the policy, enter Steps 1 to 13
  in order against the actual AAB, submit only on Aerick's
  explicit publish approval. Nothing is entered in this lane.
- Icon 512 export, feature graphic from approved art, six fresh
  screenshots at 1080 by 1920, each its own checked change set.
- CI bundle job and release signing config, only with the
  keystore and Play App Signing decisions in hand.
- A neutral age screen and Families work only if a
  child-including option is ever chosen with product changes.

## Reopen triggers

Any of these reopens this runbook before that build ships:
Rewards switched on, ads or an offerwall, Play Billing or any
payment taken, an account or login, online PvP, chat, comments
or user content shown to users, ENET deployed or E Points gaining
a cash route, real trading or signing inside the hub, a new
permission or SDK, song lyrics or new media, a new headline
source, or a hosting, contact or developer-name change.

## Gated, exact (C1 to C5 uncut)

- C1 E School lane extraction: no Hermes S4/S5 device data.
- C2 commandDeck catalog split: no Hermes S1 self-time naming it.
- C3 Rewards bundle bytes: build-variant decision for Aerick;
  no rewards decision in this lane.
- C4 Hero WebP swap: on-device visual check still owed.
- C5 LivePanels / components trim: no S1/S2 self-time naming them.
- Publish, Play Console entry, account signup, spend, APK or AAB
  rebuild, device smoke and Hermes S1 to S32 on Aerick moto g
  remain release gates in docs/release-1.1.8-checklist.md.

## Guards

Logic guards pin the runbook presence and step order, the ads No,
app-access, target-audience, IARC and Data Safety key answers,
manifest permissions and advertising-ID absence, store counts and
live short still 118, graphics specs and stale-asset flags,
release, countries, pricing and contact brackets, the exact
contradiction flags, Rewards hidden and catalog 51/50, shell and
Rewards byte lengths, version, and audit, next-cuts, Hermes S32,
README, checklist and this doc. Typecheck, test:logic and
test:rewards green before this lane is called built; counts
reported at close in README and the checklist.
