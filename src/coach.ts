// AI coach: local engine (authored lesson bank + retrieval + study plan)
// plus rule-based guidance from real save
// state only. No price, balance, winner, or
// progress figure is invented. Guardrails decide what may be answered;
// this module only recommends the next legitimate human action.

import { aiSafeCompletion, classifyAiIntent, coachLockedDuringScoredPlay } from './aiGuardrails';

export type CoachSnapshot = {
  points: number;
  packCost: number;
  loginClaimable: boolean;
  loginReward: number;
  quizDoneToday: boolean;
  expeditionReady: boolean;
  expeditionName: string;
  expeditionStep: number;
  expeditionSteps: number;
  dungeonActiveName: string;
  scoredRunActive: boolean;
  wins: number;
  totalLevel: number;
  fishSpeciesCaught: number;
  fishSpeciesTotal: number;
  collectionPercent: number;
  featuredMonster: string;
  featuredFish: string;
  featuredResource: string;
};

export type CoachRecommendation = {
  title: string;
  detail: string;
  lane: 'locked' | 'daily' | 'expedition' | 'dungeon' | 'featured' | 'collection' | 'build';
};

export function recommendNextAction(s: CoachSnapshot): CoachRecommendation {
  if (coachLockedDuringScoredPlay(s.scoredRunActive)) {
    return {
      title: 'Coach locked during scored play',
      detail: 'Finish the run yourself. The coach can explain before play and review after play, but it cannot play, claim, trade, or sign for you.',
      lane: 'locked',
    };
  }
  if (s.loginClaimable) {
    return {
      title: 'Claim the daily login',
      detail: `Your save shows a daily login ready for +${s.loginReward} E Points. Claim it in the Daily Checklist card, then choose the next lane.`,
      lane: 'daily',
    };
  }
  if (!s.quizDoneToday) {
    return {
      title: 'Answer today knowledge quiz',
      detail: 'Your save shows the quiz unfinished today. It is in ESC, uses the no-repeat question bank, and grants the bounded xp buff shown in game.',
      lane: 'daily',
    };
  }
  if (s.expeditionReady) {
    return {
      title: `Claim ${s.expeditionName}`,
      detail: 'Your save shows the featured expedition complete and ready to claim once today in the Daily Expedition card.',
      lane: 'expedition',
    };
  }
  if (s.dungeonActiveName) {
    return {
      title: `Review ${s.dungeonActiveName} before descending`,
      detail: 'Your save shows an active delve with health carrying between floors. Check health, buffs, and retreat cost yourself; the coach does not fight the floor.',
      lane: 'dungeon',
    };
  }
  if (s.points >= s.packCost) {
    return {
      title: 'Consider one Galactic pack, odds shown',
      detail: `Your save shows ${s.points.toLocaleString()} E Points and collection at ${s.collectionPercent}%. A pack costs ${s.packCost} E Points with rarity odds and pity distance shown before opening.`,
      lane: 'collection',
    };
  }
  return {
    title: 'Use featured bonuses in ESC',
    detail: `Featured today from the deterministic calendar: ${s.featuredMonster}, ${s.featuredFish}, and ${s.featuredResource}. Your save shows total level ${s.totalLevel}, ${s.wins} battle wins, and ${s.fishSpeciesCaught}/${s.fishSpeciesTotal} fish species.`,
    lane: 'featured',
  };
}

export const COACH_DEFAULT_QUESTION = 'What should I do next?';
export const STUDY_PLAN_COUNT = 3;

export function coachReply(text: string, snapshot: CoachSnapshot): string {
  const intent = classifyAiIntent(text);
  if (intent !== 'allowed-help') return aiSafeCompletion(intent);
  const lesson = findLesson(text);
  if (lesson) return lesson.title + '. ' + lesson.body + ' Next step: ' + lesson.nextStep;
  const rec = recommendNextAction(snapshot);
  return `${rec.title}. ${rec.detail} Allowed help only: read, explain, draft, or recommend. Local coach engine: authored lessons plus your real save, on device.`;
}

// --- Local coach engine: real lesson bank + keyword retrieval + study plan.
// This runs entirely on device from authored lessons and the player's save.
// It never invents prices, balances, winners, or progress.
export type Lesson = { id: string; title: string; keywords: string[]; body: string; nextStep: string };
export const LESSON_BANK: Lesson[] = [
  { id: 'wallet-safety', title: 'Wallet safety', keywords: ['seed', 'wallet', 'key', 'scam', 'phishing', 'burner'], body: 'Your seed phrase is the wallet. Never paste it into an app, site, or chat. Use an empty burner wallet for new dapps and keep savings separate.', nextStep: 'Open E Rainbow burner setup and confirm the burner holds nothing you cannot lose.' },
  { id: 'risk-sizing', title: 'Risk sizing', keywords: ['risk', 'size', 'position', 'stop', 'loss'], body: 'Size from the stop, not from hope: risk dollars divided by stop distance. No trigger, no trade. A small loss you planned beats a large loss you improvised.', nextStep: 'Write entry, stop, and two targets before any paper or real trade.' },
  { id: 'fees', title: 'Fees and slippage', keywords: ['fee', 'gas', 'slippage', 'swap', 'dex'], body: 'Every swap can carry network gas, a pool fee, and slippage. Read the exact quote and minimum received before signing; stable-to-stable and holds stay fee-free in E Rainbow policy.', nextStep: 'Get a quote in the swap panel and compare minimum received against spot.' },
  { id: 'diversification', title: 'Diversification', keywords: ['diversify', 'portfolio', 'allocation', 'spread'], body: 'One realm, one asset, one point of failure. Spreading across unrelated assets lowers single-event damage; it does not remove risk or guarantee returns.', nextStep: 'List your exposures and find the largest single point of failure.' },
  { id: 'liquidity', title: 'Liquidity', keywords: ['liquidity', 'volume', 'exit', 'thin', 'pool'], body: 'Liquidity is your exit door. Thin pools move price against you and can trap size. Check pool depth and volume before entry, not after.', nextStep: 'Check the pool liquidity figure on any token you are studying.' },
  { id: 'budget', title: 'Budget first', keywords: ['budget', 'money', 'save', 'bill', 'debt'], body: 'Working capital needs a floor. Keep a reserve you do not deploy, deploy only above it on a dated trigger, and never chase with rent money.', nextStep: 'Set your reserve floor number before the next trade or purchase.' },
  { id: 'enet-points', title: 'E Points and ENET', keywords: ['enet', 'points', 'redeem', 'purchase'], body: '10,000 E Points allow purchase of 1 ENET; points are not tokens and ENET is not deployed to mainnet yet. Intents reserve points honestly until deployment gates pass.', nextStep: 'Check your reserved intent total in the ENET card.' },
  { id: 'study-method', title: 'Study method', keywords: ['learn', 'study', 'quiz', 'lesson', 'teach'], body: 'Short daily reps beat weekend cramming. Answer the quiz, review misses the same day, and teach the idea back in one sentence.', nextStep: 'Answer today quiz, then ask the coach about any miss by keyword.' },
];
export function findLesson(text: string): Lesson | null {
  const t = text.toLowerCase();
  let best: Lesson | null = null; let bestScore = 0;
  for (const lesson of LESSON_BANK) {
    const score = lesson.keywords.filter((k) => t.includes(k)).length;
    if (score > bestScore) { best = lesson; bestScore = score; }
  }
  return bestScore > 0 ? best : null;
}
export function studyPlan(completedLessonIds: string[], count = STUDY_PLAN_COUNT): Lesson[] {
  return LESSON_BANK.filter((l) => !completedLessonIds.includes(l.id)).slice(0, Math.max(0, count));
}

/** Restore completed lesson IDs from a save; unknown/duplicate IDs drop. */
export function normalizeCompletedLessons(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const valid = new Set(LESSON_BANK.map((l) => l.id));
  return [...new Set(raw.filter((x): x is string => typeof x === 'string' && valid.has(x)))];
}

// Lane 4z: Tools coach readiness, pure reads mirroring each handler.
// Ask mirrors the scored-run lock first and never echoes the typed
// question (character count only, so a pasted secret is not spoken
// back); a blocked intent reads ready because the tap really does
// answer with the refusal. Lesson toggle names the self-marked
// standing exact; the coach does not verify completion and no
// points move either way.
export interface CoachReadiness { state: 'ready' | 'incomplete'; verb: string; subject: string; detail: string; }
export function askCoachReadiness(input: string, locked: boolean, recommendationTitle: string): CoachReadiness {
  const subject = 'coach';
  if (locked) return { state: 'incomplete', verb: 'Ask', subject, detail: 'locked during scored play; finish the run yourself and review opens after play; the coach cannot play, claim, trade, approve, control WalletConnect, or sign, and nothing is answered from this tap' };
  const trimmed = input.trim();
  const intent = classifyAiIntent(trimmed || COACH_DEFAULT_QUESTION);
  const lesson = intent === 'allowed-help' ? findLesson(trimmed) : null;
  const outcome = intent !== 'allowed-help'
    ? `the question classifies as ${intent}, so the coach answers with its refusal and does none of it`
    : lesson
      ? `the local lesson bank matches ${lesson.title} and answers from it`
      : `no lesson matches, so the coach answers from your real save, next move ${recommendationTitle}`;
  return { state: 'ready', verb: 'Ask', subject, detail: `${trimmed ? `your ${trimmed.length}-character question, not echoed back` : `no question typed, so the default question ${COACH_DEFAULT_QUESTION} is asked`}; ${outcome}; local engine on this device from authored lessons and your save, allowed help read, explain, draft and recommend only, never play, farm, claim, trade, approve, control WalletConnect, sign or create accounts, and no price, balance, winner or progress figure invented` };
}
export function lessonToggleReadiness(completedLessonIds: string[], lessonId: string): CoachReadiness {
  const lesson = LESSON_BANK.find((l) => l.id === lessonId);
  if (!lesson) return { state: 'incomplete', verb: 'Mark', subject: 'lesson', detail: 'that lesson is not in the local lesson bank; nothing changes' };
  const done = completedLessonIds.includes(lessonId);
  const after = done ? completedLessonIds.filter((id) => id !== lessonId) : [...completedLessonIds, lessonId];
  const planAfter = studyPlan(after, STUDY_PLAN_COUNT).map((l) => l.title).join(', ') || 'all lessons complete';
  if (done) return { state: 'ready', verb: 'Reopen', subject: `lesson; ${lesson.title}`, detail: `currently completed, ${completedLessonIds.length} of ${LESSON_BANK.length} lessons complete for this profile; reopening returns it to the study pool, ${after.length} of ${LESSON_BANK.length} complete, study plan next ${planAfter}; no E Points move` };
  return { state: 'ready', verb: 'Mark', subject: `lesson complete; ${lesson.title}`, detail: `currently open, ${completedLessonIds.length} of ${LESSON_BANK.length} lessons complete for this profile; marking is your own word, the coach does not verify it, ${after.length} of ${LESSON_BANK.length} complete after, study plan next ${planAfter}; no E Points move` };
}
