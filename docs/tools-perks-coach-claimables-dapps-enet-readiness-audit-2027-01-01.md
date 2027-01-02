# Tools perks, coach, claimables, draft and ENET readiness audit (Jan 1, 2027; Lane 4z, 1.1.7 source, not published)

Smooth pocket, plain truth: the E Rainbow external routes closed
in Lane 4y, so this lane took the next coherent bare subset, the
Tools perks, coach, claimables, draft-studio and ENET buttons.
Fourteen call sites, all with real handlers, all wired; nothing
invented, no visible label changed, no reward figure moved.

## Built

- Same one spoken shape as Lanes 4u to 4y
  (`readinessAccessibilityLabel` in src/games/progression.ts,
  untouched this lane): ready speaks the visible verb, subject and
  exact standing; incomplete never speaks the verb and tap explains.
- Pure readiness reads in src/perks.ts, each mirroring its handler:
  - `optInPerksReadiness`: exact coarse buckets that will store
    (maker and tier derived the same way the handler derives them,
    carrier and plan as selected), consent version, no IMEI, IMSI,
    ICCID, phone number, SIM serial, location or carrier account,
    sponsor offers and prize pool flags exact, house-perk count,
    cohort floor, zero fairness delta, bucket-change cooldown.
  - `savePerkBucketsReadiness`: handler gate order exact; same
    buckets read ready and save even inside the cooldown without
    restarting it, changed buckets inside the cooldown read
    incomplete with last-change and next-change dates and the
    delete-to-revoke route, changed buckets after it name from
    and to and the restarted cooldown.
  - `deletePerkProfileReadiness`: destructive and immediate on
    one tap with no confirmation step in its handler, spoken
    exact; buckets, consent and claimed house perks by name
    deleted, selectors reset to Prefer not, progress and other
    local profiles untouched, re-opt-in starts fresh.
- Pure readiness reads in src/coach.ts:
  - `askCoachReadiness`: scored-run lock first, incomplete never
    speaks Ask; ready names the default question when blank or
    the typed character count without echoing the question, the
    lesson-bank match or the real-save next move, and a blocked
    intent reads ready because the tap really answers with the
    refusal; local engine, allowed and forbidden tools exact.
  - `lessonToggleReadiness`: mark and reopen name the lesson,
    completed counts before and after, the study plan after the
    toggle, self-marked standing with no coach verification, no
    E Points either way; unknown lesson incomplete.
- Pure readiness reads in src/claimables.ts:
  - `scanClaimablesReadiness`: blank, seed-shaped, key-shaped and
    malformed pastes incomplete with word or character counts and
    never echoed; ready names the public address short, checker
    counts by kind, no RPC configured in this build so every
    result reads unknown until checked officially, unknown is
    not zero, results replaced or first scan, never claims,
    signs, or connects a wallet.
  - `openOfficialCheckerReadiness`: external browser step exact
    before the tap, exact URL, chain and verified date, radar
    standing, pasted address does not ride along, verify the
    domain, empty burner only; a non-https registered route
    reads incomplete and is not opened.
- Pure readiness reads in src/dapps.ts:
  - `validateDropDraftReadiness` and
    `validateSponsorDraftReadiness`: validator gate order exact,
    first failing bound incomplete with the entered figure exact
    and never speaking Validate; ready names the draft figures
    and the publish or launch gate (payment or marketplace
    account and signature; signed sponsor agreement and funded
    pool), validation on this device only. The drop validator
    now also refuses a non-finite royalty, which its comparisons
    previously let through.
  - `shareDropDraftReadiness` and `shareSponsorDraftReadiness`:
    ready even for an invalid draft because the handler really
    shares the packet, with the external system share-sheet step,
    recipient choice, packet contents and valid or not-valid
    standing spoken exact; sharing publishes, lists, contacts
    and promises nothing.
- Pure readiness reads in src/enet.ts:
  - `reserveEnetReadiness`: quote gate order exact (whole number,
    minimum, whole-ENET multiple, spendable balance) incomplete
    with entered and held figures; ready names points reserved,
    ENET quoted at the single-source rate, spendable and
    reserved totals before and after, the local ledger entry,
    not deployed with no tokens delivered, promised on a date,
    or cashable, cancel releases. Both the fixed and the entered
    reserve buttons read it.
  - `cancelEnetReadiness`: unknown and already-cancelled
    incomplete with no second release; ready is immediate on one
    tap with no confirmation step, points released, balance and
    reserved totals before and after, ledger entry, no tokens
    ever delivered.
- Single-source constants: MIN_COHORT moved to src/perks.ts and
  re-exported from src/dapps.ts, so the cohort aggregate, the
  visible floor copy and the spoken opt-in label read one figure;
  RADAR_ADDRESS_HEX_CHARS, RADAR_SEED_SHAPED_MIN_WORDS and
  RADAR_PRIVATE_KEY_HEX_CHARS price the radar validator, probe
  encoder and spoken labels; DROP_TITLE_MIN_CHARS,
  DROP_SUPPLY_MIN and SPONSOR_QUEST_COUNT_MIN price the draft
  validators and labels beside DROP_SUPPLY_MAX and
  DROP_ROYALTY_MAX_PCT; COACH_DEFAULT_QUESTION and
  STUDY_PLAN_COUNT price the coach handler, visible study plan
  and spoken labels; the ENET input now starts at
  String(POINTS_PER_ENET). Visible copy unchanged.
- Wiring in src/screens/ESchool.tsx only; visible labels
  unchanged, spoken labels carry the state. App.tsx shell
  untouched at 15,346 bytes, 15.0 KiB with 6 lazy tabs; screen
  bodies stay in src/screens/.

## Bundle audit + Hermes

- Bundle audit Lane 4z line prices perks 13.2 KiB, coach 10.9 KiB
  and claimables 10.7 KiB lazy behind E School Tools, beside
  dapps 29.4 KiB, enet 11.8 KiB, erainbow 14.2 KiB, profiles
  13.5 KiB, saveTransfer 11.8 KiB, multiverse 107.4 KiB and
  progression 98.7 KiB; app source 1009.6 KiB across 45 files,
  shell 15.0 KiB with 6 lazy tabs, eager closure 188.7 KiB
  across 15 files, rewards 104.3 KiB across 5 files lazy and
  flag-hidden, bundled assets 421.3 KiB across 19 files, staged
  WebP still not bundled, 19 EmptyState uses counted from
  source, Finder catalog 51 surfaces counted from source (50
  visible, Rewards flag-hidden), C1 to C5 none cut.
- Hermes packet adds scenario S21 for the Lane 4z readiness
  labels beside S20, destructive one-tap, share-sheet and
  browser external steps, seed-shaped and key-shaped radar
  pastes and invalid-draft share included; stale-APK line reads
  predates Lanes 4g to 4z, protocol names S10 to S21 notes.
  Device columns stay blank; nothing here is a measured frame
  time or a heard label.
- 1.1.8 checklist refreshed to Lane 4z (S1 to S21 gate), still
  READY, NOT BUMPED: source stays 1.1.7 / versionCode 9.

## Tests

- 17 new Lane 4z logic guards: perks opt-in exact buckets,
  flags and cohort, save same, cooling and changed gate order,
  delete destructive one-tap exact, coach ask blank, lesson,
  blocked and locked with no echo, lesson mark, reopen and
  unknown, radar scan blank, seed, key and malformed with no
  echo, scan unknown-not-zero and checker external exact, drop
  and sponsor draft gate order, bounds and invalid share, ENET
  reserve gate order and exact totals, cancel one-tap, already
  cancelled and unknown, handler parity and constants, spoken
  verb only when ready, button wiring with no bare labels left,
  audit Lane 4z line, Hermes S21, catalog 51/50 unchanged.
  Older assertions rolled to the 4g to 4z stale-APK line, the
  S1 to S21 checklist gate and the S10 to S21 protocol notes.
- Typecheck clean. Logic 1270 sync PASS plus the 7 fetch and
  radar checks after them, 1277 PASS lines at this read, 0 FAIL
  (1247 sync on the tree at lane start, plus the 17 Lane 4z
  guards and 6 parallel Lane 3ag finder guards landed during
  the lane). Rewards 31 + 8 PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and
  the header focus target stay behind their existing evidence
  gates. Next bare-button candidates are heartbeat load and
  investment insights in Tools, streak sync and claim-all in
  Daily, and pack, AI tier, battle hand, end turn, forfeit and
  local PvP controls in Play, each needing its readiness or
  subject read from source the same way, with destructive and
  external-link buttons keeping their confirm and gate copy
  exact.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (Lane 4z perks, coach, claimables, draft and
  ENET buttons heard ready and incomplete with exact standing,
  destructive one-tap and share-sheet and browser external
  steps heard before the tap, seed-shaped and key-shaped radar
  pastes and the typed coach question never echoed, Hermes S1
  to S21, plus every Lane 4g to 4y gate), keystore backup, Play
  answers, explicit publish approval. No APK built, nothing
  published in this lane, no account, no spend, no device test
  claimed, no WebP swap, no rewards decision.
