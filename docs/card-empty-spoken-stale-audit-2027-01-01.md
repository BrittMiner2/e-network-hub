# Card collection empty state, spoken labels, stale count truth, audit + Hermes S12; Jan 1, 2027 (Lane 4q)

Smooth pocket, every door speaks its name. The card collection
stops dead-ending on a plain line, unowned cards stop speaking
"Add to deck" when a tap cannot add them, and the search field
stops hard-coding a card count that can go stale. This is the
next empty-state candidate Lane 4p named, built filter-aware.
Nothing published, no account, no spend, no APK built, no device
test claimed, no WebP swap, no rewards decision.

## WARNING: do not overwrite the shell

App.tsx is the Lane 4g shell (15.0 KiB, untouched this lane; Home
eager, six tabs lazy). Never paste a monolith App.tsx over it.
Card helpers are pure in src/games/galactic.ts wired in
src/screens/ESchool.tsx (Play lane, collection-deck anchor), and
the audit/Hermes refresh is scripts/audit-bundle.cjs plus
scripts/hermes-profile-packet.cjs. Catalog unchanged: 51
catalogued, 50 visible with Rewards flag-hidden.

## Built: collection empty state, filter-aware

Audit findings, all fixed:
- A no-match or filter-empty collection dead-ended at one plain
  note line. It now renders the shared EmptyState block with
  announce (the state changes under the reader as filters move),
  a title naming the query or the filters, and honest next steps:
  try a suggestion, clear filters, or open packs for missing
  cards at 150 E Points, no real money, no cash prize
  (cardCollectionEmptyCopy, pure, test-locked).
- Suggestion chips are verified against the CURRENT
  ownership/type/rarity filters with the search replaced
  (cardSearchSuggestions): a term that only matches outside the
  standing filters never renders, because tapping it would
  dead-end again. Near-miss terms rank first (wll finds wall),
  then verified starters (wall, garden, blessing, legendary,
  emberia, luxoria vocabulary); six at most. A matching query
  shows no chips. An impossible filter (owned Prismatic with
  none owned) offers no lying chips and the empty copy says so
  plain, pointing at clear filters and packs instead.
- Clear card search (query only, filters standing stay) now sits
  beside Clear filters, so one tap never throws away filter work
  the reader meant to keep.

## Built: spoken labels

- The search field is a labelled search role with hint; the
  status line is a polite live region naming count, filters
  standing and sort (cardSearchStatusLine), so TalkBack hears
  "No cards shown of 72; owned only; rarity Prismatic" instead
  of silence.
- Card buttons speak the real action first
  (cardAccessibilityLabel): Remove from deck, Add to deck, Not
  owned yet (tap explains), or Deck full at 8 (tap explains),
  then name, type, rarity, realm, power, cost, copies owned,
  deck state, fusion/foil, keyword and effect. An unowned card
  never speaks Add to deck.
- Ownership buttons speak selected state; type/rarity/sort cycle
  buttons speak current value and the next tap's value
  (cardOwnershipAccessibilityLabel, cardCycleAccessibilityLabel);
  Clear filters and Clear card search state their scope.
- Repeated buttons in the same Play stack name their subject:
  Fuse speaks card, fusion level and copies owned; both Awaken
  buttons speak card, next level, E Points plus item cost and
  have-count; set-bonus Claim speaks set, progress and the
  once-only payout; base Upgrade speaks name, next level and
  cost. Maxed/claimed states speak maxed/claimed, not a verb.

## Built: stale count truth

- The placeholder hard-coded "Search 72 cards"; it now reads
  CARDS.length, and the field label and status line count from
  the same source, so a future card wave cannot leave stale copy
  behind. The older wiring assertion was updated to the dynamic
  string.
- Audited, already true, left alone: pack cost and pity copy,
  online PvP/backend gates, ENET not-deployed copy, live/stale
  badge states, Finder catalog stale states (51/50).

## Built: audit + Hermes refresh

- npm run audit:bundle prices Lane 4q: 7 EmptyState uses counted
  from source, galactic 26.0 KiB lazy behind E School with a
  galacticBytes JSON field, emojiPack and commerce unchanged
  lazy behind More/Pro, eager closure unchanged by this lane.
  Finder catalog reads 51 surfaces counted from source (50
  visible with Rewards flag-hidden).
- Current truth recomputed: app source 884.1 KiB across 45 files,
  shell 15.0 KiB with 6 lazy tabs, bundled assets 421.3 KiB
  across 19 files, eager closure 187.4 KiB across 15 files
  (Hermes packet), rewards 104.3 KiB across 5 files lazy and
  flag-hidden, staged WebP still not bundled, C1 to C5 none cut.
- Hermes packet: stale-APK line reads predates Lanes 4g to 4q,
  scenario S12 covers the card empty state and spoken labels on
  device beside S11, protocol names S10/S11/S12 notes. Device
  columns stay blank; nothing here is a measured frame time or
  a heard label.

## Tests

- 16 new Lane 4q logic guards: suggestions verified under
  standing filters, matching query shows no chips, owned-only
  suggestions never dead-end, impossible filter offers no chips,
  near-miss ranking, status line, empty copy, card spoken label
  (add/remove/fusion/foil), unowned and deck-full never speak
  add, filter labels, collection wiring, repeated-button labels,
  stale count removal, audit galactic field, Hermes S12, catalog
  51/50 unchanged. Older assertions updated for the dynamic
  placeholder, the 4g to 4q stale-APK line and the S1 to S12
  checklist gate.
- Typecheck clean. Logic 1068 PASS, 0 FAIL by direct count (1046
  at Lane 4p close, plus Lane 3s Finder guards landed in
  parallel and the 16 Lane 4q guards). Rewards 31 + 8 PASS,
  untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. Next empty-state candidates are the remaining plain
  note lines in E School Daily/Tools stacks; each needs its own
  state-aware pass, not a copy-paste.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (card no-match chips spoken and tapped under
  standing filters, unowned/deck-full labels heard, cycle
  buttons naming next value, Hermes S1 to S12, plus every Lane
  4g to 4p gate), keystore backup, Play answers, explicit
  publish approval. No APK built, nothing published in this lane.
