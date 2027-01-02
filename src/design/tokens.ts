// The E Network design system, v1 (2026-12-30). Single source of truth for
// color, type, spacing, radius, glow. No new dependencies; gradients are
// rendered as interpolated color bands by components.tsx.

export const palette = {
  gold: '#FFC400',
  goldBright: '#FFE082',
  goldDeep: '#FF8F00',
  emerald: '#00E676',
  emeraldDeep: '#00B248',
  cyan: '#00E5FF',
  indigo: '#5E35B1',
  indigoDeep: '#1A1033',
  violet: '#B388FF',
  magenta: '#FF4081',
  magentaDeep: '#C51162',
  bg: '#05050D',
  bgRaised: '#0D0A1F',
  card: '#16102B',
  cardRaised: '#1E1640',
  text: '#FFF8E1', // on card: contrast > 12:1
  muted: '#D8CFF2', // on card: contrast > 8:1 (raised from #CFC4E8)
  ink: '#17102E', // text on gold fills: contrast > 9:1
  line: '#3A2C66',
} as const;

// Named gradient stop sets, left to right.
export const gradients = {
  sovereign: ['#FF8F00', '#FFC400', '#FFE082', '#00E676'],
  aurora: ['#00E676', '#00E5FF', '#5E35B1', '#FF4081'],
  nebula: ['#1A1033', '#5E35B1', '#C51162', '#FF4081'],
  lagoon: ['#00B248', '#00E676', '#00E5FF'],
  ember: ['#C51162', '#FF4081', '#FF8F00', '#FFC400'],
  dusk: ['#0D0A1F', '#1E1640', '#3A2C66'],
} as const;
export type GradientName = keyof typeof gradients;

export const type = {
  display: { fontSize: 38, fontWeight: '900' as const, letterSpacing: 1.5, lineHeight: 42 },
  title: { fontSize: 26, fontWeight: '900' as const, letterSpacing: 0.5, lineHeight: 30 },
  tagline: { fontSize: 17, fontWeight: '700' as const, lineHeight: 23 },
  body: { fontSize: 15, fontWeight: '600' as const, lineHeight: 22 },
  note: { fontSize: 13, fontWeight: '500' as const, lineHeight: 19 },
  kicker: { fontSize: 12, fontWeight: '900' as const, letterSpacing: 2.5 },
  button: { fontSize: 15, fontWeight: '900' as const, letterSpacing: 0.4 },
  tab: { fontSize: 12, fontWeight: '800' as const, letterSpacing: 0.3 },
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28 } as const;
export const radius = { sm: 10, md: 14, lg: 20, xl: 26, pill: 999 } as const;

// Colored glow shadow for cards/buttons. Android uses elevation; iOS uses
// shadow*. Both set so the treatment survives either platform.
export function glow(color: string, strength = 0.55) {
  return {
    shadowColor: color,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: strength,
    shadowRadius: 14,
    elevation: 8,
  };
}

// Interpolate hex stops into n band colors for dependency-free gradients.
// Lane 4j memo audit: every card crown, bar and pill re-interpolated 16
// bands on every render. Bands are pure in (stops, n), so cache them;
// the accent palette is tiny and the cache is capped regardless.
const bandCache = new Map<string, string[]>();
export function gradientBands(stops: readonly string[], n = 16): string[] {
  if (!stops.length || n <= 0) return [];
  const key = `${n}|${stops.join(',')}`;
  const hit = bandCache.get(key);
  if (hit) return hit;
  const bands = computeGradientBands(stops, n);
  if (bandCache.size >= 32) bandCache.clear();
  bandCache.set(key, bands);
  return bands;
}
function computeGradientBands(stops: readonly string[], n: number): string[] {
  if (n === 1) {
    const h = stops[0];
    return [`rgb(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)})`];
  }
  const rgb = stops.map((h) => [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ]);
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1)) * (rgb.length - 1);
    const a = Math.floor(t);
    const b = Math.min(a + 1, rgb.length - 1);
    const f = t - a;
    const c = rgb[a].map((v, k) => Math.round(v + (rgb[b][k] - v) * f));
    out.push(`rgb(${c[0]},${c[1]},${c[2]})`);
  }
  return out;
}

// Accent -> gradient pairing so every existing accent gains a full ramp.
export function gradientForAccent(accent: string): readonly string[] {
  switch (accent.toUpperCase()) {
    case palette.gold: return gradients.sovereign;
    case palette.emerald: return gradients.lagoon;
    case palette.cyan: return ['#00E5FF', '#5E35B1', '#FF4081'];
    case palette.magenta: return gradients.ember;
    case palette.violet: return gradients.nebula;
    default: return gradients.aurora;
  }
}
