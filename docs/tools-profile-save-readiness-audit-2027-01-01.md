# Tools profile and save readiness audit (Jan 1, 2027; Lane 4x, 1.1.7 source, not published)

Smooth pocket, plain truth: the World bare-label list closed in Lane
4w, so this lane took the next coherent subset outside World, the
Tools profile and save controls plus the shared-wallet reset above
the lanes. Nine bare buttons, all with real handlers, all wired;
nothing invented, no visible label changed, no payout figure moved.

## Built

- Same one spoken shape as Lanes 4u to 4w
  (`readinessAccessibilityLabel` in src/games/progression.ts,
  untouched this lane): ready speaks the visible verb, subject and
  exact standing; incomplete and already-active never speak the verb
  and tap explains.
- Pure readiness reads in src/profiles.ts, each mirroring its handler
  gate order exactly:
  - `switchProfileReadiness`: missing and already-active read
    incomplete and claimed; ready names saved E Points (fresh-start
    fallback for an empty save), the active profile snapshotted
    first, and local-only standing.
  - `deleteProfileReadiness`: screen confirm gate first, handler
    gates after, same order as the tap; an unarmed
    confirmation-required tap arms even before validation, then
    only-profile, active and missing refuse in handler order. Ready
    names saved points, the exact arm, armed or confirmation-off
    act-now step, cannot-be-undone, and the active profile untouched.
  - `createProfileReadiness`: blank, profile cap, then duplicate
    name, same order as the handler; ready names the cleaned landing
    name, fresh start, outgoing profile saved and switchable, slots
    used of the cap, and no server account, password or cloud sync.
  - `renameProfileReadiness`: blank, missing, then duplicate; ready
    names old to new, progress untouched, the name cap when the
    typed name is truncated, and same-name no-change standing.
  - `resetProfileReadiness`: ready names current points and all
    progress replaced, the fresh start, export-first backup, other
    profiles untouched by exact count, and the destructive confirm
    step exact in all three states.
- Pure readiness reads in src/saveTransfer.ts:
  - `exportSaveReadiness`: the external step spoken before the tap;
    opens the system share sheet outside the app, you choose the
    destination, nothing sent until you pick, code carries every
    local profile by count with active points, anyone holding the
    code can import so keep it private, code also shown to copy, and
    a standing code means this tap makes a fresh one and reopens the
    sheet.
  - `checkImportReadiness`: blank reads incomplete; pasted speaks
    exact character count and app, save version and checksum
    verification only, nothing changes until confirm overwrite, and
    rechecking replaces a standing preview or clears it on failure.
    No decode in render; the checksum pass belongs to the tap.
  - `confirmImportReadiness`: no preview reads incomplete; ready
    names export date or legacy raw save, imported points, collection
    and deck, current active points replaced, imported profiles
    replacing the standing count (or a registry-less legacy save
    leaving one profile), export-first, cannot be undone.
  - `cancelImportReadiness`: no preview reads incomplete; ready
    names the preview dropped, current progress untouched and the
    pasted code staying in the field to check again.
- Destructive confirm exactness: the screen reads the
  confirm-destructive setting once per mount and lane switch (tabs
  unmount on switch, so a More-tab toggle is fresh on return; no file
  read per render) and passes it with the armed state into the
  reads; handlers still re-read the setting at tap time, unchanged.
- Single-source constant: FRESH_START_POINTS now prices the initial
  wallet, resetFields, the profile row fallback, reset and create
  messages and every spoken fresh-start line; visible copy unchanged
  at 600. MAX_PROFILES, MAX_PROFILE_NAME and SAVE_VERSION were
  already single-source and the reads speak them, never a second
  hard-coded figure.
- Wiring in src/screens/ESchool.tsx only; visible labels unchanged,
  spoken labels carry the state. App.tsx shell untouched at 15,346
  bytes, 15.0 KiB with 6 lazy tabs; screen bodies stay in
  src/screens/.

## Bundle audit + Hermes

- Bundle audit Lane 4x line prices profiles 13.5 KiB and
  saveTransfer 11.8 KiB lazy behind E School Tools, beside
  multiverse 107.4 KiB and progression 98.7 KiB; app source 972.6
  KiB across 45 files, shell 15.0 KiB with 6 lazy tabs, eager
  closure 188.6 KiB across 15 files, rewards 104.3 KiB across 5
  files lazy and flag-hidden, bundled assets 421.3 KiB across 19
  files, staged WebP still not bundled, 19 EmptyState uses counted
  from source, Finder catalog 51 surfaces counted from source (50
  visible, Rewards flag-hidden), C1 to C5 none cut.
- Hermes packet adds scenario S19 for the Lane 4x readiness labels
  beside S18, destructive confirmation on and off included;
  stale-APK line reads predates Lanes 4g to 4x, protocol names S10
  to S19 notes. Device columns stay blank; nothing here is a
  measured frame time or a heard label.
- 1.1.8 checklist refreshed to Lane 4x (S1 to S19 gate), still
  READY, NOT BUMPED: source stays 1.1.7 / versionCode 9.

## Tests

- 15 new Lane 4x logic guards: switch saved, snapshot, active,
  missing and fresh fallback, delete arm, armed, confirmation-off
  and gate order, create blank, cap, duplicate, cleaned name, slots
  and fresh start, rename blank, duplicate, same name and cap,
  reset arm states with other profiles untouched, export share
  sheet, anyone-holding-the-code and fresh-again, import check
  blank, pasted count, pending replace and version, confirm none,
  registry and legacy replacement, cancel none and preview kept,
  handler parity on outcomes for all nine systems, spoken verb only
  when ready, button wiring with no bare labels left, audit Lane 4x
  line, Hermes S19, catalog 51/50 unchanged. Older assertions rolled
  to the 4g to 4x stale-APK line, the S1 to S19 checklist gate and
  the S10 to S19 protocol notes.
- Typecheck clean. Logic 1227 sync PASS plus the 7 fetch and radar
  checks after them, 1234 PASS lines at this read (1206 sync on the
  tree at lane start, plus the 15 Lane 4x guards and 6 parallel
  Lane 3ae finder guards landed during the lane). Rewards 31 + 8
  PASS, untouched.

## Proposed / gated

- Proposed: nothing new cut or swapped; C1 to C5, hero WebP and the
  header focus target stay behind their existing evidence gates.
  Next bare-button candidates outside World are the E Rainbow
  external routes and link-address control, then perks, coach,
  claimables, dapps and ENET reserve in Tools, streak sync in Daily,
  and pack, battle and local PvP controls in Play, each needing its
  readiness or subject read from source the same way, with
  destructive and external-link buttons keeping their confirm and
  gate copy exact.
- Gated: rebuilt APK from current source, then device smoke on
  Aerick moto g (Lane 4x profile and save buttons heard ready,
  incomplete and already-active with exact standing, destructive
  arm-first, armed and confirmation-off heard exact, export heard
  as the external share-sheet step before the tap, Hermes S1 to
  S19, plus every Lane 4g to 4w gate), keystore backup, Play
  answers, explicit publish approval. No APK built, nothing
  published in this lane, no account, no spend, no device test
  claimed, no WebP swap, no rewards decision.
