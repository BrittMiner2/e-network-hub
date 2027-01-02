# Store graphics asset packet (Jan 1, 2027; Lane 4al, 1.1.7 source, not published)

Scope: Play Step 9 graphics, built and held for Aerick's visual
pick. Icon and feature candidates are derived locally from the
approved source art already in the repo, nothing generated fresh,
no substitute person, no claim invented. Screenshot capture is
packeted exact and stays a device act on the rebuilt build; no
screenshot is taken or claimed here. Nothing is uploaded or
entered in Play Console. The app icon in assets/icon.png is not
replaced, live store copy is untouched with the Lane 4ah short
pick still pending and the live short still 118, shell App.tsx
stays 15,346 bytes, Rewards stays flag-hidden and untouched,
version stays 1.1.7 (versionCode 9). Candidates live in
docs/store-graphics/, outside the bundle: no source file
require()s or imports them, and the bundle audit walks src/ plus
assets/ only, so this lane prices at zero bundle bytes, C1 to C5
uncut. Hermes S33 walks the six screenshot landings and Rewards
absence on the rebuilt build. Rebuild every candidate byte for
byte with python3 docs/store-graphics/make-candidates.py;
docs/store-graphics/manifest.json carries the same table in
machine form.

## Specs, exact

Checked Jan 1, 2027 against the Lane 4ak runbook Step 9 table;
Console upload validation at submission governs.

| Asset | Play spec | Standing before this lane |
| --- | --- | --- |
| App icon | 512 by 512, 32-bit PNG with alpha, 1,024 KB max, full square | Source assets/icon.png is 1024 by 1024 RGB PNG, 17,222 bytes, no alpha channel, not upload-ready as-is |
| Feature graphic | 1024 by 500, JPEG or 24-bit PNG, no alpha | No 1024 by 500 asset existed; both heroes are 1080 by 608 |
| Phone screenshots | 2 to 8, each side 320 to 3,840, long side at most twice the short side, JPEG or 24-bit PNG no alpha | Six-frame plan guard-pinned in Lane 4ah; capture still a device act |

## Candidates, built and visually checked

Every candidate below was opened and read as an image this lane.
Icon A is the direct export: gold E, gold, emerald and violet
rings on near-black, rings inset about 21 pixels at 512 so the
circle survives Play's rounded mask, corners plain background.
Icon B is the same art at 448 centered on the source corner
colour (5,5,5) sampled exact, more breathing room, E reads
smaller. Feature A is the network hero, gold spiral core and
emerald orbit centered, no text. Feature B is the E School hero,
aurora, floating isles, cloaked figure left and gold portal
right, no text; read it against the Lane 4aj child-appealing
marketing check before picking. Feature C is Feature A with a
bottom scrim and brand text only: The E Network, the exact
STORE_LISTING.title from src/publicCopy.ts, plus #AerickM
#DoughDirty, the exact hashtags from the app.json description.
No price, ranking, reward, free or profit claim rides any
candidate. Feature text sits centered with clear bottom margin;
some Play placements crop the feature graphic, so A and B carry
no text risk at all and C carries a small crop risk on the tag
line, named plain for the pick.

| Candidate | File | Size | Format | Bytes | SHA-256 |
| --- | --- | --- | --- | --- | --- |
| Icon A direct | docs/store-graphics/icon-512-a-direct.png | 512 by 512 | PNG RGBA, bit depth 8, color type 6, alpha opaque 255 | 65,883 | 3a610c66b7690e1045e2f0075995ab13f5d01955ac2dcd94b8dba5acfea5dd36 |
| Icon B padded | docs/store-graphics/icon-512-b-padded.png | 512 by 512 | PNG RGBA, bit depth 8, color type 6, alpha opaque 255 | 74,746 | 60e241f054312d37c6138369ddb679cd4f085987fa17f95910fbdbe21750971c |
| Feature A network | docs/store-graphics/feature-1024x500-a-network.png | 1024 by 500 | PNG RGB, bit depth 8, color type 2, no alpha | 820,186 | f0cf18b577e951bc8c6142088396a80acb7f92fe6543db0a56f452afbab0e787 |
| Feature B E School | docs/store-graphics/feature-1024x500-b-eschool.png | 1024 by 500 | PNG RGB, bit depth 8, color type 2, no alpha | 920,141 | 5c56f5c73ed10f3f833eeaf492ebad39b470168d6749c41af804955c985e2d50 |
| Feature C network title | docs/store-graphics/feature-1024x500-c-network-title.png | 1024 by 500 | PNG RGB, bit depth 8, color type 2, no alpha | 795,429 | 72938a574f4cc5350d71b826e8287bb15b4aca88fa4f5dd07f2021c5d7fdf118 |

Derivation, exact: icon source 1024 by 1024 RGB, 17,222 bytes,
SHA-256 c6825334a468397c53e81da6e132b869d94d814d6d20476e40be72903ebe1116,
Lanczos downscale to 512, converted RGB to RGBA with opaque
alpha; Icon B downscales to 448 and centers at offset 32,32.
Feature source hero-network.jpg 1080 by 608, 131,004 bytes,
SHA-256 26bf5d0100e04fc151448878649e30b3b0781065484542ba59e5d21c0737156a,
cropped rows 20 to 547; hero-eschool.jpg 1080 by 608, 144,519
bytes, SHA-256 1518a4dd50de4aa042217e573a69025c15e036841ceb5e4d7f78fdcf4ed5581a,
cropped rows 10 to 537; each 1080 by 527 crop resized to 1024
by 500. The staged hero WebP pair is not swapped and not used
here; the bundled JPEGs are the source, device visual check
still gates any WebP swap, saving 75,321 bytes when it lands.

## Aerick pick lines, copyable

Reply with one line per asset, or mix and match:

```text
Icon pick: A direct
Icon pick: B padded
Feature pick: A network, no text
Feature pick: B E School, no text
Feature pick: C network title
Screenshots: crop full-bleed to 1080 by 1920
Screenshots: letterbox whole screen to 1080 by 1920
Captions: none, clean frames
Captions: exact plan lines in the frame band
```

Recommended, held not pre-selected: Icon A direct, it matches
the in-app icon exact; Feature C network title, the name reads
at thumbnail size and the art is the hub hero, with A as the
zero-crop-risk fallback. The pick lands as upload only; no
source asset changes either way.

## Six screenshot frames, exact

Plan lines are STORE_LISTING.screenshots in src/publicCopy.ts,
verbatim. Every frame is the Play-default build, Rewards absent
from every frame, no paid checkout, no live-price claim without
its dated print in frame. Deep links land the exact surface;
scroll only until the named card tops the frame.

| # | Plan line exact | Surface and deep link | Data state in frame |
| --- | --- | --- | --- |
| 1 | Home: every door reachable, briefings schedule | Home tab, command-deck and briefings surfaces, enetworkhub://surface/command-deck | Real save as it stands or a fresh profile, named either way; if a live board edge shows, its LIVE or STALE badge and print time stay in frame, never cropped off |
| 2 | E School: Galactic battle with starter deck | E School Play lane, Galactic toggle, galactic-battle surface, enetworkhub://surface/galactic-battle | Starter deck battle card before or during a battle vs AI; energy, shield and tier labels as rendered, no pack, odds or reward claim added |
| 3 | E School: ESC skills, home rooms, fishing | E School Play lane, ESC toggle, esc-skills surface, enetworkhub://surface/esc-skills | Skills card with real levels as they stand; home rooms and fishing named in caption only if visible in frame, else caption shortens to the skills truth |
| 4 | Multiverse: minions, GE order book, realm map | E School World lane, minions surface, enetworkhub://surface/minions | Minions card with real trip standing; grand-exchange and realm-travel named in caption only if visible in frame, else caption shortens to the minions truth |
| 5 | Watchlist: dated board with trigger discipline | Watchlist tab, watchlist-board surface, enetworkhub://surface/watchlist-board | Dated board exactly as printed, LIVE, STALE or OFFLINE badge plus print date in frame, trigger, stop and target levels as labelled, education line visible, no profit claim |
| 6 | More: settings, privacy, channels | More tab, privacy-terms surface, enetworkhub://surface/privacy-terms | Settings standing as set on device, privacy and legal lines, channel doors; check the frame for personal notifications or addresses before keeping it |

## Capture steps, moto g

1. Rebuilt build only: install the bumped rebuild on Aerick's
   moto g; the APK on disk predates Lanes 4g to 4al and
   profiling or shooting it measures the wrong app.
2. Confirm the Play-default build on device first: tabs Home,
   Ideas, Watchlist, E School, Pro, More, no Rewards tab.
3. Portrait, default text size unless Aerick picks large text
   for the set, brightness up, Do Not Disturb on, notifications
   cleared, battery and clock clean in the status bar.
4. Open each deep link, let the landing settle, let live boards
   finish loading so the badge tells the truth, then capture
   with Power plus Volume Down. One frame per plan line, retake
   any frame with a toast, keyboard, dialog or half-loaded card.
5. Move the six captures off the phone, frame each to 1080 by
   1920 portrait per the framing pick, save as JPEG or 24-bit
   PNG with no alpha, and record file, bytes and SHA-256 beside
   the plan line before upload. Ratio 1920 to 1080 is 1.78 to 1,
   inside the at most 2 to 1 rule, both sides inside 320 to
   3,840.

## Framing and caption rules

- Full-bleed crop: crop the native capture to 1080 by 1920
  anchored on the named card, never stretch, never composite
  fake UI, never crop off a LIVE or STALE badge, print date,
  odds line or education line the frame's truth depends on.
- Letterbox: scale the whole capture to fit 1080 by 1920 on the
  app background #05050D, whole screen preserved including tab
  bar, caption band in the letterbox space only.
- Captions, if picked, are the exact plan line or a shorter
  truthful subset of it, set in the frame band, never over UI,
  never covering a badge, date or label. No caption may add a
  price, profit, reward, earnings, free, number-one or online
  claim; no frame may show a Rewards tab or a paid checkout.
- A stale board is shown stale and labelled stale, or retaken
  when live; the label is never edited, blurred or cropped away
  to make a frame read fresher than the data.

## Stale root screenshots, quarantine, never upload

The four revyl PNGs at repo root are version 1.1.0 captures,
1080 by 2400, ratio 2.22 to 1, over the Play ratio, stale
against 1.1.7 surfaces, and gitignored as local screenshots.
Never upload them, never frame them as current, never rename
them into the set.

| File | Size | Bytes | SHA-256 |
| --- | --- | --- | --- |
| revyl-home-1.1.0.png | 1080 by 2400 | 294,790 | fdb080f0b5c2fc6e... |
| revyl-eschool-1.1.0.png | 1080 by 2400 | 265,778 | 59a783a63bbd7873... |
| revyl-pack-1.1.0.png | 1080 by 2400 | 292,472 | 031ea4521a807903... |
| revyl-restored-1.1.0.png | 1080 by 2400 | 269,868 | e95e5c7b47324bd6... |

## Upload gates

Upload is a Play Console Step 9 act in the Lane 4ak runbook
order, after Aerick's pick lines land: re-verify the picked
file's SHA-256 against the table above, upload icon, feature
graphic and the six framed screenshots, and let Console
validation govern; a rejection reopens this packet, never a
quiet substitute file. Tablet screenshots and promo video stay
optional Aerick calls from the runbook. Nothing here publishes,
enters Console, opens an account, spends, builds an APK, claims
a device run, swaps WebP, changes rewards or changes copy.
Hermes S1 to S33 runs on the rebuilt build; S33 verifies the
six landings, dated badges and Rewards absence before any
frame is kept. C1 to C5 uncut.
