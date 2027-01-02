# Emoji + Pro empty states, spoken labels, stale cadence truth, audit + Hermes S11; Jan 1, 2027 (Lane 4p)

Smooth pocket, every door speaks its name. The emoji search stops
dead-ending, Pro buttons stop repeating bare verbs to TalkBack, and
the Ideas tab stops claiming a cadence the app cannot prove.
Nothing published, no account, no spend, no APK built, no device
test claimed, no WebP swap, no rewards decision.

## WARNING: do not overwrite the shell

App.tsx is the Lane 4g shell (15.0 KiB, untouched this lane; Home
eager, six tabs lazy). Never paste a monolith App.tsx over it.
Emoji helpers are pure in src/emojiPack.ts wired in
src/screens/More.tsx, Pro labels and empty copy are pure in
src/commerce.ts wired in src/screens/Pro.tsx, the shared
EmptyState announce flag lives in src/design/components.tsx wired
in src/LivePanels.tsx, and the audit/Hermes refresh is
scripts/audit-bundle.cjs plus scripts/hermes-profile-packet.cjs.

## Built: emoji search empty state + spoken labels

Audit findings, all fixed:
- A no-match emoji search dead-ended at one plain line. It now
  offers six verified starter searches (fire, moon, delta, stage,
  gold, eye) on empty and no-match queries, each verified against
  searchEmoji before it can render (emojiSearchSuggestions, pure,
  test-locked), plus a Clear emoji search button whenever a query
  stands. A matching query shows no chips.
- The match count was silent. The status line is now a polite live
  region with honest counts (emojiSearchStatusLine), the field is
  a labelled search role with hint, and each design button speaks
  name, selected state, meaning and Discord code
  (emojiDesignAccessibilityLabel) instead of name alone.
- Share/link notes in More are polite live regions; Settings
  toggles speak current state before the action (destructive
  confirmation, large text, app reduce-motion switch with the
  system-switch hint, first-steps shown/hidden with its count).

## Built: Pro empty states + spoken labels

- Empty cart and empty order history were plain note lines; they
  now use the shared EmptyState block with honest next steps
  (CART_EMPTY_*, ORDERS_EMPTY_* in src/commerce.ts): persists on
  device, no payment taken, 7-day unpaid expiry.
- Repeated buttons named nothing out loud. Add to cart, One more,
  One less and Remove now speak item, price, quantity and line
  total (catalogAddAccessibilityLabel, cartQtyAccessibilityLabel);
  order rows speak id, date, total, status and nothing charged
  (orderAccessibilityLabel); share/cancel/expire and place-order
  labels state the no-charge truth, and place-order says cart
  empty when it is. The Pro status note is a polite live region.
- EmptyState gained an opt-in announce flag: live market/news
  loading and unreachable details announce politely as they change
  under the reader; static cart/order empties stay quiet until
  reached. Header role and visual treatment unchanged.

## Built: stale cadence truth

- Ideas claimed "Fresh ideas, published as they are made" and the
  stream facts claimed a fresh idea every 5 minutes and new
  research every 11 minutes; the app proves none of that and the
  queue is approval-gated. Tagline and facts now state the real
  rule: publishing runs on Facebook, not in this app; single
  publish, verified live before the next; verified material banked
  before use with dated sources. Ideas link note is a live region.
- Audited, already true, left alone: live panel titles follow
  badge state (LIVE/STALE/UNREACHABLE/CONNECTING), deck stale
  card, Finder catalog stale states, ENET not-deployed copy,
  Pro launch-price and payment-blocked copy.

## Built: audit + Hermes refresh

- npm run audit:bundle prices Lane 4p: 6 EmptyState uses counted
  from source, emojiPack 8.4 KiB and commerce 11.6 KiB lazy behind
  More/Pro, eager closure unchanged by this lane; --json carries
  emojiPackBytes, commerceBytes and emptyStateUses. Finder catalog
  reads 51 surfaces counted from source (streak-sync landed after
  Lane 4o; 50 visible with Rewards flag-hidden).
- Current truth recomputed: app source 876.1 KiB across 45 files,
  shell 15.0 KiB with 6 lazy tabs, bundled assets 421.3 KiB across
  19 files, eager closure 187.3 KiB across 15 files (Hermes
  packet), rewards 104.3 KiB across 5 files lazy and flag-hidden,
  staged WebP still not bundled, C1 to C5 none cut.
- Hermes packet: stale-APK line reads predates Lanes 4g to 4p,
  scenario S11 covers emoji/Pro empty states and spoken labels on
  device beside S10, protocol names S10/S11 notes. Device columns
  stay blank; nothing here is a measured frame time or a heard
  label.

## Tests

- 17 new Lane 4p logic guards: verified emoji suggestions with
  matching-query rule, status lines, design spoken label, catalog
  and cart spoken labels, order spoken label, empty copy, More/Pro
  wiring, settings toggle state, stale cadence removal, live
  EmptyState announce count and opt-in wiring, audit computed
  fields, Hermes S11. Three older assertions updated for the new
  stale-APK line (4g to 4p) and Hermes S1 to S11 checklist gate.
- Typecheck clean. Logic 1046 PASS, 0 FAIL by direct count (1023
  at Lane 4o close, plus streak-sync and Lane 4p guards).
  Rewards 31 + 8 PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. Card-collection search in E School is the next empty-state
  candidate (filter-aware suggestions need the owned/missing/deck
  state, so it waits for its own lane, not a copy-paste).
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (emoji no-match chips spoken and tapped, design
  labels heard, Pro empty states and repeated-button labels,
  settings toggle state, Hermes S1 to S11, plus every Lane 4g to
  4o gate), keystore backup, Play answers, explicit publish
  approval. No APK built, nothing published in this lane.
