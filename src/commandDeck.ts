// Command Deck + Surface Finder (1.1.6 century pass, Dec 30 2026 night).
// Pure functions over the on-device save: Home stops being a static poster
// and becomes a return loop that reads real progress and names the next
// bounded action. Nothing here grants rewards, claims, trades, or signs;
// every action routes to the tab where the real mechanic lives.
import type { ESchoolGame, ESchoolLane, HubRoute, HubTab } from './navigation';
import { hubSurfaceDeepLink, parseHubRoute } from './navigation';
import type { HubSettings } from './publicReadiness';
import { onboardingProgress } from './publicReadiness';
import { REWARDS_VISIBLE } from './buildFlags';
import { WATCHLIST_UPDATED_ISO, snapshotAgeSpokenLabel, snapshotIsStale } from './watchlist';
import { MARKET_REFRESH_MS } from './liveData';

export interface DeckAction {
  id: string;
  title: string;
  detail: string;
  tab: HubTab;
  // Lane 4i: E School actions name their lane so Go lands on the exact
  // stack (World/Daily/Tools/Play), never Play-by-default with a hunt.
  lane?: ESchoolLane;
  // Lane 4j: the card to scroll to on landing, a catalog surface id.
  surfaceId?: string;
  urgency: number; // higher first
}

// Urgency in plain words for the deck rows; the number stays internal.
export function deckUrgencyLabel(urgency: number): string {
  if (urgency >= 95) return 'now';
  if (urgency >= 80) return 'today';
  if (urgency >= 50) return 'next';
  return 'when ready';
}

const num = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? v : 0);
const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const rec = (v: unknown): Record<string, unknown> =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {};

// Local calendar day key, matching progression.dayKey semantics (device day).
export function localDayKey(now: Date): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Lane 4ag: counts the eager deck states, typed once here and
// guard-pinned to their lazy source constants (profiles, progression,
// enet, emojiPack, ESC cap) so no lazy module is pulled into cold
// start and no count drifts silent. Market cadence reads eager
// liveData MARKET_REFRESH_MS direct. Visible strings unchanged.
export const DECK_FRESH_START_POINTS = 600;
export const DECK_QUIZ_REWARD_POINTS = 50;
export const DECK_POINTS_PER_ENET = 10000;
export const DECK_EMOJI_DESIGN_COUNT = 16;
export const DECK_SKILL_LEVEL_CAP = 99;
const deckPointsLabel = DECK_POINTS_PER_ENET.toLocaleString('en-US');

// Briefing labels derive from the edition hour/minute they name, so
// the schedule and its spoken label can never disagree (Lane 4ag).
const briefingLabel = (hour: number, minute: number): string =>
  `${hour % 12 === 0 ? 12 : hour % 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'} ET`;
export const BRIEFING_EDITIONS = ([
  { name: 'Morning Briefing', hour: 8, minute: 0 },
  { name: 'Afternoon Briefing', hour: 12, minute: 30 },
  { name: 'Evening Briefing', hour: 19, minute: 0 },
  { name: 'After Hours Briefing', hour: 23, minute: 0 },
] as const).map((e) => ({ ...e, label: briefingLabel(e.hour, e.minute) }));

// Next briefing on the America/New_York wall clock, whatever the device zone.
// Minutes-until is wall-clock arithmetic in ET, exact except across a DST
// transition hour, and is labelled as schedule guidance, never a live claim.
export function nextBriefing(now: Date): { name: string; label: string; minutesUntil: number; today: boolean } {
  let etMinutes = now.getHours() * 60 + now.getMinutes();
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York', hour12: false, hour: '2-digit', minute: '2-digit',
    }).formatToParts(now);
    const h = Number(parts.find((p) => p.type === 'hour')?.value ?? NaN);
    const mi = Number(parts.find((p) => p.type === 'minute')?.value ?? NaN);
    if (Number.isFinite(h) && Number.isFinite(mi)) etMinutes = (h % 24) * 60 + mi;
  } catch { /* device-zone fallback above */ }
  for (const e of BRIEFING_EDITIONS) {
    const at = e.hour * 60 + e.minute;
    if (at > etMinutes) return { name: e.name, label: e.label, minutesUntil: at - etMinutes, today: true };
  }
  const first = BRIEFING_EDITIONS[0];
  return { name: first.name, label: first.label, minutesUntil: 24 * 60 - etMinutes + first.hour * 60, today: false };
}

// Board-clear at-risk (Lane 3f): last clear was last Monday and this
// week's board is still open, so the streak is live but not locked.
// Read straight off the save's boardClears with the same Monday-only,
// dedupe-and-sort honesty as progression.normalizeBoardClearHistory,
// kept local so Home never pulls the games bundle in. Done this week,
// broken, fresh, or junk history all read null; the deck never nags a
// dead streak dressed as current.
const mondayMs = (y: number, m: number, d: number): number | null => {
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1
    && date.getDate() === d && date.getDay() === 1
    ? Date.UTC(y, m - 1, d) : null;
};
// Valid Monday week keys only, deduped and sorted; junk in an old save
// can never inflate a streak or a milestone title on Home.
export function normalizedBoardClearWeeks(save: Record<string, unknown> | null): string[] {
  if (!save || !Array.isArray(save.boardClears)) return [];
  return [...new Set(save.boardClears.filter(
    (k): k is string => typeof k === 'string' && /^W\d{4}-\d{2}-\d{2}$/.test(k),
  ))].filter((k) => {
    const [y, m, d] = k.slice(1).split('-').map(Number);
    return mondayMs(y, m, d) !== null;
  }).sort();
}

// Board-clear milestone detail (Lane 3g): the same title ladder as
// progression.boardClearMilestone, read light on Home so the deck can
// name what this week's clear is climbing toward. Standing only; no
// points, no claim. Null until the first real clear lands.
export const DECK_BOARD_CLEAR_TITLES = [
  { clears: 1, title: 'First Clear' }, { clears: 4, title: 'Board Regular' },
  { clears: 8, title: 'Clean Week Runner' }, { clears: 13, title: 'Quarter Clean' },
  { clears: 26, title: 'Half-Year Hustler' }, { clears: 52, title: 'Full-Year Board Sovereign' },
] as const;
export interface DeckBoardClearMilestone {
  total: number; title: string; nextTitle: string; nextAt: number;
  remaining: number; line: string;
}
export function boardClearMilestoneDetail(
  save: Record<string, unknown> | null,
): DeckBoardClearMilestone | null {
  const total = normalizedBoardClearWeeks(save).length;
  if (!total) return null;
  const earned = [...DECK_BOARD_CLEAR_TITLES].reverse().find((t) => total >= t.clears);
  const next = DECK_BOARD_CLEAR_TITLES.find((t) => total < t.clears);
  const title = earned ? earned.title : 'No board-clear title yet';
  const remaining = next ? next.clears - total : 0;
  const line = next
    ? `Milestone; ${title} held at ${total} clear${total === 1 ? '' : 's'}, ${remaining} more to ${next.title} at ${next.clears}. One clean week at a time, pocket smooth.`
    : `Milestone; ${title} held at ${total} clears, top of the ladder. Crown steady, rhythm locked.`;
  return { total, title, nextTitle: next ? next.title : '', nextAt: next ? next.clears : 0, remaining, line };
}

const boardClearStreak = (weeks: string[]): number => {
  let streak = 1;
  for (let i = weeks.length - 1; i > 0; i--) {
    const a = mondayMs(...(weeks[i - 1].slice(1).split('-').map(Number) as [number, number, number])) ?? 0;
    const b = mondayMs(...(weeks[i].slice(1).split('-').map(Number) as [number, number, number])) ?? 0;
    if (b - a !== 604800000) break;
    streak++;
  }
  return streak;
};
const boardClearGapWeeks = (save: Record<string, unknown> | null, now: Date) => {
  const weeks = normalizedBoardClearWeeks(save);
  if (!weeks.length) return null;
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const currentWeek = `W${localDayKey(monday)}`;
  const lastWeek = weeks[weeks.length - 1];
  const gapWeeks = (Date.UTC(monday.getFullYear(), monday.getMonth(), monday.getDate())
    - (mondayMs(...(lastWeek.slice(1).split('-').map(Number) as [number, number, number])) ?? 0)) / 604800000;
  return { weeks, gapWeeks, lastWeek, currentWeek };
};

export function boardClearAtRisk(
  save: Record<string, unknown> | null, now: Date,
): { streak: number; total: number; lastWeek: string; currentWeek: string } | null {
  const read = boardClearGapWeeks(save, now);
  if (!read || read.gapWeeks !== 1) return null;
  return { streak: boardClearStreak(read.weeks), total: read.weeks.length,
    lastWeek: read.lastWeek, currentWeek: read.currentWeek };
}

// Board-clear done this week (Lane 3h): the positive twin of at-risk.
// This week's Monday is already in the history, so Home celebrates low
// and quiet instead of going silent or nagging. Exact week only; a
// future-dated clear (clock skew, restored save) never reads as done,
// and broken, fresh, or junk history reads null. Standing only.
export function boardClearDoneThisWeek(
  save: Record<string, unknown> | null, now: Date,
): { streak: number; total: number; currentWeek: string } | null {
  const read = boardClearGapWeeks(save, now);
  if (!read || read.gapWeeks !== 0) return null;
  return { streak: boardClearStreak(read.weeks), total: read.weeks.length,
    currentWeek: read.currentWeek };
}

// Streak today-open nudge (Lane 3j): the Daily lane streak calendar
// (Lane 3i) reads at-risk on Home. A live run means a daily quest was
// claimed yesterday and every day back through the run, with today
// still unclaimed; one clean quest locks the day. Read light off
// claimedGoals day keys, same honesty as progression.streakCalendar:
// valid dates only, future and weekly keys never count, duplicates
// fold to one day. Done today, broken, fresh, or junk reads null;
// the deck never nags a dead streak dressed as live. Standing only,
// pays 0, routes to the Daily lane where the real claim lives.
const validDayKey = (k: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return false;
  const [y, m, d] = k.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1
    && date.getDate() === d;
};
const claimedGoalDays = (
  save: Record<string, unknown> | null, today: string,
): Set<string> => {
  const days = new Set<string>();
  if (!save || !Array.isArray(save.claimedGoals)) return days;
  for (const key of save.claimedGoals) {
    if (typeof key !== 'string' || !key.includes('@')) continue;
    const day = key.slice(key.lastIndexOf('@') + 1);
    if (validDayKey(day) && day <= today) days.add(day);
  }
  return days;
};
export function streakTodayOpen(
  save: Record<string, unknown> | null, now: Date,
): { run: number; lastClaimedDay: string; today: string } | null {
  const today = localDayKey(now);
  const days = claimedGoalDays(save, today);
  if (days.has(today)) return null;
  let run = 0;
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  while (run < 3660 && days.has(localDayKey(cursor))) {
    run++;
    cursor.setDate(cursor.getDate() - 1);
  }
  if (!run) return null;
  const last = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  return { run, lastClaimedDay: localDayKey(last), today };
}

// Streak done today (Lane 3k): the positive twin of today-open, same
// shape as board-clear done this week. Today already carries a real
// daily-quest claim, so Home celebrates low and quiet: run counted
// back from today through real claimed days only, duplicates folded,
// future, weekly and junk keys never count. Today unclaimed, fresh,
// or junk reads null, so the two twins never speak at once. Standing
// only, pays 0, routes to the Daily lane calendar.
export function streakDoneToday(
  save: Record<string, unknown> | null, now: Date,
): { run: number; today: string } | null {
  const today = localDayKey(now);
  const days = claimedGoalDays(save, today);
  if (!days.has(today)) return null;
  let run = 0;
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  while (run < 3660 && days.has(localDayKey(cursor))) {
    run++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return { run, today };
}

// Daily streak title on the done-today card (Lane 3m), previewed on
// the today-open card (Lane 3n): the same ladder as
// progression.dailyStreakMilestone, read light on Home off the real
// claimed-day run the streak twins already counted. Standing only; no
// points, no claim, no currency rides the title.
export const DECK_DAILY_STREAK_TITLES = [
  { days: 1, title: 'First Mark' }, { days: 3, title: 'Three-Day Pocket' },
  { days: 7, title: 'Week Runner' }, { days: 14, title: 'Two-Week Rhythm' },
  { days: 30, title: 'Month of Motion' }, { days: 90, title: 'Quarter Sovereign' },
  { days: 365, title: 'Full-Year Daily Sovereign' },
] as const;
export interface DeckDailyStreakTitle {
  count: number; title: string; nextTitle: string; nextAt: number;
  remaining: number; line: string;
}
export function dailyStreakTitleDetail(rawRun: unknown): DeckDailyStreakTitle {
  const count = typeof rawRun === 'number' && Number.isFinite(rawRun)
    ? Math.max(0, Math.floor(rawRun)) : 0;
  const earned = [...DECK_DAILY_STREAK_TITLES].reverse().find((t) => count >= t.days);
  const next = DECK_DAILY_STREAK_TITLES.find((t) => count < t.days);
  const title = earned ? earned.title : 'No daily streak title yet';
  const remaining = next ? next.days - count : 0;
  const line = next
    ? `${title}; live run x${count}, ${remaining} more claim day${remaining === 1 ? '' : 's'} to ${next.title} at x${next.days}. Smooth pocket, one clean day at a time.`
    : `${title}; top of the daily streak ladder at x${count}. Crown held, rhythm steady.`;
  return { count, title, nextTitle: next ? next.title : '',
    nextAt: next ? next.days : 0, remaining, line };
}

// Title preview (Lane 3n): today still open, so the card previews
// what one clean claim today does to the title; held title at the
// live run, preview title at run x+1, unlock named only when the
// claim crosses a rung. Preview only; nothing is earned, claimed,
// or paid by looking, and a junk run folds to fresh like the ladder.
export interface DeckDailyStreakTitlePreview {
  count: number; heldTitle: string; previewCount: number;
  previewTitle: string; unlocks: boolean; nextTitle: string;
  nextAt: number; remainingAfter: number; line: string;
}
export function dailyStreakTitlePreview(
  rawRun: unknown,
): DeckDailyStreakTitlePreview {
  const held = dailyStreakTitleDetail(rawRun);
  const preview = dailyStreakTitleDetail(held.count + 1);
  const unlocks = preview.title !== held.title;
  const tail = 'Preview only, title lands when the day locks; '
    + 'standing not currency.';
  const line = unlocks
    ? `Title preview; ${held.title} held at x${held.count}, claim `
      + `today unlocks ${preview.title} at x${preview.count}. ${tail}`
    : preview.nextTitle
      ? `Title preview; ${held.title} held at x${held.count}, claim `
        + `today moves the run to x${preview.count}, `
        + `${preview.remaining} more claim `
        + `day${preview.remaining === 1 ? '' : 's'} to `
        + `${preview.nextTitle} at x${preview.nextAt}. ${tail}`
      : `Title preview; ${held.title} held at x${held.count}, claim `
        + `today moves the run to x${preview.count}, top of the daily `
        + `streak ladder held. ${tail}`;
  return { count: held.count, heldTitle: held.title,
    previewCount: preview.count, previewTitle: preview.title,
    unlocks, nextTitle: preview.nextTitle, nextAt: preview.nextAt,
    remainingAfter: preview.remaining, line };
}

// Honest login streak (Lane 3o): the deck login card and headline
// streak read the same truth as progression.streakStatus; claimed
// today or yesterday keeps the count, older, future, or junk reads 0,
// never a stale stored count dressed as a live climb. Read light off
// save.login, standing only; the Daily lane owns the real claim.
export interface DeckLoginStreak {
  count: number; state: 'done-today' | 'at-risk' | 'broken' | 'fresh';
  lastDay: string; line: string;
}
export function honestLoginStreak(
  save: Record<string, unknown> | null, now: Date,
): DeckLoginStreak {
  const login = save ? rec(save.login) : {};
  const lastDay = str(login.lastDay);
  const raw = num(login.streak);
  const count = Math.max(0, Math.floor(raw));
  const today = localDayKey(now);
  if (!validDayKey(lastDay) || count <= 0) {
    return { count: 0, state: 'fresh', lastDay,
      line: 'First claim in the Daily lane starts your streak. Bounded daily, no purchase ever.' };
  }
  const gap = Math.round((Date.parse(`${today}T00:00:00Z`)
    - Date.parse(`${lastDay}T00:00:00Z`)) / 86400000);
  if (gap === 0) return { count, state: 'done-today', lastDay,
    line: `Streak x${count} locked today; rhythm held, smooth pocket.` };
  if (gap === 1) return { count, state: 'at-risk', lastDay,
    line: `Streak at ${count}; claim today in the Daily lane to keep it climbing. Bounded daily, no purchase ever.` };
  return { count: 0, state: 'broken', lastDay,
    line: 'Streak reset; one clean claim in the Daily lane starts the climb again. Bounded daily, no purchase ever.' };
}

// Next daily quest (Lane 3m): the streak twins name the next unclaimed
// quest on today's board, in board order, read light off claimedGoals
// keys for the known daily ids only. Weekly, future, duplicate and junk
// keys never count; a clear board reads clear. Routes to the Daily lane
// where the real claim lives; the deck itself claims nothing.
export const DECK_DAILY_QUESTS = [
  { id: 'daily-fish', name: 'Daily Catch' },
  { id: 'daily-mine', name: 'Daily Ore' },
  { id: 'daily-kills', name: 'Daily Hearth Guard' },
  { id: 'daily-crafts', name: 'Daily Craft' },
  { id: 'daily-wins', name: 'Daily Victory' },
  { id: 'daily-expedition', name: 'Daily Expedition' },
  { id: 'daily-bait', name: 'Daily Baited Casts' },
] as const;
export interface DeckNextDailyQuest {
  claimed: number; total: number; nextId: string; nextName: string;
  boardClear: boolean; line: string;
}
export function nextDailyQuest(
  save: Record<string, unknown> | null, now: Date,
): DeckNextDailyQuest {
  const today = localDayKey(now);
  const keys = new Set<string>();
  if (save && Array.isArray(save.claimedGoals)) {
    for (const key of save.claimedGoals) {
      if (typeof key === 'string') keys.add(key);
    }
  }
  const claimedQuests = DECK_DAILY_QUESTS.filter((q) => keys.has(`${q.id}@${today}`));
  const next = DECK_DAILY_QUESTS.find((q) => !keys.has(`${q.id}@${today}`));
  const claimed = claimedQuests.length;
  const total = DECK_DAILY_QUESTS.length;
  const line = next
    ? `Next quest; ${next.name}, board ${claimed}/${total} claimed today; one clean rep in the Daily lane keeps the bounce.`
    : `Next quest; daily board clear ${total}/${total} today, smooth pocket; new board at midnight, rhythm held.`;
  return { claimed, total, nextId: next ? next.id : '',
    nextName: next ? next.name : '', boardClear: !next, line };
}

export function formatWait(minutes: number): string {
  if (minutes <= 0) return 'now';
  if (minutes < 60) return `in ${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `in ${h}h ${m}m` : `in ${h}h`;
}

// The return loop: read the real save, rank what is actually waiting.
// Fresh install (no save) gets the first-steps door, never invented progress.
export function commandDeck(
  save: Record<string, unknown> | null,
  settings: HubSettings,
  now: Date,
): { headline: string; actions: DeckAction[]; points: number | null; streak: number; waiting: number; totalActions: number } {
  const actions: DeckAction[] = [];
  const today = localDayKey(now);
  const ob = onboardingProgress(settings);
  if (!save) {
    actions.push({
      id: 'first-steps', urgency: 90, tab: 'E School', lane: 'Daily', surfaceId: 'daily-checklist',
      title: 'Begin; claim your first login reward',
      detail: `No save on this device yet. E School starts you at ${DECK_FRESH_START_POINTS} E Points with a ready starter deck; progress stays on this device.`,
    });
  } else {
    const mv = rec(save.multiverse);
    const trips = Array.isArray(rec(mv.minions).trips) ? (rec(mv.minions).trips as unknown[]) : [];
    const returned = trips.filter((t) => num(rec(t).endsAt) > 0 && num(rec(t).endsAt) <= now.getTime()).length;
    const travelling = trips.length - returned;
    if (returned > 0) actions.push({
      id: 'minions-returned', urgency: 100, tab: 'E School', lane: 'World', surfaceId: 'minions',
      title: `${returned} minion trip${returned === 1 ? '' : 's'} returned; claim ready`,
      detail: 'Your household is home. Claim in the World lane, Multiverse Minions, then send them back out so the loop never idles.',
    });
    else if (travelling > 0) actions.push({
      id: 'minions-out', urgency: 40, tab: 'E School', lane: 'World', surfaceId: 'minions',
      title: `${travelling} minion trip${travelling === 1 ? '' : 's'} on the road`,
      detail: 'Timers keep running while you explore. Check the World lane Minions card for return times.',
    });
    const login = rec(save.login);
    if (str(login.lastDay) !== today) actions.push({
      id: 'login', urgency: 95, tab: 'E School', lane: 'Daily', surfaceId: 'daily-checklist',
      title: 'Daily login reward unclaimed',
      detail: honestLoginStreak(save, now).line,
    });
    if (str(save.quizDay) !== today) actions.push({
      id: 'quiz', urgency: 80, tab: 'E School', lane: 'Play', surfaceId: 'quiz',
      title: 'Knowledge quiz ready',
      detail: `One question, +${DECK_QUIZ_REWARD_POINTS} E Points and a named buff on a correct answer. New question tomorrow; quiz lives in the Play lane, ESC.`,
    });
    const atRisk = boardClearAtRisk(save, now);
    if (atRisk) {
      const milestone = boardClearMilestoneDetail(save);
      actions.push({
        id: 'board-clear-at-risk', urgency: 88, tab: 'E School', lane: 'Daily', surfaceId: 'daily-checklist',
        title: `Board-clear streak x${atRisk.streak} at risk; weekly board open`,
        detail: `Last clear ${atRisk.lastWeek}, ${atRisk.total} on the record. Clear this weekly board and the climb continues in the Daily lane; smooth pocket, one clean week keeps the rhythm.${milestone ? ` ${milestone.line}` : ''}`,
      });
    } else {
      const doneWeek = boardClearDoneThisWeek(save, now);
      if (doneWeek) {
        const milestone = boardClearMilestoneDetail(save);
        actions.push({
          id: 'board-clear-done', urgency: 35, tab: 'E School', lane: 'Daily', surfaceId: 'daily-checklist',
          title: `Board-clear streak x${doneWeek.streak} done this week; rhythm locked`,
          detail: `Cleared ${doneWeek.currentWeek}, ${doneWeek.total} on the record. No nag, no claim waiting; next board opens Monday in the Daily lane, smooth pocket, see you there.${milestone ? ` ${milestone.line}` : ''}`,
        });
      }
    }
    const todayOpen = streakTodayOpen(save, now);
    if (todayOpen) actions.push({
      id: 'streak-today-open', urgency: 86, tab: 'E School', lane: 'Daily', surfaceId: 'daily-checklist',
      title: `Daily streak x${todayOpen.run} live; today still open`,
      detail: `Last daily quest claimed ${todayOpen.lastClaimedDay}, today ${todayOpen.today} unclaimed. One clean daily quest in the Daily lane locks the day and the run climbs to x${todayOpen.run + 1}; smooth pocket, steady bounce, no chase. ${nextDailyQuest(save, now).line} ${dailyStreakTitlePreview(todayOpen.run).line}`,
    });
    else {
      const doneToday = streakDoneToday(save, now);
      if (doneToday) actions.push({
        id: 'streak-done-today', urgency: 34, tab: 'E School', lane: 'Daily', surfaceId: 'daily-checklist',
        title: `Daily streak x${doneToday.run} done today; rhythm locked`,
        detail: `Today ${doneToday.today} claimed, run x${doneToday.run} on the wall. No nag, no claim waiting; tomorrow opens the next mark in the Daily lane, smooth pocket, steady bounce, see you there. Streak title; ${dailyStreakTitleDetail(doneToday.run).line} Title only, standing not currency. ${nextDailyQuest(save, now).line}`,
      });
    }
    const expedition = rec(save.expedition);
    if (str(expedition.day) === today && str(expedition.claimedDay) !== today && num(expedition.step) > 0) actions.push({
      id: 'expedition', urgency: 70, tab: 'E School', lane: 'Daily', surfaceId: 'daily-checklist',
      title: 'Expedition in motion',
      detail: 'Steps advance through real actions in both games; finish today for the bounded reward; expedition card sits in the Daily lane.',
    });
    const points = num(save.points);
    if (points >= DECK_POINTS_PER_ENET) actions.push({
      id: 'enet-threshold', urgency: 60, tab: 'E School', lane: 'Tools', surfaceId: 'enet-ledger',
      title: `${points.toLocaleString()} E Points; ENET threshold reached`,
      detail: `${deckPointsLabel} points allow purchase of 1 ENET when deployed. ENET is not deployed today; the Tools lane ledger reserves intent only, nothing converts.`,
    });
    else if (points >= DECK_POINTS_PER_ENET / 2) actions.push({
      id: 'enet-near', urgency: 30, tab: 'E School', lane: 'Tools', surfaceId: 'enet-ledger',
      title: `${points.toLocaleString()} of ${deckPointsLabel} E Points toward ENET intent`,
      detail: 'Halfway to the purchase-intent threshold. Bounded daily loops close the gap; ledger sits in the Tools lane; ENET itself is not deployed.',
    });
  }
  if (settings.showOnboarding && !ob.complete && ob.next) actions.push({
    id: 'onboarding-next', urgency: 45, tab: 'Home', surfaceId: 'first-steps',
    title: `First steps ${ob.done} of ${ob.total}; next door open`,
    detail: ob.next,
  });
  const brief = nextBriefing(now);
  actions.push({
    id: 'briefing', urgency: 50, tab: 'More', surfaceId: 'channels',
    title: `${brief.name} ${formatWait(brief.minutesUntil)} (${brief.label}${brief.today ? '' : ', tomorrow'})`,
    detail: 'Gold Standard edition on Aerick Facebook and Discord; read the dated board on the edition itself, no trigger no trade. Channels live in More.',
  });
  // Stale truth on the deck itself (Lane 4o): the watchlist card
  // states the snapshot print and its exact spoken age, and says
  // STALE plain once past the WATCHLIST_STALE_AFTER_MINUTES rule
  // (Lane 4ag names the constant, not a typed minute count), instead
  // of the old vague labelled-stale-when-old that hid a two-day-old board.
  const watchStale = snapshotIsStale(now.toISOString());
  actions.push({
    id: 'watchlist', urgency: 20, tab: 'Watchlist', surfaceId: 'watchlist-board',
    title: watchStale ? 'Watchlist board; stale snapshot, grade the call' : 'Dated watchlist board; grade the call',
    detail: `Conditional plays with trigger, stop and two targets. Snapshot printed ${WATCHLIST_UPDATED_ISO}, ${snapshotAgeSpokenLabel(now.toISOString())}; ${watchStale ? 'STALE, refresh before briefing use' : 'within its fresh window'}; education only, no trigger no trade.`,
  });
  actions.sort((a, b) => b.urgency - a.urgency);
  const points = save ? num(save.points) : null;
  const streak = honestLoginStreak(save, now).count;
  const headline = !save
    ? 'The multiverse is open; your first door is lit.'
    : actions[0] && actions[0].urgency >= 95
      ? 'Something earned is waiting on you.'
      : 'Welcome back; the loop kept your place.';
  return { headline, actions: actions.slice(0, 5), points, streak, waiting: actions.filter((a) => a.urgency >= 70).length, totalActions: actions.length };
}

// --- Surface Finder: every named surface, findable in one search ---
export interface SurfaceEntry {
  id: string;
  name: string;
  tab: HubTab;
  lane?: ESchoolLane; // E School surfaces only; shared wallet is always visible
  game?: ESchoolGame; // Play lane only (Lane 4j): which game stack mounts the card
  where: string;
  keywords: string;
  gate?: string;
}

export const SURFACE_CATALOG: SurfaceEntry[] = [
  { id: 'command-deck', name: 'Command Deck; next actions', tab: 'Home', where: 'Home, top card', keywords: 'next today return loop waiting claim' },
  { id: 'first-steps', name: 'First Steps onboarding', tab: 'Home', where: 'Home checklist', keywords: 'new start tutorial begin' },
  { id: 'live-market', name: 'Market board; real prices, honest stale states', tab: 'Home', where: `Home market board and Watchlist tab; CoinGecko, refreshes every ${MARKET_REFRESH_MS / 1000} seconds, badge states live, stale or unreachable`, keywords: 'live price btc eth sol hype aave kmno ray market coingecko sparkline' },
  { id: 'live-news', name: 'News wire; dated headlines, honest stale states', tab: 'Home', where: 'Home news wire and Ideas tab; CoinDesk Cointelegraph Decrypt BBC, badge states live, stale or unreachable', keywords: 'news headlines wire coindesk cointelegraph decrypt bbc updating' },
  { id: 'briefings', name: 'Daily Briefings schedule', tab: 'Home', where: 'Home; editions publish on Facebook and Discord', keywords: 'morning afternoon evening after hours gold standard' },
  { id: 'idea-stream', name: 'Idea Stream', tab: 'Ideas', where: 'Ideas tab; posts on Facebook', keywords: 'posts facebook stream fun fact' },
  { id: 'watchlist-board', name: 'Watchlist dated board', tab: 'Watchlist', where: 'Watchlist tab', keywords: 'trigger stop target token price conditional' },
  { id: 'proof-grader', name: 'Proof and Outcome grader', tab: 'Watchlist', where: 'Watchlist tab, second card', keywords: 'grade call checksum r multiple outcome' },
  { id: 'shared-wallet', name: 'Shared Wallet and E Points', tab: 'E School', where: 'E School, top card', keywords: 'points balance profile reset' },
  { id: 'minions', name: 'Minions; timed trips', tab: 'E School', lane: 'World', where: 'E School, World lane, Multiverse Minions', keywords: 'trip claim offline household gather minion kill' },
  { id: 'grand-exchange', name: 'Grand Exchange order book', tab: 'E School', lane: 'World', where: 'E School, World lane, Multiverse GE', keywords: 'limit order buy sell house liquidity market', gate: 'Player-to-player book needs backend' },
  { id: 'staking-vault', name: 'Staking Vault and Paper Portfolio', tab: 'E School', lane: 'World', where: 'E School, World lane, Multiverse vault card', keywords: 'stake lock paper portfolio pnl educational', gate: 'Onchain staking not deployed' },
  { id: 'realm-travel', name: 'Realm Travel Map; Aetheria', tab: 'E School', lane: 'World', where: 'E School, World lane, Multiverse realms', keywords: 'travel realm secret aetheria eden reputation' },
  { id: 'faction-alliance', name: 'Faction, Alliance, Card Trading', tab: 'E School', lane: 'World', where: 'E School, World lane, Multiverse faction card', keywords: 'my wealth love power peace alliance guild clan party squad trade escrow', gate: 'Online alliance and trading need backend' },
  { id: 'evolution', name: 'Card Level, Evolution, Capes, Prestige', tab: 'E School', lane: 'World', where: 'E School, World lane, Multiverse evolution card', keywords: 'evolve level cape patron manifest nft', gate: 'NFT mint not deployed' },
  { id: 'bazaar-mira', name: 'Cosmic Bazaar, Candy Factory, Mira, Card Pass', tab: 'E School', lane: 'World', where: 'E School, World lane, Multiverse bazaar card', keywords: 'bazaar candy npc pass eden dice karma' },
  { id: 'rifts-maps', name: 'Mystery Rifts, Treasure Maps, Journeys, Arcs', tab: 'E School', lane: 'World', where: 'E School, World lane, Multiverse get-lost card', keywords: 'rift delve map dig journey story mercy decor' },
  { id: 'profiles', name: 'Local Profiles', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, Local Profiles', keywords: 'my profile profiles standing titles stats account character identity avatar hero switch rename delete device', gate: 'Server accounts and cloud sync need backend' },
  { id: 'erainbow', name: 'E Rainbow wallet links', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, E Rainbow card', keywords: 'wallet swap vault quest fee burn airdrop' },
  { id: 'device-perks', name: 'Device Perks house lane', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, Device Perks', keywords: 'carrier plan bucket opt in perk privacy', gate: 'Sponsor and prize lanes off' },
  { id: 'ai-coach', name: 'AI Coach and lesson bank', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, AI Coach', keywords: 'coach lesson study plan learn help' },
  { id: 'heartbeat', name: 'Verdaura Heartbeat mirror', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, Heartbeat card', keywords: 'heartbeat bpm state mirror paste' },
  { id: 'insights', name: 'AI Investment Insights', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, insights card', keywords: 'investment insight ask educational dated' },
  { id: 'claimables', name: 'Claimables Radar', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, Claimables card', keywords: 'airdrop claim eligibility checker read only' },
  { id: 'quest-passport', name: 'Passport, quest unsigned proof', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, Quest Passport', keywords: 'passport proof unsigned intent verify' },
  { id: 'builder-quests', name: 'Hagerstown Builder Quests', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, Builder Quests', keywords: 'hagerstown real world quest attest', gate: 'Photo quests need human review' },
  { id: 'growth-vault', name: 'Growth Vault Companion', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, Growth Vault card', keywords: 'growth fee vault calculator split lock' },
  { id: 'creator-studio', name: 'Creator and Sponsor Draft Studio', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, Draft Studio', keywords: 'creator drop sponsor draft validate', gate: 'Publishing needs payment, sponsor, funded pool' },
  { id: 'dapp-catalog', name: 'Dapp Catalog; built vs gated', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, Dapp Catalog', keywords: 'dapp catalog built gated honest' },
  { id: 'enet-ledger', name: 'ENET Purchase Intent Ledger', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, ENET card', keywords: `enet points ${DECK_POINTS_PER_ENET} reserve intent token`, gate: 'ENET not deployed' },
  { id: 'save-transfer', name: 'Save Export and Import', tab: 'E School', lane: 'Tools', where: 'E School, Tools lane, save card', keywords: 'save load overwrite export import backup code transfer restore' },
  { id: 'daily-checklist', name: 'Daily Checklist and Return Circuit', tab: 'E School', lane: 'Daily', where: 'E School, Daily lane, daily cards', keywords: 'daily checklist circuit expedition hunt bounty event streak calendar today open done today locked streak title title preview next quest quests' },
  { id: 'streak-sync', name: 'Streak Sync; Hub, Discord, Telegram ledger', tab: 'E School', lane: 'Daily', where: 'E School, Daily lane, streak sync card', keywords: 'streak sync streaksync ledger code hub discord telegram standing preview merge confirm cancel marked days', gate: 'Standing only; no points move, nothing uploaded' },
  { id: 'achievements', name: 'Achievements, Goals, Weekly League Board', tab: 'E School', lane: 'Daily', where: 'E School, Daily lane, achievements card', keywords: 'my achievement goal collection reward claim league weekly board crowns leaderboard standing standings scoreboard rank ranking division tournament bracket playoffs champion', gate: 'Local weekly board on this device; online league and leaderboard need backend' },
  { id: 'galactic-battle', name: 'Galactic Odyssey battle vs AI', tab: 'E School', lane: 'Play', game: 'Galactic', where: 'E School, Play lane, Galactic toggle, battle card', keywords: 'battle cards deck energy shield defense defence ai tiers forfeit' },
  { id: 'local-pvp', name: 'Local PvP; pass-and-play and snapshots', tab: 'E School', lane: 'Play', game: 'Galactic', where: 'E School, Play lane, Galactic toggle, PvP card', keywords: 'pvp versus opponent snapshot pass play abandon', gate: 'Online PvP needs backend' },
  { id: 'collection-deck', name: 'Collection, Deck Builder, Packs, Fusion', tab: 'E School', lane: 'Play', game: 'Galactic', where: 'E School, Play lane, Galactic toggle, collection card', keywords: 'my deck deckbuilder cards hand loadout decklist binder lineup album pack odds pity fusion awaken sets synergy' },
  { id: 'esc-skills', name: `ESC Skills to ${DECK_SKILL_LEVEL_CAP}`, tab: 'E School', lane: 'Play', game: 'ESC', where: 'E School, Play lane, ESC toggle, skills card', keywords: 'skill train xp combo level homes spell magic attack prayer faith' },
  { id: 'esc-fishing', name: 'Fishing spots, bait, codex', tab: 'E School', lane: 'Play', game: 'ESC', where: 'E School, Play lane, ESC toggle, fishing card', keywords: 'fish species bait spot odds codex' },
  { id: 'esc-combat', name: 'Boss Ladder, Monsters, Dungeons', tab: 'E School', lane: 'Play', game: 'ESC', where: 'E School, Play lane, ESC toggle, combat cards', keywords: 'boss raid monster hunt dungeon delve drops equipment equip unequip loot enemy mob weapon gear armour armor defense defence scroll attack kill retreat' },
  { id: 'esc-crafting', name: 'Crafting, Alchemy, Refining, Shop', tab: 'E School', lane: 'Play', game: 'ESC', where: 'E School, Play lane, ESC toggle, crafting cards', keywords: 'craft recipe refine resources bank deposit withdraw shop store buffs potion elixir rune scroll herblore' },
  { id: 'esc-home', name: 'Quests and quest chain; home rooms, health and rest, companions', tab: 'E School', lane: 'Play', game: 'ESC', where: 'E School, Play lane, ESC toggle, home cards', keywords: 'my quest quests questchain mission missions tasks objective objectives adventure campaign storyline assignment home rooms health hp rest heal vitals wellbeing wellness stamina vitality endurance fitness workout exercise recovery sleep pray prayer faith companion companions pet pets specialization death respawn die' },
  { id: 'quiz', name: 'Knowledge Quiz; daily buff', tab: 'E School', lane: 'Play', game: 'ESC', where: 'E School, Play lane, ESC toggle, quiz card', keywords: 'quiz question buff knowledge daily' },
  { id: 'e-play-rewards', name: 'E Play Rewards; earn, quests, cashout, pool', tab: 'Rewards', where: 'Rewards tab; Earn, Quests, Cashout, Pool screens', keywords: 'rewards earn rp points cashout gift card paypal cash app sponsor quest offerwall pool coverage playtime', gate: 'No ad, offerwall, sponsor, or payout provider connected; pool unfunded' },
  { id: 'pro-catalog', name: 'Pro Catalog, Cart, Order Records', tab: 'Pro', where: 'Pro tab', keywords: 'buy cart order history price checkout launch free disclosure affiliate contact', gate: 'Paid checkout not connected; nothing charges' },
  { id: 'standing-permission', name: 'Standing Permission; idea stream rules', tab: 'Ideas', where: 'Ideas tab, Standing Permission card', keywords: 'permission standing approval publish facebook stream rules' },
  { id: 'about-version', name: 'About, Version, Deep Links', tab: 'More', where: 'More, About card', keywords: 'about version deep link enetworkhub build source contact' },
  { id: 'emoji-pack', name: `E Network Emoji Pack; ${DECK_EMOJI_DESIGN_COUNT} designs`, tab: 'More', where: 'More, Emoji Pack card', keywords: 'emoji sticker discord whatsapp telegram gboard pack designs', gate: 'Sticker images, not Unicode; uploads are admin/Aerick taps, no keyboard yet' },
  { id: 'channels', name: 'Channels; Facebook, X, Discord', tab: 'More', where: 'More, Channels card', keywords: 'facebook discord x email contact links social' },
  { id: 'settings', name: 'Settings; this device', tab: 'More', where: 'More, Settings card', keywords: 'settings large text motion confirm destructive' },
  { id: 'privacy-terms', name: 'Privacy and Terms, plain and exact', tab: 'More', where: 'More, Privacy and Terms cards', keywords: 'privacy terms legal data local disclosure' },
];

// Surfaces a build actually shows: the Rewards entry drops out while the
// flag hides the tab, so the Finder never routes to a dead door. Counts
// read from the catalog itself, never typed here (Lane 4ag).
export function visibleSurfaceCatalog(showRewards: boolean = REWARDS_VISIBLE): SurfaceEntry[] {
  return SURFACE_CATALOG.filter((e) => showRewards || e.tab !== 'Rewards');
}

export function searchSurfaces(query: string, limit = 6, showRewards: boolean = REWARDS_VISIBLE): SurfaceEntry[] {
  const catalog = visibleSurfaceCatalog(showRewards);
  const q = query.trim().toLowerCase();
  if (!q) return catalog.slice(0, limit);
  const terms = q.split(/\s+/).filter(Boolean);
  const scored = catalog.map((entry) => {
    const name = entry.name.toLowerCase();
    const hay = `${name} ${entry.where.toLowerCase()} ${entry.keywords} ${entry.tab.toLowerCase()}`;
    let score = 0;
    const nameWords = name.split(/[^a-z0-9]+/).filter(Boolean);
    const keywordWords = entry.keywords.split(/\s+/).filter(Boolean);
    for (const t of terms) {
      if (name.startsWith(t)) score += 5;
      // Lane 3u: an exact name word beats a substring hiding inside
      // another word, so rest lands the home rooms, not Prestige.
      else if (nameWords.includes(t)) score += 4;
      // Lane 3v: an exact keyword word beats a substring elsewhere,
      // so mission lands the quest chain, not Standing Permission,
      // and cards lands the deck, not the combat cards note.
      else if (keywordWords.includes(t)) score += 2;
      else if (name.includes(t) || hay.includes(t)) score += 1;
      else return { entry, score: -1 };
    }
    return { entry, score };
  }).filter((x) => x.score >= 0);
  scored.sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name));
  return scored.slice(0, limit).map((x) => x.entry);
}

// --- Surface Finder accessibility labels (Lane 4m audit) ---
// A result row reads as three separate stops (name row, where note,
// button), so the button label alone must carry the whole truth a
// TalkBack user acts on: what it is, where it lives, the gate if one
// holds, and that the tap lands on that card. Visible button text
// stays short; the spoken label is exact. The status line announces
// the match count as the query changes, so results never appear or
// vanish silent.
export function surfaceResultAccessibilityLabel(entry: SurfaceEntry, currentTab: HubTab): string {
  const place = entry.lane
    ? `${entry.tab} tab, ${entry.lane} lane`
    : entry.tab === currentTab ? `this tab, ${entry.tab}` : `${entry.tab} tab`;
  const gate = entry.gate ? ` Gate: ${entry.gate}.` : '';
  const action = entry.tab === currentTab && !entry.lane
    ? 'Double tap to scroll to that card on this tab.'
    : 'Double tap to open that tab and land on that card.';
  return `${entry.name}. ${place}. ${entry.where}.${gate} ${action}`;
}

// Keyboard submit (Lane 4n): the search return key opens the top
// match, never a dead key; no match or empty query just dismisses the
// keyboard so the status line and results are visible. Pure so the
// wiring in shared.tsx stays a one-line act on this decision.
export type SurfaceSubmitAction =
  | { kind: 'open'; entry: SurfaceEntry }
  | { kind: 'dismiss' };
export function surfaceSubmitAction(query: string, results: SurfaceEntry[]): SurfaceSubmitAction {
  if (!query.trim() || results.length === 0) return { kind: 'dismiss' };
  return { kind: 'open', entry: results[0] };
}

export function surfaceSearchStatusLine(query: string, resultCount: number, totalCount: number): string {
  if (!query.trim()) return `Search ${totalCount} surfaces. Results appear as you type.`;
  if (resultCount === 0) return `No surface matches ${query.trim()}. Try a shorter word.`;
  return resultCount === 1 ? '1 surface matches.' : `${resultCount} surfaces match.`;
}

// Lane 4ae: the Finder field itself speaks live query and match
// standing, not only the status line beside it. Gate order mirrors
// the wiring exact: blank first (no results shown until typing, by
// design, never a no-match), then no-match (the search key only
// dismisses the keyboard, surfaceSubmitAction), then matches shown
// under the one result cap the Finder renders. The typed query is
// counted, never echoed, so a sensitive paste is never spoken back.
export const SURFACE_SEARCH_RESULT_LIMIT = 8;
export interface SurfaceSearchFieldReadiness {
  state: 'blank' | 'matches' | 'no-match';
  label: string;
  hint: string;
}
export function surfaceSearchFieldReadiness(
  query: string, resultCount: number, totalCount: number,
): SurfaceSearchFieldReadiness {
  const hint = 'Type a word like minions, quiz, wallet or save. Matching surfaces appear below with their tab, lane and gate. Your query is counted, never echoed back.';
  const trimmed = query.trim();
  if (!trimmed) {
    return {
      state: 'blank', hint,
      label: `Search every surface in the app; blank, ${totalCount} surfaces in the catalog, no results shown until you type; starter searches below each match; pressing search now only dismisses the keyboard and opens nothing`,
    };
  }
  const typed = `${trimmed.length} character${trimmed.length === 1 ? '' : 's'} typed, not echoed back`;
  if (resultCount === 0) {
    return {
      state: 'no-match', hint,
      label: `Search every surface in the app; ${typed}; no surface matches in the ${totalCount} surface catalog; suggestion searches below each match; pressing search only dismisses the keyboard and opens nothing`,
    };
  }
  const capped = resultCount >= SURFACE_SEARCH_RESULT_LIMIT
    ? `, shown list at the ${SURFACE_SEARCH_RESULT_LIMIT} result cap, more may match`
    : '';
  return {
    state: 'matches', hint,
    label: `Search every surface in the app; ${typed}; ${resultCount} surface${resultCount === 1 ? '' : 's'} shown of ${totalCount} in the catalog${capped}; pressing search opens the top match`,
  };
}

// Finder empty state (Lane 4o): an empty query and a no-match query
// both used to dead-end at a status line. Now they offer tappable
// suggestion terms that are guaranteed to match, so the next step
// is one labelled tap instead of guessing the catalog vocabulary.
// Empty query offers starter doors; a no-match query first offers
// near-miss catalog words (a typo like minon or walet), then the
// starters. Every suggestion is verified against searchSurfaces
// before it can render, and the Rewards vocabulary stays hidden
// while its flag hides the tab.
export const SURFACE_FINDER_STARTERS = ['minions', 'quiz', 'wallet', 'save', 'boss', 'privacy'] as const;

function editDistance(a: string, b: string): number {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return rows[a.length][b.length];
}

export function surfaceFinderSuggestions(
  query: string, showRewards: boolean = REWARDS_VISIBLE,
): string[] {
  const q = query.trim().toLowerCase();
  const verified = (term: string) => searchSurfaces(term, 1, showRewards).length > 0;
  if (!q) return SURFACE_FINDER_STARTERS.filter(verified);
  if (searchSurfaces(q, 1, showRewards).length > 0) return [];
  const tokens = new Set<string>();
  for (const e of visibleSurfaceCatalog(showRewards)) {
    for (const tok of `${e.name} ${e.keywords} ${e.tab}`.toLowerCase().split(/[^a-z0-9]+/)) {
      if (tok.length >= 3) tokens.add(tok);
    }
  }
  const near = [...tokens]
    .map((tok) => ({ tok, d: editDistance(q, tok) }))
    .filter((x) => x.d <= 2 && x.tok[0] === q[0])
    .sort((a, b) => a.d - b.d || a.tok.localeCompare(b.tok))
    .map((x) => x.tok);
  const out: string[] = [];
  for (const term of [...near, ...SURFACE_FINDER_STARTERS]) {
    if (term !== q && !out.includes(term) && verified(term)) out.push(term);
    if (out.length >= 6) break;
  }
  return out;
}

// --- Deep-link resolution for every catalogued surface (Lane 4i) ---
// Every catalogued surface is reachable as
// enetworkhub://surface/<id>; resolution returns the owning tab plus
// E School lane, and the Rewards surface stays dead while its flag
// hides the tab. Unknown ids resolve null: the app stays put.
export function surfaceById(id: string, showRewards: boolean = REWARDS_VISIBLE): SurfaceEntry | null {
  return visibleSurfaceCatalog(showRewards).find((e) => e.id === id) ?? null;
}

export function surfaceRoute(entry: SurfaceEntry): HubRoute {
  return { tab: entry.tab, lane: entry.lane, game: entry.game, surfaceId: entry.id };
}

export function surfaceDeepLink(entry: SurfaceEntry): string {
  return hubSurfaceDeepLink(entry.id);
}

export function resolveHubLink(url: string, showRewards: boolean = REWARDS_VISIBLE): HubRoute | null {
  const parsed = parseHubRoute(url, showRewards);
  if (!parsed) return null;
  if (parsed.tab === null) {
    const entry = surfaceById(parsed.surfaceId, showRewards);
    return entry ? surfaceRoute(entry) : null;
  }
  return parsed;
}
