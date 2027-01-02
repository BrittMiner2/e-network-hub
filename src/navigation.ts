// Hub deep-link navigation (Aerick Dec 30, 2026: anything unreachable
// needs to be reachable). Pure parser: enetworkhub://<tab> and
// enetworkhub://tab/<tab> select a tab; Lane 4i adds lane links
// (enetworkhub://e-school/world, bare enetworkhub://world) and surface
// links (enetworkhub://surface/<catalog-id>, resolved against the
// Surface Finder catalog in commandDeck.ts). Lane 4j: a surface route
// also scrolls to its card anchor on landing, and Play surfaces name
// their game toggle. Anything else is rejected
// and the app stays where it is. No link can trigger a purchase, claim,
// signature, or publish; navigation only.
import { REWARDS_VISIBLE } from './buildFlags';

export const HUB_TABS = ['Home', 'Ideas', 'Watchlist', 'E School', 'Rewards', 'Pro', 'More'] as const;
export type HubTab = (typeof HUB_TABS)[number];

// E School sub-tab lanes (Lane 4h). One type shared by the shell, the
// Command Deck, the Surface Finder and deep links, so a route can name
// the exact stack instead of dropping the player on Play by default.
export const ESCHOOL_LANES = ['Play', 'World', 'Daily', 'Tools'] as const;
export type ESchoolLane = (typeof ESCHOOL_LANES)[number];
// Play lane game toggle (Lane 4j): Galactic and ESC stacks share the
// lane, so a Play surface route names its game or the anchor card may
// not be mounted when the scroll lands.
export const ESCHOOL_GAMES = ['Galactic', 'ESC'] as const;
export type ESchoolGame = (typeof ESCHOOL_GAMES)[number];
// surfaceId (Lane 4j) asks the shell to scroll to that card after the
// tab/lane/game landing; omitted means land at the top as before.
export type HubNavigate = (tab: HubTab, lane?: ESchoolLane, surfaceId?: string) => void;

export interface HubRoute {
  tab: HubTab;
  lane?: ESchoolLane;
  game?: ESchoolGame;
  surfaceId?: string;
}

const SLUGS: Record<string, HubTab> = {
  home: 'Home',
  ideas: 'Ideas',
  watchlist: 'Watchlist',
  'e-school': 'E School',
  eschool: 'E School',
  school: 'E School',
  games: 'E School',
  rewards: 'Rewards',
  earn: 'Rewards',
  play: 'Rewards',
  quests: 'Rewards',
  cashout: 'Rewards',
  pro: 'Pro',
  shop: 'Pro',
  more: 'More',
  channels: 'More',
  emoji: 'More',
  stickers: 'More',
  news: 'Home',
  market: 'Watchlist',
  prices: 'Watchlist',
};


const LANE_SLUGS: Record<string, ESchoolLane> = {
  play: 'Play', world: 'World', daily: 'Daily', tools: 'Tools',
};
const ESCHOOL_SLUGS = ['e-school', 'eschool', 'school', 'games'];

// Full route parse (Lane 4i). A surface link returns tab null plus the
// catalog id; commandDeck.resolveHubLink turns it into a real route and
// rejects unknown ids, so this module never imports the catalog and the
// shell eager bundle stays light. Query/fragment are ignored exactly as
// before: navigation only, no parameter can claim, buy, sign or publish.
export function parseHubRoute(
  url: string, showRewards: boolean = REWARDS_VISIBLE,
): HubRoute | { tab: null; surfaceId: string } | null {
  if (typeof url !== 'string') return null;
  const m = url.trim().toLowerCase().match(/^enetworkhub:\/{2,3}([a-z0-9/-]+)\/?(?:[?#].*)?$/);
  if (!m) return null;
  const seg = m[1].split('/').filter(Boolean);
  const gated = (tab: HubTab | null): HubTab | null =>
    tab === 'Rewards' && !showRewards ? null : tab; // dead while flag hides tab
  if (seg.length === 1) {
    // Bare lane names land in E School; 'play' stays the legacy Rewards
    // alias, so Play is reached as e-school/play, never by stealing it.
    if (seg[0] !== 'play' && LANE_SLUGS[seg[0]]) return { tab: 'E School', lane: LANE_SLUGS[seg[0]] };
    const tab = gated(SLUGS[seg[0]] ?? null);
    return tab ? { tab } : null;
  }
  if (seg.length === 2 && seg[0] === 'tab') {
    const tab = gated(SLUGS[seg[1]] ?? null);
    return tab ? { tab } : null;
  }
  if (seg.length === 2 && ESCHOOL_SLUGS.includes(seg[0]) && LANE_SLUGS[seg[1]]) {
    return { tab: 'E School', lane: LANE_SLUGS[seg[1]] };
  }
  if (seg.length === 2 && seg[0] === 'surface' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(seg[1])) {
    return { tab: null, surfaceId: seg[1] };
  }
  return null;
}

export function parseHubDeepLink(url: string, showRewards: boolean = REWARDS_VISIBLE): HubTab | null {
  const route = parseHubRoute(url, showRewards);
  return route ? route.tab : null;
}

export function hubLaneDeepLink(lane: ESchoolLane): string {
  return `enetworkhub://e-school/${lane.toLowerCase()}`;
}

export function hubSurfaceDeepLink(surfaceId: string): string {
  return `enetworkhub://surface/${surfaceId}`;
}

export function hubDeepLink(tab: HubTab): string {
  const slug = Object.keys(SLUGS).find((k) => SLUGS[k] === tab && !['eschool', 'school', 'games', 'earn', 'play', 'quests', 'cashout', 'shop', 'channels', 'emoji', 'stickers', 'news', 'market', 'prices'].includes(k));
  return `enetworkhub://${slug ?? 'home'}`;
}

// Lane 4ab: navigation and external-link readiness for the Ideas,
// More and Watchlist screen buttons. This module is eager (the shell
// imports it), so the reads stay small and the bundle audit prices
// navigation on the Lane 4ab line; destinations and the external
// step are spoken exact before the tap, visible labels unchanged.
export const AERICK_FACEBOOK_URL = 'https://facebook.com/100022950310056';
// Lane 4ac: channel doors single-source; the More link rows, their
// fallback notes and the spoken labels all read these exact addresses.
export const AERICK_X_URL = 'https://x.com/888AerickM';
export const ENETWORK_DISCORD_URL = 'https://discord.me/TheENetwork';
export const BUSINESS_CONTACT_EMAIL = 'mediaetcetera6@gmail.com';
export const BUSINESS_CONTACT_MAILTO = `mailto:${BUSINESS_CONTACT_EMAIL}`;
// Lane 4ac: E School lane notes single-source; the lane tabs render
// the note under the row and speak it on the tab itself.
export const ESCHOOL_LANE_NOTES: Record<ESchoolLane, string> = {
  Play: 'Galactic Odyssey and ESC; pick the game in the wallet card above',
  World: 'Multiverse; minions, exchange, realms, factions, bazaar, rifts',
  Daily: 'Checklist, expedition, bounty, profile, achievements, collection',
  Tools: 'Profiles, E Rainbow, perks, coach, claimables, dapps, ENET, save',
};
export interface NavReadiness { state: 'ready' | 'incomplete'; verb: string; subject: string; detail: string; label: string; }
const navLabel = (verb: string, subject: string, detail: string): string => `${verb} ${subject}; ${detail}`;
export function openAerickFacebookReadiness(linkNoteShown: boolean): NavReadiness {
  const verb = 'Open'; const subject = 'Aerick on Facebook';
  const detail = `external link, leaves the hub for ${AERICK_FACEBOOK_URL} in your browser or the Facebook app; publishing runs through the connected Facebook account, never from this app, and nothing is sent, signed or posted by this tap${linkNoteShown ? '; the fallback address note is already shown below from a failed open' : '; if it does not open, the address is shown below and nothing was sent or signed'}`;
  return { state: 'ready', verb, subject, detail, label: navLabel(verb, subject, detail) };
}
export type HubNavigateDestination = 'eschool-play' | 'watchlist' | 'eschool-tools' | 'eschool';
export function hubNavigateReadiness(destination: HubNavigateDestination): NavReadiness {
  const lanes = ESCHOOL_LANES.join(', ');
  const table: Record<HubNavigateDestination, { verb: string; subject: string; detail: string }> = {
    'eschool-play': { verb: 'Play and learn in', subject: 'E School', detail: `opens the E School tab on the Play lane, Galactic Odyssey and ESC toggle at the shared wallet; lanes are ${lanes}, one save across all of them; navigation only, nothing is spent, claimed, signed or published` },
    watchlist: { verb: 'Open', subject: 'dated watchlist board', detail: 'opens the Watchlist tab, named markets and conditional plays on a dated snapshot with trigger distance, proof grader and discipline card; snapshot prints are dated, never live by claim; navigation only, no trigger no trade, nothing trades or signs' },
    'eschool-tools': { verb: 'Open', subject: 'insights in E School', detail: `opens the E School tab on the Tools lane, AI investment insights, claimables radar and the E Rainbow assistant live there; lanes are ${lanes}, one save across all of them; navigation only, educational only, nothing trades, signs or claims on this tap` },
    eschool: { verb: 'Back to', subject: 'E School; games and dapps', detail: `opens the E School tab, games, dapps, profiles, save export, E Rainbow links, coach, claimables and quests live there across the ${lanes} lanes; navigation only, your More settings and emoji selection stay as they are` },
  };
  const row = table[destination];
  return { state: 'ready', verb: row.verb, subject: row.subject, detail: row.detail, label: navLabel(row.verb, row.subject, row.detail) };
}

// Lane 4ac: non-Btn pressable parity. E School lane tabs and the More
// channel link rows read their standing before they speak; ready
// names the verb, subject and exact standing, incomplete never
// speaks the verb and tap explains. Visible labels unchanged.
export function eschoolLaneReadiness(lane: ESchoolLane, current: ESchoolLane): NavReadiness {
  const verb = 'Open'; const subject = `${lane} lane`;
  const standing = lane === current
    ? `already on the ${lane} lane; tapping keeps this stack on screen`
    : `switches the E School stack from the ${current} lane to the ${lane} lane`;
  const detail = `${standing}; ${ESCHOOL_LANE_NOTES[lane]}; lanes are ${ESCHOOL_LANES.join(', ')}, one save across all of them, only the chosen stack renders so the scroll stays short and the save never moves; navigation only, nothing is spent, claimed, signed or reset`;
  return { state: 'ready', verb, subject, detail, label: navLabel(verb, subject, detail) };
}
export function channelLinkReadiness(label: string, url: string): NavReadiness {
  const verb = 'Open'; const subject = label;
  if (url.startsWith('mailto:')) {
    const address = url.slice('mailto:'.length);
    const detail = `external step, leaves the hub for your mail app with a new message addressed to ${address}; nothing is written or sent by this tap, you write it and tap send yourself; if no mail app opens, the address is shown below and nothing was sent`;
    return { state: 'ready', verb, subject, detail, label: navLabel(verb, subject, detail) };
  }
  if (!/^https:\/\//.test(url)) {
    const detail = `this door carries no secure web address the hub will open (${url || 'no address'}); tapping now opens nothing and sends nothing`;
    return { state: 'incomplete', verb, subject, detail, label: `${subject} not ready yet; ${detail}; tap explains what is missing` };
  }
  const detail = `external link, leaves the hub for ${url} in your browser or the matching app; verify the domain before signing or paying anything there; nothing is sent, signed, posted or paid by this tap; if it does not open, the address is shown below and nothing was sent or signed`;
  return { state: 'ready', verb, subject, detail, label: navLabel(verb, subject, detail) };
}
