// AI investment-insight layer (Aerick Dec 30, 2026).
// Real local deterministic engine over dated watchlist + paper-book snapshots.
// It explains conditional setups; it is educational, not financial advice, and
// has no tool to trade, sign, play, claim, approve, or connect a wallet.
import { WATCHLIST_PICKS, WatchlistPick, dataAgeLabel, dataAgeSpokenLabel, evaluateTrigger, snapshotAgeLabel, snapshotAgeMinutes, snapshotAgeSpokenLabel, snapshotIsStale } from './watchlist';
import { aiPhaseOneInvariant, classifyAiIntent, aiSafeCompletion } from './aiGuardrails';

export const INVESTMENT_INSIGHT_DISCLOSURE =
  'Educational insight only, not financial advice and no guaranteed profit. Watchlist distance uses the live CoinGecko print when loaded and the dated snapshot otherwise; paper marks stay dated. No trigger, no trade. The AI cannot trade, sign, play, claim, approve allowances, or control WalletConnect; each user reviews and signs their own wallet actions.';

// Lane 4aa: single-source bounds; the reply, stale reads, score
// clamp and spoken ask label all price the same figures.
export const INVESTMENT_TOP_SETUP_COUNT = 3;
export const INVESTMENT_LIVE_STALE_MINUTES = 15;
export const INVESTMENT_PAPER_STALE_MINUTES = 120;
export const INVESTMENT_SCORE_MAX = 100;
export type LivePrice = { priceUsd: number; atIso: string; source: string };
export type LivePriceMap = Record<string, LivePrice>;

export type PaperPosition = {
  symbol: string; route: string; entry: number; current: number; currentAtIso: string; source: string;
  stop: number; target1: number; target2: number; remainingUsd: number; riskUsd: number;
  unrealizedUsd: number; profitLockPrice?: number; note: string;
};

// Paper book checkpoint Dec 30, 2026 2:03pm EST (19:01 UTC prints), journal
// ~/workspace/your_files/paper-book-widened-2026-12-30.md. Paper only.
export const PAPER_BOOK_SNAPSHOT = {
  asOfIso: '2026-12-30T19:01:00.000Z', equityUsd: 10.3723, realizedUsd: 6.0734,
  unrealizedUsd: -0.7011, openNotionalUsd: 7.9694, cashUsd: 2.4029,
  cashFloorUsd: 1.0372, workingCapitalUsd: 1.3657, totalOpenRiskUsd: 0.6293,
  positions: [
    { symbol: 'ZRO', route: 'Arbitrum Uniswap V3', entry: 0.564, current: 0.564, currentAtIso: '2026-12-30T19:01:00.000Z', source: 'Finnhub Dec 30 19:01 UTC', stop: 0.515, target1: 0.590, target2: 0.620, remainingUsd: 5.9694, riskUsd: 0.5186, unrealizedUsd: 0, profitLockPrice: 0.57528, note: 'Trigger break/hold 0.560 met; fragmented Arbitrum liquidity caution.' },
    { symbol: 'RAY', route: 'Solana Raydium/Jupiter', entry: 1.2831, current: 1.2451, currentAtIso: '2026-12-30T19:01:00.000Z', source: 'Finnhub Dec 30 19:01 UTC', stop: 1.205, target1: 1.360, target2: 1.450, remainingUsd: 0.50, riskUsd: 0.0161, unrealizedUsd: -0.1228, note: 'Legacy resized position; stop governs.' },
    { symbol: 'JitoSOL', route: 'Solana Jito (SOL print)', entry: 59.98, current: 58.70, currentAtIso: '2026-12-30T19:01:00.000Z', source: 'Finnhub SOL Dec 30 19:01 UTC', stop: 55, target1: 65, target2: 70, remainingUsd: 1.50, riskUsd: 0.0945, unrealizedUsd: -0.5783, note: 'Staking sleeve; yield not counted in unrealized.' },
  ] as PaperPosition[],
} as const;

export type InvestmentInsight = {
  symbol: string; kind: 'watchlist' | 'paper-position';
  stance: 'confirm-hold' | 'wait-for-trigger' | 'pullback-wait' | 'invalidated' | 'manage-open-paper';
  score: number; // transparent 0-100 setup quality, not a probability or recommendation
  distanceToTriggerPct: number | null;
  distanceToStopPct: number;
  rewardRisk1: number; rewardRisk2: number;
  invalidation: string; nextCheck: string; explanation: string;
  dataAtIso: string; dataAgeLabel: string; dataAgeSpokenLabel: string; source: string; stale: boolean;
};

const pct = (from: number, to: number) => ((to - from) / from) * 100;
const clamp = (n: number) => Math.max(0, Math.min(INVESTMENT_SCORE_MAX, Math.round(n)));

export function watchlistInsight(pick: WatchlistPick, nowIso: string, live?: LivePrice): InvestmentInsight {
  const currentPrice = live && Number.isFinite(live.priceUsd) && live.priceUsd > 0 ? live.priceUsd : pick.snapshotPrice;
  const ev = evaluateTrigger(pick, currentPrice);
  const liveAgeMin = live ? Math.max(0, Math.floor((Date.parse(nowIso) - Date.parse(live.atIso)) / 60000)) : null;
  const stale = live ? !Number.isFinite(liveAgeMin as number) || (liveAgeMin as number) > INVESTMENT_LIVE_STALE_MINUTES : snapshotIsStale(nowIso);
  // Score: reward/risk quality + proximity, penalized when stale/invalid.
  let score = 35 + Math.min(30, ev.riskReward1 * 12) + Math.min(15, ev.riskReward2 * 5);
  score -= Math.min(25, Math.abs(ev.distanceToTriggerPct) * 1.5);
  if (ev.status === 'triggered') score += 10;
  if (ev.status === 'invalid') score = 0;
  if (stale) score -= 20;
  const stance = ev.status === 'triggered' ? 'confirm-hold'
    : ev.status === 'pullback-waiting' ? 'pullback-wait'
    : ev.status === 'invalid' ? 'invalidated' : 'wait-for-trigger';
  return {
    symbol: pick.symbol, kind: 'watchlist', stance, score: clamp(score),
    distanceToTriggerPct: ev.distanceToTriggerPct,
    distanceToStopPct: pct(currentPrice, pick.stop),
    rewardRisk1: ev.riskReward1, rewardRisk2: ev.riskReward2,
    invalidation: `At or below stop $${pick.stop} the conditional thesis is invalidated; do not average down on this board.`,
    nextCheck: stale ? 'Refresh dated price/source first; snapshot is stale.'
      : ev.status === 'triggered' ? 'Confirm trigger holds on a fresh print; verify canonical contract, liquidity, fees and slippage yourself.'
      : `Wait for ${pick.triggerKind} $${pick.trigger}; no trigger, no trade.`,
    explanation: `${pick.symbol} ${pick.chain} via ${pick.route}: ${live ? 'live' : 'snapshot'} $${currentPrice}, trigger $${pick.trigger} (${ev.distanceToTriggerPct.toFixed(2)}% away), stop $${pick.stop}, targets $${pick.target1}/$${pick.target2}, reward-to-risk ${ev.riskReward1.toFixed(2)}/${ev.riskReward2.toFixed(2)}. ${ev.detail} Risk: ${pick.riskNote}`,
    dataAtIso: live ? live.atIso : pick.snapshotAtIso,
    dataAgeLabel: dataAgeLabel(live ? live.atIso : pick.snapshotAtIso, nowIso),
    dataAgeSpokenLabel: dataAgeSpokenLabel(live ? live.atIso : pick.snapshotAtIso, nowIso),
    source: live ? live.source : pick.source, stale,
  };
}

export function paperPositionInsight(p: PaperPosition, nowIso: string): InvestmentInsight {
  const ageMin = Math.max(0, Math.floor((Date.parse(nowIso) - Date.parse(p.currentAtIso)) / 60000));
  const stale = !Number.isFinite(ageMin) || ageMin > INVESTMENT_PAPER_STALE_MINUTES;
  const risk = p.entry - p.stop;
  const rr1 = risk > 0 ? (p.target1 - p.entry) / risk : 0;
  const rr2 = risk > 0 ? (p.target2 - p.entry) / risk : 0;
  const invalidated = p.current <= p.stop;
  let score = 55 + Math.min(20, rr1 * 8) + pct(p.entry, p.current) * 2;
  if (invalidated) score = 0;
  if (stale) score -= 20;
  return {
    symbol: p.symbol, kind: 'paper-position', stance: invalidated ? 'invalidated' : 'manage-open-paper',
    score: clamp(score), distanceToTriggerPct: p.profitLockPrice ? pct(p.current, p.profitLockPrice) : null,
    distanceToStopPct: pct(p.current, p.stop), rewardRisk1: rr1, rewardRisk2: rr2,
    invalidation: `Paper stop $${p.stop}; at or below it the paper thesis exits per journal rules.`,
    nextCheck: stale ? 'Refresh dated print before relying on this paper mark.'
      : p.profitLockPrice ? `Nearest rule: profit-lock $${p.profitLockPrice} (${pct(p.current, p.profitLockPrice).toFixed(2)}% away), then targets $${p.target1}/$${p.target2}.`
      : `Nearest rules: stop $${p.stop}, targets $${p.target1}/$${p.target2}.`,
    explanation: `${p.symbol} paper via ${p.route}: entry $${p.entry}, dated current $${p.current}, remaining $${p.remainingUsd.toFixed(2)} stated separately from unrealized $${p.unrealizedUsd.toFixed(4)}, risk $${p.riskUsd.toFixed(4)}. ${p.note}`,
    dataAtIso: p.currentAtIso, dataAgeLabel: dataAgeLabel(p.currentAtIso, nowIso),
    dataAgeSpokenLabel: dataAgeSpokenLabel(p.currentAtIso, nowIso), source: p.source, stale,
  };
}

export function investmentInsightBoard(nowIso: string, livePrices: LivePriceMap = {}) {
  const watchlist = WATCHLIST_PICKS.map((p) => watchlistInsight(p, nowIso, livePrices[p.symbol]))
    .sort((a, b) => b.score - a.score);
  const paper = PAPER_BOOK_SNAPSHOT.positions.map((p) => paperPositionInsight(p, nowIso));
  const nearest = [...watchlist].filter((i) => i.distanceToTriggerPct !== null)
    .sort((a, b) => Math.abs(a.distanceToTriggerPct as number) - Math.abs(b.distanceToTriggerPct as number))[0];
  return {
    generatedForIso: nowIso,
    watchlistAgeMinutes: snapshotAgeMinutes(nowIso),
    watchlistAgeLabel: snapshotAgeLabel(nowIso),
    watchlistAgeSpokenLabel: snapshotAgeSpokenLabel(nowIso),
    stale: watchlist.every((i) => i.stale),
    headline: nearest
      ? `Nearest conditional trigger: ${nearest.symbol} ${Math.abs(nearest.distanceToTriggerPct as number).toFixed(2)}% away (${nearest.stance}); highest setup score ${watchlist[0].symbol} ${watchlist[0].score}/100. Score is setup quality, not probability or advice.`
      : 'No conditional trigger available on supplied data.',
    watchlist, paper,
    paperBook: { asOfIso: PAPER_BOOK_SNAPSHOT.asOfIso, equityUsd: PAPER_BOOK_SNAPSHOT.equityUsd,
      realizedUsd: PAPER_BOOK_SNAPSHOT.realizedUsd, unrealizedUsd: PAPER_BOOK_SNAPSHOT.unrealizedUsd,
      workingCapitalUsd: PAPER_BOOK_SNAPSHOT.workingCapitalUsd, cashFloorUsd: PAPER_BOOK_SNAPSHOT.cashFloorUsd },
    guardrails: { ...aiPhaseOneInvariant(), canTrade: false, canSign: false, canPlay: false, canClaim: false },
    disclosure: INVESTMENT_INSIGHT_DISCLOSURE,
  } as const;
}

export function investmentInsightReply(question: string, nowIso: string, livePrices: LivePriceMap = {}): string {
  const intent = classifyAiIntent(question);
  if (intent !== 'allowed-help') return `${aiSafeCompletion(intent)} ${INVESTMENT_INSIGHT_DISCLOSURE}`;
  const board = investmentInsightBoard(nowIso, livePrices);
  const symbol = [...board.watchlist, ...board.paper]
    .find((i) => new RegExp(`\\b${i.symbol}\\b`, 'i').test(question));
  if (symbol) return `${symbol.explanation} Insight stance: ${symbol.stance}, score ${symbol.score}/100. Invalidation: ${symbol.invalidation} Next check: ${symbol.nextCheck} Data printed ${symbol.dataAtIso}, ${symbol.dataAgeLabel} (${symbol.source})${symbol.stale ? '; STALE, refresh first' : ''}. ${INVESTMENT_INSIGHT_DISCLOSURE}`;
  const top = board.watchlist.slice(0, INVESTMENT_TOP_SETUP_COUNT)
    .map((i) => `${i.symbol} ${i.stance} score ${i.score}, trigger ${(i.distanceToTriggerPct as number).toFixed(2)}% away, RR ${i.rewardRisk1.toFixed(2)}/${i.rewardRisk2.toFixed(2)}`)
    .join('; ');
  return `${board.headline} Top conditional setups: ${top}. Paper equity $${board.paperBook.equityUsd.toFixed(4)}, working capital $${board.paperBook.workingCapitalUsd.toFixed(4)} above $${board.paperBook.cashFloorUsd.toFixed(4)} floor, deployed only on a dated trigger. ${INVESTMENT_INSIGHT_DISCLOSURE}`;
}

// Lane 4aa: Tools investment-insights ask readiness, a pure read
// over the same board the card renders. The typed question is
// never echoed, character count only; a blocked intent reads
// ready because the tap really answers with the refusal, and a
// matched symbol speaks its canonical ticker, stance, score and
// data age exact before the tap.
export interface InvestmentReadiness { state: 'ready' | 'incomplete'; verb: string; subject: string; detail: string; }
export function askInvestmentInsightsReadiness(input: string, board: ReturnType<typeof investmentInsightBoard>, liveSymbolCount: number): InvestmentReadiness {
  const subject = 'investment insights';
  const trimmed = input.trim();
  const intent = classifyAiIntent(trimmed);
  const guard = 'educational only, not financial advice and no guaranteed profit; no trigger, no trade; the engine cannot trade, sign, play, claim, approve allowances, or control WalletConnect';
  if (intent !== 'allowed-help') return { state: 'ready', verb: 'Ask', subject, detail: `your ${trimmed.length}-character question, not echoed back, classifies as ${intent}, so the engine answers with its refusal and does none of it; ${guard}` };
  const symbol = [...board.watchlist, ...board.paper]
    .find((i) => new RegExp(`\\b${i.symbol}\\b`, 'i').test(trimmed));
  const liveLine = liveSymbolCount > 0
    ? `${liveSymbolCount} live CoinGecko print${liveSymbolCount === 1 ? '' : 's'} loaded for the watchlist rows`
    : 'no live print loaded, so watchlist distance reads the dated snapshot';
  if (symbol) return { state: 'ready', verb: 'Ask', subject, detail: `${trimmed ? `your ${trimmed.length}-character question, not echoed back, matches ${symbol.symbol}` : `no question typed, and the empty ask matches ${symbol.symbol}`}; stance ${symbol.stance}, score ${symbol.score} of ${INVESTMENT_SCORE_MAX} as setup quality, not probability or advice; data printed ${symbol.dataAtIso}, ${symbol.dataAgeSpokenLabel}, source ${symbol.source}${symbol.stale ? ', STALE, refresh first' : ''}; ${liveLine}; the answer names invalidation and the next check exact; ${guard}` };
  const top = board.watchlist.slice(0, INVESTMENT_TOP_SETUP_COUNT)
    .map((i) => `${i.symbol} ${i.stance} score ${i.score}`).join(', ');
  return { state: 'ready', verb: 'Ask', subject, detail: `${trimmed ? `your ${trimmed.length}-character question, not echoed back, names no board symbol, so the answer gives the top conditional setups` : 'no question typed, so the answer gives the top conditional setups'}: ${top}; watchlist snapshot ${board.watchlistAgeSpokenLabel}${board.stale ? ', every watchlist row STALE' : ''}; ${liveLine}; paper equity ${board.paperBook.equityUsd.toFixed(4)} dollars dated ${board.paperBook.asOfIso}, working capital ${board.paperBook.workingCapitalUsd.toFixed(4)} dollars above the ${board.paperBook.cashFloorUsd.toFixed(4)} dollar floor; ${guard}` };
}
