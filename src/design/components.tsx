// The E Network design components, v1 (2026-12-30). Pure React Native, no
// new dependencies. Gradients render as interpolated bands; glow uses
// platform shadows. Touch targets are >= 48dp; text pairs meet WCAG AA.
// Lane 4j memo audit: leaf components with scalar props are React.memo;
// GlowCard/HeroBanner/PillButton stay plain, children and inline
// handlers change identity every render and memo would only add cost.
import React, { createContext, useCallback, useContext, useRef } from 'react';
import { Image, ImageBackground, ImageSourcePropType, Pressable, StyleSheet, Text, View } from 'react-native';
import { palette, gradients, gradientBands, gradientForAccent, glow, radius, space, type } from './tokens';
import { useAnchorId, useAnchorRegistry } from '../scrollAnchors';

// Large-text scale (1.1.6): App provides 1.18 when the setting is on;
// card titles, section labels, pills and chips scale with buttons/rows.
export const TextScaleContext = createContext(1);

// Horizontal gradient strip (rules, card crowns, progress fills).
export const GradientStrip = React.memo(function GradientStrip(props: { stops?: readonly string[]; height?: number; style?: object }) {
  const bands = gradientBands(props.stops ?? gradients.sovereign);
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants" style={[{ flexDirection: 'row', height: props.height ?? 4, overflow: 'hidden' }, props.style]}>
      {bands.map((c, i) => (
        <View key={i} style={{ flex: 1, backgroundColor: c }} />
      ))}
    </View>
  );
});

// Full-bleed hero art with a dark scrim so display type stays AA-legible.
export function HeroBanner(props: {
  image: ImageSourcePropType;
  emblem?: ImageSourcePropType;
  kicker?: string;
  title: string;
  tagline?: string;
  sub?: string;
}) {
  return (
    <View style={s.heroWrap}>
      {/* Lane 4ad: hero art is decoration, the kicker, title, tagline and
        sub text carry the meaning; the background itself stays out of
        the accessibility tree while its text children stay reachable. */}
      <ImageBackground importantForAccessibility="no" source={props.image} style={s.heroImg} imageStyle={s.heroImgRadius} resizeMode="cover">
        <View accessible={false} importantForAccessibility="no-hide-descendants" style={s.heroScrim} />
        <View style={s.heroText}>
          {props.emblem ? <EEmblem image={props.emblem} size={74} /> : null}
          {props.kicker ? <Text style={s.heroKicker}>{props.kicker}</Text> : null}
          <Text accessibilityRole="header" style={s.heroTitle}>{props.title}</Text>
          {props.tagline ? <Text style={s.heroTagline}>{props.tagline}</Text> : null}
          {props.sub ? <Text style={s.heroSub}>{props.sub}</Text> : null}
        </View>
      </ImageBackground>
      <GradientStrip stops={gradients.aurora} height={5} style={s.heroRule} />
    </View>
  );
}

// Card treatment: tinted indigo surface, accent gradient crown, accent
// border, colored glow. Drop-in for the former flat Card.
export function GlowCard(props: { title: string; accent: string; children: React.ReactNode }) {
  const scale = useContext(TextScaleContext);
  // Lane 4m: inside an Anchor, this header registers as the surface's
  // accessible fallback focus target. Registration alone changes no
  // focus order; the scroller sends focus here only in a build whose
  // device-evidence flag asked for the header (default wrapper).
  const anchorId = useAnchorId();
  const registry = useAnchorRegistry();
  const headerRef = useRef<unknown>(null);
  const setHeaderRef = useCallback((node: unknown) => {
    if (anchorId && headerRef.current) {
      registry?.unregisterHeader(anchorId, headerRef.current as never);
    }
    headerRef.current = node;
    if (anchorId && node) registry?.registerHeader(anchorId, node as never);
  }, [anchorId, registry]);
  return (
    <View style={[s.card, { borderColor: props.accent }, glow(props.accent, 0.35)]}>
      <GradientStrip stops={gradientForAccent(props.accent)} height={5} style={s.cardCrown} />
      <View style={s.cardBody}>
        <Text ref={setHeaderRef} accessible accessibilityRole="header" style={[s.cardTitle, { color: props.accent, fontSize: 13 * scale, lineHeight: 18 * scale }]}>{props.title}</Text>
        {props.children}
      </View>
    </View>
  );
}

// Section header: kicker label over a short gradient rule.
export const SectionHeader = React.memo(function SectionHeader(props: { label: string; accent?: string }) {
  const accent = props.accent ?? palette.gold;
  const scale = useContext(TextScaleContext);
  return (
    <View style={s.section}>
      <Text accessibilityRole="header" style={[s.sectionLabel, { color: accent, fontSize: 13 * scale, lineHeight: 18 * scale }]}>{props.label}</Text>
      <GradientStrip stops={gradientForAccent(accent)} height={3} style={s.sectionRule} />
    </View>
  );
});

// Primary pill button: gradient crown on raised indigo, gold label, glow.
export function PillButton(props: { label: string; accent?: string; onPress?: () => void; disabled?: boolean; hint?: string; accessibilityLabel?: string }) {
  const accent = props.accent ?? palette.gold;
  const scale = useContext(TextScaleContext);
  const disabled = props.disabled === true || !props.onPress;
  return (
    <Pressable
      onPress={props.onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={props.accessibilityLabel ?? props.label}
      accessibilityHint={props.hint}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [s.pill, { borderColor: accent, opacity: disabled ? 0.5 : pressed ? 0.75 : 1 }, glow(accent, 0.4)]}
    >
      <GradientStrip stops={gradientForAccent(accent)} height={4} style={s.pillCrown} />
      <Text style={[s.pillText, { color: accent, fontSize: 15 * scale, lineHeight: 20 * scale }]}>{props.label}</Text>
    </Pressable>
  );
}

// Small status chip with accent outline and tinted fill.
export const Chip = React.memo(function Chip(props: { label: string; accent?: string }) {
  const accent = props.accent ?? palette.cyan;
  const scale = useContext(TextScaleContext);
  return (
    <View style={[s.chip, { borderColor: accent }]}>
      <Text style={[s.chipText, { color: accent, fontSize: 12 * scale, lineHeight: 16 * scale }]}>{props.label}</Text>
    </View>
  );
});

// Gold-ringed E emblem: bundled icon art in a glowing sovereign ring.
export function EEmblem(props: { image: ImageSourcePropType; size?: number }) {
  const size = props.size ?? 64;
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants" style={[s.emblemRing, { width: size, height: size, borderRadius: size / 2 }, glow(palette.gold, 0.75)]}>
      <Image accessible={false} source={props.image} style={{ width: size - 10, height: size - 10, borderRadius: (size - 10) / 2 }} resizeMode="cover" />
      <View style={[s.emblemDot, { backgroundColor: palette.emerald }]} />
    </View>
  );
}

// Real-data sparkline as gradient-tinted bars; heights come pre-normalized
// from liveData.sparklineBars so the component never invents a shape.
export const Sparkline = React.memo(function Sparkline(props: { bars: number[]; up: boolean; height?: number }) {
  const h = props.height ?? 34;
  if (!props.bars.length) return <Text style={s.sparkEmpty}>7d sparkline unavailable from source</Text>;
  const color = props.up ? palette.emerald : palette.magenta;
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants" style={[s.sparkRow, { height: h }]}>
      {props.bars.map((v, i) => (
        <View key={i} style={[s.sparkBar, { height: Math.max(3, v * h), backgroundColor: color, opacity: 0.45 + 0.55 * (i / Math.max(1, props.bars.length - 1)) }]} />
      ))}
    </View>
  );
});

// Live/stale/error status pill with pulsing-dot styling (static dot, no
// animation dependency; color + words carry the state honestly).
export const LiveBadge = React.memo(function LiveBadge(props: { status: 'loading' | 'live' | 'stale' | 'error'; label: string; accessibilityLabel?: string }) {
  const color = props.status === 'live' ? palette.emerald : props.status === 'stale' ? palette.gold : props.status === 'error' ? palette.magenta : palette.cyan;
  return (
    <View accessible accessibilityLiveRegion="polite" accessibilityLabel={props.accessibilityLabel ?? props.label} style={[s.liveBadge, { borderColor: color }]}>
      <View accessible={false} importantForAccessibility="no-hide-descendants" style={[s.liveDot, { backgroundColor: color }]} />
      <Text style={[s.liveText, { color }]}>{props.label}</Text>
    </View>
  );
});

// Polished empty/loading block: emblem ghost, headline, honest next step.
// Lane 4p: announce=true makes the detail a polite live region, for
// loading/unreachable states that change under the reader; static
// empty states (cart, orders) stay quiet until reached.
export const EmptyState = React.memo(function EmptyState(props: { title: string; detail: string; accent?: string; announce?: boolean }) {
  const accent = props.accent ?? palette.cyan;
  return (
    <View style={[s.emptyWrap, { borderColor: accent }]}>
      <GradientStrip stops={gradientForAccent(accent)} height={3} style={s.emptyRule} />
      <Text accessibilityRole="header" style={[s.emptyTitle, { color: accent }]}>{props.title}</Text>
      <Text style={s.emptyDetail} accessibilityLiveRegion={props.announce ? 'polite' : undefined}>{props.detail}</Text>
    </View>
  );
});


const s = StyleSheet.create({
  heroWrap: { marginHorizontal: -space.xl, marginTop: -56, marginBottom: space.lg, ...glow(palette.indigo, 0.6) },
  heroImg: { minHeight: 340, justifyContent: 'flex-end' },
  heroImgRadius: { borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl },
  heroScrim: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(5,5,13,0.30)', borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl },
  heroText: { paddingHorizontal: space.xl, paddingBottom: space.xl, paddingTop: 120 },
  heroKicker: { ...type.kicker, color: palette.cyan, marginBottom: space.sm },
  heroTitle: { ...type.display, color: palette.goldBright, textShadowColor: 'rgba(0,0,0,0.85)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 8 },
  heroTagline: { ...type.tagline, color: palette.emerald, marginTop: space.sm, textShadowColor: 'rgba(0,0,0,0.9)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 6 },
  heroSub: { ...type.note, color: palette.text, marginTop: space.xs, textShadowColor: 'rgba(0,0,0,0.9)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 6 },
  heroRule: { borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl, marginTop: -5 },
  card: { backgroundColor: 'rgba(22,16,43,0.92)', borderWidth: 1.5, borderRadius: radius.lg, marginTop: space.lg, overflow: 'hidden' },
  cardCrown: { width: '100%' },
  cardBody: { padding: space.lg },
  cardTitle: { ...type.kicker, fontSize: 13, marginBottom: space.md },
  section: { marginTop: space.xxl, marginBottom: space.sm },
  sectionLabel: { ...type.kicker },
  sectionRule: { width: 72, borderRadius: radius.pill, marginTop: space.sm },
  pill: { backgroundColor: palette.cardRaised, borderWidth: 1.5, borderRadius: radius.pill, minHeight: 52, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', paddingHorizontal: space.xl, marginTop: space.sm },
  pillCrown: { position: 'absolute', top: 0, left: 0, right: 0 },
  pillText: { ...type.button, paddingVertical: space.md },
  chip: { borderWidth: 1, borderRadius: radius.pill, paddingHorizontal: space.md, paddingVertical: 5, backgroundColor: 'rgba(30,22,64,0.85)', alignSelf: 'flex-start' },
  chipText: { fontSize: 12, fontWeight: '800', letterSpacing: 0.6 },
  emblemRing: { borderWidth: 2.5, borderColor: palette.gold, backgroundColor: 'rgba(5,5,13,0.72)', alignItems: 'center', justifyContent: 'center', marginBottom: space.md },
  emblemDot: { position: 'absolute', right: 2, bottom: 4, width: 13, height: 13, borderRadius: 7, borderWidth: 2, borderColor: palette.bg },
  sparkRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 2, marginTop: space.sm },
  sparkBar: { flex: 1, borderTopLeftRadius: 2, borderTopRightRadius: 2, minWidth: 3 },
  sparkEmpty: { ...type.note, color: palette.muted, marginTop: space.sm },
  liveBadge: { flexDirection: 'row', alignItems: 'center', gap: 7, borderWidth: 1, borderRadius: radius.pill, paddingHorizontal: space.md, paddingVertical: 5, backgroundColor: 'rgba(13,10,31,0.88)', alignSelf: 'flex-start', marginTop: space.sm },
  liveDot: { width: 9, height: 9, borderRadius: 5 },
  liveText: { fontSize: 12, fontWeight: '900', letterSpacing: 0.8 },
  emptyWrap: { borderWidth: 1, borderStyle: 'dashed', borderRadius: radius.md, padding: space.lg, marginTop: space.md, backgroundColor: 'rgba(13,10,31,0.66)', overflow: 'hidden' },
  emptyRule: { position: 'absolute', top: 0, left: 0, right: 0 },
  emptyTitle: { ...type.tagline, fontSize: 15 },
  emptyDetail: { ...type.note, color: palette.muted, marginTop: space.xs },
});
