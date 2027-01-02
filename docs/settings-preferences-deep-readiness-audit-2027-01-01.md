# Settings and preferences deep readiness audit packet (Jan 1, 2027; Lane 4bl, 1.1.7 source, not published)

Scope: every preference this hub stores, flips,
persists and obeys, measured in source before any
settings claim. Shell (App.tsx, 15,346 bytes) and
Rewards untouched, flag-hidden. Version 1.1.7
(versionCode 9), READY, NOT BUMPED. Catalog 51/50.
Notifications stand covered by Lane 4ax and error
copy by Lane 4bf; settings switches spoke parity in
Lane 4ae only, so this packet takes settings deep.
Every Lane 4ah to 4bk pick, allowBackup and the four
retention calls still pending, none pre-selected.
Recovery first: file loss in the main tree restored
from staging tmp/hub-4bk, identical to tmp/hub-4bj
and the hub-4bj-recovery zip; 47 files restored,
45 missing plus emojiPack and galactic truncated,
hash-verified, baseline logic 1,796 and rewards
31 plus 8 re-enumerated before this packet.
No publish, Console, hosting, account, spend, build,
device run, WebP swap, rewards decision, copy change,
backup flip, signing move, version bump, dependency
install, config change or settings enactment.

Official sources, read Jan 1, 2027: Android
Developers, https://developer.android.com/guide/topics/ui/accessibility/testing
https://developer.android.com/guide/topics/data/autobackup
React Native, https://reactnative.dev/docs/0.77/accessibilityinfo
Expo, https://docs.expo.dev/versions/latest/sdk/filesystem/
Static census only; no settings, persistence or
device result exists.
Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Shape and defaults exact. HubSettings holds five
fields, four booleans and onboardingDone strings;
defaults confirm destructive true, large text false,
reduce motion false, show onboarding true, done
empty, so a fresh device asks before destructive
profile work and shows first steps.
2. Normalize exact. A non-object or array wakes the
defaults whole; each boolean accepts boolean type
only, a truthy string or number falls back; done
keeps strings only, deduped, capped at 32, unknown
step ids kept; unknown settings keys are dropped,
never carried, unlike unknown save keys.
3. Toggle exact. toggleSetting flips one of four
named keys and preserves every other field including
onboardingDone; the four More switches speak switch
role with checked mirroring the stored app setting,
reduce motion checked app-only with effective
standing in the label, Lane 4ae standing.
4. Persistence exact. One file, e-network-settings
json in Paths.document, loaded once at shell mount
through normalize, every update writes the whole
object sync with no version, backup, debounce or
merge; writeNamedJson returns success or memory
fallback, and the shell update caller ignores that
return, so a failed write speaks nothing.
5. Confirm destructive exact. Only profile reset
and profile delete read this switch, through
readiness confirmRequired plus a fresh file read in
each handler; every other destructive one-tap action
stands outside it, and the spoken label says so,
destructive actions that read this switch.
6. Large text exact. On scales TextScaleContext to
1.18, off to 1, applied immediately shell-wide;
six useContext consumers in design components and
shared rows read it, buttons rows and titles scale,
Android system font scaling stacks on top, and no
per-surface opt-out or second step stands.
7. Reduce motion exact. Effective motion is app OR
system, the system flag tri-state with null unread
never guessed off, status line naming the holding
switch; it stills anchor glide and gold pulse to
instant landing and still outline, the one Animated
surface in source, nothing wider claimed.
8. Onboarding exact. Five steps, claim daily, first
battle, first skill, send minion, export save;
progress counts known ids only, completing an
unknown or done id is a no-op, completing the set
auto-hides the checklist, and no reset-progress
door stands once steps are done.
9. Doors exact. Settings and first-steps are Finder
surfaces in the 51 catalog, 50 visible; Home shows
the checklist only when shown and incomplete with
mark-done and hide doors, Command Deck pushes the
next-step action only under the same two conditions,
More holds the four switches on one card.
10. Neighbours exact. Settings are device-wide, not
per profile; profile reset, profile delete and
clearSave leave them standing, the save export code
excludes settings, privacy copy names settings
stored on this device, and allowBackup true carries
the file to Auto Backup and device transfer.
11. Absent settings exact. No theme, language,
notification, sound, haptic, refresh or account
preference field stands; userInterfaceStyle dark is
fixed in app.json, notifications stand Lane 4ax
with zero notification permission, and no settings
search, reset-to-defaults or export door exists.
12. Rewards hidden exact. No rewards preference
stands in HubSettings, the tab stands flag-hidden,
zero Rewards fetch fires in the Play-default build,
and no rewards decision rides on this packet.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut.

## Risk rows

| # | Risk | Standing |
| 1 | Confirm switch scope read wider | Reset and delete only, label qualifies |
| 2 | Failed settings write silent | Return ignored, memory fallback unnamed |
| 3 | Unknown onboarding ids auto-hide | Length counts unknowns, progress does not |
| 4 | Unknown settings keys dropped | Normalize rebuilds five fields only |
| 5 | No settings version or backup | Whole-object sync write, one file |
| 6 | Large text single 1.18 step | System scaling stacks, no opt-out |
| 7 | Reduce motion scope anchor-only | One Animated surface, wider motion untested |
| 8 | Onboarding no reset door | Done stands, checklist hides complete |
| 9 | Device-wide settings surprise | Profiles share, reset leaves standing |
| 10 | Absent theme language notification | Dark fixed, zero fields, picks held |

## Device and settings checks exact, ten, none run this lane

1. Fresh install: defaults exact, confirm on, first
steps shown, large text and reduce motion off.
2. Flip each switch, kill and relaunch, every value
and onboardingDone exact after restore.
3. Confirm off: profile reset and delete act first
tap; confirm on: first tap arms, changes nothing.
4. Large text on at largest system font: rows,
buttons and titles readable, nothing clipped shut.
5. Reduce motion matrix: app, system, both, neither
and unread, status line and landing exact each.
6. Onboarding walk: five steps done, checklist
auto-hides, deck action clears, progress exact.
7. Corrupt settings file: defaults wake, save and
profiles untouched, no crash, standing recorded.
8. Write failure drill: storage route broken, flip
speaks or stands silent exactly as recorded.
9. Restore drill: backed-up settings land on a fresh
install, switches and done list exact.
10. Rewards absence: no fetch fires default build.

## Evidence log

| # | Evidence | Standing |
| 1 | Fresh defaults | Empty |
| 2 | Flip and relaunch | Empty |
| 3 | Confirm scope | Empty |
| 4 | Large text largest font | Empty |
| 5 | Reduce motion matrix | Empty |
| 6 | Onboarding walk | Empty |
| 7 | Corrupt settings wake | Empty |
| 8 | Write failure standing | Empty |
| 9 | Restored settings | Empty |
| 10 | Rewards absence | Empty |
| 11 | Catalog doors | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Confirm scope: [all destructive / reset-delete stands / undecided]
Large text steps: [multi-step / 1.18 stands / undecided]
Reduce motion scope: [wider motion / anchor stands / undecided]
Onboarding reset: [reset door / done stands / undecided]
Unknown step ids: [drop unknown / keep stands / undecided]
Settings version: [stamp file / unversioned stands / undecided]
Write failure: [surface failure / silent stands / undecided]
Unknown keys: [carry through / drop stands / undecided]
Reset defaults: [defaults door / none stands / undecided]
Profile scope: [per profile / device-wide stands / undecided]
Export inclusion: [include settings / excluded stands / undecided]
Backup inclusion: [exclude file / allowBackup stands / undecided]
Theme road: [theme pick / dark fixed stands / undecided]
Language road: [language pick / none stands / undecided]
Notification setting: [preference field / none stands / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk
rows, ten checks, twelve empty evidence rows,
sixteen pick lines, Hermes S59, bundle and next-cut
lines at zero bundle bytes, twelve logic guards,
47-file recovery hash-verified before the packet.
Proposed: every settings road held as picks.
Gated: publish, Console, hosting, account, spend,
build, device run, WebP swap, rewards decision,
copy change, backup flip, signing move, version
bump, dependency install, config change and
settings enactment, each Aerick's call. Catalog
51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes
S59 verifies fresh defaults, flip relaunch, confirm
scope, large text, reduce motion matrix, onboarding
walk and Rewards absence on the rebuilt build.
Nothing enacted.
