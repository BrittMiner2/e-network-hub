# Display, theme, typography, font-scaling and motion readiness audit packet (Jan 1, 2027; Lane 4bu, 1.1.7 source, not published)

Scope: every display, theme, typography, font-scaling and motion door this hub offers, owes or withholds, measured in source before any device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Accessibility stands covered by Lane 4bi, large-screen and foldable by Lane 4au, localization and RTL by Lane 4av, media by Lane 4bt, store graphics by Lane 4al, battery and power by Lane 4bs, settings by Lane 4bl and OS reduce-motion focus by Lane 4l; no prior packet in docs takes display, theme, typography, font scaling and motion whole, so this packet takes color tokens and hardcoded color, dark and light standing, system theme following, status and navigation bar styling, type scale and font standing, dynamic type and font scaling, truncation, cutout, safe area and edge-to-edge, refresh rate, animation sites and reduce-motion handling, and splash and icon theme, cross-referencing those lanes where the boundaries touch, known contrast failures and reduce-motion state included. Every Lane 4ah to 4bt pick, allowBackup and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4bt at 207 files hash-matched against the main tree outside android build outputs, hub-4bt-recovery zip test-clean at 245 entries and 207 files, 5,762,433 bytes, SHA-256 0b2615d4e7b5d47e5e9510119f46d59ae41313f75bd15e941246c663de46d4dc, logic 1,904 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console, hosting, account, spend, build, device run, theme enactment, motion enactment, rewards decision, copy change, backup flip, signing move, version bump, dependency install or config change.

Official sources, read Jan 1, 2027: React Native, https://reactnative.dev/docs/appearance
React Native, https://reactnative.dev/docs/text
Android Developers, https://developer.android.com/develop/ui/views/theming/darktheme
Android Developers, https://developer.android.com/develop/ui/views/layout/edge-to-edge
Static census only; no display, theme, font, refresh or motion result exists on device. Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Color tokens exact. One token file stands: nineteen palette colors from gold #FFC400 and bg #05050D to text #FFF8E1, muted #D8CFF2, ink #17102E and line #3A2C66, six named gradient sets carrying twenty-two stops, space and radius scales and one glow helper; palette reads stand at 94 sites and gradient reads at 11 across 47 shell and src files, so color law lives in one place and every accent ramp derives from it.
2. Hardcoded color exact. Forty-eight hex literals stand in shell and src across 23 distinct values, and only three sit outside the token file: bar track #2A2145 in shared styles and rarity Mythic #FF6D00 and Prismatic #00FFCC in E School; fifteen rgba literals carry scrims, card fills and text shadows, and native colors.xml adds splashscreen_background #FFFFFF, iconBackground #050505 and colorPrimary #023c69, three values no token names.
3. Dark, light and system theme exact. Dark stands alone: app.json userInterfaceStyle reads dark, zero useColorScheme, Appearance or colorScheme road stands in shell or src, no light palette, theme toggle or high-contrast road exists, the native AppTheme parent reads Theme.AppCompat.DayNight.NoActionBar with no values-night folder beside values, and the manifest configChanges line carries uiMode, so a system dark or light flip neither recreates the activity nor repaints one token; the hub follows no system theme because it offers exactly one.
4. Status bar, navigation bar and edge-to-edge exact. One expo StatusBar reads style light in the shell, native statusBarColor and navigationBarColor both read transparent, gradle edgeToEdgeEnabled reads true, and the shell computes BOTTOM_INSET from screen minus window height minus status bar height, floored at 48dp on Android and 18 elsewhere, so the tab bar clears the system navigation bar by arithmetic; zero SafeAreaView, useSafeAreaInsets, PixelRatio or useWindowDimensions road stands, Dimensions reads three times in the shell alone, and no display cutout law is named anywhere.
5. Typography scale and font exact. Eight type roles stand in tokens: display 38 weight 900, title 26 weight 900, tagline 17 weight 700, body 15 weight 600, note 13 weight 500, kicker 12 weight 900 letterSpacing 2.5, button 15 weight 900 and tab 12 weight 800; 48 fontSize sites span 11 to 38, 32 fontWeight sites span 500 to 900 with 900 the heavy house voice, 27 lineHeight and 14 letterSpacing sites ride along, zero fontFamily site stands and no font file bundles, so every glyph renders in the system font at token size and weight.
6. Dynamic type and font scaling exact. System font scaling rides uncapped: zero allowFontScaling, maxFontSizeMultiplier or adjustsFontSizeToFit site stands across 270 Text elements, so the OS font scale multiplies every size with no ceiling named in source, Lane 4bi ground; the in-app large text switch stacks a second multiplier on top, TextScaleContext reads 1.18 when on and 1 when off, six consumers scale seven fontSize sites, card titles, section labels, pills, chips, rows and buttons, while hero display, tab labels and body lines take the OS scale only, and no device proof against clipping exists.
7. Truncation exact. One numberOfLines site stands in the whole tree, news summary capped at two lines in LivePanels, zero ellipsizeMode site names a truncation tail, and every other Text element wraps or grows without a cap; shared rows carry flexShrink 1 on both sides so long left and right labels squeeze before they clip, and no adjustsFontSizeToFit road shrinks type to fit a fixed box.
8. Contrast standing exact. Lane 4bi measured the pairs and this packet inherits them named, not re-measured: text 17.29 to 1, muted 12.36 to 1, gold 11.50 to 1 and the pairing 11.43 to 1 pass, indigo 2.29 to 1 and magentaDeep 3.18 to 1 fail named unfixed; hero type rides a 0.30 black scrim with text shadow over art, pressed opacity reads 0.72 to 0.78 and disabled 0.5, so a disabled or pressed label dims toward the card it sits on, and no contrast fix rides on this packet.
9. Animation sites exact. One Animated.timing site stands in the whole tree, the anchor landing ring in scrollAnchors: delay 380 milliseconds, duration 1500, two pulses to peakOpacity 0.95 on the native driver, interpolation stops 0, 0.18, 0.38, 0.58 and 1; the anchor glide scrolls animated only when reduce motion stands off, three shell tab scrolls read animated false, the shared button pressed transform scales to 0.985, pull-refresh spins the platform RefreshControl in gold, emerald and cyan, the live badge dot stands static by design, and zero LayoutAnimation, Easing, reanimated or transition road stands.
10. Reduce-motion handling exact. App-or-system law stands: the in-app switch and the OS flag read live through AccessibilityInfo isReduceMotionEnabled with a reduceMotionChanged listener, tri-state null when unread, either switch on stills the landing, static ring at full strength for 1800 milliseconds with zero pulses, instant scroll and focus at 120 milliseconds against 650; the status line names which switch holds, Lane 4l and 4bl ground, and the pressed scale, refresh spinner and tickers stand outside that law, ungated.
11. Splash, icon, refresh rate and glow exact. One icon.png serves app icon, adaptive foreground on #05050D, splash at resizeMode contain on #05050D and web favicon, Lane 4bt ground; native colors.xml still reads splashscreen_background #FFFFFF against that dark splash and iconBackground #050505 a shade off bg, colorPrimary #023c69 matches no palette token, zero refreshRate, 90Hz or 120Hz road stands so the panel refresh rides platform default unnamed, and glow pairs shadowColor, opacity and radius with elevation 8 so the treatment survives either platform.
12. Finder, deep links and Rewards exact. Theme, dark, light, font, display, color, colour, contrast, animation, appearance, night, brightness and reduce motion find no Finder door; motion and large text land settings, where the large text and reduce motion switches live, and day lands command-deck, daily-checklist and streak-sync incidental; theme, dark, light, font, display, motion, color and appearance parse to null as deep links, hidden Rewards renders on the same tokens with no theme road of its own, and no rewards decision rides on this packet. Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut.

## Risk rows

| # | Risk | Standing |
| 1 | Light mode read as offered | Dark alone, no system following |
| 2 | Splash flash white on dark | Native background #FFFFFF unfixed |
| 3 | Largest font clips uncapped | OS scale plus 1.18, no ceiling |
| 4 | Indigo and magentaDeep text fail | 2.29 and 3.18 named unfixed |
| 5 | Cutout or gesture bar overlap | Inset arithmetic, no safe-area road |
| 6 | Pressed scale read as reduced | Reduce motion gates landing only |
| 7 | Hardcoded hex drifts from tokens | Three literals plus native three |
| 8 | Refresh rate read as tuned | Platform default, unnamed |
| 9 | Finder theme search lands nowhere | Motion and large text land settings |
| 10 | Display claim read from static census | No device result exists |

## Display checks exact, ten, none run this lane

1. Cold start: splash ground, status icons and hero type legible exact.
2. System light flip: hub stands dark, no repaint, no recreate.
3. Largest system font: rows, pills and tabs survive without clip.
4. Large text on at largest font: 1.18 stack read card by card.
5. Gesture and three-button bars: tab bar clears both exact.
6. Cutout device: hero and kicker clear the camera hole.
7. Reduce motion matrix: app, system, both, neither, ring stills.
8. Pressed and disabled read: dimmed labels stay legible exact.
9. Finder theme search: no door lands, motion lands settings.
10. Rewards absence: no theme, font or motion road fires.

## Evidence log

| # | Evidence | Standing |
| 1 | Splash and status read | Empty |
| 2 | System theme flip read | Empty |
| 3 | Largest font survival | Empty |
| 4 | Large text stack read | Empty |
| 5 | Navigation bar clearance | Empty |
| 6 | Cutout clearance | Empty |
| 7 | Reduce motion matrix | Empty |
| 8 | Contrast spot read | Empty |
| 9 | Finder settings landing | Empty |
| 10 | Catalog doors | Empty |
| 11 | Refresh standing | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Theme road: [dark stands / light picked / undecided]
System following: [none stands / follow picked / undecided]
High contrast: [none stands / contrast picked / undecided]
Contrast fixes: [named unfixed stands / fix picked / undecided]
Splash ground: [white native stands / dark picked / undecided]
Native colors: [off-token stands / token picked / undecided]
Hardcoded hex: [three stand / token picked / undecided]
Font family: [system stands / bundled picked / undecided]
Type scale: [eight roles stand / rescale picked / undecided]
Font cap: [uncapped stands / cap picked / undecided]
Large text steps: [1.18 stands / steps picked / undecided]
Truncation law: [one cap stands / law picked / undecided]
Safe area road: [arithmetic stands / insets picked / undecided]
Refresh rate: [default stands / tuned picked / undecided]
Motion scope: [landing stands / wider picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S68, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 1,904 and rewards 31 plus 8 verified against staging tmp/hub-4bt and the recovery zip before the packet.
Proposed: every display, theme, typography, font-scaling and motion road held as picks.
Gated: publish, Console, hosting, account, spend, build, device run, theme enactment, motion enactment, rewards decision, copy change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S68 verifies splash and status standing, system theme flip, largest font and large text stack, navigation clearance, reduce-motion matrix, Finder theme and motion search, deep-link refusals and Rewards absence on the rebuilt build. Nothing enacted.
