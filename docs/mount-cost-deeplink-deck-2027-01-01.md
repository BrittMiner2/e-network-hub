# Mount-cost packet + Command Deck polish + deep-link audit; Jan 1, 2027 (Lane 4i)

Smooth pocket, every door named. The deck lands you on the right stack,
every surface has a link, and the mount numbers are measured, not vibes.
Nothing published, no account, no spend.

## WARNING: do not overwrite the shell

App.tsx is the Lane 4g shell (now 12.7 KiB; Home eager, six tabs lazy).
Never paste a monolith App.tsx over it. This lane edited it surgically;
logic guards fail if it grows past 40 KiB or loses the lazy imports.

## Built: deep links for every surface (audit found tab-only routing)

Audit base: 50 catalogued surfaces, but links stopped at 7 tabs and
E School routes dropped the player on Play whatever lane the surface
lived in. Finder results inside E School showed "this tab" with no
button, so searching minions from Play stranded you. Fixed end to end:

- `enetworkhub://surface/<id>` for all 50 surfaces (49 resolve in the
  Play-default build; the Rewards surface stays dead while its flag
  hides the tab, exactly like its tab link). Finder results print the
  surface link on their face.
- Lane links: `enetworkhub://e-school/play|world|daily|tools`, plus
  bare `world` / `daily` / `tools`. Bare `play` stays the legacy
  Rewards alias, gated as before; Play is `e-school/play`.
- One route type (`HubRoute` / `HubNavigate` in src/navigation.ts)
  shared by shell, deck, Finder and links. The shell carries a lane
  request with a nonce into E School; it only flips the render gate,
  same as tapping the lane tab, so state and save never move.
- Catalog entries carry an explicit lane (33 of 34 E School surfaces;
  shared wallet is always visible above the lanes). Tests lock lane
  against the where-string so they cannot drift apart silent.
- Rejected, app stays put: unknown surface, bad lane, extra path,
  foreign scheme, action words (`enetworkhub://claim`). Query strings
  are ignored; `surface/minions?claim=1` navigates and claims nothing.
  Navigation only, as always: no link buys, claims, signs or publishes.
- Cross-tab buttons audited too: Watchlist insights now lands in Tools
  (where the card lives), Ideas play button lands in Play.
- External links audited: 10 openURL sites, all https (Facebook, X,
  Discord, GitHub releases/repo), one mailto, validated https news
  links, and erainbow:// routes (unsigned quest-proof intent, install
  fallback named on failure). No javascript:, no bare http, no
  unvalidated user URL opened. Manifest browsable filter and app.json
  scheme both carry enetworkhub; an APK rebuilt from current source is
  still required before any of this is testable on device.

## Built: Command Deck surfacing polish

- Go buttons land on the exact lane: minions World, login and
  board-clear Daily, quiz Play, ENET ledger Tools. Rows say it plain:
  "now; E School World lane", urgency in words (now / today / next /
  when ready), number stays internal.
- Deck re-reads the save on pull-to-refresh and settings change
  (useMemo), instead of freezing at first mount; the card says so.
- Waiting count surfaced ("3 moves waiting now; ranked smooth, top
  first") and overflow named ("Plus N more ranked moves below the top
  five") instead of silently slicing.
- Onboarding-next dropped from urgency 85 to 45 and respects the hide
  toggle; it was crowding earned actions out of the top five and
  nagging after the checklist was hidden. The checklist itself still
  sits on Home below the deck.

## Mount-cost packet (`npm run profile:mount`, offline, read-only)

Static proxy, not frame time. Counts what each surface must evaluate
and mount so a device profile has a baseline to beat:

| Surface | KiB | Cards | Btn | Row | Map | useState |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| App shell + Home (eager) | 12.7 | 5 | 10 | 6 | 5 | 5 |
| Ideas (lazy) | 2.2 | 2 | 3 | 1 | 1 | 1 |
| Watchlist (lazy) | 6.1 | 3 | 3 | 4 | 3 | 6 |
| E School (lazy, all lanes) | 209.8 | 61 | 184 | 169 | 124 | 125 |
| Rewards (lazy, flag-hidden) | 20.6 | 0 | 9 | 22 | 8 | 7 |
| Pro (lazy) | 8.2 | 5 | 10 | 7 | 6 | 2 |
| More (lazy) | 10.2 | 6 | 6 | 6 | 5 | 4 |
| LivePanels (eager via Home) | 16.3 | 0 | 0 | 0 | 2 | 4 |
| shared primitives (eager) | 8.9 | 1 | 1 | 1 | 1 | 1 |

E School internals, one lane mounts at a time (Lane 4h):

| Segment | KiB | Cards | Btn | Row | Map |
| --- | ---: | ---: | ---: | ---: | ---: |
| Body pre-return (every render) | 88.3 | 0 | 0 | 0 | 10 |
| Always-visible (hero/finder/wallet/lanes) | 2.6 | 2 | 3 | 3 | 1 |
| Lane World | 21.5 | 9 | 66 | 19 | 28 |
| Lane Tools | 35.2 | 15 | 51 | 49 | 21 |
| Lane Daily | 17.0 | 8 | 11 | 43 | 6 |
| Lane Play / Galactic | 17.0 | 9 | 26 | 26 | 20 |
| Lane Play / ESC | 28.2 | 18 | 27 | 29 | 38 |

Reading: cold start evaluates the 12.7 KiB shell plus 88.2 KiB of
direct local imports (commandDeck 27.2 is the fattest; it carries the
catalog Home needs, honest weight). E School first-open evaluates
209.8 KiB once, then mounts one lane: Tools is the heaviest stack,
ESC the widest card count, World the most buttons. The real recurring
cost is the 88.3 KiB component body: 125 useState hooks and every
derived value recompute on every render whatever lane is open. That,
not card count, is what a device profile should interrogate first;
lane extraction only pays if the profile shows mount, not body, cost.

Device packet (gated, Aerick moto g, rebuilt APK): Hermes sampling
profile on cold start, each lazy tab first-open, each lane first-open
and lane switch mid-battle; record JS thread busy time per step
against this table. Extract a lane into a lazy child module only if
its mount shows up hot; memoize derived body values only where the
profile names them. No blind refactor on static counts.

## Tests

- 24 new Lane 4i logic guards: every surface link resolves to its own
  tab+lane, Rewards gating, unknown/bad/action links rejected, query
  cannot act, catalog lane truth, deck lanes/waiting/urgency words,
  onboarding politeness, shell/lane-request/Finder wiring, profiler
  scripted.
- Typecheck clean. Logic 887 PASS, 0 FAIL. Rewards 31 + 8 PASS.
- Bundle audit: app source 793.0 KiB / 42 files; shell 12.7 KiB.

## Proposed / gated

- Proposed: scroll-to-card anchors for same-tab Finder results (needs
  layout measurement per card; lane routing covers the E School bulk
  today); hero WebP q80 swap (Lane 4h numbers stand).
- Gated: device smoke (deep link into each lane + a surface link,
  deck Go landing per lane, Hermes profile packet above, TalkBack),
  keystore backup, Play answers, explicit publish approval. No APK
  built, nothing published in this lane.
