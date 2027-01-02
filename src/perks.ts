// Device/carrier house-lane perks, phase 1 (Aerick Dec 30, 2026).
// Safe local implementation: opt-in coarse buckets only, self-selected
// carrier/plan, no device identifiers, no dangerous permissions, no network.
// House lane is live locally and UI-wired. Sponsor/prize lanes stay off
// until a sponsor route is approved and a prize pool is funded (payment gate).
// Fairness invariant: perks never change PvP power, custody/security, fees,
// yield, prize odds, or wallet signing. Each user signs their own actions.

export const PERKS_FEATURE_FLAGS = {
  deviceCarrierPerksEnabled: true,
  sponsorOffersEnabled: false,
  prizePoolEnabled: false,
} as const;

export type OemBucket = 'samsung' | 'google' | 'motorola' | 'other' | 'unknown';
export type TierBucket = 'flagship' | 'mid' | 'budget' | 'unknown';
export type CarrierBucket = 'verizon' | 'visible' | 'tmobile' | 'metro' | 'mint' | 'att' | 'cricket' | 'other' | 'wifi' | 'prefer-not-to-say';
export type PlanBucket = 'prepaid' | 'postpaid' | 'family' | 'business' | 'home-internet' | 'none' | 'prefer-not-to-say';

export type PerkProfile = {
  optedIn: boolean;
  oemBucket: OemBucket;
  tierBucket: TierBucket;
  carrierBucket: CarrierBucket;
  planBucket: PlanBucket;
  consentVersion: string;
  enrolledAt: string;
  lastBucketChangeAt: string;
  claimedPerkIds: string[];
};

export const CARRIER_OPTIONS: Array<{ id: CarrierBucket; label: string }> = [
  { id: 'verizon', label: 'Verizon' }, { id: 'visible', label: 'Visible' },
  { id: 'tmobile', label: 'T-Mobile' }, { id: 'metro', label: 'Metro' },
  { id: 'mint', label: 'Mint' }, { id: 'att', label: 'AT&T' },
  { id: 'cricket', label: 'Cricket' }, { id: 'other', label: 'Other' },
  { id: 'wifi', label: 'Wi-Fi only' }, { id: 'prefer-not-to-say', label: 'Prefer not' },
];
export const PLAN_OPTIONS: Array<{ id: PlanBucket; label: string }> = [
  { id: 'prepaid', label: 'Prepaid' }, { id: 'postpaid', label: 'Postpaid' },
  { id: 'family', label: 'Family' }, { id: 'business', label: 'Business' },
  { id: 'home-internet', label: 'Home internet' }, { id: 'none', label: 'None' },
  { id: 'prefer-not-to-say', label: 'Prefer not' },
];

export const PERKS_CONSENT_VERSION = 'house-lane-v1';
export const PERKS_BUCKET_CHANGE_COOLDOWN_DAYS = 30;
// Lane 4z: cohort reporting floor single-source; dapps aggregate and
// the spoken opt-in label read this one figure.
export const MIN_COHORT = 25;
export const emptyPerkProfile = (): PerkProfile => ({
  optedIn: false,
  oemBucket: 'unknown',
  tierBucket: 'unknown',
  carrierBucket: 'prefer-not-to-say',
  planBucket: 'prefer-not-to-say',
  consentVersion: '',
  enrolledAt: '',
  lastBucketChangeAt: '',
  claimedPerkIds: [],
});

export function oemBucketFromManufacturer(manufacturer: string): OemBucket {
  const m = manufacturer.trim().toLowerCase();
  if (!m) return 'unknown';
  if (m.includes('samsung')) return 'samsung';
  if (m.includes('google')) return 'google';
  if (m.includes('motorola') || m === 'moto') return 'motorola';
  return 'other';
}

export function tierBucketFromSdkAndModel(sdk: number, modelHint = ''): TierBucket {
  const hint = modelHint.toLowerCase();
  if (/(ultra|fold|flip|pro max|pixel [89]|galaxy s2[345])/.test(hint)) return 'flagship';
  if (!Number.isFinite(sdk) || sdk <= 0) return 'unknown';
  if (sdk < 29) return 'budget';
  return 'mid';
}

export function enrollHouseLane(
  input: { manufacturer?: string; sdk?: number; modelHint?: string; carrierBucket?: CarrierBucket; planBucket?: PlanBucket },
  nowIso: string,
): PerkProfile {
  return {
    optedIn: true,
    oemBucket: oemBucketFromManufacturer(input.manufacturer ?? ''),
    tierBucket: tierBucketFromSdkAndModel(input.sdk ?? 0, input.modelHint ?? ''),
    carrierBucket: input.carrierBucket ?? 'prefer-not-to-say',
    planBucket: input.planBucket ?? 'prefer-not-to-say',
    consentVersion: PERKS_CONSENT_VERSION,
    enrolledAt: nowIso,
    lastBucketChangeAt: nowIso,
    claimedPerkIds: [],
  };
}

export function deletePerkProfile(): PerkProfile {
  return emptyPerkProfile();
}

export type HousePerk = {
  id: string;
  name: string;
  kind: 'cosmetic' | 'quest' | 'education' | 'event';
  sponsored: false;
  expiresAt: string;
  terms: string;
};

export const HOUSE_PERKS: HousePerk[] = [
  { id: 'house-builder-frame', name: 'House Builder Frame', kind: 'cosmetic', sponsored: false, expiresAt: '', terms: 'Cosmetic only. No game power, fee, yield, custody, or prize-odds change.' },
  { id: 'house-phone-unlock-quest', name: 'Phone Unlock Quest', kind: 'quest', sponsored: false, expiresAt: '', terms: 'Education quest. Activity earns entries under published rules; device price never changes odds.' },
  { id: 'house-bill-saving-module', name: 'Bill Saving Module', kind: 'education', sponsored: false, expiresAt: '', terms: 'Education only. No carrier account access and no guaranteed savings.' },
];

export function listHousePerks(profile: PerkProfile, nowIso: string): HousePerk[] {
  if (!profile.optedIn) return [];
  return HOUSE_PERKS.filter((p) => !p.expiresAt || p.expiresAt > nowIso);
}

export function claimHousePerk(
  profile: PerkProfile,
  perkId: string,
  nowIso: string,
): { ok: true; profile: PerkProfile; perk: HousePerk } | { ok: false; error: string } {
  if (!profile.optedIn) return { ok: false, error: 'Opt in to device/carrier perks first.' };
  const perk = HOUSE_PERKS.find((p) => p.id === perkId);
  if (!perk) return { ok: false, error: 'Unknown house perk.' };
  if (perk.expiresAt && perk.expiresAt <= nowIso) return { ok: false, error: 'Perk expired.' };
  if (profile.claimedPerkIds.includes(perkId)) return { ok: false, error: 'Perk already claimed; one claim per account.' };
  return { ok: true, perk, profile: { ...profile, claimedPerkIds: [...profile.claimedPerkIds, perkId] } };
}

export function canChangeBuckets(profile: PerkProfile, nowIso: string): boolean {
  if (!profile.lastBucketChangeAt) return true;
  const elapsedMs = Date.parse(nowIso) - Date.parse(profile.lastBucketChangeAt);
  return elapsedMs >= PERKS_BUCKET_CHANGE_COOLDOWN_DAYS * 24 * 60 * 60 * 1000;
}

export function updatePerkBuckets(
  profile: PerkProfile,
  carrierBucket: CarrierBucket,
  planBucket: PlanBucket,
  nowIso: string,
): { ok: true; profile: PerkProfile } | { ok: false; error: string } {
  if (!profile.optedIn) return { ok: false, error: 'Opt in to device/carrier perks first.' };
  if (profile.carrierBucket === carrierBucket && profile.planBucket === planBucket) return { ok: true, profile };
  if (!canChangeBuckets(profile, nowIso)) {
    return { ok: false, error: `Carrier/plan buckets can change once every ${PERKS_BUCKET_CHANGE_COOLDOWN_DAYS} days; delete the perk profile to revoke now.` };
  }
  return { ok: true, profile: { ...profile, carrierBucket, planBucket, lastBucketChangeAt: nowIso } };
}

export function perkFairnessInvariant() {
  return {
    pvpPowerDelta: 0,
    feeRateDeltaPct: 0,
    yieldDeltaPct: 0,
    prizeOddsDelta: 0,
    custodyTierDelta: 0,
    signingAuthority: 'user-only',
  } as const;
}

export function normalizePerkProfile(raw: unknown): PerkProfile {
  if (!raw || typeof raw !== 'object') return emptyPerkProfile();
  const r = raw as Record<string, unknown>;
  const pick = <T extends string>(value: unknown, allowed: readonly T[], fallback: T): T =>
    typeof value === 'string' && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
  return {
    optedIn: r.optedIn === true,
    oemBucket: pick(r.oemBucket, ['samsung', 'google', 'motorola', 'other', 'unknown'] as const, 'unknown'),
    tierBucket: pick(r.tierBucket, ['flagship', 'mid', 'budget', 'unknown'] as const, 'unknown'),
    carrierBucket: pick(r.carrierBucket, ['verizon', 'visible', 'tmobile', 'metro', 'mint', 'att', 'cricket', 'other', 'wifi', 'prefer-not-to-say'] as const, 'prefer-not-to-say'),
    planBucket: pick(r.planBucket, ['prepaid', 'postpaid', 'family', 'business', 'home-internet', 'none', 'prefer-not-to-say'] as const, 'prefer-not-to-say'),
    consentVersion: typeof r.consentVersion === 'string' ? r.consentVersion : '',
    enrolledAt: typeof r.enrolledAt === 'string' ? r.enrolledAt : '',
    lastBucketChangeAt: typeof r.lastBucketChangeAt === 'string' ? r.lastBucketChangeAt : '',
    claimedPerkIds: Array.isArray(r.claimedPerkIds) ? r.claimedPerkIds.filter((x): x is string => typeof x === 'string') : [],
  };
}

// Lane 4z: Tools perks readiness, pure reads mirroring each handler.
// Opt-in speaks the exact coarse buckets that will store locally;
// save mirrors updatePerkBuckets gate order (same buckets save even
// inside the cooldown, changed buckets wait it out); delete is the
// destructive one-tap revoke with no confirmation step in its
// handler, spoken exact before the tap. Incomplete never speaks the
// visible verb; tap explains.
export interface PerkReadiness { state: 'ready' | 'incomplete'; subject: string; detail: string; }
const carrierLabel = (id: CarrierBucket) => CARRIER_OPTIONS.find((o) => o.id === id)?.label ?? id;
const planLabel = (id: PlanBucket) => PLAN_OPTIONS.find((o) => o.id === id)?.label ?? id;
const bucketNextChangeIso = (profile: PerkProfile) => {
  const last = Date.parse(profile.lastBucketChangeAt);
  return Number.isFinite(last) ? new Date(last + PERKS_BUCKET_CHANGE_COOLDOWN_DAYS * 24 * 60 * 60 * 1000).toISOString().slice(0, 10) : '';
};
export function optInPerksReadiness(profile: PerkProfile, carrierBucket: CarrierBucket, planBucket: PlanBucket, oemBucket: OemBucket, tierBucket: TierBucket, nowIso: string): PerkReadiness {
  const subject = 'house-lane perks for this local profile';
  if (profile.optedIn) return { state: 'incomplete', subject, detail: `already opted in with buckets ${profile.oemBucket}, ${profile.tierBucket}, ${profile.carrierBucket}, ${profile.planBucket} and ${profile.claimedPerkIds.length} house perks claimed; delete the perk profile first if you want a fresh opt-in, nothing changes` };
  const houseCount = HOUSE_PERKS.filter((p) => !p.expiresAt || p.expiresAt > nowIso).length;
  return { state: 'ready', subject, detail: `stores coarse buckets ${oemBucket} maker, ${tierBucket} tier, ${carrierLabel(carrierBucket)} carrier and ${planLabel(planBucket)} plan on this device for this local profile under consent ${PERKS_CONSENT_VERSION}; no IMEI, IMSI, ICCID, phone number, SIM serial, location or carrier account is read or stored and no dangerous permission is asked; sponsor offers ${PERKS_FEATURE_FLAGS.sponsorOffersEnabled ? 'on' : 'off'} and prize pool ${PERKS_FEATURE_FLAGS.prizePoolEnabled ? 'on' : 'off'}, ${houseCount} house perks cosmetic, quest and education only, cohort counts under ${MIN_COHORT} never reported as numbers, zero PvP, fee, yield, prize-odds and custody delta; carrier and plan buckets can then change once every ${PERKS_BUCKET_CHANGE_COOLDOWN_DAYS} days` };
}
export function savePerkBucketsReadiness(profile: PerkProfile, carrierBucket: CarrierBucket, planBucket: PlanBucket, nowIso: string): PerkReadiness {
  const subject = 'carrier and plan buckets';
  if (!profile.optedIn) return { state: 'incomplete', subject, detail: 'opt in to house-lane perks first; nothing is saved' };
  const from = `${carrierLabel(profile.carrierBucket)} carrier and ${planLabel(profile.planBucket)} plan`;
  const to = `${carrierLabel(carrierBucket)} carrier and ${planLabel(planBucket)} plan`;
  if (profile.carrierBucket === carrierBucket && profile.planBucket === planBucket) {
    return { state: 'ready', subject, detail: `no change from ${from}; saving keeps the same buckets and your ${profile.claimedPerkIds.length} claimed house perks, and does not restart the ${PERKS_BUCKET_CHANGE_COOLDOWN_DAYS}-day bucket-change cooldown${canChangeBuckets(profile, nowIso) ? ', which has already run out' : `, next change ${bucketNextChangeIso(profile)}`}` };
  }
  if (!canChangeBuckets(profile, nowIso)) {
    return { state: 'incomplete', subject, detail: `changing from ${from} to ${to} is cooling down; buckets change once every ${PERKS_BUCKET_CHANGE_COOLDOWN_DAYS} days, last change ${profile.lastBucketChangeAt.slice(0, 10)}, next change ${bucketNextChangeIso(profile)}; nothing is saved, and deleting the perk profile is the only revoke-now route` };
  }
  return { state: 'ready', subject, detail: `changes ${from} to ${to} on this device for this local profile, keeps your ${profile.claimedPerkIds.length} claimed house perks and the zero PvP, fee, yield, prize-odds and custody delta, and restarts the ${PERKS_BUCKET_CHANGE_COOLDOWN_DAYS}-day bucket-change cooldown` };
}
export function deletePerkProfileReadiness(profile: PerkProfile): PerkReadiness {
  const subject = 'perk profile for this local profile';
  if (!profile.optedIn) return { state: 'incomplete', subject, detail: 'not opted in, so there is no perk profile to delete; nothing changes' };
  const claimedNames = profile.claimedPerkIds.map((id) => HOUSE_PERKS.find((p) => p.id === id)?.name ?? id);
  return { state: 'ready', subject, detail: `destructive and immediate on this one tap, with no confirmation step; deletes buckets ${profile.oemBucket}, ${profile.tierBucket}, ${profile.carrierBucket}, ${profile.planBucket}, consent ${profile.consentVersion || 'none recorded'} and ${profile.claimedPerkIds.length} claimed house perks${claimedNames.length ? ` (${claimedNames.join(', ')})` : ''} on this device, resets the carrier and plan selectors to Prefer not, and leaves progress and other local profiles untouched; opting in again starts fresh with no claimed perks` };
}
