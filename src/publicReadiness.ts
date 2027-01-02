// Public-usability layer: settings, onboarding and save repair, eager
// with the shell and Command Deck. The exact privacy/legal/store copy
// lives in publicCopy.ts behind the lazy More tab (Lane 4af). Pure
// functions, no native modules,
// so every rule is unit-testable in scripts/check-progression.cjs.
// Truth rules: local-only saves, no account, no cloud, no payment taken in
// app, no online play, ENET not deployed, E Points in-app only.
import type { SaveData } from './storage';

export interface HubSettings {
  confirmDestructive: boolean;
  largeText: boolean;
  reduceMotion: boolean;
  showOnboarding: boolean;
  onboardingDone: string[];
}
export const emptySettings = (): HubSettings => ({
  confirmDestructive: true, largeText: false, reduceMotion: false,
  showOnboarding: true, onboardingDone: [],
});
export function normalizeSettings(raw: unknown): HubSettings {
  const base = emptySettings();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;
  const r = raw as Record<string, unknown>;
  return {
    confirmDestructive: typeof r.confirmDestructive === 'boolean' ? r.confirmDestructive : base.confirmDestructive,
    largeText: typeof r.largeText === 'boolean' ? r.largeText : base.largeText,
    reduceMotion: typeof r.reduceMotion === 'boolean' ? r.reduceMotion : base.reduceMotion,
    showOnboarding: typeof r.showOnboarding === 'boolean' ? r.showOnboarding : base.showOnboarding,
    onboardingDone: Array.isArray(r.onboardingDone)
      ? [...new Set(r.onboardingDone.filter((x): x is string => typeof x === 'string'))].slice(0, 32)
      : [],
  };
}
export const toggleSetting = (s: HubSettings, key: 'confirmDestructive' | 'largeText' | 'reduceMotion' | 'showOnboarding'): HubSettings =>
  ({ ...s, [key]: !s[key] });

// Lane 4ae: the four More settings toggles speak as switches with an
// exact checked state, visible labels unchanged. Checked mirrors
// the stored setting the handler flips, nothing wider: reduce
// motion checked is the app switch only, with the effective
// app-or-system standing carried in the label from the caller's
// single-source status line; first steps checked is the shown
// setting, with completion standing named because Home hides a
// completed checklist either way. A tap flips only this switch,
// exactly as toggleSetting does; every other setting stands.
export type HubSettingToggleKey = 'confirmDestructive' | 'largeText' | 'reduceMotion' | 'showOnboarding';
export interface SettingsToggleReadiness {
  key: HubSettingToggleKey;
  role: 'switch';
  checked: boolean;
  label: string;
  hint: string;
}
export function settingsToggleReadiness(
  settings: HubSettings,
  key: HubSettingToggleKey,
  extras: { reduceMotionStatus?: string } = {},
): SettingsToggleReadiness {
  const checked = settings[key] === true;
  const standing = checked ? 'on, checked' : 'off, not checked';
  const flip = checked ? 'tap turns it off' : 'tap turns it on';
  if (key === 'confirmDestructive') {
    return {
      key, role: 'switch', checked,
      label: `Destructive confirmation switch; ${standing}; ${flip}; ${checked ? 'destructive actions that read this switch ask for a confirming tap first' : 'destructive actions that read this switch act on the first tap, no confirming tap asked'}; only this switch flips`,
      hint: 'Flips only the destructive confirmation setting on this device.',
    };
  }
  if (key === 'largeText') {
    return {
      key, role: 'switch', checked,
      label: `Large text switch; ${standing}; ${flip}; buttons, rows and titles ${checked ? 'scale up now' : 'sit at standard size now'}, applied immediately across the app and kept on this device; only this switch flips`,
      hint: 'Android system font scaling stacks on top either way.',
    };
  }
  if (key === 'reduceMotion') {
    const effective = extras.reduceMotionStatus
      ? ` Effective standing: ${extras.reduceMotionStatus}`
      : ' Your system reduce-motion setting also counts; either one on keeps landings still.';
    return {
      key, role: 'switch', checked,
      label: `App reduce motion switch; ${standing}; ${flip}; checked reads the app switch only, never the system flag.${effective} Only this switch flips`,
      hint: 'Your system reduce-motion setting also counts; either one on keeps landings still.',
    };
  }
  const ob = onboardingProgress(settings);
  const homeStanding = ob.complete
    ? 'the checklist is complete, so Home hides it either way until progress resets'
    : checked ? 'the checklist shows on Home' : 'the checklist stays hidden on Home';
  return {
    key, role: 'switch', checked,
    label: `First steps checklist switch; ${checked ? 'shown, checked' : 'hidden, not checked'}; ${ob.done} of ${ob.total} done; ${checked ? 'tap hides it' : 'tap shows it'} on Home; ${homeStanding}; only this switch flips`,
    hint: 'Flips only the first steps shown setting; checklist progress stands either way.',
  };
}

// First-run path: five concrete doors, each completable in under a minute,
// ordered so a new player earns, plays, then explores. No reward is granted
// for onboarding itself; the games pay their own bounded rewards.
export const ONBOARDING_STEPS = [
  { id: 'claim-daily', title: 'Claim today login reward', where: 'E School, top cards', why: 'Your first E Points, bounded daily, no purchase ever needed.' },
  { id: 'first-battle', title: 'Play one Galactic Odyssey battle', where: 'E School, Galactic toggle', why: 'Starter deck is ready; learn energy, shield, and keywords by playing.' },
  { id: 'first-skill', title: 'Train one ESC skill action', where: 'E School, ESC toggle', why: 'Homes, not bases; skills grow to 99 with combo and knowledge bonuses.' },
  { id: 'send-minion', title: 'Send a minion on a task', where: 'E School, Multiverse Minions', why: 'Timed trips keep working while you explore; claim when the timer ends.' },
  { id: 'export-save', title: 'Export a save backup code', where: 'E School, save card', why: 'Progress lives on this device only; the code is your backup and transfer key.' },
] as const;
export function onboardingProgress(s: HubSettings): { done: number; total: number; next: string | null; complete: boolean } {
  const ids = ONBOARDING_STEPS.map((x) => x.id);
  const done = ids.filter((id) => s.onboardingDone.includes(id)).length;
  const next = ONBOARDING_STEPS.find((x) => !s.onboardingDone.includes(x.id));
  return { done, total: ids.length, next: next ? `${next.title} (${next.where})` : null, complete: done === ids.length };
}
export function completeOnboardingStep(s: HubSettings, id: string): HubSettings {
  if (!ONBOARDING_STEPS.some((x) => x.id === id) || s.onboardingDone.includes(id)) return s;
  const onboardingDone = [...s.onboardingDone, id];
  return { ...s, onboardingDone, showOnboarding: onboardingDone.length < ONBOARDING_STEPS.length ? s.showOnboarding : false };
}

// Save repair/migration: never trust a stored payload blindly. Clamp numeric
// fields to finite non-negative, drop malformed collections to empty, keep
// unknown keys (forward compatibility), and report every repair so the UI
// can say plainly what was fixed instead of silently resetting progress.
const NUMERIC_FIELDS = ['points', 'karma', 'score', 'wins', 'fullDeckWins', 'packsOpened', 'deaths', 'buffActions', 'pity', 'battleStreak', 'bestStreak', 'escStreak'];
const RECORD_FIELDS = ['owned', 'xp', 'inv', 'bank', 'counts', 'equipped', 'fishLog', 'sockets', 'homeUp', 'baseUp', 'cardUp', 'foils', 'companions', 'cardAwaken', 'monsterKills', 'specs', 'enchants'];
const ARRAY_FIELDS = ['deck', 'claimed', 'claimedAchievements', 'claimedGoals', 'boardClears', 'claimedSets', 'claimedBoss', 'claimedCollection', 'claimedEvents', 'claimedBounties', 'builderClaimed', 'completedLessons'];
export const POINTS_CAP = 10000000;
export function repairSave(raw: unknown): { save: SaveData; repairs: string[] } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { save: {}, repairs: ['save was not an object; started fresh fields, nothing else touched'] };
  }
  const save: SaveData = { ...(raw as SaveData) };
  const repairs: string[] = [];
  for (const f of NUMERIC_FIELDS) {
    const v = save[f];
    if (v === undefined) continue;
    if (typeof v !== 'number' || !Number.isFinite(v)) { delete save[f]; repairs.push(`${f} was not a finite number; reset to default`); }
    else if (v < 0) { save[f] = 0; repairs.push(`${f} was negative; clamped to 0`); }
    else if (f === 'points' && v > POINTS_CAP) { save[f] = POINTS_CAP; repairs.push(`points exceeded the ${POINTS_CAP} sanity cap; clamped`); }
    else if (!Number.isInteger(v)) { save[f] = Math.floor(v); repairs.push(`${f} was fractional; floored`); }
  }
  for (const f of RECORD_FIELDS) {
    const v = save[f];
    if (v === undefined) continue;
    if (!v || typeof v !== 'object' || Array.isArray(v)) { delete save[f]; repairs.push(`${f} was malformed; reset to empty`); continue; }
    const rec = { ...(v as Record<string, unknown>) };
    let changed = false;
    for (const [k, val] of Object.entries(rec)) {
      if (typeof val === 'number' && (!Number.isFinite(val) || val < 0)) { delete rec[k]; changed = true; }
    }
    if (changed) { save[f] = rec; repairs.push(`${f} held invalid counts; those entries were dropped`); }
  }
  for (const f of ARRAY_FIELDS) {
    const v = save[f];
    if (v === undefined) continue;
    if (!Array.isArray(v)) { delete save[f]; repairs.push(`${f} was not a list; reset to empty`); continue; }
    const clean = [...new Set(v.filter((x): x is string => typeof x === 'string'))];
    if (clean.length !== v.length) { save[f] = clean; repairs.push(`${f} held duplicate or invalid entries; cleaned`); }
  }
  if (Array.isArray(save.deck) && (save.deck as string[]).length > 30) {
    save.deck = (save.deck as string[]).slice(0, 30);
    repairs.push('deck exceeded 30 cards; trimmed to the first 30');
  }
  return { save, repairs };
}
