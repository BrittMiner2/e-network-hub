# Scroll-to-card anchors + render memo audit; Jan 1, 2027 (Lane 4j)

Smooth pocket, land on the card. Finder, deck and surface links used
to drop you on the right tab and lane, then leave you hunting the
stack. Now the tap glides straight to the card itself, same tab
included, and the render body stops recomputing what did not change.
Nothing published, no account, no spend.

## WARNING: do not overwrite the shell

App.tsx is the Lane 4g shell (now 14.6 KiB; Home eager, six tabs lazy).
Never paste a monolith App.tsx over it. This lane edited it surgically;
logic guards fail if it grows past 40 KiB or loses the lazy imports.
Anchor measuring and retry live in src/scrollAnchors.tsx, pure math in
src/anchors.ts; the shell only names the surface and asks for the ride.

## Built: scroll-to-card anchors for the Finder, deck and deep links

- All 50 catalogued surfaces carry exactly one card anchor in source
  (47 `anchor=` cards plus live-market, live-news and e-play-rewards
  panel anchors), test-locked: no surface unanchored, none doubled.
- `HubNavigate(tab, lane, surfaceId)`: the shell lands tab and lane,
  then the scroller measures the card against the viewport and scrolls
  it to 12dp below the top. Retries at 0/80/240/600/1200ms ride out
  lazy-tab mount, lane flip and layout; exhausted retries stay put on
  the right tab, never scroll wild. Tab-bar taps cancel a pending
  landing and go top. Reduce-motion setting lands instantly.
- Same-tab Finder results now read "Go to card" and scroll; the old
  "scroll to the card named above" strand is gone.
- Play surfaces name their game toggle (Galactic 3, ESC 6) in the
  catalog, route and where-string, so quiz flips to ESC before the
  scroll measures; a Play anchor can no longer miss its stack.
- Command Deck Go buttons name their landing card (minions, login and
  board-clear to daily-checklist, quiz, ENET ledger, channels,
  watchlist board), and `enetworkhub://surface/<id>` links land on
  the card too. Navigation only, as always: no anchor claims, buys,
  signs or publishes; unknown ids stay put.
- First Steps anchor rides its conditional card; hidden or complete
  means no card and no deck nag, exactly as before.

## Built: render recompute memo audit, safe fixes only

Audit rule: memo only pure derived values on exact inputs, date values
keyed on the day so midnight still re-derives, claim handlers keep
reading fresh at tap time. No behavior change intended anywhere.

- LivePanels: the 5s badge/cooldown tick re-rendered every quote and
  headline and recomputed every sparkline. QuoteCard and NewsRow now
  memo on their data object plus a minute bucket; the tick touches
  only badge and refresh button. Quote/news lists memo on data.
- Design tokens: gradientBands interpolated 16 bands per card crown,
  bar and pill on every render; bands are pure in (stops, n) and now
  cache (capped 32, identity test-locked).
- Leaf memo where props are scalar: Row, Bar, GradientStrip,
  SectionHeader, Chip, Sparkline, LiveBadge, EmptyState, RefreshBtn,
  Rewards Row. Card, Btn, GlowCard, HeroBanner and PillButton stay
  plain on purpose; children and inline handlers change identity
  every render, so memo there would only add compare cost.
- E School body (runs every render, every lane): collection stats
  went from 17 calls per render to one memo; login offer, expedition
  and dungeon normalize collapsed from 4-6 calls each to one memo
  each (fresh reads kept inside claim handlers); bonuses, metrics,
  goals, weekly board, streak calendar, fish percent, coach snapshot
  and recommendation, passport quests, shown cards, live quote maps,
  featured, quiz index and AI tier all memo on exact inputs. Card
  filter vocabularies hoisted to module constants.
- Shell and screens: navigate and settings update are stable
  callbacks, Home symbols hoisted out of render, Finder search and
  catalog count memo, Watchlist quote map, Pro cart lines/total/count,
  More channel links hoisted, emoji search, Rewards summary (daily
  caps, memo on state plus day), provider gates and cashout check.

Still recomputing, deliberately: inline derived calls inside lane
render stacks (levelFromXp, progressPct and friends are cheap scalar
math), handler closures recreated per render (125 useState body), and
the whole lane stack re-render on any state change. Lane extraction
or handler stabilization waits for the Hermes device profile to name
mount or body cost first; no blind refactor on static counts.

## Tests

- 22 new Lane 4j logic guards: anchor math, clamp and junk-stays-put,
  retry exhaustion, id shape, 50 surfaces anchored exactly once, Play
  game split and toggle truth, route game carriage, deck landing
  cards, shell/Finder/E School wiring, band-cache identity, memo core
  presence and single-call counts. Two older guards (4h where-string,
  4i lane effect, 4i Finder button) updated to the new landing truth.
- Typecheck clean. Logic 929 PASS, 0 FAIL. Rewards 31 + 8 PASS.
- Bundle audit: app source 815.7 KiB / 44 files; shell 14.6 KiB with
  6 lazy tabs; eager direct imports 99.1 KiB (scrollAnchors 4.6 new).
  E School 212.3 KiB lazy, one lane mounted at a time. Source grew
  about 17 KiB this lane (anchors, memo deps, comments, plus parallel
  lane work preserved in commandDeck); runtime deps still 5.

## Proposed / gated

- Proposed: anchor highlight pulse on landing (needs the device
  visual check and a reduce-motion path), Hermes profile before any
  lane extraction, hero WebP q80 swap (Lane 4h numbers stand).
- Gated: device smoke on Aerick moto g with a rebuilt APK (Finder
  same-tab scroll, cross-tab surface link into ESC quiz and World
  minions, deck Go landings, reduce-motion instant land, TalkBack
  order after scroll, Hermes cold start and lane switches against
  the mount packet), keystore backup, Play answers, explicit publish
  approval. No APK built, nothing published in this lane.
