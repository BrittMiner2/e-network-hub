# Offline and airplane-mode readiness audit packet (Jan 1, 2027; Lane 4bj, 1.1.7 source, not published)

Scope: what this hub does with no network at all,
measured in source before any offline claim. Shell
(App.tsx, 15,346 bytes) and Rewards untouched,
flag-hidden. Version 1.1.7 (versionCode 9), READY,
NOT BUMPED. Catalog 51/50. Localization and RTL
stand covered by Lane 4av; this packet takes the
uncovered road, offline and airplane mode. Every
Lane 4ah to 4bi pick, allowBackup and the four
retention calls still pending, none pre-selected.
This lane also recovered the Lane 4be, 4bf, 4bh and
4bi docs and the inputReadiness, emojiPack and
galactic sources lost from the tree, restored from
the ci-verify fixed archive and guard-pinned
figures, logic re-enumerated 1,772 PASS before this
packet. No publish, Console, hosting, account,
spend, build, device run, WebP swap, rewards
decision, copy change, backup flip, signing move,
version bump, dependency install, config change or
offline enactment.

Official sources, read Jan 1, 2027: Android
Developers, https://developer.android.com/training/basics/network-ops/connecting
https://developer.android.com/reference/android/net/ConnectivityManager
https://developer.android.com/training/monitoring-device-state/connectivity-monitoring
React Native, https://reactnative.dev/docs/network
Expo, https://docs.expo.dev/versions/latest/sdk/network/
Google Play Console Help, answer/9842757
Static census only; no airplane-mode, captive
portal or metered-network result exists.
Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Connectivity sensing absent exact. Five runtime
dependencies stand, zero NetInfo or expo-network
among them, manifest declares INTERNET and no
ACCESS_NETWORK_STATE, so the app never asks Android
whether a network exists; every offline standing is
inferred from a failed fetch, never sensed.
2. Cold start offline exact. No account, no fetch
gate and no blank shell: local save, profiles,
settings and games load from ten document files,
Home renders, and both boards enter loading then
error or stale. Offline first run is clean.
3. Last-good board exact. The market board persists
to e-network-last-good-board.json, restored only as
stale with fetch time on its face, refused past
7 days or 5 minutes of future clock skew, rows
re-validated against known assets. Only a fresh
fetch earns the live label.
4. Last-good news exact. Headlines persist to
e-network-last-good-news.json, limit 14, refused
past 72 hours, restored stale with real fetch time;
old news never dresses as current.
5. Failure honesty exact. LiveState stands loading,
live, stale or error; a failed refresh demotes live
to stale keeping last real data and timestamp, a
first failure with no data stands error, and badge
copy never calls a rate limit offline. No price or
headline is ever invented.
6. Retry exact. Backoff base 30,000 milliseconds cap
5 minutes, 429 base 60,000 cap 15 minutes, jitter
spread, Retry-After honoured to its cap, shared
loader dedupes in-flight fetches, cadence market
60 seconds news 5 minutes. Zero fetch timeout and
zero AbortController stand, so a blackholed network
can hang a fetch past its cadence.
7. Tickers offline exact. Twin 5-second tickers and
refresh timers keep firing offline, zero AppState
pause, zero connectivity pause; cost is render and
radio wakeups against a dead network, named in
Lane 4be, no wake lock stands.
8. Games offline exact. Galactic, ESC and Multiverse
run fully local; minion trips respect offline
elapsed time by timestamp and claim on return, daily
and streak clocks read device time, so a changed
device clock moves game time with no server check.
9. Commerce and doors exact. Cart and order records
stand local with no checkout road to queue; ten
Linking.openURL doors and six Share.share sites hand
off to other apps and fail there offline, wording
names the external step before the tap. Deep links
parse locally and land offline.
10. Emoji and art exact. Sixteen emoji designs and
hero art bundle local, Finder and Command Deck read
the local save, claimables card works offline and
invents nothing, watch address mirroring is
read-only pasted data with no fetch of its own.
11. Rewards hidden exact. Rewards client names
offline, timeout and server-stale modes and credits
nothing unreachable, but the tab stands flag-hidden,
zero Rewards fetch fires in the Play-default build,
and no rewards decision rides on this packet.
12. Queue absent exact. No outbox, sync queue or
pending-action store stands, because no account or
server write exists in the visible build; nothing
user-made waits for network, and nothing replays
on reconnect. Reconnect recovery is the next
scheduled fetch earning live again.

## Risk rows

| # | Risk | Standing |
| 1 | Offline inferred never sensed | No NetInfo, no network-state permission |
| 2 | Blackholed fetch hangs board | Zero timeout abort, cadence passes |
| 3 | Stale board read as live | Restored stale dated, 7-day refusal |
| 4 | Old news read as current | 72-hour refusal, stale label |
| 5 | Rate limit called offline | Badge copy forbids it exact |
| 6 | Tickers spend against dead network | 5-second tickers zero pause |
| 7 | Device clock moves game time | Timestamp trips, no server check |
| 8 | External door fails silently | Ten doors hand off, fail in other apps |
| 9 | Captive portal feeds garbage | Https only, parse refusal named |
| 10 | Reconnect storm hits feeds | Jitter backoff caps named exact |

## Device and network checks exact, ten, none run this lane

1. Airplane cold start, first run and returning
save, boards stale or error exact.
2. Airplane mid-session: live boards demote stale,
games and save keep working.
3. Reconnect recovery: next fetch earns live,
backoff countdown honest.
4. Captive portal drill: portal page answers feeds,
parse refusal and badge exact.
5. Blackhole drill: network drops packets, fetch
hang past cadence recorded.
6. Clock change drill: device clock forward and
back, trips, streaks and last-good refusal exact.
7. External door offline drill: ten doors and six
shares, failure wording in other apps recorded.
8. Deep link offline drill: surface links land,
rewards route refuses.
9. Battery read airplane one hour, ticker cost.
10. Rewards absence: no fetch fires default build.

## Evidence log

| # | Evidence | Standing |
| 1 | Airplane cold start | Empty |
| 2 | Mid-session demotion | Empty |
| 3 | Reconnect recovery | Empty |
| 4 | Captive portal drill | Empty |
| 5 | Blackhole hang read | Empty |
| 6 | Clock change drill | Empty |
| 7 | Door failure wording | Empty |
| 8 | Deep link offline | Empty |
| 9 | Airplane battery read | Empty |
| 10 | Rewards absence | Empty |
| 11 | Metered network read | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Connectivity sensing: [NetInfo named / inferred stands / undecided]
Network permission: [ACCESS_NETWORK_STATE / INTERNET only / undecided]
Fetch timeout: [timeout abort / stands / undecided]
Offline banner: [banner named / badge only / undecided]
Last-good board age: [7 days stands / shorter / undecided]
Last-good news age: [72 hours stands / shorter / undecided]
Ticker pause offline: [pause named / stands / undecided]
Retry cadence: [backoff stands / retune / undecided]
Clock trust: [server check named / device stands / undecided]
Door failure copy: [offline wording / stands / undecided]
Metered data: [defer on metered / stands / undecided]
Captive portal: [portal detection / parse refusal / undecided]
Queue road: [outbox if accounts come / none / undecided]
Reconnect copy: [back-online note / silent / undecided]
Airplane gate: [airplane pass each build / spot / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk
rows, ten checks, twelve empty evidence rows,
sixteen pick lines, Hermes S57, bundle and next-cut
lines at zero bundle bytes, twelve logic guards,
plus the Lane 4bj recovery of lost docs and sources
named above. Proposed: every offline road held as
picks. Gated: publish, Console, hosting, account,
spend, build, device run, WebP swap, rewards
decision, copy change, backup flip, signing move,
version bump, dependency install, config change
and offline enactment, each Aerick's call. Catalog
51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes
S57 verifies airplane cold start, stale demotion,
reconnect recovery, captive portal, clock change,
door failure and Rewards absence on the rebuilt
build. Nothing enacted.
