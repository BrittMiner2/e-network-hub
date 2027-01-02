// Scroll-to-card anchors (Lane 4j, Jan 1 2027; Lane 4k highlight). Pure math + timing for
// the Finder/deck/deep-link landing: a surface id names a card, the
// shell measures that card against the viewport and scrolls it into
// view. Navigation only; an anchor can never claim, buy, sign or
// publish, and an unknown or unmounted anchor simply stays put.

// Breathing room above the landed card, under the section rhythm.
export const ANCHOR_SCROLL_OFFSET = 12;

// A cross-tab landing mounts a lazy screen, flips an E School lane or
// game toggle, then lays out; each retry waits a beat longer. Same-tab
// landings measure on the first attempt. Exhausted retries stay put:
// the tab and lane are already right, only the scroll gave up.
export const ANCHOR_RETRY_DELAYS_MS = [0, 80, 240, 600, 1200] as const;

export function anchorRetryDelay(attempt: number): number | null {
  return attempt >= 0 && attempt < ANCHOR_RETRY_DELAYS_MS.length
    ? ANCHOR_RETRY_DELAYS_MS[attempt]
    : null;
}

// Anchor ids are surface ids: lowercase kebab, same shape the deep-link
// parser accepts, so a link and its card can never spell apart.
export function isAnchorId(id: unknown): id is string {
  return typeof id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);
}

// Where to scroll so the card top sits ANCHOR_SCROLL_OFFSET below the
// viewport top. Inputs are page coordinates from measure(): current
// scroll offset, card page Y, viewport page Y. Junk reads stay put at
// the current offset; the result never scrolls above the top.
export function anchorScrollTarget(input: {
  scrollY: number;
  cardPageY: number;
  viewportPageY: number;
  offset?: number;
}): number {
  const { scrollY, cardPageY, viewportPageY } = input;
  if (![scrollY, cardPageY, viewportPageY].every(Number.isFinite)) {
    return Number.isFinite(scrollY) ? Math.max(0, scrollY) : 0;
  }
  const offset = Number.isFinite(input.offset) ? (input.offset as number) : ANCHOR_SCROLL_OFFSET;
  return Math.max(0, scrollY + cardPageY - viewportPageY - offset);
}

// Landing highlight (Lane 4k): the card you asked for rings gold so the
// eye lands with the scroll. Motion on: two smooth pulses starting as
// the glide settles. Reduce motion: no pulse, no glide (the scroller
// already lands instantly); a still outline holds, then clears. The
// ring is an overlay only; it never moves layout, takes a tap, or
// speaks to assistive tech, and it clears itself either way.
export interface AnchorHighlightPlan {
  mode: 'pulse' | 'static';
  delayMs: number;
  durationMs: number;
  pulses: number;
  peakOpacity: number;
}

export function anchorHighlightPlan(reduceMotion: boolean): AnchorHighlightPlan {
  return reduceMotion
    ? { mode: 'static', delayMs: 0, durationMs: 1800, pulses: 0, peakOpacity: 1 }
    : { mode: 'pulse', delayMs: 380, durationMs: 1500, pulses: 2, peakOpacity: 0.95 };
}

// Ring opacity at an elapsed time, pure so the pulse shape is testable
// without a device. Pulse stops mirror the Animated interpolation in
// scrollAnchors.tsx: rise, dip, rise, settle to nothing. Static holds
// at peak for its whole window; outside the window both read 0.
const PULSE_STOPS: readonly (readonly [number, number])[] = [
  [0, 0], [0.18, 1], [0.38, 0.28], [0.58, 1], [1, 0],
];
export function anchorHighlightOpacity(plan: AnchorHighlightPlan, elapsedMs: number): number {
  if (!Number.isFinite(elapsedMs)) return 0;
  const t = elapsedMs - plan.delayMs;
  if (t < 0 || t > plan.durationMs) return 0;
  if (plan.mode === 'static') return plan.peakOpacity;
  const x = plan.durationMs === 0 ? 1 : t / plan.durationMs;
  for (let i = 1; i < PULSE_STOPS.length; i++) {
    const [x1, y1] = PULSE_STOPS[i];
    if (x <= x1) {
      const [x0, y0] = PULSE_STOPS[i - 1];
      const f = x1 === x0 ? 0 : (x - x0) / (x1 - x0);
      return plan.peakOpacity * (y0 + (y1 - y0) * f);
    }
  }
  return 0;
}

// OS + in-app reduce motion (Lane 4l): either switch stills the landing.
// The OS flag is tri-state; null means unread or the query failed, never
// a guessed off. Effective motion is the OR, and the source is named so
// Settings copy can tell the truth about which switch is holding.
export type ReduceMotionSource = 'both' | 'app' | 'os' | 'none';
export interface ReduceMotionResolution {
  effective: boolean;
  source: ReduceMotionSource;
  osKnown: boolean;
}
export function resolveReduceMotion(
  inApp: boolean,
  os: boolean | null | undefined,
): ReduceMotionResolution {
  const osKnown = typeof os === 'boolean';
  const osOn = os === true;
  return {
    effective: inApp === true || osOn,
    source: inApp && osOn ? 'both' : inApp ? 'app' : osOn ? 'os' : 'none',
    osKnown,
  };
}

// Settings status line, smooth and exact: names the holding switch, the
// landing it produces, and an unread system flag as unread, not off.
export function reduceMotionStatusLine(
  inApp: boolean,
  os: boolean | null | undefined,
): string {
  const r = resolveReduceMotion(inApp, os);
  if (r.source === 'both') {
    return 'On in app and system; instant landings, still outline, no pulse.';
  }
  if (r.source === 'app') {
    return r.osKnown
      ? 'On in app, off in system; instant landings, still outline, no pulse.'
      : 'On in app; system flag unread on this device; instant landings, still outline, no pulse.';
  }
  if (r.source === 'os') {
    return 'System reduce motion on; instant landings, still outline, no pulse, even with the app switch off.';
  }
  return r.osKnown
    ? 'Off in app and system; smooth glide in, gold pulse on landing.'
    : 'Off in app; system flag unread on this device; smooth glide in, gold pulse on landing.';
}

// TalkBack focus landing (Lane 4l prototype): after a card landing, move
// accessibility focus to the landed card, but only when a screen reader
// is known on; unknown or off means hands off the focus order. Reduce
// motion lands instantly, so focus follows fast; a glide gets time to
// settle first. Exhausted retries never reach here; nothing landed.
export interface AnchorFocusPlan { focus: boolean; delayMs: number; target: AnchorFocusTarget }
export function anchorFocusPlan(input: {
  landed: boolean;
  screenReader: boolean | null | undefined;
  reduceMotion: boolean;
  target?: AnchorFocusTarget;
}): AnchorFocusPlan {
  const target = input.target === 'header' ? 'header' : 'wrapper';
  if (input.landed !== true || input.screenReader !== true) {
    return { focus: false, delayMs: 0, target };
  }
  return { focus: true, delayMs: input.reduceMotion ? 120 : 650, target };
}

// Accessible header focus target (Lane 4m design, device-evidence
// gated): the Lane 4l prototype sends focus to the Anchor wrapper
// View, which is not itself an accessible element, so TalkBack may
// settle on the first readable child or nowhere clean. The fallback
// target is the landed card's own header text (GlowCard title,
// accessibilityRole header), registered under the same surface id.
// Which target a build uses is a build flag defaulting to the current
// wrapper (src/buildFlags.ts); it flips to header only on device
// evidence that the wrapper missed, never on a guess. Availability
// still rules at send time: a requested header with no registered
// header node (a panel with no GlowCard title) falls back to the
// wrapper, and a missing wrapper with a header present uses the
// header, so a landing never focuses nothing while a node exists.
export type AnchorFocusTarget = 'wrapper' | 'header';
export function resolveAnchorFocusNode(
  requested: AnchorFocusTarget,
  hasHeader: boolean,
  hasWrapper: boolean,
): AnchorFocusTarget | null {
  if (requested === 'header') {
    return hasHeader ? 'header' : hasWrapper ? 'wrapper' : null;
  }
  return hasWrapper ? 'wrapper' : hasHeader ? 'header' : null;
}
