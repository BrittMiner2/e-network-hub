// E Rainbow integration for the hub (Aerick Dec 30 2026): the hub is the
// recommended front door to E Rainbow. NON-CUSTODIAL BY DESIGN: the hub
// never holds a seed, private key, or funds; it stores only a public
// read-only address the user pastes, deep-links into E Rainbow for every
// signature, and mirrors status. Pure functions, unit-tested.

export const ERAINBOW_SCHEME = 'erainbow://';
export const ERAINBOW_INSTALL_URL = 'https://github.com/BrittMiner2/e-rainbow/releases';
export const ERAINBOW_REPO_URL = 'https://github.com/BrittMiner2/e-rainbow';
export const RECOMMENDED_BADGE = 'RECOMMENDED WALLET; E RAINBOW';
export const NO_CUSTODY_NOTE =
  'E Rainbow is the recommended wallet for The E Network. The hub never holds your seed, keys, or funds; it stores only a public read-only address you paste, and every signature happens inside E Rainbow. Burner first; empty wallet, testnets, never import a real seed into a debug build.';

export type ERainbowRoute = 'home' | 'burner-setup' | 'growth-vault' | 'airdrops' | 'enet' | 'swap' | 'heartbeat' | 'quest-proof' | 'e-ai-investments';
export function deepLink(route: ERainbowRoute, params: Record<string, string> = {}): string {
  const q = Object.entries(params).filter(([, v]) => v).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join('&');
  return `${ERAINBOW_SCHEME}${route}${q ? `?${q}` : ''}`;
}

// Public address only. Rejects anything seed-shaped or key-shaped.
// Lane 4y: the shape figures are single-source constants, spoken by
// the readiness reads below and enforced by the handler alike.
export const WATCH_ADDRESS_HEX_CHARS = 40;
export const SEED_SHAPED_MIN_WORDS = 6;
export const PRIVATE_KEY_HEX_CHARS = 64;
export function validateWatchAddress(raw: string): { ok: true; address: string } | { ok: false; error: string } {
  const a = raw.trim();
  if (!a) return { ok: false, error: 'Paste your public E Rainbow address (0x...). Never paste a seed phrase or private key.' };
  if (a.split(/\s+/).length >= SEED_SHAPED_MIN_WORDS) return { ok: false, error: 'That looks like a seed phrase. The hub never takes seeds; paste only the public 0x address.' };
  if (/^(0x)?[0-9a-fA-F]{64}$/.test(a)) return { ok: false, error: 'That looks like a private key. The hub never takes keys; paste only the public 0x address.' };
  if (!/^0x[0-9a-fA-F]{40}$/.test(a)) return { ok: false, error: `Address must be 0x plus ${WATCH_ADDRESS_HEX_CHARS} hex characters.` };
  return { ok: true, address: a };
}
export const shortAddress = (a: string) => (a.length > 12 ? `${a.slice(0, 6)}...${a.slice(-4)}` : a);

// E Points -> Growth Fee discount tiers (treasury-funded, capped).
export const FEE_DISCOUNT_TIERS = [
  { minPoints: 0, discountPct: 0, name: 'Open Gate' },
  { minPoints: 5000, discountPct: 10, name: 'Seed Keeper' },
  { minPoints: 20000, discountPct: 25, name: 'Vault Tender' },
  { minPoints: 50000, discountPct: 40, name: 'Rainbow Sovereign' },
] as const;
export function feeTier(points: number) {
  let cur: (typeof FEE_DISCOUNT_TIERS)[number] = FEE_DISCOUNT_TIERS[0];
  for (const t of FEE_DISCOUNT_TIERS) if (points >= t.minPoints) cur = t;
  const next = FEE_DISCOUNT_TIERS.find((t) => t.minPoints > points) ?? null;
  return { ...cur, next, pointsToNext: next ? next.minPoints - points : 0 };
}
export const BASE_GROWTH_FEE_PCT = 0.15;
// Lane 4y: Growth Fee split single-source; quote math, disclosure,
// visible copy and spoken labels all read these two figures.
export const GROWTH_FEE_OPS_SHARE_PCT = 40;
export const GROWTH_FEE_VAULT_SHARE_PCT = 60;
export function effectiveFeePct(points: number): number {
  return Math.round(BASE_GROWTH_FEE_PCT * (1 - feeTier(points).discountPct / 100) * 10000) / 10000;
}

// Speculation token rewards: hub buys/games earn claimable-in-E-Rainbow
// speculation credits. Anti-wash: daily cap, per-action cap, no value promised.
export const SPEC_DAILY_CAP = 100;
export const SPEC_RATES = { pack: 5, battleWin: 2, quest: 3, hubOrder: 25, enetIntent: 10 } as const;
export type SpecAction = keyof typeof SPEC_RATES;
export type ERainbowState = {
  watchAddress: string;
  specCredits: number;
  specDay: string;
  specToday: number;
  questsClaimed: string[];
  linkedAt: string;
};
export const emptyERainbow = (): ERainbowState => ({ watchAddress: '', specCredits: 0, specDay: '', specToday: 0, questsClaimed: [], linkedAt: '' });
export function awardSpec(state: ERainbowState, action: SpecAction, day: string): { state: ERainbowState; awarded: number } {
  const today = state.specDay === day ? state.specToday : 0;
  const awarded = Math.max(0, Math.min(SPEC_RATES[action], SPEC_DAILY_CAP - today));
  return { state: { ...state, specCredits: state.specCredits + awarded, specDay: day, specToday: today + awarded }, awarded };
}

export const ERAINBOW_QUESTS = [
  { id: 'install-erainbow', name: 'Install E Rainbow', rewardPoints: 250, rewardSpec: 10, route: 'home' as ERainbowRoute, note: 'Open or install from the official GitHub release.' },
  { id: 'burner-setup', name: 'Create your empty Burner Quest wallet', rewardPoints: 250, rewardSpec: 10, route: 'burner-setup' as ERainbowRoute, note: 'Empty wallet, seed on paper, testnets only.' },
  { id: 'link-address', name: 'Link read-only address in hub', rewardPoints: 150, rewardSpec: 5, route: 'home' as ERainbowRoute, note: 'Public address only; hub never custodies.' },
  { id: 'growth-vault', name: 'Visit your Growth Vault', rewardPoints: 150, rewardSpec: 5, route: 'growth-vault' as ERainbowRoute, note: 'See fee seeds staking toward your claim date.' },
  { id: 'airdrop-board', name: 'Check the airdrop board', rewardPoints: 100, rewardSpec: 5, route: 'airdrops' as ERainbowRoute, note: 'Ranked testnet routes, empty burner only.' },
] as const;
export function claimQuest(state: ERainbowState, questId: string): { ok: true; state: ERainbowState; rewardPoints: number } | { ok: false; error: string } {
  const q = ERAINBOW_QUESTS.find((x) => x.id === questId);
  if (!q) return { ok: false, error: 'Unknown E Rainbow quest.' };
  if (state.questsClaimed.includes(questId)) return { ok: false, error: 'Quest already claimed; rewards pay once.' };
  if (questId === 'link-address' && !state.watchAddress) return { ok: false, error: 'Link your read-only address first, then claim.' };
  return { ok: true, state: { ...state, questsClaimed: [...state.questsClaimed, questId], specCredits: state.specCredits + q.rewardSpec }, rewardPoints: q.rewardPoints };
}

// Airdrop board sync: same ranked board E Rainbow shows (Dec 30 board).
export const AIRDROP_BOARD = [
  { rank: 1, name: 'Writ Fi', network: 'GIWA Sepolia', note: 'Free test options, about 1,000 base points, no token promised.' },
  { rank: 2, name: 'Elyon Quest', network: 'Testnet', note: 'Caution; allocation planned, no conversion rate or claim page yet.' },
  { rank: 3, name: 'QMS Testnet 2', network: 'QMS', note: 'Clean official terms, faucet 10 test QMS, no airdrop promised.' },
  { rank: 4, name: 'Kenomic', network: 'Testnet', note: 'Design-first points, launch 500.' },
  { rank: 5, name: 'Mulle', network: 'Testnet', note: 'Testnet deposit 100 points, explicitly no token promise.' },
] as const;

export function normalizeERainbow(raw: unknown): ERainbowState {
  if (!raw || typeof raw !== 'object') return emptyERainbow();
  const r = raw as Record<string, unknown>;
  const addr = typeof r.watchAddress === 'string' && validateWatchAddress(r.watchAddress).ok ? r.watchAddress : '';
  return {
    watchAddress: addr,
    specCredits: typeof r.specCredits === 'number' && r.specCredits >= 0 ? Math.floor(r.specCredits) : 0,
    specDay: typeof r.specDay === 'string' ? r.specDay : '',
    specToday: typeof r.specToday === 'number' && r.specToday >= 0 ? Math.floor(r.specToday) : 0,
    questsClaimed: Array.isArray(r.questsClaimed) ? r.questsClaimed.filter((x): x is string => typeof x === 'string') : [],
    linkedAt: typeof r.linkedAt === 'string' ? r.linkedAt : '',
  };
}

// Lane 4y: E Rainbow external-route, link-address and quest-claim
// readiness, pure reads mirroring each handler gate order. Every
// route leaves the hub, so the spoken label says so before the tap:
// what opens outside the app, what rides along (the public read-only
// address only, when linked), the install-page fallback when E
// Rainbow does not open, and that the hub never signs or sends.
// Incomplete link and claim states never speak the visible verb.
export interface ERainbowReadiness { state: 'ready' | 'claimed' | 'incomplete'; subject: string; reward?: number; detail: string; }

const ERAINBOW_ROUTE_COPY: Record<ERainbowRoute, { subject: string; standing: string }> = {
  home: { subject: 'E Rainbow home outside the hub', standing: 'your wallet home there; review and sign only inside E Rainbow' },
  'burner-setup': { subject: 'E Rainbow burner setup guide outside the hub', standing: 'empty wallet, seed on paper, testnets only; never import a real seed into a debug build' },
  'growth-vault': { subject: 'E Rainbow Growth Vault outside the hub', standing: 'the live vault there; the hub mirror is read-only and the Growth Fee stays opt-in' },
  airdrops: { subject: 'E Rainbow airdrop board outside the hub', standing: 'ranked testnet routes, empty burner only, no token promised' },
  enet: { subject: 'ENET in E Rainbow outside the hub', standing: 'ENET is not deployed, so nothing is delivered or signed from this tap' },
  swap: { subject: 'E Rainbow swap outside the hub', standing: 'any swap is reviewed and signed by you inside E Rainbow; the hub cannot swap, sign, or move funds' },
  heartbeat: { subject: 'E Rainbow heartbeat mirror outside the hub', standing: 'a read-only mirror there; the hub never invents a pulse' },
  'quest-proof': { subject: 'E Rainbow quest proof outside the hub', standing: 'proof review there; a proof itself is created unsigned from the Quest Passport card' },
  'e-ai-investments': { subject: 'E AI Smart Investments Assistant in E Rainbow outside the hub', standing: 'dated educational picks there; it cannot sign, trade, claim, or play for you' },
};

export function openERainbowRouteReadiness(route: ERainbowRoute, watchAddress: string, subjectOverride?: string): ERainbowReadiness {
  const copy = ERAINBOW_ROUTE_COPY[route];
  const rides = watchAddress
    ? `your linked public read-only address ${shortAddress(watchAddress)} rides along as a route parameter, no seed, key, or funds`
    : 'no address is linked, so no address rides along';
  return { state: 'ready', subject: subjectOverride ?? copy.subject, detail: `leaves the hub and opens ${copy.subject}; ${copy.standing}; ${rides}; if E Rainbow does not open, the official GitHub release page opens instead; the hub never signs or sends anything` };
}

export function externalERainbowPageReadiness(page: 'install' | 'repo'): ERainbowReadiness {
  if (page === 'install') return { state: 'ready', subject: 'official E Rainbow install and releases page outside the hub', detail: `leaves the hub and opens ${ERAINBOW_INSTALL_URL} in your browser; downloading or installing is your choice there, burner first, empty wallet, testnets only; nothing is sent or signed` };
  return { state: 'ready', subject: 'E Rainbow source repo outside the hub', detail: `leaves the hub and opens ${ERAINBOW_REPO_URL} in your browser to read the source; nothing is sent, signed, or installed` };
}

export function linkWatchAddressReadiness(state: ERainbowState, rawInput: string): ERainbowReadiness {
  const a = rawInput.trim();
  const standing = state.watchAddress ? `currently linked ${shortAddress(state.watchAddress)} stays linked until a valid address replaces it` : 'no address is linked yet';
  if (!a) return { state: 'incomplete', subject: 'read-only address', detail: `nothing pasted yet; paste a public 0x address first, never a seed phrase or private key; ${standing}` };
  const words = a.split(/\s+/).length;
  if (words >= SEED_SHAPED_MIN_WORDS) return { state: 'incomplete', subject: 'read-only address', detail: `the pasted text is ${words} words and looks like a seed phrase; the hub never takes, stores, or sends seeds, so clear it and paste only the public 0x address; ${standing}` };
  if (/^(0x)?[0-9a-fA-F]{64}$/.test(a)) return { state: 'incomplete', subject: 'read-only address', detail: `the pasted text is ${PRIVATE_KEY_HEX_CHARS} hex characters and looks like a private key; the hub never takes, stores, or sends keys, so clear it and paste only the public 0x address; ${standing}` };
  if (!/^0x[0-9a-fA-F]{40}$/.test(a)) return { state: 'incomplete', subject: 'read-only address', detail: `${a.length} characters pasted; an address is 0x plus ${WATCH_ADDRESS_HEX_CHARS} hex characters, ${WATCH_ADDRESS_HEX_CHARS + 2} in all; ${standing}` };
  const same = state.watchAddress.toLowerCase() === a.toLowerCase();
  return { state: 'ready', subject: `read-only address ${shortAddress(a)}`, detail: same
    ? `that address is already linked; this tap refreshes the linked time and clears the field; the hub stores only this public address on this device, no seed, no key, no custody`
    : `${state.watchAddress ? `replaces the linked ${shortAddress(state.watchAddress)}` : 'first link on this profile'}; the hub stores only this public address on this device, no seed, no key, no custody, and clears the field; the link-address quest claim stays a separate tap` };
}

export function claimERainbowQuestReadiness(state: ERainbowState, questId: string): ERainbowReadiness {
  const q = ERAINBOW_QUESTS.find((x) => x.id === questId);
  if (!q) return { state: 'incomplete', subject: 'E Rainbow quest', detail: 'unknown quest; nothing pays' };
  if (state.questsClaimed.includes(questId)) return { state: 'claimed', subject: q.name, detail: `already paid once, plus ${q.rewardSpec} speculation credits were added then` };
  if (questId === 'link-address' && !state.watchAddress) return { state: 'incomplete', subject: q.name, detail: 'link your public read-only address first, then this pays; never paste a seed phrase or private key' };
  const proof = questId === 'link-address'
    ? `your linked ${shortAddress(state.watchAddress)} is the standing proof`
    : 'this is a local claim on your word; the hub does not verify the step inside E Rainbow';
  return { state: 'ready', subject: q.name, reward: q.rewardPoints, detail: `plus ${q.rewardSpec} speculation credits, claim once; ${proof}; credits claim inside E Rainbow and may be worth zero, no value promised` };
}
