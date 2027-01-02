// Shared screen primitives (Lane 4g split, Jan 1 2027): colors, styles,
// Card/Row/Bar/Btn and the Surface Finder, moved verbatim out of App.tsx
// so each tab screen can lazy-load without duplicating them. Home stays
// eager in App.tsx; every other tab imports these through its chunk.
// Lane 4j: Card carries an optional scroll anchor (its surface id) and
// the Finder lands on the card itself, same tab included.
import React, { useContext, useMemo, useRef, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { GlowCard, GradientStrip, TextScaleContext } from '../design/components';
import { gradientForAccent, palette } from '../design/tokens';
import { HubNavigate, HubTab } from '../navigation';
import { SURFACE_SEARCH_RESULT_LIMIT, searchSurfaces, surfaceFinderSuggestions, surfaceResultAccessibilityLabel, surfaceSearchFieldReadiness, surfaceSearchStatusLine, surfaceSubmitAction, visibleSurfaceCatalog } from '../commandDeck';
import { Anchor } from '../scrollAnchors';

export { Anchor };

export const GOLD = palette.gold;
export const EMERALD = palette.emerald;
export const VIOLET = palette.violet;
export const CYAN = palette.cyan;
export const MAGENTA = palette.magenta;
export const MUTED = palette.muted;
const BG = palette.bg;
const CARD = palette.card;
const TEXT = palette.text;

// Settings file name shared by the shell and E School destructive-action
// confirmations; one constant so the two can never drift apart.
export const SETTINGS_FILE = 'e-network-settings.json';

export const EDITIONS = [
  { name: 'Morning Briefing', time: '8:00 AM ET', note: 'The day opens; the board is named before the noise.' },
  { name: 'Afternoon Briefing', time: '12:30 PM ET', note: 'Midday measure; triggers checked, patience kept.' },
  { name: 'Evening Briefing', time: '7:00 PM ET', note: 'The close is witnessed; the lesson is sealed.' },
  { name: 'After Hours Briefing', time: '11:00 PM ET', note: 'Night counsel; crypto never sleeps, neither does discipline.' },
];

export const STREAM_FACTS = [
  { label: 'Cadence', value: 'Standing stream; single publish, verified live before the next' },
  { label: 'Research root', value: 'Verified material banked before use; dated sources' },
  { label: 'Every post', value: 'One specific named subject, discussed' },
  { label: 'Every image', value: 'Vibrant, saturated, visually verified' },
];

export function Card(props: { title: string; accent: string; anchor?: string; children: React.ReactNode }) {
  const card = <GlowCard title={props.title} accent={props.accent}>{props.children}</GlowCard>;
  return props.anchor ? <Anchor id={props.anchor}>{card}</Anchor> : card;
}

export const Row = React.memo(function Row(props: { left: string; right: string; color?: string; accessibilityLabel?: string }) {
  const scale = useContext(TextScaleContext);
  return (
    <View style={styles.row} accessible={props.accessibilityLabel ? true : undefined} accessibilityLabel={props.accessibilityLabel}>
      <Text style={[styles.rowLeft, { fontSize: 15 * scale, lineHeight: 21 * scale }]}>{props.left}</Text>
      <Text style={[styles.rowRight, { color: props.color ?? GOLD, fontSize: 14 * scale, lineHeight: 19 * scale }]}>{props.right}</Text>
    </View>
  );
});

export const Bar = React.memo(function Bar(props: { pct: number; color?: string }) {
  const pct = Math.max(0, Math.min(100, props.pct));
  return (<View style={styles.barTrack} accessible accessibilityRole="progressbar" accessibilityLabel={`Progress ${Math.round(pct)} percent`} accessibilityValue={{ min: 0, max: 100, now: Math.round(pct) }}><View style={[styles.barFill, { width: `${pct}%` }]}><GradientStrip stops={gradientForAccent(props.color ?? GOLD)} height={10} /></View></View>);
});

// Lane 4ae: explicit state props close the label/state parity gap
// without touching visible labels. accessibilitySelected overrides
// the [x] prefix derivation for chosen options whose visible label
// carries no [x]; accessibilityChecked renders the switch role with
// an exact checked state for the More settings toggles. Callers
// pass the same boolean their spoken label reads, so state and
// speech can never drift apart.
export function Btn(props: { label: string; onPress: () => void; color?: string; accessibilityLabel?: string; accessibilityHint?: string; accessibilitySelected?: boolean; accessibilityChecked?: boolean }) {
  const scale = useContext(TextScaleContext);
  const [focused, setFocused] = useState(false);
  const isSwitch = props.accessibilityChecked !== undefined;
  const selected = props.accessibilitySelected ?? props.label.startsWith('[x] ');
  return (<Pressable onPress={props.onPress} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} hitSlop={4} accessibilityRole={isSwitch ? 'switch' : 'button'} accessibilityLabel={props.accessibilityLabel ?? props.label} accessibilityHint={props.accessibilityHint} accessibilityState={isSwitch ? { checked: props.accessibilityChecked } : { selected }} style={({ pressed }) => [styles.gameBtn, { borderColor: focused ? GOLD : props.color ?? GOLD, borderWidth: focused ? 3 : 1.5, opacity: pressed ? 0.72 : 1, transform: [{ scale: pressed ? 0.985 : 1 }] }]}><Text style={[styles.gameBtnText, { color: props.color ?? GOLD, fontSize: 14 * scale, lineHeight: 19 * scale }]}>{props.label}</Text></Pressable>);
}

// Visible catalog size is build-flag constant; count it once, not per
// Finder render (Lane 4j memo audit).
const SURFACE_COUNT = visibleSurfaceCatalog().length;

// Surface Finder: one search over every named surface in the app. Results
// navigate to the owning tab, lane and card anchor (Lane 4j) and state
// exactly where the surface lives; gated surfaces say their gate in the
// result, never after the tap. Same-tab results scroll, never strand.
export function SurfaceFinder(props: { onNavigate: HubNavigate; currentTab: HubTab }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<React.ElementRef<typeof TextInput>>(null);
  const results = useMemo(() => searchSurfaces(query, query.trim() ? SURFACE_SEARCH_RESULT_LIMIT : 0), [query]);
  // Lane 4n keyboard/focus: the keyboard never eats the landing.
  // Opening a result dismisses it first so the landed card is not
  // covered; Clear keeps focus in the field; the search return key
  // opens the top match (surfaceSubmitAction) instead of doing
  // nothing; the field border turns gold while focused.
  const open = (tab: HubTab, lane: Parameters<HubNavigate>[1], id: string) => {
    Keyboard.dismiss();
    inputRef.current?.blur();
    props.onNavigate(tab, lane, id);
  };
  const submit = () => {
    const action = surfaceSubmitAction(query, results);
    if (action.kind === 'open') open(action.entry.tab, action.entry.lane, action.entry.id);
    else { Keyboard.dismiss(); inputRef.current?.blur(); }
  };
  const clear = () => { setQuery(''); inputRef.current?.focus(); };
  // Lane 4o empty state: starter doors on an empty query, near-miss
  // plus starter terms on a no-match query; every chip is verified
  // to match, tapping fills the search and keeps the field focused.
  const suggestions = useMemo(() => surfaceFinderSuggestions(query), [query]);
  const suggest = (term: string) => { setQuery(term); inputRef.current?.focus(); };
  return (
    <Card title={`SURFACE FINDER; ${SURFACE_COUNT} SURFACES, ONE SEARCH`} accent={CYAN}>
      <Text style={styles.note}>Type a word; minions, quiz, wallet, save, boss, privacy. Every result names its tab and exact card before you tap, and the tap lands on that card. Pressing search opens the top match.</Text>
      {(() => { const r = surfaceSearchFieldReadiness(query, results.length, SURFACE_COUNT); return <TextInput ref={inputRef} accessibilityLabel={r.label} accessibilityHint={r.hint} accessibilityRole="search" autoCapitalize="none" autoCorrect={false} returnKeyType="search" blurOnSubmit={false} onSubmitEditing={submit} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} selectionColor={CYAN} value={query} onChangeText={setQuery} placeholder="Search surfaces; try minions, quiz, ENET, save" placeholderTextColor={MUTED} style={[styles.saveInput, { minHeight: 52, borderColor: focused ? GOLD : CYAN, borderWidth: focused ? 2.5 : 1.5 }]} />; })()}
      <Text style={styles.note} accessibilityLiveRegion="polite">{surfaceSearchStatusLine(query, results.length, SURFACE_COUNT)}{query.trim() && results.length === 0 ? ' The catalog covers games, dapps, wallet links, settings and privacy. Try a suggestion below; each one matches.' : !query.trim() ? ' Or tap a starter search below; each one matches.' : ''}</Text>
      {suggestions.length ? <View style={styles.btnRow}>{suggestions.map((term) => <Btn key={term} label={`Try ${term}`} color={CYAN} accessibilityLabel={`Search surfaces for ${term}`} accessibilityHint={`Fills the search with ${term} and shows the matching surfaces below.`} onPress={() => suggest(term)} />)}</View> : null}
      {query.trim() ? <Btn label="Clear search" color={MUTED} accessibilityLabel="Clear surface search" accessibilityHint="Clears the query and keeps the keyboard in the search field." onPress={clear} /> : null}
      {results.map((r) => (
        <View key={r.id} style={styles.block}>
          <Row left={r.name} right={r.lane ? `${r.tab} ${r.lane} lane` : r.tab === props.currentTab ? 'this tab' : r.tab} color={CYAN} />
          <Text style={styles.note}>{r.where}{r.gate ? `; gate: ${r.gate}` : ''}; deep link enetworkhub://surface/{r.id}</Text>
          <Btn label={r.tab === props.currentTab && !r.lane ? `Go to card; ${r.name}` : `Open ${r.tab}${r.lane ? ` ${r.lane} lane` : ''}; ${r.name}`} accessibilityLabel={surfaceResultAccessibilityLabel(r, props.currentTab)} color={CYAN} onPress={() => open(r.tab, r.lane, r.id)} />
        </View>
      ))}
    </Card>
  );
}

export const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },
  content: { padding: 20, paddingTop: 56, paddingBottom: 36 },
  hero: { color: palette.goldBright, fontSize: 38, fontWeight: '900', letterSpacing: 1.5, lineHeight: 42, textShadowColor: 'rgba(255,196,0,0.45)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 16 },
  tagline: { color: EMERALD, fontSize: 17, fontWeight: '700', lineHeight: 23, marginTop: 6 },
  sub: { color: MUTED, fontSize: 14, lineHeight: 20, marginTop: 4, marginBottom: 8 },
  card: { backgroundColor: CARD, borderWidth: 1.5, borderRadius: 20, padding: 16, marginTop: 16 },
  cardTitle: { fontSize: 13, fontWeight: '900', letterSpacing: 2.5, marginBottom: 12 },
  block: { marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: palette.line },
  rowLeft: { color: TEXT, fontSize: 15, fontWeight: '600', lineHeight: 21, flexShrink: 1, paddingRight: 12 },
  rowRight: { fontSize: 14, fontWeight: '800', flexShrink: 1, textAlign: 'right', paddingLeft: 12 },
  line: { color: TEXT, fontSize: 15, lineHeight: 22, paddingVertical: 3 },
  note: { color: MUTED, fontSize: 13, lineHeight: 19, marginTop: 4 },
  linkBtn: { backgroundColor: palette.cardRaised, borderWidth: 1, borderColor: palette.indigo, borderRadius: 14, padding: 14, minHeight: 52, justifyContent: 'center', marginBottom: 10, shadowColor: palette.cyan, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 5 },
  linkText: { color: CYAN, fontSize: 16, fontWeight: '800' },
  tabBar: { flexDirection: 'row', backgroundColor: palette.bgRaised, borderTopWidth: 1.5, borderTopColor: GOLD, paddingTop: 8, paddingHorizontal: 6, shadowColor: GOLD, shadowOffset: { width: 0, height: -3 }, shadowOpacity: 0.35, shadowRadius: 12, elevation: 10 },
  tabBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 48, paddingVertical: 8, borderRadius: 999, marginHorizontal: 2 },
  tabBtnActive: { backgroundColor: palette.cardRaised, borderWidth: 1, borderColor: GOLD, shadowColor: GOLD, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.6, shadowRadius: 10, elevation: 6 },
  tabText: { color: MUTED, fontSize: 12, fontWeight: '800', letterSpacing: 0.3 },
  tabActive: { color: GOLD },
  btnRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  gameBtn: { backgroundColor: palette.cardRaised, borderWidth: 1.5, borderRadius: 14, padding: 12, minHeight: 48, marginTop: 8, alignItems: 'center', justifyContent: 'center', shadowColor: palette.indigo, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.45, shadowRadius: 10, elevation: 5 },
  gameBtnText: { fontSize: 14, fontWeight: '800' },
  checkoutBtn: { backgroundColor: GOLD, borderRadius: 999, padding: 14, minHeight: 52, marginTop: 12, alignItems: 'center', justifyContent: 'center', shadowColor: GOLD, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.65, shadowRadius: 16, elevation: 8 },
  checkoutText: { color: palette.ink, fontSize: 15, fontWeight: '900', letterSpacing: 0.4 },
  barTrack: { height: 10, borderRadius: 5, backgroundColor: '#2A2145', marginVertical: 5, overflow: 'hidden' },
  barFill: { height: 10, borderRadius: 5, overflow: 'hidden' },
  saveCode: { color: CYAN, fontSize: 13, lineHeight: 18, marginTop: 8 },
  saveInput: { color: TEXT, backgroundColor: palette.bgRaised, borderWidth: 1.5, borderColor: CYAN, borderRadius: 14, padding: 12, marginTop: 12, minHeight: 72, textAlignVertical: 'top', fontSize: 13 },
});
