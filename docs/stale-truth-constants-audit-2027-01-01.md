# Stale-truth constants audit (Jan 1, 2027; Lane 4ag, 1.1.7 source, not published)

Scope: commandDeck, watchlist picks, Surface Finder catalog, store copy
and public copy counts, dates and claims. Shell (App.tsx, 15,346 bytes)
and Rewards modules untouched, byte lengths guard-pinned. Version stays
1.1.7 (versionCode 9). No C1 to C5 cut, publish, account, spend, APK,
device run, WebP swap or rewards decision. Visible and spoken labels
byte-identical, with one internal-comment correction documented below.

## Built

- Command Deck counts typed once as DECK_FRESH_START_POINTS,
  DECK_QUIZ_REWARD_POINTS, DECK_POINTS_PER_ENET (halfway threshold
  derived), DECK_EMOJI_DESIGN_COUNT and DECK_SKILL_LEVEL_CAP, each
  guard-pinned to its lazy source constant (profiles
  FRESH_START_POINTS, progression QUIZ_REWARD_POINTS, enet
  POINTS_PER_ENET, emojiPack EMOJI_PACK length, ESC level cap), so no
  lazy module is pulled into cold start. Market cadence needs no copy:
  liveData is already eager with Home, so the catalog live-market row
  reads MARKET_REFRESH_MS direct. Briefing labels derive from the
  edition hour and minute they name. Deck board-clear and daily-streak
  title ladders and the daily quest list are guard-pinned exact to
  progression and ESC GOALS.
- Watchlist: snapshot id date derives from WATCHLIST_UPDATED_ISO and
  WATCHLIST_PICK_COUNT derives from WATCHLIST_PICKS. Guards pin ranks
  1 to 6 in order, symbols exact to the live-data non-core watchlist
  names, stop below trigger below target1 below target2 on every pick,
  trigger on the correct side of the snapshot print for its kind
  (pullback-hold below, break/reclaim above), every print at or before
  the board updated print, source lines naming the Dec 30 print date,
  and the stale boundary exact: fresh at 120 minutes, stale at 121.
  Pick data itself unchanged: the Dec 30, 2026 snapshot is dated and
  labelled stale, never dressed as live; refreshing picks is a
  Watchlist Stream act with fresh prints, not an edit here.
- Catalog claims guard-pinned: live-market keywords carry every core
  live symbol, live-news row names every NEWS_FEEDS source, ENET gate
  stands with ENET_DEPLOYED false, Pro gate stands with no paid order
  state in commerce, Rewards gate string unchanged. Catalog stays 51
  entries, 50 visible with Rewards flag-hidden. Typed catalog counts
  removed from comments so comments cannot go stale against the
  catalog; the deck stale comment names WATCHLIST_STALE_AFTER_MINUTES
  instead of a typed minute count.
- Public copy: PUBLIC_COPY_CLAIMS types every stated count once
  (points per ENET, visible surfaces, cards, realms, skills, skill
  cap, fish species), guard-pinned to visibleSurfaceCatalog, CARDS,
  REALMS, SKILLS, FISH_SPECIES and POINTS_PER_ENET. The module stays
  pure data with no imports behind lazy More. Privacy permissions line
  guard-pinned to the manifest (internet and vibrate, storage removed,
  allowBackup true matching the Auto Backup line); legal affiliate,
  payment and Rewards-hidden lines guard-pinned, REWARDS_VISIBLE false
  by default.
- False-claim correction, internal only: the ESC fish codex comment
  said 24 named species after ten were added; FISH_SPECIES holds 34,
  which is what the store copy already stated. Comment corrected to
  34, no visible label changed.
- Stale script header removed: the logic check file carried a manual
  compile list that no longer matched package.json test:logic; the
  list now lives only in package.json, one source.

## Bundle price

This lane adds 1,572 eager bytes (commandDeck 48,348 to 49,576,
watchlist 13,136 to 13,480; constants and their rationale comments,
same eager file count, no lazy module pulled in) and 681 lazy bytes
(publicCopy 4,908 to 5,502 behind More, esc comment). Bundle audit and
next-cuts price the lane; Hermes S28 verifies exactness on the rebuilt
build. Parallel lanes move absolute totals, so this doc prices the
lane delta, not a tree total that races.

## Proposed, not built

- Store short description is 118 characters, over the Play 80-character
  short limit; full description and six-screenshot plan stand. The
  length is guard-pinned exact so drift fails loud, but shortening is
  Aerick copy, proposed here and not rewritten in this lane.
- Watchlist pick refresh: the board is stale by its own 120-minute
  rule and says so on Home, Watchlist and the deck card. Fresh picks
  need a dated Watchlist Stream board; none invented here.

## Gated, exact (C1 to C5 uncut)

- C1 E School lane extraction: no Hermes S4/S5 device data.
- C2 commandDeck catalog split: no Hermes S1 self-time naming it.
- C3 Rewards bundle bytes: build-variant decision for Aerick;
  no rewards decision in this lane.
- C4 Hero WebP swap: on-device visual check still owed.
- C5 LivePanels / components trim: no S1/S2 self-time naming them.
- Publish, APK rebuild, device smoke and Hermes S1 to S28 on Aerick
  moto g remain the release gates in docs/release-1.1.8-checklist.md.

## Guards

Logic guards pin constants to sources, exact visible strings, briefing
labels, ladder and quest parity, watchlist integrity and stale
boundary, catalog claims, public-copy claims and permissions truth,
store lengths, shell and Rewards byte lengths, version, and audit,
next-cuts, Hermes S28, README, checklist and this doc. Typecheck,
test:logic and test:rewards green before this lane is called built;
counts reported at close in README and the checklist.
