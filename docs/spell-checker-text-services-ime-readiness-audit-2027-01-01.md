# Spell checker, text services and IME readiness audit packet (Jan 1, 2027; Lane 4f9, 1.1.7 source, not published)

Scope: spell checker, text services and input method editor readiness
whole as one provider family, the hub as a SpellCheckerService with
BIND_TEXT_SERVICE, a TextServicesManager client asking a system spell
checker for suggestions, spell suggestions and sentence suggestions,
autocorrect and autocapitalize TextInput props exact, keyboard type
standing, the hub as an InputMethodService custom keyboard with
BIND_INPUT_METHOD, autofill distinguished from spell and keyboard,
translation and grammar distinguished from both, and framework React
Native and Expo defaults read direct in installed source, measured in
source before any dependency, manifest, service, layout, behavior,
account, server, spend or device claim. Shell (App.tsx, 15,346 bytes)
and Rewards untouched, flag-hidden and absent from every draft.
Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51
catalogued and 50 visible (Rewards flag-hidden). Prior check exact:
docs holds clipboard text selection input keyboard forms (Lane 4bx),
drag drop stylus pointer input (Lane 4f4, S108), per-app language
preferences locales (Lane 4f8 neighbour family at Lane 4e8, S102),
home screen launcher wallpaper (Lane 4f8, S112) and the emoji pack
E Keyboard future gate in src/emojiPack.ts, but no prior packet takes
the hub as spell checker provider, text services client or IME
provider whole, so this packet takes that family and cross-references
those lanes, never redoing the clipboard census, the field standing
census or the language picker census. Every Lane 4ah to 4f8 pick,
allowBackup itself and the four retention calls still pending, none
pre-selected. Baseline first, file-loss named exact: staging
workspace/tmp/hub-4f8 stood at 252 files hash-matched file by file
against the recovery zip with zero clobbered or missing files in
staging, recovery zip workspace/tmp/hub-4f8-recovery.zip at 290
entries (252 files, 38 directories), 6,263,732 bytes, SHA-256
a1accf3013d78dc4ef98d6c522276a4ac3154be28b9c0bc31833c86f30804800,
testzip clean, and the ci-verify copy
workspace/e-network-hub-ci-verify/hub-4f8-recovery-2027-01-01.zip
matched at the same size, entry count and digest, each verified
direct by count, size and digest before this packet; the main tree
stood one lane behind at Lane 4f7, so restore copied the seven
differing or missing Lane 4f8 files into the main tree first.
Logic 2,444 PASS enumerated and rewards 31 plus 8 re-enumerated,
typecheck clean, Hermes S1 to S112, Finder 51 catalogued and 50
visible, App.tsx 15,346 bytes, before this packet. Restore check
first in the exec-created writer, and restore-check, write and verify
ran as one act. No publish, Console entry, dependency, manifest,
service, permission, layout, behavior, account, server, spend,
signing, version bump or device run in this lane. This packet audits
readiness and holds every move for Aerick, the absent spell service
and the named E Keyboard gate first among them.

Official sources, read Jan 1, 2027: Android Developers,
SpellCheckerService API reference,
https://developer.android.com/reference/android/service/textservice/SpellCheckerService
Android Developers, build autofill services guide,
https://developer.android.com/identity/autofill/autofill-services
Android Developers, integrate autofill with IMEs and autofill
services, https://developer.android.com/identity/autofill/ime-autofill
Android Developers, keyboard input guide as cited by the Lane 4bx
input packet,
https://developer.android.com/develop/ui/views/touch-and-input/keyboard-input
React Native, TextInput reference, https://reactnative.dev/docs/textinput.html
Re-read them against the actual build, the Play Console project in
hand and the device in hand before any spell, text service or IME
call; the platform wording that day governs over this packet, and no
deadline, quota, limit or rule stands here that a source above does
not state. Spell facts used: SpellCheckerService is the abstract
base class for a spell checker, combining a service to the system
with the spell checker interface, createSession returns a Session,
and Session onGetSuggestions receives TextInfo and returns
SuggestionsInfo; a provider service is declared in the manifest with
the BIND_TEXT_SERVICE permission so only the system binds to it,
with res/xml spell checker metadata naming its subtypes and an
optional settings activity. Text services facts used: a client asks
TextServicesManager, reached through TEXT_SERVICES_MANAGER_SERVICE,
for a SpellCheckerSession and sends text for word or sentence
suggestions; asking the system checker and being the system checker
are opposite roads. IME facts used: an input method editor is a
service extending InputMethodService, declared with
BIND_INPUT_METHOD, the android.view.InputMethod intent filter and
res/xml input-method metadata with subtypes; it draws the input view
and candidates view, receives EditorInfo for the focused field and
sends text through InputConnection, and the user must enable and
select it in system settings before it types anywhere. Autofill
facts used: an autofill service extends AutofillService, declares
BIND_AUTOFILL_SERVICE and the android.service.autofill.AutofillService
action, and fills other apps views with stored user data after the
user enables it; from Android 11 an IME can also show inline autofill
suggestions, which makes IME and autofill neighbours, never the same
service. TextInput facts used: autoCorrect false disables
auto-correct against a true default, autoCapitalize defaults to
sentences with none, words and characters as the other roads,
keyboardType chooses which keyboard opens, and spellCheck is an iOS
prop for spell-check style whose default is inherited from
autoCorrect, so no spellCheck prop road exists on Android in this
framework. None of these facts makes a search suggestion chip, a
magic spell keyword or an emoji sticker a spell checker, a text
service or a keyboard.

## Census exact, twelve rows
1. SDK and manifest standing: derived compileSdk 37, targetSdk 36,
minSdk 24 from the React Native version catalog read direct, manifest
INTERNET and VIBRATE only as granted permissions with legacy storage
tools:node remove rows standing, four expo updates meta-data,
allowBackup true standing undecided, singleTask MainActivity
exported true, portrait screenOrientation, windowSoftInputMode
adjustResize exactly once, configChanges keyboard keyboardHidden
orientation screenSize screenLayout uiMode smallestScreenSize
assetsPaths, no service element at all and no res/xml folder at all.
2. Spell checker provider absence exact: SpellCheckerService 0,
BIND_TEXT_SERVICE 0, android.service.textservice 0, createSession 0
and spell checker metadata 0 in JavaScript, native Kotlin, manifest
and resources; the hub cannot be chosen as the system spell checker,
holds no dictionary, no subtype, no settings activity and no session
that another app could ask, and spell in copy is a magic keyword and
spelled-out units only, false positives exact.
3. Text services client absence exact: TextServicesManager 0,
TEXT_SERVICES_MANAGER_SERVICE 0, SpellCheckerSession 0,
newSpellCheckerSession 0, SuggestionsInfo 0, SentenceSuggestionsInfo
0, TextInfo 0 and SuggestionSpan 0 everywhere counted; no field asks
the system checker for a word or sentence suggestion, no red
underline road is wired by hub code, and whatever underline a device
shows is the user keyboard and system checker acting on their own,
unmeasured and unclaimed.
4. Spell suggestions distinction held: suggestion wording in code is
Finder, card search and emoji search suggestion chips verified
against local search, 19 suggestion hits counted apart as false
positives; a chip that fills a search box is not a SuggestionsInfo,
carries no locale, no confidence and no correction, and no copy may
call local search help spell checking.
5. Autocorrect and autocapitalize props exact: 25 TextInput sites,
E School 20, Watchlist 3, More emoji search 1 and shared Surface
Finder 1, autoCorrect false exactly 3 and autoCapitalize none
exactly 3, the same three search fields both times, returnKeyType
search exactly 3 on those fields, multiline exactly 4, and the other
22 fields set neither prop, so platform defaults can correct and
capitalize alliance and profile names, coach and insights questions,
drop and sponsor text, pasted codes and the two public 0x addresses
alike, with no field-level distinction between prose that wants help
and code that wants none, exactly as Lane 4bx measured and not
re-opened here beyond this provider boundary.
6. Keyboard type standing exact: keyboardType numeric exactly 10,
Watchlist grading prices 3 and E School swap, drop supply, drop
price, royalty, sponsor pool, quest count and ENET points 7, the
other 15 fields ride the default keyboard, and decimal-pad,
number-pad, email-address, phone-pad, url and visible-password all
stand at 0, so float-parsing money fields still open a numeric pad
with no decimal road named in code and no field asks for a keyboard
the hub itself provides.
7. IME provider absence exact: InputMethodService 0,
AbstractInputMethodService 0, BIND_INPUT_METHOD 0,
android.view.InputMethod 0, InputMethodManager 0 in hub code,
EditorInfo 0, InputConnection 0, imeOptions 0 and input-method
metadata 0, with no service element and no res/xml to declare one;
the hub cannot be enabled or selected as a keyboard, draws no input
view or candidates view, and Keyboard in hub code is Keyboard.dismiss
in the Finder only, a client telling the user keyboard to close,
never a keyboard of its own.
8. Custom keyboard and E Keyboard standing: custom keyboard wording
0 and no keyboard layout, key, subtype, voice typing, handwriting or
emoji input view exists; src/emojiPack.ts names the E Keyboard
input-method build a named future gate, never a present feature, and
its copy says no E Keyboard is installed by this app yet, so the 16
emoji sticker designs ride share and Discord codes only and any
keyboard claim today would be false in the hub own words.
9. Autofill distinction held: AutofillService 0,
BIND_AUTOFILL_SERVICE 0, android.service.autofill 0, autoComplete 0,
textContentType 0, importantForAutofill 0, secureTextEntry 0 and
inline autofill suggestion code 0; no password, login, email or
payment field exists to fill, the hub neither fills other apps nor
asks a password manager to fill its own fields, and autofill stays
covered by its own boundary, never borrowed as evidence for spell
or IME readiness.
10. Translation and grammar distinction held: translation 0,
translate 0, Translator 0, grammar 0, proofread 0, writingTools 0,
TextClassificationManager 0, TextClassifier 0, smartReply 0,
UserDictionary 0 and personal dictionary 0 in code counted; per-app
language preferences stand in their own packet, no field text is
sent to a translator, grammar service or classifier, coach and
insights questions ride local deterministic engines, and a future
writing help road would need its own consent, locale and privacy
pass before any typed word leaves the field.
11. Finder, deep links and labels standing: Finder queries spell
checker, text service, text services, input method, keyboard,
autocorrect, autocapitalize, suggestion, autofill, translation,
grammar, custom keyboard and e keyboard return no door, spell lands
esc-skills and ime lands minions as false positives exact, emoji
lands emoji-pack, deep spell, spell-checker, text-services, ime,
input-method, keyboard, autocorrect, autofill, translation, grammar,
custom-keyboard and e-keyboard routes null while home, more,
surface/settings and emoji resolve and cashout and rewards stay
null, and 278 accessibility labels stand with no spell, suggestion
or keyboard state spoken.
12. Framework and Rewards standing: five dependencies held (expo
~58.1.4, expo-file-system ~58.0.18, expo-status-bar ~58.0.6, react
19.3.0, react-native 0.88.2), no plugins and no permissions key in
app.json, framework SpellCheckerService, BIND_TEXT_SERVICE,
TextServicesManager, InputMethodService, BIND_INPUT_METHOD,
AutofillService and BIND_AUTOFILL_SERVICE absent in installed React
Native and Expo Android source read direct, while React Native
TextInput client code does read direct as android.view.inputmethod
EditorInfo, InputConnection and InputMethodManager inside
ReactEditText with autoCorrect mapping to TYPE_TEXT_FLAG_AUTO_CORRECT
or TYPE_TEXT_FLAG_NO_SUGGESTIONS and autoCapitalize mapping to the
CAP flags, which is the client road the 25 fields ride, never a
provider service, and Rewards flag-hidden and absent from every
draft.

## Roads held apart, never one
Being corrected by the user keyboard, asking TextServicesManager for
suggestions, being the SpellCheckerService other apps ask, drawing
the keyboard as an InputMethodService, filling forms as an
AutofillService, translating typed text and proofreading grammar are
seven different roads with seven different consent, privacy, locale
and Play surfaces. autoCorrect answers what the focused field asks
the user keyboard to do; BIND_TEXT_SERVICE answers who the system
trusts to judge spelling for every app. keyboardType answers which
of the user keyboards opens; BIND_INPUT_METHOD answers whose keyboard
it is. A suggestion chip answers what local search can match; a
SuggestionsInfo answers what a checker thinks a word should be. The
E Keyboard name answers a future gate in emoji copy; an installed
IME answers a service the user enabled in settings. None of these is
evidence for another, and no copy may borrow the strongest word,
keyboard, for the weakest road, a sticker pack.

## Risk rows exact, ten
1. Identity risk: adding a spell service or IME by config plugin
turns a content hub into a system text provider candidate in
settings; the enable prompt, default checker or keyboard chooser and
support burden arrive before any dictionary or layout does.
2. Privacy risk: a spell session, IME or grammar road sees typed
text from other apps, including codes and addresses this hub tells
people never to share; collection, learning, personal dictionary and
network roads need disclosure and Data Safety truth before any bind.
3. Correction risk: autocorrect and autocapitalize defaults on the
22 unset fields can rewrite names, codes and 0x addresses silently;
prose help and code exactness need a field-by-field pick, never a
global flip borrowed from the three search fields.
4. Locale risk: spell subtypes, IME subtypes and suggestion quality
are per-language promises; one English dictionary claimed as spell
checking for every locale breaks trust in the first unsupported
language a reader types.
5. Keyboard completeness risk: an IME must answer every input type,
numeric, search, multiline, password and EditorInfo action, plus
voice, handwriting, emoji, clipboard and accessibility roads, or it
strands people in fields it cannot type into.
6. Autofill confusion risk: inline autofill inside an IME, a
password manager dataset and a spell suggestion strip can look alike
on screen; consent copy must name which service holds the data
before any of the three ships.
7. Translation risk: sending coach questions, names or pasted codes
to a translator or grammar service moves private text off device;
on-device, server, retention and opt-in roads are separate picks,
never a spell checker side effect.
8. Battery and latency risk: a checker session or IME runs while the
hub is not open and answers on every keystroke; frame budget,
visibility pausing and low-power behavior are owed measurements,
never a dictionary file with hope sprinkled on.
9. Prebuild risk: service elements, bind permissions and res/xml
metadata added by hand can be eaten or duplicated by Expo prebuild
unless the config road is picked first; config-first stands for
every native row in this family.
10. Store risk: spell checker, keyboard, grammar and translation
claims in listing copy without the mechanism behind them invite
rejection and refunds of trust; listing words wait for the shipped
road and its device evidence, allowBackup and quarantine retention
still pending beside them.

## Spell checks exact, ten, none run this lane
1. System spell checker settings: on the rebuilt build, confirm The
E Network is absent from spell checker choices and the current
checker name and locale are recorded without changing them.
2. Keyboard settings absence: confirm the hub is absent from
on-screen keyboard choices, no E Keyboard entry exists, and the
current keyboard name and version are recorded exact.
3. Search field correction: type a misspelled query in Finder, card
search and emoji search, confirm no autocorrect rewrite and no
capital first letter lands, record underline behavior as shown.
4. Prose field correction: type misspelled alliance, profile, coach
and drop text, record autocorrect, autocapitalize and underline
behavior per field against the unset-prop census.
5. Code and address exactness: paste a save code shape and a public
0x address shape, never a seed or key, confirm no correction,
capitalization or suggestion rewrite alters a character.
6. Numeric pad standing: open the ten numeric fields and three
float-parsing money fields among them, record pad layout and decimal
road exact on the device keyboard in hand.
7. Suggestion strip truth: record whether the user keyboard shows a
suggestion strip in search, prose, code and numeric fields, and
confirm hub suggestion chips stay visually distinct from it.
8. Autofill absence: focus every field kind, confirm no autofill
dataset, password manager prompt or inline suggestion appears from
the hub, and record the enabled autofill service name untouched.
9. Translation and grammar absence: long-press typed prose, record
the system text menu exact, and confirm no hub translate, proofread
or writing-tools entry appears in it.
10. Hermes S113 exactness: run profile:hermes S1 to S113 on the
rebuilt build and fill the S113 row from device truth only.

## Evidence log exact, twelve rows, all empty
1. Spell checker settings absence record: [ ]
2. Keyboard settings absence record: [ ]
3. Search field correction record: [ ]
4. Prose field correction record: [ ]
5. Code and address exactness record: [ ]
6. Numeric pad layout record: [ ]
7. Suggestion strip distinction record: [ ]
8. Autofill absence record: [ ]
9. Text menu translation grammar record: [ ]
10. Merged manifest service and permission dump: [ ]
11. Play Console spell keyboard declaration read: [ ]
12. Hermes S113 device row: [ ]

## Copyable pick lines held, twenty-two, none pre-selected
Spell stance: [ ] client fields only / spell provider later / never provider
Spell service: [ ] no SpellCheckerService / native session build / partner checker
Text services client: [ ] never ask / ask system checker / decide later
Suggestion surface: [ ] keyboard strip only / underline plus menu / in-app list
Sentence suggestions: [ ] none / word only / sentence road with locale pass
Dictionary road: [ ] none / bundled wordlist / learned personal dictionary
Autocorrect fields: [ ] search off only / prose on code off / decide per field
Autocapitalize fields: [ ] search none only / names words / code none everywhere
Keyboard types: [ ] numeric ten stand / decimal pad money / decide per field
IME stance: [ ] never keyboard / E Keyboard build / partner keyboard
IME subtypes: [ ] none / English first / locale list with evidence
IME input types: [ ] no build / all EditorInfo types / text numeric search only
IME extras: [ ] none / voice handwriting emoji / clipboard with consent pass
Emoji keyboard: [ ] sticker pack only / IME emoji view / decide with IME pick
Autofill stance: [ ] neither side / client hints only / provider never
Inline autofill: [ ] none / IME strip with autofill pick / decide later
Translation road: [ ] none / on-device only / server with opt-in
Grammar road: [ ] none / local rules / service with privacy pass
Text classification: [ ] none / smart reply later / never classify typed text
Privacy copy: [ ] no typed-text claim / claim shipped road only / decide later
Config road: [ ] config-first plugin / hand manifest / no native rows
Listing claim: [ ] no spell keyboard words / claim shipped road only / decide later

## Built, proposed, gated
Built: this audit packet, twelve census rows, ten risk rows, ten
device checks none run, twelve empty evidence rows, twenty-two
copyable pick lines held, twelve guards, Hermes S113, README and
checklist mirror, audit-bundle and bundle-next zero-byte lines, C1
to C5 uncut, audit priced at zero bundle bytes. Proposed: nothing
in product; every spell provider, text services client, suggestion,
autocorrect, autocapitalize, keyboard type, IME, custom keyboard,
autofill, translation and grammar road above is a pick line, not a
plan. Gated: Aerick picks first, then config-first native rows,
merged manifest proof, device evidence from the ten checks, Play
declaration and listing truth, and a fresh approval before any spell
service, IME service, bind permission, dictionary, typed-text
collection or listing claim. Nothing published, no Play Console
entry, no dependency, manifest, service, layout, permission,
behavior, account, server, spend, signing or version change;
allowBackup itself and the four retention calls still pending, none
pre-selected, READY, NOT BUMPED at 1.1.7 and versionCode 9, logic
2,456 PASS after the twelve guards, rewards 31 plus 8, typecheck
clean.
