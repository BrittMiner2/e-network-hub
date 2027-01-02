# Play store listing experiments, custom store listings, promotional content and store presence readiness audit packet (Jan 1, 2027; Lane 4e3, 1.1.7 source, not published)

Scope: Google Play store presence whole as one family, store
listing experiments and variants, custom store listings by
country, keyword, pre-registration, inactive and Ads segment,
promotional content offers, time-limited events and major
updates, preview assets icon, feature graphic, screenshots and
trailer video, title, short and full description, developer
name, category and tags, contact, website and privacy URL,
locales and translations, deep links for store, utm and install
referrer, Finder doors and spoken labels naming store states,
measured in source before any Console, listing, experiment,
custom listing, promo, graphic, copy, account, spend or device
claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched,
flag-hidden and absent from every draft. Version 1.1.7
(versionCode 9), READY, NOT BUMPED. Catalog 51 catalogued and
50 visible (Rewards flag-hidden). Prior check exact: docs
holds store short description (Lane 4ah, eight options held,
live short still 118), store graphics (Lane 4al, icon and
feature candidates held, six-screenshot plan), privacy Data
Safety, target audience content rating, Play Console
declaration runbook, localization RTL, search indexing ranking
discovery, referrals invites growth loops, and Play Games
Services (Lane 4e2), but no prior packet takes experiments,
custom listings and promotional content whole, so this packet
takes that family and cross-references those lanes, never
redoing the short pick, the graphics pick or localization
mechanics. Every Lane 4ah to 4e2 pick, allowBackup itself and
the four retention calls still pending, none pre-selected.
Baseline first: staging tmp/hub-4e2 at 236 files hash-matched
against the main tree with zero clobbered files to restore,
tmp/hub-4e2-recovery.zip test-clean at 274 entries,
6,049,391 bytes,
SHA-256 504f7293824fe58accde38f6cc68afd0e794acfd5c618ca5ed3fbacff73a4bfe,
the e-network-hub-ci-verify copy hash-matched to the same
digest, logic 2,252 PASS enumerated and rewards 31 plus 8
re-enumerated, typecheck clean, Hermes S1 to S96, before this
packet. Restore check first in the exec-created writer, and
restore-check, write and verify ran as one act. No publish,
Console entry, listing creation or change, experiment setup,
variant upload, custom listing, promotional content
submission, graphic upload, trailer upload, copy change,
category or tag entry, contact or privacy URL entry,
translation entry, dependency, native, config, manifest,
asset, behavior, account, spend, signing or version change in
this lane. This packet audits readiness and holds every move
for Aerick.

Official sources, read Jan 1, 2027: Play Console Help, Run
A/B tests on your Store Listing,
https://support.google.com/googleplay/android-developer/answer/12053285?hl=en-GB
Play Console Help, Create custom store listings to target
specific user segments,
https://support.google.com/googleplay/android-developer/answer/9867158
Play Console Help, Understand promotional content,
https://support.google.com/googleplay/android-developer/answer/12929029?hl=en-AU
Play Console Help, Create promotional content,
https://support.google.com/googleplay/android-developer/answer/12932541
Play Console Help, Best practices for your store listing,
https://support.google.com/googleplay/android-developer/answer/13393723
Play Console Help, Add preview assets to showcase your app,
https://support.google.com/googleplay/android-developer/answer/9866151
Play Console Help, Translate and localize your app,
https://support.google.com/googleplay/android-developer/answer/9844778
Play Console Help, How to support your app's users,
https://support.google.com/googleplay/android-developer/answer/113477
Re-read them against the actual build, the Play Console
project in hand and the device in hand before any store
presence call; the platform wording that day governs over this
packet, and no deadline, quota, limit or rule stands here that
a source above does not state. Experiment source facts used:
experiments run on default and custom listings for published
apps, one default graphics experiment or up to five localised
experiments at once, default graphics tests icon, feature
graphic and screenshots in the default language, localised
tests also descriptions, target metrics are unique user
install, open or pre-registration clicks, Console estimates
time and sample for a statistically significant result, and
experiments stop automatically after six months with no
variant applied. Custom listing source facts used: up to 50
custom store listing pages, targeting countries, pre-registered
users, search keywords, inactive, churned, lapsed, non-buyer
or Ads segments or a unique URL, the existing listing becomes
the default for untargeted countries, and language preference
is served by translations, a different road from country
targeting. Promotional content source facts used: available
for all games and for apps meeting premium growth tools
eligibility, showcasing offers, time-limited events and major
updates across Play surfaces, earliest submission 60 days
before start, approval can take up to four days, submit at
least four days before start, quality review gates wider
surfaces, and identical or very similar live events are not
allowed. Store listing source facts used: title 30 characters
or less, short description 80 or less, full description 4,000,
description and graphics must accurately describe function,
no price, ranking or promotional offer text in listing
elements, general-audience suitability, and metadata policy
applies to every translation. Contact source facts used: a
support email is required to publish, contact email, phone
and website entered in Store settings show on the listing.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: code rows
count case-insensitive whole-word occurrences across App.tsx,
index.ts and src (47 files) unless a substring count is named;
config rows read app.json, eas.json and package.json parsed
whole; asset rows read docs/store-graphics, assets and the
repo-root revyl captures by file enumeration and byte size. A
zero means the term stands nowhere in that read set, never a
guess about a Console state, because no Console was entered
this lane.

1. Package, version and listing substrate exact:
com.thenetwork.hub, 1.1.7, versionCode 9, five runtime
dependencies (expo ~58.1.4, expo-file-system, expo-status-bar,
react 19.3.0, react-native 0.88.2), eas production
autoIncrement true and submit production empty; no published
listing, track, experiment, custom listing or promo value
stands in tree, so every store presence flow today would meet
an app Play has never served. The only listing substrate is
STORE_LISTING in src/publicCopy.ts, pure data with no runtime
importer, read by the logic guards only.
2. Experiment and variant absence exact, false positives
named: experiment counts 1 and experiments 2, every hit card
flavour text in src/games/galactic.ts (Field Alchemy Tent,
Tidepool Experiment Bench, Aetherian Drift Lab); variant
counts 0 whole-word and 16 substring, every hit inside
invariant helper names; variants counts 0. No experiment
name, hypothesis, audience percentage, minimum detectable
effect, confidence level, target metric, variant asset set or
apply rule stands anywhere, and with no published listing and
no install traffic there is no sample an experiment could
read; validity is unmade, not merely unrun.
3. Custom listing absence exact, keyword false positives
named: custom listing and custom store listing count 0;
custom counts 5, every hit the custom Unicode emoji slot in
src/emojiPack.ts; listing counts 1, the store listing comment
in src/publicCopy.ts, substring 2 with STORE_LISTING; country
and countries count 0; keyword counts 62 and keywords 95 as
Finder keywords, coach lesson keywords, Galactic card
keywords and the eight STORE_LISTING.keywords (AerickM,
DoughDirty, card game, idle rpg, skills, deck builder,
multiverse, quests), none of them a Console keyword bundle.
No country, keyword, pre-registration, inactive, churned,
lapsed, non-buyer or Ads segment, no custom listing URL and
no listing group stands in tree.
4. Promotional content absence exact: promo, promotional
and promotion count 0 whole-word and 0 substring; trailer
counts 0; video counts 1, a rewarded video comment in the
flag-hidden Rewards module; youtube counts 0. No offer,
time-limited event or major update asset, tagline, image,
deep link, audience target, start or end date or featuring
request stands anywhere, and eligibility itself is unread:
promotional content serves all games and eligible apps, and
whether this hub enters Play as app or game, and whether it
meets premium growth criteria, are Console facts no source
file states.
5. Title, short and full description exact, short over
limit: title counts 461 whole-word and 575 substring as UI
card titles, streak titles and type fields; the store title
is The E Network, 13 characters, inside the 30 limit; short
description and full description phrases count 0, description
counts 1; STORE_LISTING.short is 118 characters, 38 over the
80 limit, guard-pinned as the flagged incumbent, with the
eight Lane 4ah options at 74 to 80 characters still held for
Aerick and none landed; STORE_LISTING.full is six paragraphs
of 59, 185, 177, 149, 195 and 180 characters, 955 joined with
blank lines, inside the 4,000 limit, claims guard-pinned to
50 visible surfaces, 72 cards, 14 realms, 14 skills toward
99 and 34 fish species. An experiment on descriptions is a
localised experiment only, and the over-limit short must be
picked and landed before any variant of it means anything.
6. Graphics candidates exact, screenshots plan only: icon
counts 5 (the bundled emblem require in App.tsx, a components
comment and emoji tray and sticker icon copy), screenshot
counts 0 and screenshots 1, the six-line plan array in
STORE_LISTING, feature graphic counts 0. Assets in tree:
assets/icon.png 1024 by 1024, 17,222 bytes, not upload-ready
as-is; hero-network.jpg 131,004 bytes and hero-eschool.jpg
144,519 bytes, both 1080 by 608; held candidates in
docs/store-graphics, icon A direct 65,883 bytes, icon B
padded 74,746, feature A network 820,186, feature B E School
920,141 and feature C network title 795,429, each 512 by 512
or 1024 by 500 per the Lane 4al manifest, none uploaded,
Aerick visual pick still pending. No phone, tablet or
foldable screenshot file stands in the candidate set; capture
of the six planned frames stays a device act on the rebuilt
build, and the four revyl root captures are stale 1.1.0
frames at 1080 by 2400, quarantined, never upload.
7. Developer name, category, tags, contact, website and
privacy URL exact: developer counts 0 and developer name 0;
category counts 11 as ESC resource categories and a Rewards
provider note, categories 0, no Play category or game genre
value in tree; tag counts 6 as tagText and findNodeHandle
code, substring 97 inside stage, snapshot-age and tagline
names, tags counts 0 whole-word, no Console tag set stands;
contact counts 7 as the business contact door, website
counts 0; privacy counts 14 and privacy URL 0. Standing
substrate: BUSINESS_CONTACT_EMAIL and its mailto, Discord,
Facebook and X channel URLs in src/navigation.ts, ten https
URLs in code total (five feed endpoints, Discord, Facebook,
X and two E Rainbow GitHub doors), no play.google.com URL,
docs/privacy-policy.html at 8,960 bytes in tree with no
hosted privacy URL string in code, and package.json author
AerickM, The E Network beside seven keywords. Support email
required, website and phone optional, developer name a
Console account fact: none is entered, and the business
contact in app is not automatically the store contact.
8. Locales and translations absence exact: locale and
locales count 0 whole-word, substring 104 and 93 inside
toLocaleString, toLocaleTimeString and localeCompare;
translation, translations, localization, language, languages
and country count 0; en-US stands four times as number and
date formatting only; the manifest sets supportsRtl true and
portrait orientation. No store listing translation, localized
graphic, app string resource or language pick stands in tree,
so a localised experiment or a country custom listing today
would serve the default English listing or nothing; machine
or purchased translation quality is unmade, and metadata
policy would apply to every translated word.
9. Store deep links, utm and install referrer absence
exact: utm counts 0 whole-word and 8 substring, every hit
inside timeoutMs; referrer and install referrer count 0; no
Play store URL, custom listing URL, campaign parameter,
referrer receiver or attribution read stands in code,
manifest or config. The enetworkhub scheme filter stands in
the manifest, and enetworkhub://store, listing, experiment,
promo, trailer, screenshot, icon, privacy, contact and
website each parse null, while enetworkhub://surface/
privacy-terms, channels and about-version resolve their
surface with no tab; a promo or custom listing deep link
would need a picked, allowlisted route, never a raw parameter
trusted on arrival.
10. Finder doors exact, false positives named: catalog 51
catalogued, 50 visible; store lands esc-crafting and
save-transfer as shop and store keywords, contact lands
about-version, channels and pro-catalog, privacy lands
privacy-terms and device-perks, title lands daily-checklist
and profiles, market lands live-market, news lands live-news,
channels, about and version land their surfaces, while
listing, experiment, variant, promo, promotional, trailer,
screenshot, screenshots, icon, category, tags, website,
locale, translation, custom, video, youtube, developer,
description, keyword, keywords, DoughDirty, AerickM,
earnings, profit, adult, referrer, utm, language, country,
support, feedback, download, install and update land no door
at all. The Finder serves the app in hand, never the store
listing, and no store-presence door is owed by default.
11. Claims and brand placement exact: DoughDirty counts 5
and AerickM 4 whole-word, substring 6, standing in
STORE_LISTING.keywords, emoji pack keywords, the app.json
description hashtags #AerickM #DoughDirty, package.json
author, description and keywords, and feature candidate C
brand text; earnings counts 10 and profit 12, every hit a
negation, quiz option or flag-hidden Rewards gate (no
earnings or cashout promised, never guaranteed profit), and
STORE_LISTING title, short, full and screenshot lines carry
no earnings, profit, price, ranking, free or adult claim;
adult counts 0, service counts 5 as in-app service copy,
free counts 28 in app copy and none in store copy, ranking
counts 1. Brand placement rule standing: AerickM and
DoughDirty ride keywords, description hashtags and held
feature art, never the title, never a ranking or earnings
claim, and adult or service-slot claims from other streams
stay out of store copy entirely.
12. Spoken labels exact: accessibilityLabel occurs 278
times across App.tsx and src; zero labels name an experiment,
variant, custom listing, promo, trailer, screenshot or store
state, because no such state exists in the app to speak, and
the two store substring hits inside labels are stores and
restore wording in save copy. Store presence is a Console
surface; its accessibility standing is the listing copy and
graphics themselves, alt text and caption truth included,
not an in-app label set.

## Roads held apart, never one

Default listing, experiment, custom listing, promotional
content, translation and trailer are six roads with six
eligibility and evidence shapes; picking one picks none of
the others. The Lane 4ah short pick and Lane 4al graphics
pick land first or not at all, because an experiment variant
of an over-limit short or an unpicked icon measures a listing
that cannot ship. Rewards stays flag-hidden and absent from
every variant, frame and promo draft.

## Risk rows exact, ten

1. Empty sample: an unpublished app with no listing traffic
cannot power an experiment; Console sample estimates, not
hope, decide whether a variant result means anything.
2. Confounded variant: changing icon, screenshots and text
together, or running an experiment across a release, season
or promo, attributes the move to the wrong asset.
3. Over-limit incumbent: testing variants of the 118
character short, or applying a winner that still breaks the
80 limit, ships a listing Console must reject.
4. Segment mismatch: a country custom listing served in
default English, or a keyword listing promising a surface the
build gates, reads as bait; country, language and claim move
together or not at all.
5. Promo ineligibility and misclassification: app-versus-game
standing and premium growth eligibility unread, an offer
with no real offer, or an event that is not time-limited,
limits visibility or draws a policy strike.
6. Unsubstantiated claims: earnings, profit, ranking, free,
price or adult and service claims in any variant, frame,
caption or translation break metadata policy and the honest
copy standing; negations in app copy are not store claims.
7. Screenshot untruth: stale 1.1.0 frames, cropped stale
badges, Rewards tab, paid checkout or live-price framing
without its dated print misrepresent the shipped build.
8. Localization quality: machine translation of brand,
game and magick terms, untranslated screenshot text, or RTL
layout never seen on device ships a listing no speaker
reviewed, under the same metadata policy as English.
9. Brand drift: DoughDirty or AerickM moved into the title,
a ranking line or a promo tagline changes search identity
and claim shape without a pick; placement stays keywords,
hashtags and held art until Aerick moves it.
10. Attribution trust: a utm, referrer or promo deep link
parsed without allowlist, or retained past its purpose,
turns a store road into a tracking and hijack surface the
privacy copy never named.

## Store presence checks exact, ten, none run this lane

1. Console readback of default listing, category, tags,
developer name, contact email, website and privacy URL
against this packet, field by field.
2. Short pick landed at 80 or under, full description and
title re-read against the shipped build, claim by claim.
3. Icon and feature pick uploaded, Console validation and
rounded-mask and crop previews read on the actual assets.
4. Six screenshots captured on the rebuilt build, dated
badges in frame, Rewards absent, ratio and size validated.
5. Experiment design readback: type, metric, audience,
minimum detectable effect, confidence, sample estimate and
one-asset rule, before any variant serves.
6. Custom listing segment, country and language readback,
default listing fallthrough for untargeted users verified.
7. Promotional content eligibility, type classification,
dates, quality review outcome and featuring request readback.
8. Translation review by a speaker per language, localized
graphics and screenshot text matched, RTL frame checked.
9. Trailer or promo video truth check against the build,
general-audience and no-claim rules read frame by frame.
10. Deep link, utm and referrer landing proof on device,
allowlist refusals and privacy copy read against retention.

## Evidence log exact, twelve rows, all empty

1. Default listing and store settings readback:
2. Short, full and title final copy:
3. Icon and feature graphic validation:
4. Screenshot set files, bytes and hashes:
5. Experiment design and sample estimate:
6. Experiment results and apply decision:
7. Custom listing segments and fallthrough:
8. Promotional content eligibility and review:
9. Category, tags and developer name readback:
10. Contact, website and privacy URL proof:
11. Translations and localized graphics review:
12. Trailer, deep link and referrer proof:

## Copyable pick lines held, twenty-two, none pre-selected

Road scope: [default listing only / experiments held / custom listings held / promo held / full family held]
Short pick: [Lane 4ah option 1 to 8 held / rewrite held / held]
Graphics pick: [icon A or B held / feature A B or C held / held]
Screenshot set: [six-frame plan held / fewer held / tablet foldable held]
Trailer: [none / YouTube trailer held / held]
Experiment type: [none / default graphics held / localised held]
Experiment asset: [icon held / feature held / screenshots held / descriptions held]
Experiment metric: [install clicks held / open clicks held / pre-registration held]
Experiment audience: [Console estimate held / held]
Apply rule: [significant winner only held / manual held / held]
Custom segments: [none / country held / keyword held / inactive held / Ads held]
Custom scope: [one listing held / group held / up to 50 held]
Promo type: [none / offer held / time-limited event held / major update held]
Promo eligibility: [game standing held / premium growth held / held]
Category and tags: [Console set held / held]
Developer name: [AerickM held / The E Network held / held]
Contact set: [support email held / website held / phone held]
Privacy URL: [hosted held / held]
Locales: [English only / translations held / held]
Brand placement: [keywords hashtags art only / title held / held]
Deep link road: [none / allowlisted surface held / utm referrer held]
Evidence owner: [Console readback held / device frames held / Aerick review held]

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten
checks, twelve empty evidence rows, twenty-two pick lines,
Hermes S97, bundle and next-cut lines at zero bundle bytes,
twelve logic guards, baseline 2,252 and rewards 31 plus 8
verified against staging tmp/hub-4e2 and the recovery zip
before the packet. Proposed: every experiment, custom
listing, promotional content, trailer, category, contact,
locale and attribution road above, each held for Aerick with
no default pre-selected. Gated: publish, Console entry,
listing creation or change, experiment setup, variant
upload, custom listing creation, promo submission, graphic
or trailer upload, copy, category, tag, contact, website,
privacy URL or translation entry, version bump, signing and
device evidence, each its own exact gate. Version stays
1.1.7 (versionCode 9), READY, NOT BUMPED.
