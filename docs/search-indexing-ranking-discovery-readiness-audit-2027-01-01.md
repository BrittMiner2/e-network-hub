# Search, indexing, ranking and discovery readiness audit packet (Jan 1, 2027; Lane 4bw, 1.1.7 source, not published)

Scope: every search, indexing, ranking and discovery door this hub offers, owes or withholds, measured in source before any device claim. Shell (App.tsx, 15,346 bytes) and Rewards untouched, flag-hidden. Version 1.1.7 (versionCode 9), READY, NOT BUMPED. Catalog 51/50. Input readiness, deep-link and App Links, settings, accessibility, localization and user-messaging stand covered by their own packets, and partial Finder audits cover empty, spoken, keyboard and parity slices, but no prior packet in docs takes search, indexing, ranking and discovery whole, so this packet takes the Finder catalog and matching and ranking logic, synonyms and aliases, typo tolerance, filters and chips, empty-query and no-result states, recent and history, voice search, content search across games, news, market and emoji, deep-link search terms, indexing of local saves, and Finder term parse results for representative queries, cross-referencing those lanes where the boundaries touch. Every Lane 4ah to 4bv pick, allowBackup and the four retention calls still pending, none pre-selected. Baseline first: staging tmp/hub-4bv at 209 files hash-matched against the main tree outside android build outputs, hub-4bv-recovery zip test-clean at 247 entries and 209 files, 5,778,256 bytes, SHA-256 2828d8362f7b1777cf205db6bf0a0cb2d286bb115506733198b66cb6e8cb8820, logic 1,928 PASS and rewards 31 plus 8 re-enumerated, typecheck clean, before this packet. Restore check first in the exec-created writer, and restore-check, write and verify ran as one act. No publish, Console, hosting, account, spend, build, device run, search enactment, rewards decision, copy change, backup flip, signing move, version bump, dependency install or config change; no rewards decision rides on this packet.

Official sources, read Jan 1, 2027: Android Developers, https://developer.android.com/develop/ui/views/search
Material Design, https://m3.material.io/components/search/guidelines
React Native, https://reactnative.dev/docs/textinput
Static census only; no search, indexing, ranking or discovery result exists on device. Device absent is the standing fact of this lane.

## Census exact, twelve rows

1. Finder catalog exact. Fifty-one surfaces stand catalogued and fifty visible with Rewards flag-hidden, split Home 5, Ideas 2, Watchlist 2, E School 35, Pro 1 and More 5, fourteen visible entries naming a gate; the Finder mounts on Home, E School and More from one shared component, results capped at eight in the render against a default limit of six in the pure function, and every result names tab, lane, exact card, gate and deep link before the tap.
2. Matching and ranking exact. Query trims and lowercases, splits on whitespace, and every term must match, strict AND with no OR, phrase, prefix-operator or exclusion road; per term a name-prefix scores 5, an exact name word 4, an exact keyword word 2 and any substring in name, where, keywords or tab 1, ties break alphabetical by name, and no recency, frequency, personalization or gate state moves the rank, so wallet lands erainbow then shared-wallet and deck lands collection-deck, command-deck, galactic-battle.
3. Synonyms and aliases exact. Synonym power is hand-authored keywords alone, 454 keyword words and 389 unique across the visible catalog, defence beside defense and armour beside armor typed by hand; no synonym map, stemming, plural folding or diacritic folding stands, so emoji lands emoji-pack while the accented spelling finds no door, and substring matching breeds false friends, earn landing ai-coach through learn and the landing minions and realm-travel through household and other.
4. Typo tolerance exact. The Finder itself never fuzzy-matches; tolerance lives only in no-match suggestions, edit distance at most 2 with the same first letter over name, keyword and tab tokens of three letters or more, capped at six and each verified to match before it renders, so minon offers minion and minions and walet offers wallet; card suggestions run the same distance over a narrow type, rarity, realm and starter vocabulary, and emoji offers starters only, no near-miss road at all.
5. Filters and chips exact. The Finder carries no facet filter by tab, lane, game or gate, only Try-term suggestion chips and a Clear search button; the card collection is the one filtered search, ownership all, owned, missing and deck chips, type and rarity cycle buttons, five sorts rarity, power, cost, name and owned, realm filter standing in logic with no control on screen; emoji search carries no filter or sort, and market symbol filtering is an internal prop, never a reader control.
6. Empty-query and no-result states exact. A blank Finder query shows no results by design, limit zero in the render, six verified starters minions, quiz, wallet, save, boss and privacy below a status line naming the fifty; a no-match query speaks plain, offers near-miss then starter chips, and the search key only dismisses the keyboard; blank emoji shows all sixteen designs and blank card search shows the filtered collection, three blank truths named exact, never one shape forced over all.
7. Recent, history and voice exact. Zero recent-search, search-history or query-history road stands, zero voice, speech or microphone search stands and no microphone permission is asked; each query lives in component state per mount, Finder, card and emoji fields alike, so leaving and returning starts blank, nothing typed is persisted, indexed or spoken back beyond a character count, and autoCorrect stands false on all three search fields.
8. Game content search exact. The 72-card collection searches name, type, rarity, realm and text as one lowercased phrase substring, not term AND, so wall finds nine and wall garden finds none where the Finder would split the terms; the AI coach retrieves from eight authored lessons by keyword substring count, ties keeping bank order, no lesson standing for a miss; ESC skills, monsters, resources, quests and Multiverse systems carry no search field at all, discovery there is scroll and Finder door only.
9. News, market, ideas, watchlist, Pro and emoji content exact. Emoji search is term AND over name, Discord name, meaning and keywords across sixteen designs, unranked in catalog order, fire landing fire-e and gold e landing e-gold; live news headlines, market tokens, idea stream, watchlist picks and the Pro catalog carry no search field, so a headline, a token beyond the board, a past idea or a product is findable only by scroll, by Finder door to the board, or not at all.
10. Discovery ranking beyond search exact. The Command Deck ranks next actions by authored urgency, top five shown, waiting counted at urgency 70 or more, read from the real save; Finder starters, First Steps onboarding and the deck are the discovery roads, with no trending, recommended-for-you, recently-viewed or frequency-ranked road, and no analytics feeding any rank, so discovery stays authored and save-true, never engagement-tuned.
11. Indexing and local saves exact. No inverted index, database, search library or background indexing stands; every keystroke linear-scans fifty surfaces, seventy-two cards, sixteen designs or eight lessons in memory, haystacks rebuilt per query, no debounce standing because none is needed at this size; local saves, profiles, order records and watchlist proof history are not indexed or searchable, a privacy strength and a findability gap named in one breath.
12. Finder and deep-link term parse exact. Search, find, discover, index, recent, voice, filter and sort find no Finder door and parse to null as deep links; ranking lands achievements, history lands pro-catalog, news lands live-news, market lands live-market then grand-exchange, btc lands live-market, settings lands settings and large text lands settings; rewards and cashout find no door while the flag hides the tab, earn lands ai-coach by substring, wallet save finds nothing under strict AND, a single letter floods the eight cap, and surface deep links resolve exact catalog ids only, enetworkhub://surface/minions landing while the Rewards surface id and unknown ids resolve null.

## Risk rows

| # | Risk | Standing |
| 1 | Strict AND kills natural two-word queries, wallet save finding nothing | Named, unbuilt |
| 2 | Substring false friends rank noise, earn landing ai-coach through learn | Named, unbuilt |
| 3 | Hand keywords drift as surfaces grow, synonyms only as good as the last edit | Named, unbuilt |
| 4 | Typo help only after a dead end, and only same-first-letter near misses | Named, unbuilt |
| 5 | No facet filters, so a broad term floods the eight cap with no narrowing road | Named, unbuilt |
| 6 | No recent searches, so repeat finding starts from blank every mount | Named, unbuilt |
| 7 | No voice road, so hands-busy and low-vision typing carries the whole load | Named, unbuilt |
| 8 | News, market, ideas and Pro content unsearchable beyond their boards | Named, unbuilt |
| 9 | Card phrase logic and Finder term logic disagree under the same fingers | Named, unbuilt |
| 10 | Saves unindexed, so a profile, order or proof is scroll-only to find again | Named, unbuilt |

## Search checks exact, ten, none run this lane

1. Finder starters: six chips, each lands its named card.
2. Ranking order: wallet, deck and cards land in scored order.
3. Typo road: minon and walet offer verified near misses.
4. Strict AND: wallet save dead-ends with starter chips standing.
5. Card filters: ownership, type, rarity and sort narrow exact.
6. Emoji search: term AND lands, blank shows all sixteen.
7. Coach retrieval: keyword question lands its lesson, miss stays honest.
8. Content gaps: news, market and Pro carry no search field.
9. Deep-link terms: search and discover refuse, surface id lands.
10. Rewards absence: rewards and cashout find no door.

## Evidence log

| # | Evidence | Standing |
| 1 | Finder starter landing | Empty |
| 2 | Ranking order read | Empty |
| 3 | Typo suggestion read | Empty |
| 4 | Strict AND dead end | Empty |
| 5 | Card filter read | Empty |
| 6 | Emoji search read | Empty |
| 7 | Coach retrieval read | Empty |
| 8 | Content gap read | Empty |
| 9 | Deep-link refusal read | Empty |
| 10 | Recent and voice absence | Empty |
| 11 | Catalog doors | Empty |
| 12 | Aerick picks signed | Empty |

## Copyable pick lines

Ranking weights: [5/4/2/1 stands / reweight picked / undecided]
Multi-term logic: [strict AND stands / OR fallback picked / undecided]
Synonym map: [hand keywords stand / map picked / undecided]
Stemming and diacritics: [none stands / folding picked / undecided]
Typo road: [suggestions stand / fuzzy match picked / undecided]
Facet filters: [none stands / facets picked / undecided]
Result cap: [eight stands / wider picked / undecided]
Recent searches: [none stands / recent picked / undecided]
Voice search: [none stands / voice picked / undecided]
Content search scope: [boards stand / content picked / undecided]
Card phrase logic: [phrase stands / term AND picked / undecided]
Emoji ranking: [catalog order stands / ranked picked / undecided]
Save indexing: [unindexed stands / indexed picked / undecided]
Discovery personalization: [authored stands / personal picked / undecided]
Finder search door: [none stands / door picked / undecided]
Promotion: [hold packet / enact picked roads / undecided]

Sixteen lines, none pre-selected, no default filled.

## Built, proposed, gated

Built: this packet, twelve census rows, ten risk rows, ten checks, twelve empty evidence rows, sixteen pick lines, Hermes S70, bundle and next-cut lines at zero bundle bytes, twelve logic guards, baseline 1,928 and rewards 31 plus 8 verified against staging tmp/hub-4bv and the recovery zip before the packet.
Proposed: every search, indexing, ranking and discovery road held as picks.
Gated: publish, Console, hosting, account, spend, build, device run, search enactment, rewards decision, copy change, backup flip, signing move, version bump, dependency install and config change, each Aerick call.
Catalog 51/50, shell 15,346 bytes, C1 to C5 uncut, Hermes S70 verifies Finder starters, ranking order, typo suggestions, strict AND dead end, card filters, emoji search, coach retrieval, content gaps, deep-link refusals and Rewards absence on the rebuilt build. Nothing enacted.
