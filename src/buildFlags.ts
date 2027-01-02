// Build visibility flags (Jan 1, 2027 P0 Play-readiness lane).
// E Play Rewards is a local prototype ledger with no ad, offerwall, sponsor,
// or payout provider connected and an unfunded pool, so it is HIDDEN by
// default in every build, including the Play build. It only appears when a
// build explicitly sets EXPO_PUBLIC_REWARDS_VISIBLE=true (internal testing);
// flipping it on for a public build requires the provider, funding, age,
// tax, and Play policy gates in the rewards legal checklist to close first.
// Pure module: no native imports, unit-tested in scripts/check-progression.cjs.

export function rewardsVisible(envValue?: string): boolean {
  const v = envValue ?? (typeof process !== 'undefined' ? process.env?.EXPO_PUBLIC_REWARDS_VISIBLE : undefined);
  return v === 'true';
}

export const REWARDS_VISIBLE: boolean = rewardsVisible();

export function visibleTabs<T extends string>(tabs: readonly T[], showRewards: boolean = REWARDS_VISIBLE): T[] {
  return tabs.filter((t) => showRewards || t !== 'Rewards');
}

export function isTabVisible(tab: string, showRewards: boolean = REWARDS_VISIBLE): boolean {
  return showRewards || tab !== 'Rewards';
}

// Anchor focus target (Lane 4m): TalkBack focus after a card landing
// goes to the Anchor wrapper today (Lane 4l prototype). The accessible
// header fallback is built and registered, but a build only uses it
// when EXPO_PUBLIC_ANCHOR_FOCUS_TARGET=header is set explicitly, which
// happens on device evidence that the wrapper does not take focus on
// Aerick moto g with TalkBack on, and not before. Default is the
// current wrapper in every build; any other value, junk included,
// keeps the current behaviour. Internal device-evidence switch, not a
// user setting and not a feature claim either way.
export type AnchorFocusTargetFlag = 'wrapper' | 'header';
export function anchorFocusTarget(envValue?: string): AnchorFocusTargetFlag {
  const v = envValue ?? (typeof process !== 'undefined' ? process.env?.EXPO_PUBLIC_ANCHOR_FOCUS_TARGET : undefined);
  return v === 'header' ? 'header' : 'wrapper';
}

export const ANCHOR_FOCUS_TARGET: AnchorFocusTargetFlag = anchorFocusTarget();
