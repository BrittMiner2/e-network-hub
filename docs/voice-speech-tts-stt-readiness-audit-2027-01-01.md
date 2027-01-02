# Voice, speech, TTS and STT readiness audit packet (Jan 1, 2027; Lane 4d0, 1.1.7 source, not published)

Scope: every microphone permission, recording road, text-to-speech engine, speech-to-text road, assistant and voice-command door, voice note, caption and transcript surface this hub has, hides or lacks, measured in source before any Console, hosting, account, spend or device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Prior check exact: docs holds device hardware, sensors and runtime permissions (Lane 4bq, permission neighbours whole), media image, audio and video playback (Lane 4bt, playback neighbours whole), accessibility and inclusive design (Lane 4bi, spoken-label neighbours whole), clipboard, input and keyboard forms (Lane 4bx, typing neighbours whole), battery and background execution (Lane 4bs, background neighbours whole), privacy and Data Safety (Lane 4ai, declaration neighbours whole) and location (Lane 4c9), but no prior packet takes voice, speech, TTS and STT whole, so this packet takes that whole surface and cross-references those lanes where the boundaries touch, never redoing them. Every Lane 4ah to 4c9 pick, allowBackup itself and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4c9 at 223 files hash-matched against the main tree with zero clobbered files to restore, tmp/hub-4c9-recovery.zip test-clean at 261 entries and 223 files, 5,905,904 bytes, SHA-256 baab99bd8b1949498206586d56be3edb02a974923d9c718b5bb32a42ec135352, the e-network-hub-ci-verify copy hash-matched to the same digest, logic 2,096 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console entry, hosting, account, spend, build, device run, voice enactment, microphone enactment, recording enactment, TTS enactment, STT enactment, assistant enactment, caption enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: Android Developers foreground service types, microphone, https://developer.android.com/develop/background-work/services/fgs/service-types
Android Developers SpeechRecognizer, https://developer.android.com/reference/android/speech/SpeechRecognizer
Android Developers TextToSpeech, https://developer.android.com/reference/kotlin/android/speech/tts/TextToSpeech
Expo Speech, https://docs.expo.dev/versions/latest/sdk/speech/
Android Developers build App Actions, https://developer.android.com/develop/devices/assistant/get-started
Google Play user data policy, https://support.google.com/googleplay/android-developer/answer/10144311?hl=en-GB
Static census only; no microphone grant, recording, spoken utterance, transcript, assistant invocation or caption track exists in Console, on a server or on device. Console absent is the standing fact of this lane, and nothing here is legal advice.

## Census exact, twelve rows

1. Microphone permission exact. The main manifest declares internet and vibrate only, with legacy read and write external storage removed by tools node remove and blocked again in app.json, and zero RECORD_AUDIO, MODIFY_AUDIO_SETTINGS, CAPTURE_AUDIO_OUTPUT or FOREGROUND_SERVICE_MICROPHONE stands in the manifest, app.json or source. No microphone uses-feature, runtime permission request, rationale screen, settings deep link, one-time grant handling or permission-denied state stands anywhere, because no feature asks. Public copy says it plain, permissions are internet and vibrate only, no storage, location, camera, microphone, contacts or notification permission, and that sentence is true of this build exactly. A merged-manifest surprise from a future audio SDK would break that copy first, so any voice road starts by re-reading the merged manifest, never by trusting the source manifest alone.
2. Recording capture exact. Zero expo-audio, expo-av, MediaRecorder, AudioRecord, audio recorder hook, recording permission helper, metering, waveform, pause and resume capture, sample rate, channel, encoder or output format setting stands in five runtime dependencies, App.tsx, src, app.json or the manifest. No audio file is created, cached, saved to documents, played back, trimmed, uploaded or attached, and bundled assets hold images and one json only, zero mp3, wav, m4a, ogg, aac or flac anywhere in the tree. The word record survives as order records, records on the board and a dated snapshot transcribed into watchlist data by hand, never a microphone turning sound into a file. Recording picked later needs its format, length cap, storage place, delete road and consent line written before the first capture, not after.
3. Background microphone exact. Zero background capture stands: no foreground service at all, no service of microphone type, no persistent recording notification, no wake word, no always-listening road and no capture while the app is closed, locked or not in use. The official line stands named before any ask is built: from Android 14 a microphone foreground service declares the microphone type in the manifest, declares FOREGROUND_SERVICE_MICROPHONE, and needs RECORD_AUDIO requested and granted as its runtime prerequisite, and a while-in-use microphone grant does not let a backgrounded app create that service cold. This hub core is games, boards and briefings that work with the app open and the hands on it, so no background-listening case exists today and none is claimed. Foreground first, tap first, and background only if a future core feature cannot work without it, is the standing order.
4. TTS engine exact. Zero expo-speech, TextToSpeech, speech synthesis call, utterance queue, voice picker, language, rate or pitch setting, synthesize-to-file road or read-aloud button stands in the build, and the manifest queries block names only a browsable https view intent, zero TTS service query. The official road is real and named: Expo Speech speaks text through the device engine, lists available voices and stops on command, and Android TextToSpeech synthesizes for immediate playback or a sound file once its engine finishes initializing, with apps targeting Android 11 declaring the TTS service intent in queries so the engine can be found. None of that is installed here, no voice is chosen, no briefing, idea, song bar or coach line is spoken by the app, and no synthetic voice imitates Aerick or anybody else. A read-aloud road picked later starts with what gets spoken, how it stops, and whose voice it is never allowed to sound like.
5. STT exact. Zero SpeechRecognizer, RecognizerIntent, recognize-speech intent, recognition listener, partial result, confidence score, language model or dictation button stands in source, manifest or dependencies, and no recognition-service query sits in the manifest. The official facts stand named: the caller must hold RECORD_AUDIO, methods run on the main thread, the recognizer must be destroyed when done, apps targeting Android 11 add a recognition-service query to the manifest, and the implementation is likely to stream audio to remote servers, so it is not a continuous-recognition road and offline preference is a request, never a promise the hub can make for every device. This build sends no audio to any recognizer, on device or remote, and holds no transcript, partial or final. Speech in picked later needs the server question answered in plain copy before the first word is captured.
6. Assistant and voice commands exact. Zero App Actions capability, shortcuts.xml, android.app.shortcuts meta-data, built-in intent, custom intent, voice shortcut or assistant fulfillment stands in the native project, and the only intent filters are launcher and the enetworkhub scheme, whose parser is navigation only and drops anything that is not a tab or known surface. The official road needs a Google Account with Play Console access and an app published on Google Play, because App Actions are only available for published apps, then a capability in shortcuts.xml, a fulfillment intent, a test release and review. None of those gates is open here, so no spoken phrase opens a hub surface, starts a quest, claims a reward or moves a point. The AI coach inside is a local authored lesson bank plus rule-based guidance from real save state, text on screen, and it cannot play, claim, trade or sign for the user; it is not a voice assistant and must never be sold as one.
7. Voice notes and audio files exact. Zero voice note, audio message, audio attachment, sound picker, music file import or other-audio upload stands in the build, and no chat, comment, inbox or message surface exists to carry one. The six Share.share hand-offs are text only, save export, opponent snapshot, creator drop draft, sponsor draft, order packet and emoji name, each placed by the user in an app they choose, and the emoji card says plain the image file itself is not attached; no audio file rides any of them. Save export codes carry progress, profiles and perk buckets, never a recording, and no other app can hand this hub an audio file to open. A voice-note road picked later is a messaging, moderation, storage and consent build before it is a button.
8. Captions, subtitles and transcripts exact. Zero caption track, subtitle track, WebVTT or SRT file, CaptioningManager read, live-caption road, transcript view or timed-text setting stands in the build, because no video or audio plays here to caption. The word caption survives once in the Ideas card, exactly one accurate fun fact rides in the caption, which is post text, not timed text, and transcribed survives once in a watchlist comment about a dated snapshot copied from a file by hand. System caption preferences, language and style are never read, so nothing here can claim to honour them yet. If spoken or played media ever lands, captions and a transcript land with it in the same change set, never as a later patch, and the system caption settings get read and respected.
9. Spoken accessibility exact. The one voice that can speak this hub today is the system voice, not an app voice: 278 accessibilityLabel sites, 25 accessibilityRole sites and 12 polite live regions give TalkBack exact words to read, spoken readiness labels carry state and detail in one shape, and the OS screen-reader switch is read live as a tri-state that never guesses off. That road belongs to Lane 4bi and it is real, but it is the user's screen reader doing the talking, at the user's speed, under the user's control; the app itself synthesizes nothing, queues nothing and cannot start, stop or hurry it. Sensitive pastes are counted, never echoed, so a wallet address is never spoken back. Any future in-app TTS must sit beside this road without talking over it, and a screen reader already speaking is a reason for the app to stay quiet.
10. Keyboard dictation and text input exact. Twenty-five TextInput fields take typed text for search, amounts, addresses, codes and names, and zero voice-input mode, dictation button or speech field stands among them. If a user's own keyboard offers a microphone key, that capture belongs to the keyboard app under its own permission and policy, and this hub receives finished text exactly as if it were typed; the hub cannot see, store or vouch for the audio behind it, and no copy here claims dictation works, is private or stays on device. Input readiness labels speak the standing of a field before a tap commits anything, which is text about text. A hub-owned dictation road would be a new microphone road with its own consent, never a free feature of the keyboard.
11. Privacy, Data Safety, consent and retention exact. No voice or sound recording, music file or other audio file is collected or shared by this build, on device or off it, because no permission, capture, recognizer, upload or audio SDK stands to collect it with, and the declaration road itself stays gated with the Lane 4ai packet, hosting and Console entry still pending. The official line stands named: microphone is personal and sensitive user data, access must be transparent and consented, a runtime permission request comes before access, and the Data Safety section must match the privacy policy, SDK behaviour counted as the app behaviour. If a voice road is ever picked, its terms land before it runs: what is captured, where it is processed, on device or remote, how long audio and transcript live, who receives them, how the user deletes them, and no voice cloning, imitation or training use without its own explicit gate. Privacy copy, store listing and Data Safety move together in one change set, never one ahead of the others.
12. Finder exact. Finder doors land the neighbours and invent no voice road: privacy lands privacy-terms then device-perks, coach lands ai-coach, mic lands bazaar-mira by substring inside the market name, and record lands pro-catalog for order records, neither one a microphone door. Voice, speech, tts, stt, microphone, recording, dictation, transcribe, transcript, caption, captions, subtitle, subtitles, assistant, listen, audio, sound, music, song, talkback, accessibility, keyboard, input, note and notes find no Finder door, and voice, speech, tts, stt, microphone, mic, recording, dictation, transcript, captions, assistant, audio, music, song and talkback slugs all parse null. Catalog stands 51 catalogued and 50 visible with Rewards flag-hidden, and no Finder door promises a listen, a read-aloud or a voice note this build cannot open.

## Risk rows

| # | Risk | Standing |
| 1 | Audio SDK quietly adding RECORD_AUDIO to the merged manifest | Named, unbuilt |
| 2 | Recording started before format, storage and delete terms written | Named, unbuilt |
| 3 | Background capture claimed without a microphone service case | Named, unbuilt |
| 4 | Synthetic voice imitating Aerick or talking over TalkBack | Named, unbuilt |
| 5 | STT audio streamed remote while copy implies on device | Named, unbuilt |
| 6 | Assistant phrase moving points, claims or trades by voice | Named, unbuilt |
| 7 | Voice notes landing without moderation, storage or consent | Named, unbuilt |
| 8 | Spoken media shipped without captions or a transcript | Named, unbuilt |
| 9 | Keyboard dictation sold as hub-private or hub-controlled | Named, unbuilt |
| 10 | Audio retained, shared or trained on past its stated purpose | Named, unbuilt |

## Voice checks exact, ten, none run this lane

1. Mic permission: internet and vibrate only, zero RECORD_AUDIO.
2. Recording: zero capture road, file, metering or audio asset.
3. Background mic: zero service, wake word or always-listening.
4. TTS engine: zero expo-speech, utterance or read-aloud road.
5. STT: zero recognizer, intent, partial or transcript road.
6. Assistant: zero capability, shortcuts file or voice command.
7. Voice notes: zero note, attachment or audio share road.
8. Captions: zero track, transcript or caption-settings read.
9. Spoken labels: system voice reads, app synthesizes nothing.
10. Finder slugs: neighbours land, voice words no door, nulls.

## Evidence log

| # | Evidence | Standing |
| 1 | Microphone absence device read | Empty |
| 2 | Recording absence read | Empty |
| 3 | Background microphone standing read | Empty |
| 4 | TTS engine absence read | Empty |
| 5 | STT absence read | Empty |
| 6 | Assistant absence read | Empty |
| 7 | Voice note absence read | Empty |
| 8 | Captions absence read | Empty |
| 9 | Spoken label standing read | Empty |
| 10 | Keyboard dictation standing read | Empty |
| 11 | Privacy consent standing read | Empty |
| 12 | Finder voice-door read | Empty |

## Copyable pick lines

Voice road: [zero road stands / foreground picked / undecided]
Mic permission: [no ask stands / runtime ask picked / undecided]
Recording: [zero capture stands / recorder picked / undecided]
Background mic: [zero background stands / service picked / undecided]
TTS engine: [zero engine stands / expo-speech picked / undecided]
Read aloud: [nothing spoken stands / surface picked / undecided]
STT: [zero recognizer stands / recognizer picked / undecided]
Dictation field: [typed only stands / dictation picked / undecided]
Assistant: [zero capability stands / App Actions picked / undecided]
Voice notes: [zero note stands / voice note picked / undecided]
Captions: [zero track stands / caption road picked / undecided]
Transcript: [zero transcript stands / transcript picked / undecided]
Spoken labels: [system voice stands / app voice picked / undecided]
Retention: [nothing stored stands / retention terms picked / undecided]
Finder door: [no door stands / voice door picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S84, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 2,096 and rewards 31 plus 8 verified against staging tmp/hub-4c9 and the recovery zip before the packet.
Proposed: every foreground-voice, runtime-ask, recorder, microphone-service, expo-speech, read-aloud, recognizer, dictation, App-Actions, voice-note, caption, transcript, app-voice, retention-terms and Finder-door road held as picks.
Gated: publish, Console entry, hosting, account, spend, build, device run, voice enactment, microphone enactment, recording enactment, TTS enactment, STT enactment, assistant enactment, caption enactment, rewards decision, copy change, asset change, behavior change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S84 verifies microphone absence, recording absence, background standing, TTS absence, STT absence, assistant absence, voice-note absence, captions absence, spoken-label standing, keyboard standing, privacy standing, Finder doors and Rewards absence on the rebuilt build. Nothing enacted.
