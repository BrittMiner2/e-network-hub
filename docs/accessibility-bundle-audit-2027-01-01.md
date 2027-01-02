# Accessibility + bundle audit; Jan 1, 2027 (Lane 4f)

Smooth, exact, no noise. What got fixed in code, what the numbers say,
what stays proposed behind a real gate. Nothing published, no account,
no spend.

## Built: last-good headlines, stale-labelled

- `src/liveData.ts`: `serializeLastGoodNews` / `parseLastGoodNews` /
  `restoredNewsState`, mirroring the last-good market board. Saved wire
  restores as STALE with its real fetch time; only a fresh fetch earns
  the live label.
- Tighter clock than prices: headlines older than 72 hours are refused
  outright, never dressed as current. Future-dated fetches/stories,
  unknown sources (only CoinDesk, Cointelegraph, Decrypt, BBC Business
  survive), non-https links, and duplicate links drop on restore;
  title/summary are length-capped; wire returns newest-first, cap 14.
- `src/LivePanels.tsx` NewsPanel: cold start restores headlines +
  unexpired cooldown while the first fetch runs, persists on every
  successful fetch, and persists the cooldown on failure. Panel copy
  names the stale restore and the 72-hour drop on its face.

## Built: accessibility fixes

Audit base was already strong: every Pressable carried a role + label,
every TextInput a label, touch targets 48dp+, tab/radio selected state
present. Fixes landed where the audit found real gaps:

- LiveBadge announces live/stale/error transitions
  (`accessibilityLiveRegion="polite"`, grouped label, decorative dot
  hidden from assistive tech).
- Decorative layers hidden: gradient strips, hero scrim, E emblem,
  sparklines (`importantForAccessibility="no-hide-descendants"`).
- Hero title and EmptyState title are headings
  (`accessibilityRole="header"`), joining card/section headers.
- PillButton disabled is a real state (claimed quest button uses it);
  a PillButton with no handler no longer poses as a live button.
- Refresh buttons expose the 429 cooldown as a disabled state with
  the retry seconds in the label, instead of a silent no-op tap.
- Quote cards read as one grouped summary (symbol, price, up/down
  percent, range, source print time) instead of fragmented stops.
- News links carry source + age in the label and an "opens at the
  source" hint; App external links hint they leave the app and send
  or sign nothing; link-failure and Rewards notes are live regions.
- Tab bars are `tablist`, cashout rails are a `radiogroup`, deck
  toggle cards expose selected state, progress bars carry a spoken
  percent label.
- Contrast verified by computation, not eyeball: every text color on
  card/cardRaised/bg clears WCAG AA 4.5:1 (tightest is magenta
  #FF4081 on cardRaised at 5.07:1; muted 11.36:1; text 15.89:1).
  Indigo and magentaDeep fail as text and are used only as
  borders/gradient stops, never type. Keep it that way.

## Bundle audit (`npm run audit:bundle`, offline, read-only)

- App source 726.4 KiB / 35 files. App.tsx alone 246.6 KiB (34%):
  every tab ships in the first bundle. Screen splitting behind lazy
  imports is the biggest JS win on the board.
- Next: progression.ts 73.3 KiB, multiverse.ts 70.3 KiB. App.tsx
  wildcard-imports multiverse (`import * as MV`, 81 symbols used);
  named imports let Metro tree-shake.
- Bundled assets 421.3 KiB / 19 files. Hero art is 269.1 KiB of it
  (hero-eschool 141.1, hero-network 127.9, both 1080x608). Measured
  re-encode headroom: WebP q80 would land near 208 KiB total
  (saving ~61 KiB), JPEG q72 near 224 KiB. Not swapped blind: art
  quality and iOS WebP handling need a visual check on device first.
- Emoji pack 135.4 KiB / 16 designs at 128px: fine, do not upscale.
- Runtime deps: 5 (expo, expo-file-system, expo-status-bar, react,
  react-native). No charting/animation/navigation tax; gradients,
  sparklines, routing hand-rolled. Keep the count there.
- Hermes enabled, release minify on. Last release JS bundle on disk
  1,704.4 KiB (built 2026-12-31); a floor, not current truth, until
  the next release build re-measures it.

## Proposed / gated

- Proposed: split App.tsx screens behind lazy imports; named imports
  for multiverse; hero re-encode after on-device visual check.
- Gated: device smoke (TalkBack pass + hero art check), keystore
  backup, Play answers, explicit publish approval. No APK built,
  nothing published in this lane.
