# Privacy policy + Play Data Safety packet (Jan 1, 2027; Lane 4ai, 1.1.7 source, not published)

Scope: build the host-ready privacy policy page and the exact Play
Data Safety answer packet from source truth, and hold hosting for
Aerick's pick. Nothing is hosted, published or entered in Play
Console in this lane. Shell (App.tsx, 15,346 bytes), Rewards modules
and live store copy untouched; the Lane 4ah short-description pick
still stands pending, live short still 118. Version stays 1.1.7
(versionCode 9). No C1 to C5 cut, publish, account, spend, APK,
device run, WebP swap, rewards decision or version bump.

Built in this lane:

- `docs/privacy-policy.html`: one static page, inline style only,
  zero scripts, zero external assets, zero trackers, smooth plain
  copy. It is the exact page to host; hosting itself is gated below.
- This packet: evidence table, Data Safety answers ready to enter,
  hosting options, and the decisions only Aerick can make.

## Evidence, exact from source

Manifest (`android/app/src/main/AndroidManifest.xml`): granted
permissions are INTERNET and VIBRATE only.
READ_EXTERNAL_STORAGE and WRITE_EXTERNAL_STORAGE carry
tools:node="remove", app.json blockedPermissions matches,
`android:allowBackup="true"`, package com.thenetwork.hub, deep-link
filter enetworkhub:// browsable, Expo updates ENABLED=false.
No location, camera, microphone, contacts, notification, storage
or advertising-ID permission. VIBRATE is declared; no Vibration
call exists in source today, so the policy names the permission
without claiming a use.

Automatic network flow, the only one: live boards fetch on mount
and refresh while on screen, market every 60 seconds
(MARKET_REFRESH_MS 60_000), news every 5 minutes
(NEWS_REFRESH_MS 5 * 60_000), shared in-flight, 429 and failure
backoff, last-good restored labelled stale. Endpoints exact:

- `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=...&sparkline=true&price_change_percentage=24h`
  (fixed public coin ids; accept application/json header).
- `https://www.coindesk.com/arc/outboundfeeds/rss/`
- `https://cointelegraph.com/rss`
- `https://decrypt.co/feed`
- `https://feeds.bbci.co.uk/news/business/rss.xml`
  (accept application/rss+xml header).

No account, save, profile, wallet address or personal data rides
in any request. Like any web request, each provider sees the
device IP address, which can indicate approximate location, plus
standard headers (user agent, accept, time) under its own policy
and log retention. We receive none of it and run no server for
this app. Runtime dependencies are expo, expo-file-system,
expo-status-bar, react and react-native only; no analytics, ads,
crash-reporting or tracking SDK is in the tree.

Local saves, all in the app-private Paths.document directory, no
permission needed: e-network-save.json plus rotating backup,
pre-import recovery copy and two bounded corrupt-save quarantine
slots (1,048,576 characters each, retained until same-source
replacement, full clear or uninstall), e-network-settings.json,
e-network-commerce.json (cart and unpaid order records, no
payment), e-network-last-good-board.json and
e-network-last-good-news.json (public prints with fetch times,
expiring when too old), and e-network-rewards.json only where the
hidden Rewards tab is enabled. Save contents can include profile
names, progress, a pasted public read-only wallet address, pasted
heartbeat data, opt-in coarse perk buckets (maker, tier,
self-selected carrier and plan; never IMEI, IMSI, ICCID, phone,
SIM, location or carrier account) and ENET intents. In-app
privacy and legal copy in src/publicCopy.ts says the same; this
packet and the hosted page must never drift from it.

allowBackup is true, so Android Auto Backup may copy app data,
saves and settings included, to the user's own Google account
under Google terms when that device setting is on. That is a
device setting, not our server, and the policy says so plain.
Whether to keep allowBackup true, set it false, or add backup
rules excluding the quarantine slots is an Aerick decision below;
nothing changes in this lane.

No account: no sign-up or login exists in the Play-default build,
so account creation and account-deletion answers are No and not
applicable. No payment: no checkout, billing library or payment
details anywhere; cart and orders expire unpaid on device.

Rewards hidden: REWARDS_VISIBLE defaults false, only
EXPO_PUBLIC_REWARDS_VISIBLE=true in a build shows the tab, deep
links and Finder entry are gated with it, catalog 51 with 50
visible. EXPO_PUBLIC_EPLAY_API_URL is unset in current builds, so
the rewards client and auth seam make zero requests, sign-in
stays gated behind secure storage that is not in this build, no
ad, offerwall, sponsor or payout provider is connected, the pool
is unfunded, and no earnings or cashout are promised. The modules
ride the bundle flag-hidden (C3 build-variant decision stands);
they collect and share nothing in the Play-default build. Any
future rewards switch-on reopens this packet, the policy page and
the Data Safety form before that build ships.

User-tap flows, named in the policy, not automatic collection:
channel and story and checker links open outside the app (the
destination sees IP and headers under its own policy), the
business-contact mailto opens the mail app with nothing written
or sent until the user sends, share-sheet exports (save code,
snapshot code, emoji text, order packet, draft packets) go only
where the user sends them, and a linked public wallet address
rides as a route parameter into E Rainbow only on the user's
route tap, no seed, key or funds. Export codes are bearer codes;
anyone holding one can import that progress.

## Play Data Safety answers, ready to enter

Enter these only against the actual release AAB, re-verified at
submission; the form must match the hosted policy page word for
word in substance. Play counts data as collected when it is
transmitted off the device and as shared when transferred to a
third party; on-device-only data and user-initiated transfers the
user would expect are not declared as collected or shared.

Overview answers:

- Does the app collect or share any required user data types?
  Yes, one type only, approximate location from IP, below.
  Answering a flat No would be false while the boards auto-fetch.
- Is all collected data encrypted in transit? Yes. Every feed
  request is HTTPS; no cleartext endpoint exists in source.
- Account creation: No. Account deletion: not applicable, no
  account exists.
- Can users request data deletion? No server copy exists to
  delete. Local deletion is in the user's hands: delete or reset
  a profile, clear app storage, or uninstall; Auto Backup copies
  are managed in the user's Google account; feed-provider logs
  are the providers' to delete. Enter the Console wording that
  matches that truth at submission, with the policy contact
  mediaetcetera6@gmail.com for privacy questions.
- Independent security review: No. Never claim one.

The one declared type:

| Question | Answer |
| --- | --- |
| Category and type | Location; Approximate location |
| Why it exists | Feed providers see the device IP address on automatic market and news fetches; an IP can indicate approximate location. No GPS, no location permission, no precise location ever. |
| Collected | Yes, transmitted off device to the feed providers |
| Shared | Yes, transferred to CoinGecko, CoinDesk, Cointelegraph, Decrypt and BBC as feed providers, under their own policies |
| Processed ephemerally | No. We cannot claim provider log retention is ephemeral; their policies govern. |
| Required or optional | Required for the live boards, which fetch automatically with no in-app off switch; the games and saves work offline with stale-labelled boards. |
| Purpose | App functionality only. Never advertising, analytics, personalization or sale. |

Every other category is No, with the reason on record: precise
location (no permission, no GPS), personal info (profile names
and any pasted address stay on device; email only if the user
writes one), financial info (no payment, cart and orders local
and unpaid), health and fitness (pasted heartbeat stays local),
messages, photos and videos, audio, files and docs (save codes
move only by the user's own share tap), calendar, contacts,
app activity and web browsing (no analytics, no in-app browser
history; story taps leave for the user's browser), app info and
performance (no crash or diagnostics SDK), device or other IDs
(no advertising ID, Android ID, IMEI or install ID collected;
the rewards install-id seam is unavailable in this build).

Judgment call flagged, not hidden: a stricter reading could add
App activity, app interactions, for the timing of automatic feed
requests visible to providers. Primary answer stays approximate
location only, because no interaction data is sent, only the
request itself; re-check the Console taxonomy wording at
submission and add the type if Google's current definitions
demand it. Either way the policy page already discloses the
request, its timing and its headers plain.

## Hosting options, gated, no publish, account or spend

Play needs the policy at an active public URL, a standard web
page, not a PDF or download, reachable worldwide with no login,
linked in Play Console and as a link or text inside the app. The
in-app text half already stands in More, PRIVACY; PLAIN AND
EXACT. The URL half is Aerick's pick:

1. GitHub Pages from the existing BrittMiner2/e-network-hub repo
   (recommended): host docs/privacy-policy.html as the Pages
   page. No new account, no spend; enabling Pages and pushing
   are Aerick-approved publish acts, not done here. Confirm the
   repo visibility and final URL shape before the Console field
   is filled.
2. A static host account (Cloudflare Pages, Netlify or Vercel):
   clean custom path, but a new account and a publish act, both
   gated on Aerick.
3. A page on an E Network domain: strongest brand home, but the
   domain and hosting spend are Aerick's call; discord.me/TheENetwork
   is a redirect door, not a page we control, so it cannot carry
   the policy.
4. A hosted policy generator: fastest paste, weakest control,
   copy drift risk against this packet; not recommended.

Proposed landing sequence after Aerick picks, one change set:
host the page unchanged, open it logged-out and confirm it loads
worldwide, add the hosted URL as a link beside the in-app
privacy card in More, paste the same URL into Play Console,
enter the Data Safety answers above against the release AAB,
and re-run typecheck, logic, rewards and bundle audit. The page
date re-dates to the hosting day if it differs from January 1,
2027. Until then the page is a packet, not a live policy, and
nothing claims otherwise.

## Aerick decisions

- Hosting pick: GitHub Pages (recommended), static host, or
  E Network domain; and confirm the final public URL.
- Confirm mediaetcetera6@gmail.com, the in-app business contact,
  as the privacy contact on the hosted page, or name another.
- Confirm the developer name on the page, The E Network by
  AerickM, matches the Play developer name exactly.
- allowBackup: keep true with the disclosure as written, set
  false, or keep true with backup rules excluding quarantine
  copies. Each lands as its own change set with guards re-pinned.
- Store short description pick from Lane 4ah still stands;
  nothing in this lane touches store copy.

## Proposed, not built

- The hosting landing sequence above, including the in-app URL
  link beside the privacy card.
- Target-audience and content-rating answers stay their own
  checklist gate; this packet invents no age claim.

## Gated, exact (C1 to C5 uncut)

- C1 E School lane extraction: no Hermes S4/S5 device data.
- C2 commandDeck catalog split: no Hermes S1 self-time naming it.
- C3 Rewards bundle bytes: build-variant decision for Aerick;
  no rewards decision in this lane.
- C4 Hero WebP swap: on-device visual check still owed.
- C5 LivePanels / components trim: no S1/S2 self-time naming them.
- Publish, hosting, Play Console entry, APK rebuild, device
  smoke and Hermes S1 to S30 on Aerick moto g remain release
  gates in docs/release-1.1.8-checklist.md.

## Guards

Logic guards pin the policy page sections and banned-claim scan
(no account, payment, ads, analytics or sale claims inverted),
feed endpoints and cadences exact to liveData, manifest
permission set and allowBackup exact, local file inventory,
Rewards hidden and unconfigured, Data Safety table answers,
hosting options and gates, shell and Rewards byte lengths,
version, live short still 118, and audit, next-cuts, Hermes S30,
README, checklist and this doc. Typecheck, test:logic and
test:rewards green before this lane is called built; counts
reported at close in README and the checklist.
