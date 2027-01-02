// E Network Hub shell (Lane 4g split, Jan 1 2027). Home is the first tab
// and stays eager for cold start; Ideas, Watchlist, E School, Rewards, Pro
// and More lazy-load on first open (React.lazy + Suspense), so the games,
// dapps, multiverse and commerce code behind them evaluates only when a
// tab is opened. Screen bodies moved verbatim to src/screens/; shared
// primitives live in src/screens/shared.tsx. Deep links still land on the
// same tabs; the Suspense fallback names itself and sends/signs nothing.
// Lane 4j: navigation can name a surface card; the shell lands tab,
// lane and game toggle, then scrollAnchors glides to the card itself
// and rings it gold (Lane 4k pulse; still outline on reduce motion).
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Dimensions, Linking, Platform, Pressable, RefreshControl, ScrollView, StatusBar as RNStatusBar, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { loadSave, loadNamedJson, writeNamedJson } from './src/storage';
import { HeroBanner, SectionHeader, Chip, TextScaleContext } from './src/design/components';
import { palette } from './src/design/tokens';
import { ESchoolGame, ESchoolLane, HubNavigate, HubTab } from './src/navigation';
import { HubSettings, normalizeSettings, toggleSetting, ONBOARDING_STEPS, onboardingProgress, completeOnboardingStep } from './src/publicReadiness';
import { commandDeck, deckUrgencyLabel, resolveHubLink, surfaceById } from './src/commandDeck';
import { REWARDS_VISIBLE, visibleTabs } from './src/buildFlags';
import { MarketPanel, NewsPanel } from './src/LivePanels';
import { Anchor, Btn, Card, Row, SurfaceFinder, styles, EDITIONS, STREAM_FACTS, GOLD, EMERALD, VIOLET, CYAN, MAGENTA, MUTED, SETTINGS_FILE } from './src/screens/shared';
import { AnchorRegistryProvider, useAnchorScroller } from './src/scrollAnchors';
import { resolveReduceMotion } from './src/anchors';
import { useOsReduceMotion } from './src/osAccessibility';

const IdeasScreen = React.lazy(() => import('./src/screens/Ideas'));
const WatchlistScreen = React.lazy(() => import('./src/screens/Watchlist'));
const ESchoolScreen = React.lazy(() => import('./src/screens/ESchool'));
const RewardsLazy = React.lazy(() => import('./src/RewardsScreen').then((m) => ({ default: m.RewardsScreen })));
const ProScreen = React.lazy(() => import('./src/screens/Pro'));
const MoreScreen = React.lazy(() => import('./src/screens/More'));

const HOME_SYMBOLS = ['BTC', 'ETH', 'SOL', 'HYPE', 'AAVE', 'KMNO', 'RAY'];
const HERO_NETWORK = require('./assets/hero-network.jpg');
const E_EMBLEM = require('./assets/icon.png');

// Bottom inset so the tab bar clears the Android system navigation bar
// (edge-to-edge draws the app behind the Home/Back buttons). Computed from
// screen-vs-window height minus the status bar, floored at 48dp, the height
// of the 3-button navigation bar, so tabs stay fully visible and touchable.
const BOTTOM_INSET =
  Platform.OS === 'android'
    ? Math.max(
        48,
        Dimensions.get('screen').height -
          Dimensions.get('window').height -
          (RNStatusBar.currentHeight ?? 0),
      )
    : 18;

// Rewards tab hidden unless EXPO_PUBLIC_REWARDS_VISIBLE=true (Play default).
const TABS: HubTab[] = visibleTabs(['Home', 'Ideas', 'Watchlist', 'E School', 'Rewards', 'Pro', 'More'] as const);

function useSettings(): [HubSettings, (next: HubSettings) => void] {
  const [settings, setSettings] = useState<HubSettings>(() => normalizeSettings(loadNamedJson(SETTINGS_FILE)));
  const update = useCallback((next: HubSettings) => { setSettings(next); writeNamedJson(SETTINGS_FILE, next); }, []);
  return [settings, update];
}

function Home(props: { onNavigate: HubNavigate; settings: HubSettings; setSettings: (next: HubSettings) => void; refreshKey: number }) {
  const settings = props.settings;
  const setSettings = props.setSettings;
  const ob = onboardingProgress(settings);
  const deck = useMemo(() => commandDeck(loadSave(), settings, new Date()), [settings, props.refreshKey]);
  return (
    <View>
      <HeroBanner image={HERO_NETWORK} emblem={E_EMBLEM} kicker="EST. IN PUBLIC; BUILT DAILY" title="THE E NETWORK" tagline="Attracting by becoming, not by chasing." sub="Midas touch, mastered instinct; calm, exact, quietly powerful. Free to play. No account. Progress stays on this device; ENET is not deployed and nothing here takes payment." />
      <SectionHeader label="LIVE BOARD; REAL DATA, DATED" accent={EMERALD} />
      <Anchor id="live-market"><MarketPanel symbols={HOME_SYMBOLS} refreshKey={props.refreshKey} /></Anchor>
      <Anchor id="live-news"><NewsPanel limit={6} refreshKey={props.refreshKey} /></Anchor>
      <SectionHeader label="COMMAND DECK; YOUR NEXT MOVES" accent={GOLD} />
      <Card title="COMMAND DECK; READ FROM YOUR REAL SAVE" accent={GOLD} anchor="command-deck">
        <Text style={styles.line}>{deck.headline}</Text>
        <Text style={styles.note}>{deck.waiting > 0 ? `${deck.waiting} move${deck.waiting === 1 ? '' : 's'} waiting now; ranked smooth, top first.` : 'Nothing urgent waiting; the loop is calm.'} Read from your save on this device; pull down to re-read.</Text>
        {deck.points !== null ? <Row left="E Points on this device" right={`${deck.points.toLocaleString()}${deck.streak > 0 ? `; login streak ${deck.streak}` : ''}`} color={GOLD} /> : <Row left="Save on this device" right="none yet; fresh start ready" color={EMERALD} />}
        {deck.actions.map((a) => (
          <View key={a.id} style={styles.block}>
            <Row left={a.title} right={`${deckUrgencyLabel(a.urgency)}; ${a.tab}${a.lane ? ` ${a.lane} lane` : ''}`} color={a.urgency >= 90 ? GOLD : CYAN} />
            <Text style={styles.note}>{a.detail}</Text>
            <Btn label={`Go; ${a.title}`} color={a.urgency >= 90 ? GOLD : CYAN} onPress={() => props.onNavigate(a.tab, a.lane, a.surfaceId)} />
          </View>
        ))}
        {deck.totalActions > deck.actions.length ? <Text style={styles.note}>Plus {deck.totalActions - deck.actions.length} more ranked move{deck.totalActions - deck.actions.length === 1 ? '' : 's'} below the top five; clear the top and the next surfaces.</Text> : null}
        <Text style={styles.note}>The deck only reads your on-device save and ranks what is waiting; it never claims, trades, signs, or grants anything itself.</Text>
      </Card>
      <SurfaceFinder onNavigate={props.onNavigate} currentTab="Home" />
      <SectionHeader label="EVERY DOOR, REACHABLE" accent={MAGENTA} />
      <Card title="START HERE; EVERY SURFACE ONE TAP AWAY" accent={MAGENTA}>
        <Text style={styles.line}>Games, dapps, profiles, save export, E Rainbow links, coach, claimables, quests and the vault companion live in E School. The dated conditional board lives in Watchlist. Catalog, cart and order records live in Pro. Channels and app links live in More.</Text>
        <View style={styles.btnRow}>
          <Btn label="E School; games and dapps" color={EMERALD} onPress={() => props.onNavigate('E School')} />
          <Btn label="Watchlist; dated board" color={CYAN} onPress={() => props.onNavigate('Watchlist')} />
        </View>
        <View style={styles.btnRow}>
          <Btn label="Ideas; the stream" color={VIOLET} onPress={() => props.onNavigate('Ideas')} />
          <Btn label="Pro; catalog and cart" color={GOLD} onPress={() => props.onNavigate('Pro')} />
          <Btn label="More; channels and links" color={MAGENTA} onPress={() => props.onNavigate('More')} />
        </View>
        <Chip label="Deep links: enetworkhub://e-school/world, enetworkhub://surface/minions, enetworkhub://watchlist, enetworkhub://pro" accent={CYAN} />
      </Card>
      {settings.showOnboarding && !ob.complete ? (
        <Card title={`FIRST STEPS; ${ob.done} OF ${ob.total} DONE`} accent={EMERALD} anchor="first-steps">
          <Text style={styles.note}>New here; five short doors into the multiverse. Tap a step when you have done it; no reward is granted for the checklist itself, the games pay their own bounded rewards.</Text>
          {ONBOARDING_STEPS.map((step) => {
            const doneStep = settings.onboardingDone.includes(step.id);
            return (
              <View key={step.id} style={styles.block}>
                <Row left={`${doneStep ? '[done] ' : ''}${step.title}`} right={step.where} color={doneStep ? EMERALD : GOLD} />
                <Text style={styles.note}>{step.why}</Text>
                {!doneStep ? <Btn label={`Mark done; ${step.title}`} color={EMERALD} onPress={() => setSettings(completeOnboardingStep(settings, step.id))} /> : null}
              </View>
            );
          })}
          <Btn label="Open E School and start" color={GOLD} onPress={() => props.onNavigate('E School')} />
          <Btn label="Hide first steps" color={MUTED} onPress={() => setSettings(toggleSetting(settings, 'showOnboarding'))} />
        </Card>
      ) : null}
      <Card title="DAILY BRIEFINGS" accent={GOLD} anchor="briefings">
        {EDITIONS.map((e) => (
          <View key={e.name} style={styles.block}>
            <Row left={e.name} right={e.time} />
            <Text style={styles.note}>{e.note}</Text>
          </View>
        ))}
        <Text style={styles.note}>Briefings publish on Aerick Facebook profile and Discord; live headlines and prices ride the panels above, dated and sourced. Open the profile from More.</Text>
      </Card>
      <Card title="THE STREAM" accent={EMERALD}>
        {STREAM_FACTS.map((f) => (
          <Row key={f.label} left={f.label} right={f.value} />
        ))}
        <Text style={styles.note}>Published under Aerick standing permission of December 20, 2026; ideas post as they are made, one single publish at a time, verified live before the next.</Text>
      </Card>
    </View>
  );
}

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <View style={styles.root}>
        <View style={styles.content}>
          <Text style={styles.hero}>THE E NETWORK</Text>
          <Text style={styles.tagline}>Something on this screen failed to render.</Text>
          <Text style={styles.line}>Your save stays on this device and a rotating backup is kept before every overwrite. Restart the app; if it repeats, export your save code from E School after restart and report the screen name to mediaetcetera6@gmail.com.</Text>
          <Btn label="Try again" color={GOLD} onPress={() => this.setState({ failed: false })} />
        </View>
      </View>
    );
  }
}

export default function App() {
  const [tab, setTab] = useState<HubTab>('Home');
  const [laneRequest, setLaneRequest] = useState<{ lane: ESchoolLane; game?: ESchoolGame; nonce: number } | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [pulling, setPulling] = useState(false);
  const [settings, setSettings] = useSettings();
  const scrollRef = useRef<any>(null);
  const scrollYRef = useRef(0);
  // Lane 4l: in-app switch OR system reduce-motion flag stills landings.
  const osReduceMotion = useOsReduceMotion();
  const anchors = useAnchorScroller({ scrollRef, scrollYRef, reduceMotion: resolveReduceMotion(settings.reduceMotion, osReduceMotion).effective });
  const anchorPendingRef = useRef(false);
  const navigate: HubNavigate = useCallback((next, lane, surfaceId) => {
    setTab(next);
    const game = surfaceId ? surfaceById(surfaceId)?.game : undefined;
    if (lane || game) setLaneRequest({ lane: lane ?? 'Play', game, nonce: Date.now() + Math.random() });
    if (surfaceId) {
      // Land on the card, not the tab top; the scroller retries while
      // the lazy screen, lane and game toggle mount and lay out.
      anchorPendingRef.current = true;
      anchors.requestScroll(surfaceId);
    } else {
      anchorPendingRef.current = false;
      anchors.cancelScroll();
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    }
  }, [anchors.requestScroll, anchors.cancelScroll]);
  // Tab-bar taps land at the top and cancel any pending card landing;
  // navigate() with a surface suppresses this reset for its own tab.
  const firstTabRef = useRef(true);
  useEffect(() => {
    if (firstTabRef.current) { firstTabRef.current = false; return; }
    if (!anchorPendingRef.current) scrollRef.current?.scrollTo({ y: 0, animated: false });
    anchorPendingRef.current = false;
  }, [tab]);
  useEffect(() => {
    let alive = true;
    Linking.getInitialURL().then((url) => { const target = url ? resolveHubLink(url) : null; if (alive && target) navigate(target.tab, target.lane, target.surfaceId); }).catch(() => undefined);
    const sub = Linking.addEventListener('url', (event) => { const target = resolveHubLink(event.url); if (target) navigate(target.tab, target.lane, target.surfaceId); });
    return () => { alive = false; sub.remove(); };
  }, [navigate]);
  return (
    <ErrorBoundary>
    <TextScaleContext.Provider value={settings.largeText ? 1.18 : 1}>
    <AnchorRegistryProvider value={anchors}>
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView ref={scrollRef} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" onScroll={(e) => { scrollYRef.current = e.nativeEvent.contentOffset.y; }} scrollEventThrottle={64} contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={pulling} tintColor={GOLD} colors={[GOLD, EMERALD, CYAN]} progressBackgroundColor={palette.cardRaised} onRefresh={() => { setPulling(true); setRefreshKey((k) => k + 1); setTimeout(() => setPulling(false), 900); }} />}>
        <React.Suspense fallback={<Text style={styles.note}>Loading this tab; one moment, nothing is sent or signed.</Text>}>
        {tab === 'Home' && <Home onNavigate={navigate} settings={settings} setSettings={setSettings} refreshKey={refreshKey} />}
        {tab === 'Ideas' && <IdeasScreen onNavigate={navigate} refreshKey={refreshKey} />}
        {tab === 'Watchlist' && <WatchlistScreen onNavigate={navigate} refreshKey={refreshKey} />}
        {tab === 'E School' && <ESchoolScreen onNavigate={navigate} refreshKey={refreshKey} laneRequest={laneRequest} />}
        {tab === 'Rewards' && REWARDS_VISIBLE && <RewardsLazy />}
        {tab === 'Pro' && <ProScreen />}
        {tab === 'More' && <MoreScreen onNavigate={navigate} settings={settings} setSettings={setSettings} osReduceMotion={osReduceMotion} />}
        </React.Suspense>
      </ScrollView>
      <View accessibilityRole="tablist" style={[styles.tabBar, { paddingBottom: BOTTOM_INSET }]}>
        {TABS.map((t) => (
          <Pressable key={t} onPress={() => { anchors.cancelScroll(); anchorPendingRef.current = false; setTab(t); scrollRef.current?.scrollTo({ y: 0, animated: false }); }} accessibilityRole="tab" accessibilityState={{ selected: tab === t }} accessibilityLabel={t} style={[styles.tabBtn, tab === t && styles.tabBtnActive]}>
            <Text style={[styles.tabText, tab === t && styles.tabActive]}>{t}</Text>
          </Pressable>
        ))}
      </View>
    </View>
    </AnchorRegistryProvider>
    </TextScaleContext.Provider>
    </ErrorBoundary>
  );
}
