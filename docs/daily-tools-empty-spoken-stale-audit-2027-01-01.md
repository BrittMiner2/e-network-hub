# Daily/Tools empty states, spoken labels, stale count truth, audit + Hermes S13; Jan 1, 2027 (Lane 4r)

Smooth pocket, every door speaks its name. The E School Daily and
Tools stacks stop dead-ending on plain note lines, claim buttons
stop speaking "Claim" when a tap cannot pay, select buttons speak
their selected state, and hard-coded counts read their source
constants. This is the next empty-state candidate Lane 4q named:
the remaining plain note lines in the Daily/Tools stacks. Nothing
published, no account, no spend, no APK built, no device test
claimed, no WebP swap, no rewards decision.

## WARNING: do not overwrite the shell

App.tsx is the Lane 4g shell (15.0 KiB, untouched this lane; Home
eager, six tabs lazy). Never paste a monolith App.tsx over it.
Daily claim/select helpers are pure in src/games/progression.ts,
passport empty copy in src/dapps.ts, ledger empty copy in
src/enet.ts, all wired in src/screens/ESchool.tsx (Daily and Tools
lanes), and the audit/Hermes refresh is scripts/audit-bundle.cjs
plus scripts/hermes-profile-packet.cjs. Catalog unchanged: 51
catalogued, 50 visible with Rewards flag-hidden.

## Built: Daily/Tools empty states, state-aware

Audit findings, all fixed:
- Quest Passport with no claimed E Rainbow quest dead-ended at one
  plain note line. It now renders the shared EmptyState block with
  announce, a title counting claimed of total, and honest next
  steps that differ by state (questPassportEmptyCopy, pure,
  test-locked): linked address claims a quest above then proofs
  it; unlinked links the public read-only address first, never a
  seed phrase. Either way the proof stays an unsigned intent
  signed in E Rainbow, no ENET transfer, yield, prize odds, or
  game power promised.
- ENET ledger with no entries dead-ended at one plain note line.
  It now renders EmptyState with announce and balance-aware copy
  (enetLedgerEmptyCopy, pure, test-locked): enough spendable
  points points at reserving the minimum above, short balance
  names the exact have-count and earning in E School first.
  Either way ENET stays not deployed, nothing delivered or
  cashable, cancelling before deployment releases points back.
- Audited, already true, left alone: LivePanels market/news empty
  states, Finder/emoji/Pro/card empty states (Lanes 4o to 4q),
  heartbeat quiet note, claimables not-scanned rows.

## Built: spoken labels

- One pure claim label (claimAccessibilityLabel) carries subject,
  real state and progress: ready speaks Claim plus reward and
  detail; claimed and incomplete never speak Claim, they name the
  subject, standing progress and that a tap explains, matching
  the handlers that refuse with a message.
- Daily buttons wired: expedition, weekly event, daily bounty,
  project hall tier, daily login (reward includes comeback),
  claim-all daily quests, every achievement, every goal and every
  collection reward now name their subject instead of repeating
  "Claim achievement" / "Goal claimed" down the stack.
- Tools buttons wired: E Rainbow quest claims (points plus spec
  credits), house perk claims (kind and terms), builder quest
  claims (attested-ready vs attest-first vs photo-review gated),
  ENET cancel (exact reserved points released) and reserve.
- Select and toggle buttons speak selected state through
  selectedOptionAccessibilityLabel: carrier and plan buckets,
  passport quest choice, builder attestation, Growth Fee opt-in,
  swap kind, vault lock days, sponsor labelled disclosure, and
  the passport AI-assisted declaration names current and next.

## Built: stale count truth

- Daily: "all 12 recipes" and "all 6 companions" now count
  RECIPES.length and COMPANIONS.length; total level 1386 and the
  tier thresholds read MAX_TOTAL_LEVEL (SKILLS.length times 99)
  and TOTAL_LEVEL_THRESHOLDS derived from TOTAL_TIERS, whose max
  tier name counts SKILLS.length; login cycle copy counts
  LOGIN_REWARDS length, first and last reward, comeback cap and
  minimum gap from LOGIN_COMEBACK_CAP and
  LOGIN_COMEBACK_MIN_GAP_DAYS, the same constants loginOffer
  pays by; collection milestones list COLLECTION_MILESTONES;
  project contribution step is PROJECT_CONTRIBUTION_STEP in copy,
  label and handler alike.
- Tools: passport expiry reads QUEST_PROOF_EXPIRY_MINUTES in
  copy, intent creation and link validation; vault lock days are
  VAULT_LOCK_DAYS in buttons and validation; the Growth Vault
  quote fee reads BASE_GROWTH_FEE_PCT from erainbow.ts instead of
  a second hard-coded 0.15, and both fee copy lines read the same
  constant; drop supply and royalty ranges read DROP_SUPPLY_MAX
  and DROP_ROYALTY_MAX_PCT in labels, placeholders and validation;
  ENET reserve copy, label and amount read POINTS_PER_ENET, and
  ENET_GATE_NOTE derives its rate from the same constant.
- Audited, already true, left alone: MAX_PROFILES, lesson bank
  counts, passport claimed-of-total, builder claimed-of-total,
  Finder catalog stale states (51/50).

## Built: audit + Hermes refresh

- npm run audit:bundle prices Lane 4r: 9 EmptyState uses counted
  from source, progression 96.2 KiB, dapps 21.5 KiB and enet
  8.6 KiB lazy behind E School with progressionBytes, dappsBytes
  and enetBytes JSON fields, galactic/emojiPack/commerce
  unchanged lazy, eager closure unchanged by this lane. Finder
  catalog reads 51 surfaces counted from source (50 visible with
  Rewards flag-hidden).
- Current truth recomputed: app source 893.6 KiB across 45 files,
  shell 15.0 KiB with 6 lazy tabs, bundled assets 421.3 KiB
  across 19 files, eager closure 187.8 KiB across 15 files
  (Hermes packet), rewards 104.3 KiB across 5 files lazy and
  flag-hidden, staged WebP still not bundled, C1 to C5 none cut.
- Hermes packet: stale-APK line reads predates Lanes 4g to 4r,
  scenario S13 covers the Daily/Tools empty states and spoken
  labels on device beside S12, protocol names S10/S11/S12/S13
  notes. Device columns stay blank; nothing here is a measured
  frame time or a heard label.

## Tests

- 14 new Lane 4r logic guards: passport empty copy linked and
  unlinked, ledger empty copy short and ready balance, claim
  label ready, claimed/incomplete never speak Claim, select
  label selected state, stale constants agree with source, vault
  fee reads the erainbow base fee, empty wiring announces, Daily
  claim buttons speak subject and state, Tools select/claim
  buttons speak state, stale hard-coded counts removed, audit
  Daily/Tools lazy fields, Hermes S13, catalog 51/50 unchanged.
  Older assertions updated for the 4g to 4r stale-APK line and
  the S1 to S13 checklist gate.
- Typecheck clean. Logic 1091 PASS, 0 FAIL by direct count (1073
  at Lane 4r open by direct count, plus parallel Finder guards
  landed during the lane and the 14 Lane 4r guards). Rewards
  31 + 8 PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. Next empty-state candidates are the remaining plain
  note lines in the World and Play ESC stacks; each needs its
  own state-aware pass, not a copy-paste.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (passport and ledger empty states heard with
  honest next steps, claimed/incomplete claim buttons naming
  subject and progress, select buttons speaking selected state,
  Hermes S1 to S13, plus every Lane 4g to 4q gate), keystore
  backup, Play answers, explicit publish approval. No APK
  built, nothing published in this lane.
