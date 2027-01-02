// Live news + market data (Aerick Jan 1, 2027: "the news isn't updating
// none of the market data is connected"). Before this module the app made
// zero network calls: news was a static briefing schedule and every price
// was a Dec 30, 2026 snapshot. Now both panels fetch real public endpoints
// that need no secret key, verified live from the build machine Jan 1, 2027:
//   CoinGecko /coins/markets (price, 24h change, 7d sparkline, last_updated)
//   RSS: CoinDesk, Cointelegraph, Decrypt, BBC Business
// Binance public ticker was tested and rejected: HTTP 451 restricted
// location. Honest states only: loading, live, stale (with last-updated),
// offline/error (with reason). No price or headline is ever invented;
// a failed refresh keeps the last real data and labels it stale.

export interface MarketAssetDef { id: string; symbol: string; name: string; core: boolean }
export const MARKET_ASSETS: MarketAssetDef[] = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', core: true },
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', core: true },
  { id: 'solana', symbol: 'SOL', name: 'Solana', core: true },
  { id: 'hyperliquid', symbol: 'HYPE', name: 'Hyperliquid', core: true },
  { id: 'aave', symbol: 'AAVE', name: 'Aave', core: true },
  { id: 'kamino', symbol: 'KMNO', name: 'Kamino', core: true },
  { id: 'raydium', symbol: 'RAY', name: 'Raydium', core: true },
  { id: 'pepe', symbol: 'PEPE', name: 'Pepe', core: false },
  { id: 'ethena', symbol: 'ENA', name: 'Ethena', core: false },
  { id: 'pudgy-penguins', symbol: 'PENGU', name: 'Pudgy Penguins', core: false },
  { id: 'starknet', symbol: 'STRK', name: 'Starknet', core: false },
  { id: 'aerodrome-finance', symbol: 'AERO', name: 'Aerodrome', core: false },
  { id: 'pump-fun', symbol: 'PUMP', name: 'Pump.fun', core: false },
  { id: 'ethgas-2', symbol: 'GWEI', name: 'ETHGas', core: false }, // watchlist live feed Jan2
  { id: 'irys', symbol: 'IRYS', name: 'Irys', core: false }, // watchlist live feed Jan2
  { id: 'openledger-2', symbol: 'OPEN', name: 'OpenLedger', core: false }, // watchlist live feed Jan2
  { id: 'magic-eden', symbol: 'ME', name: 'Magic Eden', core: false }, // watchlist live feed Jan2
  { id: 'dexe', symbol: 'DEXE', name: 'DeXe', core: false }, // watchlist live feed Jan2
  { id: 'lista', symbol: 'LISTA', name: 'Lista DAO', core: false }, // watchlist live feed Jan2
  { id: 'helium', symbol: 'HNT', name: 'Helium', core: false }, // watchlist live feed Jan2
  { id: 'book-of-meme', symbol: 'BOME', name: 'BOOK OF MEME', core: false }, // watchlist live feed Jan2
  { id: 'bittensor', symbol: 'TAO', name: 'Bittensor', core: false }, // watchlist live feed Jan2
  { id: 'illuvium', symbol: 'ILV', name: 'Illuvium', core: false }, // watchlist live feed Jan2
  { id: 'cat-in-a-dogs-world', symbol: 'MEW', name: 'cat in a dogs world', core: false }, // watchlist live feed Jan2
  { id: 'kava', symbol: 'KAVA', name: 'Kava', core: false }, // watchlist live feed Jan2
  { id: 'banana-gun', symbol: 'BANANA', name: 'Banana Gun', core: false }, // watchlist live feed Jan2
  { id: 'turbo', symbol: 'TURBO', name: 'Turbo', core: false }, // watchlist live feed Jan2
  { id: 'derive', symbol: 'DRV', name: 'Derive', core: false }, // watchlist live feed Jan2
  { id: 'layerzero', symbol: 'ZRO', name: 'LayerZero', core: false }, // watchlist live feed Jan2
  { id: 'venice-token', symbol: 'VVV', name: 'Venice Token', core: false }, // watchlist live feed Jan2
  { id: 'meteora', symbol: 'MET', name: 'Meteora', core: false }, // watchlist live feed Jan2
  { id: 'zencash', symbol: 'ZEN', name: 'Horizen', core: false }, // watchlist live feed Jan2
  { id: 'cow-protocol', symbol: 'COW', name: 'CoW Protocol', core: false }, // watchlist live feed Jan2
  { id: 'banana-for-scale-2', symbol: 'BANANAS31', name: 'Banana For Scale', core: false }, // watchlist live feed Jan2
  { id: 'based-brett', symbol: 'BRETT', name: 'Brett', core: false }, // watchlist live feed Jan2
  { id: 'popcat', symbol: 'POPCAT', name: 'Popcat', core: false }, // watchlist live feed Jan2
  { id: 'moonbirds', symbol: 'BIRB', name: 'Moonbirds', core: false }, // watchlist live feed Jan2
  { id: 'troll-2', symbol: 'TROLL', name: 'TROLL', core: false }, // watchlist live feed Jan2
  { id: 'zerebro', symbol: 'ZEREBRO', name: 'Zerebro', core: false }, // watchlist live feed Jan2
  { id: 'neet', symbol: 'NEET', name: 'Not in Employment, Education, or Training', core: false }, // watchlist live feed Jan2
  { id: 'marscoin-4', symbol: 'MARSCOIN', name: 'MarsCoin', core: false }, // watchlist live feed Jan2
  { id: 'goatseus-maximus', symbol: 'GOAT', name: 'Goatseus Maximus', core: false }, // watchlist live feed Jan2
  { id: 'gala', symbol: 'GALA', name: 'GALA', core: false }, // watchlist live feed Jan2
  { id: 'eigenlayer', symbol: 'EIGEN', name: 'EigenCloud (prev. EigenLayer)', core: false }, // watchlist live feed Jan2
  { id: 'immutable-x', symbol: 'IMX', name: 'Immutable', core: false }, // watchlist live feed Jan2
  { id: 'acurast', symbol: 'ACU', name: 'Acurast', core: false }, // watchlist live feed Jan2
  { id: 'apecoin', symbol: 'APE', name: 'ApeCoin', core: false }, // watchlist live feed Jan2
  { id: 'decentraland', symbol: 'MANA', name: 'Decentraland', core: false }, // watchlist live feed Jan2
  { id: 'pyth-network', symbol: 'PYTH', name: 'Pyth Network', core: false }, // watchlist live feed Jan2
  { id: 'orca', symbol: 'ORCA', name: 'Orca', core: false }, // watchlist live feed Jan2
  { id: 'dogwifcoin', symbol: 'WIF', name: 'dogwifhat', core: false }, // watchlist live feed Jan2
  { id: 'pancakeswap-token', symbol: 'CAKE', name: 'PancakeSwap', core: false }, // watchlist live feed Jan2
  { id: 'arbitrum', symbol: 'ARB', name: 'Arbitrum', core: false }, // watchlist live feed Jan2
  { id: 'near', symbol: 'NEAR', name: 'NEAR Protocol', core: false }, // watchlist live feed Jan2
  { id: 'chainlink', symbol: 'LINK', name: 'Chainlink', core: false }, // watchlist live feed Jan2
  { id: 'cardano', symbol: 'ADA', name: 'Cardano', core: false }, // watchlist live feed Jan2
  { id: 'quant-network', symbol: 'QNT', name: 'Quant', core: false }, // watchlist live feed Jan2
];

export interface MarketQuote {
  id: string; symbol: string; name: string;
  priceUsd: number; change24hPct: number | null;
  high24h: number | null; low24h: number | null;
  volume24h: number | null; marketCap: number | null;
  sparkline7d: number[]; updatedIso: string;
}

export const MARKET_SOURCE = 'CoinGecko public markets API';
// Attribution rides on the board itself, every state, live or stale:
// the numbers are CoinGecko's print, never ours, and never advice.
export const MARKET_ATTRIBUTION = 'Market data provided by CoinGecko (coingecko.com); source print time shown per coin. Education only, not financial advice; no trigger, no trade.';
export const NEWS_ATTRIBUTION = 'Headlines provided by CoinDesk, Cointelegraph, Decrypt, and BBC Business; tap a story to read it at the source.';
export const MARKET_REFRESH_MS = 60_000;
export const MARKET_STALE_MS = 5 * 60_000;
export const NEWS_REFRESH_MS = 5 * 60_000;
export const NEWS_STALE_MS = 30 * 60_000;

export function marketUrl(ids: string[] = MARKET_ASSETS.map((a) => a.id)): string {
  return `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids.join(',')}&sparkline=true&price_change_percentage=24h`;
}

const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);

// Parse CoinGecko /coins/markets payload. Unknown ids and rows without a
// positive real price are dropped, never repaired with invented numbers.
export function parseMarketPayload(payload: unknown): MarketQuote[] {
  if (!Array.isArray(payload)) return [];
  const defs = new Map(MARKET_ASSETS.map((a) => [a.id, a]));
  const out: MarketQuote[] = [];
  for (const row of payload as Record<string, unknown>[]) {
    if (!row || typeof row !== 'object') continue;
    const def = defs.get(String(row.id ?? ''));
    const price = num(row.current_price);
    if (!def || price === null || price <= 0) continue;
    const sparkRaw = (row.sparkline_in_7d as { price?: unknown } | undefined)?.price;
    const sparkline7d = Array.isArray(sparkRaw)
      ? sparkRaw.filter((x): x is number => typeof x === 'number' && Number.isFinite(x) && x > 0)
      : [];
    out.push({
      id: def.id, symbol: def.symbol, name: def.name,
      priceUsd: price,
      change24hPct: num(row.price_change_percentage_24h),
      high24h: num(row.high_24h), low24h: num(row.low_24h),
      volume24h: num(row.total_volume), marketCap: num(row.market_cap),
      sparkline7d,
      updatedIso: typeof row.last_updated === 'string' ? row.last_updated : '',
    });
  }
  // Stable display order: core board first, then watchlist names.
  const order = new Map(MARKET_ASSETS.map((a, i) => [a.id, i]));
  return out.sort((a, b) => (order.get(a.id) ?? 99) - (order.get(b.id) ?? 99));
}

export interface NewsFeedDef { source: string; url: string }
export const NEWS_FEEDS: NewsFeedDef[] = [
  { source: 'CoinDesk', url: 'https://www.coindesk.com/arc/outboundfeeds/rss/' },
  { source: 'Cointelegraph', url: 'https://cointelegraph.com/rss' },
  { source: 'Decrypt', url: 'https://decrypt.co/feed' },
  { source: 'BBC Business', url: 'https://feeds.bbci.co.uk/news/business/rss.xml' },
];

export interface NewsItem {
  source: string; title: string; link: string;
  publishedIso: string; summary: string;
}

export function decodeEntities(s: string): string {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

const stripTags = (s: string) => decodeEntities(s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]*>/g, ' ')).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

function tagText(block: string, tag: string): string {
  const m = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'i'));
  return m ? stripTags(m[1]) : '';
}

// Dependency-free RSS 2.0 item parser. Items without a real title, link,
// or parseable date are dropped; dates are never guessed.
export function parseRss(xml: string, source: string, limit = 12): NewsItem[] {
  if (typeof xml !== 'string' || !xml.includes('<item')) return [];
  const items: NewsItem[] = [];
  const blocks = xml.split(/<item(?:\s[^>]*)?>/i).slice(1);
  for (const raw of blocks) {
    const block = raw.split(/<\/item>/i)[0];
    const title = tagText(block, 'title');
    const link = tagText(block, 'link');
    const dateRaw = tagText(block, 'pubDate') || tagText(block, 'dc:date');
    const t = Date.parse(dateRaw);
    if (!title || !/^https?:\/\//i.test(link) || !Number.isFinite(t)) continue;
    const summary = tagText(block, 'description').slice(0, 220);
    items.push({ source, title, link, publishedIso: new Date(t).toISOString(), summary });
    if (items.length >= limit) break;
  }
  return items;
}

// Merge feeds newest-first, dedupe by link, cap the panel.
export function mergeNews(lists: NewsItem[][], limit = 14): NewsItem[] {
  const seen = new Set<string>();
  const all = lists.flat().filter((i) => (seen.has(i.link) ? false : (seen.add(i.link), true)));
  return all.sort((a, b) => b.publishedIso.localeCompare(a.publishedIso)).slice(0, limit);
}

export type LiveStatus = 'loading' | 'live' | 'stale' | 'error';
export interface LiveState<T> {
  status: LiveStatus; data: T | null;
  fetchedAtMs: number | null; error: string | null;
}
export const liveLoading = <T,>(): LiveState<T> => ({ status: 'loading', data: null, fetchedAtMs: null, error: null });

// A refresh failure never erases real data: it demotes live -> stale with
// the reason attached. With no data at all it is an honest error state.
export function applyFetchResult<T>(prev: LiveState<T>, result: { ok: true; data: T } | { ok: false; error: string }, nowMs: number): LiveState<T> {
  if (result.ok) return { status: 'live', data: result.data, fetchedAtMs: nowMs, error: null };
  if (prev.data !== null) return { status: 'stale', data: prev.data, fetchedAtMs: prev.fetchedAtMs, error: result.error };
  return { status: 'error', data: null, fetchedAtMs: null, error: result.error };
}

export function isStaleAt(fetchedAtMs: number | null, nowMs: number, staleMs: number): boolean {
  return fetchedAtMs === null || nowMs - fetchedAtMs > staleMs;
}

// Badge copy, pure and test-locked (Lane 4m offline/stale truth
// audit). Words match what is actually known: an error is
// UNREACHABLE with its reason, never OFFLINE, because a rate limit or
// a source HTTP failure is not proof the device is offline; the
// timestamp is when this device fetched, not when the source printed
// (per-coin source print rides each quote card); stale keeps the last
// real data and says so with the reason and the retry countdown.
export function liveStatusLabel<T>(
  state: LiveState<T>, nowMs: number, staleMs: number, source: string,
  cooldownUntilMs: number | null = null,
): { status: LiveStatus; label: string; spokenLabel: string } {
  const retrySecs = cooldownUntilMs !== null && cooldownUntilMs > nowMs
    ? Math.ceil((cooldownUntilMs - nowMs) / 1000) : 0;
  const retry = retrySecs ? `; retry in ${retrySecs}s` : '';
  // Spoken twin (Lane 4o): units spelled out, retry in seconds, so
  // TalkBack never reads 10m or 45s as bare letters.
  const retrySpoken = retrySecs
    ? `; retry in ${retrySecs} second${retrySecs === 1 ? '' : 's'}` : '';
  if (state.status === 'loading') {
    const label = `CONNECTING; ${source}`;
    return { status: 'loading', label, spokenLabel: label };
  }
  if (state.status === 'error') {
    const base = `UNREACHABLE; ${state.error ?? 'source unreachable'}`;
    return { status: 'error', label: `${base}${retry}`, spokenLabel: `${base}${retrySpoken}` };
  }
  const stale = state.status === 'stale' || isStaleAt(state.fetchedAtMs, nowMs, staleMs);
  const when = state.fetchedAtMs ? timeAgo(state.fetchedAtMs, nowMs) : 'time unknown';
  const whenSpoken = state.fetchedAtMs ? timeAgoSpoken(state.fetchedAtMs, nowMs) : 'time unknown';
  return stale
    ? { status: 'stale',
        label: `STALE; last fetched ${when}${state.error ? `; ${state.error}` : ''}${retry}`,
        spokenLabel: `STALE; last fetched ${whenSpoken}${state.error ? `; ${state.error}` : ''}${retrySpoken}` }
    : { status: 'live',
        label: `LIVE; ${source}; fetched ${when}`,
        spokenLabel: `LIVE; ${source}; fetched ${whenSpoken}` };
}

// Card titles that open with LIVE must not keep claiming it while the
// badge says stale or unreachable: the leading word follows the real
// state, the rest of the title stands.

// Lane 4ac: non-Btn pressable parity for the LivePanels refresh
// buttons and news story rows. Pure reads mirroring the handler gate
// order (cooldown first, shared in-flight second, fetch last); ready
// speaks the verb and exact standing, cooling never speaks the verb.
// This module is eager with Home, so the audit prices it eager.
export interface LivePressReadiness { state: 'ready' | 'incomplete'; verb: string; subject: string; detail: string; label: string; }
export function refreshReadiness(
  kind: 'market' | 'news', cooldownUntilMs: number | null, nowMs: number,
  standing: { status: LiveStatus; fetchedAtMs: number | null },
): LivePressReadiness {
  const verb = 'Refresh';
  const subject = kind === 'market' ? 'live prices now' : 'news now';
  const cadence = kind === 'market'
    ? `real prices from ${MARKET_SOURCE}, auto-refresh every ${MARKET_REFRESH_MS / 1000} seconds`
    : `dated headlines from ${NEWS_FEEDS.map((f) => f.source).join(', ')}, auto-refresh every ${NEWS_REFRESH_MS / 60000} minutes`;
  const board = standing.status === 'loading' ? 'the first fetch is still landing, nothing shown until real data arrives'
    : standing.status === 'error' ? 'the source is unreachable right now and no figure is invented while it is down'
    : `${standing.status === 'live' ? 'live' : 'stale'} board in hand${standing.fetchedAtMs ? `, fetched ${timeAgoSpoken(new Date(standing.fetchedAtMs).toISOString(), nowMs)}` : ''}`;
  if (cooldownUntilMs !== null && cooldownUntilMs > nowMs) {
    const secs = Math.ceil((cooldownUntilMs - nowMs) / 1000);
    const detail = `cooling down after a rate limit or failure, retry in ${secs} second${secs === 1 ? '' : 's'}; the button is disabled and taps wait out that countdown, because poking a rate limit only stretches the lockout; ${board}; ${cadence}`;
    return { state: 'incomplete', verb, subject, detail, label: `${subject} not ready yet; ${detail}` };
  }
  const detail = `external fetch, ${cadence}; ${board}; a fetch already in flight is shared, never doubled; a failure keeps the last real data labelled stale with its timestamp and backs off with the retry countdown on the badge; nothing is traded, sent, signed or posted, education only, no trigger no trade`;
  return { state: 'ready', verb, subject, detail, label: `${verb} ${subject}; ${detail}` };
}
export function newsStoryReadiness(item: NewsItem, nowMs: number): LivePressReadiness {
  const verb = 'Open'; const subject = `story at ${item.source}`;
  if (!/^https?:\/\//.test(item.link)) {
    const detail = `this headline carries no web address the hub will open; tapping now opens nothing and sends nothing; ${item.title}`;
    return { state: 'incomplete', verb, subject, detail, label: `${subject} not ready yet; ${detail}; tap explains what is missing` };
  }
  const detail = `${item.title}; published ${timeAgoSpoken(item.publishedIso, nowMs)}${item.summary ? ', summary shown on the card' : ', no summary on the card'}; external link, leaves the hub for ${item.link} in your browser to read the full story at the source; nothing is sent, signed, posted or paid by this tap; if it does not open, the address is shown below`;
  return { state: 'ready', verb, subject, detail, label: `${verb} ${subject}; ${detail}` };
}

export function liveStateTitle(title: string, status: LiveStatus): string {
  const word = status === 'live' ? 'LIVE'
    : status === 'stale' ? 'STALE'
    : status === 'error' ? 'UNREACHABLE' : 'CONNECTING';
  return title.replace(/^LIVE\b/, word);
}

// Quotes handed to distance/insight consumers are live only while the
// badge is live. Stale, restored, error or still-loading data stays
// on its own panel labelled stale; it never travels downstream to be
// called a live print there (Lane 4m).
export function liveQuotesOnly<T>(state: LiveState<T>, nowMs: number, staleMs: number): T | null {
  if (state.status !== 'live' || state.data === null) return null;
  return isStaleAt(state.fetchedAtMs, nowMs, staleMs) ? null : state.data;
}

export function formatPriceUsd(v: number): string {
  if (!Number.isFinite(v) || v <= 0) return 'n/a';
  if (v >= 1000) return `$${v.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  if (v >= 1) return `$${v.toFixed(2)}`;
  if (v >= 0.01) return `$${v.toFixed(4)}`;
  return `$${v.toPrecision(3)}`;
}

export function formatChange(pct: number | null): string {
  if (pct === null || !Number.isFinite(pct)) return '24h n/a';
  const arrow = pct > 0.005 ? '▲' : pct < -0.005 ? '▼' : '■';
  return `${arrow} ${pct >= 0 ? '+' : ''}${pct.toFixed(2)}% 24h`;
}

export function timeAgo(isoOrMs: string | number, nowMs: number): string {
  const t = typeof isoOrMs === 'number' ? isoOrMs : Date.parse(isoOrMs);
  if (!Number.isFinite(t)) return 'time unknown';
  // A fetch time far in the future is a broken clock, not freshness.
  if (t - nowMs > 5 * 60000) return 'time unknown';
  const mins = Math.max(0, Math.floor((nowMs - t) / 60000));
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return mins % 60 ? `${hrs}h ${mins % 60}m ago` : `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return hrs % 24 ? `${days}d ${hrs % 24}h ago` : `${days}d ago`;
}

// Spoken twin of timeAgo (Lane 4o) for accessibility labels: same
// exact age, units spelled out with pluralisation, unknown and
// just-now unchanged.
export function timeAgoSpoken(isoOrMs: string | number, nowMs: number): string {
  const t = typeof isoOrMs === 'number' ? isoOrMs : Date.parse(isoOrMs);
  if (!Number.isFinite(t) || t - nowMs > 5 * 60000) return 'time unknown';
  const mins = Math.max(0, Math.floor((nowMs - t) / 60000));
  const unit = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
  if (mins < 1) return 'just now';
  if (mins < 60) return `${unit(mins, 'minute')} ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return mins % 60 ? `${unit(hrs, 'hour')} ${unit(mins % 60, 'minute')} ago` : `${unit(hrs, 'hour')} ago`;
  const days = Math.floor(hrs / 24);
  return hrs % 24 ? `${unit(days, 'day')} ${unit(hrs % 24, 'hour')} ago` : `${unit(days, 'day')} ago`;
}

// Normalize a sparkline to 0..1 bar heights; flat series renders mid-height.
export function sparklineBars(points: number[], bars = 24): number[] {
  const clean = points.filter((x) => Number.isFinite(x) && x > 0);
  if (!clean.length || bars <= 0) return [];
  const step = Math.max(1, Math.floor(clean.length / bars));
  const sampled: number[] = [];
  for (let i = 0; i < clean.length && sampled.length < bars; i += step) sampled.push(clean[i]);
  if (sampled[sampled.length - 1] !== clean[clean.length - 1]) sampled.push(clean[clean.length - 1]);
  const min = Math.min(...sampled); const max = Math.max(...sampled);
  if (max === min) return sampled.map(() => 0.5);
  return sampled.map((v) => 0.12 + 0.88 * ((v - min) / (max - min)));
}

// --- Rate-limit backoff (Jan 1, 2027 hardening) ---
// CoinGecko's keyless tier rate-limits hard (HTTP 429). Hammering it on a
// fixed 60s drum only extends the lockout, so failures back off
// exponentially, a server Retry-After always wins, and the panel shows
// the retry countdown instead of pretending the next tap will land.
export class LiveFetchError extends Error {
  status: number | null;
  retryAfterMs: number | null;
  constructor(message: string, status: number | null = null, retryAfterMs: number | null = null) {
    super(message);
    this.name = 'LiveFetchError';
    this.status = status;
    this.retryAfterMs = retryAfterMs;
  }
}

export function failureInfo(e: unknown): { status: number | null; retryAfterMs: number | null; message: string } {
  if (e instanceof LiveFetchError) return { status: e.status, retryAfterMs: e.retryAfterMs, message: e.message };
  return { status: null, retryAfterMs: null, message: e instanceof Error ? e.message : 'Network unreachable' };
}

// Retry-After is either delta-seconds or an HTTP date; anything else is
// ignored, never guessed. Capped so a hostile/buggy header cannot park
// the board for a day.
export const RETRY_AFTER_CAP_MS = 30 * 60_000;
export function parseRetryAfterMs(value: string | null | undefined, nowMs: number): number | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (/^\d+$/.test(trimmed)) return Math.min(Number(trimmed) * 1000, RETRY_AFTER_CAP_MS);
  const t = Date.parse(trimmed);
  if (Number.isFinite(t)) return Math.min(Math.max(0, t - nowMs), RETRY_AFTER_CAP_MS);
  return null;
}

export const BACKOFF_429_BASE_MS = 60_000;
export const BACKOFF_429_CAP_MS = 15 * 60_000;
export const BACKOFF_BASE_MS = 30_000;
export const BACKOFF_CAP_MS = 5 * 60_000;
// failures is the consecutive-failure count including this one (>=1).
// random01 is injected for tests; 0.5 means no jitter. Jitter spreads
// retries so every installed hub does not re-hit CoinGecko in lockstep.
export function backoffDelayMs(failures: number, status: number | null, retryAfterMs: number | null, random01 = 0.5): number {
  const n = Math.max(1, Math.floor(failures) || 1);
  const is429 = status === 429;
  const base = is429 ? BACKOFF_429_BASE_MS : BACKOFF_BASE_MS;
  const cap = is429 ? BACKOFF_429_CAP_MS : BACKOFF_CAP_MS;
  const grown = Math.min(cap, base * 2 ** (n - 1));
  const jitter = 0.9 + 0.2 * Math.min(1, Math.max(0, random01));
  const computed = Math.round(grown * jitter);
  if (retryAfterMs !== null && Number.isFinite(retryAfterMs) && retryAfterMs > 0) {
    return Math.max(computed, Math.min(retryAfterMs, RETRY_AFTER_CAP_MS));
  }
  return computed;
}

// --- Last-good board persistence (Jan 1, 2027 hardening) ---
// The last real board is saved on-device so a cold start offline shows
// dated real prices labelled STALE, never a blank board and never a
// fake "live". Pure serialize/parse here; LivePanels owns the file IO
// through storage.ts named JSON. A restored board can only ever enter
// as stale; only a fresh fetch earns the live label.
export const LAST_GOOD_BOARD_FILE = 'e-network-last-good-board.json';
export const LAST_GOOD_BOARD_VERSION = 1;
export const LAST_GOOD_MAX_AGE_MS = 7 * 24 * 60 * 60_000;
const CLOCK_SKEW_MS = 5 * 60_000;

export interface LastGoodBoard {
  quotes: MarketQuote[];
  fetchedAtMs: number;
  cooldownUntilMs: number | null;
}

export function serializeLastGoodBoard(quotes: MarketQuote[], fetchedAtMs: number, cooldownUntilMs: number | null = null): Record<string, unknown> {
  return {
    version: LAST_GOOD_BOARD_VERSION,
    source: MARKET_SOURCE,
    fetchedAtMs,
    cooldownUntilMs,
    quotes,
  };
}

// Every row is re-validated against the known asset list on the way
// back in: unknown ids, non-positive prices, and duplicate ids drop,
// symbol/name come from our defs (never trusted from disk), and a
// board from the future or older than a week is refused outright.
export function parseLastGoodBoard(raw: unknown, nowMs: number): LastGoodBoard | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const doc = raw as Record<string, unknown>;
  if (doc.version !== LAST_GOOD_BOARD_VERSION) return null;
  const fetchedAtMs = num(doc.fetchedAtMs);
  if (fetchedAtMs === null || fetchedAtMs > nowMs + CLOCK_SKEW_MS) return null;
  if (nowMs - fetchedAtMs > LAST_GOOD_MAX_AGE_MS) return null;
  if (!Array.isArray(doc.quotes)) return null;
  const defs = new Map(MARKET_ASSETS.map((a) => [a.id, a]));
  const seen = new Set<string>();
  const quotes: MarketQuote[] = [];
  for (const row of doc.quotes as Record<string, unknown>[]) {
    if (!row || typeof row !== 'object') continue;
    const def = defs.get(String(row.id ?? ''));
    const price = num(row.priceUsd);
    if (!def || seen.has(def.id) || price === null || price <= 0) continue;
    seen.add(def.id);
    const sparkRaw = Array.isArray(row.sparkline7d) ? row.sparkline7d : [];
    quotes.push({
      id: def.id, symbol: def.symbol, name: def.name,
      priceUsd: price,
      change24hPct: num(row.change24hPct),
      high24h: num(row.high24h), low24h: num(row.low24h),
      volume24h: num(row.volume24h), marketCap: num(row.marketCap),
      sparkline7d: sparkRaw.filter((x): x is number => typeof x === 'number' && Number.isFinite(x) && x > 0).slice(0, 200),
      updatedIso: typeof row.updatedIso === 'string' ? row.updatedIso : '',
    });
  }
  if (!quotes.length) return null;
  const order = new Map(MARKET_ASSETS.map((a, i) => [a.id, i]));
  quotes.sort((a, b) => (order.get(a.id) ?? 99) - (order.get(b.id) ?? 99));
  const cooldown = num(doc.cooldownUntilMs);
  return {
    quotes,
    fetchedAtMs,
    cooldownUntilMs: cooldown !== null && cooldown > nowMs && cooldown <= nowMs + RETRY_AFTER_CAP_MS ? cooldown : null,
  };
}

// Restored data enters as stale with the reason on its face. It is
// real, it is dated, and it is not live until a fresh fetch lands.
export function restoredBoardState(board: LastGoodBoard): LiveState<MarketQuote[]> {
  return {
    status: 'stale',
    data: board.quotes,
    fetchedAtMs: board.fetchedAtMs,
    error: 'last-good board restored from this device',
  };
}

// --- Last-good headlines persistence (Jan 1, 2027, Lane 4f) ---
// Same law as the board, tighter clock: headlines decay faster than
// prices, so a saved wire older than 72 hours is refused outright
// instead of dressing old news as current. Restored headlines enter
// STALE with their real fetch time; only a fresh fetch earns live.
export const LAST_GOOD_NEWS_FILE = 'e-network-last-good-news.json';
export const LAST_GOOD_NEWS_VERSION = 1;
export const LAST_GOOD_NEWS_MAX_AGE_MS = 72 * 60 * 60_000;
export const LAST_GOOD_NEWS_LIMIT = 14;

export interface LastGoodNews {
  items: NewsItem[];
  fetchedAtMs: number;
  cooldownUntilMs: number | null;
}

export function serializeLastGoodNews(items: NewsItem[], fetchedAtMs: number, cooldownUntilMs: number | null = null): Record<string, unknown> {
  return {
    version: LAST_GOOD_NEWS_VERSION,
    sources: NEWS_FEEDS.map((f) => f.source),
    fetchedAtMs,
    cooldownUntilMs,
    items: items.slice(0, LAST_GOOD_NEWS_LIMIT),
  };
}

// Every headline is re-validated on the way back in: source must be
// one of the four wires we actually fetch (a tampered file cannot
// invent a source), title/link/date must be real, links https only,
// future-dated and duplicate stories drop, text is length-capped,
// and the wire comes back newest-first.
export function parseLastGoodNews(raw: unknown, nowMs: number): LastGoodNews | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const doc = raw as Record<string, unknown>;
  if (doc.version !== LAST_GOOD_NEWS_VERSION) return null;
  const fetchedAtMs = num(doc.fetchedAtMs);
  if (fetchedAtMs === null || fetchedAtMs > nowMs + CLOCK_SKEW_MS) return null;
  if (nowMs - fetchedAtMs > LAST_GOOD_NEWS_MAX_AGE_MS) return null;
  if (!Array.isArray(doc.items)) return null;
  const sources = new Set(NEWS_FEEDS.map((f) => f.source));
  const seen = new Set<string>();
  const items: NewsItem[] = [];
  for (const row of doc.items as Record<string, unknown>[]) {
    if (!row || typeof row !== 'object') continue;
    const source = typeof row.source === 'string' ? row.source : '';
    const title = typeof row.title === 'string' ? row.title.trim().slice(0, 300) : '';
    const link = typeof row.link === 'string' ? row.link.trim() : '';
    const publishedMs = typeof row.publishedIso === 'string' ? Date.parse(row.publishedIso) : NaN;
    if (!sources.has(source) || !title || !/^https:\/\//i.test(link) || seen.has(link)) continue;
    if (!Number.isFinite(publishedMs) || publishedMs > nowMs + CLOCK_SKEW_MS) continue;
    if (nowMs - publishedMs > LAST_GOOD_NEWS_MAX_AGE_MS) continue;
    seen.add(link);
    items.push({
      source, title, link,
      publishedIso: new Date(publishedMs).toISOString(),
      summary: typeof row.summary === 'string' ? row.summary.trim().slice(0, 220) : '',
    });
  }
  if (!items.length) return null;
  items.sort((a, b) => b.publishedIso.localeCompare(a.publishedIso));
  const cooldown = num(doc.cooldownUntilMs);
  return {
    items: items.slice(0, LAST_GOOD_NEWS_LIMIT),
    fetchedAtMs,
    cooldownUntilMs: cooldown !== null && cooldown > nowMs && cooldown <= nowMs + RETRY_AFTER_CAP_MS ? cooldown : null,
  };
}

export function restoredNewsState(news: LastGoodNews): LiveState<NewsItem[]> {
  return {
    status: 'stale',
    data: news.items,
    fetchedAtMs: news.fetchedAtMs,
    error: 'last-good headlines restored from this device',
  };
}

type FetchFn = (url: string, init?: { headers?: Record<string, string>; signal?: AbortSignal }) => Promise<{
  ok: boolean; status: number;
  headers?: { get: (name: string) => string | null };
  json: () => Promise<unknown>; text: () => Promise<string>;
}>;
const defaultFetch: FetchFn = (url, init) => fetch(url, init) as ReturnType<FetchFn>;

// A blackholed connection must not wedge a panel forever: without a
// cap, one hanging fetch leaves useLive's busy gate shut, so the
// interval, manual refresh and pull-to-refresh all no-op until the
// app restarts, and one hanging RSS feed blocks the other three
// behind allSettled. Every request (headers AND body read) races a
// 15s cap and aborts the socket where the platform supports it; a
// timeout is an ordinary failure, so backoff and last-good apply.
export const MARKET_FETCH_TIMEOUT_MS = 15_000;
export const NEWS_FETCH_TIMEOUT_MS = 15_000;

async function withFetchTimeout<T>(label: string, timeoutMs: number, run: (signal?: AbortSignal) => Promise<T>): Promise<T> {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  let timedOut = false;
  let timer: ReturnType<typeof setTimeout> | null = null;
  const cap = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      timedOut = true;
      controller?.abort();
      reject(new LiveFetchError(`${label} timed out after ${Math.round(timeoutMs / 1000)}s; backing off, last real data stays up`));
    }, timeoutMs);
  });
  try {
    return await Promise.race([run(controller?.signal), cap]);
  } catch (e) {
    // The abort can surface as a platform AbortError racing our own
    // rejection; either way the honest name is a timeout.
    if (timedOut && !(e instanceof LiveFetchError)) {
      throw new LiveFetchError(`${label} timed out after ${Math.round(timeoutMs / 1000)}s; backing off, last real data stays up`);
    }
    throw e;
  } finally {
    if (timer !== null) clearTimeout(timer);
  }
}

export async function fetchMarket(fetchFn: FetchFn = defaultFetch, nowMs: number = Date.now()): Promise<MarketQuote[]> {
  return withFetchTimeout('CoinGecko', MARKET_FETCH_TIMEOUT_MS, async (signal) => {
    const res = await fetchFn(marketUrl(), { headers: { accept: 'application/json' }, signal });
    if (!res.ok) {
      const retryAfterMs = parseRetryAfterMs(res.headers?.get('retry-after'), nowMs);
      const message = res.status === 429
        ? 'CoinGecko rate limit (HTTP 429); backing off, last real board stays up'
        : `CoinGecko HTTP ${res.status}`;
      throw new LiveFetchError(message, res.status, retryAfterMs);
    }
    const quotes = parseMarketPayload(await res.json());
    if (!quotes.length) throw new LiveFetchError('CoinGecko returned no usable quotes');
    return quotes;
  });
}

// One dead feed never kills the panel; it fails only when every feed
// fails, and then a 429 anywhere sets the backoff terms.
export async function fetchNews(fetchFn: FetchFn = defaultFetch, nowMs: number = Date.now()): Promise<NewsItem[]> {
  const results = await Promise.allSettled(NEWS_FEEDS.map((feed) =>
    // Per-feed cap: one hanging wire times out alone and the other
    // three still carry the panel.
    withFetchTimeout(feed.source, NEWS_FETCH_TIMEOUT_MS, async (signal) => {
      const res = await fetchFn(feed.url, { headers: { accept: 'application/rss+xml, application/xml, text/xml' }, signal });
      if (!res.ok) {
        throw new LiveFetchError(
          res.status === 429 ? `${feed.source} rate limit (HTTP 429)` : `${feed.source} HTTP ${res.status}`,
          res.status,
          parseRetryAfterMs(res.headers?.get('retry-after'), nowMs),
        );
      }
      return parseRss(await res.text(), feed.source);
    })));
  const lists = results.filter((r): r is PromiseFulfilledResult<NewsItem[]> => r.status === 'fulfilled').map((r) => r.value);
  const merged = mergeNews(lists);
  if (!merged.length) {
    const failures = results
      .filter((r): r is PromiseRejectedResult => r.status === 'rejected')
      .map((r) => failureInfo(r.reason));
    const rateLimited = failures.filter((f) => f.status === 429);
    if (rateLimited.length) {
      const retryAfterMs = rateLimited.reduce<number | null>(
        (max, f) => (f.retryAfterMs !== null && (max === null || f.retryAfterMs > max) ? f.retryAfterMs : max), null);
      throw new LiveFetchError('All news feeds unreachable; rate limited (HTTP 429), backing off', 429, retryAfterMs);
    }
    if (failures.length && failures.every((f) => f.message.includes('timed out'))) {
      throw new LiveFetchError(`All news feeds timed out after ${Math.round(NEWS_FETCH_TIMEOUT_MS / 1000)}s; backing off, last real headlines stay up`);
    }
    throw new LiveFetchError('All news feeds unreachable');
  }
  return merged;
}
