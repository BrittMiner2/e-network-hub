// E Play Rewards provider interfaces + config gates (Jan 1, 2027 sprint).
// Mediation / offerwall / payout integrations are INTERFACES ONLY until
// Aerick opens provider accounts and the server side exists. Nothing here
// loads an ad, opens an offerwall, sends a payout, or claims revenue.
// Config carries public IDs only; secrets (SSV keys, postback secrets, API
// keys) live server-side and are rejected if pasted into client config.

import type { Rail } from './rewards';

export type ProviderKind = 'mediation' | 'offerwall' | 'payout';

export interface RewardedAdResult {
  shown: boolean;
  /** Client completion is a hint only; RP credits on server SSV, never this. */
  clientCompleted: boolean;
  placementId: string;
  error?: string;
}
export interface RewardedAdProvider {
  id: string;
  isConfigured(): boolean;
  loadRewarded(placementId: string): Promise<{ ready: boolean; error?: string }>;
  showRewarded(placementId: string, userId: string): Promise<RewardedAdResult>;
}
export interface OfferwallProvider {
  id: string;
  isConfigured(): boolean;
  /** Opens the partner wall; credit arrives later by server postback. */
  openWall(userId: string): Promise<{ opened: boolean; error?: string }>;
}
export interface PayoutIntentRequest {
  userId: string; rail: Rail; dollars: number; feeDollars: number;
  /** Provider-side identity reference; never a seed, key, or bank number. */
  payoutIdentityRef: string;
}
export interface PayoutProvider {
  id: string;
  isConfigured(): boolean;
  requestPayout(intent: PayoutIntentRequest): Promise<{ accepted: boolean; providerRef?: string; error?: string }>;
}

export interface ProviderCatalogEntry {
  id: string; name: string; kind: ProviderKind;
  requiredConfigKeys: string[];
  accountGate: string;
  note: string;
}
export const REWARD_PROVIDER_CATALOG: ProviderCatalogEntry[] = [
  { id: 'admob-mediation', name: 'Google AdMob mediation', kind: 'mediation', requiredConfigKeys: ['admobAppId', 'admobRewardedUnitId'], accountGate: 'AdMob account + app approval + SSV server endpoint', note: 'Rewarded SSV callbacks mandatory. Google policy bars direct monetary rewards (cash/crypto/gift cards) from Google-served rewarded ads; Google placements pay in-app boosts only, never cashable RP.' },
  { id: 'applovin-max', name: 'AppLovin MAX', kind: 'mediation', requiredConfigKeys: ['maxSdkKeyId', 'maxRewardedUnitId'], accountGate: 'AppLovin account + app approval + SSV server endpoint', note: 'In-app bidding stack; SDK key is public, reporting keys stay server-side. Confirm cashable-reward terms in writing before any RP placement.' },
  { id: 'unity-levelplay', name: 'Unity LevelPlay (ironSource)', kind: 'mediation', requiredConfigKeys: ['levelplayAppKeyId', 'levelplayRewardedUnitId'], accountGate: 'LevelPlay account + app approval + SSV server endpoint', note: 'Mediation plus offerwall under one partner; approvals are separate. Confirm cashable-reward terms in writing before any RP placement.' },
  { id: 'tapjoy', name: 'Tapjoy offerwall', kind: 'offerwall', requiredConfigKeys: ['tapjoyAppId'], accountGate: 'Tapjoy publisher approval + postback server endpoint', note: 'Postback-credited RP after hold window; scrub reversals apply.' },
  { id: 'adjoe', name: 'adjoe offerwall', kind: 'offerwall', requiredConfigKeys: ['adjoeAppId'], accountGate: 'adjoe publisher approval + postback server endpoint', note: 'Playtime-based partner-game offers; credit only on cleared postback.' },
  { id: 'tremendous', name: 'Tremendous payouts', kind: 'payout', requiredConfigKeys: ['tremendousCampaignId'], accountGate: 'Production approval + business/tax docs; confirm games-rewards eligibility, never misrepresent category', note: 'Gift cards at face value; Cash App/PayPal/Venmo/ACH rails 4-6% fee. API key server-side only.' },
  { id: 'tango', name: 'Tango / Blackhawk payouts', kind: 'payout', requiredConfigKeys: ['tangoPlatformId'], accountGate: 'Production approval + business/tax docs', note: 'Alternate gift-card rail; API credentials server-side only.' },
  { id: 'giftbit', name: 'Giftbit payouts', kind: 'payout', requiredConfigKeys: ['giftbitCampaignId'], accountGate: 'Production approval + business/tax docs', note: 'Alternate gift-card rail; API credentials server-side only.' },
];

/** Public-ID config only. Every field starts empty = not configured. */
export interface RewardsProviderConfig {
  admobAppId?: string; admobRewardedUnitId?: string;
  maxSdkKeyId?: string; maxRewardedUnitId?: string;
  levelplayAppKeyId?: string; levelplayRewardedUnitId?: string;
  tapjoyAppId?: string; adjoeAppId?: string;
  tremendousCampaignId?: string; tangoPlatformId?: string; giftbitCampaignId?: string;
  /** Approval flags are set only after the real-world gate clears. */
  approvals: {
    providerAccountsApproved: boolean;
    ssvPostbackServerDeployed: boolean;
    payoutProductionApproved: boolean;
    legalReviewComplete: boolean;
    playPolicyReviewComplete: boolean;
    serverLedgerDeployed: boolean;
  };
}
export const EMPTY_PROVIDER_CONFIG: RewardsProviderConfig = {
  approvals: {
    providerAccountsApproved: false,
    ssvPostbackServerDeployed: false,
    payoutProductionApproved: false,
    legalReviewComplete: false,
    playPolicyReviewComplete: false,
    serverLedgerDeployed: false,
  },
};

export interface ProviderGateState {
  id: string; name: string; kind: ProviderKind;
  configured: boolean; liveEnabled: boolean; missing: string[];
}
const SECRET_LIKE = /(sk-[a-z0-9]|secret|private[_-]?key|api[_-]?key\s*[:=]|bearer\s|-----begin)/i;

/** Gate evaluation is fail-closed: IDs alone never enable a provider.
 *  Live requires IDs + account approval + server verification + legal +
 *  Play policy review (+ payout production approval for payout rails). */
export function evaluateProviderGates(cfg: RewardsProviderConfig): ProviderGateState[] {
  const rec = cfg as unknown as Record<string, unknown>;
  return REWARD_PROVIDER_CATALOG.map((p) => {
    const missing: string[] = [];
    for (const k of p.requiredConfigKeys) {
      const v = rec[k];
      if (typeof v !== 'string' || !v.trim()) missing.push(`config:${k}`);
      else if (SECRET_LIKE.test(v)) missing.push(`config:${k} looks like a secret; secrets stay server-side`);
    }
    const a = cfg.approvals;
    if (!a.providerAccountsApproved) missing.push('provider account approval (Aerick)');
    if (!a.ssvPostbackServerDeployed) missing.push('SSV/postback server deployed');
    if (!a.serverLedgerDeployed) missing.push('server ledger deployed');
    if (!a.legalReviewComplete) missing.push('legal review complete');
    if (!a.playPolicyReviewComplete) missing.push('Google Play policy review complete');
    if (p.kind === 'payout' && !a.payoutProductionApproved) missing.push('payout production approval (Aerick)');
    const configured = p.requiredConfigKeys.every((k) => typeof rec[k] === 'string' && !!(rec[k] as string).trim() && !SECRET_LIKE.test(rec[k] as string));
    return { id: p.id, name: p.name, kind: p.kind, configured, liveEnabled: missing.length === 0, missing };
  });
}
export function anyProviderLive(cfg: RewardsProviderConfig, kind: ProviderKind): boolean {
  return evaluateProviderGates(cfg).some((g) => g.kind === kind && g.liveEnabled);
}

/** Rewarded placements: opt-in moments only, never forced or interrupting. */
export const REWARDED_PLACEMENTS = [
  { id: 'daily-bonus', label: 'Daily bonus boost', optInCopy: 'Watch a short ad to boost today\u2019s bonus. Optional; skipping costs nothing.' },
  { id: 'quest-boost', label: 'Sponsor quest boost', optInCopy: 'Watch a short ad to boost a sponsor-funded quest reward. Optional.' },
  { id: 'revive', label: 'Battle revive', optInCopy: 'Watch a short ad to revive once. Optional; defeat stands if you skip.' },
] as const;

// ---- Callback payload validation (structure only, never verification) ----
export interface SsvPayloadCheck {
  structureOk: boolean; verified: false;
  ref: string; userId: string; revenueDollars: number; errors: string[];
  note: string;
}
const isRec = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');

/** Validates the SHAPE of a rewarded-ad SSV callback. Signature checks need
 *  the provider key on a server, so `verified` is always false here and
 *  earnRewardedAd must only receive true from that server. */
export function validateSsvPayload(raw: unknown, nowIso: string): SsvPayloadCheck {
  const errors: string[] = [];
  const p = isRec(raw) ? raw : {};
  const ref = str(p.transactionId) || str(p.transaction_id);
  const userId = str(p.userId) || str(p.user_id) || str(p.customData);
  const revenueDollars = typeof p.revenueDollars === 'number' ? p.revenueDollars : NaN;
  const ts = str(p.timestampIso) || str(p.timestamp);
  if (!ref) errors.push('missing transaction id (dedupe ref)');
  if (!userId) errors.push('missing user id');
  if (!Number.isFinite(revenueDollars) || revenueDollars <= 0 || revenueDollars > 1) errors.push('revenue must be a positive per-impression amount ($1 sanity cap)');
  const t = Date.parse(ts); const now = Date.parse(nowIso);
  if (!Number.isFinite(t)) errors.push('missing/invalid timestamp');
  else if (Number.isFinite(now) && Math.abs(now - t) > 24 * 3600 * 1000) errors.push('timestamp outside 24h window; hold for review');
  if (!str(p.signature)) errors.push('missing signature; server must verify before any credit');
  return {
    structureOk: errors.length === 0, verified: false, ref, userId,
    revenueDollars: Number.isFinite(revenueDollars) ? revenueDollars : 0, errors,
    note: 'Structure only. RP credits solely after server-side signature verification.',
  };
}

export interface OfferwallPostbackCheck {
  structureOk: boolean; verified: false; event: 'completion' | 'reversal' | 'unknown';
  ref: string; userId: string; publisherNetDollars: number;
  holdUntilIso: string; errors: string[]; note: string;
}
/** Offerwall postback shape + hold window. Credit waits for the hold to
 *  clear (scrub window); reversal events route to reverseCredit. */
export function validateOfferwallPostback(raw: unknown, nowIso: string, holdDays = 7): OfferwallPostbackCheck {
  const errors: string[] = [];
  const p = isRec(raw) ? raw : {};
  const ref = str(p.transactionId) || str(p.transaction_id) || str(p.clickId);
  const userId = str(p.userId) || str(p.user_id) || str(p.subId);
  const net = typeof p.publisherNetDollars === 'number' ? p.publisherNetDollars : NaN;
  const ev = str(p.event).toLowerCase();
  const event = ev === 'reversal' || ev === 'chargeback' || ev === 'scrub' ? 'reversal' : ev === 'completion' || ev === 'conversion' || ev === '' ? 'completion' : 'unknown';
  if (!ref) errors.push('missing transaction id (dedupe ref)');
  if (!userId) errors.push('missing user id');
  if (event === 'unknown') errors.push(`unknown postback event: ${ev}`);
  if (event === 'completion' && (!Number.isFinite(net) || net <= 0 || net > 500)) errors.push('publisher-net must be positive ($500 sanity cap per completion)');
  const now = Date.parse(nowIso);
  const holdUntilIso = Number.isFinite(now) ? new Date(now + Math.max(0, holdDays) * 86400000).toISOString() : '';
  return {
    structureOk: errors.length === 0, verified: false, event, ref, userId,
    publisherNetDollars: Number.isFinite(net) ? net : 0, holdUntilIso, errors,
    note: 'Structure only. Credit after server signature check + hold window; reversals debit by ref.',
  };
}

// ---- Gated provider implementations (Apps lane B, Jan 1, 2027) -----------
// Concrete RewardedAdProvider / OfferwallProvider / PayoutProvider objects
// the Rewards screen actually calls. They are MOCK/GATED by construction:
// no SDK is bundled, no network call is made, and every method fails
// closed with the exact open gates. Even if config IDs and every approval
// flag were set, these still refuse, because the native SDK integration
// itself is gated work that has not landed; a config flip can never fake
// an ad view, an offerwall open, or a payout. Credits remain possible
// only through the server ledger on verified SSV/postback callbacks.

export interface GatedRewardsProviders {
  mediation: RewardedAdProvider;
  offerwall: OfferwallProvider;
  payout: PayoutProvider;
  gates: ProviderGateState[];
}

function gateRefusal(kind: ProviderKind, gates: ProviderGateState[]): string {
  const ofKind = gates.filter((g) => g.kind === kind);
  const best = ofKind.reduce<ProviderGateState | null>(
    (acc, g) => (acc === null || g.missing.length < acc.missing.length ? g : acc), null);
  if (!best) return `No ${kind} provider is catalogued; nothing is connected.`;
  if (best.liveEnabled) {
    return `${best.name} gates read clear, but no ${kind} SDK is bundled in this build; native integration is gated work, so nothing runs and nothing credits from the client.`;
  }
  return `No ${kind} provider is connected. Closest, ${best.name}, still needs: ${best.missing.join('; ')}. Nothing credits from a client tap.`;
}

export function createGatedRewardsProviders(
  cfg: RewardsProviderConfig = EMPTY_PROVIDER_CONFIG,
): GatedRewardsProviders {
  const gates = evaluateProviderGates(cfg);
  return {
    gates,
    mediation: {
      id: 'gated-mediation',
      // Configured means IDs present for some mediation partner; live
      // additionally needs every approval, and the SDK is still absent.
      isConfigured: () => gates.some((g) => g.kind === 'mediation' && g.configured),
      loadRewarded: async (placementId: string) => ({
        ready: false,
        error: `Placement ${placementId} cannot load. ${gateRefusal('mediation', gates)}`,
      }),
      showRewarded: async (placementId: string) => ({
        shown: false,
        clientCompleted: false,
        placementId,
        error: gateRefusal('mediation', gates),
      }),
    },
    offerwall: {
      id: 'gated-offerwall',
      isConfigured: () => gates.some((g) => g.kind === 'offerwall' && g.configured),
      openWall: async () => ({ opened: false, error: gateRefusal('offerwall', gates) }),
    },
    payout: {
      id: 'gated-payout',
      isConfigured: () => gates.some((g) => g.kind === 'payout' && g.configured),
      requestPayout: async (intent: PayoutIntentRequest) => ({
        accepted: false,
        error: `${intent.rail} payout of $${intent.dollars.toFixed(2)} not sent. ${gateRefusal('payout', gates)}`,
      }),
    },
  };
}
