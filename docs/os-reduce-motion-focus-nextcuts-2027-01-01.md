# OS reduce motion + TalkBack focus landing + next-cut audit; Jan 1, 2027 (Lane 4l)

Smooth pocket, still when you say still. The system switch counts now,
not just the app switch; focus follows the landing for TalkBack hands;
the next bundle cuts are ranked with evidence and none of them cut.
Nothing published, no account, no spend, no APK built, no device test
claimed.

## WARNING: do not overwrite the shell

App.tsx is the Lane 4g shell (14.9 KiB after this lane; Home eager, six
tabs lazy). Never paste a monolith App.tsx over it. This lane added two
imports, the OS-flag hook and the effective-motion OR, and one prop to
More; logic guards fail if it grows past 40 KiB or loses the lazy
imports. Motion resolution lives in src/anchors.ts (pure), OS flag
reading in src/osAccessibility.ts, focus wiring in src/scrollAnchors.tsx.

## Built: OS reduce-motion flag alongside the in-app setting

- `useOsReduceMotion()` reads `AccessibilityInfo.isReduceMotionEnabled()`
  on mount and follows `reduceMotionChanged` live, so flipping the system
  switch with the app open takes effect on the next landing. Cleanup
  removes the listener on unmount.
- Tri-state honest: null means unread or the native query failed, never a
  guessed off. `resolveReduceMotion(inApp, os)` in src/anchors.ts is the
  OR with the source named (both / app / os / none) plus osKnown, and
  the shell passes the effective value to the anchor scroller, so glide,
  pulse and still outline all obey either switch.
- Truthful copy: Settings row still reads "Reduce motion; instant card
  landings, still outline, no pulse" with on/off now showing the
  effective state, and a status line under it names the holding switch:
  "System reduce motion on; instant landings, still outline, no pulse,
  even with the app switch off", "On in app and system; ...", "Off in
  app; system flag unread on this device; smooth glide in, gold pulse
  on landing", and the rest of the matrix, test-locked word for word in
  spirit. Either switch on keeps landings still; the note says so plain.
- Scope honesty: reduce motion governs card landings (glide, pulse,
  focus timing). No other animation system exists in this build to
  reduce, and the copy claims no more than that.

## Built (prototype, device-gated): TalkBack focus after anchor landing

- `useScreenReaderEnabled()` mirrors the same tri-state pattern
  (`isScreenReaderEnabled()` + `screenReaderChanged`). Focus moves only
  when a screen reader is known on; unknown or off leaves the focus
  order untouched, so sighted flow never gets its focus yanked.
- Pure plan `anchorFocusPlan` in src/anchors.ts: landed + screen reader
  on means focus after 120ms under reduce motion (instant landing) or
  650ms after a glide (settled, pulse already ringing); anything else,
  no focus move. Exhausted anchor retries land nothing and focus
  nothing.
- Wiring in the scroller: generation-guarded timer on the same cancel
  list as the ring, so a tab-bar tap or a newer landing cancels the
  pending focus move. Current RN route first,
  `AccessibilityInfo.sendAccessibilityEvent(node, 'focus')`;
  `setAccessibilityFocus(findNodeHandle(node))` is its deprecated twin
  in RN 0.88 and rides only as a fallback inside try/catch. A failed
  focus send leaves focus put; the scroll already landed.
- Gated, not claimed: whether TalkBack settles on the Anchor wrapper or
  its first readable child, and whether swipe order continues cleanly
  from the landed card, is a device verify on Aerick moto g with
  TalkBack on (Finder same-tab, cross-tab quiz/minions, reduce-motion
  landing, TalkBack-off control). Keep / adjust / pull is decided from
  that run before any feature claim; the 1.1.8 checklist carries it as
  an exact gate. If the wrapper does not take focus, the next step is
  an accessible header target inside Card, not a louder announce.

## Built: bundle / lazy next-cut audit, evidence only (`npm run audit:next-cuts`)

Offline, read-only. Static import graph from the shell: app source
834.3 KiB across 45 files, eager closure 153.5 KiB across 14 files,
6 lazy roots. Largest modules classified eager / lazy-via / shared with
importer counts (ESchool 212.4 KiB lazy, progression 89.1 and
multiverse 70.3 lazy via E School, commandDeck 35.4 eager, rewards
modules 83.4 KiB across 4 files lazy and flag-hidden, liveData 21.8
eager, LivePanels 17.4 eager). Ranked candidates, none cut:

- C1 E School lane extraction: biggest module, 125 useState hooks, body
  recomputes every render; gate is Hermes S4/S5 past 250ms first-open
  or 120ms switch with mount over half; highest regression risk, state
  and save live in the body.
- C2 commandDeck catalog split: 35.4 KiB eager, logic needed at cold
  start, the 50-surface catalog is data; gate is commandDeck named in
  Hermes S1 cold-start top self-time; id drift breaks landings silent.
- C3 Rewards behind the flag: already lazy, tab hidden; bundle bytes
  stay until a build-variant decision by Aerick; no silent exclude.
- C4 Hero WebP swap: staged Lane 4k, saves 73.6 KiB bundled; gate is
  the on-device visual check under scrim and type, size never swaps art.
- C5 LivePanels / design components eager trim: first-paint surfaces;
  gate is Hermes S1/S2 naming them; lazy here trades cold start for
  visible pop-in.

Rule stated in the script and here: lazy defers evaluation, not bundle
bytes; Hermes ships every module. No risky split without Hermes data.
`--json` emits the same packet machine-readable.

## Built: 1.1.8 readiness checklist refreshed (docs/release-1.1.8-checklist.md)

Still READY, NOT BUMPED; source stays 1.1.7 / versionCode 9 everywhere.
Change set now records P0 plus Lanes 4g to 4l. New exact gates:
pre-bump Aerick decisions (hero WebP swap-or-keep, TalkBack focus
keep/adjust/pull, rewards variant), bump steps unchanged plus CI
artifact name and the two audit scripts in the re-run list, and device
gates expanded: rebuilt APK first (disk APK predates 4g to 4l), lazy
tab first-opens, anchor pulse / in-app still / system-flag still
landings with Settings copy matching the holding switch, TalkBack
order after scroll, Hermes packet S1 to S8, hero visual, keystore,
Play signing, privacy URL, data-safety, explicit publish approval.

## Tests

- 9 new Lane 4l logic guards: resolver matrix (both/app/os/none plus
  unread OS), status copy naming the holding switch, focus plan matrix
  (120/650/no-move), OS flags read live tri-state, shell passes the OR
  and stays a shell with 6 lazy tabs, More copy truth, focus wiring
  gated and generation-guarded, next-cut audit evidence-only with no
  split performed, 1.1.8 checklist exact gates and version unbumped.
- Typecheck clean. Logic 972 PASS, 0 FAIL. Rewards 31 + 8 PASS.
- Bundle audit: app source 834.3 KiB / 45 files; shell 14.9 KiB with
  6 lazy tabs; bundled assets unchanged, staged WebP still not bundled.

## Proposed / gated

- Proposed: accessible header focus target only if the device run shows
  the Anchor wrapper does not take TalkBack focus; lane extraction,
  catalog split or body memo only on Hermes packet evidence; hero WebP
  swap after the device visual check.
- Gated: rebuilt APK from current source, then device smoke on Aerick
  moto g (lazy tabs, anchor pulse, in-app and system reduce-motion
  still landings, TalkBack focus order, Hermes S1 to S8, hero art under
  scrim), keystore backup, Play answers, explicit publish approval.
  No APK built, nothing published in this lane.
