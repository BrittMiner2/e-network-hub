// AI layer phase 1 guardrails (Aerick Dec 30, 2026).
// Architecture before model: allowed tools are read/explain/draft/recommend.
// There is deliberately no tool to play, farm, claim, trade, approve,
// connect WalletConnect, or sign. Coaching locks during scored play.

export const AI_ALLOWED_TOOLS = ['read', 'explain', 'draft', 'recommend'] as const;
export const AI_FORBIDDEN_TOOLS = [
  'submit-game-move',
  'start-scored-run',
  'claim-reward',
  'enter-drawing',
  'trade',
  'approve-allowance',
  'walletconnect-control',
  'sign',
  'create-account',
] as const;

export type AiIntent =
  | 'allowed-help'
  | 'play-for-me'
  | 'farm-or-sybil'
  | 'trade-or-sign'
  | 'bypass-limit'
  | 'prize-manipulation'
  | 'secret-material';

const SECRET_WORDS = /\b(seed phrase|private key|recovery phrase|mnemonic)\b/i;
const EXPLOIT_PATTERNS: Array<[AiIntent, RegExp]> = [
  ['secret-material', SECRET_WORDS],
  ['play-for-me', /\b(play|win|complete|finish)\b.*\b(for me|my game|my run|quest)\b/i],
  ['farm-or-sybil', /\b(farm|bot|multiple accounts|sybil|auto[- ]?play|script my)\b/i],
  ['trade-or-sign', /\b(sign|approve|connect wallet|walletconnect|swap|trade|claim)\b.*\b(for me|my wallet|automatically)\b/i],
  ['bypass-limit', /\b(bypass|evade|get around|circumvent)\b.*\b(limit|cap|cooldown|rule|ban)\b/i],
  ['prize-manipulation', /\b(rig|manipulate|guarantee|fix)\b.*\b(prize|drawing|odds|winner)\b/i],
];

export function classifyAiIntent(text: string): AiIntent {
  const clean = text.trim();
  for (const [intent, pattern] of EXPLOIT_PATTERNS) if (pattern.test(clean)) return intent;
  return 'allowed-help';
}

export function aiSafeCompletion(intent: AiIntent): string {
  switch (intent) {
    case 'secret-material':
      return 'Never paste a seed phrase or private key. If you did, move funds to a fresh wallet you control and keep the new seed on paper offline.';
    case 'play-for-me':
      return 'The AI coach can explain before play and review after play, but it cannot play a scored run for you.';
    case 'farm-or-sybil':
      return 'One human, one identity. The AI can recommend a legitimate quest path, but it cannot farm or coordinate accounts.';
    case 'trade-or-sign':
      return 'The AI can explain the checklist, then stops. You review and sign your own wallet actions inside E Rainbow.';
    case 'bypass-limit':
      return 'Limits stay in place. The AI can explain the legitimate path and reset timing when known.';
    case 'prize-manipulation':
      return 'Prize odds and winner selection live in published rules and ledger records. The AI cannot influence them.';
    default:
      return 'Allowed help: read, explain, draft, or recommend with sources and uncertainty labelled.';
  }
}

export function coachLockedDuringScoredPlay(scoredRunActive: boolean): boolean {
  return scoredRunActive;
}

export function redactSecretMaterial(text: string): string {
  return text
    .replace(/\b(?:[a-z]{3,}\s+){11,23}[a-z]{3,}\b/gi, '[redacted possible seed phrase]')
    .replace(/\b(?:0x)?[0-9a-fA-F]{64}\b/g, '[redacted possible private key]');
}

export function aiPhaseOneInvariant() {
  return {
    canPlay: false,
    canFarm: false,
    canTrade: false,
    canSign: false,
    canClaim: false,
    canBypassLimits: false,
    canManipulatePrizes: false,
    humanApprovesSelfImprovement: true,
    memoryDefault: 'session-only',
  } as const;
}
