# Localization and RTL readiness audit packet (Jan 1, 2027; Lane 4av, 1.1.7 source, not published)

Scope: the language stands measured before any language claim
does, code strings, locales config, supportsRtl, layout
direction, text alignment, icons, dates, numbers, currency and
plural shapes, every row tied to a file read this lane or an
official source read this lane, nothing invented and no locale
claimed. Shell (App.tsx, 15,346 bytes) and Rewards modules
untouched; Rewards stays flag-hidden and absent from every
draft. Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED.
Catalog stands 51 catalogued and 50 visible, live short still
118. Pending picks stand exactly as filed: Lane 4ah short
description, Lane 4ai privacy hosting, Lane 4aj target
audience, Lane 4al store graphics, Lane 4an What's New and
tester list, Lane 4ao account facts and recruit target, Lane
4ap countries, ladder, halt count, managed publishing, log
owner and feedback channel, Lane 4aq watch cadence, amber
lines, daily check owner, reply holder, support email, timing
and approval rule, Lane 4ar notice owner, cadence, buffers,
evidence host and account holder, Lane 4as platform picks,
Lane 4at signing picks, Lane 4au posture picks, allowBackup,
and the four Lane 4am retention calls undecided with no
default pre-filled. No publish, Play Console entry, account,
spend, APK or AAB build claim, device run claim, WebP swap,
rewards decision, copy change, retention enactment,
allowBackup flip, signing move, version bump or layout change
in this lane. No string, config, manifest or style value
changed this lane; this packet audits readiness and holds
every move for Aerick.

Official sources, read Jan 1, 2027: Expo, Localization guide,
https://github.com/expo/expo/blob/main/docs/pages/guides/localization.mdx
React Native, I18nManager,
https://reactnative.dev/docs/0.86/i18nmanager
React Native, Right-to-Left Layout Support For React Native
Apps,
https://reactnative.dev/blog/2016/08/19/right-to-left-support-for-react-native-apps.html
Google Play Console Help, Translate and localise your app,
https://support.google.com/googleplay/android-developer/answer/9844778?hl=en-GB&ref_topic=7071529
Android Developers, UI and content for billions,
https://developer.android.com/docs/quality-guidelines/build-for-billions/ui
Android Developers, BidiFormatter,
https://developer.Android.Com/reference/android/text/BidiFormatter.html
Re-read them against the actual build and the device in hand
before any language call; the platform wording that day
governs over this packet, and no deadline, turnaround or rule
stands here that a source above does not state.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: the tree
is App.tsx plus src, 46 files in all, 11 component files and
35 logic files. A spaced string is a quoted or template
literal of at least three characters holding a space and a
letter, counted by pattern this lane; it is a floor proxy for
hardcoded copy, never a translation unit count, because one
template can carry a whole sentence with values riding inside
and one word labels fall under the floor.

| # | Surface | Value exact | Evidence read Jan 1, 2027 | Standing |
| --- | --- | --- | --- | --- |
| 1 | Package and version | com.thenetwork.hub, 1.1.7, versionCode 9, Expo SDK 58 line, React Native 0.88.2 | app.json, package.json | Built, READY NOT BUMPED |
| 2 | Locales config | No locales key, no plugins key, no supportedLocales anywhere in app.json; no expo-localization, i18n-js, i18next, Lingui or react-native-localize in package.json dependencies, five runtime deps in all | app.json, package.json search this lane | Built absent; no locale declared to either system |
| 3 | Native strings | strings.xml holds one string, app_name The E Network; res holds values only, no values language folder, no layout-ldrtl, no drawable language folder | android/app/src/main/res listing, strings.xml | Built English only at native layer |
| 4 | supportsRtl | Manifest application carries android:supportsRtl true beside allowBackup true; no allowRTL, forceRTL or I18nManager call anywhere in App.tsx, src or native source | AndroidManifest.xml, code search this lane | Built declared; direction follows device today |
| 5 | Hardcoded copy floor | 1,569 spaced strings in the 11 component files, 3,048 in 33 of the 35 logic files, 4,617 in all; 179 JSX text nodes; 277 accessibilityLabel sites; 58 placeholder sites; 268 Text components | Pattern count this lane, table below | Built hardcoded English; no catalog, no keys |
| 6 | Layout direction | flexDirection row 11, row-reverse 0, column named 0; marginLeft and marginRight 0; paddingLeft 2, paddingRight 3; marginStart, marginEnd, paddingStart, paddingEnd, start and end style props all 0; writingDirection and direction props 0 | Code search this lane | Built mostly direction neutral, five physical pads named below |
| 7 | Text alignment | textAlign right 2, center 1, left 0, auto 0; every other Text rides the unset default | Code search this lane | Built unset almost everywhere; unset reads physical left both ways |
| 8 | Absolute sides and icons | Six symmetric absolute crowns and rings at left 0 right 0; one asymmetric emblemDot at right 2; shadowOffset width 0 at all 7 sites; scaleX 0; tab bar text only, no tab icons; no directional arrow glyph anywhere, change marks are up, down and square | src/design/components.tsx, LivePanels, scrollAnchors, liveData formatChange | Built near mirror safe; emblem dot and hero art named below |
| 9 | Dates and times | One Intl.DateTimeFormat pinned en-US for the America/New_York briefing clock; two toLocaleTimeString calls with no locale argument in E School trip rows; 49 toISOString sites; ISO date slices and Monday week keys in progression, multiverse, commandDeck and saveTransfer; briefing labels hand built with AM, PM and ET | Code search this lane | Built mixed; storage shapes stable, display shapes English |
| 10 | Numbers | toLocaleString 93 sites, three pinned en-US and ninety riding the device locale; toFixed 67 sites; percent signs hand placed; no Intl.NumberFormat, PluralRules, ListFormat or RelativeTimeFormat anywhere | Code search this lane | Built mixed; grouping follows device, decimals hand fixed |
| 11 | Currency | formatUsd in commerce and formatPriceUsd in liveData hand place the dollar sign; 31 dollar template sites across 8 files; currency literal USD in order records; no Intl currency formatting anywhere | src/commerce.ts, src/liveData.ts, code search | Built USD only, sign position hand fixed |
| 12 | Plural shapes | 96 sites of the English s suffix ternary and 2 of the es suffix; no plural catalog, no PluralRules, counts ride inside whole English sentences | Code search this lane | Built English two form only |

## Requirement rows exact, eight

1. Direction today, the headline: Expo SDK 58 enables RTL
support by default and layout direction follows React Native
I18nManager; the app renders RTL when the device is set to an
RTL language such as Arabic or Hebrew, and LTR otherwise.
React Native reads Android RTL true when the user preferred
language is an RTL language and the manifest defines
supportsRtl true on the application element. This tree meets
both halves, SDK 58 line and supportsRtl true, with no
allowRTL or forceRTL call holding it back, so on an Arabic or
Hebrew device today the rows, tab bar and chip wraps mirror
while every word stays English. That half mirrored standing
is built behavior, not a proposal, and no device run this
lane proves how it lands screen by screen.
2. Text alignment trap exact: React Native textAlign takes no
start or end value; left works as start and right works as
end, but the unset default signifies the actual left, aligned
left on LTR and RTL alike. Expo names the road as one shared
Text component carrying textAlign left. This tree sets
textAlign at three sites only, right twice on the shared and
Rewards row value and center once on the emoji name, so the
other 265 Text components keep physical left alignment inside
a mirrored layout until a shared Text road lands by pick.
3. Start and end road: on LTR locales start and end read as
left and right, on RTL locales as right and left, and flex
values such as justifyContent and alignItems change behavior
as required with no manual View restyle. This tree already
rides that road by accident of style, eleven row layouts, no
physical margins, symmetric crowns, zero width shadow
offsets; the five physical pads, paddingRight on quoteName
and both rowLeft styles, paddingLeft on both rowRight
styles, stay physical under mirroring and are the exact
conversion list if a start and end lane is picked. The Row
prop names left and right are copy slots, not style sides,
and renaming them is cosmetic until a catalog lane lands.
4. Icons and art: React Native does not flip a source image;
directional icons need an isRTL read and a scaleX flip or a
swapped asset, and allowRTL and forceRTL changes take effect
on the next application start and persist across restarts,
with forceRTL named for development and testing, never a
production posture. This tree carries no directional arrow,
no tab icon and no scaleX; the emblem dot at right 2, the
hero art crop, the emoji pack images and the sparkline bars
are the whole mirror review list, and none is claimed
flipped or unflipped by design until the device checks below
read them.
5. Strings road: Expo reads the device language through
expo-localization getLocales, translates through a library
such as i18n-js with key value catalogs and fallback, and
declares supportedLocales on the config plugin so per-app
language selection appears in system settings; app metadata
such as display name rides the locales files in app config.
Android guidance names the same shape from the native side,
spacing, order, emphasis and wording variations allowed for,
date, time and units shown by phone settings, and Play
names UI strings, store listing and in-app products as the
three translation surfaces. This tree stands at zero on
every leg, no library, no catalog, no supportedLocales, no
locales files, one native string, so the first language lane
is a build, never a config flip.
6. Dates, numbers, currency and plural road: Expo names the
standard Intl APIs for lists, dates, numbers, monetary
amounts, units and plural forms under Hermes, with the
default locale string reading the device locale, and names
expo-localization as the source for current locale units,
currencies and measurement systems, which Intl alone cannot
report. This tree hand builds AM and PM briefing labels,
slices ISO dates for display, hand places the dollar sign
and percent sign, pins en-US at four sites and rides the
device locale at ninety number sites, and pluralizes with
the English s suffix at 96 sites; every one of those shapes
is a named conversion row, and storage shapes such as day
keys, week keys and order ids stay byte stable under any
display conversion.
7. Play surfaces exact: Play Console takes own translations
for store listing and in-app products through Manage
translations, localized graphic assets ride per language and
fall back to the default language graphics when absent, free
machine translation covers ten named languages and is not
reviewed by humans, paid human translation is a spend with
its own order flow, automated store listing translation
covers untranslated languages with Armenian, Raeto-romance,
Tagalog and Zulu named unavailable, and Gemini app strings
translation reads strings.xml from the bundle, overrides
existing translations for selected languages, and warns that
RTL languages need an RTL-ready app with layout adjustments
and thorough testing. This tree has one native string for
Gemini to read and 4,617 spaced strings it cannot see, so
app strings translation through Play alone would translate
the app name and strand the interface; no Console entry,
order or opt-in stands in this lane.
8. Bidi and mixed direction: Android BidiFormatter wraps
opposite direction text so brand names, urls and values ride
inside a translated sentence without garbling, and urls read
always LTR. This tree mixes brand names, hashtags, wallet
addresses, urls, token symbols and numbers inside English
sentences at hundreds of sites; under a translated catalog
each dynamic value needs a wrapping decision, and addresses,
codes and symbols stay untranslated and unmirrored by rule,
never by luck.

## File and component census exact

Spaced strings by the method above; JSX text, spoken label
and Text counts ride beside so the conversion weight reads
per surface. Rewards counts stand flag-hidden and unshipped
in the Play-default build.

| Surface | File bytes | Spaced strings | JSX text | Spoken labels | Text | Direction note exact |
| --- | --- | --- | --- | --- | --- | --- |
| Home shell | App.tsx 15,346 | 35 | 13 | 1 | 16 | Tab bar row mirrors, tab words English, no tab icons |
| LivePanels | 18,083 | 11 | 13 | 5 | 14 | Quote head row space-between, quoteName paddingRight physical |
| Ideas | 2,633 | 8 | 5 | 3 | 6 | Single column, text hero |
| Watchlist | 8,997 | 38 | 6 | 8 | 9 | Board rows, dollar templates, dated snapshot copy |
| E School | 293,659 | 1,287 | 107 | 217 | 150 | Heaviest surface by far, trip time locale free, fields and readiness sentences English |
| Pro | 9,801 | 37 | 7 | 11 | 11 | Catalog and cart copy, USD shapes from commerce |
| More | 12,809 | 41 | 5 | 11 | 19 | Emoji grid center aligned names, privacy and legal copy |
| Rewards flag-hidden | 21,465 | 74 | 11 | 3 | 25 | Chip row wraps, rowRight textAlign right, absent unless flag true |
| Shared primitives | 13,573 | 37 | 3 | 12 | 6 | Row, Btn, tabBar and btnRow definitions every screen rides |
| Design components | 13,140 | 1 | 2 | 6 | 12 | Hero, emblem dot right 2, sparkline row, live badge flex-start |
| Scroll anchors | 11,678 | 0 | 7 | 0 | 0 | Symmetric ring, spoken landing copy in logic neighbours |

Logic weight exact, the sentences behind the screens:
progression 579 spaced strings, multiverse 414, esc 331,
commandDeck 319, galactic 250, dapps 108, emojiPack 88,
erainbow 82, liveData 69, pvp 66, rewards 66, commerce 59,
saveTransfer 59, profiles 55, coach 50, rewardsProviders 48,
watchlist 45, publicReadiness 43, investmentInsights 39,
rewardsClient 36, claimables 34, navigation 33, enet 32,
perks 29, publicCopy 28, rewardsAuth 27, inputReadiness 25,
heartbeat 11, aiGuardrails 9, anchors 6, storage 4, session
3, tokens 1, and two logic files at zero. Readiness and
spoken label sentences are whole English constructions with
values inside, so a catalog lane converts sentence shapes,
never word swaps, and the guard-pinned exact strings across
the logic suite re-pin in the same change set or not at all.

## Risk rows exact, ten

| # | Risk | Evidence | Fix road |
| --- | --- | --- | --- |
| 1 | Half mirrored English on RTL devices today | SDK 58 RTL default, supportsRtl true, zero translated strings | Proposed: posture pick below, keep mirror, opt out supportsRTL false, or hold; device proof first |
| 2 | Text pinned physical left inside mirrored rows | textAlign set at 3 of 268 Text sites, unset reads actual left | Proposed: shared Text with textAlign left road, held below |
| 3 | Five physical pads unbalance mirrored rows | paddingRight 3 and paddingLeft 2 named in census row 6 | Proposed: paddingStart and paddingEnd conversion lane, held |
| 4 | Catalog conversion breaks guard-pinned sentences | 4,617 spaced strings, readiness sentences whole built | Proposed: catalog lane with guard re-pin in one change set |
| 5 | Play Gemini translates app name only, strands interface | strings.xml one string, interface strings in JS | Built clean: no opt-in stands; strings road pick held below |
| 6 | Dates and times read English shapes on every locale | AM PM ET hand built, ISO slices displayed, en-US pinned clock | Proposed: Intl display lane, storage shapes untouched |
| 7 | Currency and percent signs hand placed | Dollar templates 31 sites, no Intl currency anywhere | Proposed: Intl currency and percent lane, USD truth kept |
| 8 | English plural suffix fails richer plural systems | s suffix 96 sites, es suffix 2, no PluralRules | Proposed: plural catalog shapes per language pick |
| 9 | Brand, address and symbol values garble inside RTL sentences | Mixed values inside English sentences at hundreds of sites | Proposed: bidi wrapping rule in catalog lane, values untranslated |
| 10 | Store listing localized while app stays English, or reverse | Play surfaces separate, live short still 118, no translation entered | Gated: listing and app language picks land together or named apart |

## Device and CI checks exact, ten, none run this lane

Run on the rebuilt build only, never the stale APK; a check
not run proves nothing, and every frame names device, device
language, layout direction read, orientation and build
version exact.
1. Arabic device language pass: Home, Ideas, Watchlist, E
School, Pro and More read exact, tab order mirrored or not
named per frame, Rewards tab absent, no clipped card, button
or field.
2. Hebrew device language pass: same six tabs, row value
alignment read against the unset textAlign truth, quote head
and Row pads read exact.
3. Long language pass with a verbose LTR language set on
device: tab words, buttons and readiness sentences wrap or
clip named exact, emoji grid and chip rows read exact.
4. Number and date pass: points, prices, percents, briefing
labels, trip times and snapshot ages read exact against the
device locale, en-US pinned sites named where they differ.
5. Input pass: Finder search, save fields and address fields
typed in RTL and LTR scripts, placeholder alignment, cursor
side and spoken labels read exact, typed text counted never
echoed as built.
6. TalkBack pass in an RTL language: swipe order, spoken
labels and landing focus read exact, English spoken copy
named as standing, no translation claimed.
7. Per-app language settings read: system settings app
language page read exact with no supportedLocales declared,
standing recorded before any declaration lane.
8. CI source grep gate: supportsRtl true once, locales and
plugins absent in app.json, expo-localization absent in
package.json, spaced string floor and physical pad counts
match this census until a language lane lands, catalog 51
and 50.
9. Screenshot frames for the store packet: RTL mirrored
frames captured on the rebuilt build only if Aerick picks an
RTL claim, stale 1.1.0 root shots never upload, framing pick
from Lane 4al still held.
10. Hermes S43 on the rebuilt build: RTL landings, alignment
standing and Rewards absence read exact; frame columns stay
blank until the device run fills them.

## Evidence log exact, twelve rows, all empty

| # | Evidence | Date | Read back exact | Standing |
| --- | --- | --- | --- | --- |
| 1 | Arabic device language six tab frames |  |  | Empty |
| 2 | Hebrew device language row alignment read |  |  | Empty |
| 3 | Verbose LTR wrap and clip read |  |  | Empty |
| 4 | Number date currency device locale read |  |  | Empty |
| 5 | RTL and LTR input field pass |  |  | Empty |
| 6 | TalkBack RTL swipe and spoken read |  |  | Empty |
| 7 | Per-app language settings standing read |  |  | Empty |
| 8 | CI grep gate census match read |  |  | Empty |
| 9 | RTL store frames captured if claimed |  |  | Empty |
| 10 | Emblem hero sparkline mirror review read |  |  | Empty |
| 11 | Hermes S43 columns filled |  |  | Empty |
| 12 | Language posture pick landed in one change set |  |  | Empty |

## Copyable pick lines held, sixteen, none pre-selected

Posture: [AERICK: English only with mirror as built, English only opt out RTL, first language lane, or hold]
First languages: [AERICK: exact language list, store listing only, app only, both, or hold]
Catalog road: [AERICK: i18n-js, i18next, Lingui, hand catalog, or hold]
Locale read: [AERICK: expo-localization getLocales, Intl default only, both, or hold]
Declared locales: [AERICK: supportedLocales exact list, none declared, or hold]
Native name: [AERICK: locales files per language, app_name English everywhere, or hold]
Shared Text: [AERICK: textAlign left shared component, per site, unset as built, or hold]
Physical pads: [AERICK: paddingStart and paddingEnd conversion, keep physical, or hold]
Icons art: [AERICK: emblem dot flips, stays, hero review exact, or hold]
Dates times: [AERICK: Intl display lane, English shapes kept, ET labels kept exact, or hold]
Numbers currency: [AERICK: Intl number currency percent lane, hand shapes kept, or hold]
Plurals: [AERICK: plural catalog shapes, English suffix kept, or hold]
Bidi values: [AERICK: wrap dynamic values, isolate addresses and symbols, or hold]
Play translation: [AERICK: own translations, free machine, paid human, Gemini strings, none, or hold]
Evidence owner: [AERICK: Aerick runs device checks, Verdaura logs frames exact, or hold]
Promotion: [AERICK: language packet gates upload, advisory only, or hold]

## Built, proposed, gated

Built: this packet, twelve guards, README top section,
checklist built and decide entries, bundle audit zero bundle
bytes with C1 to C5 uncut, next-cuts note, Hermes S43.
Proposed: shared Text alignment, start and end pads, catalog
and locale read lanes, Intl date number currency and plural
lanes, bidi wrapping rule, each held above for Aerick.
Gated: supportsRTL opt-out, supportedLocales declaration,
locales files, dependency install, string conversion, layout
move, device and emulator runs, screenshot capture, Play
Console translation entry or order, every pick line, publish.
Version stays 1.1.7 (versionCode 9), READY, NOT BUMPED,
catalog 51 catalogued and 50 visible, live short still 118.
