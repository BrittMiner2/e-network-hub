# Battery, power, thermal and background-execution readiness audit packet (Jan 1, 2027; Lane 4bs, 1.1.7 source, not published)

Scope: every battery, power, thermal and background-execution door this hub offers, owes or withholds, measured in source before any device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Performance, startup and memory stand covered by Lane 4be, notifications by Lane 4ax, offline by Lane 4bj, crash and ANR by Lane 4bf, hardware and sensors by Lane 4bq and time by Lane 4br; Lane 4be priced the ticker and named the missing AppState pause, and no prior lane took power itself, so this packet takes battery, thermal state, Doze, app standby, battery saver and background execution, and cross-references those lanes where the boundaries touch. Every Lane 4ah to 4br pick, allowBackup and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4br diff-clean against the main tree outside android build outputs, hub-4br-recovery zip test-clean at 243 entries and 205 files, logic 1,880 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console, hosting, account, spend, build, device run, WebP swap, rewards decision, copy change, backup flip, signing move, version bump, dependency install, config change, background work, wake lock, exemption request or power enactment.

Official sources, read Jan 1, 2027: Android Developers, https://developer.android.com/training/monitoring-device-state/doze-standby
Android Developers, https://developer.android.com/develop/background-work/background-tasks
Android Developers, https://developer.android.com/reference/android/os/PowerManager
Android Developers, https://developer.android.com/reference/android/os/BatteryManager
Static census only; no battery drain, thermal, Doze, standby, saver or device result exists. Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Poll road exact. One setInterval site in LivePanels drives twin five-second tickers, one per mounted live panel, each tick stamping now for the badge and firing load once the current delay has elapsed; clearInterval on unmount is the only stop, and no AppState pause stands anywhere, so foreground and background run the same road in source and the system alone decides what a backgrounded timer may do.
2. Refresh cadence exact. Market refresh stands 60 seconds with a five-minute stale line, news refresh five minutes with a thirty-minute stale line, the shared loaders cache success for 45 seconds market and 120 seconds news with one in-flight request per board, and a second panel reuses the print without relabelling it fresher than it is.
3. Manual refresh exact. Pull-to-refresh increments refreshKey and holds the spinner 900 milliseconds, panel refresh buttons disable while cooling, and the cooldown is a hard gate, manual taps included, so a hand on the glass cannot spend radio wakeups against a rate limit the badge already names.
4. Backoff exact. A 429 backs off from 60 seconds doubling to a fifteen-minute cap, other failures from 30 seconds to a five-minute cap, jitter spreads retries off lockstep, Retry-After is honored and capped at thirty minutes, and the persisted last-good board and headlines carry any unexpired cooldown across a cold start.
5. Fetch timeout absence exact. Three fetch sites stand in shell and src, one live in liveData and two in hidden Rewards; the live fetch carries no AbortController and no timeout cap, the four AbortController sites and two of the seven setTimeout sites belong to hidden Rewards, and a hung live feed holds its request open until the network or the system ends it.
6. Foreground and background exact. Zero AppState sites, zero visibility reads and zero resume road stand; return to the foreground refreshes only when the five-second checker next finds the delay elapsed, when a pull increments refreshKey, or when a panel remounts, and no copy line names what backgrounding does to freshness.
7. Background execution absence exact. No WorkManager, JobScheduler, background fetch, foreground service, wake lock, boot receiver or exact alarm stands in code or config; the manifest declares zero service, receiver and provider elements, permissions stand internet and vibrate with legacy storage removed, and no WAKE_LOCK, FOREGROUND_SERVICE, RECEIVE_BOOT_COMPLETED or SCHEDULE_EXACT_ALARM permission is declared.
8. Doze, standby and saver exact. No Doze, app standby bucket or battery saver read, no battery-optimization exemption request and no saver copy stands; nothing is scheduled for the system to defer, so deferral can only meet the foreground poll and its fetches, and what the system does there is unmeasured on any device.
9. Battery, thermal and charging absence exact. Zero battery, thermal, charging, low-battery, PowerManager or BatteryManager reads stand across 47 shell and src files, five runtime and two dev dependencies carry no battery or thermal library, the five settings fields name no power switch, and no low-battery or thermal degradation road slows a poll, stills a pulse or dims a board.
10. Animation and render power exact. One Animated.timing site and zero Animated.loop and zero requestAnimationFrame sites stand; the anchor pulse runs native-driver, delay 380 milliseconds, duration 1,500 milliseconds, two pulses, reduce motion swaps it for a still outline at zero pulses, scroll events throttle at 64, and the five-second tick touches badge and refresh button while quote cards memo on a minute bucket.
11. Vibrate and keep-awake exact. Vibrate declared, unused; the manifest declares VIBRATE and privacy copy names internet and vibrate only, zero Vibration calls drive no haptic road, and zero keep-awake, keep-screen-on or FLAG_KEEP_SCREEN_ON road holds the display past the system timeout.
12. Finder, link and Rewards exact. Battery, thermal, charging, background, doze, vibrate and saver find no Finder door; power lands incidental on faction-alliance, wake on collection-deck and energy on galactic-battle, those power slugs parse to null as deep links, hidden Rewards fires zero fetch in the Play-default build, and no rewards decision rides on this packet. Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut.

## Risk rows

| # | Risk | Standing |
| 1 | Background tickers wake the radio | Twin five-second tickers, no AppState pause |
| 2 | Resume shows stale as near-live | No resume road, checker only |
| 3 | Doze or standby defers the poll | Nothing scheduled, effect unmeasured |
| 4 | Battery saver gets no lighter road | No saver read or degrade stands |
| 5 | Thermal pressure gets no lighter road | No thermal read or degrade stands |
| 6 | Hung feed holds the radio open | Live fetch, no timeout or abort |
| 7 | Retry pressure after long offline | Backoff caps stand, budget unnamed |
| 8 | Vibrate permission reads as used | Declared, zero calls, copy exact |
| 9 | Pulse and scroll spend frame power | Native driver, reduce motion stills |
| 10 | Power claim read from static census | No device result exists |

## Power and background checks exact, ten, none run this lane

1. Foreground hour: battery historian read with both live panels mounted.
2. Background hour: home pressed, historian read, no wake lock held.
3. Resume: board age and stale label exact on return to foreground.
4. Doze: force-idle entered and exited, poll and fetch standing exact.
5. App standby: bucket forced rare, refresh standing exact on return.
6. Battery saver on: poll, pulse and pull-refresh standing exact.
7. Low battery and charging: unplug and plug, board standing exact.
8. Thermal warm: sustained play, pulse and scroll standing exact.
9. Airplane retry: backoff countdown exact, taps wait out the gate.
10. Finder power search and Rewards absence: no door lands, no fetch fires.

## Evidence log

| # | Evidence | Standing |
| 1 | Foreground battery read | Empty |
| 2 | Background battery read | Empty |
| 3 | Resume freshness | Empty |
| 4 | Doze standing | Empty |
| 5 | Standby bucket standing | Empty |
| 6 | Battery saver standing | Empty |
| 7 | Low battery charging | Empty |
| 8 | Thermal standing | Empty |
| 9 | Airplane retry backoff | Empty |
| 10 | Finder Rewards absence | Empty |
| 11 | Catalog doors | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

AppState pause: [pause picked / tickers stand / undecided]
Poll cadence: [five seconds stands / slower picked / undecided]
Background work: [none stands / WorkManager picked / undecided]
Foreground service: [none stands / service picked / undecided]
Wake lock: [none stands / wake lock picked / undecided]
Doze exemption: [none stands / exemption picked / undecided]
Battery saver: [no degrade stands / saver road picked / undecided]
Low battery: [no degrade stands / low road picked / undecided]
Thermal: [no degrade stands / thermal road picked / undecided]
Charging aware: [blind stands / charging picked / undecided]
Fetch timeout: [no cap stands / timeout picked / undecided]
Retry budget: [backoff caps stand / budget named / undecided]
Vibrate road: [declared unused stands / haptic picked / drop picked / undecided]
Animation budget: [pulse stands / budget named / undecided]
Finder door: [no door stands / power door picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S66, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 1,880 and rewards 31 plus 8 verified against staging tmp/hub-4br and the recovery zip before the packet.
Proposed: every battery, thermal and background road held as picks.
Gated: publish, Console, hosting, account, spend, build, device run, WebP swap, rewards decision, copy change, backup flip, signing move, version bump, dependency install, config change, background work, wake lock, exemption request and power enactment, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S66 verifies live panel badges, pull-refresh gate, Finder power search, deep-link refusals, settings switches and Rewards absence on the rebuilt build. Nothing enacted.
