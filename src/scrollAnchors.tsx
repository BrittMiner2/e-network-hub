// Scroll-to-card anchor registry (Lane 4j, Jan 1 2027). Cards register
// their node under their surface id; the shell asks for a scroll and
// this hook measures the card against the viewport, retrying while a
// lazy tab mounts or an E School lane/game flip lays out. The shell
// stays a shell: all measuring, retry and cancel logic lives here.
// Reduce-motion settings land instantly; everyone else glides smooth.
// Lane 4k: the landed card rings gold, two smooth pulses as the glide
// settles, or a still outline under reduce motion. Overlay only: no
// layout shift, no tap target, hidden from assistive tech, self-clearing.
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, findNodeHandle, View } from 'react-native';
import { anchorFocusPlan, anchorHighlightPlan, anchorRetryDelay, anchorScrollTarget, isAnchorId, resolveAnchorFocusNode } from './anchors';
import { ANCHOR_FOCUS_TARGET } from './buildFlags';
import { useScreenReaderEnabled } from './osAccessibility';
import { palette } from './design/tokens';

// RN 0.88 types View refs as ReactNativeElement; the measure surface
// is the contract this module actually uses.
type AnchorNode = {
  measure: (cb: (x: number, y: number, w: number, h: number, pageX: number, pageY: number) => void) => void;
};

export interface AnchorRegistry {
  register: (id: string, node: AnchorNode) => void;
  unregister: (id: string, node: AnchorNode) => void;
  // Lane 4m header fallback: the landed card's accessible header text
  // registers under the same surface id. Registration is always on and
  // costs nothing at rest; which node receives focus is decided at
  // send time by the device-evidence flag (default wrapper, current).
  registerHeader: (id: string, node: AnchorNode) => void;
  unregisterHeader: (id: string, node: AnchorNode) => void;
}

export interface AnchorHighlight { id: string; nonce: number; reduceMotion: boolean }
export interface AnchorContextValue {
  registry: AnchorRegistry;
  highlight: AnchorHighlight | null;
}
const AnchorRegistryContext = createContext<AnchorContextValue | null>(null);
export const AnchorRegistryProvider = AnchorRegistryContext.Provider;

// The surface id of the Anchor a card sits inside, so its GlowCard
// header can register itself as that surface's fallback focus target
// without every card threading the id through props. Null outside an
// Anchor; those headers register nothing and read as before.
const AnchorIdContext = createContext<string | null>(null);
export function useAnchorId(): string | null { return useContext(AnchorIdContext); }
export function useAnchorRegistry(): AnchorRegistry | null {
  return useContext(AnchorRegistryContext)?.registry ?? null;
}

// Wrap a card (or panel) so Finder, deck and surface links can land on
// it. collapsable false keeps Android from flattening the node away
// before measure() can see it. Unmounted cards unregister, so a lane
// flip never scrolls to a ghost.
export function Anchor(props: { id: string; children: React.ReactNode }) {
  const ctx = useContext(AnchorRegistryContext);
  const registry = ctx?.registry;
  const nodeRef = useRef<AnchorNode | null>(null);
  const ref = useCallback(
    (node: unknown) => {
      if (nodeRef.current) registry?.unregister(props.id, nodeRef.current);
      nodeRef.current = node as AnchorNode | null;
      if (nodeRef.current) registry?.register(props.id, nodeRef.current);
    },
    [registry, props.id],
  );
  const active = ctx?.highlight?.id === props.id ? ctx.highlight : null;
  const progress = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!active) return undefined;
    const plan = anchorHighlightPlan(active.reduceMotion);
    progress.stopAnimation();
    if (plan.mode === 'static') {
      // Reduce motion: still outline at full strength, no animation
      // runs at all; the scroller clears it after the hold window.
      progress.setValue(1);
      return undefined;
    }
    progress.setValue(0);
    const anim = Animated.timing(progress, {
      toValue: 1, delay: plan.delayMs, duration: plan.durationMs, useNativeDriver: true,
    });
    anim.start();
    return () => anim.stop();
  }, [active?.nonce, active?.reduceMotion, progress]);
  const plan = active ? anchorHighlightPlan(active.reduceMotion) : null;
  return (
    <View ref={ref} collapsable={false}>
      <AnchorIdContext.Provider value={props.id}>{props.children}</AnchorIdContext.Provider>
      {active && plan ? (
        <Animated.View
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          pointerEvents="none"
          style={{
            position: 'absolute', top: -4, left: -4, right: -4, bottom: -4,
            borderWidth: 2.5, borderColor: palette.gold, borderRadius: 24,
            shadowColor: palette.gold, shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.8, shadowRadius: 12, elevation: 6,
            opacity: plan.mode === 'static'
              ? plan.peakOpacity
              : progress.interpolate({
                  inputRange: [0, 0.18, 0.38, 0.58, 1],
                  outputRange: [0, plan.peakOpacity, plan.peakOpacity * 0.28, plan.peakOpacity, 0],
                }),
          }}
        />
      ) : null}
    </View>
  );
}

interface Scrollable {
  scrollTo: (opts: { y: number; animated: boolean }) => void;
  measure?: AnchorNode['measure'];
}

// Shell-side scroller. scrollYRef tracks the live offset via onScroll;
// viewportRef is the ScrollView node itself for its page position.
export function useAnchorScroller(opts: {
  scrollRef: React.RefObject<Scrollable | null>;
  scrollYRef: React.RefObject<number>;
  reduceMotion: boolean;
}): AnchorContextValue & {
  requestScroll: (surfaceId: string) => void;
  cancelScroll: () => void;
} {
  const nodes = useRef(new Map<string, AnchorNode>());
  const headerNodes = useRef(new Map<string, AnchorNode>());
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const generation = useRef(0);
  const reduceMotionRef = useRef(opts.reduceMotion);
  reduceMotionRef.current = opts.reduceMotion;
  // Lane 4l: TalkBack focus follows a landing only when a screen reader
  // is known on; unknown or off leaves the focus order untouched.
  const screenReader = useScreenReaderEnabled();
  const screenReaderRef = useRef<boolean | null>(null);
  screenReaderRef.current = screenReader;
  const [highlight, setHighlight] = useState<AnchorHighlight | null>(null);
  const highlightNonce = useRef(0);

  const registry = useRef<AnchorRegistry>({
    register: (id, node) => { if (isAnchorId(id)) nodes.current.set(id, node); },
    // Only the node that registered can unregister itself, so a lane
    // flip mounting the next card never loses to the old card leaving.
    unregister: (id, node) => {
      if (nodes.current.get(id) === node) nodes.current.delete(id);
    },
    registerHeader: (id, node) => { if (isAnchorId(id)) headerNodes.current.set(id, node); },
    unregisterHeader: (id, node) => {
      if (headerNodes.current.get(id) === node) headerNodes.current.delete(id);
    },
  }).current;

  const cancelScroll = useCallback(() => {
    generation.current += 1;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setHighlight(null);
  }, []);

  const requestScroll = useCallback((surfaceId: string) => {
    if (!isAnchorId(surfaceId)) return;
    cancelScroll();
    const gen = generation.current;
    const attempt = (n: number) => {
      const delay = anchorRetryDelay(n);
      if (delay === null || gen !== generation.current) return;
      const timer = setTimeout(() => {
        if (gen !== generation.current) return;
        const node = nodes.current.get(surfaceId);
        const scroller = opts.scrollRef.current;
        if (!node || !scroller) { attempt(n + 1); return; }
        node.measure((_x, _y, _w, _h, _px, cardPageY) => {
          if (gen !== generation.current) return;
          const land = (viewportPageY: number) => {
            if (gen !== generation.current) return;
            scroller.scrollTo({
              y: anchorScrollTarget({
                scrollY: opts.scrollYRef.current ?? 0, cardPageY, viewportPageY,
              }),
              animated: !reduceMotionRef.current,
            });
            // Ring the landed card; plan carries the reduce-motion
            // path (still outline, zero pulses). Clear on schedule,
            // generation-guarded so a newer landing owns the ring.
            const reduceMotion = reduceMotionRef.current;
            const plan = anchorHighlightPlan(reduceMotion);
            highlightNonce.current += 1;
            setHighlight({ id: surfaceId, nonce: highlightNonce.current, reduceMotion });
            const clearTimer = setTimeout(() => {
              if (gen === generation.current) setHighlight(null);
            }, plan.delayMs + plan.durationMs + 120);
            timers.current.push(clearTimer);
            // Focus landing prototype: send the focus event to the
            // landed card node once the glide settles (fast under
            // reduce motion). sendAccessibilityEvent is the current
            // RN route; setAccessibilityFocus is its deprecated twin,
            // kept only as a fallback. Generation-guarded and on the
            // same timer list, so a tab tap or newer landing cancels
            // it. Whether TalkBack settles on the card or its first
            // readable child is a device-verify gate, not claimed.
            const focusPlan = anchorFocusPlan({
              landed: true,
              screenReader: screenReaderRef.current,
              reduceMotion,
              target: ANCHOR_FOCUS_TARGET,
            });
            if (focusPlan.focus) {
              const focusTimer = setTimeout(() => {
                if (gen !== generation.current) return;
                // Default build: wrapper, exactly Lane 4l. Header only
                // when the device-evidence flag asked for it; a missing
                // requested node falls back to the other registered
                // node, never to a guess or an announce.
                const kind = resolveAnchorFocusNode(
                  focusPlan.target,
                  headerNodes.current.has(surfaceId),
                  nodes.current.has(surfaceId),
                );
                const target = kind === 'header'
                  ? headerNodes.current.get(surfaceId)
                  : kind === 'wrapper' ? nodes.current.get(surfaceId) : undefined;
                if (!target) return;
                try {
                  AccessibilityInfo.sendAccessibilityEvent(
                    target as never, 'focus');
                } catch {
                  try {
                    const tag = findNodeHandle(target as never);
                    if (typeof tag === 'number') {
                      AccessibilityInfo.setAccessibilityFocus(tag);
                    }
                  } catch { /* focus stays put; scroll already landed */ }
                }
              }, focusPlan.delayMs);
              timers.current.push(focusTimer);
            }
          };
          if (scroller.measure) {
            scroller.measure((_vx, _vy, _vw, _vh, _vpx, viewportPageY) => land(viewportPageY));
          } else {
            land(0);
          }
        });
      }, delay);
      timers.current.push(timer);
    };
    attempt(0);
  }, [cancelScroll, opts.scrollRef, opts.scrollYRef]);

  useEffect(() => cancelScroll, [cancelScroll]);
  return { registry, highlight, requestScroll, cancelScroll };
}
