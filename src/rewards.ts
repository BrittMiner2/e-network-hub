// E Play Rewards prototype (Aerick Jan 1, 2027: play-to-earn funded by
// ad revenue + sponsorship, "kind of like JustPlay but better").
// Pure logic, no real money movement. Design beats the benchmark on:
// published fixed rate locked at earn time (never floats down), crypto +
// Cash App + gift card + PayPal rails, sponsor quests with upfront fixed
// rewards, no face scan, transparent reward-pool coverage.
// Reward Points (RP) are SEPARATE from E Points (game currency / ENET
// purchase intents at 10,000:1). RP never converts to ENET and E Points
// never cash out; conflating them would create an unbacked liability.

export const RP_PER_DOLLAR = 1000; // 1 RP = $0.001 floor value, published
export const AD_REVENUE_SHARE = 0.5; // 50% of net ad revenue to players
export const SPONSOR_QUEST_SHARE = 0.7; // 70% of sponsor quest fee to pool
export const MIN_POOL_COVERAGE = 1.2; // pool $ / outstanding RP liability $
export const MAX_REWARDED_ADS_PER_DAY = 20;
export const MAX_PLAYTIME_RP_PER_DAY = 24; // 1 RP / 5 min, capped 2h/day
export const DISCLOSURE =
  'Rewards are funded by advertising and sponsorship revenue actually received. ' +
  'Rates for points already earned never decrease. Future earn rates can change ' +
  'with notice. No earnings are guaranteed; typical rewards are small. 18+ only.';

export type Rail = 'gift-card' | 'cash-app' | 'paypal' | 'crypto-stablecoin';
export const RAILS: Record<Rail, { minDollars: number; providerFeePct: number; note: string }> = {
  'gift-card': { minDollars: 0.5, providerFeePct: 0, note: 'Face value via gift-card API (e.g. Tremendous/Tango); provider account gated.' },
  'cash-app': { minDollars: 0.5, providerFeePct: 0.05, note: 'Via payout provider (Cash App is not a direct business payout API); 4-6% provider fee absorbed from margin, never deducted silently.' },
  paypal: { minDollars: 0.5, providerFeePct: 0.05, note: 'Via payout provider; fee absorbed from margin, disclosed before cashout.' },
  'crypto-stablecoin': { minDollars: 1, providerFeePct: 0.01, note: 'USDC on a low-fee network to user wallet; user signs nothing to receive; network fee disclosed; never ENET unless separately deployed and approved.' },
};

export interface LedgerEntry { id: string; userId: string; deltaRp: number; source: 'rewarded-ad' | 'playtime' | 'sponsor-quest' | 'offerwall' | 'streak' | 'cashout' | 'reversal'; atIso: string; ref: string; }
export interface RewardState { balances: Record<string, number>; entries: LedgerEntry[]; poolDollars: number; daily: Record<string, { day: string; ads: number; playtimeRp: number }>; }

export function newRewardState(poolDollars = 0): RewardState {
  return { balances: {}, entries: [], poolDollars, daily: {} };
}
export function outstandingLiabilityDollars(s: RewardState): number {
  return Object.values(s.balances).reduce((a, b) => a + Math.max(0, b), 0) / RP_PER_DOLLAR;
}
export function poolCoverage(s: RewardState): number {
  const liab = outstandingLiabilityDollars(s);
  return liab === 0 ? Infinity : s.poolDollars / liab;
}
/** Fund pool from revenue actually received. Returns dollars added to pool. */
export function fundPool(s: RewardState, kind: 'ad-net-revenue' | 'sponsor-quest-fee' | 'sponsor-tier', dollars: number): number {
  if (!Number.isFinite(dollars) || dollars <= 0) return 0;
  const share = kind === 'ad-net-revenue' ? AD_REVENUE_SHARE : kind === 'sponsor-quest-fee' ? SPONSOR_QUEST_SHARE : 0.5;
  const added = Math.floor(dollars * share * 10000) / 10000;
  s.poolDollars += added;
  return added;
}
function dayKey(iso: string): string { return iso.slice(0, 10); }
function dailyFor(s: RewardState, userId: string, iso: string) {
  const d = s.daily[userId];
  if (!d || d.day !== dayKey(iso)) { s.daily[userId] = { day: dayKey(iso), ads: 0, playtimeRp: 0 }; }
  return s.daily[userId];
}
function credit(s: RewardState, e: LedgerEntry): void {
  s.balances[e.userId] = (s.balances[e.userId] || 0) + e.deltaRp;
  s.entries.push(e);
}
export type EarnResult = { ok: true; rp: number; balanceRp: number } | { ok: false; error: string };

/** Rewarded ad: only on server-verified completion (SSV callback), never client claim. */
export function earnRewardedAd(s: RewardState, userId: string, adRevenueDollars: number, ssvVerified: boolean, ref: string, atIso: string): EarnResult {
  if (!ssvVerified) return { ok: false, error: 'Ad completion must be server-verified (SSV); client claims earn nothing.' };
  if (s.entries.some((e) => e.ref === ref)) return { ok: false, error: 'Duplicate ad callback; already credited.' };
  const d = dailyFor(s, userId, atIso);
  if (d.ads >= MAX_REWARDED_ADS_PER_DAY) return { ok: false, error: `Daily rewarded-ad cap (${MAX_REWARDED_ADS_PER_DAY}) reached; anti-farming.` };
  const rp = Math.floor(adRevenueDollars * AD_REVENUE_SHARE * RP_PER_DOLLAR);
  if (rp <= 0) return { ok: false, error: 'Ad revenue too small to credit a whole point.' };
  d.ads += 1;
  credit(s, { id: `e${s.entries.length + 1}`, userId, deltaRp: rp, source: 'rewarded-ad', atIso, ref });
  return { ok: true, rp, balanceRp: s.balances[userId] };
}
/** Playtime points issue only while pool coverage stays solvent. */
export function earnPlaytime(s: RewardState, userId: string, activeMinutes: number, ref: string, atIso: string): EarnResult {
  if (!Number.isFinite(activeMinutes) || activeMinutes <= 0) return { ok: false, error: 'Active minutes must be a positive number.' };
  const d = dailyFor(s, userId, atIso);
  const want = Math.min(Math.floor(activeMinutes / 5), MAX_PLAYTIME_RP_PER_DAY - d.playtimeRp);
  if (want <= 0) return { ok: false, error: 'Playtime cap reached for today.' };
  // Simulate liability after credit; pause issuance rather than devalue.
  const liabAfter = outstandingLiabilityDollars(s) + want / RP_PER_DOLLAR;
  if (s.poolDollars / liabAfter < MIN_POOL_COVERAGE) {
    return { ok: false, error: 'Reward pool coverage below 1.2x; playtime issuance paused until sponsor/ad funding lands. Earned points keep full value.' };
  }
  d.playtimeRp += want;
  credit(s, { id: `e${s.entries.length + 1}`, userId, deltaRp: want, source: 'playtime', atIso, ref });
  return { ok: true, rp: want, balanceRp: s.balances[userId] };
}
/** Sponsor quest: fixed reward disclosed upfront, funded before it is offered. */
export function earnSponsorQuest(s: RewardState, userId: string, questId: string, fixedRp: number, atIso: string): EarnResult {
  if (!Number.isFinite(fixedRp) || fixedRp <= 0) return { ok: false, error: 'Quest reward must be a positive fixed RP amount disclosed upfront.' };
  const ref = `quest:${questId}:${userId}`;
  if (s.entries.some((e) => e.ref === ref)) return { ok: false, error: 'Sponsor quest already claimed by this user.' };
  const liabAfter = outstandingLiabilityDollars(s) + fixedRp / RP_PER_DOLLAR;
  if (s.poolDollars / liabAfter < 1) return { ok: false, error: 'Quest not funded in pool yet; cannot offer unfunded rewards.' };
  credit(s, { id: `e${s.entries.length + 1}`, userId, deltaRp: fixedRp, source: 'sponsor-quest', atIso, ref });
  return { ok: true, rp: fixedRp, balanceRp: s.balances[userId] };
}
export interface CashoutCheck { ok: boolean; dollars: number; feeDollars: number; error?: string; }
export function checkCashout(s: RewardState, userId: string, rail: Rail, ageVerified18: boolean, taxInfoOnFile: boolean, yearToDateDollars: number): CashoutCheck {
  const bal = s.balances[userId] || 0;
  const dollars = bal / RP_PER_DOLLAR;
  const cfg = RAILS[rail];
  if (!ageVerified18) return { ok: false, dollars, feeDollars: 0, error: '18+ age verification required before cashout.' };
  if (dollars < cfg.minDollars) return { ok: false, dollars, feeDollars: 0, error: `Minimum ${rail} cashout is $${cfg.minDollars.toFixed(2)}; balance $${dollars.toFixed(3)}.` };
  if (yearToDateDollars + dollars >= 600 && !taxInfoOnFile) return { ok: false, dollars, feeDollars: 0, error: 'Tax information (W-9/1099 via payout provider) required at $600/year.' };
  const feeDollars = Math.round(dollars * cfg.providerFeePct * 10000) / 10000;
  if (s.poolDollars < dollars + feeDollars) return { ok: false, dollars, feeDollars, error: 'Pool cannot cover this cashout plus provider fee yet; balance keeps full value, retry after funding.' };
  return { ok: true, dollars, feeDollars };
}
/** Prototype cashout: debits ledger + pool, returns payout intent. No money moves. */
export function cashoutIntent(s: RewardState, userId: string, rail: Rail, ageVerified18: boolean, taxInfoOnFile: boolean, yearToDateDollars: number, atIso: string) {
  const chk = checkCashout(s, userId, rail, ageVerified18, taxInfoOnFile, yearToDateDollars);
  if (!chk.ok) return { ok: false as const, error: chk.error };
  const rp = s.balances[userId];
  s.poolDollars -= chk.dollars + chk.feeDollars;
  credit(s, { id: `e${s.entries.length + 1}`, userId, deltaRp: -rp, source: 'cashout', atIso, ref: `cashout:${rail}:${atIso}` });
  return { ok: true as const, intent: { userId, rail, dollars: chk.dollars, feeDollars: chk.feeDollars, status: 'intent-only-provider-gated' as const, note: RAILS[rail].note } };
}

// ---- Economics -----------------------------------------------------------
export interface Scenario { dau: number; rewardedAdsPerUserDay: number; ecpm: number; sponsorMonthly: number; }
export function monthlyEconomics(sc: Scenario) {
  const impressions = sc.dau * sc.rewardedAdsPerUserDay * 30;
  const adRevenue = (impressions / 1000) * sc.ecpm;
  const poolFromAds = adRevenue * AD_REVENUE_SHARE;
  const poolFromSponsors = sc.sponsorMonthly * 0.5;
  const pool = poolFromAds + poolFromSponsors;
  const perUserMonth = sc.dau > 0 ? pool / sc.dau : 0;
  return { impressions, adRevenue, poolFromAds, poolFromSponsors, pool, perUserMonth, perUserDay: perUserMonth / 30, operatorGross: adRevenue + sc.sponsorMonthly - pool };
}
/** eCPM needed if a fixed RP-per-ad rate is promised instead of revenue share. */
export function breakEvenEcpm(rpPerAd: number, targetMarginPct: number, providerFeePct = 0.05): number {
  const costPerAd = (rpPerAd / RP_PER_DOLLAR) * (1 + providerFeePct);
  return (1000 * costPerAd) / (1 - targetMarginPct);
}
export const SPONSOR_TIERS = [
  { id: 'local', name: 'Local Quest Sponsor', monthlyDollars: 100, poolSharePct: 50, perks: 'Sponsor quest + labelled placement in Hub/Discord' },
  { id: 'quest', name: 'Quest Sponsor', monthlyDollars: 500, poolSharePct: 50, perks: 'Partner-game milestone quests, fixed rewards disclosed upfront' },
  { id: 'presenting', name: 'Presenting Partner', monthlyDollars: 850, poolSharePct: 50, perks: 'Presenting slot (matches existing Hub commerce slot), streak boosts funded by sponsor' },
  { id: 'title', name: 'Title Partner', monthlyDollars: 2500, poolSharePct: 50, perks: 'Season title, tournament prize pool funded upfront, labelled everywhere' },
] as const;
export const ANTI_BOT_RULES = [
  'Server-side verification (SSV) callbacks for every rewarded ad; client claims earn zero',
  'Play Integrity / App Attest device attestation; one account per device and payout identity',
  'Daily caps: 20 rewarded ads, 24 playtime RP; diminishing returns disclosed upfront, never silent',
  'Velocity, emulator, VPN/proxy and multi-account signals hold payouts for review, with appeal path',
  'No face scan; age check at cashout, tax info only at $600/year via payout provider',
  'AI never plays, farms, or claims for a user; human play only',
] as const;

// ---- Payout maximization v2 (Aerick Jan 1, 2027: "How can we be able to pay out more") ----
// Answer in one line: stack revenue lines with higher value per action than
// rewarded video, raise player share only where margin allows, and grow
// retained Tier-1 DAU. Ads alone cap near $0.05-$0.11/user/day; offerwall/CPA
// completions pay $0.50-$5+ each, sponsor quests are pre-funded, and
// IAP/subscription/affiliate/tournament lines add pool without ad fatigue.
// No line promises earnings; every scenario is revenue-share of money received.

export interface RevenueStack {
  dau: number;
  tier1Share: number; // 0-1; rest split tier2/tier3 by tier2ShareOfRest
  tier2ShareOfRest: number;
  rewardedAdsPerUserDay: number;
  tier1Ecpm: number;
  mediationUpliftPct: number; // bidding stack vs single network, e.g. 0.25
  offerwallOpenRate: number; // share of DAU opening wall/day
  offerwallCompletionRate: number; // share of openers completing >=1 offer/day
  offerwallNetPayout: number; // publisher net $ per completion, pre-scrub
  offerwallScrubRate: number; // invalid/reversed share, 0.10-0.25 tier-1
  sponsorMonthly: number;
  iapPayerRate: number; // share of DAU paying in month
  iapArppuMonthly: number; // gross $ per payer/month
  subRate: number; // share of DAU subscribed
  subPriceMonthly: number;
  storeFeePct: number; // 0.15-0.30
  affiliateArpdau: number; // $/DAU/day net affiliate revenue
  tournamentEntrantRate: number; // share of DAU entering/month
  tournamentEntryFee: number;
  tournamentEntriesPerEntrantMonth: number;
  shares: { ads: number; offerwall: number; sponsor: number; iapSub: number; affiliate: number; tournamentPrize: number };
}

/** Ad fatigue: impressions past 8/day clear at falling eCPM and hurt retention;
 *  model marginal value of ads 9+ at 60%, so frequency alone cannot scale payout. */
export function effectiveRewardedAds(adsPerDay: number): number {
  if (adsPerDay <= 8) return Math.max(0, adsPerDay);
  return 8 + (adsPerDay - 8) * 0.6;
}
/** Blended eCPM from geo mix: tier2 ~40% of tier1, tier3 ~12% (2026 guides). */
export function blendedEcpm(tier1Ecpm: number, tier1Share: number, tier2ShareOfRest: number): number {
  const rest = 1 - tier1Share;
  return tier1Ecpm * (tier1Share + rest * tier2ShareOfRest * 0.4 + rest * (1 - tier2ShareOfRest) * 0.12);
}

export function revenueStackEconomics(s: RevenueStack) {
  const ecpm = blendedEcpm(s.tier1Ecpm, s.tier1Share, s.tier2ShareOfRest) * (1 + s.mediationUpliftPct);
  const perUserMonth = {
    ads: (effectiveRewardedAds(s.rewardedAdsPerUserDay) * 30 * ecpm) / 1000,
    offerwall: s.offerwallOpenRate * s.offerwallCompletionRate * s.offerwallNetPayout * (1 - s.offerwallScrubRate) * 30,
    sponsor: s.dau > 0 ? s.sponsorMonthly / s.dau : 0,
    iap: s.iapPayerRate * s.iapArppuMonthly * (1 - s.storeFeePct),
    sub: s.subRate * s.subPriceMonthly * (1 - s.storeFeePct),
    affiliate: s.affiliateArpdau * 30,
    tournamentEntries: s.tournamentEntrantRate * s.tournamentEntryFee * s.tournamentEntriesPerEntrantMonth,
  };
  const poolPerUserMonth =
    perUserMonth.ads * s.shares.ads +
    perUserMonth.offerwall * s.shares.offerwall +
    perUserMonth.sponsor * s.shares.sponsor +
    (perUserMonth.iap + perUserMonth.sub) * s.shares.iapSub +
    perUserMonth.affiliate * s.shares.affiliate +
    perUserMonth.tournamentEntries * s.shares.tournamentPrize;
  const grossPerUserMonth = Object.values(perUserMonth).reduce((a, b) => a + b, 0);
  return {
    blendedEcpm: ecpm,
    revenuePerUserMonth: perUserMonth,
    grossPerUserMonth,
    arpdau: grossPerUserMonth / 30,
    poolPerUserMonth,
    poolPerUserDay: poolPerUserMonth / 30,
    poolMonthly: poolPerUserMonth * s.dau,
    operatorGrossMonthly: (grossPerUserMonth - poolPerUserMonth) * s.dau,
    playerShareOfGross: grossPerUserMonth > 0 ? poolPerUserMonth / grossPerUserMonth : 0,
  };
}

/** Named scenarios at 1,000 DAU. Conservative = ads+sponsor only, weak geo.
 *  Base = mediation + offerwall + small IAP/sub/affiliate. Upside = strong
 *  tier-1 mix, dual offerwalls, sponsor title, tournaments. Illustrative
 *  revenue-share outcomes, never an earnings promise to any player. */
export const PAYOUT_SCENARIOS: Record<'conservative' | 'base' | 'upside', RevenueStack> = {
  conservative: {
    dau: 1000, tier1Share: 0.5, tier2ShareOfRest: 0.5, rewardedAdsPerUserDay: 6, tier1Ecpm: 16,
    mediationUpliftPct: 0, offerwallOpenRate: 0.05, offerwallCompletionRate: 0.04, offerwallNetPayout: 1.2,
    offerwallScrubRate: 0.25, sponsorMonthly: 500, iapPayerRate: 0.005, iapArppuMonthly: 6,
    subRate: 0.001, subPriceMonthly: 4.99, storeFeePct: 0.3, affiliateArpdau: 0.001,
    tournamentEntrantRate: 0, tournamentEntryFee: 0, tournamentEntriesPerEntrantMonth: 0,
    shares: { ads: 0.5, offerwall: 0.6, sponsor: 0.5, iapSub: 0.2, affiliate: 0.5, tournamentPrize: 0.85 },
  },
  base: {
    dau: 1000, tier1Share: 0.7, tier2ShareOfRest: 0.6, rewardedAdsPerUserDay: 8, tier1Ecpm: 20,
    mediationUpliftPct: 0.25, offerwallOpenRate: 0.12, offerwallCompletionRate: 0.07, offerwallNetPayout: 1.82,
    offerwallScrubRate: 0.15, sponsorMonthly: 850, iapPayerRate: 0.015, iapArppuMonthly: 8,
    subRate: 0.004, subPriceMonthly: 4.99, storeFeePct: 0.15, affiliateArpdau: 0.004,
    tournamentEntrantRate: 0.02, tournamentEntryFee: 1, tournamentEntriesPerEntrantMonth: 4,
    shares: { ads: 0.6, offerwall: 0.65, sponsor: 0.6, iapSub: 0.25, affiliate: 0.5, tournamentPrize: 0.88 },
  },
  upside: {
    dau: 1000, tier1Share: 0.85, tier2ShareOfRest: 0.7, rewardedAdsPerUserDay: 10, tier1Ecpm: 26,
    mediationUpliftPct: 0.4, offerwallOpenRate: 0.18, offerwallCompletionRate: 0.09, offerwallNetPayout: 2.45,
    offerwallScrubRate: 0.1, sponsorMonthly: 2500, iapPayerRate: 0.03, iapArppuMonthly: 10,
    subRate: 0.01, subPriceMonthly: 6.99, storeFeePct: 0.15, affiliateArpdau: 0.01,
    tournamentEntrantRate: 0.05, tournamentEntryFee: 2, tournamentEntriesPerEntrantMonth: 8,
    shares: { ads: 0.7, offerwall: 0.7, sponsor: 0.7, iapSub: 0.3, affiliate: 0.6, tournamentPrize: 0.9 },
  },
};

// ---- UI wiring + offerwall ledger (Jan 1, 2027 sprint lane 1) -------------
// Local prototype persistence only: a device-local balance is NOT
// payout-grade. Production needs the server ledger + provider accounts;
// every screen state below says so instead of faking a funded pool.

export const OFFERWALL_PLAYER_SHARE = 0.65; // of publisher-net, post-scrub
export const LOCAL_USER_ID = 'local-player';

const LEDGER_SOURCES = ['rewarded-ad', 'playtime', 'sponsor-quest', 'offerwall', 'streak', 'cashout', 'reversal'] as const;
const isRec = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const fin = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? v : 0);

/** Defensive load of a persisted prototype state; corrupt fields drop to a
 *  clean zero state rather than inventing balance or pool money. */
export function normalizeRewardState(raw: unknown): RewardState {
  const s = newRewardState(0);
  if (!isRec(raw)) return s;
  s.poolDollars = Math.max(0, fin(raw.poolDollars));
  if (isRec(raw.balances)) {
    for (const [k, v] of Object.entries(raw.balances)) {
      const n = Math.trunc(fin(v));
      if (k && n !== 0) s.balances[k] = n;
    }
  }
  if (Array.isArray(raw.entries)) {
    for (const e of raw.entries) {
      if (!isRec(e)) continue;
      const source = LEDGER_SOURCES.find((x) => x === e.source);
      if (!source || typeof e.userId !== 'string' || typeof e.ref !== 'string' || typeof e.atIso !== 'string') continue;
      const deltaRp = Math.trunc(fin(e.deltaRp));
      if (deltaRp === 0) continue;
      s.entries.push({ id: typeof e.id === 'string' ? e.id : `e${s.entries.length + 1}`, userId: e.userId, deltaRp, source, atIso: e.atIso, ref: e.ref });
    }
  }
  if (isRec(raw.daily)) {
    for (const [k, v] of Object.entries(raw.daily)) {
      if (!isRec(v) || typeof v.day !== 'string') continue;
      s.daily[k] = { day: v.day, ads: Math.max(0, Math.trunc(fin(v.ads))), playtimeRp: Math.max(0, Math.trunc(fin(v.playtimeRp))) };
    }
  }
  return s;
}
export function serializeRewardState(s: RewardState): RewardState {
  return JSON.parse(JSON.stringify(s)) as RewardState;
}

export interface SponsorQuestDef {
  id: string; title: string; requirement: string; fixedRp: number;
  sponsorLabel: string; status: 'awaiting-sponsor' | 'funded';
  holdNote: string;
}
/** Quest shelf shown in-app. Every quest is awaiting-sponsor until a signed
 *  sponsor funds the pool; claim attempts run the real funded check and
 *  fail honestly at a $0 pool. Fixed RP is disclosed before starting. */
export const SPONSOR_QUEST_CATALOG: SponsorQuestDef[] = [
  { id: 'galactic-first-clear', title: 'Galactic Odyssey first clear', requirement: 'Clear your first Galactic Odyssey battle in E School.', fixedRp: 100, sponsorLabel: 'Open sponsor slot', status: 'awaiting-sponsor', holdNote: 'Credits once, only after sponsor funding lands in the pool.' },
  { id: 'esc-skill-10', title: 'ESC skill to level 10', requirement: 'Train any ESC skill to level 10.', fixedRp: 250, sponsorLabel: 'Open sponsor slot', status: 'awaiting-sponsor', holdNote: 'Credits once, only after sponsor funding lands in the pool.' },
  { id: 'discord-daily-7', title: 'Discord Daily; 7-day streak', requirement: 'Check in on The E Network Discord Daily 7 days running (server-verified).', fixedRp: 500, sponsorLabel: 'Open sponsor slot', status: 'awaiting-sponsor', holdNote: 'Needs the server ledger bridge; local claims cannot verify this.' },
  { id: 'partner-milestone', title: 'Partner-game milestone', requirement: 'Reach the disclosed milestone in a partner game via offerwall postback.', fixedRp: 1000, sponsorLabel: 'Offerwall partner; not connected', status: 'awaiting-sponsor', holdNote: 'Credits after postback clears the disclosed hold window; scrub reversals apply.' },
];

/** Offerwall/CPA earn: only on a cleared, server-verified postback. The
 *  publisher-net payout funds the pool share first, then RP credits at the
 *  published rate, so the credit is backed by money actually received. */
export function earnOfferwall(s: RewardState, userId: string, publisherNetDollars: number, postbackCleared: boolean, ref: string, atIso: string, playerShare = OFFERWALL_PLAYER_SHARE): EarnResult {
  if (!postbackCleared) return { ok: false, error: 'Offerwall completion must clear the provider postback and hold window first; pending offers earn nothing yet.' };
  if (!Number.isFinite(publisherNetDollars) || publisherNetDollars <= 0) return { ok: false, error: 'Publisher-net payout must be a positive amount actually received.' };
  if (s.entries.some((e) => e.ref === ref)) return { ok: false, error: 'Duplicate offerwall postback; already credited.' };
  const share = Math.min(1, Math.max(0, playerShare));
  const rp = Math.floor(publisherNetDollars * share * RP_PER_DOLLAR);
  if (rp <= 0) return { ok: false, error: 'Offer payout too small to credit a whole point.' };
  s.poolDollars += Math.floor(publisherNetDollars * share * 10000) / 10000;
  credit(s, { id: `e${s.entries.length + 1}`, userId, deltaRp: rp, source: 'offerwall', atIso, ref });
  return { ok: true, rp, balanceRp: s.balances[userId] };
}

/** Scrub/fraud reversal of a prior credit, by its ledger ref. Reversals are
 *  themselves ledger entries and dedupe; balance may go negative (future
 *  earnings repay it) and liability math already floors at zero. */
export function reverseCredit(s: RewardState, originalRef: string, reason: string, atIso: string): EarnResult {
  const orig = s.entries.find((e) => e.ref === originalRef && e.deltaRp > 0);
  if (!orig) return { ok: false, error: 'No positive credit found for that reference; nothing to reverse.' };
  const ref = `reversal:${originalRef}`;
  if (s.entries.some((e) => e.ref === ref)) return { ok: false, error: 'That credit was already reversed.' };
  credit(s, { id: `e${s.entries.length + 1}`, userId: orig.userId, deltaRp: -orig.deltaRp, source: 'reversal', atIso, ref });
  void reason;
  return { ok: true, rp: -orig.deltaRp, balanceRp: s.balances[orig.userId] };
}

export interface RewardsSummary {
  balanceRp: number; balanceDollars: number; poolDollars: number;
  liabilityDollars: number; coverage: number; issuancePaused: boolean;
  adsToday: number; adsRemainingToday: number;
  playtimeRpToday: number; playtimeRemainingToday: number;
  claimedQuestIds: string[]; entryCount: number;
}
/** One view-model for every Rewards screen; pure, so UI never recomputes
 *  money math differently from the ledger. */
export function rewardsSummary(s: RewardState, userId: string, atIso: string): RewardsSummary {
  const balanceRp = s.balances[userId] || 0;
  const d = s.daily[userId];
  const today = d && d.day === dayKey(atIso) ? d : { day: dayKey(atIso), ads: 0, playtimeRp: 0 };
  const coverage = poolCoverage(s);
  return {
    balanceRp,
    balanceDollars: balanceRp / RP_PER_DOLLAR,
    poolDollars: s.poolDollars,
    liabilityDollars: outstandingLiabilityDollars(s),
    coverage,
    issuancePaused: coverage < MIN_POOL_COVERAGE,
    adsToday: today.ads,
    adsRemainingToday: Math.max(0, MAX_REWARDED_ADS_PER_DAY - today.ads),
    playtimeRpToday: today.playtimeRp,
    playtimeRemainingToday: Math.max(0, MAX_PLAYTIME_RP_PER_DAY - today.playtimeRp),
    claimedQuestIds: s.entries
      .filter((e) => e.userId === userId && e.source === 'sponsor-quest')
      .map((e) => e.ref.split(':')[1] ?? ''),
    entryCount: s.entries.length,
  };
}
