# Monetization, Play Billing and subscriptions readiness audit packet (Jan 1, 2027; Lane 4bo, 1.1.7 source, not published)

Scope: every priced, paid, subscription and
entitlement door this hub offers, owes or
withholds, measured in source before any
monetization claim. Shell (App.tsx, 15,346
bytes) and Rewards untouched, flag-hidden.
Version 1.1.7 (versionCode 9), READY, NOT
BUMPED. Catalog 51/50. Support stands covered
by Lane 4bn, licenses by Lane 4bm, account and
deletion by Lane 4bb and Console declarations
by Lane 4ak; no prior lane took billing itself,
so this packet takes monetization, Play
Billing and subscriptions. Every Lane 4ah to
4bn pick, allowBackup and the four retention
calls still pending, none pre-selected.
Baseline first: staging tmp/hub-4bn diff-clean
against the main tree outside android build
outputs, hub-4bn-recovery zip test-clean,
logic 1,832 PASS and rewards 31 plus 8
re-enumerated, typecheck clean, before this
packet. Restore check first in the exec-created
writer: no file stood missing, nothing was
restored, and restore-check, write and verify
ran as one act. No publish, Console, hosting,
account, spend, build, device run, WebP swap,
rewards decision, copy change, backup flip,
signing move, version bump, dependency install,
config change, billing enactment, product
creation, payments profile or price change.

Official sources, read Jan 1, 2027: Play Console
Help, https://support.google.com/googleplay/android-developer/answer/9858738
Play Console Help, https://support.google.com/googleplay/android-developer/answer/10281818
Android Developers, https://developer.android.com/google/play/billing/lifecycle/subscriptions
Static census only; no billing flow, product,
subscription, entitlement or device result
exists. Device absent is the standing fact of
this lane.

## Census exact, twelve rows

1. Catalog exact. Twelve priced items stand in
one hardcoded catalog, from cosmetics at 254
cents to presenting sponsor at 85,000 cents,
one of each totalling 194,560 cents; every
price stands near fifteen percent under its
was price, in USD cents only, typed in source.
2. Kinds mixed exact. Two Pro plans named
monthly and yearly, a founding pass one-time
with supply 100, season pass, card pack,
cosmetics, tournament entry, two courses and
three monthly sponsor slots share one list;
a catalog item carries id, name, price, was
price and note only, no product type, base
plan, offer, period, entitlement or delivery.
3. Cart exact. Quantity clamps at ten per item,
unknown items drop on normalize, lines and
totals count in cents, formatUsd prints a
dollar sign and two decimals, and the cart
persists on device in e-network-commerce.json
between visits with no payment taken.
4. Order machine exact. Three statuses only,
awaiting external payment, cancelled and
expired after seven unpaid days; provider
stands null, payment state external not
started, and any paid transition is refused
in words, so no paid, fulfilled or refunded
state can be reached inside this build.
5. Invoice road exact. The only road toward
money is a share packet naming the order,
lines, total and business contact and asking
for an official invoice and delivery terms
before paying anything; it states it is not
a payment, receipt or fulfilment claim.
6. Billing stack absence exact. Five runtime
dependencies carry no Play Billing, in-app
purchase or subscription library, the manifest
asks internet and vibrate only with no billing
permission, and no product id, base plan,
offer, payments profile or Console product
stands entered or picked in this packet.
7. Entitlement absence exact. Nothing in source
reads a purchase, grants Pro, unlocks a
playbook, alert, archive, buff or Discord
role, or restores a purchase; the Pro monthly
note names those benefits as copy only, the
free card stands at zero dollars, and paying
an external invoice would unlock nothing here.
8. Subscription lifecycle absence exact. Monthly
and yearly are name words only; no auto-renew
terms, trial, introductory price, grace period,
account hold, pause, cancel or manage road,
resubscribe, price-change consent or renewal
notice stands, and cancelling an unpaid order
record is not cancelling a subscription.
9. Pricing terms absence exact. No tax or VAT
line, localized price, currency conversion,
discount or promo code, gift road, price-change
or grandfather rule, refund term or launch-price
end date stands; the founding note alone says
delivery and refund terms publish before sale.
10. Random and gated goods exact. A card pack
stands priced at 424 cents while in-game packs
take E Points with published odds summing to
100 and pity in the game, yet the Pro note
names no contents or odds beside its price;
cosmetics say never pay-to-win, tournament
entry prices a backend that is not open, and
sponsor slots say labelled, never a bought
recommendation, with no affiliate link live.
11. Finder, link and copy exact. One pro-catalog
door carries buy, cart, price, checkout and
affiliate keywords with the gate paid checkout
not connected; billing, subscription and refund
find no door, pro and shop slugs land on Pro
while billing, checkout, subscribe and refund
parse to null, legal copy says no payment is
taken, and the store full text says the same.
12. Rewards hidden exact. No rewards provider SDK
stands bundled, the tab stands flag-hidden, zero
Rewards fetch fires in the Play-default build,
and no rewards decision rides on this packet.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut.

## Risk rows

| # | Risk | Standing |
| 1 | Priced catalog read as live checkout | No provider, order expires unpaid |
| 2 | Digital goods steered off Play Billing | Invoice road only, policy gate unpicked |
| 3 | Monthly read as auto-renewing sub | Name word only, no lifecycle |
| 4 | Paid invoice unlocks nothing | No entitlement read in source |
| 5 | Was-now launch price never ends | No end date or grandfather rule |
| 6 | Tax and locale price mismatch | USD cents hardcoded only |
| 7 | Priced pack odds not beside price | Odds live in game, not Pro note |
| 8 | Tournament and season delivery owed | Backend and dates unbuilt |
| 9 | Sponsor slot read as served ad | Catalog item, labelled, not served |
| 10 | Refund and cancel road invented | No term, road or owner stands |

## Device and billing checks exact, ten, none run this lane

1. Fresh install: Pro catalog exact, twelve
items, was and now prices, nothing charged.
2. Cart walk: add, one more, one less, remove
and clear exact, quantity clamps at ten.
3. Order record: place, share invoice packet,
cancel and expire exact, no paid state offered.
4. Relaunch: cart and order history persist on
device, stale unpaid record expires at seven.
5. Finder search buy, cart, price and checkout:
pro-catalog lands with its gate spoken exact.
6. Finder search billing, subscription and
refund: standing exact, no invented door lands.
7. Deep links pro and shop land on Pro; billing,
checkout, subscribe and refund each refused.
8. TalkBack walk of Pro: price, quantity, total
and no-payment truth spoken exact before taps.
9. Largest system font and airplane cold start:
catalog, cart and orders readable offline exact.
10. Rewards absence: no fetch fires default build.

## Evidence log

| # | Evidence | Standing |
| 1 | Pro catalog standing | Empty |
| 2 | Cart walk and clamp | Empty |
| 3 | Order share cancel expire | Empty |
| 4 | Relaunch persistence expiry | Empty |
| 5 | Finder buy checkout search | Empty |
| 6 | Finder billing refund search | Empty |
| 7 | Deep-link landings refusals | Empty |
| 8 | TalkBack Pro walk | Empty |
| 9 | Largest font airplane Pro | Empty |
| 10 | Rewards absence | Empty |
| 11 | Catalog doors | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Billing road: [Play Billing / external invoice only / undecided]
Product split: [digital in Play, services out / all one road / undecided]
Subscription shape: [auto-renewing base plans / prepaid / undecided]
Trial intro: [trial or intro offer / none stands / undecided]
Entitlement home: [on-device read / backend account / undecided]
Restore road: [query purchases on start / manual only / undecided]
Cancel manage: [in-app manage road / Play center only / undecided]
Refund road: [Play refund terms / written own terms / undecided]
Price locale tax: [Play localized prices / USD stands / undecided]
Launch was-now: [end date named / launch stands / undecided]
Card pack odds: [odds beside price / E Points only / undecided]
Tournament season: [sell when backend live / presale terms / undecided]
Sponsor slots: [invoice services / Play products / undecided]
Invoice route: [share packet stands / hosted checkout / undecided]
Console products: [create products and profile / none yet / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk
rows, ten checks, twelve empty evidence rows,
sixteen pick lines, Hermes S62, bundle and next-cut
lines at zero bundle bytes, twelve logic guards,
baseline 1,832 and rewards 31 plus 8 verified
against staging tmp/hub-4bn and the recovery zip
before the packet.
Proposed: every billing road held as picks.
Gated: publish, Console, hosting, account, spend,
build, device run, WebP swap, rewards decision,
copy change, backup flip, signing move, version
bump, dependency install, config change, billing
enactment, product creation, payments profile
and price change, each Aerick's call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut,
Hermes S62 verifies Pro catalog, cart and order
machine, invoice packet, Finder billing search,
deep-link refusals and Rewards absence on the
rebuilt build. Nothing enacted.
