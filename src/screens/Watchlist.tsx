// Watchlist tab (Lane 4g): lazy-loaded from App.tsx; moved verbatim.
import React, { useMemo, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { createWatchlistProof, gradeWatchlistProof, watchlistPickReadiness, createProofGradeReadiness } from '../dapps';
import { WATCHLIST_PICKS, evaluateTrigger, pickSnapshotAgeLabel, pickSnapshotAgeSpokenLabel, watchlistBoardSummary, recordOutcome } from '../watchlist';
import { HubNavigate, hubNavigateReadiness } from '../navigation';
import { numberInputReadiness } from '../inputReadiness';
import { MarketPanel } from '../LivePanels';
import { MarketQuote } from '../liveData';
import { Card, Row, Btn, styles, GOLD, EMERALD, VIOLET, CYAN, MAGENTA, MUTED } from './shared';

export default function Watchlist(props: { onNavigate: HubNavigate; refreshKey: number }) {
  const [proofSymbol, setProofSymbol] = useState(WATCHLIST_PICKS[0]?.symbol ?? '');
  const [laterPrice, setLaterPrice] = useState('');
  const [highPrint, setHighPrint] = useState('');
  const [lowPrint, setLowPrint] = useState('');
  const [proofNote, setProofNote] = useState('Pick a board entry, create its timestamped proof record, then grade it against a later dated price you enter. Nothing here trades or signs.');
  const nowIso = new Date().toISOString();
  const board = watchlistBoardSummary(nowIso);
  const [liveQuotes, setLiveQuotes] = useState<MarketQuote[]>([]);
  const liveBySymbol = useMemo(() => new Map(liveQuotes.map((q) => [q.symbol, q])), [liveQuotes]);
  const pick = WATCHLIST_PICKS.find((x) => x.symbol === proofSymbol) ?? WATCHLIST_PICKS[0];
  const gradeProof = () => {
    if (!pick) return;
    const made = createWatchlistProof({ symbol: pick.symbol, chain: pick.chain, dex: pick.route, priceAtCall: pick.snapshotPrice, trigger: pick.trigger, stop: pick.stop, target1: pick.target1, target2: pick.target2, calledAt: pick.snapshotAtIso });
    if (!made.ok) { setProofNote(made.error); return; }
    const later = parseFloat(laterPrice);
    if (!Number.isFinite(later) || later <= 0) { setProofNote(`Proof ${made.proof.checksum} created for ${pick.symbol} at snapshot $${pick.snapshotPrice}. Enter a later dated price to grade it honestly.`); return; }
    const g = gradeWatchlistProof(made.proof, later);
    const outcome = recordOutcome(pick, parseFloat(highPrint) || later, parseFloat(lowPrint) || later);
    setProofNote(`Proof ${made.proof.checksum}; ${pick.symbol} graded ${g.outcome}, ${g.pctFromCall.toFixed(2)}% from call. Outcome record: ${outcome.outcome}${outcome.rMultiple === null ? ', no R score' : `, ${outcome.rMultiple.toFixed(2)}R`}. ${outcome.detail} ${made.proof.disclosure}`);
  };
  return (
    <View>
      <Text style={styles.hero}>WATCHLIST</Text>
      <Text style={styles.tagline}>Named markets, conditional plays, no blind bias.</Text>
      <MarketPanel title="LIVE MARKET; CORE BOARD + WATCHLIST NAMES" refreshKey={props.refreshKey} onQuotes={setLiveQuotes} />
      <Card title="THE BOARD; TRIGGER DISTANCE, DATED SNAPSHOT LEVELS" accent={CYAN} anchor="watchlist-board">
        <Row left="Snapshot" right={`${board.snapshotId}; printed ${board.updatedIso}`} color={CYAN} />
        <Row left="Age and staleness" right={`${board.ageLabel}; ${board.stale ? 'STALE, refresh before briefing use' : 'fresh'}`} color={board.stale ? MAGENTA : EMERALD} accessibilityLabel={`Age and staleness; snapshot ${board.ageSpokenLabel}; ${board.stale ? 'STALE, refresh before briefing use' : 'fresh'}`} />
        <Row left="Board fingerprint" right={board.fingerprint} color={GOLD} />
        <Text style={styles.note}>{board.disclosure}</Text>
        {WATCHLIST_PICKS.map((entry) => { const live = liveBySymbol.get(entry.symbol); const ev = evaluateTrigger(entry, live ? live.priceUsd : entry.snapshotPrice); const ageLabel = pickSnapshotAgeLabel(entry, nowIso); const note = `${live ? `Live $${live.priceUsd} (CoinGecko, print ${live.updatedIso}); distance measured on the live print. ` : 'No live print in hand; distance on the dated snapshot. '}Snapshot ${entry.snapshotPrice} printed ${entry.snapshotAtIso}, ${ageLabel} (${entry.source}). Trigger ${entry.triggerKind} ${entry.trigger}; stop ${entry.stop}; targets ${entry.target1} / ${entry.target2}; reward to risk ${ev.riskReward1.toFixed(2)} / ${ev.riskReward2.toFixed(2)}. ${ev.detail} Risk: ${entry.riskNote}`; return (
          <View key={entry.symbol} style={styles.block}>
            <Row left={`${entry.rank}. ${entry.symbol}; ${entry.chain} ${entry.route}`} right={`${ev.status}; ${ev.distanceToTriggerPct.toFixed(2)}% to trigger`} color={ev.status === 'triggered' ? EMERALD : CYAN} />
            <Text style={styles.note} accessibilityLabel={note.replace(ageLabel, pickSnapshotAgeSpokenLabel(entry, nowIso))}>{note}</Text>
          </View>
        ); })}
      </Card>
      <Card title="PROOF AND OUTCOME; GRADE THE CALL" accent={GOLD} anchor="proof-grader">
        <Text style={styles.note}>Timestamped conditional calls, graded honestly. A pick that never triggered scores no R, never a win. Enter only dated prints from a named source; the app invents no price.</Text>
        <View style={styles.btnRow}>{WATCHLIST_PICKS.map((entry) => <Btn key={entry.symbol} label={`${proofSymbol === entry.symbol ? '[x] ' : ''}${entry.symbol}`} accessibilityLabel={watchlistPickReadiness(entry, proofSymbol, nowIso, liveBySymbol.get(entry.symbol)?.priceUsd).label} color={proofSymbol === entry.symbol ? GOLD : MUTED} onPress={() => setProofSymbol(entry.symbol)} />)}</View>
        {(() => { const r = numberInputReadiness({ name: 'Later dated price for grading', value: laterPrice, parse: 'float', unit: 'dollars', minExclusive: 0, blankStanding: 'blank, the proof record is still created and grading waits for a later dated price, the app invents no price', validStanding: () => `grades the ${pick?.symbol ?? 'chosen'} proof against this dated print when you tap below`, commit: 'the Create proof and grade button below reads the full standing and does the creating and grading; typing alone creates, grades, trades and signs nothing', guidance: 'Type a later dated price from a named source; enter only dated prints, never a guess dressed as data.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={laterPrice} onChangeText={setLaterPrice} placeholder="Later dated price for grading" placeholderTextColor={MUTED} keyboardType="numeric" style={styles.saveInput} />; })()}
        {(() => { const r = numberInputReadiness({ name: 'Highest dated print since call (optional)', value: highPrint, parse: 'float', unit: 'dollars', blankState: 'ready', blankStanding: 'blank and optional, the outcome record falls back to the later dated price', validStanding: () => 'the outcome record reads this highest print when you tap below', commit: 'the Create proof and grade button below reads the full standing; typing alone creates, grades, trades and signs nothing', guidance: 'Type the highest dated print since the call, or leave it blank to fall back to the later price.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={highPrint} onChangeText={setHighPrint} placeholder="Highest dated print since call (optional)" placeholderTextColor={MUTED} keyboardType="numeric" style={styles.saveInput} />; })()}
        {(() => { const r = numberInputReadiness({ name: 'Lowest dated print since call (optional)', value: lowPrint, parse: 'float', unit: 'dollars', blankState: 'ready', blankStanding: 'blank and optional, the outcome record falls back to the later dated price', validStanding: () => 'the outcome record reads this lowest print when you tap below', commit: 'the Create proof and grade button below reads the full standing; typing alone creates, grades, trades and signs nothing', guidance: 'Type the lowest dated print since the call, or leave it blank to fall back to the later price.' }); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} value={lowPrint} onChangeText={setLowPrint} placeholder="Lowest dated print since call (optional)" placeholderTextColor={MUTED} keyboardType="numeric" style={styles.saveInput} />; })()}
        <Btn label="Create proof and grade" accessibilityLabel={createProofGradeReadiness(pick, laterPrice, highPrint, lowPrint, nowIso).label} color={GOLD} onPress={gradeProof} />
        <Text style={styles.note}>{proofNote}</Text>
      </Card>
      <Card title="DISCIPLINE" accent={GOLD}>
        <Text style={styles.line}>Education only; never a recommendation, never guaranteed profit.</Text>
        <Text style={styles.line}>No trigger, no trade.</Text>
        <Text style={styles.note}>AI investment insights, claimables radar, and the E Rainbow assistant live in E School.</Text>
        <Btn label="Open insights in E School" accessibilityLabel={hubNavigateReadiness('eschool-tools').label} color={VIOLET} onPress={() => props.onNavigate('E School', 'Tools')} />
      </Card>
    </View>
  );
}
