// Live market + news panels (Jan 1, 2027 fix; hardened same day).
// Refresh on open, on an interval while mounted, and by the Refresh
// button; pull-to-refresh at the root scroll view bumps refreshKey.
// Failed refresh keeps last real data labelled stale with its
// timestamp; no data at all shows an honest error. Hardening: the
// last-good market board and last-good headlines persist on-device
// and restore as STALE (never live), 429s back off exponentially honoring Retry-After
// (manual taps respect the cooldown too), panels share one in-flight
// request so Home + Watchlist never double-hit CoinGecko, and the
// CoinGecko / news-source attribution line rides every state.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { GlowCard, GradientStrip, LiveBadge, Sparkline, EmptyState } from './design/components';
import { palette, gradients, radius, space, type } from './design/tokens';
import {
  LiveState, MarketQuote, NewsItem, MARKET_SOURCE, MARKET_REFRESH_MS, MARKET_STALE_MS,
  MARKET_ATTRIBUTION, NEWS_ATTRIBUTION, NEWS_REFRESH_MS, NEWS_STALE_MS,
  LAST_GOOD_BOARD_FILE, LAST_GOOD_MAX_AGE_MS, LAST_GOOD_NEWS_FILE, LAST_GOOD_NEWS_MAX_AGE_MS, applyFetchResult, backoffDelayMs, failureInfo,
  fetchMarket, fetchNews, formatPriceUsd, formatChange, liveQuotesOnly, liveStateTitle, liveStatusLabel,
  liveLoading, parseLastGoodBoard, parseLastGoodNews, restoredBoardState, restoredNewsState,
  newsStoryReadiness, refreshReadiness, serializeLastGoodBoard, serializeLastGoodNews, sparklineBars, timeAgo, timeAgoSpoken,
} from './liveData';
import { loadNamedJson, writeNamedJson } from './storage';

interface Loaded<T> { data: T; fetchedAtMs: number }

// One shared request per board across every mounted panel, plus a
// short success cache stamped with its true fetch time so a second
// panel mounting seconds later reuses the print without relabelling
// it fresher than it is.
function sharedLoader<T>(fetchFn: () => Promise<T>, cacheMs: number): () => Promise<Loaded<T>> {
  let inFlight: Promise<Loaded<T>> | null = null;
  let cache: Loaded<T> | null = null;
  return () => {
    if (cache && Date.now() - cache.fetchedAtMs < cacheMs) return Promise.resolve(cache);
    if (inFlight) return inFlight;
    inFlight = fetchFn()
      .then((data) => { cache = { data, fetchedAtMs: Date.now() }; return cache; })
      .finally(() => { inFlight = null; });
    return inFlight;
  };
}
const loadMarketShared = sharedLoader(() => fetchMarket(), 45_000);
const loadNewsShared = sharedLoader(() => fetchNews(), 120_000);

interface UseLiveOpts<T> {
  initial?: LiveState<T>;
  initialCooldownUntilMs?: number | null;
  onData?: (data: T, fetchedAtMs: number) => void;
  onFailure?: (info: { status: number | null; cooldownUntilMs: number }) => void;
}

function useLive<T>(loader: () => Promise<Loaded<T>>, refreshMs: number, refreshKey: number, opts: UseLiveOpts<T> = {}) {
  const [state, setState] = useState<LiveState<T>>(() => opts.initial ?? liveLoading<T>());
  const [now, setNow] = useState(() => Date.now());
  const [cooldownUntilMs, setCooldownUntilMs] = useState<number | null>(opts.initialCooldownUntilMs ?? null);
  const busy = useRef(false);
  const failures = useRef(0);
  const delayRef = useRef(refreshMs);
  const lastAttemptRef = useRef(0);
  const cooldownRef = useRef<number | null>(opts.initialCooldownUntilMs ?? null);
  const optsRef = useRef(opts);
  optsRef.current = opts;
  const load = useCallback(async () => {
    if (busy.current) return;
    // Cooldown is a hard gate, manual taps included: poking a 429
    // only stretches the lockout. The badge counts it down instead.
    if (cooldownRef.current !== null && Date.now() < cooldownRef.current) { setNow(Date.now()); return; }
    busy.current = true;
    lastAttemptRef.current = Date.now();
    try {
      const { data, fetchedAtMs } = await loader();
      failures.current = 0;
      delayRef.current = refreshMs;
      cooldownRef.current = null;
      setCooldownUntilMs(null);
      setState((prev) => applyFetchResult(prev, { ok: true, data }, fetchedAtMs));
      optsRef.current.onData?.(data, fetchedAtMs);
    } catch (e) {
      const info = failureInfo(e);
      failures.current += 1;
      const delay = backoffDelayMs(failures.current, info.status, info.retryAfterMs, Math.random());
      delayRef.current = delay;
      const until = Date.now() + delay;
      cooldownRef.current = until;
      setCooldownUntilMs(until);
      setState((prev) => applyFetchResult(prev, { ok: false, error: info.message }, Date.now()));
      optsRef.current.onFailure?.({ status: info.status, cooldownUntilMs: until });
    } finally {
      busy.current = false;
      setNow(Date.now());
    }
  }, [loader, refreshMs]);
  useEffect(() => { load(); }, [load, refreshKey]);
  useEffect(() => {
    // 5s checker against the current delay: normal cadence, or the
    // backoff delay after a failure, whichever is in force.
    const id = setInterval(() => {
      setNow(Date.now());
      if (!busy.current && Date.now() - lastAttemptRef.current >= delayRef.current) load();
    }, 5_000);
    return () => clearInterval(id);
  }, [load]);
  return { state, now, reload: load, cooldownUntilMs };
}

// Badge wording lives in liveData.liveStatusLabel (Lane 4m): pure,
// test-locked, and never calls a rate limit offline.

const RefreshBtn = React.memo(function RefreshBtn(props: { label: string; kind: 'market' | 'news'; status: LiveState<unknown>['status']; fetchedAtMs: number | null; onPress: () => void; cooldownUntilMs?: number | null; now?: number }) {
  const cooling = props.cooldownUntilMs != null && props.now != null && props.cooldownUntilMs > props.now;
  const readiness = refreshReadiness(props.kind, props.cooldownUntilMs ?? null, props.now ?? Date.now(), { status: props.status, fetchedAtMs: props.fetchedAtMs });
  return (
    <Pressable onPress={props.onPress} disabled={cooling} accessibilityRole="button"
      accessibilityLabel={readiness.label}
      accessibilityState={{ disabled: cooling }}
      style={({ pressed }) => [s.refreshBtn, { opacity: cooling ? 0.5 : pressed ? 0.72 : 1 }]}>
      <GradientStrip stops={gradients.sovereign} height={3} style={s.refreshCrown} />
      <Text style={s.refreshText}>{props.label}</Text>
    </Pressable>
  );
});

// Lane 4j memo audit: useLive ticks `now` every 5s for the badge and
// cooldown countdown, which re-rendered every quote card and recomputed
// every sparkline. Quote cards now memo on the quote object plus a
// minute bucket (timeAgo speaks in minutes), so the 5s tick touches
// only the badge and refresh button.
const QuoteCard = React.memo(function QuoteCard(props: { q: MarketQuote; nowMinute: number }) {
  const q = props.q;
  const now = props.nowMinute * 60000;
  const bars = useMemo(() => sparklineBars(q.sparkline7d), [q.sparkline7d]);
  const up = (q.change24hPct ?? 0) >= 0;
  const accent = up ? palette.emerald : palette.magenta;
  return (
    <View key={q.id} accessible accessibilityLabel={`${q.symbol}, ${q.name}, ${formatPriceUsd(q.priceUsd)}, ${q.change24hPct === null ? '24 hour change unavailable' : `${q.change24hPct >= 0 ? 'up' : 'down'} ${Math.abs(q.change24hPct).toFixed(2)} percent in 24 hours`}; 24 hour range ${q.low24h !== null ? formatPriceUsd(q.low24h) : 'unavailable'} to ${q.high24h !== null ? formatPriceUsd(q.high24h) : 'unavailable'}${q.updatedIso ? `; source print ${timeAgoSpoken(q.updatedIso, now)}` : ''}`} style={[s.quoteCard, { borderColor: accent }]}>
      <View style={s.quoteHead}>
        <View style={s.quoteName}>
          <Text style={s.symbol}>{q.symbol}</Text>
          <Text style={s.name}>{q.name}</Text>
        </View>
        <View style={s.quotePrice}>
          <Text style={s.price}>{formatPriceUsd(q.priceUsd)}</Text>
          <Text style={[s.change, { color: accent }]}>{formatChange(q.change24hPct)}</Text>
        </View>
      </View>
      <Sparkline bars={bars} up={up} />
      <Text style={s.meta}>
        7d sparkline; 24h range {q.low24h !== null ? formatPriceUsd(q.low24h) : 'n/a'} to {q.high24h !== null ? formatPriceUsd(q.high24h) : 'n/a'}
        {q.updatedIso ? `; source print ${timeAgo(q.updatedIso, now)}` : ''}
      </Text>
    </View>
  );
});

export function MarketPanel(props: { symbols?: string[]; title?: string; refreshKey?: number; onQuotes?: (q: MarketQuote[]) => void }) {
  // Cold start: restore the last-good board as STALE with its real
  // timestamp (and any unexpired 429 cooldown) while the first fetch
  // runs; offline, that dated board is the honest floor.
  const restored = useMemo(() => parseLastGoodBoard(loadNamedJson(LAST_GOOD_BOARD_FILE), Date.now()), []);
  const lastGoodRef = useRef(restored);
  const { state, now, reload, cooldownUntilMs } = useLive<MarketQuote[]>(loadMarketShared, MARKET_REFRESH_MS, props.refreshKey ?? 0, {
    initial: restored ? restoredBoardState(restored) : undefined,
    initialCooldownUntilMs: restored?.cooldownUntilMs ?? null,
    onData: (quotes, fetchedAtMs) => {
      lastGoodRef.current = { quotes, fetchedAtMs, cooldownUntilMs: null };
      writeNamedJson(LAST_GOOD_BOARD_FILE, serializeLastGoodBoard(quotes, fetchedAtMs));
    },
    onFailure: ({ cooldownUntilMs: until }) => {
      const last = lastGoodRef.current;
      if (last) writeNamedJson(LAST_GOOD_BOARD_FILE, serializeLastGoodBoard(last.quotes, last.fetchedAtMs, until));
    },
  });
  const badge = liveStatusLabel(state, now, MARKET_STALE_MS, MARKET_SOURCE, cooldownUntilMs);
  const onQuotes = props.onQuotes;
  // Lane 4m: downstream distance/insight math receives quotes only
  // while they are live. Stale or restored data clears the hand-off
  // instead of travelling as a live print; consumers fall back to
  // their dated snapshot, labelled as such.
  useEffect(() => {
    if (onQuotes) onQuotes(liveQuotesOnly(state, Date.now(), MARKET_STALE_MS) ?? []);
  }, [state, badge.status, onQuotes]);
  const symbols = props.symbols;
  const quotes = useMemo(
    () => (state.data ?? []).filter((q) => !symbols || symbols.includes(q.symbol)),
    [state.data, symbols],
  );
  const nowMinute = Math.floor(now / 60000);
  return (
    <GlowCard title={liveStateTitle(props.title ?? 'LIVE MARKET; COINGECKO BOARD', badge.status)} accent={palette.emerald}>
      <LiveBadge status={badge.status} label={badge.label} accessibilityLabel={badge.spokenLabel} />
      {state.status === 'loading' ? (
        <EmptyState title="Connecting to the live board" detail="Fetching real prices from CoinGecko. Nothing is shown until real data lands; no placeholder prices." accent={palette.cyan} announce />
      ) : state.status === 'error' || !quotes.length ? (
        <EmptyState title="Market data unreachable" detail={`${state.error ?? 'No quotes returned'}. No price is invented while the source is unreachable; refresh retries on the badge countdown.`} accent={palette.magenta} announce />
      ) : quotes.map((q) => <QuoteCard key={q.id} q={q} nowMinute={nowMinute} />)}
      <Text style={s.note}>Real prices refresh every {MARKET_REFRESH_MS / 1000} seconds; a rate limit or failure backs off with the retry countdown on the badge, and taps wait out that countdown too. The last-good board is saved on this device and restores labelled stale, never live, until a fresh fetch lands; a saved board older than {LAST_GOOD_MAX_AGE_MS / 86400000} days is dropped, not dressed as current.</Text>
      <Text style={s.attribution}>{MARKET_ATTRIBUTION}</Text>
      <RefreshBtn label="Refresh live prices now" kind="market" status={state.status} fetchedAtMs={state.fetchedAtMs} onPress={reload} cooldownUntilMs={cooldownUntilMs} now={now} />
    </GlowCard>
  );
}

const NewsRow = React.memo(function NewsRow(props: {
  item: NewsItem; lead: boolean; nowMinute: number; onOpen: (item: NewsItem) => void;
}) {
  const item = props.item;
  const i = props.lead ? 0 : 1;
  const now = props.nowMinute * 60000;
  return (
      <Pressable key={item.link} accessibilityRole="link"
        accessibilityLabel={newsStoryReadiness(item, now).label}
        onPress={() => props.onOpen(item)}
        style={({ pressed }) => [s.newsCard, i === 0 && s.newsLead, { opacity: pressed ? 0.78 : 1 }]}>
        <GradientStrip stops={i === 0 ? gradients.sovereign : gradients.aurora} height={3} style={s.newsCrown} />
        <Text style={s.newsMeta}>{item.source.toUpperCase()}; {timeAgo(item.publishedIso, now)}</Text>
        <Text style={i === 0 ? s.newsTitleLead : s.newsTitle}>{item.title}</Text>
        {item.summary ? <Text style={s.newsSummary} numberOfLines={2}>{item.summary}</Text> : null}
      </Pressable>
  );
});

export function NewsPanel(props: { limit?: number; title?: string; refreshKey?: number }) {
  // Cold start: restore last-good headlines as STALE with their real
  // fetch time (and any unexpired cooldown) while the first fetch
  // runs; offline, that dated wire is the honest floor.
  const restored = useMemo(() => parseLastGoodNews(loadNamedJson(LAST_GOOD_NEWS_FILE), Date.now()), []);
  const lastGoodRef = useRef(restored);
  const { state, now, reload, cooldownUntilMs } = useLive<NewsItem[]>(loadNewsShared, NEWS_REFRESH_MS, props.refreshKey ?? 0, {
    initial: restored ? restoredNewsState(restored) : undefined,
    initialCooldownUntilMs: restored?.cooldownUntilMs ?? null,
    onData: (items, fetchedAtMs) => {
      lastGoodRef.current = { items, fetchedAtMs, cooldownUntilMs: null };
      writeNamedJson(LAST_GOOD_NEWS_FILE, serializeLastGoodNews(items, fetchedAtMs));
    },
    onFailure: ({ cooldownUntilMs: until }) => {
      const last = lastGoodRef.current;
      if (last) writeNamedJson(LAST_GOOD_NEWS_FILE, serializeLastGoodNews(last.items, last.fetchedAtMs, until));
    },
  });
  const [linkNote, setLinkNote] = useState('');
  const badge = liveStatusLabel(state, now, NEWS_STALE_MS, 'CoinDesk, Cointelegraph, Decrypt, BBC', cooldownUntilMs);
  const limit = props.limit ?? 8;
  const items = useMemo(() => (state.data ?? []).slice(0, limit), [state.data, limit]);
  const nowMinute = Math.floor(now / 60000);
  const openStory = useCallback((item: NewsItem) => {
    Linking.openURL(item.link).catch(() => setLinkNote(`That story did not open on this device; the address is ${item.link}.`));
  }, []);
  return (
    <GlowCard title={liveStateTitle(props.title ?? 'LIVE NEWS; DATED WIRES', badge.status)} accent={palette.cyan}>
      <LiveBadge status={badge.status} label={badge.label} accessibilityLabel={badge.spokenLabel} />
      {state.status === 'loading' ? (
        <EmptyState title="Pulling the wires" detail="Fetching dated headlines from CoinDesk, Cointelegraph, Decrypt and BBC Business. No filler headlines while it loads." accent={palette.cyan} announce />
      ) : state.status === 'error' || !items.length ? (
        <EmptyState title="News wires unreachable" detail={`${state.error ?? 'No headlines returned'}. No headline is invented while the wires are unreachable; refresh retries on the badge countdown.`} accent={palette.magenta} announce />
      ) : items.map((item, i) => <NewsRow key={item.link} item={item} lead={i === 0} nowMinute={nowMinute} onOpen={openStory} />)}
      {linkNote ? <Text style={s.note} accessibilityLiveRegion="polite">{linkNote}</Text> : null}
      <Text style={s.note}>Headlines refresh every {NEWS_REFRESH_MS / 60000} minutes; a rate limit or failure backs off with the retry countdown on the badge, and taps wait out that countdown too. The last-good headlines are saved on this device and restore labelled stale, never live, until a fresh wire lands; saved headlines older than {LAST_GOOD_NEWS_MAX_AGE_MS / 3600000} hours are dropped, not dressed as current.</Text>
      <Text style={s.attribution}>{NEWS_ATTRIBUTION}</Text>
      <RefreshBtn label="Refresh news now" kind="news" status={state.status} fetchedAtMs={state.fetchedAtMs} onPress={reload} cooldownUntilMs={cooldownUntilMs} now={now} />
    </GlowCard>
  );
}

const s = StyleSheet.create({
  quoteCard: { borderWidth: 1, borderRadius: radius.md, padding: space.md, marginTop: space.md, backgroundColor: 'rgba(13,10,31,0.72)' },
  quoteHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  quoteName: { flexShrink: 1, paddingRight: space.md },
  symbol: { color: palette.goldBright, fontSize: 19, fontWeight: '900', letterSpacing: 0.8 },
  name: { ...type.note, color: palette.muted },
  quotePrice: { alignItems: 'flex-end' },
  price: { color: palette.text, fontSize: 20, fontWeight: '900' },
  change: { fontSize: 14, fontWeight: '900', marginTop: 2 },
  meta: { ...type.note, color: palette.muted, marginTop: space.xs },
  newsCard: { borderWidth: 1, borderColor: palette.line, borderRadius: radius.md, padding: space.md, marginTop: space.md, backgroundColor: 'rgba(13,10,31,0.72)', overflow: 'hidden', minHeight: 52 },
  newsLead: { borderColor: palette.gold, backgroundColor: 'rgba(30,22,64,0.88)' },
  newsCrown: { position: 'absolute', top: 0, left: 0, right: 0 },
  newsMeta: { color: palette.cyan, fontSize: 11, fontWeight: '900', letterSpacing: 1.6, marginTop: 2 },
  newsTitle: { color: palette.text, fontSize: 15, fontWeight: '700', lineHeight: 21, marginTop: 3 },
  newsTitleLead: { color: palette.goldBright, fontSize: 18, fontWeight: '900', lineHeight: 24, marginTop: 3 },
  newsSummary: { ...type.note, color: palette.muted, marginTop: 3 },
  note: { ...type.note, color: palette.muted, marginTop: space.md },
  attribution: { ...type.note, color: palette.muted, marginTop: space.xs, fontStyle: 'italic' },
  refreshBtn: { borderWidth: 1.5, borderColor: palette.gold, borderRadius: radius.pill, minHeight: 52, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', backgroundColor: palette.cardRaised, marginTop: space.md, paddingHorizontal: space.lg },
  refreshCrown: { position: 'absolute', top: 0, left: 0, right: 0 },
  refreshText: { ...type.button, color: palette.gold, paddingVertical: space.md },
});
