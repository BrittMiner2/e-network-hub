# Eager closure audit + public-copy lazy split (Jan 1, 2027; Lane 4af, 1.1.7 source, not published)

Static import graph from App.tsx, type imports counted as reach
(conservative, same rules as scripts/bundle-next-cuts.cjs and the Hermes
packet). Lazy defers evaluation, not bundle bytes; Hermes ships every
module. No device timing is claimed anywhere in this lane.

## Before / after, counted from source

- Eager closure: 209,304 bytes (204.4 KiB) across 15 files before;
  204,843 bytes (200.0 KiB) across the same 15 files at close. The
  split itself removes 4,481 bytes from cold-start evaluation; the
  close figure also carries a concurrent 20-byte commandDeck edit
  outside this lane.
- App source: 1,146,252 bytes across 46 files before; 1,146,731 bytes
  across 47 files after (+479 bytes at close, including a concurrent 20-byte commandDeck edit outside this lane: one new module header, one extra
  import line in More; the copy strings themselves moved verbatim).
- Shell App.tsx untouched at 15,346 bytes; Rewards modules untouched,
  lazy and flag-hidden; Finder catalog 51 entries, 50 visible, unchanged.
- Version stays 1.1.7 / versionCode 9. No APK, publish, account, spend,
  device run or WebP swap in this lane.

## The one split built, and its evidence

PRIVACY_COPY and LEGAL_COPY rendered only in the lazy More tab, and
STORE_LISTING had no runtime importer at all (logic guards only), yet all
three lived in src/publicReadiness.ts, which is eager because the shell
and Command Deck need settings, onboarding and save repair at cold start.
Reach proof is the whole evidence: no eager module referenced the copy,
so moving the three constants verbatim to src/publicCopy.ts, imported
only by src/screens/More.tsx, changes no behavior, visible label, spoken
label or placeholder. publicReadiness drops 14,452 to 9,971 bytes;
publicCopy is 4,908 bytes behind More. This is not a C1 to C5 cut and
needs no Hermes threshold, because nothing that renders at cold start
moved; Hermes S27 still verifies More first open on the rebuilt build
before any measured saving is claimed.

## Eager closure after, module by module

- src/commandDeck.ts 48,348: Home deck, Finder logic and the 51-entry
  catalog; catalog split is C2, gated on Hermes S1 naming it.
- src/liveData.ts 29,722 + src/LivePanels.tsx 18,083: Home live boards,
  first paint; trim is C5, gated on Hermes S1/S2.
- App.tsx 15,346: the shell, untouched by rule this lane.
- src/screens/shared.tsx 13,573: Btn/Card/Row/Finder shared by Home and
  every lazy tab; Finder pulls commandDeck, already counted.
- src/design/components.tsx 13,140: hero, chips, badges, first paint; C5.
- src/watchlist.ts 13,136: eager only through commandDeck stale-card
  truth (updated stamp, stale check, spoken age). Splitting the picks
  data out is C2-adjacent single-source risk; not cut without S1 naming
  watchlist or commandDeck, so the stale card can never drift.
- src/scrollAnchors.tsx 11,678 + src/anchors.ts 7,814 +
  src/osAccessibility.ts 1,524: anchor landings and reduce-motion truth
  the shell wires at cold start; device-gated by S6/S7/S9, not split.
- src/navigation.ts 11,083: tabs, lanes, deep-link parsing and channel
  constants the shell and deck read at cold start.
- src/publicReadiness.ts 9,971 after the split: settings, onboarding,
  save repair.
- src/storage.ts 4,977, src/design/tokens.ts 4,279,
  src/buildFlags.ts 2,169: save load, palette, rewards/anchor flags;
  all read on the first frame.

## Blockers, exact (C1 to C5 uncut)

- C1 E School lane extraction: no Hermes S4/S5 device data; state and
  save shape live in the body. Gate stands.
- C2 commandDeck catalog split: no Hermes S1 cold-start self-time naming
  commandDeck; Finder, deck and deep links share the catalog ids.
- C3 Rewards bundle bytes: build-variant decision for Aerick; no silent
  exclude, no rewards decision in this lane.
- C4 Hero WebP swap: staged candidates still need the on-device visual
  check under scrim and type; size alone never swaps art.
- C5 LivePanels / components trim: first-paint surfaces; no S1/S2
  self-time naming them, and lazy here would trade cold start for a
  visible pop-in.
- Every other eager module above is read on the first frame or by the
  shell wiring itself, so no further lazy split is provably
  behavior-identical from static reach alone. Next evidence is the
  rebuilt APK plus Hermes S1 to S27 on Aerick moto g.

## Guards

Logic guards pin the split: copy constants live only in publicCopy,
More is their only runtime importer, no eager module imports publicCopy,
copy truth strings and counts stand, catalog stays 51/50, shell stays
15,346 bytes, audit and Hermes packet price the split and carry S27.
Bundle audit before and after: npm run audit:bundle and
npm run audit:next-cuts; typecheck, test:logic and test:rewards green
before this lane is called built.
