# Finder empty state + spoken snapshot ages + deck stale truth + audit refresh; Jan 1, 2027 (Lane 4o)

Smooth pocket, honest age, spoken plain. The Finder stops
dead-ending, TalkBack stops reading ages as bare letters, and the
Command Deck stops hiding a two-day-old snapshot behind vague
words. Nothing published, no account, no spend, no APK built, no
device test claimed, no WebP swap, no rewards decision.

## WARNING: do not overwrite the shell

App.tsx is the Lane 4g shell (15.0 KiB, untouched this lane; Home
eager, six tabs lazy). Never paste a monolith App.tsx over it.
Finder suggestions are pure in src/commandDeck.ts wired in
src/screens/shared.tsx, spoken ages are pure in src/watchlist.ts
and src/liveData.ts wired through Watchlist, E School,
src/investmentInsights.ts and src/LivePanels.tsx, deck stale truth
lives in src/commandDeck.ts reading src/watchlist.ts as its single
source, and the audit is scripts/audit-bundle.cjs plus the Hermes
packet in scripts/hermes-profile-packet.cjs.

## Built: Surface Finder empty state

Audit findings, both fixed:
- An empty query showed only a status line; a first-time user had
  to guess the catalog vocabulary. It now offers six starter
  searches (minions, quiz, wallet, save, boss, privacy) as
  labelled buttons; the status line says each one matches.
- A no-match query dead-ended at "Try a shorter word." It now
  offers near-miss catalog words first (minon finds minions,
  walet finds wallet; edit distance at most 2, same first letter),
  then the starters, capped at six.
- Every suggestion is verified against searchSurfaces before it
  can render (surfaceFinderSuggestions, pure, test-locked), so a
  chip can never lead to another empty state, and the Rewards
  vocabulary stays hidden while its flag hides the tab. Tapping a
  chip fills the search and keeps the field focused, keyboard
  kept, matches below; the spoken label and hint say exactly
  that. A matching query shows no chips.

Not claimed: chip order, spoken announcement and keyboard
behaviour on Aerick moto g are a device verify on the rebuilt APK,
Hermes scenario S10, same gate as the Lane 4m and 4n Finder work.

## Built: snapshot age spoken labels

- Visual shorthand stays terse (1d 21h old, 5 min old, 10m ago,
  retry in 45s); the spoken twin spells every unit out with exact
  pluralisation (1 day 21 hours old, 5 minutes old, 10 minutes
  ago, retry in 45 seconds). Same minutes, same never-fresh
  unknown, only the words a screen reader speaks change:
  formatSnapshotAgeSpoken, snapshotAgeSpokenLabel,
  pickSnapshotAgeSpokenLabel and dataAgeSpokenLabel in
  src/watchlist.ts, timeAgoSpoken and the badge spokenLabel in
  src/liveData.ts, all pure and test-locked.
- Wired where ages are spoken: the board Age and staleness row in
  Watchlist and E School (Row gained an optional accessibility
  label, collapsing to one stop only when one is passed), each
  pick note in both screens (full note kept, age swapped spoken),
  investment insight watchlist and paper notes
  (dataAgeSpokenLabel on every insight, watchlistAgeSpokenLabel
  on the board), the live badge (LiveBadge accessibilityLabel),
  quote-card source prints and news-item labels.
- Audited, left alone: visual labels, the 120-minute watchlist
  and paper stale thresholds, the 15-minute live-insight
  threshold, and the insight reply text (a written reply keeps
  the visual age).

## Built: Command Deck stale truth

- The deck watchlist card said "labelled stale when old" while
  the snapshot was already 1 day 21 hours old. It now states the
  exact print and spoken age from src/watchlist.ts (single
  source, imported, no duplicated date to drift) and says STALE,
  refresh before briefing use, in title and detail once past the
  120-minute rule; inside the fresh window it states the age and
  the window plain. Education only, no trigger no trade, kept.
- The briefing card claimed a "fresh dated board" for an edition
  not yet published; it now tells the reader to read the dated
  board on the edition itself.
- Finder catalog names claimed Live Market and Live News in
  every state; they now read Market board and News wire with
  honest stale states, the where line names the badge states,
  and live stays a search keyword so live market and live news
  still find them. Surface ids and deep links unchanged.
- Audited, already true, left alone: minion timers, login and
  quiz date gates, ENET not-deployed copy, onboarding counts.

## Built: audit refresh

- npm run audit:bundle, still offline and read-only, now prices
  the Lane 4o eager cost it introduced: commandDeck 43.4 KiB
  plus watchlist 12.8 KiB in the eager closure for single-source
  deck stale truth, and counts the Finder catalog from the
  SURFACE_CATALOG section of source (50 surfaces; a first cut
  counted daily quests too and read 57, caught and scoped).
  --json carries commandDeckBytes, watchlistBytes and
  surfaceCatalogCount beside the Lane 4n fields.
- Current truth recomputed: app source 870.1 KiB across 45
  files, shell 15.0 KiB with 6 lazy tabs, bundled assets
  421.3 KiB across 19 files, eager closure 186.6 KiB across 15
  files (Hermes packet; the watchlist import is the new eager
  file), rewards 104.3 KiB across 5 files lazy and flag-hidden,
  staged WebP still not bundled, C1 to C5 none cut.
- Hermes packet refreshed: the stale-APK line now reads predates
  Lanes 4g to 4o, and scenario S10 covers the Finder empty state
  and spoken ages on device, TalkBack notes in the protocol.
  Device columns stay blank; nothing here is a measured frame
  time or a heard label.

## Tests

- 10 new Lane 4o logic guards: verified starters, near-miss
  suggestions with matching-query and rewards-hidden rules,
  chip wiring, spoken age matrix with plurals and unknown,
  board/pick/insight spoken ages, timeAgo spoken twin, spoken
  wiring across rows, notes, badge, quotes and news, deck stale
  and fresh cards exact, briefing and catalog stale truth with
  live still searchable, audit computed fields and Hermes S10.
  Two older assertions updated for the new shapes: the Lane 4m
  badge objects now carry spokenLabel, and the Hermes stale-APK
  line reads 4g to 4o.
- Typecheck clean. Logic 1023 PASS, 0 FAIL by direct count.
  Rewards 31 + 8 PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. If Hermes S1 names the eager watchlist import, the deck
  age can move behind a lazy read; until then single-source
  truth beats a duplicated date.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (Finder starter and typo chips spoken and
  tapped, spoken ages heard on the board row, pick notes and
  badge, deck stale card read plain, Hermes S1 to S10, plus
  every Lane 4g to 4n gate), keystore backup, Play answers,
  explicit publish approval. No APK built, nothing published in
  this lane.
