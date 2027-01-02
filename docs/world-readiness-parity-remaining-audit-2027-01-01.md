# World readiness parity remaining audit (Jan 1, 2027; Lane 4w, 1.1.7 source, not published)

Smooth pocket, plain truth: the last six World buttons Lane 4v left
speaking bare labels now read their standing from source before they
speak. All six had real handlers, so all six got wired; nothing was
invented and no payout figure changed.

## Built

- Same one spoken shape as Lanes 4u and 4v
  (`readinessAccessibilityLabel` in src/games/progression.ts,
  untouched this lane): ready speaks the visible verb, subject and
  exact standing; claimed and incomplete never speak the verb and
  tap explains.
- Pure readiness reads in src/games/multiverse.ts, each beside its
  handler and mirroring its gate order exactly:
  - `allianceCreateReadiness`: proposed name (blank reads
    incomplete, the screen still falls back to the default name),
    local profile members counted after dedupe and the member cap,
    and a standing alliance warns before the tap that the tap
    renames it or refreshes its member list while contributed
    points and claimed tiers stand. Repeatable and free, so never
    claimed; online alliances stay backend gated.
  - `allianceContributeReadiness`: no alliance first, then the
    bounded amount, then held points, same order as the handler;
    ready names hall total before and after, the sink, and the next
    tier reached or the exact shortfall, with the tier claim kept
    separate. A sink never reads claimed.
  - `tradeBoardReadiness`: posted today with snapshot offers still
    open reads claimed with the earliest expiry, and that gate reads
    before the no-cards gate, same order as the handler; a board
    whose snapshot offers all closed today can post again. Ready
    names the labelled snapshot offers, the bounded asking range
    and expiry date, standing snapshot offers replaced and escrowed
    offers kept. The seeded cards and asking prices are never
    spoken ahead of the tap; range only.
  - `escrowOfferReadiness`: card owned first, then asking price
    bounds; ready names the card, ask, copies held, the copy leaving
    the collection, expiry date and escrowed offers already open,
    and says plainly the asking price is not a payout. No fake
    buyers; repeatable while copies stand, so never claimed.
  - `expireOffersReadiness`: no stale offers reads incomplete with
    open count and earliest expiry (or no open offers); stale reads
    ready naming the count, snapshot offers past expiry and the
    escrowed cards refunded by name.
  - `settleOrdersReadiness`: mirrors settleOrders in book order,
    stale-day liquidity reset, expiry read before the cross, daily
    liquidity spent sequentially so a later order can rest only
    because an earlier one drank the pool. No open orders and
    nothing crossed or expired read incomplete with escrow standing
    and earliest expiry; ready names fill units and orders, the fee
    that burns, expired orders with escrow refunded and orders
    staying open. Exact fill proceeds are never spoken ahead of the
    tap; counts, quantities and escrow standing only.
- Single-source constants now price handler, readiness, visible
  label and spoken label alike, no second hard-coded figure:
  ALLIANCE_NAME_MAX_CHARS, ALLIANCE_MEMBER_CAP (normalize reads the
  same cap), ALLIANCE_DEFAULT_NAME, ALLIANCE_CONTRIBUTE_STEP / MIN /
  MAX, TRADE_BOARD_EXPIRY_DAYS, TRADE_BOARD_WANT_MIN / WANT_RANGE,
  ESCROW_OFFER_ASK_STEP / ASK_MIN / ASK_MAX / EXPIRY_DAYS, and the
  placeOrder fee note reads GE_FEE_PCT. The contribute and escrow
  visible labels render from their step constants, unchanged on
  screen.
- World lane wiring in src/screens/ESchool.tsx only; visible labels
  unchanged, spoken labels carry the state. App.tsx shell untouched
  at 15,346 bytes, 15.0 KiB with 6 lazy tabs; screen bodies stay in
  src/screens/.

## Bundle audit + Hermes

- Bundle audit Lane 4w line prices multiverse 107.4 KiB and
  progression 98.7 KiB lazy behind E School; app source 959.4 KiB
  across 45 files, shell 15.0 KiB with 6 lazy tabs, eager closure
  188.5 KiB across 15 files, rewards 104.3 KiB across 5 files lazy
  and flag-hidden, bundled assets 421.3 KiB across 19 files, staged
  WebP still not bundled, 19 EmptyState uses counted from source,
  Finder catalog 51 surfaces counted from source (50 visible,
  Rewards flag-hidden), C1 to C5 none cut.
- Hermes packet adds scenario S18 for the Lane 4w readiness labels
  beside S17; stale-APK line reads predates Lanes 4g to 4w,
  protocol names S10 to S18 notes. Device columns stay blank;
  nothing here is a measured frame time or a heard label.
- 1.1.8 checklist refreshed to Lane 4w (S1 to S18 gate), still
  READY, NOT BUMPED: source stays 1.1.7 / versionCode 9.

## Tests

- 12 new Lane 4w logic guards: alliance create blank, default,
  replace, refresh and member cap with normalize parity, contribute
  gate order with short points and tier standing, trade board range,
  expiry, claimed, same-day repost and gate order, escrow unowned,
  ask bounds, copies and expiry, expire none, open and stale with
  refunds named, settle none, uncrossed, fill plus expiry plus
  resting, sequential liquidity and stale-day reset, handler parity
  on outcomes and payouts for all six systems, spoken verb only when
  ready, button wiring with no bare labels left, audit Lane 4w line,
  Hermes S18, catalog 51/50 unchanged. Older assertions rolled to
  the 4g to 4w stale-APK line, the S1 to S18 checklist gate and the
  S10 to S18 protocol notes.
- Typecheck clean. Logic 1206 sync PASS plus the 7 fetch and radar
  checks after them, 1213 PASS lines at this read (1188 sync on the
  tree at lane start, plus the 12 Lane 4w guards and 6 parallel
  Lane 3ad finder guards landed during the lane). Rewards 31 + 8
  PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. The World lane bare-label list Lane 4v named is now empty;
  next candidates are the bare buttons outside World (Tools, Daily
  and Play profile, E Rainbow, save and battle controls), each
  needing its readiness or subject read from source the same way,
  with destructive and external-link buttons keeping their confirm
  and gate copy exact.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (Lane 4w readiness buttons heard ready, incomplete
  and done with exact standing, seeded board prices heard as a
  range only and settle proceeds never ahead of the tap, Hermes S1
  to S18, plus every Lane 4g to 4v gate), keystore backup, Play
  answers, explicit publish approval. No APK built, nothing
  published in this lane, no account, no spend, no device test
  claimed, no WebP swap, no rewards decision.
