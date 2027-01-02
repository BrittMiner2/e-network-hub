// E Network dapp prototype phase 1 (Aerick Dec 30, 2026).
// Safe prototype: E School Quest Passport creates an UNSIGNED proof intent
// for the user to review and sign in E Rainbow. This module never signs,
// trades, claims, transfers ENET, changes prize odds, or grants game power.
// AI may explain/recommend only; it cannot create a claim for a user.
import { BASE_GROWTH_FEE_PCT, GROWTH_FEE_OPS_SHARE_PCT, GROWTH_FEE_VAULT_SHARE_PCT, shortAddress } from './erainbow';
import { MIN_COHORT } from './perks';
import { WatchlistPick, evaluateTrigger, pickSnapshotAgeSpokenLabel, recordOutcome, snapshotIsStale } from './watchlist';
export { MIN_COHORT };

export const QUEST_PROOF_EXPIRY_MINUTES = 15;
export const VAULT_LOCK_DAYS = [30, 90, 180, 365] as const;
// Lane 4y: early-exit penalty single-source; quote, value math and
// spoken labels read this one figure.
export const VAULT_EARLY_EXIT_PENALTY_PCT = 5;
export const DROP_SUPPLY_MAX = 10000;
export const DROP_ROYALTY_MAX_PCT = 25;
// Lane 4z: draft-bound constants single-source; validators and
// spoken readiness labels read these figures.
export const DROP_TITLE_MIN_CHARS = 3;
export const DROP_SUPPLY_MIN = 1;
export const SPONSOR_QUEST_COUNT_MIN = 1;

// Lane 4r: passport empty state copy, state-aware. No claimed quest
// means nothing to proof yet; the next step differs when no public
// address is linked, and neither state promises a transfer or prize.
export function questPassportEmptyCopy(claimedCount: number, totalQuests: number, addressLinked: boolean): { title: string; detail: string } {
  return {
    title: `No claimed E Rainbow quest to proof yet; 0 of ${totalQuests} claimed`,
    detail: addressLinked
      ? 'Claim one E Rainbow quest in the card above, then return here to proof it. The proof is an unsigned intent you review and sign in E Rainbow; no ENET transfer, yield, prize odds, or game power is promised.'
      : 'Link your public read-only address in the E Rainbow card above and claim one quest there, then return here to proof it. Never paste a seed phrase or private key. The proof is unsigned; you sign in E Rainbow, and no transfer or prize is promised.',
  };
}

export type DappIdea = {
  id: string;
  name: string;
  surface: 'hub' | 'e-rainbow' | 'discord' | 'web';
  status: 'implemented' | 'gated';
  signing: 'user-only' | 'none';
  payToWinDelta: 0;
  yieldPromise: false;
};

export const DAPP_CATALOG: DappIdea[] = [
  { id: 'quest-passport', name: 'E School Quest Passport', surface: 'hub', status: 'implemented', signing: 'user-only', payToWinDelta: 0, yieldPromise: false },
  { id: 'growth-vault-companion', name: 'Growth Vault Companion', surface: 'e-rainbow', status: 'implemented', signing: 'user-only', payToWinDelta: 0, yieldPromise: false },
  { id: 'watchlist-proof-board', name: 'Watchlist Proof Board', surface: 'web', status: 'implemented', signing: 'none', payToWinDelta: 0, yieldPromise: false },
  { id: 'device-perk-lanes', name: 'Device Perk Lanes', surface: 'hub', status: 'implemented', signing: 'user-only', payToWinDelta: 0, yieldPromise: false },
  { id: 'ai-study-coach', name: 'AI Study Coach', surface: 'hub', status: 'implemented', signing: 'none', payToWinDelta: 0, yieldPromise: false },
  { id: 'local-builder-quests', name: 'Hagerstown Builder Quests', surface: 'hub', status: 'implemented', signing: 'user-only', payToWinDelta: 0, yieldPromise: false },
  { id: 'enet-intent-ledger', name: 'ENET Purchase Intent Ledger', surface: 'hub', status: 'gated', signing: 'user-only', payToWinDelta: 0, yieldPromise: false },
  { id: 'claimables-radar', name: 'Claimables Radar', surface: 'e-rainbow', status: 'implemented', signing: 'user-only', payToWinDelta: 0, yieldPromise: false },
  { id: 'creator-drop-studio', name: 'Creator Drop Studio', surface: 'web', status: 'gated', signing: 'user-only', payToWinDelta: 0, yieldPromise: false },
  { id: 'sponsor-quest-market', name: 'Sponsor Quest Market', surface: 'discord', status: 'gated', signing: 'user-only', payToWinDelta: 0, yieldPromise: false },
];

export type QuestProofInput = {
  userAddress: string;
  questId: string;
  lessonId: string;
  scorePct: number;
  devicePerkId?: string;
  aiAssisted: boolean;
  scoredRunActive: boolean;
  nonce: string;
  nowIso: string;
};

export type QuestProofIntent = {
  kind: 'e-school-quest-proof';
  version: 1;
  userAddress: string;
  questId: string;
  lessonId: string;
  scorePct: number;
  devicePerkId: string;
  aiAssisted: boolean;
  nonce: string;
  issuedAt: string;
  expiresAt: string;
  signingAuthority: 'user-only';
  aiCanClaim: false;
  payToWinDelta: 0;
  prizeOddsDelta: 0;
  yieldPromise: false;
  enetTransfer: false;
  disclosure: string;
};

const ADDRESS = /^0x[0-9a-fA-F]{40}$/;
const SAFE_ID = /^[a-z0-9][a-z0-9-]{2,63}$/;

export function createQuestProofIntent(
  input: QuestProofInput,
): { ok: true; intent: QuestProofIntent } | { ok: false; error: string } {
  if (!ADDRESS.test(input.userAddress)) return { ok: false, error: 'A public wallet address is required; never enter a seed phrase or private key.' };
  if (!SAFE_ID.test(input.questId) || !SAFE_ID.test(input.lessonId)) return { ok: false, error: 'Quest and lesson IDs must be lowercase slug IDs.' };
  if (!Number.isFinite(input.scorePct) || input.scorePct < 0 || input.scorePct > 100) return { ok: false, error: 'Score must be between 0 and 100.' };
  if (input.scoredRunActive) return { ok: false, error: 'Quest proof cannot be created during a scored run; finish play first.' };
  if (!input.nonce || input.nonce.length < 8 || input.nonce.length > 64) return { ok: false, error: 'Nonce must be 8 to 64 characters for replay protection.' };
  const issued = Date.parse(input.nowIso);
  if (!Number.isFinite(issued)) return { ok: false, error: 'A valid issue time is required.' };
  return {
    ok: true,
    intent: {
      kind: 'e-school-quest-proof',
      version: 1,
      userAddress: input.userAddress.toLowerCase(),
      questId: input.questId,
      lessonId: input.lessonId,
      scorePct: Math.round(input.scorePct),
      devicePerkId: input.devicePerkId && SAFE_ID.test(input.devicePerkId) ? input.devicePerkId : '',
      aiAssisted: input.aiAssisted === true,
      nonce: input.nonce,
      issuedAt: new Date(issued).toISOString(),
      expiresAt: new Date(issued + QUEST_PROOF_EXPIRY_MINUTES * 60 * 1000).toISOString(),
      signingAuthority: 'user-only',
      aiCanClaim: false,
      payToWinDelta: 0,
      prizeOddsDelta: 0,
      yieldPromise: false,
      enetTransfer: false,
      disclosure: 'Unsigned proof intent only. Review in E Rainbow and sign your own action. No ENET transfer, yield, prize odds, or game power is promised.',
    },
  };
}

export const QUEST_PASSPORT_LESSON_ID = 'e-rainbow-onboarding';

// Lane 4y: Quest Passport create-proof readiness, a pure read mirroring
// the screen handler gate order (linked address, then a claimed quest,
// then the scored-run block inside createQuestProofIntent). Ready
// speaks the external step exact before the tap: an unsigned intent
// with a one-time nonce, verified locally, opened in E Rainbow for
// the user's own review, expiring in QUEST_PROOF_EXPIRY_MINUTES, with
// the official install page as the fallback when E Rainbow does not
// open. Incomplete never speaks Create; tap explains.
export interface QuestProofReadiness { state: 'ready' | 'incomplete'; subject: string; detail: string; }
export function questProofReadiness(input: {
  watchAddress: string;
  questName: string | null;
  claimedCount: number;
  totalQuests: number;
  scorePct: number;
  aiAssisted: boolean;
  scoredRunActive: boolean;
  hasStandingIntent: boolean;
}): QuestProofReadiness {
  const subject = 'unsigned quest proof and open E Rainbow';
  if (!input.watchAddress) return { state: 'incomplete', subject, detail: 'link your public read-only E Rainbow address in the card above first; never paste a seed phrase or private key; nothing is created or opened' };
  if (!input.questName) return { state: 'incomplete', subject, detail: `claim at least one E Rainbow quest in the card above first, ${input.claimedCount} of ${input.totalQuests} claimed; the passport proofs real claimed quests only; nothing is created or opened` };
  if (input.scoredRunActive) return { state: 'incomplete', subject, detail: 'a scored run is active and proof creation is blocked until play finishes; finish the run yourself, then return; nothing is created or opened' };
  return { state: 'ready', subject, detail: `proofs ${input.questName} at score ${input.scorePct} percent, ${input.claimedCount} of ${input.totalQuests} quests claimed, AI assistance declared ${input.aiAssisted ? 'yes' : 'no'}, to your linked public address ${shortAddress(input.watchAddress)}; creates an unsigned intent with a one-time nonce, verifies it locally, then leaves the hub and opens E Rainbow for your review; the intent expires in ${QUEST_PROOF_EXPIRY_MINUTES} minutes${input.hasStandingIntent ? ' and replaces the standing intent shown' : ''}; if E Rainbow does not open, the official GitHub release page opens instead and the intent stays unsigned, so create a fresh one after installing; the hub never signs, claims, trades, or moves funds, and no ENET transfer, yield, prize odds, or game power is promised` };
}

export function questProofDeepLink(intent: QuestProofIntent): string {
  const q = new URLSearchParams({
    quest: intent.questId,
    lesson: intent.lessonId,
    nonce: intent.nonce,
    issued: intent.issuedAt,
    expires: intent.expiresAt,
    address: intent.userAddress,
    score: String(intent.scorePct),
    ai: intent.aiAssisted ? '1' : '0',
    perk: intent.devicePerkId,
  });
  return `erainbow://quest-proof?${q.toString()}`;
}

// Parse an erainbow://quest-proof deep link back into an unsigned intent.
// Every field is re-validated; a tampered, expired, or seed-shaped link is
// rejected, never repaired. This is the exact contract E Rainbow parses.
export function parseQuestProofDeepLink(
  url: string,
  nowIso: string,
): { ok: true; intent: QuestProofIntent } | { ok: false; error: string } {
  if (!url.startsWith('erainbow://quest-proof?')) return { ok: false, error: 'Not an E Rainbow quest-proof link.' };
  const params = new Map<string, string>();
  for (const pair of url.slice('erainbow://quest-proof?'.length).split('&')) {
    const eq = pair.indexOf('=');
    if (eq <= 0) continue;
    try {
      params.set(decodeURIComponent(pair.slice(0, eq)), decodeURIComponent(pair.slice(eq + 1).replace(/\+/g, ' ')));
    } catch {
      return { ok: false, error: 'Quest-proof link is not valid URL encoding.' };
    }
  }
  const questId = params.get('quest') ?? '';
  const lessonId = params.get('lesson') ?? '';
  const nonce = params.get('nonce') ?? '';
  const issuedAt = params.get('issued') ?? '';
  const expiresAt = params.get('expires') ?? '';
  const userAddress = (params.get('address') ?? '').toLowerCase();
  const scorePct = Number(params.get('score'));
  const devicePerkId = params.get('perk') ?? '';
  if (!ADDRESS.test(userAddress)) return { ok: false, error: 'Quest-proof link carries no valid public address.' };
  if (!SAFE_ID.test(questId) || !SAFE_ID.test(lessonId)) return { ok: false, error: 'Quest-proof link carries invalid quest or lesson IDs.' };
  if (!Number.isFinite(scorePct) || scorePct < 0 || scorePct > 100) return { ok: false, error: 'Quest-proof link carries an invalid score.' };
  if (nonce.length < 8 || nonce.length > 64) return { ok: false, error: 'Quest-proof link carries an invalid nonce.' };
  if (devicePerkId && !SAFE_ID.test(devicePerkId)) return { ok: false, error: 'Quest-proof link carries an invalid perk ID.' };
  const issued = Date.parse(issuedAt);
  const expires = Date.parse(expiresAt);
  const now = Date.parse(nowIso);
  if (!Number.isFinite(issued) || !Number.isFinite(expires) || !Number.isFinite(now)) return { ok: false, error: 'Quest-proof link carries invalid timestamps.' };
  if (expires - issued > QUEST_PROOF_EXPIRY_MINUTES * 60 * 1000 || expires <= issued) return { ok: false, error: `Quest-proof link expiry window is invalid; intents live ${QUEST_PROOF_EXPIRY_MINUTES} minutes.` };
  if (now > expires) return { ok: false, error: 'Quest-proof intent expired; create a fresh one in the hub.' };
  return {
    ok: true,
    intent: {
      kind: 'e-school-quest-proof',
      version: 1,
      userAddress,
      questId,
      lessonId,
      scorePct: Math.round(scorePct),
      devicePerkId,
      aiAssisted: params.get('ai') === '1',
      nonce,
      issuedAt: new Date(issued).toISOString(),
      expiresAt: new Date(expires).toISOString(),
      signingAuthority: 'user-only',
      aiCanClaim: false,
      payToWinDelta: 0,
      prizeOddsDelta: 0,
      yieldPromise: false,
      enetTransfer: false,
      disclosure: 'Unsigned proof intent only. Review in E Rainbow and sign your own action. No ENET transfer, yield, prize odds, or game power is promised.',
    },
  };
}

export function verifyQuestProofIntent(
  intent: QuestProofIntent,
  expectedNonce: string,
  nowIso: string,
): { ok: true } | { ok: false; error: string } {
  if (intent.kind !== 'e-school-quest-proof' || intent.version !== 1) return { ok: false, error: 'Unknown proof intent.' };
  if (intent.nonce !== expectedNonce) return { ok: false, error: 'Nonce mismatch; possible replay.' };
  if (Date.parse(nowIso) > Date.parse(intent.expiresAt)) return { ok: false, error: 'Proof intent expired.' };
  if (intent.signingAuthority !== 'user-only' || intent.aiCanClaim !== false) return { ok: false, error: 'Signing authority invariant failed.' };
  if (intent.payToWinDelta !== 0 || intent.prizeOddsDelta !== 0 || intent.yieldPromise !== false || intent.enetTransfer !== false) {
    return { ok: false, error: 'Fairness invariant failed.' };
  }
  return { ok: true };
}

export function dappPrototypeInvariant() {
  return {
    catalogCount: DAPP_CATALOG.length,
    allUserSigningOrNone: DAPP_CATALOG.every((d) => d.signing === 'user-only' || d.signing === 'none'),
    payToWinDelta: 0,
    yieldPromise: false,
    aiCanPlay: false,
    aiCanClaim: false,
    aiCanSign: false,
  } as const;
}

// ---------------------------------------------------------------------------
// Implemented dapp logic (2026-12-30 placeholder audit). Every catalog entry
// below is real, tested code. Entries that still need an external gate say so
// in their return value; nothing here fakes a backend, payment, or signature.
// ---------------------------------------------------------------------------

/** Deterministic FNV-1a checksum for tamper-evident local records. */
export function recordChecksum(canonical: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < canonical.length; i++) {
    h ^= canonical.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

// --- Watchlist Proof Board: timestamped conditional call, graded honestly ---
export const WATCHLIST_PROOF_VERSION = 1;
export const WATCHLIST_PROOF_SYMBOL_MIN = 2;
export const WATCHLIST_PROOF_SYMBOL_MAX = 12;
export type WatchlistProof = {
  kind: 'watchlist-proof'; version: typeof WATCHLIST_PROOF_VERSION; symbol: string; chain: string; dex: string;
  priceAtCall: number; trigger: number; stop: number; target1: number; target2: number;
  calledAt: string; checksum: string; disclosure: string;
};
export function createWatchlistProof(input: Omit<WatchlistProof, 'kind' | 'version' | 'checksum' | 'disclosure'>):
  { ok: true; proof: WatchlistProof } | { ok: false; error: string } {
  const nums = [input.priceAtCall, input.trigger, input.stop, input.target1, input.target2];
  if (nums.some((n) => !Number.isFinite(n) || n <= 0)) return { ok: false, error: 'All prices must be positive numbers from a dated source.' };
  if (!(input.stop < input.trigger && input.trigger < input.target1 && input.target1 < input.target2)) {
    return { ok: false, error: 'Long proof requires stop < trigger < target1 < target2; no trigger, no trade.' };
  }
  if (!new RegExp(`^[A-Z0-9]{${WATCHLIST_PROOF_SYMBOL_MIN},${WATCHLIST_PROOF_SYMBOL_MAX}}$`).test(input.symbol)) return { ok: false, error: `Symbol must be ${WATCHLIST_PROOF_SYMBOL_MIN}-${WATCHLIST_PROOF_SYMBOL_MAX} uppercase letters/digits.` };
  if (!Number.isFinite(Date.parse(input.calledAt))) return { ok: false, error: 'A dated call time is required.' };
  const base = { kind: 'watchlist-proof' as const, version: WATCHLIST_PROOF_VERSION as typeof WATCHLIST_PROOF_VERSION, ...input,
    disclosure: 'Educational conditional playbook only. Not financial advice; no profit is guaranteed.' };
  return { ok: true, proof: { ...base, checksum: recordChecksum(JSON.stringify(base)) } };
}
export function gradeWatchlistProof(proof: WatchlistProof, laterPrice: number):
  { outcome: 'target2' | 'target1' | 'triggered' | 'stopped' | 'not-triggered' | 'tampered'; pctFromCall: number } {
  const { checksum, ...rest } = proof;
  if (recordChecksum(JSON.stringify(rest)) !== checksum) return { outcome: 'tampered', pctFromCall: 0 };
  const pctFromCall = ((laterPrice - proof.priceAtCall) / proof.priceAtCall) * 100;
  if (laterPrice <= proof.stop) return { outcome: 'stopped', pctFromCall };
  if (laterPrice >= proof.target2) return { outcome: 'target2', pctFromCall };
  if (laterPrice >= proof.target1) return { outcome: 'target1', pctFromCall };
  if (laterPrice >= proof.trigger) return { outcome: 'triggered', pctFromCall };
  return { outcome: 'not-triggered', pctFromCall };
}

// --- Growth Vault Companion: exact fee math, principal-only, no yield claim ---
export type VaultQuote = {
  optIn: boolean; feePct: number; feeAmount: number; opsAmount: number; vaultAmount: number;
  netSwapped: number; lockDays: number; earlyExitPenaltyPct: number; disclosure: string;
};
export function quoteGrowthVault(amountUsd: number, optIn: boolean, lockDays: number, isStableToStable: boolean):
  { ok: true; quote: VaultQuote } | { ok: false; error: string } {
  if (!Number.isFinite(amountUsd) || amountUsd <= 0) return { ok: false, error: 'Amount must be positive.' };
  if (!(VAULT_LOCK_DAYS as readonly number[]).includes(lockDays)) return { ok: false, error: `Lock must be ${VAULT_LOCK_DAYS.join(', ')} days.` };
  const feePct = !optIn || isStableToStable ? 0 : BASE_GROWTH_FEE_PCT;
  const feeAmount = (amountUsd * feePct) / 100;
  return { ok: true, quote: {
    optIn, feePct, feeAmount, opsAmount: (feeAmount * GROWTH_FEE_OPS_SHARE_PCT) / 100, vaultAmount: (feeAmount * GROWTH_FEE_VAULT_SHARE_PCT) / 100,
    netSwapped: amountUsd - feeAmount, lockDays, earlyExitPenaltyPct: VAULT_EARLY_EXIT_PENALTY_PCT,
    disclosure: `Opt-in only, default 0%. ${GROWTH_FEE_OPS_SHARE_PCT}% ops / ${GROWTH_FEE_VAULT_SHARE_PCT}% your growth vault. Growth is not guaranteed; vault value can fall and speculation rewards may be worth zero. You sign your own actions.`,
  } };
}
export function vaultEarlyExitValue(vaultPrincipalUsd: number, currentValueUsd: number, daysHeld: number, lockDays: number): number {
  if (daysHeld >= lockDays) return Math.max(0, currentValueUsd);
  return Math.max(0, currentValueUsd * (1 - VAULT_EARLY_EXIT_PENALTY_PCT / 100));
}

// --- Device Perk Lanes: aggregate cohort reporting with privacy floor ---
// MIN_COHORT is defined in src/perks.ts (Lane 4z) and re-exported above.
export function aggregatePerkCohorts(buckets: string[]): Array<{ bucket: string; count: number | 'below-minimum-cohort' }> {
  const counts = new Map<string, number>();
  for (const b of buckets) counts.set(b, (counts.get(b) ?? 0) + 1);
  return [...counts.entries()].sort().map(([bucket, count]) => ({
    bucket, count: count >= MIN_COHORT ? count : 'below-minimum-cohort' as const,
  }));
}

// --- Hagerstown Builder Quests: real catalog, once-only bounded EP ---
export type BuilderQuest = { id: string; name: string; action: string; epoints: number; evidence: 'check-in-code' | 'photo-review' | 'quiz' };
export const BUILDER_QUESTS: BuilderQuest[] = [
  { id: 'library-card', name: 'Library Card', action: 'Get or renew a Washington County Free Library card', epoints: 250, evidence: 'photo-review' },
  { id: 'downtown-walk', name: 'Downtown Walk', action: 'Walk a downtown Hagerstown block and note one local business', epoints: 150, evidence: 'check-in-code' },
  { id: 'budget-basics', name: 'Budget Basics', action: 'Pass the wallet-safety and budgeting quiz', epoints: 200, evidence: 'quiz' },
  { id: 'resume-draft', name: 'Resume Draft', action: 'Draft a one-page resume and save it', epoints: 300, evidence: 'photo-review' },
];
export function claimBuilderQuest(questId: string, claimedIds: string[], evidenceOk: boolean):
  { ok: true; epoints: number; claimedIds: string[] } | { ok: false; error: string } {
  const q = BUILDER_QUESTS.find((x) => x.id === questId);
  if (!q) return { ok: false, error: 'Unknown builder quest.' };
  if (claimedIds.includes(questId)) return { ok: false, error: 'Quest already claimed; once per account.' };
  if (!evidenceOk) return { ok: false, error: `Evidence required (${q.evidence}); a human reviews it, the app does not fake completion.` };
  return { ok: true, epoints: q.epoints, claimedIds: [...claimedIds, questId] };
}

// --- Claimables Radar: rank known checkers, unknown stays unknown ---
export type RadarEntry = { id: string; name: string; chainId: number; expiresAt: string; officialUrl: string };
export function rankClaimablesRadar(entries: RadarEntry[], nowIso: string): Array<RadarEntry & { daysLeft: number | null; status: 'open' | 'expired' | 'unknown-expiry' }> {
  const now = Date.parse(nowIso);
  return entries.map((e) => {
    const exp = Date.parse(e.expiresAt);
    if (!Number.isFinite(exp)) return { ...e, daysLeft: null, status: 'unknown-expiry' as const };
    const daysLeft = Math.floor((exp - now) / 86400000);
    return { ...e, daysLeft, status: daysLeft < 0 ? 'expired' as const : 'open' as const };
  }).sort((a, b) => {
    const rank = (s: string) => (s === 'open' ? 0 : s === 'unknown-expiry' ? 1 : 2);
    return rank(a.status) - rank(b.status) || (a.daysLeft ?? 9999) - (b.daysLeft ?? 9999);
  });
}

// --- Creator Drop Studio / Sponsor Quest Market: real draft validation,
//     publishing stays gated on payment/sponsor approval (external gate). ---
export function validateDropDraft(draft: { title: string; supply: number; priceUsd: number; royaltyPct: number }):
  { ok: true; publishGate: string } | { ok: false; error: string } {
  if (draft.title.trim().length < DROP_TITLE_MIN_CHARS) return { ok: false, error: `Drop title needs at least ${DROP_TITLE_MIN_CHARS} characters.` };
  if (!Number.isInteger(draft.supply) || draft.supply < DROP_SUPPLY_MIN || draft.supply > DROP_SUPPLY_MAX) return { ok: false, error: `Supply must be ${DROP_SUPPLY_MIN} to ${DROP_SUPPLY_MAX.toLocaleString()}.` };
  if (!Number.isFinite(draft.priceUsd) || draft.priceUsd < 0) return { ok: false, error: 'Price cannot be negative.' };
  if (!Number.isFinite(draft.royaltyPct) || draft.royaltyPct < 0 || draft.royaltyPct > DROP_ROYALTY_MAX_PCT) return { ok: false, error: `Royalty must be 0 to ${DROP_ROYALTY_MAX_PCT}%.` };
  return { ok: true, publishGate: 'Draft valid. Publishing needs a connected payment/marketplace account and your signature; nothing is listed yet.' };
}
export function validateSponsorQuestDraft(draft: { sponsorName: string; rewardPoolUsd: number; questCount: number; labelledSponsored: boolean }):
  { ok: true; publishGate: string } | { ok: false; error: string } {
  if (!draft.labelledSponsored) return { ok: false, error: 'Sponsored quests must be labelled sponsored.' };
  if (!draft.sponsorName.trim()) return { ok: false, error: 'Sponsor name required.' };
  if (!Number.isFinite(draft.rewardPoolUsd) || draft.rewardPoolUsd <= 0) return { ok: false, error: 'Reward pool must be funded before a quest can promise rewards.' };
  if (!Number.isInteger(draft.questCount) || draft.questCount < SPONSOR_QUEST_COUNT_MIN) return { ok: false, error: 'At least one quest required.' };
  return { ok: true, publishGate: 'Draft valid. Launch needs signed sponsor agreement and funded pool (payment gate); odds never change by device price.' };
}

/** Restore claimed builder-quest IDs from a save; unknown/duplicate IDs drop. */
export function normalizeBuilderClaimed(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const valid = new Set(BUILDER_QUESTS.map((q) => q.id));
  return [...new Set(raw.filter((x): x is string => typeof x === 'string' && valid.has(x)))];
}

/** Restore builder quest attestations from a save (Jan 2 2027). The
 * "I did this" tap used to live only in memory, so closing the app
 * before claiming silently un-attested a real-world quest. Only known
 * attest-in-app quests restore, only a true value counts, and a quest
 * already claimed drops its stale attestation; a photo-review quest
 * can never restore pre-attested past its human review gate. */
export function normalizeBuilderAttest(raw: unknown, claimedIds: string[]): Record<string, boolean> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const rec = raw as Record<string, unknown>;
  const out: Record<string, boolean> = {};
  for (const q of BUILDER_QUESTS) {
    if (builderQuestClaimRoute(q) !== 'attest-in-app') continue;
    if (claimedIds.includes(q.id)) continue;
    if (rec[q.id] === true) out[q.id] = true;
  }
  return out;
}

/** Builder quests claimable in-app by explicit attestation vs human review. */
export function builderQuestClaimRoute(q: BuilderQuest): 'attest-in-app' | 'human-review-gated' {
  return q.evidence === 'photo-review' ? 'human-review-gated' : 'attest-in-app';
}

/** Shareable draft packets: validation plus a sendable summary. Sharing a
 * draft publishes nothing and promises no rewards; the gates stay named. */
export function dropDraftShareText(draft: { title: string; supply: number; priceUsd: number; royaltyPct: number }): string {
  const v = validateDropDraft(draft);
  return [
    `Creator drop draft: ${draft.title.trim()}`,
    `Supply ${draft.supply}; price $${draft.priceUsd}; royalty ${draft.royaltyPct}%`,
    v.ok ? v.publishGate : `Not valid yet: ${v.error}`,
  ].join('\n');
}
export function sponsorDraftShareText(draft: { sponsorName: string; rewardPoolUsd: number; questCount: number; labelledSponsored: boolean }): string {
  const v = validateSponsorQuestDraft(draft);
  return [
    `Sponsor quest draft: ${draft.sponsorName.trim()}`,
    `Reward pool $${draft.rewardPoolUsd}; quests ${draft.questCount}; labelled sponsored ${draft.labelledSponsored ? 'yes' : 'no'}`,
    v.ok ? v.publishGate : `Not valid yet: ${v.error}`,
  ].join('\n');
}

// Lane 4z: Tools draft-studio readiness, pure reads mirroring each
// validator gate order. Validate reads incomplete on the first
// failing bound with the entered figure exact and never speaks
// Validate; share reads ready even for an invalid draft because
// the handler really does share the packet, with the external
// system share-sheet step and the not-valid standing spoken exact
// before the tap. Sharing publishes and contacts nothing.
export interface DraftReadiness { state: 'ready' | 'incomplete'; subject: string; detail: string; }
export type DropDraft = { title: string; supply: number; priceUsd: number; royaltyPct: number };
export type SponsorDraft = { sponsorName: string; rewardPoolUsd: number; questCount: number; labelledSponsored: boolean };
export function validateDropDraftReadiness(draft: DropDraft): DraftReadiness {
  const subject = 'drop draft';
  const v = validateDropDraft(draft);
  if (!v.ok) {
    const entered = draft.title.trim().length < DROP_TITLE_MIN_CHARS
      ? `title is ${draft.title.trim().length} characters, needs at least ${DROP_TITLE_MIN_CHARS}`
      : !Number.isInteger(draft.supply) || draft.supply < DROP_SUPPLY_MIN || draft.supply > DROP_SUPPLY_MAX
        ? `supply entered ${draft.supply}, must be a whole number ${DROP_SUPPLY_MIN} to ${DROP_SUPPLY_MAX.toLocaleString()}`
        : !Number.isFinite(draft.priceUsd) || draft.priceUsd < 0
          ? `price entered ${draft.priceUsd} dollars, cannot be negative`
          : `royalty entered ${draft.royaltyPct} percent, must be 0 to ${DROP_ROYALTY_MAX_PCT} percent`;
    return { state: 'incomplete', subject, detail: `${entered}; tap explains and nothing is listed, published, or promised` };
  }
  return { state: 'ready', subject, detail: `${draft.title.trim()}, supply ${draft.supply.toLocaleString()}, price ${draft.priceUsd} dollars, royalty ${draft.royaltyPct} percent, all inside the bounds title at least ${DROP_TITLE_MIN_CHARS} characters, supply ${DROP_SUPPLY_MIN} to ${DROP_SUPPLY_MAX.toLocaleString()}, price not negative, royalty 0 to ${DROP_ROYALTY_MAX_PCT} percent; validation is on this device only and ${v.publishGate.replace(/^Draft valid\. /, '').replace(/^./, (c) => c.toLowerCase())}` };
}
export function shareDropDraftReadiness(draft: DropDraft): DraftReadiness {
  const v = validateDropDraft(draft);
  return { state: 'ready', subject: 'drop draft packet through the system share sheet', detail: `opens the system share sheet outside the hub and the recipient is your choice there; the packet carries the title, supply ${draft.supply}, price ${draft.priceUsd} dollars and royalty ${draft.royaltyPct} percent, plus ${v.ok ? 'the valid-draft publish gate' : `the not-valid-yet standing, ${v.error}`}; sharing publishes, lists, and promises nothing, and if the share sheet does not open the draft stays on this device` };
}
export function validateSponsorDraftReadiness(draft: SponsorDraft): DraftReadiness {
  const subject = 'sponsor quest draft';
  const v = validateSponsorQuestDraft(draft);
  if (!v.ok) {
    const entered = !draft.labelledSponsored
      ? 'the draft is not labelled sponsored yet, and sponsored quests must be labelled sponsored'
      : !draft.sponsorName.trim()
        ? 'no sponsor name entered yet'
        : !Number.isFinite(draft.rewardPoolUsd) || draft.rewardPoolUsd <= 0
          ? `reward pool entered ${draft.rewardPoolUsd} dollars, must be funded above zero before a quest can promise rewards`
          : `quest count entered ${draft.questCount}, must be a whole number at least ${SPONSOR_QUEST_COUNT_MIN}`;
    return { state: 'incomplete', subject, detail: `${entered}; tap explains and no sponsor is contacted and no rewards are promised` };
  }
  return { state: 'ready', subject, detail: `${draft.sponsorName.trim()}, funded reward pool ${draft.rewardPoolUsd} dollars, ${draft.questCount} quests, labelled sponsored; validation is on this device only and ${v.publishGate.replace(/^Draft valid\. /, '').replace(/^./, (c) => c.toLowerCase())}` };
}
export function shareSponsorDraftReadiness(draft: SponsorDraft): DraftReadiness {
  const v = validateSponsorQuestDraft(draft);
  return { state: 'ready', subject: 'sponsor draft packet through the system share sheet', detail: `opens the system share sheet outside the hub and the recipient is your choice there; the packet carries the sponsor name, reward pool ${draft.rewardPoolUsd} dollars, ${draft.questCount} quests and labelled sponsored ${draft.labelledSponsored ? 'yes' : 'no'}, plus ${v.ok ? 'the valid-draft launch gate' : `the not-valid-yet standing, ${v.error}`}; sharing contacts no sponsor, launches nothing, and promises no rewards, and if the share sheet does not open the draft stays on this device` };
}

// Lane 4ab: Watchlist pick-select and proof-grade readiness. Pure
// reads mirroring the Watchlist screen handlers gate order (proof
// creation first, then the later-price branch); typed prices are
// named by value only where the handler itself would grade on them,
// and no outcome is promised before the dated prints exist.
export interface WatchlistReadiness { state: 'ready' | 'incomplete'; verb: string; subject: string; detail: string; label: string; }
const watchLabel = (verb: string, subject: string, state: 'ready' | 'incomplete', detail: string): string =>
  state === 'ready' ? `${verb} ${subject}; ${detail}` : `${subject} not ready yet; ${detail}; tap explains what is missing`;
export function watchlistPickReadiness(entry: WatchlistPick, selectedSymbol: string, nowIso: string, livePrice?: number): WatchlistReadiness {
  const verb = 'Select'; const subject = `${entry.symbol} for proof grading`;
  const ev = evaluateTrigger(entry, livePrice ?? entry.snapshotPrice);
  const chosen = entry.symbol === selectedSymbol;
  const detail = `${chosen ? 'already the chosen board entry; tapping again keeps it' : `switches the proof grader from ${selectedSymbol || 'no entry'} to ${entry.symbol}, typed dated prices stay in their boxes`}; rank ${entry.rank} ${entry.name}, ${entry.chain} ${entry.route}; snapshot ${entry.snapshotPrice} printed ${entry.snapshotAtIso}, ${pickSnapshotAgeSpokenLabel(entry, nowIso)} (${entry.source})${snapshotIsStale(nowIso) ? ', board stale, refresh before briefing use' : ', board fresh'}; ${livePrice ? `live print ${livePrice} in hand, distance measured on it` : 'no live print in hand, distance on the dated snapshot'}; trigger ${entry.triggerKind} ${entry.trigger}, stop ${entry.stop}, targets ${entry.target1} and ${entry.target2}, reward to risk ${ev.riskReward1.toFixed(2)} and ${ev.riskReward2.toFixed(2)}, standing ${ev.status} at ${ev.distanceToTriggerPct.toFixed(2)}% to trigger; risk: ${entry.riskNote} Selecting grades nothing, trades nothing and signs nothing; no trigger, no trade`;
  return { state: 'ready', verb, subject, detail, label: watchLabel(verb, subject, 'ready', detail) };
}
export function createProofGradeReadiness(pick: WatchlistPick | undefined, laterPrice: string, highPrint: string, lowPrint: string, nowIso: string): WatchlistReadiness {
  const verb = 'Create proof and grade';
  if (!pick) {
    const subject = 'watchlist proof';
    const detail = 'no board entry is chosen; pick a board entry first; tapping now creates and grades nothing';
    return { state: 'incomplete', verb, subject, detail, label: watchLabel(verb, subject, 'incomplete', detail) };
  }
  const subject = `${pick.symbol} proof`;
  const made = createWatchlistProof({ symbol: pick.symbol, chain: pick.chain, dex: pick.route, priceAtCall: pick.snapshotPrice, trigger: pick.trigger, stop: pick.stop, target1: pick.target1, target2: pick.target2, calledAt: pick.snapshotAtIso });
  if (!made.ok) {
    const detail = `${made.error} Tapping now shows that refusal and grades nothing; snapshot ${pick.snapshotPrice} printed ${pick.snapshotAtIso}, ${pickSnapshotAgeSpokenLabel(pick, nowIso)}`;
    return { state: 'incomplete', verb, subject, detail, label: watchLabel(verb, subject, 'incomplete', detail) };
  }
  const later = parseFloat(laterPrice);
  const standing = `proof checksum ${made.proof.checksum} for ${pick.symbol} at snapshot ${pick.snapshotPrice} printed ${pick.snapshotAtIso}, ${pickSnapshotAgeSpokenLabel(pick, nowIso)}${snapshotIsStale(nowIso) ? ', board stale' : ''}, trigger ${pick.triggerKind} ${pick.trigger}, stop ${pick.stop}, targets ${pick.target1} and ${pick.target2}`;
  if (!Number.isFinite(later) || later <= 0) {
    const detail = `${standing}; no usable later dated price is entered, so this tap creates the proof record and asks for a later dated price to grade honestly, grading nothing yet; the app invents no price, trades nothing and signs nothing`;
    return { state: 'ready', verb, subject, detail, label: watchLabel(verb, subject, 'ready', detail) };
  }
  const g = gradeWatchlistProof(made.proof, later);
  const outcome = recordOutcome(pick, parseFloat(highPrint) || later, parseFloat(lowPrint) || later);
  const detail = `${standing}; grades against your entered later dated price ${later}: outcome ${g.outcome}, ${g.pctFromCall.toFixed(2)}% from call; outcome record ${outcome.outcome}${outcome.rMultiple === null ? ', no R score, a pick that never triggered scores no R and never a win' : `, ${outcome.rMultiple.toFixed(2)}R`}; ${outcome.detail} ${made.proof.disclosure} Nothing here trades or signs`;
  return { state: 'ready', verb, subject, detail, label: watchLabel(verb, subject, 'ready', detail) };
}
