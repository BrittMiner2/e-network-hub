# Store short-description packet (Jan 1, 2027; Lane 4ah, 1.1.7 source, not published)

Scope: draft the Play short description down to the 80-character limit,
verify the full description, six-screenshot plan, stated counts and
permissions against source, and hold every option for Aerick's pick.
Live copy is NOT replaced in this lane: `STORE_LISTING.short` in
src/publicCopy.ts still reads the 118-character line, guard-pinned
exact, until Aerick picks. Shell (App.tsx, 15,346 bytes) and Rewards
modules untouched. Version stays 1.1.7 (versionCode 9). No C1 to C5
cut, publish, account, spend, APK, device run, WebP swap, rewards
decision or version bump.

## Current live short, over the limit

`Galactic Odyssey cards, ESC skills and homes, and a multiverse of bounded daily loops; local saves, no account needed.`
is 118 characters, 38 over the Play 80-character short limit. It stays
in source, unchanged, as the flagged incumbent; the pick below is the
only door to replacing it.

## Eight options, each 80 or under, exact counts

Smooth pocket, plain power, every line truthful to the shipped build:
50 is the visible surface count (catalog 51 entries, Rewards
flag-hidden, so public copy says 50 and never 51), games are Galactic
Odyssey and ESC, market and news boards carry dated prints with
honest stale states, saves are on-device, no account is needed. No
option claims rewards, earnings, cashout, prizes, paid features or
profit; none says free, live prices or online play.

| # | Chars | Option |
| --- | ---: | --- |
| 1 | 80 | Two games, 50 doors, dated market and news. Local saves, no account. Just climb. |
| 2 | 79 | Cards, skills, homes, 50 surfaces; dated market, news, no account, local saves. |
| 3 | 76 | Galactic cards, ESC skills, market, news; 50 doors, local saves, no account. |
| 4 | 75 | 50 surfaces, two games, dated market and news; saves on device, no account. |
| 5 | 75 | Build decks, train skills, check market, news; 50 doors, local saves. Rise. |
| 6 | 74 | News and market with dates, two games with heart; 50 surfaces, no account. |
| 7 | 79 | One hub, 50 doors: cards, skills, homes, market, news. Local saves, no account. |
| 8 | 79 | AerickM hub: cards, skills, market, news; 50 surfaces, local saves, no account. |

Recommended: option 1, exactly 80. It lands the whole truth in one
breath, two games, 50 doors, dated market and news, local saves, no
account, then the climb; plain words, clean bounce, nothing promised
the build does not carry. Option 8 is the brand-forward alternate if
AerickM in the short line matters more than the climb close.

## Full description, verified

Title `The E Network` is 13 characters. Full description is six
paragraphs, lengths 59, 185, 177, 149, 195 and 180 characters, 955
joined with blank lines, inside the Play 4,000 limit with 3,045 to
spare. Claim by claim against source:

- Two games, one E Points wallet, zero fake online claims: Galactic
  Odyssey and ESC share the wallet; online PvP, alliances, trading
  and leaderboards are gated in legal copy, local and snapshot modes
  labelled.
- Command Deck ranks returned minions, unclaimed login, ready quiz
  and next briefing from the on-device save; Surface Finder searches
  all 50 named surfaces, the visible catalog count, guard-pinned to
  visibleSurfaceCatalog (51 catalogued, Rewards flag-hidden).
- Galactic Odyssey: 72 cards across 14 realms, decks, packs with
  published odds and pity, fuse, awaken, evolve, AI tiers and local
  snapshot opponents, counts guard-pinned to CARDS and REALMS.
- ESC: 14 skills toward 99, gather, craft, 34 fish species,
  monsters and bosses, dungeons, expeditions, a home not a base,
  counts guard-pinned to SKILLS, FISH_SPECIES and the level cap.
- Multiverse: minion trips, Grand Exchange order book against
  labelled house liquidity, secret Aetheria realm travel, factions,
  alliances, treasure maps, mystery rifts, branching journeys; the
  player-to-player book gate is stated in the catalog.
- Honest close: on-device saves with export codes, no payment taken
  in app, live market and news boards refresh with dated prints,
  gated features say so plainly; legal copy carries ENET not
  deployed, no affiliate links in this build, Rewards hidden with
  no earnings or cashout promised.

No full-description line claims rewards, earnings, cash value, paid
checkout, deployed ENET, affiliate commission or guaranteed profit.

## Six-screenshot plan, verified

Plan stands at six, each naming a real tab and surface in the
Play-default build, Rewards absent from every frame:

1. Home: every door reachable, briefings schedule (Home tab,
   Command Deck and briefings surfaces).
2. E School: Galactic battle with starter deck (E School Play lane,
   galactic-battle surface).
3. E School: ESC skills, home rooms, fishing (E School Play lane,
   esc-skills surface).
4. Multiverse: minions, GE order book, realm map (E School World
   lane, minions, grand-exchange and realm-travel surfaces).
5. Watchlist: dated board with trigger discipline (Watchlist tab,
   watchlist-board surface, stale label visible if stale).
6. More: settings, privacy, channels (More tab, privacy and legal
   lines from publicCopy).

Capture stays a device act on the rebuilt build (Hermes S29 walks
the same six landings); no screenshot is taken or claimed here, and
no frame may show a Rewards tab, a paid checkout or a live-price
claim without its dated print.

## Permissions, verified

Manifest grants exactly INTERNET and VIBRATE; READ_EXTERNAL_STORAGE
and WRITE_EXTERNAL_STORAGE carry tools:node="remove", app.json
blockedPermissions matches, allowBackup is true. Privacy copy says
the same in plain words: internet and vibrate only, no storage,
location, camera, microphone, contacts or notification permission,
Android Auto Backup named as the device setting it is. Live boards
fetch public data only, CoinGecko market prints and CoinDesk,
Cointelegraph, Decrypt and BBC Business headlines, IP and header
exposure stated, no account, save or personal data in the request.

## Proposed, not built

- Aerick picks one short option (recommendation: option 1). The pick
  lands as one change set: STORE_LISTING.short replaced, the 118
  guard re-pinned to the picked length, this packet marked picked,
  typecheck, logic, rewards and bundle audit re-run. Until that
  pick, live copy stands at 118 and nothing here ships as store copy.
- Watchlist pick refresh stays a dated Watchlist Stream act; the
  Dec 30 board is stale-labelled and none is invented here.

## Gated, exact (C1 to C5 uncut)

- C1 E School lane extraction: no Hermes S4/S5 device data.
- C2 commandDeck catalog split: no Hermes S1 self-time naming it.
- C3 Rewards bundle bytes: build-variant decision for Aerick;
  no rewards decision in this lane.
- C4 Hero WebP swap: on-device visual check still owed.
- C5 LivePanels / components trim: no S1/S2 self-time naming them.
- Publish, APK rebuild, device smoke, screenshot capture and Hermes
  S1 to S29 on Aerick moto g remain the release gates in
  docs/release-1.1.8-checklist.md.

## Guards

Logic guards pin the eight options exact to this packet with counts
at or under 80, banned-claim scan clean, 50 and market and news in
every option, recommendation marked, live short still 118 exact,
full-description paragraph lengths and joined length, screenshot
plan exact at six with real tabs, claims pinned to catalog and game
counts, manifest permission set exact, shell and Rewards byte
lengths, version, and audit, next-cuts, Hermes S29, README,
checklist and this doc. Typecheck, test:logic and test:rewards green
before this lane is called built; counts reported at close in README
and the checklist.
