# E School sub-tabs + hero re-encode compare; Jan 1, 2027 (Lane 4h)

Smooth pocket, shorter scroll. One save, four stacks, no card lost.
Nothing published, no account, no spend.

## WARNING: do not overwrite the shell

App.tsx is the Lane 4g shell (11.7 KiB, 187 lines; Home eager, six
tabs lazy). Never paste a monolith App.tsx over it. Screen bodies live
in `src/screens/`; E School is reached through its lazy import. A
logic guard now fails if the shell grows past 40 KiB, loses the lazy
E School import, or regains Multiverse card bodies.

## Built: E School Play / World / Daily / Tools lanes

- Render-only split inside `src/screens/ESchool.tsx` (2,054 to 2,084
  lines). All state, handlers and the save shape stay in the one
  component; switching lanes changes only which card stack mounts, so
  progress cannot drop, duplicate or re-save on a lane switch.
- Hero, Surface Finder, Shared Wallet and the new lanes card stay
  always visible. Play is the default lane (Galactic Odyssey + ESC,
  existing game toggle); the wallet game buttons also land on Play.
- World holds the Multiverse stack (minions through Get Lost); Tools
  holds profiles, E Rainbow, perks, coach, heartbeat, proof board,
  insights, claimables, passport, builder quests, vault, studio,
  dapp catalog, ENET ledger and save export/import; Daily holds
  checklist, expedition/event, bounty/project, next unlocks, profile,
  login/rotation, achievements/goals and collection rewards.
- Card audit: all 60 pre-existing titled cards keep exact titles and
  order; the only addition is the lanes card itself. Cross-lane copy
  fixed where it pointed wrong (daily checklist quiz note, dapp
  catalog quest-passport entry).
- Accessibility: lanes are a `tablist` with `tab` roles, selected
  state and named labels, reusing the bottom tab styles (48dp+).
- Discovery: Surface Finder `where` strings and Command Deck action
  details now name the lane (World/Tools/Daily/Play) for every
  E School surface, so a search result never strands the player on
  the wrong stack.
- 14 new Lane 4h logic guards lock lanes, default, gate order, anchor
  cards, wallet outside gates, shell integrity and hero originals.

## Hero re-encode candidates: compared locally, NOT swapped

Both heroes are 1080x608. Candidates were encoded locally and viewed
side by side at display scale plus 100% center crops (compare sheet
saved outside the bundle). Originals stay bundled; no blind swap.

| Candidate | hero-network | hero-eschool | Total | Saving | PSNR vs original |
| --- | ---: | ---: | ---: | ---: | --- |
| Original JPEG | 127.9 KiB | 141.1 KiB | 269.1 KiB | - | - |
| JPEG q80 | 120.0 KiB | 131.2 KiB | 251.2 KiB | 17.9 KiB | 43.5 / 43.7 dB |
| JPEG q72 | 104.4 KiB | 114.8 KiB | 219.2 KiB | 49.9 KiB | 35.3 / 35.5 dB |
| WebP q80 | 91.4 KiB | 104.1 KiB | 195.5 KiB | 73.6 KiB | 36.4 / 36.1 dB |
| WebP q72 | 69.9 KiB | 81.1 KiB | 151.0 KiB | 118.1 KiB | 34.6 / 34.2 dB |
| 864w JPEG q80 | 75.0 KiB | 83.3 KiB | 158.3 KiB | 110.8 KiB | resized |

Visual verdict: at display size original, JPEG q72 and WebP q80 are
indistinguishable on both heroes. At 100% crop, JPEG q72 softens
slightly in dark gradients; WebP q80 holds ring and waterfall edges
cleaner with a marginally smoother starfield. Recommendation when
the gate clears: WebP q80 (best saving per quality point), JPEG q72
if a format change is unwanted. WebP q72 and the 864w resize save
more but spend detail the art is selling; not recommended.

## Tests + bundle

- Typecheck clean. Logic 856 PASS at lane close (14 new Lane 4h guards). Rewards
  39 PASS (31 + 8).
- Bundle audit: app source 785.0 KiB / 42 files; ESchool 209.6 KiB
  evaluates on first E School open, and now mounts one lane stack at
  a time. Assets unchanged 421.3 KiB; heroes still 269.1 KiB
  originals. Runtime deps still 5. Last release JS bundle on disk is
  still the Dec 31 floor (1,704.4 KiB); only a release build
  re-measures it.

## Proposed / gated

- Proposed: swap heroes to WebP q80 after the device check; extract
  lane card stacks into lazy child modules only if a future profile
  shows mount cost, since state sharing makes that cut riskier than
  this render gate.
- Gated: device smoke (each lane first-open, lane switch mid-battle
  and mid-dungeon, TalkBack lane pass, hero art on Aerick moto g),
  keystore backup, Play answers, explicit publish approval. No APK
  built, nothing published in this lane.
