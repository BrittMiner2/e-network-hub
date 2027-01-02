// Exact public copy, split out of publicReadiness in Lane 4af so it
// evaluates only when the lazy More tab first opens (privacy and legal
// lines render there and nowhere else; the store listing has no runtime
// importer and is read by the logic guards only). Every claim here must
// stay true of the shipped build; the strings moved verbatim, so no
// visible or spoken label changed. Pure data, no imports.
// Lane 4ag: every count the copy states, typed once here and
// guard-pinned to its source (catalog, CARDS, REALMS, SKILLS,
// FISH_SPECIES, POINTS_PER_ENET); no imports, strings unchanged.
export const PUBLIC_COPY_CLAIMS = {
  pointsPerEnet: 10000,
  visibleSurfaces: 50,
  cards: 72,
  realms: 14,
  skills: 14,
  skillLevelCap: 99,
  fishSpecies: 34,
} as const;
const claims = PUBLIC_COPY_CLAIMS;
const pointsPerEnetLabel = claims.pointsPerEnet.toLocaleString('en-US');
export const PRIVACY_COPY = [
  'Stored on this device only: progress, profiles, settings, cart, order records, the last-good live market board (public prices with their fetch time, restored labelled stale when offline), any public wallet address you paste for read-only mirroring, pasted heartbeat data, opt-in coarse device buckets (maker, tier, self-selected carrier and plan), and the E Play Rewards prototype ledger where that tab is enabled. No account, no cloud sync, no analytics upload, no advertising ID.',
  'Live boards fetch public data only: market prices from the CoinGecko public API (attributed on the board) and headlines from CoinDesk, Cointelegraph, Decrypt, and BBC Business RSS. Those requests carry no account, save, or personal data; like any web request, the provider sees your IP address and standard request headers under its own policy. Rate limits back off instead of retrying in a hammer loop.',
  'Export codes are created only when you tap export, and go only where you send them. Anyone holding a code can import that progress, so keep codes private. If Android Auto Backup is on, Android may back up app data to your own Google account under Google terms; that is your device setting, not our server.',
  'Device perk lanes are opt-in and coarse: self-selected carrier and plan buckets only. Never IMEI, IMSI, ICCID, phone number, SIM data, location, or carrier account access.',
  'Permissions are internet (live boards and links) and vibrate only; no storage, location, camera, microphone, contacts, or notification permission. Links open outside the app. Verify domains before signing or paying anything; the hub never asks for a seed phrase, private key, or wallet password.',
];
export const LEGAL_COPY = [
  `E Points are an in-app score with no cash value. ${pointsPerEnetLabel} E Points allow purchase of 1 ENET only when ENET is deployed and sale terms publish; ENET is not deployed today and no cash-out is promised.`,
  'No payment is taken in this app. Cart and order records hold launch prices on this device only and expire unpaid.',
  'Live market and news boards refresh from public sources with dated prints and honest stale states; watchlist levels and paper marks stay dated. Education only, never financial advice and never a guaranteed profit claim. No trigger, no trade.',
  'Online PvP, online alliances, online trading, and leaderboards require a backend that is not live; local and snapshot modes are labelled as such.',
  'No affiliate links are in this build. If a future link may pay The E Network a commission, it will be labelled where it appears.',
  'E Play Rewards is hidden in the Play build and stays a local prototype where enabled: no ad, offerwall, sponsor, or payout provider is connected, the pool is unfunded, Reward Points have no cash value today, and no earnings or cashout are promised.',
];
export const STORE_LISTING = {
  title: 'The E Network',
  short: 'Galactic Odyssey cards, ESC skills and homes, and a multiverse of bounded daily loops; local saves, no account needed.',
  full: [
    'Two games, one wallet of E Points, zero fake online claims.',
    `Command Deck reads your on-device save and ranks what is waiting: returned minions, unclaimed login, ready quiz, next briefing. Surface Finder searches all ${claims.visibleSurfaces} named surfaces in one box.`,
    `Galactic Odyssey: collect ${claims.cards} cards across ${claims.realms} realms, build decks, open packs with published odds and pity, fuse, awaken, evolve, and battle AI tiers or local snapshot opponents.`,
    `ESC: train ${claims.skills} skills toward ${claims.skillLevelCap}, gather, craft, fish ${claims.fishSpecies} species, fight monsters and bosses, run dungeons and expeditions, and grow a home, not a base.`,
    'Multiverse: minion trips, a Grand Exchange order book against labelled house liquidity, realm travel to secret Aetheria, factions, alliances, treasure maps, mystery rifts, and branching journeys.',
    'Honest by design: saves stay on your device with export codes, no payment is taken in app, live market and news boards refresh with dated prints, and gated features say so plainly.',
  ],
  screenshots: [
    'Home: every door reachable, briefings schedule',
    'E School: Galactic battle with starter deck',
    'E School: ESC skills, home rooms, fishing',
    'Multiverse: minions, GE order book, realm map',
    'Watchlist: dated board with trigger discipline',
    'More: settings, privacy, channels',
  ],
  keywords: ['AerickM', 'DoughDirty', 'card game', 'idle rpg', 'skills', 'deck builder', 'multiverse', 'quests'],
};
