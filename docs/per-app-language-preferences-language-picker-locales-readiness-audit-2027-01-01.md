# Per-app language preferences, Android 13 language picker and locales config readiness audit packet (Jan 1, 2027; Lane 4e8, 1.1.7 source, not published)

Scope: per-app language preferences whole as one family, the
Android 13 system language picker and App Languages settings
surface, automatic LocaleConfig generation against a manual
locale_config file (the handed locales_config spelling counted
beside the official locale_config spelling), android:localeConfig,
generateLocaleConfig, resources.properties and
unqualifiedResLocale, resourceConfigurations and locale filters,
AppCompatDelegate setApplicationLocales and
getApplicationLocales, LocaleListCompat forLanguageTags and
empty-list reset, framework LocaleManager on Android 13 and
higher, autoStoreLocales and AppLocalesMetadataHolderService
storage on Android 12 and lower, AppCompatActivity context
limits, BCP 47 language tags with script and region subtags,
supported-locale lists against actually translated strings,
values and values-locale resources, plurals and format
arguments, Expo supportedLocales and expo-localization
getLocales, an in-app picker in Settings, activity recreation
on locale change, RTL and layout direction, Finder doors,
deep links and spoken labels naming a language state, and the
privacy and Data Safety shape of a stored language choice,
measured in source before any dependency, Console, native,
manifest, config, translation, account, server, spend or
device claim. Shell (App.tsx, 15,346 bytes) and Rewards
untouched, flag-hidden and absent from every draft. Version
1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51
catalogued and 50 visible (Rewards flag-hidden). Prior check
exact: docs holds localization and RTL (Lane 4av, strings,
supportsRtl, layout direction, dates, numbers, currency and
plurals whole), settings preferences deep, display theme
typography font scaling motion, time date timezone calendar
clock, store listing experiments custom listings (Lane 4e3,
locale translation language country zero beside listing
neighbours), accessibility inclusive design, voice speech,
calendar contacts system intents (Lane 4d3), backup restore
data transfer, account data deletion export and privacy Data
Safety (Lane 4ai), but no prior packet takes the per-app
language preference mechanism itself whole, so this packet
takes that family and cross-references those lanes, never
redoing the Lane 4av string, RTL or formatting census. Every
Lane 4ah to 4e7 pick, allowBackup itself and the four
retention calls still pending, none pre-selected. Baseline
first, file-loss named exact: staging workspace/tmp/hub-4e7
stood at 241 files hash-matched file by file against the main
tree with zero clobbered or missing files restored, recovery
zip workspace/tmp/hub-4e7-recovery.zip at 279 entries,
6,109,736 bytes,
SHA-256 000f586ee370e2a32fc85dc395d8a3aa9a4fa9059a9e5f8e964b5ea4b85e808e,
and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4e7-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each
verified direct by count, size and digest before this packet.
Logic 2,312 PASS enumerated and rewards 31 plus 8
re-enumerated, typecheck clean, Hermes S1 to S101, Finder 51
catalogued and 50 visible, before this packet. Restore check
first in the exec-created writer, and restore-check, write
and verify ran as one act. No publish, Console entry,
dependency, config plugin, native, manifest, config,
translation, picker, locale list, storage, permission,
behavior, account, server, spend, signing, version bump or
device run in this lane. This packet audits readiness and
holds every move for Aerick, the supported-language list
first among them.

Official sources, read Jan 1, 2027: Android Developers,
Per-app language preferences,
https://developer.android.com/guide/topics/resources/app-languages
Android Developers Blog, Per-App Language Preferences Part 1,
https://android-developers.googleblog.com/2022/11/per-app-language-preferences-part-1.html
Expo, Localization guide,
https://github.com/expo/expo/blob/main/docs/pages/guides/localization.mdx
Re-read them against the actual build, the Play Console
project in hand and the device in hand before any language
call; the platform wording that day governs over this
packet, and no deadline, quota, limit or rule stands here
that a source above does not state. Platform facts used:
Android 13 introduces a centralized system-settings location
where users select a preferred language for each app, plus
LocaleManager setApplicationLocales and getApplicationLocales
APIs that sync with system settings, support split APKs and
support Auto Backup for app-level language settings; AndroidX
equivalents need AppCompat 1.6.0 or higher and on Android 12
and earlier work with the AppCompatActivity context, not the
application context. Automatic facts used: from Android
Studio Giraffe and AGP 8.1, generateLocaleConfig true in the
androidResources block, off by default, makes AGP generate
the LocaleConfig file from app and library res folders and
reference it in the final manifest; compileSdkVersion 33 or
higher is required; res/resources.properties sets
unqualifiedResLocale for the default locale, and AGP adds it
plus every values-* alternative locale. Manual facts used:
res/xml/locale_config.xml lists each supported locale
including the ultimate fallback in res/values/strings.xml,
the manifest points at it with android:localeConfig, and
omitting that attribute signals users should not set the app
language independently in system settings; users reach the
picker through Settings, System, Languages and Input, App
Languages, or Settings, Apps, the app, Language. Tag facts
used: language code from ISO 639-2, optional ISO 15924 script
and ISO 3166-1-alpha-2 or UN M.49 region, dash separated, as
in en-US and zh-Hans-MO. Gradle facts used:
resourceConfigurations naming the same languages keeps
library translations for unsupported languages out of the
APK. Picker facts used: an in-app picker should use the
public APIs instead of custom logic so system settings stay
in sync; LocaleListCompat.forLanguageTags builds the list,
AppCompatDelegate.setApplicationLocales is called on the main
thread and recreates the activity unless the app handles
locale configuration changes itself, and
getApplicationLocales reads the choice back. Storage facts
used: on Android 12 and lower, autoStoreLocales true with
android:enabled false on AppLocalesMetadataHolderService
lets AndroidX store the choice, at the cost of a blocking
main-thread read that can trip StrictMode diskRead and
diskWrite; omitting it or setting false means custom storage
provided before onCreate with gated calls, and a one-time
handoff into setApplicationLocales carries a pre-existing
choice across the Android 13 upgrade. Removal facts used:
dropping android:localeConfig without resetting through an
empty locale list strands users who cannot easily return to
the system default. Expo facts used: expo-localization
getLocales returns the ordered user locales with languageCode
and languageTag, its config plugin takes supportedLocales to
enable per-app language selection in system settings plus
supportsRTL and forcesRTL, and a translation runtime such as
i18n-js is a separate dependency choice.

## Census exact, twelve rows

Counting method exact, so every figure reproduces: code rows
count case-insensitive whole-word occurrences across App.tsx,
index.ts and src (47 files) unless a substring count is named;
config and native rows read app.json, eas.json, package.json,
the main AndroidManifest, strings.xml, styles.xml,
settings.gradle and both build.gradle files parsed or read
whole, plus the two Kotlin files; tree rows enumerate the
repo outside node_modules and build outputs. A zero means
the term stands nowhere in that read set, never a guess
about a Console or device state, because none was entered
this lane.

1. Package, version and settings substrate exact:
com.thenetwork.hub, 1.1.7, versionCode 9, five runtime
dependencies (expo ~58.1.4, expo-file-system, expo-status-bar,
react 19.3.0, react-native 0.88.2), no expo-localization,
i18n-js, i18next or react-i18next among them, eas production
autoIncrement true and submit production empty. HubSettings
carries confirmDestructive, largeText, reduceMotion,
showOnboarding and onboardingDone only, normalized field by
field from a device file; no language, locale or region field
stands in settings, save or profile shapes. The manifest
grants INTERNET and VIBRATE only, sets allowBackup true with
no backup rules, supportsRtl true, portrait, one exported
singleTask launcher activity whose configChanges names
keyboard, orientation, screenSize, screenLayout, uiMode,
smallestScreenSize and assetsPaths, never locale or
layoutDirection, so a locale change recreates the activity
by default. No per-app language substrate stands under any
of it.
2. Locales config absence exact: no res/xml folder stands in
the tree at all, and localeConfig, locales_config,
locale_config, LocaleConfig, generateLocaleConfig,
unqualifiedResLocale, resources.properties and
setOverrideLocaleConfig each count 0 in code, config and
manifest. The androidResources block in build.gradle carries
ignoreAssetsPattern only, generateLocaleConfig never set, so
the automatic road is off exactly as the platform default
leaves it, and compileSdk reads rootProject.ext indirection
with no numeric SDK value stated in the checked-in gradle
files read, so compileSdk 33 or higher is unproven from tree
alone. Omitting android:localeConfig signals no independent
app language in system settings; today the hub cannot appear
in App Languages with any language list at all.
3. Supported-locale declaration absence exact:
resourceConfigurations, resConfigs, localeFilters and
supportedLocales each count 0 everywhere, app.json carries
no plugins key and no expo-localization entry, and no
supported-locale array stands in config, gradle or code.
Library resources therefore ride unfiltered, and if automatic
generation were switched on today AGP would harvest locales
from library res folders, AppCompat theme resources among
them, advertising languages the hub itself never translated;
the declaration and the filter land together or not at all.
4. AppCompatDelegate and framework API absence exact:
AppCompatDelegate, setApplicationLocales,
getApplicationLocales, LocaleListCompat, forLanguageTags,
getEmptyLocaleList, toLanguageTag, LocaleManager,
getSystemLocales, setSystemLocales and
createConfigurationContext each count 0 in code and Kotlin.
MainActivity extends ReactActivity and MainApplication
extends Application; AppCompatActivity counts 0, while
styles.xml parents AppTheme on Theme.AppCompat.DayNight,
an AppCompat theme without an AppCompat activity, so the
Android 12 and lower backward-compatible road, which works
with the AppCompatActivity context and not the application
context, has no host activity proven in tree. No appcompat
dependency line stands in build.gradle either; whatever
AppCompat rides transitively is unpinned and unclaimed here.
5. AutoStoreLocales storage absence exact: autoStoreLocales
and AppLocalesMetadataHolderService each count 0, the
manifest declares no service element at all, and no custom
locale storage, pre-onCreate handoff or gated
setApplicationLocales call stands in either Kotlin file.
On Android 13 and higher the system would store a choice
and Auto Backup could carry it, which meets the pending
allowBackup call head on; on Android 12 and lower nothing
stores a choice today, and the blocking-read StrictMode cost
of autoStoreLocales is unmeasured because the road is
unbuilt. A stored language is a new retention and deletion
answer, never a silent side effect of a picker.
6. Language and translation absence exact, false positives
named: language, languages, translation, translations,
translate, i18n, l10n, picker, english, spanish, french,
german, portuguese, arabic, hindi, chinese, japanese,
korean, russian, italian, dutch and turkish each count 0
whole-word in code; locale counts 0 whole-word with 104
substring hits, every one toLocaleString 93,
toLocaleTimeString 2 or localeCompare 9, formatting calls
with no locale argument except en-US four times, deck points,
one Intl.DateTimeFormat, one live-data money label and the
points-per-ENET label, intl counts 1 as that single call.
No translation table, message catalog, formatMessage or
language name stands anywhere; the copy is hardcoded English
in components and logic, so a picker landed alone would
relabel nothing and a locale list landed alone would promise
languages no string answers in.
7. Strings and resources absence exact: strings.xml carries
one string, app_name The E Network, 73 bytes; res holds 13
folders, drawable and mipmap density buckets plus values,
with zero values-locale folders, no plurals resource, no
string-array and no donottranslate file. Plural counts 0
whole-word with 2 substring hits inside plural-shaped code
words, and count copy rides template ternaries of the
one-or-s form throughout the save, profile and game lines,
an English two-form rule no other language shares whole.
The ultimate fallback locale the manual config must name is
therefore undeclared, and every translated folder, plural
quantity set and positional format argument is unbuilt.
8. Formatting and tag standing exact: currency counts 7 as
USD fields and standing-not-currency copy with USD 11 hits,
timezone counts 1, calendar 23 and date 240 as board,
streak and briefing wording, format 3 as save-format
comments, number 1247 as the TypeScript type. No BCP 47 tag
beyond the four en-US literals stands in code, languageTag,
languageCode, regionCode, textDirection, getLocales and
getCalendars each count 0, and no Accept-Language or
EXTRA_LANGUAGE hand-off rides any outbound intent or link.
Dates, numbers and money therefore format by device default
or pinned en-US row by row, never by a picked app language,
and Lane 4av and the time-date packet own that census; this
lane names only that a language pick would have to move
every one of those rows together.
9. In-app picker and Settings absence exact: settings counts
72 and preference 2, the large-text and reduce-motion toggle
labels in More, preferences counts 0, system 39 and default
38 as system-setting and default-value wording. The Settings
card on More offers destructive confirmation, large text,
reduce motion and first-steps rows only; no language row,
picker surface, system-settings deep link, current-language
readback or follow-system reset stands in any screen, and
no spoken label names a chosen, system or fallback language
because no such state exists to speak. A picker is a picked
surface with its own labels, never a keyword accident.
10. Finder doors exact, false positives named: catalog 51
catalogued, 50 visible; settings and large text and text land
settings, calendar lands daily-checklist, date lands
insights, creator-studio, live-news and watchlist-board,
time lands minions, more lands about-version, channels,
emoji-pack, privacy-terms and settings, privacy lands
privacy-terms and device-perks and about and version land
about-version, while language, languages, locale, locales,
translation, translate, i18n, picker, preference,
preferences, system, default, english, spanish, french,
arabic, rtl, bidi, plural, currency, timezone, number,
format, intl, region, country, voice, speech and
accessibility land no door at all. The Finder serves the app
in hand; no language door is owed by default.
11. Deep links exact, language routes null: enetworkhub
language, languages, locale, locales, translation,
translate, i18n, picker, settings, preference, system,
english, spanish, rtl, currency, timezone, calendar, region,
country, app-languages and per-app-language each parse null,
while enetworkhub more resolves the More tab, home and
market resolve their tabs, and surface/settings resolves
its catalog id. No shared link can land a user in a language
picker that does not exist, and Rewards slugs stay gated
while the flag hides the tab, so no language route lands on
a hidden surface either.
12. Spoken labels, privacy and Data Safety exact:
accessibilityLabel occurs 278 times across App.tsx and src;
zero labels name a language, locale, picker, system-default
or fallback state, because no such state exists in the app
to speak. The standing copy names device-only storage,
live-board IP and header exposure, no account, no cloud
sync, no analytics upload and no advertising ID, analytics
counts 1 in that negation. A per-app language road adds a
stored choice on device, possible Auto Backup carriage of
that choice under the pending allowBackup call, possible
Accept-Language exposure on outbound links and possible
language analytics; each is a new collection, sharing,
retention and deletion answer owed in the same change set,
never old copy standing over it.

## Roads held apart, never one

System picker declaration, automatic LocaleConfig
generation, manual locale_config, in-app picker,
AppCompatDelegate backward compatibility, framework
LocaleManager, autoStoreLocales storage, custom storage,
Expo supportedLocales, device-locale reading through
getLocales, a translation runtime, translated resources and
RTL layout are thirteen roads with thirteen evidence shapes;
picking one picks none of the others. Declaring locales
without translations advertises empty languages. Translating
without declaring hides the work from system settings. An
in-app picker without the public APIs drifts from system
settings. Android 13 storage without the Android 12 road
strands older devices, and the backward road without an
AppCompatActivity host is unproven in this tree. Rewards
stays flag-hidden and absent from every draft, and no
language state may gate the local save, the hand-carried
code or the offline boards without a named pick.

## Risk rows exact, ten

1. Declared but untranslated: locale list published for
languages no string answers in, picker offering English
under every name.
2. Library locale harvest: generateLocaleConfig switched on
with no resourceConfigurations filter, AppCompat and library
locales advertised as hub languages.
3. Fallback omitted: manual config missing the ultimate
fallback locale from values/strings.xml, system list and
resource resolution disagreeing.
4. Tag shape drift: language, script and region subtags
formed wrong, zh-Hans against zh-Hant or a region riding
where a script belongs, entries filtered or mismatched.
5. Picker without public APIs: custom in-app logic storing
its own choice while system settings show another, two
truths for one preference.
6. Backward road unhosted: AppCompatDelegate calls landed
while MainActivity stays ReactActivity, Android 12 and lower
silently unserved or crashing on context.
7. Storage surprise: autoStoreLocales blocking read tripping
StrictMode and startup cost, or custom storage read after
onCreate and the first frame in the wrong language.
8. Recreation loss: setApplicationLocales recreating the
activity mid-game or mid-form, configChanges naming no
locale, unsaved state and scroll anchors dropped.
9. Removal stranding: localeConfig dropped in a later
release with no empty-list reset, users locked out of the
system default they cannot re-pick.
10. Privacy drift: stored choice, Auto Backup carriage or
Accept-Language exposure riding the picker while device-only
copy and Lane 4ai Data Safety answers never named them.

## Language checks exact, ten, none run this lane

1. Supported list readback only if picked: every declared
tag named exact with script and region subtags, fallback
locale first-class, each tag matched to translated resources
actually in the build.
2. Declaration proof: automatic generation or manual
locale_config read back in the merged manifest,
android:localeConfig present, resources.properties
unqualifiedResLocale exact, compileSdk 33 or higher proven
from the built variant, resourceConfigurations filtering
library locales out.
3. System picker proof on Android 13 and higher: app appears
in App Languages and in Apps language settings, every
declared language selectable, follow-system reset present.
4. In-app picker proof only if picked: picker choice and
system settings agree both directions, current language
spoken exact, reset to system default reachable.
5. Backward proof on Android 12 and lower: AppCompatActivity
host or named alternative, autoStoreLocales or custom
storage read before first frame, StrictMode and startup
cost measured, choice surviving relaunch.
6. Translation proof per language: strings, plurals quantity
sets, positional arguments, dates, numbers, currency and
count copy read exact, no raw keys, no English fallback
wearing a translated label.
7. Recreation proof: language switch cold and warm, game,
form, scroll anchor and save state intact across activity
recreation, Rewards absent throughout.
8. RTL proof only if an RTL language is picked: layout
direction, alignment, directional icons, bidi text and
spoken order read exact on the rebuilt build.
9. Removal and migration proof: pre-existing choice handed
into setApplicationLocales on Android 13 upgrade, locale
removal resetting to system default, no stranded language.
10. Finder deep link and spoken label proof on the rebuilt
build, language states spoken exact or absent exact, Data
Safety re-read against the stored choice and any header
exposure.

## Evidence log exact, twelve rows, all empty

1. Supported language list and fallback readback:
2. LocaleConfig merged manifest read:
3. Resource filter and library locale proof:
4. System picker appearance Android 13 proof:
5. In-app picker and system agreement proof:
6. Android 12 storage and host activity proof:
7. Translation plurals and format proof per language:
8. Recreation state survival proof:
9. RTL layout proof if picked:
10. Migration removal and reset proof:
11. Data Safety and retention re-read:
12. Finder deep link and spoken label proof:

## Copyable pick lines held, twenty-two, none pre-selected

Road scope: [no per-app language stands / system picker held / in-app picker held / full family held]
Language list: [none / named tags held / fallback only held / held]
Fallback locale: [undeclared stands / en-US held / other held / held]
Declaration road: [none / automatic held / manual locale_config held / held]
Resource filter: [none / resourceConfigurations held / localeFilters held / held]
Expo road: [none / expo-localization held / supportedLocales held / held]
Translation runtime: [none / i18n-js held / i18next held / held]
Strings road: [hardcoded stands / values folders held / catalog held / held]
Plurals road: [ternary stands / plurals resource held / runtime held / held]
Picker surface: [none / Settings row held / system link held / held]
Picker API: [none / AppCompatDelegate held / LocaleManager held / held]
Backward road: [Android 13 only held / AppCompat held / held]
Host activity: [ReactActivity stands / AppCompatActivity held / held]
Storage road: [system stands / autoStoreLocales held / custom held / held]
Backup carriage: [allowBackup pending stands / language in backup held / held]
Reset road: [none / empty-list reset held / follow-system row held / held]
Recreation stance: [recreate stands / handle locale change held / held]
RTL road: [supportsRtl stands / RTL language held / held]
Formatting road: [device default stands / picked language held / held]
Header road: [none / Accept-Language held / EXTRA_LANGUAGE held / held]
Privacy set: [Data Safety re-answer held / retention deletion held / held]
Finder door: [no door stands / language door held / held]

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten
checks, twelve empty evidence rows, twenty-two pick lines,
Hermes S102, bundle and next-cut lines at zero bundle
bytes, twelve logic guards, baseline 2,312 and rewards 31
plus 8 verified against the 241-file staging, the
279-entry recovery zip and the ci-verify copy at the same
digest before the packet. Proposed: every language list,
declaration, filter, Expo, runtime, strings, plurals,
picker, API, backward, storage, backup, reset, recreation,
RTL, formatting, header and privacy road above, each held
for Aerick with no default pre-selected. Gated: publish,
Console entry, dependency, config plugin, native, manifest,
config, translation, picker, locale list, storage, copy,
Data Safety entry, version bump, signing and device
evidence, each its own exact gate. Version stays 1.1.7
(versionCode 9), READY, NOT BUMPED.
