# Clipboard, text selection, input, keyboard and forms readiness audit packet (Jan 1, 2027; Lane 4bx, 1.1.7 source, not published)

Scope: every clipboard, text selection, input, keyboard and forms door this hub offers, owes or withholds, measured in source before any device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Lane 4ad inputReadiness covers spoken standing for the 22 non-search fields and Lane 4ae covers the three search fields, and search and discovery, accessibility, localization and RTL, user-messaging, settings and share stand covered by their own packets, but no prior packet in docs takes clipboard, selection, keyboard behaviour and forms whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch. Every Lane 4ah to 4bw pick, allowBackup and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4bw at 210 files hash-matched against the main tree outside android build outputs, hub-4bw-recovery zip test-clean at 248 entries and 210 files, 5,786,492 bytes, SHA-256 fb08958d2555820470ab35c9338df1c36de17e5cf7d462749500c193ccdfafde, logic 1,940 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console, hosting, account, spend, build, device run, input enactment, rewards decision, copy change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: React Native, https://reactnative.dev/docs/textinput
Android Developers, https://developer.android.com/develop/ui/views/touch-and-input/keyboard-input
Android Developers, https://developer.android.com/identity/autofill
Material Design, https://m3.material.io/components/text-fields/guidelines
Static census only; no clipboard, selection, keyboard or form result exists on device. Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Field census exact. Twenty-five TextInput sites stand in source, E School 20, Watchlist 3, More emoji search 1 and the shared Surface Finder 1 mounted on Home, E School and More, so 27 field instances can render across tabs; the shell carries zero fields and RewardsScreen carries zero, flag-hidden, and every field is controlled with value plus onChangeText, typing alone committing nothing anywhere.
2. Keyboard types exact. Ten fields ask keyboardType numeric, Watchlist grading prices 3 and E School swap, drop supply, drop price, royalty, sponsor pool, quest count and ENET points 7; the other fifteen ride the default keyboard, and zero fields ask decimal-pad, number-pad, email-address, phone-pad, url or visible-password, so money and royalty fields that parse floats still open a numeric pad with no decimal road named in code.
3. Secure entry and autofill exact. Zero secureTextEntry, autoComplete, textContentType or importantForAutofill props stand, and no password, login, email or payment field exists to protect; the sensitive roads are the two public 0x address fields, where seed-shaped word count and private-key hex shape are refused by shape and count only, never echoed, stored or sent.
4. Capitalize and correct exact. The three search fields set autoCapitalize none and autoCorrect false; the other twenty-two set neither, so platform defaults can capitalize and correct alliance and profile names, coach and insights questions, drop and sponsor text, and pasted codes and addresses alike, with no field-level distinction between prose that wants help and code that wants none.
5. Return key and submit exact. The three search fields set returnKeyType search, but only the Finder wires onSubmitEditing, opening the top match or dismissing, with blurOnSubmit false; card search and emoji search return keys have no handler, the other twenty-two fields name no return key and no submit handler, and every commit rides a separate paired button whose standing the field speaks first, the one locked coach field carrying the only editable prop.
6. Avoiding and dismissal exact. Zero KeyboardAvoidingView stands; the manifest activity sets windowSoftInputMode adjustResize and configChanges covering keyboard and keyboardHidden, the shell ScrollView sets keyboardShouldPersistTaps handled and keyboardDismissMode on-drag, and Keyboard.dismiss fires only in the Finder open and submit roads, with Clear and suggestion chips refocusing the field and no tap-outside dismissal road anywhere else.
7. Clipboard copy exact. Zero Clipboard import, expo-clipboard dependency or copy-to-clipboard call stands among the five runtime dependencies; copy-out rides six Share.share sites, E School 4, Pro 1 and More 1, plus selectable text, so a reader who wants a code in the clipboard long-presses selectable text or shares it to another app, never taps a copy button.
8. Paste exact. Six E School fields name paste in the placeholder, two public addresses, heartbeat contents, save code, streak sync code and opponent snapshot code; paste itself is the system long-press menu only, with no paste button and no clipboard read, pasted text is counted and never echoed back in spoken standing, and typing or pasting a streak code drops any previous preview before any commit.
9. Text selection exact. Four Text sites carry selectable, the save export code, streak sync code and opponent snapshot code in E School and the Discord code in More; selectionColor stands once, cyan on the Finder field, contextMenuHidden stands zero times, and every other rendered text, briefing, price, lesson, note and result line, is unselectable by default, so only codes can be lifted by hand.
10. Forms and validation exact. Form groups stand as drop draft 4 fields, sponsor quest 3, Watchlist grading 3, and single-field alliance, profile, address, coach, heartbeat, insights, swap, ENET reserve, save import, streak sync and snapshot roads; all twenty-two non-search fields speak readiness through inputReadiness, text 10, address 2 and number 10, gate order mirroring each handler, and error wording stays plain and exact, drop title at least 3 characters, supply 1 to 10,000, royalty 0 to 25 percent, at least one quest required, seed and key refusals naming the safe road.
11. Length caps and sanitization exact. Zero maxLength and zero multiline props stand, so no field caps typing at the glass and long pasted codes ride single-line fields; caps live in handlers, profile name 24 and alliance name 32 trimmed and whitespace-collapsed, numeric fields parseInt or parseFloat with an or-zero landing, ENET reserve a whole multiple of 10,000, and an unbounded paste is counted, parsed or refused, never truncated silently at entry.
12. Hardware input and Finder terms exact. Zero onKeyPress, focusable, nextFocus, gamepad, stylus or hardware-keyboard road stands, portrait lock and adjustResize are the whole hardware posture, and copy, clipboard, keyboard, input, form, select, type, typing, autofill, password and address find no Finder door while paste lands heartbeat, text lands settings, code lands save-transfer, streak-sync and esc-fishing, share lands shared-wallet, and copy, paste, clipboard, keyboard, input and form parse to null as deep links.

## Risk rows

| # | Risk | Standing |
| 1 | No copy button, so codes move by long-press or share sheet only | Named, unbuilt |
| 2 | Float money fields open numeric pad with no decimal road named | Named, unbuilt |
| 3 | Platform autocorrect can touch codes and addresses on 22 fields | Named, unbuilt |
| 4 | Return key does nothing on card, emoji and all non-search fields | Named, unbuilt |
| 5 | No KeyboardAvoidingView, so low fields ride adjustResize alone | Named, unbuilt |
| 6 | Single-line fields swallow long pasted codes with no multiline view | Named, unbuilt |
| 7 | No maxLength at the glass, so a huge paste lands whole before refusal | Named, unbuilt |
| 8 | Only four code texts selectable, briefings and prices cannot be lifted | Named, unbuilt |
| 9 | No autofill hints if an account or payment field ever lands | Named, unbuilt |
| 10 | No hardware keyboard, gamepad or stylus road beyond platform defaults | Named, unbuilt |

## Input checks exact, ten, none run this lane

1. Finder keyboard: search key opens top match, Clear keeps focus.
2. Card and emoji return keys: standing named, no dead press surprise.
3. Numeric pads: ten fields open numeric, money decimal road read.
4. Paste roads: six paste fields accept system paste, count only spoken.
5. Seed and key refusal: shape named, nothing echoed, stored or sent.
6. Selectable codes: four codes long-press copy, share fallback named.
7. Keyboard cover: low E School fields stay visible under adjustResize.
8. Dismissal roads: drag dismisses, result tap lands uncovered.
9. Form validation: drop, sponsor and grading refusals read plain exact.
10. Rewards absence: no field, copy or clipboard door while flag-hidden.

## Evidence log

| # | Evidence | Standing |
| 1 | Finder keyboard read | Empty |
| 2 | Return key read | Empty |
| 3 | Numeric pad read | Empty |
| 4 | Paste road read | Empty |
| 5 | Seed and key refusal read | Empty |
| 6 | Selectable code read | Empty |
| 7 | Keyboard cover read | Empty |
| 8 | Dismissal read | Empty |
| 9 | Form validation read | Empty |
| 10 | Clipboard absence | Empty |
| 11 | Catalog doors | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Clipboard copy road: [selectable plus share stands / copy button picked / undecided]
Paste button road: [system menu stands / paste button picked / undecided]
Selectable scope: [four codes stand / wider selectable picked / undecided]
Keyboard types: [numeric plus default stands / typed pads picked / undecided]
Decimal pad: [numeric stands / decimal-pad picked / undecided]
Autocapitalize and autocorrect: [search-only off stands / per-field picked / undecided]
Return key road: [Finder only stands / wired return picked / undecided]
Keyboard avoiding: [adjustResize stands / avoiding view picked / undecided]
Dismissal road: [drag plus Finder stands / tap-outside picked / undecided]
Autofill hints: [none stands / hints picked / undecided]
Secure entry: [none stands / secure road picked / undecided]
Length caps: [handler caps stand / maxLength picked / undecided]
Multiline paste fields: [single-line stands / multiline picked / undecided]
Hardware keyboard: [platform stands / hardware road picked / undecided]
Finder input door: [none stands / door picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S71, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 1,940 and rewards 31 plus 8 verified against staging tmp/hub-4bw and the recovery zip before the packet.
Proposed: every clipboard, selection, input, keyboard and forms road held as picks.
Gated: publish, Console, hosting, account, spend, build, device run, input enactment, rewards decision, copy change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S71 verifies Finder keyboard, return keys, numeric pads, paste roads, seed and key refusal, selectable codes, keyboard cover, dismissal, form validation and Rewards absence on the rebuilt build. Nothing enacted.
