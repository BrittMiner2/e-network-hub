// Interlocking progression loops shared by ESC and Galactic Odyssey.
// Pure logic only; App owns state and persistence. Ethical bounds throughout:
// E Points only, visible odds, once-only or once-per-period claims, capped
// multipliers, no real-money gambling, no pay-to-win, no fake players.
import { ACTIONS, ALL_RESOURCES, ESC_START_ENERGY, ESC_START_HEALTH, FISH_SPECIES, GOALS, HOME_ROOMS, MONSTERS, MONSTER_KILL_ATTACK_XP, RECIPES, RESPAWN, ROOM_EFFECTS, SKILLS, SKILL_ACTION_ENERGY_COST, FishSpecies, Metrics, Skill, levelFromXp } from './esc';
import { CARDS, REALMS, RARITY_ORDER, GCard, Rarity, cardById, cardKeyword, deckKeywords, validateDeck, KEYWORD_CAPS, PACK_COST, PACK_SIZE, cardEffect, isDefense, DECK_MAX, AI_DECK, BATTLE_HEALTH_CAP, BATTLE_SHIELD_CAP, BATTLE_HAND_MAX } from './galactic';

// ---------- Calendar periods (local date) ----------
const pad = (n: number) => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export function weekKey(d = new Date()): string {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const dow = (x.getDay() + 6) % 7; // Monday = 0
  x.setDate(x.getDate() - dow);
  return `W${dayKey(x)}`;
}
export const periodKey = (period: 'daily' | 'weekly', d = new Date()) => (period === 'daily' ? dayKey(d) : weekKey(d));
export function daysBetween(a: string, b: string): number {
  const pa = a.split('-').map(Number); const pb = b.split('-').map(Number);
  if (pa.length !== 3 || pb.length !== 3) return 999;
  return Math.round((Date.UTC(pb[0], pb[1] - 1, pb[2]) - Date.UTC(pa[0], pa[1] - 1, pa[2])) / 86400000);
}
const dateSeed = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
const pickByDate = <T,>(items: T[], salt: number, d = new Date()): T => items[Math.abs(dateSeed(d) * 31 + salt * 17) % items.length];

// ---------- Daily login, streak, comeback (bounded) ----------
export const LOGIN_REWARDS = [50, 75, 100, 125, 150, 200, 300]; // 7-day cycle, then repeats
export const LOGIN_COMEBACK_CAP = 250;
export const LOGIN_COMEBACK_MIN_GAP_DAYS = 3;
export interface LoginState { lastDay: string; streak: number; }
export function loginOffer(state: LoginState, today = dayKey()) {
  if (state.lastDay === today) return { claimable: false, streak: state.streak, reward: 0, comeback: 0, gap: 0 };
  const gap = state.lastDay ? daysBetween(state.lastDay, today) : 0;
  const streak = gap === 1 ? state.streak + 1 : 1;
  const reward = LOGIN_REWARDS[(streak - 1) % LOGIN_REWARDS.length];
  const comeback = gap >= LOGIN_COMEBACK_MIN_GAP_DAYS ? Math.min(LOGIN_COMEBACK_CAP, 50 + gap * 10) : 0; // capped comeback bonus
  return { claimable: true, streak, reward, comeback, gap };
}

// Lane 4r spoken labels for Daily/Tools claim and select buttons.
// A button that cannot pay must never speak "Claim": claimed and
// incomplete states name the subject, the standing progress and that
// a tap explains, matching the handlers that refuse with a message.
export type ClaimButtonState = 'ready' | 'claimed' | 'incomplete';
// Lane 4u: one spoken shape for every readiness button, whatever its
// visible verb (Claim, Celebrate, Complete, Run, a journey choice, a
// branching fork). Ready speaks the verb, subject, reward and exact
// standing; claimed and incomplete never speak the verb, tap explains.
export function readinessAccessibilityLabel(verb: string, subject: string, state: ClaimButtonState, reward?: number, detail?: string, doneWord = 'already claimed'): string {
  const tail = detail ? `; ${detail}` : '';
  if (state === 'ready') return `${verb} ${subject}${reward ? `; plus ${reward} E Points` : ''}${tail}`;
  if (state === 'claimed') return `${subject} ${doneWord}${tail}; tap explains, no second payout`;
  return `${subject} not ready yet${tail}; tap explains what is missing`;
}
export function claimAccessibilityLabel(subject: string, state: ClaimButtonState, reward?: number, detail?: string): string {
  return readinessAccessibilityLabel('Claim', subject, state, reward, detail);
}
export function selectedOptionAccessibilityLabel(group: string, option: string, selected: boolean): string {
  return `${group}; ${option}; ${selected ? 'currently selected' : 'not selected, tap to select'}`;
}
// Lane 4s spoken labels for World and Play ESC repeated buttons: every
// repeated Buy, Sell, Equip, Socket, Send and Claim names its subject
// and real state, and a tap that cannot act never speaks the action.
export function subjectActionAccessibilityLabel(action: string, subject: string, detail?: string): string {
  return `${action} ${subject}${detail ? `; ${detail}` : ''}`;
}
export function unavailableActionAccessibilityLabel(subject: string, reason: string): string {
  return `${subject}; ${reason}; tap explains`;
}
// Lane 4s ESC empty states: inventory, sockets and gems stop
// dead-ending on plain notes; copy is state-aware and honest.
export function escInventoryEmptyCopy(bankItems: number): { title: string; detail: string } {
  const banked = Math.max(0, Math.floor(bankItems));
  return banked > 0
    ? { title: 'Inventory empty; bank is holding your goods', detail: `${banked} item kind${banked === 1 ? '' : 's'} sit in the bank below. Withdraw all to carry them again, or train a skill above to gather fresh stock.` }
    : { title: 'Inventory and bank both empty', detail: 'Train a skill above to gather your first items; Fishing, Mining and Woodcutting pay stock you can craft, socket, sell or bank. Homes, not bases; everything here is E Points only.' };
}
export function escSocketsEmptyCopy(gemsHeld: number): { title: string; detail: string } {
  const gems = Math.max(0, Math.floor(gemsHeld));
  return gems > 0
    ? { title: 'No gems socketed yet', detail: `You hold ${gems} socket gem${gems === 1 ? '' : 's'}; socket one into an equipped slot below and its bonus applies while socketed. The gem is consumed.` }
    : { title: 'No sockets filled, no gems held', detail: 'Monster drop tables and Jewelcrafting supply socket gems. Socketing consumes the gem and its bonus applies while socketed; enchantment scrolls below are the permanent track.' };
}
export const MONSTER_STREAK_BONUS_CAP = 25;
export const BATTLE_STREAK_BONUS_CAP = 30;
export const QUIZ_REWARD_POINTS = 50;

// ---------- Daily quest board and honest streaks (Lane 3b) ----------
// A streak only reads alive while it is alive: claimed today (done) or
// yesterday (at risk, one claim keeps the rhythm). Older than that the
// board says broken and shows 0, never a stale count dressed as current.
export interface StreakStatus { count: number; state: 'done-today' | 'at-risk' | 'broken' | 'fresh'; gap: number; }
export function streakStatus(lastDay: string, count: number, today = dayKey()): StreakStatus {
  // Lane 3o audit: junk counts and future-dated marks (restored save,
  // clock skew) fold to fresh/broken, never a live run dressed current;
  // same honesty the deck twins and Telegram calendar already read.
  const clean = typeof count === 'number' && Number.isFinite(count)
    ? Math.floor(count) : 0;
  if (!lastDay || clean <= 0) return { count: 0, state: 'fresh', gap: 0 };
  const gap = daysBetween(lastDay, today);
  if (gap === 0) return { count: clean, state: 'done-today', gap: 0 };
  if (gap === 1) return { count: clean, state: 'at-risk', gap };
  return { count: 0, state: 'broken', gap };
}
export const nextStreakCount = (lastDay: string, count: number, today = dayKey()): number =>
  lastDay === today ? count : streakStatus(lastDay, count, today).state === 'at-risk' ? count + 1 : 1;

// ---------- Daily streak milestone titles (Lane 3l) ----------
// The live daily run earns a standing title, nothing else: no points,
// no claim, no timer. The ladder reads the honest streak count only
// (done today or at risk; a broken run reads 0 and holds no title), so
// a stale count can never dress up as a current crown. Next-title
// distance is exact in claim days, one clean day at a time.
export const DAILY_STREAK_TITLES = [
  { days: 1, title: 'First Mark' }, { days: 3, title: 'Three-Day Pocket' },
  { days: 7, title: 'Week Runner' }, { days: 14, title: 'Two-Week Rhythm' },
  { days: 30, title: 'Month of Motion' }, { days: 90, title: 'Quarter Sovereign' },
  { days: 365, title: 'Full-Year Daily Sovereign' },
];
export interface DailyStreakMilestone {
  count: number; title: string; nextTitle: string; nextAt: number;
  remaining: number; line: string;
}
export function dailyStreakMilestone(rawCount: unknown): DailyStreakMilestone {
  const count = Number.isFinite(rawCount as number)
    ? Math.max(0, Math.floor(rawCount as number)) : 0;
  const earned = [...DAILY_STREAK_TITLES].reverse().find((t) => count >= t.days);
  const next = DAILY_STREAK_TITLES.find((t) => count < t.days);
  const title = earned ? earned.title : 'No daily streak title yet';
  const remaining = next ? next.days - count : 0;
  const line = next
    ? `${title}; live run x${count}, ${remaining} more claim day${remaining === 1 ? '' : 's'} to ${next.title} at x${next.days}. Smooth pocket, one clean day at a time.`
    : `${title}; top of the daily streak ladder at x${count}. Crown held, rhythm steady.`;
  return { count, title, nextTitle: next ? next.title : '',
    nextAt: next ? next.days : 0, remaining, line };
}

export interface DailyQuestRow {
  id: string; name: string; current: number; target: number; reward: number;
  percent: number; complete: boolean; claimed: boolean; claimable: boolean; claimKey: string;
}
export interface DailyQuestBoard {
  day: string; rows: DailyQuestRow[]; claimableCount: number; claimableReward: number;
  claimedCount: number; totalReward: number; streak: StreakStatus; line: string;
  title: string; nextTitle: string; remaining: number;
}
export function dailyQuestBoard(
  metrics: Metrics, snaps: GoalSnapshots, claimedGoals: string[],
  goalStreak: { lastDay: string; count: number }, d = new Date(),
): DailyQuestBoard {
  const day = dayKey(d);
  const rows = GOALS.filter((g) => g.period === 'daily').map((g) => {
    const current = Math.min(periodProgress(g.metric, 'daily', metrics, snaps, d), g.target);
    const claimKey = goalClaimKey(g.id, 'daily', d);
    const claimed = claimedGoals.includes(claimKey);
    const complete = current >= g.target;
    return { id: g.id, name: g.name, current, target: g.target, reward: g.reward,
      percent: Math.round((current / g.target) * 100), complete, claimed,
      claimable: complete && !claimed, claimKey };
  });
  const claimable = rows.filter((r) => r.claimable);
  const streak = streakStatus(goalStreak.lastDay, goalStreak.count, day);
  const line = claimable.length
    ? `${claimable.length} daily quest${claimable.length === 1 ? '' : 's'} ready to claim, +${claimable.reduce((sum, r) => sum + r.reward, 0)} E Points on the table; take the win, keep the rhythm.`
    : rows.every((r) => r.claimed)
      ? 'Daily board clear; every quest claimed, smooth work. New board at midnight.'
      : streak.state === 'at-risk'
        ? `Streak x${streak.count} is live but not locked; claim one daily quest today and the climb continues.`
        : 'Daily board open; one clean quest starts the streak, small steps, steady pocket.';
  const milestone = dailyStreakMilestone(streak.count);
  return { day, rows, claimableCount: claimable.length,
    claimableReward: claimable.reduce((sum, r) => sum + r.reward, 0),
    claimedCount: rows.filter((r) => r.claimed).length,
    totalReward: rows.reduce((sum, r) => sum + r.reward, 0), streak,
    title: milestone.title, nextTitle: milestone.nextTitle,
    remaining: milestone.remaining,
    line: `${line} Streak title; ${milestone.line}` };
}

// ---------- Claim-all daily board sweep (Lane 3c) ----------
// One tap banks every claimable daily quest exactly once: keys already in
// claimedGoals are skipped even if a stale board still lists them, the
// streak bumps once for the day (never per quest), and a second sweep on
// the same board pays 0. Weekly goals keep their own confirmed sweep
// below (Lane 3d). Reward is the board sum, nothing minted extra.
export interface ClaimAllResult {
  count: number; reward: number; claimedGoals: string[];
  goalStreak: { lastDay: string; count: number }; line: string;
}
export function claimAllDailyQuests(
  board: DailyQuestBoard, claimedGoals: string[],
  goalStreak: { lastDay: string; count: number },
): ClaimAllResult {
  const fresh = board.rows.filter((r) => r.claimable && !claimedGoals.includes(r.claimKey));
  const reward = fresh.reduce((sum, r) => sum + r.reward, 0);
  const streak = fresh.length && goalStreak.lastDay !== board.day
    ? { lastDay: board.day, count: nextStreakCount(goalStreak.lastDay, goalStreak.count, board.day) }
    : goalStreak;
  const line = fresh.length
    ? `Claim-all sweep banked ${fresh.length} daily quest${fresh.length === 1 ? '' : 's'}, +${reward} E Points; board ${board.claimedCount + fresh.length}/${board.rows.length} claimed, streak x${streak.count}. Smooth pocket, clean board.`
    : board.rows.every((r) => r.claimed || claimedGoals.includes(r.claimKey))
      ? 'Daily board already clear; every quest claimed, nothing left to sweep. New board at midnight.'
      : 'Nothing claimable yet; finish one daily quest and the sweep unlocks. Small steps, steady pocket.';
  return { count: fresh.length, reward,
    claimedGoals: [...claimedGoals, ...fresh.map((r) => r.claimKey)],
    goalStreak: streak, line };
}

// ---------- Weekly quest board, confirmed claim-all, board-clear (Lane 3d) ----------
// Weekly rewards are the bigger bag, so the sweep is two-tap by design:
// the first call only arms the confirm (pays 0, claims nothing, names the
// exact count and reward), the confirmed call banks each claimable weekly
// goal exactly once. boardClear is the honest end state: every weekly row
// claimed for this week, whether by sweep or one by one. A partial board
// never reads clear, and a second confirmed sweep pays 0.
export interface WeeklyQuestBoard {
  week: string; rows: DailyQuestRow[]; claimableCount: number;
  claimableReward: number; claimedCount: number; totalReward: number;
  boardClear: boolean; line: string;
}
export function weeklyQuestBoard(
  metrics: Metrics, snaps: GoalSnapshots, claimedGoals: string[], d = new Date(),
): WeeklyQuestBoard {
  const week = periodKey('weekly', d);
  const rows = GOALS.filter((g) => g.period === 'weekly').map((g) => {
    const current = Math.min(periodProgress(g.metric, 'weekly', metrics, snaps, d), g.target);
    const claimKey = goalClaimKey(g.id, 'weekly', d);
    const claimed = claimedGoals.includes(claimKey);
    const complete = current >= g.target;
    return { id: g.id, name: g.name, current, target: g.target, reward: g.reward,
      percent: Math.round((current / g.target) * 100), complete, claimed,
      claimable: complete && !claimed, claimKey };
  });
  const claimable = rows.filter((r) => r.claimable);
  const claimedCount = rows.filter((r) => r.claimed).length;
  const boardClear = rows.length > 0 && claimedCount === rows.length;
  const line = boardClear
    ? `Weekly board clear; all ${rows.length} weekly quests claimed for ${week}, smooth work. New board Monday.`
    : claimable.length
      ? `${claimable.length} weekly quest${claimable.length === 1 ? '' : 's'} ready, +${claimable.reduce((sum, r) => sum + r.reward, 0)} E Points; board ${claimedCount}/${rows.length} claimed. Confirm the sweep and bank the week clean.`
      : `Weekly board open; ${claimedCount}/${rows.length} claimed for ${week}. One clean quest at a time, steady pocket, the week is yours to climb.`;
  return { week, rows, claimableCount: claimable.length,
    claimableReward: claimable.reduce((sum, r) => sum + r.reward, 0),
    claimedCount, totalReward: rows.reduce((sum, r) => sum + r.reward, 0),
    boardClear, line };
}
export interface ClaimAllWeeklyResult {
  count: number; reward: number; claimedGoals: string[];
  needsConfirm: boolean; boardClear: boolean; line: string;
}
export function claimAllWeeklyQuests(
  board: WeeklyQuestBoard, claimedGoals: string[], confirmed = false,
): ClaimAllWeeklyResult {
  const fresh = board.rows.filter((r) => r.claimable && !claimedGoals.includes(r.claimKey));
  const claimedAfter = board.rows.filter((r) => r.claimed || claimedGoals.includes(r.claimKey)).length
    + fresh.length;
  const boardClearAfter = board.rows.length > 0 && claimedAfter === board.rows.length;
  if (fresh.length && !confirmed) {
    const reward = fresh.reduce((sum, r) => sum + r.reward, 0);
    return { count: 0, reward: 0, claimedGoals, needsConfirm: true,
      boardClear: board.boardClear,
      line: `Confirm weekly claim-all: ${fresh.length} weekly quest${fresh.length === 1 ? '' : 's'}, +${reward} E Points for ${board.week}; tap confirm to bank it${boardClearAfter ? ' and clear the weekly board' : ''}. Nothing claimed yet.` };
  }
  const reward = fresh.reduce((sum, r) => sum + r.reward, 0);
  const line = fresh.length
    ? `Weekly claim-all banked ${fresh.length} quest${fresh.length === 1 ? '' : 's'}, +${reward} E Points; board ${claimedAfter}/${board.rows.length} claimed${boardClearAfter ? '; weekly board clear, smooth work, new board Monday' : ''}. Clean pocket, week handled.`
    : boardClearAfter
      ? 'Weekly board already clear; every weekly quest claimed, nothing left to sweep. New board Monday.'
      : 'No weekly quest claimable yet; finish one and the confirmed sweep unlocks. Small steps, steady pocket.';
  return { count: fresh.length, reward,
    claimedGoals: [...claimedGoals, ...fresh.map((r) => r.claimKey)],
    needsConfirm: false, boardClear: boardClearAfter, line };
}

// ---------- Board-clear streak and history (Lane 3e) ----------
// A cleared weekly board leaves a dated mark: the week key, once, in a
// local history. The streak reads honest like the daily one: cleared
// this week (done), cleared last week (at risk, one clear keeps the
// rhythm), older than that broken and shown 0, never a stale count
// dressed as current. History is local standing only; it pays nothing.
export const BOARD_CLEAR_HISTORY_CAP = 260; // five years of Mondays
const isWeekKey = (k: unknown): k is string => {
  if (typeof k !== 'string' || !/^W\d{4}-\d{2}-\d{2}$/.test(k)) return false;
  const [y, m, d] = k.slice(1).split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1
    && date.getDate() === d && weekKey(date) === k; // real Monday only
};
export function normalizeBoardClearHistory(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return [...new Set(raw.filter(isWeekKey))].sort().slice(-BOARD_CLEAR_HISTORY_CAP);
}
const weekGap = (a: string, b: string) => daysBetween(a.slice(1), b.slice(1)) / 7;
export interface BoardClearStatus {
  total: number; streak: number; best: number; lastWeek: string;
  state: 'done-this-week' | 'at-risk' | 'broken' | 'fresh';
  recent: string[]; title: string; nextTitle: string; remaining: number; line: string;
}
export function boardClearStatus(history: string[], currentWeek = weekKey()): BoardClearStatus {
  const weeks = normalizeBoardClearHistory(history);
  const total = weeks.length;
  const lastWeek = total ? weeks[total - 1] : '';
  let best = 0; let run = 0;
  weeks.forEach((w, i) => { run = i && weekGap(weeks[i - 1], w) === 1 ? run + 1 : 1; best = Math.max(best, run); });
  let streak = 0; let state: BoardClearStatus['state'] = 'fresh';
  if (total && isWeekKey(currentWeek)) {
    const gap = weekGap(lastWeek, currentWeek);
    if (gap <= 1) {
      streak = 1;
      for (let i = total - 1; i > 0 && weekGap(weeks[i - 1], weeks[i]) === 1; i--) streak++;
      state = gap <= 0 ? 'done-this-week' : 'at-risk';
    } else state = 'broken';
  } else if (total) state = 'broken';
  const recent = weeks.slice(-4).reverse();
  const line = state === 'done-this-week'
    ? `Board-clear streak x${streak} week${streak === 1 ? '' : 's'}, ${total} clear${total === 1 ? '' : 's'} on the record, best x${best}. This week handled; smooth pocket, see you Monday.`
    : state === 'at-risk'
      ? `Board-clear streak x${streak} is live from last week; clear this weekly board and the climb continues. ${total} clear${total === 1 ? '' : 's'} on the record, best x${best}.`
      : state === 'broken'
        ? `Board-clear streak reset; last clear ${lastWeek}, ${total} on the record, best x${best}. One clean week starts it again, steady pocket.`
        : 'No weekly board clear yet; finish every weekly quest once and the streak starts. Small steps, steady climb.';
  const milestone = boardClearMilestone(weeks);
  return { total, streak, best, lastWeek, state, recent,
    title: milestone.title, nextTitle: milestone.nextTitle,
    remaining: milestone.remaining, line: `${line} Title; ${milestone.line}` };
}
export function recordBoardClear(history: string[], week: string) {
  const weeks = normalizeBoardClearHistory(history);
  const recorded = isWeekKey(week) && !weeks.includes(week);
  const next = recorded ? normalizeBoardClearHistory([...weeks, week]) : weeks;
  return { history: next, recorded, status: boardClearStatus(next, isWeekKey(week) ? week : weekKey()) };
}

// ---------- Board-clear milestone titles (Lane 3f) ----------
// Total clears earn a standing title, nothing else: no points, no claim,
// no timer. The ladder reads off the same normalized history, so junk or
// duplicate weeks in an old save can never inflate a title. Next-title
// distance is named exact, one clean week at a time.
export const BOARD_CLEAR_TITLES = [
  { clears: 1, title: 'First Clear' }, { clears: 4, title: 'Board Regular' },
  { clears: 8, title: 'Clean Week Runner' }, { clears: 13, title: 'Quarter Clean' },
  { clears: 26, title: 'Half-Year Hustler' }, { clears: 52, title: 'Full-Year Board Sovereign' },
];
export interface BoardClearMilestone {
  total: number; title: string; nextTitle: string; nextAt: number;
  remaining: number; line: string;
}
export function boardClearMilestone(history: unknown): BoardClearMilestone {
  const total = normalizeBoardClearHistory(history).length;
  const earned = [...BOARD_CLEAR_TITLES].reverse().find((t) => total >= t.clears);
  const next = BOARD_CLEAR_TITLES.find((t) => total < t.clears);
  const title = earned ? earned.title : 'No board-clear title yet';
  const remaining = next ? next.clears - total : 0;
  const line = next
    ? `${title}; ${remaining} more clear${remaining === 1 ? '' : 's'} to ${next.title} at ${next.clears}. Smooth pocket, one clean week at a time.`
    : `${title}; top of the board-clear ladder at ${total} clears. Crown held, rhythm steady.`;
  return { total, title, nextTitle: next ? next.title : '', nextAt: next ? next.clears : 0, remaining, line };
}

// ---------- Streak calendar view (Lane 3i) ----------
// Four Monday-first weeks at a glance, read only from real marks: a day
// fills when a daily goal claim key carries that date, a week flags when
// its board-clear week is on record. Nothing is backfilled from a streak
// count, so an old save with a count but no claim keys shows honest open
// days, never invented history. Future days in the current week stay
// blank dots; today unclaimed reads open, not missed. View only, pays 0.
const isDayKey = (k: unknown): k is string => {
  if (typeof k !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(k)) return false;
  const [y, m, d] = k.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
};
const shiftDayKey = (day: string, n: number): string => {
  const [y, m, d] = day.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
};
export interface StreakCalendarCell {
  day: string; date: number; claims: number; isToday: boolean;
  state: 'claimed' | 'today-open' | 'missed' | 'future'; symbol: string;
}
export interface StreakCalendarWeek {
  week: string; boardClear: boolean; cells: StreakCalendarCell[]; text: string;
}
export interface StreakCalendar {
  weeks: StreakCalendarWeek[]; claimedDays: number; elapsedDays: number;
  run: number; bestInView: number;
  state: 'done-today' | 'at-risk' | 'broken' | 'fresh'; line: string;
}
export function streakCalendar(
  claimedGoals: unknown, boardClears: unknown,
  today = dayKey(), weeksBack = 4,
): StreakCalendar {
  const todayKey = isDayKey(today) ? today : dayKey();
  const span = Number.isFinite(weeksBack)
    ? Math.max(1, Math.min(8, Math.floor(weeksBack))) : 4;
  const claimsByDay = new Map<string, number>();
  if (Array.isArray(claimedGoals)) {
    for (const key of claimedGoals) {
      if (typeof key !== 'string') continue;
      const day = key.slice(key.lastIndexOf('@') + 1);
      if (key.includes('@') && isDayKey(day) && day <= todayKey) {
        claimsByDay.set(day, (claimsByDay.get(day) ?? 0) + 1);
      }
    }
  }
  const clears = new Set(normalizeBoardClearHistory(boardClears));
  const [ty, tm, td] = todayKey.split('-').map(Number);
  const monday = shiftDayKey(todayKey,
    -((new Date(ty, tm - 1, td).getDay() + 6) % 7) - (span - 1) * 7);
  const weeks: StreakCalendarWeek[] = [];
  let claimedDays = 0; let elapsedDays = 0; let bestInView = 0; let viewRun = 0;
  for (let w = 0; w < span; w++) {
    const weekStart = shiftDayKey(monday, w * 7);
    const week = `W${weekStart}`;
    const cells: StreakCalendarCell[] = [];
    for (let i = 0; i < 7; i++) {
      const day = shiftDayKey(weekStart, i);
      const claims = claimsByDay.get(day) ?? 0;
      const isToday = day === todayKey;
      const state: StreakCalendarCell['state'] = day > todayKey ? 'future'
        : claims > 0 ? 'claimed' : isToday ? 'today-open' : 'missed';
      if (state !== 'future') {
        elapsedDays++;
        if (state === 'claimed') { claimedDays++; viewRun++; } else viewRun = 0;
        bestInView = Math.max(bestInView, viewRun);
      }
      cells.push({ day, date: Number(day.slice(8)), claims, isToday, state,
        symbol: state === 'claimed' ? '●' : state === 'today-open' ? '◐'
          : state === 'missed' ? '○' : '·' });
    }
    weeks.push({ week, boardClear: clears.has(week), cells,
      text: `${week} ${cells.map((c) => c.symbol).join(' ')}${clears.has(week) ? ' board clear' : ''}` });
  }
  // Live run counts back past the window edge from the full claim set;
  // the view can crop the picture, it never crops the streak.
  let run = 0;
  let cursor = claimsByDay.has(todayKey) ? todayKey : shiftDayKey(todayKey, -1);
  while (run < 3660 && claimsByDay.has(cursor)) { run++; cursor = shiftDayKey(cursor, -1); }
  const state: StreakCalendar['state'] = claimsByDay.has(todayKey) ? 'done-today'
    : run > 0 ? 'at-risk' : claimedDays > 0 || claimsByDay.size > 0 ? 'broken' : 'fresh';
  const line = state === 'done-today'
    ? `Streak calendar; ${claimedDays} of ${elapsedDays} days claimed in view, run x${run} locked today, best x${bestInView} in view. Smooth pocket, rhythm on the wall.`
    : state === 'at-risk'
      ? `Streak calendar; ${claimedDays} of ${elapsedDays} days claimed in view, run x${run} live but today still open, best x${bestInView} in view. One clean quest locks the day.`
      : state === 'broken'
        ? `Streak calendar; ${claimedDays} of ${elapsedDays} days claimed in view, no live run, best x${bestInView} in view. One clean quest starts the climb again.`
        : `Streak calendar; no daily quest claimed yet in view, ${elapsedDays} days on the wall. First mark starts the story, steady pocket.`;
  return { weeks, claimedDays, elapsedDays, run, bestInView, state, line };
}

// ---------- Rotating featured rotation by date ----------
export function featuredToday(d = new Date()) {
  return {
    monster: pickByDate(MONSTERS, 1, d),
    fish: pickByDate(FISH_SPECIES, 2, d), // full 24-species rotation
    resource: pickByDate(ALL_RESOURCES, 3, d), // full 32-resource rotation
    realm: pickByDate(REALMS, 4, d),
  };
}
export const FEATURED_BONUS = { monsterRewardPct: 50, fishXpPct: 50, resourceExtra: 1, realmDamage: 1 };

// ---------- Fish species roll by Fishing level (weighted, visible odds) ----------
// Eligible: species level <= fishing level + 4 (a stretch catch is possible).
// Weight falls with species level, so low species stay common at high level.
export interface FishingSpot { id: string; name: string; level: number; favoredMin: number; mult: number; note: string; }
export const FISHING_SPOTS: FishingSpot[] = [
  { id: 'hearth-pond', name: 'Hearth Pond', level: 1, favoredMin: 1, mult: 1, note: 'Home waters; every eligible species at base weight.' },
  { id: 'willow-creek', name: 'Willow Creek', level: 10, favoredMin: 12, mult: 1.6, note: 'Species level 12+ weighted x1.6.' },
  { id: 'ember-lake', name: 'Ember Lake', level: 25, favoredMin: 25, mult: 1.9, note: 'Species level 25+ weighted x1.9.' },
  { id: 'umbral-deep', name: 'Umbral Deep', level: 45, favoredMin: 45, mult: 2.2, note: 'Species level 45+ weighted x2.2.' },
  { id: 'sovereign-sea', name: 'Sovereign Sea', level: 70, favoredMin: 65, mult: 2.5, note: 'Species level 65+ weighted x2.5.' },
];
export const spotById = (id: string): FishingSpot => FISHING_SPOTS.find((x) => x.id === id) ?? FISHING_SPOTS[0];
export interface Bait { id: string; name: string; inputs: Record<string, number>; rareBonusPct: number; note: string; }
export const BAITS: Bait[] = [
  { id: 'hearth-bait', name: 'Hearth Bait', inputs: { 'Verdant Herb Bundle': 1 }, rareBonusPct: 5, note: '+5% weight to species level 25+, consumed per cast.' },
  { id: 'ember-bait', name: 'Ember Bait', inputs: { 'Verdant Herb Bundle': 1, 'Aether Catalyst': 1 }, rareBonusPct: 10, note: '+10% weight to species level 25+, consumed per cast.' },
  { id: 'prism-bait', name: 'Prism Bait', inputs: { 'Quartz Chip': 1, 'Aether Catalyst': 1 }, rareBonusPct: 15, note: '+15% weight to species level 25+ (cap), consumed per cast.' },
];
export const BAIT_CRAFT_SKILL = 'Herblore';
export const BAIT_CRAFT_XP = 20;
export const BAIT_RARE_CAP_PCT = 15;
export const BAIT_RARE_MIN_SPECIES_LEVEL = 25;
export const baitById = (id: string): Bait | undefined => BAITS.find((b) => b.id === id);
export function consumeBait(inv: Record<string, number>, baitName: string): { inv: Record<string, number>; used: boolean } {
  if (!baitName || (inv[baitName] ?? 0) < 1) return { inv, used: false };
  return { inv: { ...inv, [baitName]: inv[baitName] - 1 }, used: true };
}
export function fishWeights(fishingLevel: number, spotId = 'hearth-pond', baitId = ''): { species: FishSpecies; weight: number; pct: number }[] {
  const spot = fishingLevel >= spotById(spotId).level ? spotById(spotId) : FISHING_SPOTS[0];
  const baitPct = Math.min(BAIT_RARE_CAP_PCT, baitById(baitId)?.rareBonusPct ?? 0);
  const eligible = FISH_SPECIES.filter((f) => f.level <= fishingLevel + 4);
  const raw = eligible.map((species) => {
    let weight = Math.max(1, 60 - species.level);
    if (species.level >= spot.favoredMin) weight *= spot.mult;
    if (species.level >= BAIT_RARE_MIN_SPECIES_LEVEL) weight *= 1 + baitPct / 100;
    return { species, weight };
  });
  const total = raw.reduce((sum, x) => sum + x.weight, 0);
  return raw.map((x) => ({ ...x, pct: Math.round((x.weight / total) * 1000) / 10 }));
}
export function rollFish(fishingLevel: number, r = Math.random(), spotId = 'hearth-pond', baitId = ''): FishSpecies {
  const table = fishWeights(fishingLevel, spotId, baitId);
  const total = table.reduce((sum, x) => sum + x.weight, 0);
  let roll = r * total;
  for (const x of table) { roll -= x.weight; if (roll <= 0) return x.species; }
  return table[table.length - 1].species;
}
export const COLLECTION_MILESTONES = [25, 50, 75, 100];
export const collectionMilestone = (have: number, total: number) =>
  COLLECTION_MILESTONES.filter((m) => total > 0 && (have / total) * 100 >= m).pop() ?? 0;

// ---------- Goal calendar reset with progress snapshots ----------
export interface GoalSnapshot { key: string; metrics: Metrics; }
export type GoalSnapshots = Partial<Record<'daily' | 'weekly', GoalSnapshot>>;
// Progress this period = current metric minus the snapshot taken when the
// period began. Collection percent is absolute (a percent cannot be deltaed
// toward a 75 target), so that goal reads the live percent.
export function periodProgress(metric: keyof Metrics, period: 'daily' | 'weekly', metrics: Metrics, snaps: GoalSnapshots, d = new Date()): number {
  const now = metrics[metric] ?? 0;
  if (metric === 'collection') return now;
  const snap = snaps[period];
  if (!snap || snap.key !== periodKey(period, d)) return 0;
  return Math.max(0, now - (snap.metrics[metric] ?? 0));
}
export const goalClaimKey = (id: string, period: 'daily' | 'weekly', d = new Date()) => `${id}@${periodKey(period, d)}`;

// ---------- Skill milestones, titles, total-level tiers ----------
export const SKILL_MILESTONES = [
  { level: 10, title: 'Apprentice' }, { level: 25, title: 'Journeyman' },
  { level: 50, title: 'Master' }, { level: 75, title: 'Grandmaster' }, { level: 99, title: 'Sovereign' },
];
export const skillTitle = (skill: Skill, level: number): string => {
  const m = [...SKILL_MILESTONES].reverse().find((x) => level >= x.level);
  return m ? `${m.title} of ${skill}` : `Novice of ${skill}`;
};
export const MAX_TOTAL_LEVEL = SKILLS.length * 99;
export const TOTAL_TIERS = [
  { total: 28, name: 'Hearth Starter' }, { total: 100, name: 'Rising Total' },
  { total: 250, name: 'Home Sovereign in Training' }, { total: 500, name: 'Grand Total' },
  { total: 1000, name: 'Near-Max Total' }, { total: MAX_TOTAL_LEVEL, name: `Max Total; ${SKILLS.length} skills at 99` },
];
export const TOTAL_LEVEL_THRESHOLDS = TOTAL_TIERS.slice(1).map((t) => t.total);
export const totalTier = (total: number) => [...TOTAL_TIERS].reverse().find((t) => total >= t.total) ?? { total: 0, name: 'New Arrival' };
export const totalLevelOf = (xp: Record<string, number>) => SKILLS.reduce((s, sk) => s + levelFromXp(xp[sk] ?? 0), 0);

// XP combo: repeating the same skill stacks +5% per repeat, capped at +50%.
export const COMBO_CAP = 10;
export const comboMultiplier = (streak: number) => 1 + Math.min(streak, COMBO_CAP) * 0.05;

// ---------- Knowledge quiz bank; one per day, buffs next actions ----------
export interface QuizItem { q: string; options: string[]; answer: number; buff: string; }
export const QUIZ_BANK: QuizItem[] = [
  { q: 'VWAP weights price by what; A loudest tick, B volume traded, C hope?', options: ['A', 'B', 'C'], answer: 1, buff: 'Liquidity Shield' },
  { q: 'A stop-loss exists to; A guarantee profit, B cap a planned loss, C impress the chart?', options: ['A', 'B', 'C'], answer: 1, buff: 'Discipline Ward' },
  { q: 'Diversification mainly reduces; A all risk, B single-name risk, C taxes?', options: ['A', 'B', 'C'], answer: 1, buff: 'Many Rivers Blessing' },
  { q: 'In ESC your dwelling is a; A base, B home, C bunker?', options: ['A', 'B', 'C'], answer: 1, buff: 'Hearthroot Charm' },
  { q: '10,000 E Points allow; A purchase of 1 ENET, B free ENET, C cash withdrawal?', options: ['A', 'B', 'C'], answer: 0, buff: 'Ledger Clarity' },
  { q: 'Compound growth needs; A one lucky day, B time plus reinvestment, C leverage?', options: ['A', 'B', 'C'], answer: 1, buff: 'Patient Orchard' },
  { q: 'A Wall card in Galactic Odyssey grants; A shield, B karma only, C a pack?', options: ['A', 'B', 'C'], answer: 0, buff: 'Bastion Mind' },
  { q: 'Risk per trade in the trading design is capped at; A 50%, B 5%, C 0.5%?', options: ['A', 'B', 'C'], answer: 2, buff: 'Half-Percent Halo' },
  { q: 'RSI mainly measures; A momentum, B rent due, C company age?', options: ['A', 'B', 'C'], answer: 0, buff: 'Momentum Compass' },
  { q: 'Support is a price area where; A buyers have stepped in, B price must fall, C volume vanishes?', options: ['A', 'B', 'C'], answer: 0, buff: 'Floor of Buyers' },
  { q: 'Resistance is a price area where; A sellers have pushed back, B gains are guaranteed, C charts end?', options: ['A', 'B', 'C'], answer: 0, buff: 'Ceiling Witness' },
  { q: 'The bid is; A lowest seller price, B highest buyer price, C closing bell?', options: ['A', 'B', 'C'], answer: 1, buff: 'Bidkeeper Sigil' },
  { q: 'The ask is; A lowest seller price, B highest buyer price, C tax rate?', options: ['A', 'B', 'C'], answer: 0, buff: 'Askkeeper Sigil' },
  { q: 'The spread is; A ask minus bid, B profit promised, C shares outstanding?', options: ['A', 'B', 'C'], answer: 0, buff: 'Narrow Spread Charm' },
  { q: 'Liquidity means you can trade; A only on holidays, B easily without moving price much, C without any risk?', options: ['A', 'B', 'C'], answer: 1, buff: 'Clear Water Market' },
  { q: 'Market capitalization equals; A price times shares outstanding, B debt minus cash, C daily volume?', options: ['A', 'B', 'C'], answer: 0, buff: 'Scale of Companies' },
  { q: 'P/E ratio compares price to; A employees, B earnings per share, C exchange name?', options: ['A', 'B', 'C'], answer: 1, buff: 'Earnings Lens' },
  { q: 'A dividend is; A a loan to a broker, B cash a company may pay shareholders, C a chart pattern?', options: ['A', 'B', 'C'], answer: 1, buff: 'Orchard Dividend' },
  { q: 'A bond is mainly; A ownership share, B a debt instrument, C a commodity?', options: ['A', 'B', 'C'], answer: 1, buff: 'Creditor Calm' },
  { q: 'An ETF is; A a basket fund traded on an exchange, B a single coin, C a margin call?', options: ['A', 'B', 'C'], answer: 0, buff: 'Basket Bearer' },
  { q: 'A market index; A picks winners for you, B tracks a defined group of securities, C sets interest rates?', options: ['A', 'B', 'C'], answer: 1, buff: 'Index Lantern' },
  { q: 'A bear market is broadly; A rising prices, B falling prices, C no trading?', options: ['A', 'B', 'C'], answer: 1, buff: 'Winter Ledger' },
  { q: 'Volatility describes; A size of price swings, B guaranteed direction, C dividend size?', options: ['A', 'B', 'C'], answer: 0, buff: 'Storm Measure' },
  { q: 'Drawdown measures decline from; A open to close, B a peak to a later trough, C bid to ask?', options: ['A', 'B', 'C'], answer: 1, buff: 'Valley Surveyor' },
  { q: 'Position sizing controls; A how much capital a trade risks, B the weather, C ticker symbols?', options: ['A', 'B', 'C'], answer: 0, buff: 'Measured Stake' },
  { q: 'Expectancy is; A hope per trade, B average outcome over many trades, C win rate alone?', options: ['A', 'B', 'C'], answer: 1, buff: 'Average of Many' },
  { q: 'A backtest checks rules against; A future prices, B historical data, C social posts?', options: ['A', 'B', 'C'], answer: 1, buff: 'Archive Trial' },
  { q: 'Slippage is the gap between; A expected and actual fill price, B high and low, C buy and sell dates?', options: ['A', 'B', 'C'], answer: 0, buff: 'Fill Price Honesty' },
  { q: 'A limit order fills only at; A any price, B your price or better, C the close?', options: ['A', 'B', 'C'], answer: 1, buff: 'Named Price Oath' },
  { q: 'A market order seeks; A immediate fill at best available price, B a guaranteed price, C next week settlement only?', options: ['A', 'B', 'C'], answer: 0, buff: 'Swift Fill Awareness' },
  { q: 'Leverage amplifies; A gains only, B losses only, C both gains and losses?', options: ['A', 'B', 'C'], answer: 2, buff: 'Two-Edged Lever' },
  { q: 'Margin trading uses; A borrowed funds, B free money, C paper shares?', options: ['A', 'B', 'C'], answer: 0, buff: 'Borrowed Weight' },
  { q: 'Short selling aims to profit when price; A rises, B falls, C is halted?', options: ['A', 'B', 'C'], answer: 1, buff: 'Downhill Lantern' },
  { q: 'An option gives its buyer; A an obligation, B a right, not an obligation, C ownership of the exchange?', options: ['A', 'B', 'C'], answer: 1, buff: 'Right Without Chain' },
  { q: 'A put option is the right to; A buy, B sell, C borrow shares forever?', options: ['A', 'B', 'C'], answer: 1, buff: 'Put Ward' },
  { q: 'A futures contract is; A an agreement tied to a future date, B a dividend, C a savings account?', options: ['A', 'B', 'C'], answer: 0, buff: 'Future Date Seal' },
  { q: 'Staking generally means; A locking crypto to support a network for possible rewards, B hiding keys, C shorting a stock?', options: ['A', 'B', 'C'], answer: 0, buff: 'Locked Garden' },
  { q: 'An NFT is a token that is; A identical to every other, B unique or distinct, C legal tender?', options: ['A', 'B', 'C'], answer: 1, buff: 'Singular Token' },
  { q: 'A seed phrase should be; A shared with support, B posted for backup, C never shared with anyone?', options: ['A', 'B', 'C'], answer: 2, buff: 'Sealed Seed Vault' },
  { q: 'A blockchain is; A a distributed ledger, B a single spreadsheet, C a broker account?', options: ['A', 'B', 'C'], answer: 0, buff: 'Many Witness Ledger' },
  { q: 'Gas on a blockchain network is; A fuel for cars, B a transaction fee, C a token dividend?', options: ['A', 'B', 'C'], answer: 1, buff: 'Gate Fee Sense' },
  { q: 'An order book lists; A bids and asks, B only winners, C tax lots?', options: ['A', 'B', 'C'], answer: 0, buff: 'Book of Intentions' },
  { q: 'A candlestick shows; A open, high, low, close, B only the close, C analyst opinions?', options: ['A', 'B', 'C'], answer: 0, buff: 'Four Prices Candle' },
  { q: 'A moving average smooths; A volume only, B price over a chosen period, C news headlines?', options: ['A', 'B', 'C'], answer: 1, buff: 'Smoothed River' },
  { q: 'An uptrend tends to make; A lower lows, B higher highs and higher lows, C no highs?', options: ['A', 'B', 'C'], answer: 1, buff: 'Ascending Steps' },
  { q: 'FOMO means; A fear of missing out, B fund of market orders, C fixed open margin?', options: ['A', 'B', 'C'], answer: 0, buff: 'Unchased Opportunity' },
  { q: 'Paper trading is; A simulated trading without real money, B trading certificates, C insider trading?', options: ['A', 'B', 'C'], answer: 0, buff: 'Practice Arena' },
  { q: 'An emergency fund is; A leverage for trades, B a cash buffer for surprises, C a margin account?', options: ['A', 'B', 'C'], answer: 1, buff: 'Buffer of Calm' },
];
// No-repeat rotation: the date picks a start slot, then scans forward for
// the first question not in the persisted seen list. Only when every
// question has been seen does the cycle repeat (seen list then resets).
export function quizIndexFor(seen: number[] = [], d = new Date()): number {
  const start = Math.abs(dateSeed(d) * 31 + 7 * 17) % QUIZ_BANK.length;
  const seenSet = new Set(seen.filter((i) => i >= 0 && i < QUIZ_BANK.length));
  for (let n = 0; n < QUIZ_BANK.length; n += 1) {
    const idx = (start + n) % QUIZ_BANK.length;
    if (!seenSet.has(idx)) return idx;
  }
  return start; // full cycle seen; caller resets the seen list
}
export const quizToday = (seen: number[] = [], d = new Date()): QuizItem => QUIZ_BANK[quizIndexFor(seen, d)];
export const QUIZ_BUFF_ACTIONS = 5;
export const QUIZ_BUFF_PCT = 10;
// Quiz attempt limit (Lane 3, Jan 1 2027): two attempts per calendar
// day total. With three options, unlimited retries made the daily
// reward a brute-force certainty; one honest retry keeps it forgiving
// without guaranteeing the buff. A correct answer inside the limit
// pays as before; exhausting the limit locks the quiz until tomorrow
// with no reward and no buff, and the question still counts as seen
// so it cannot be farmed by waiting for the same question.
export const QUIZ_MAX_ATTEMPTS = 2;
export interface QuizAttempts { day: string; count: number; }
export const emptyQuizAttempts = (): QuizAttempts => ({ day: '', count: 0 });
export function normalizeQuizAttempts(raw: unknown): QuizAttempts {
  if (!raw || typeof raw !== 'object') return emptyQuizAttempts();
  const r = raw as Record<string, unknown>;
  const day = typeof r.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.day) ? r.day : '';
  const count = typeof r.count === 'number' && Number.isFinite(r.count)
    ? Math.max(0, Math.min(QUIZ_MAX_ATTEMPTS, Math.floor(r.count))) : 0;
  return day ? { day, count } : emptyQuizAttempts();
}
export function quizAttemptState(attempts: QuizAttempts, today: string) {
  const used = attempts.day === today ? Math.min(attempts.count, QUIZ_MAX_ATTEMPTS) : 0;
  return { used, left: QUIZ_MAX_ATTEMPTS - used, locked: used >= QUIZ_MAX_ATTEMPTS };
}
export function recordQuizAttempt(attempts: QuizAttempts, today: string): QuizAttempts {
  const used = attempts.day === today ? attempts.count : 0;
  return { day: today, count: Math.min(QUIZ_MAX_ATTEMPTS, used + 1) };
}

// ---------- Gear sets, gem socketing, monster drop tables ----------
export interface GearSet { id: string; name: string; pieces: string[]; twoBonus: string; fullBonus: string; }
export const GEAR_SETS: GearSet[] = [
  { id: 'hearth', name: 'Hearth Set', pieces: ['Training Mark', 'Dawn Blessing', 'Rat Tail Charm'], twoBonus: '+2 defense', fullBonus: '+2 defense, +1 gather' },
  { id: 'umbral', name: 'Umbral Set', pieces: ['Umbral Sigil', 'Voidlace Cloak', 'Basilisk Scale'], twoBonus: '+3 attack', fullBonus: '+3 attack, +3 defense' },
  { id: 'sovereign', name: 'Sovereign Set', pieces: ['Obsidian Warblade', 'Sovereign Hearth Crown', 'Warden Crown Shard'], twoBonus: '+4 attack, +2 defense', fullBonus: '+4 attack, +4 defense, +2 gather' },
  { id: 'aether', name: 'Aether Set', pieces: ['Aetherforged Blade', 'Dawn Gem Amulet', 'Aether Spark'], twoBonus: '+2 attack, +1 gather', fullBonus: '+3 attack, +2 defense, +2 gather' },
];
export function gearSetBonuses(equipped: Record<string, string>, ownedItems: string[] = []) {
  const worn = new Set([...Object.values(equipped), ...ownedItems]); // owned pieces count: same-slot pieces made 3/3 unreachable when equipped-only
  let attack = 0; let defense = 0; let gather = 0; const active: string[] = [];
  for (const set of GEAR_SETS) {
    const n = set.pieces.filter((p) => worn.has(p)).length;
    if (n >= 2) {
      active.push(`${set.name} ${n}/${set.pieces.length}`);
      if (set.id === 'hearth') defense += 2;
      if (set.id === 'umbral') attack += 3;
      if (set.id === 'sovereign') { attack += 4; defense += 2; }
      if (set.id === 'aether') { attack += 2; gather += 1; }
    }
    if (n >= 3) {
      if (set.id === 'hearth') gather += 1;
      if (set.id === 'umbral') defense += 3;
      if (set.id === 'sovereign') { defense += 2; gather += 2; }
      if (set.id === 'aether') { attack += 1; defense += 2; gather += 1; }
    }
  }
  return { attack, defense, gather, active };
}
// Socket a gem item into an equipped slot; consumed once, bonus is flat and capped by 4 slots.
export const SOCKET_GEMS: Record<string, { attack: number; defense: number; gather: number }> = {
  'Quartz Chip': { attack: 0, defense: 1, gather: 0 },
  'Cut Dawn Gem': { attack: 1, defense: 1, gather: 1 },
  'Ember Ruby': { attack: 3, defense: 0, gather: 0 },
  'Tide Sapphire': { attack: 0, defense: 3, gather: 0 },
  'Verdant Emerald': { attack: 0, defense: 1, gather: 3 },
  'Umbral Amethyst': { attack: 2, defense: 2, gather: 0 },
  'Prismatic Diamond': { attack: 3, defense: 3, gather: 2 },
  'First Light Opal': { attack: 4, defense: 4, gather: 3 },
};
export function socketBonuses(sockets: Record<string, string>) {
  let attack = 0; let defense = 0; let gather = 0;
  Object.values(sockets).forEach((gem) => { const g = SOCKET_GEMS[gem]; if (g) { attack += g.attack; defense += g.defense; gather += g.gather; } });
  return { attack, defense, gather };
}
// Drop tables: besides named loot, each monster can drop a resource, gem or
// chemical. Odds are shown in UI; stronger monsters drop deeper codex entries.
export interface Drop { item: string; chance: number; }
export function monsterDrops(monsterIndex: number): Drop[] {
  const tier = Math.min(7, Math.floor(monsterIndex / 2) + 1);
  const ore = ALL_RESOURCES.filter((r) => r.category === 'ores')[tier];
  const gem = ALL_RESOURCES.filter((r) => r.category === 'gems')[tier];
  const chem = ALL_RESOURCES.filter((r) => r.category === 'chemicals')[tier];
  return [
    { item: ore.name, chance: 40 }, { item: gem.name, chance: 15 }, { item: chem.name, chance: 25 },
  ];
}
export function rollDrops(monsterIndex: number, r: () => number = Math.random): string[] {
  return monsterDrops(monsterIndex).filter((d) => r() * 100 < d.chance).map((d) => d.item);
}

// ---------- Refining chains and recipe unlock levels ----------
export interface RefineStep { id: string; name: string; skill: Skill; level: number; inputs: Record<string, number>; output: string; xp: number; }
export const REFINING: RefineStep[] = [
  { id: 'refine-ore', name: 'Refine E Ore to Gilded Ore', skill: 'Smithing', level: 10, inputs: { 'E Ore': 3 }, output: 'Gilded Ore', xp: 60 },
  { id: 'refine-gilded', name: 'Refine Gilded Ore to Aether Ore', skill: 'Smithing', level: 30, inputs: { 'Gilded Ore': 2, 'Aether Catalyst': 1 }, output: 'Aether Ore', xp: 140 },
  { id: 'refine-quartz', name: 'Refine Quartz to Cut Dawn Gem', skill: 'Jewelcrafting', level: 8, inputs: { 'Quartz Chip': 3 }, output: 'Cut Dawn Gem', xp: 70 },
  { id: 'refine-herb', name: 'Distill Herbs to Volatile Elixir Base', skill: 'Alchemy', level: 15, inputs: { 'Verdant Herb Bundle': 3 }, output: 'Volatile Elixir Base', xp: 90 },
  { id: 'refine-elixir', name: 'Distill Elixir Base to Celestial Solvent', skill: 'Alchemy', level: 40, inputs: { 'Volatile Elixir Base': 2, 'Dawn Blessing': 1 }, output: 'Celestial Solvent', xp: 180 },
  { id: 'refine-rune', name: 'Refine Rune Stone to Heartstone Shard', skill: 'Runecrafting', level: 20, inputs: { 'Blank Rune Stone': 3 }, output: 'Heartstone Shard', xp: 100 },
];
export const RECIPE_LEVELS: Record<string, number> = {
  'gilded-bar': 1, 'hearth-shield': 12, 'aetherforged-blade': 25, 'vitality-tonic': 5,
  'swift-elixir': 12, 'dawn-elixir': 20, 'dawn-gem-amulet': 15, 'ledger-seal': 18,
  'herb-poultice': 1, 'feast-herb-plate': 8, 'aether-rune': 10, 'hearth-rune': 16,
};
export const recipeLevel = (id: string) => RECIPE_LEVELS[id] ?? 1;
export const recipesUnlocked = (xp: Record<string, number>) =>
  RECIPES.filter((r) => levelFromXp(xp[r.skill] ?? 0) >= recipeLevel(r.id)).length;

// ---------- ESC home upgrades and Galactic base upgrades (sinks) ----------
// ESC has homes, Galactic Odyssey has bases. Each upgrade level consumes
// resources plus E Points and grants a small capped buff. Max level 3 each.
export const UPGRADE_MAX = 3;
export interface UpgradeDef { id: string; name: string; buff: string; costs: { points: number; item: string; n: number }[]; }
export const HOME_UPGRADES: UpgradeDef[] = [
  { id: 'Parlour', name: 'Parlour Hearth', buff: '+10 rest health per level', costs: [{ points: 200, item: 'Heartwood Log', n: 3 }, { points: 500, item: 'Gilded Bar', n: 2 }, { points: 1200, item: 'Dawn Gem Amulet', n: 1 }] },
  { id: 'Kitchen', name: 'Kitchen Range', buff: '+5 Cooking xp per level when Cooking here', costs: [{ points: 200, item: 'Feast Plate', n: 2 }, { points: 500, item: 'Verdant Herb Bundle', n: 4 }, { points: 1200, item: 'Seasoned Feast Plate', n: 1 }] },
  { id: 'Workshop', name: 'Workshop Forge', buff: '+5 Smithing xp per level when Smithing here', costs: [{ points: 200, item: 'E Ore', n: 4 }, { points: 500, item: 'Gilded Ore', n: 2 }, { points: 1200, item: 'Aether Ore', n: 1 }] },
  { id: 'Chapel', name: 'Chapel Dawn Window', buff: '+5 Prayer xp per level when Praying here', costs: [{ points: 200, item: 'Dawn Blessing', n: 2 }, { points: 500, item: 'Cut Dawn Gem', n: 1 }, { points: 1200, item: 'Dawn Elixir', n: 1 }] },
  { id: 'Portal Chamber', name: 'Portal Chamber Ring', buff: '+5 Magic xp per level when casting Magic here', costs: [{ points: 200, item: 'Aether Spark', n: 2 }, { points: 500, item: 'Aether Rune', n: 1 }, { points: 1200, item: 'Celestial Solvent', n: 1 }] },
  { id: 'Treasure Room', name: 'Treasure Room Vault', buff: '+1 gather bonus per level here; every 3 gather bonus adds an item', costs: [{ points: 300, item: 'Gilded Bar', n: 2 }, { points: 700, item: 'Ledger Token', n: 2 }, { points: 1500, item: 'Ledger Seal', n: 1 }] },
];
// Room upgrade math in one pure place (Lane 3b), so the words on the card
// and the numbers in play cannot drift apart. Level is clamped to the cap;
// a hand-edited save above max grants max, never more.
export const clampUpgradeLevel = (level: number): number =>
  Number.isFinite(level) ? Math.max(0, Math.min(UPGRADE_MAX, Math.floor(level))) : 0;
export function roomBonuses(room: string, rawLevel: number, skill?: Skill) {
  const level = clampUpgradeLevel(rawLevel);
  const effect = ROOM_EFFECTS[room];
  const xpBonus = effect && skill && effect.skill === skill ? effect.xpBonus + 5 * level : 0;
  const gatherBonus = room === 'Treasure Room' ? 1 + level : 0;
  const restHealth = (effect ? effect.restHealth : ESC_START_HEALTH) + (room === 'Parlour' ? 10 * level : 0);
  const restEnergy = effect ? effect.restEnergy : ESC_START_ENERGY;
  return { level, xpBonus, gatherBonus, restHealth, restEnergy };
}
export interface UpgradeQuote {
  def: UpgradeDef; level: number; maxed: boolean; affordable: boolean;
  cost: { points: number; item: string; n: number } | null;
  heldItem: number; missingPoints: number; missingItem: number; line: string;
}
// Payment reads inventory plus bank together, the same way equipment
// ownership already does; a cost item sitting in the bank is not "missing".
export function upgradeQuote(
  def: UpgradeDef, rawLevel: number, points: number,
  inv: Record<string, number>, bank: Record<string, number> = {},
): UpgradeQuote {
  const level = clampUpgradeLevel(rawLevel);
  if (level >= UPGRADE_MAX) {
    return { def, level, maxed: true, affordable: false, cost: null, heldItem: 0,
      missingPoints: 0, missingItem: 0, line: `${def.name} maxed at level ${UPGRADE_MAX}; ${def.buff}.` };
  }
  const cost = def.costs[level];
  const heldItem = Math.max(0, inv[cost.item] ?? 0) + Math.max(0, bank[cost.item] ?? 0);
  const missingPoints = Math.max(0, cost.points - points);
  const missingItem = Math.max(0, cost.n - heldItem);
  const affordable = missingPoints === 0 && missingItem === 0;
  const line = affordable
    ? `${def.name} level ${level} to ${level + 1} ready; ${cost.points} E Points + ${cost.n} ${cost.item}, then ${def.buff}.`
    : `${def.name} level ${level + 1} needs ${cost.points} E Points + ${cost.n} ${cost.item}; short ${[missingPoints ? `${missingPoints} points` : '', missingItem ? `${missingItem} ${cost.item}` : ''].filter(Boolean).join(' and ')}.`;
  return { def, level, maxed: false, affordable, cost, heldItem, missingPoints, missingItem, line };
}
// Consume a cost item inventory-first, then bank; returns null untouched
// when the combined holding cannot cover it. Never drives a stack negative.
export function payUpgradeItem(
  inv: Record<string, number>, bank: Record<string, number>, item: string, n: number,
): { inv: Record<string, number>; bank: Record<string, number> } | null {
  const fromInv = Math.min(Math.max(0, inv[item] ?? 0), n);
  const fromBank = n - fromInv;
  if ((bank[item] ?? 0) < fromBank) return null;
  return { inv: { ...inv, [item]: (inv[item] ?? 0) - fromInv },
           bank: { ...bank, [item]: (bank[item] ?? 0) - fromBank } };
}

export const BASE_UPGRADES: UpgradeDef[] = [
  { id: 'shield-array', name: 'Base Shield Array', buff: '+3 starting battle shield per level', costs: [{ points: 250, item: 'E Ore', n: 3 }, { points: 600, item: 'Gilded Bar', n: 2 }, { points: 1400, item: 'Hearth Shield', n: 1 }] },
  { id: 'energy-core', name: 'Base Energy Core', buff: '+1 starting battle energy at level 2+', costs: [{ points: 250, item: 'Aether Spark', n: 2 }, { points: 600, item: 'Aether Catalyst', n: 2 }, { points: 1400, item: 'Aether Rune', n: 1 }] },
  { id: 'karma-garden', name: 'Base Karma Garden', buff: '+2 karma per battle win per level', costs: [{ points: 250, item: 'Verdant Herb Bundle', n: 3 }, { points: 600, item: 'Vitality Tonic', n: 1 }, { points: 1400, item: 'Dawn Elixir', n: 1 }] },
  { id: 'war-room', name: 'Base War Room', buff: '+1 damage per card played per level', costs: [{ points: 300, item: 'Training Mark', n: 3 }, { points: 700, item: 'Gilded Bar', n: 2 }, { points: 1600, item: 'Aetherforged Blade', n: 1 }] },
];

// ---------- Galactic: fusion, sets, pity, foils, synergies ----------
export const PACK_ODDS: { rarity: Rarity; pct: number }[] = [
  { rarity: 'Common', pct: 50 }, { rarity: 'Rare', pct: 26 }, { rarity: 'Epic', pct: 13 },
  { rarity: 'Legendary', pct: 6 }, { rarity: 'Celestial', pct: 3 }, { rarity: 'Mythic', pct: 1.5 }, { rarity: 'Prismatic', pct: 0.5 },
];
export const FOIL_CHANCE_PCT = 5; // per card in a pack, shown in UI
export const PITY_LIMIT = 10; // packs without Legendary+ guarantees one on the next pack
export const isHighRarity = (r: Rarity) => RARITY_ORDER.indexOf(r) >= RARITY_ORDER.indexOf('Legendary');
// Fusion: consume 3 spare copies to raise a card +1 upgrade (max +5, +1 power each).
export const FUSION_COST = 3;
export const FUSION_MAX = 5;
export const fusionPower = (upgrades: Record<string, number>, id: string) => Math.min(FUSION_MAX, upgrades[id] ?? 0);
// Set completion: owning every card of a realm, type or rarity pays once.
export interface CardSet { id: string; name: string; kind: 'realm' | 'type' | 'rarity'; cards: string[]; reward: number; }
export const CARD_SETS: CardSet[] = [
  ...REALMS.map((realm) => ({ id: `realm-${realm}`, name: `${realm} Realm Set`, kind: 'realm' as const, cards: CARDS.filter((c) => c.realm === realm).map((c) => c.id), reward: 400 })),
  ...(['Ascendant', 'Relic', 'Wall', 'Tower', 'Lab', 'Garden', 'Turret', 'Blessing'] as const).map((type) => ({ id: `type-${type}`, name: `${type} Type Set`, kind: 'type' as const, cards: CARDS.filter((c) => c.type === type).map((c) => c.id), reward: 600 })),
  ...RARITY_ORDER.map((rarity) => ({ id: `rarity-${rarity}`, name: `${rarity} Rarity Set`, kind: 'rarity' as const, cards: CARDS.filter((c) => c.rarity === rarity).map((c) => c.id), reward: 300 + RARITY_ORDER.indexOf(rarity) * 200 })),
].filter((s) => s.cards.length >= 2);
export const setProgress = (set: CardSet, owned: Record<string, number>) => ({
  have: set.cards.filter((id) => (owned[id] ?? 0) > 0).length, total: set.cards.length,
});
// Deck synergies: shared realm/type/rarity in the deck grants capped bonuses.
export function deckSynergies(deck: string[]): { label: string; damage: number; shield: number }[] {
  const cards = deck.filter((id) => CARDS.some((card) => card.id === id)).map(cardById);
  const count = (key: (c: GCard) => string) => {
    const m: Record<string, number> = {};
    cards.forEach((c) => { m[key(c)] = (m[key(c)] ?? 0) + 1; });
    return Object.entries(m).filter(([, n]) => n >= 3);
  };
  const out: { label: string; damage: number; shield: number }[] = [];
  count((c) => c.realm).forEach(([realm, n]) => out.push({ label: `${realm} realm x${n}; +1 damage per card`, damage: 1, shield: 0 }));
  count((c) => c.type).forEach(([type, n]) => out.push({ label: `${type} type x${n}; +2 starting shield`, damage: 0, shield: 2 }));
  const high = cards.filter((c) => isHighRarity(c.rarity)).length;
  if (high >= 3) out.push({ label: `Legendary+ x${high}; +1 damage per card`, damage: 1, shield: 0 });
  const commons = cards.filter((c) => c.rarity === 'Common').length;
  if (commons >= 4) out.push({ label: `Common core x${commons}; +2 starting shield`, damage: 0, shield: 2 });
  return out.slice(0, 4); // capped stack
}
export const synergyTotals = (deck: string[]) =>
  deckSynergies(deck).reduce((acc, s) => ({ damage: Math.min(2, acc.damage + s.damage), shield: Math.min(6, acc.shield + s.shield) }), { damage: 0, shield: 0 });

// Achievement tiers by target size, for profile display.
export const achievementTier = (target: number) => (target >= 100 ? 'Gold' : target >= 25 ? 'Silver' : 'Bronze');

// ---------- Wave 2: companions, mastery, awakening, boss ladder, crit,
// collection rewards, AI tiers, deck preview, next-unlock helpers ----------
// Companions: one active at a time, level cap 5, flat bounded buffs that
// feed the same attack/defense/gather totals as gear. Unlock and leveling
// consume E Points plus a named item (a sink, never real money).
export const COMPANION_MAX = 5;
export interface Companion { id: string; name: string; note: string; unlockPoints: number; unlockItem: string; perLevel: { attack: number; defense: number; gather: number }; }
export const COMPANIONS: Companion[] = [
  { id: 'hearth-fox', name: 'Hearth Fox', note: 'Sleeps by the Parlour fire; keen nose for gathered things.', unlockPoints: 300, unlockItem: 'Rat Tail Charm', perLevel: { attack: 0, defense: 1, gather: 1 } },
  { id: 'tide-otter', name: 'Tide Otter', note: 'Knows every pond in the home waters.', unlockPoints: 450, unlockItem: 'Golden Pike', perLevel: { attack: 0, defense: 0, gather: 2 } },
  { id: 'ember-hound', name: 'Ember Hound', note: 'Forge-warm and loyal in a fight.', unlockPoints: 600, unlockItem: 'Forgeheart Core', perLevel: { attack: 2, defense: 0, gather: 0 } },
  { id: 'dawn-owl', name: 'Dawn Owl', note: 'Watches from the Chapel window at first light.', unlockPoints: 800, unlockItem: 'Dawn Blessing', perLevel: { attack: 1, defense: 1, gather: 1 } },
  { id: 'umbral-cat', name: 'Umbral Cat', note: 'Shadow with manners; guards the Treasure Room.', unlockPoints: 1000, unlockItem: 'Umbral Sigil', perLevel: { attack: 2, defense: 1, gather: 0 } },
  { id: 'prism-drake', name: 'Prism Drake Whelp', note: 'Every scale a different honest color.', unlockPoints: 1500, unlockItem: 'Prismatic Leviathan Scale', perLevel: { attack: 2, defense: 2, gather: 1 } },
];
export const companionById = (id: string) => COMPANIONS.find((c) => c.id === id);
export const companionLevelCost = (level: number) => ({ points: 150 * (level + 1), n: level + 1 }); // item is the unlock item
export function companionBonuses(levels: Record<string, number>, activeId: string) {
  const c = companionById(activeId);
  const level = c ? Math.min(COMPANION_MAX, levels[activeId] ?? 0) : 0;
  if (!c || level <= 0) return { attack: 0, defense: 0, gather: 0, level: 0 };
  return { attack: c.perLevel.attack * level, defense: c.perLevel.defense * level, gather: c.perLevel.gather * level, level };
}

// Species mastery: catching the same species repeatedly ranks it up.
// Bonus is that species only, capped at +10% fishing xp at Sovereign rank.
export const MASTERY_RANKS = [
  { catches: 1, name: 'Known', xpPct: 0 }, { catches: 5, name: 'Familiar', xpPct: 2 },
  { catches: 15, name: 'Adept', xpPct: 5 }, { catches: 30, name: 'Mastered', xpPct: 8 },
  { catches: 50, name: 'Sovereign', xpPct: 10 },
];
export function speciesMastery(catches: number) {
  const rank = [...MASTERY_RANKS].reverse().find((r) => catches >= r.catches);
  const next = MASTERY_RANKS.find((r) => catches < r.catches);
  return { name: rank ? rank.name : 'Uncaught', xpPct: rank ? rank.xpPct : 0, nextAt: next ? next.catches : 0, nextName: next ? next.name : '' };
}

// Card awakening: a second, resource-fed track beside fusion. Cap +3,
// +1 battle damage each; cost scales with rarity and level.
export const AWAKEN_MAX = 3;
export const AWAKEN_ITEMS: Record<Rarity, string> = {
  Common: 'E Ore', Rare: 'Gilded Bar', Epic: 'Cut Dawn Gem', Legendary: 'Aether Rune',
  Celestial: 'Celestial Solvent', Mythic: 'Prismatic Diamond', Prismatic: 'First Light Opal',
};
export function awakenCost(card: GCard, level: number) {
  const tier = RARITY_ORDER.indexOf(card.rarity);
  return { points: 100 * (level + 1) + tier * 50, item: AWAKEN_ITEMS[card.rarity], n: level + 1 };
}
export const awakenPower = (levels: Record<string, number>, id: string) => Math.min(AWAKEN_MAX, levels[id] ?? 0);

// Boss ladder: the 12 monsters in 4 tiers of 3. First clear of each boss
// pays a once-only bonus; repeat kills pay the normal reward only.
export const BOSS_TIERS = ['Tier I; Hearth Threshold', 'Tier II; Deepening Dark', 'Tier III; Storm and Obsidian', 'Tier IV; Sovereign Depths'];
export const bossTierOf = (monsterIndex: number) => Math.min(3, Math.floor(monsterIndex / 3));
export const bossFirstClearReward = (monsterIndex: number) => 50 + monsterIndex * 25; // 50..325, once only

// Crafting crit / masterwork: flat visible chance, crit yields +1 output
// and +50% xp. No failure state; inputs are never lost to a bad roll.
export const CRAFT_CRIT_PCT = 10;
export function craftOutcome(r = Math.random()) {
  const crit = r * 100 < CRAFT_CRIT_PCT;
  return { crit, outputBonus: crit ? 1 : 0, xpMult: crit ? 1.5 : 1 };
}

// Collection completion rewards: fish codex and card codex milestones,
// each claimed once ever.
export interface CollectionReward { id: string; name: string; kind: 'fish' | 'cards'; pct: number; reward: number; }
export const COLLECTION_REWARDS: CollectionReward[] = [
  ...COLLECTION_MILESTONES.map((pct) => ({ id: `fish-${pct}`, name: `Fish Codex ${pct}%`, kind: 'fish' as const, pct, reward: pct * 4 })),
  ...COLLECTION_MILESTONES.map((pct) => ({ id: `cards-${pct}`, name: `Card Codex ${pct}%`, kind: 'cards' as const, pct, reward: pct * 6 })),
];

// Battle AI difficulty tiers: chosen before battle, shown plainly.
// Higher tiers hit harder with more health and pay more, all capped.
export interface AiTier { id: string; name: string; aiHp: number; damageBonus: number; rewardBonus: number; note: string; }
export const AI_TIERS: AiTier[] = [
  { id: 'novice', name: 'Novice AI', aiHp: 18, damageBonus: 0, rewardBonus: 0, note: 'Learning the ropes; standard reward.' },
  { id: 'adept', name: 'Adept AI', aiHp: 30, damageBonus: 1, rewardBonus: 40, note: '+1 damage per AI card; +40 E Points on victory.' },
  { id: 'sovereign', name: 'Sovereign AI', aiHp: 38, damageBonus: 2, rewardBonus: 100, note: '+2 damage per AI card; +100 E Points on victory.' },
];
export const aiTierById = (id: string): AiTier => AI_TIERS.find((t) => t.id === id) ?? AI_TIERS[0];

// Deck preview: one honest summary before battle (validation + synergy).
export function deckPreview(deck: string[], owned: Record<string, number>) {
  const validation = validateDeck(deck, owned);
  const cards = deck.filter((id) => !validation.unknown.includes(id)).map(cardById);
  const avgCost = cards.length ? Math.round((cards.reduce((s, c) => s + c.cost, 0) / cards.length) * 10) / 10 : 0;
  const totalPower = cards.reduce((s, c) => s + c.power, 0);
  const defense = cards.filter((c) => c.type === 'Wall' || c.type === 'Garden' || c.type === 'Blessing').length;
  const realms = new Set(cards.map((c) => c.realm)).size;
  const syn = synergyTotals(deck);
  return { avgCost, totalPower, defense, realms, synergyDamage: syn.damage, synergyShield: syn.shield,
    legal: validation.legal, fix: validation.fix, codes: validation.codes, keywords: deckKeywords(deck) };
}

// Next-unlock helper: first threshold above the current value, or null.
export function nextThreshold(value: number, thresholds: number[]): number | null {
  const next = [...thresholds].sort((a, b) => a - b).find((t) => value < t);
  return next ?? null;
}
export const progressPct = (have: number, total: number) => (total > 0 ? Math.max(0, Math.min(100, Math.round((have / total) * 100))) : 0);

// ---------- Wave 3: expeditions, events, consumables, specialization,
// monster phases, enchantment scrolls. All bounded, capped, once-only or
// once-per-period; sinks consume inventory, never real money. ----------
export { cardKeyword, deckKeywords, KEYWORD_CAPS };

// Expeditions: sequential multi-step runs over existing actions. The daily
// featured expedition is deterministic by date; completion pays once per day.
export type ExpeditionKind = 'fish' | 'gather' | 'hunt' | 'craft' | 'quiz' | 'battle';
export interface ExpeditionStep { kind: ExpeditionKind; target: number; label: string; }
export interface Expedition { id: string; name: string; reward: number; steps: ExpeditionStep[]; }
export const EXPEDITIONS: Expedition[] = [
  { id: 'hearth-circuit', name: 'Hearth Circuit', reward: 200, steps: [{ kind: 'fish', target: 2, label: 'Fish 2 times' }, { kind: 'gather', target: 2, label: 'Gather 2 times (any non-fishing skill)' }, { kind: 'hunt', target: 1, label: 'Defeat 1 monster' }] },
  { id: 'ledger-run', name: 'Ledger Run', reward: 220, steps: [{ kind: 'quiz', target: 1, label: 'Answer the daily quiz' }, { kind: 'craft', target: 2, label: 'Craft or refine 2 times' }, { kind: 'battle', target: 1, label: 'Win 1 AI battle' }] },
  { id: 'deep-waters', name: 'Deep Waters', reward: 240, steps: [{ kind: 'fish', target: 4, label: 'Fish 4 times' }, { kind: 'craft', target: 1, label: 'Craft or refine 1 time' }, { kind: 'hunt', target: 1, label: 'Defeat 1 monster' }] },
  { id: 'forge-and-field', name: 'Forge and Field', reward: 240, steps: [{ kind: 'gather', target: 3, label: 'Gather 3 times' }, { kind: 'craft', target: 2, label: 'Craft or refine 2 times' }, { kind: 'battle', target: 1, label: 'Win 1 AI battle' }] },
  { id: 'warden-patrol', name: 'Warden Patrol', reward: 260, steps: [{ kind: 'hunt', target: 2, label: 'Defeat 2 monsters' }, { kind: 'fish', target: 2, label: 'Fish 2 times' }, { kind: 'quiz', target: 1, label: 'Answer the daily quiz' }] },
  { id: 'sovereign-tour', name: 'Sovereign Tour', reward: 300, steps: [{ kind: 'battle', target: 1, label: 'Win 1 AI battle' }, { kind: 'hunt', target: 1, label: 'Defeat 1 monster' }, { kind: 'craft', target: 1, label: 'Craft or refine 1 time' }, { kind: 'fish', target: 2, label: 'Fish 2 times' }] },
];
export interface ExpeditionState { day: string; id: string; step: number; progress: number; claimedDay: string; }
export const emptyExpedition = (): ExpeditionState => ({ day: '', id: '', step: 0, progress: 0, claimedDay: '' });
export const expeditionForDay = (d = new Date()): Expedition => pickByDate(EXPEDITIONS, 11, d);
export function expeditionStateFor(state: ExpeditionState, d = new Date()): ExpeditionState {
  const today = dayKey(d);
  if (state.day === today && EXPEDITIONS.some((e) => e.id === state.id)) return state;
  return { day: today, id: expeditionForDay(d).id, step: 0, progress: 0, claimedDay: state.claimedDay };
}
export const expeditionDef = (state: ExpeditionState): Expedition => EXPEDITIONS.find((e) => e.id === state.id) ?? EXPEDITIONS[0];
export const expeditionComplete = (state: ExpeditionState): boolean => state.step >= expeditionDef(state).steps.length;
export function advanceExpedition(state: ExpeditionState, kind: ExpeditionKind, d = new Date()): { state: ExpeditionState; advanced: boolean; completedNow: boolean } {
  const cur = expeditionStateFor(state, d);
  if (expeditionComplete(cur) || cur.claimedDay === cur.day) return { state: cur, advanced: false, completedNow: false };
  const stepDef = expeditionDef(cur).steps[cur.step];
  if (!stepDef || stepDef.kind !== kind) return { state: cur, advanced: false, completedNow: false };
  const progress = cur.progress + 1;
  if (progress >= stepDef.target) {
    const next = { ...cur, step: cur.step + 1, progress: 0 };
    return { state: next, advanced: true, completedNow: expeditionComplete(next) };
  }
  return { state: { ...cur, progress }, advanced: true, completedNow: false };
}
export function claimExpedition(state: ExpeditionState, d = new Date()): { state: ExpeditionState; reward: number } {
  const cur = expeditionStateFor(state, d);
  if (!expeditionComplete(cur) || cur.claimedDay === cur.day) return { state: cur, reward: 0 };
  return { state: { ...cur, claimedDay: cur.day }, reward: expeditionDef(cur).reward };
}

// Seasonal event calendar: deterministic weekly theme rotation. Progress is
// measured from a snapshot taken when the week is first seen; claim is
// once per event occurrence (event id + week key).
export interface GameEvent { id: string; name: string; theme: string; metric: keyof Metrics; target: number; reward: number; }
export const EVENTS: GameEvent[] = [
  { id: 'tide-week', name: 'Tide Week', theme: 'The home waters run generous.', metric: 'fish', target: 20, reward: 400 },
  { id: 'forge-week', name: 'Forge Week', theme: 'The Workshop forge never cools.', metric: 'crafts', target: 12, reward: 400 },
  { id: 'warden-week', name: 'Warden Week', theme: 'Guard the hearth, name the threat.', metric: 'kills', target: 10, reward: 450 },
  { id: 'odyssey-week', name: 'Odyssey Week', theme: 'Cards, realms and honest battles.', metric: 'wins', target: 6, reward: 450 },
  { id: 'pack-week', name: 'Collector Week', theme: 'Open packs, complete the codex.', metric: 'packs', target: 6, reward: 400 },
  { id: 'karma-week', name: 'Karma Week', theme: 'Blessings gathered, ledgers kept clean.', metric: 'karma', target: 120, reward: 450 },
  { id: 'expedition-week', name: 'Expedition Week', theme: 'A daily circuit, kept daily.', metric: 'expeditions', target: 4, reward: 500 },
  { id: 'hearth-week', name: 'Hearth Week', theme: 'Quests for the home, homes not bases.', metric: 'quests', target: 3, reward: 400 },
];
const weekSeed = (d = new Date()) => Math.floor(dateSeed(d) / 7);
export const eventForDate = (d = new Date()): GameEvent => EVENTS[Math.abs(weekSeed(d)) % EVENTS.length];
export const nextEvent = (d = new Date()): GameEvent => EVENTS[(Math.abs(weekSeed(d)) + 1) % EVENTS.length];
export const eventClaimKey = (d = new Date()): string => `${eventForDate(d).id}@${weekKey(d)}`;
export function eventProgress(metrics: Metrics, snap: { key: string; metrics: Metrics }, d = new Date()): number {
  const ev = eventForDate(d);
  if (snap.key !== weekKey(d)) return 0;
  return Math.max(0, (metrics[ev.metric] ?? 0) - (snap.metrics[ev.metric] ?? 0));
}

// Cooking and potion buffs: meals cook fish, potions brew chemicals and
// herbs. One active buff at a time, action-count duration, hard caps.
export interface Consumable { id: string; name: string; kind: 'meal' | 'potion'; skill: Skill; inputs: Record<string, number>; xp: number; buff: { xpPct: number; attack: number; gather: number; actions: number }; note: string; }
export const BUFF_CAPS = { xpPct: 20, attack: 5, gather: 3, actions: 10 };
export const CONSUMABLES: Consumable[] = [
  { id: 'grilled-pike', name: 'Grilled Golden Pike', kind: 'meal', skill: 'Cooking', inputs: { 'Golden Pike': 1 }, xp: 35, buff: { xpPct: 10, attack: 0, gather: 0, actions: 5 }, note: '+10% xp for 5 skill actions.' },
  { id: 'hearth-fish-stew', name: 'Hearth Fish Stew', kind: 'meal', skill: 'Cooking', inputs: { 'Amber Trout': 1, 'Verdant Herb Bundle': 1 }, xp: 55, buff: { xpPct: 10, attack: 0, gather: 1, actions: 6 }, note: '+10% xp and +1 gather for 6 actions.' },
  { id: 'sovereign-feast', name: 'Sovereign Fish Feast', kind: 'meal', skill: 'Cooking', inputs: { 'Crystal Koi': 1, 'Feast Plate': 1 }, xp: 90, buff: { xpPct: 20, attack: 2, gather: 1, actions: 8 }, note: '+20% xp (cap), +2 attack, +1 gather for 8 actions.' },
  { id: 'vitality-draught', name: 'Vitality Draught', kind: 'potion', skill: 'Alchemy', inputs: { 'Vitality Tonic': 1 }, xp: 40, buff: { xpPct: 0, attack: 3, gather: 0, actions: 5 }, note: '+3 attack for 5 actions and fights.' },
  { id: 'swift-draught', name: 'Swift Draught', kind: 'potion', skill: 'Alchemy', inputs: { 'Swift Elixir': 1 }, xp: 45, buff: { xpPct: 10, attack: 0, gather: 2, actions: 6 }, note: '+10% xp and +2 gather for 6 actions.' },
  { id: 'dawn-draught', name: 'Dawn Draught', kind: 'potion', skill: 'Alchemy', inputs: { 'Dawn Elixir': 1, 'Verdant Herb Bundle': 1 }, xp: 70, buff: { xpPct: 15, attack: 5, gather: 0, actions: 10 }, note: '+15% xp and +5 attack (cap) for 10 actions (cap).' },
];
export interface ActiveBuff { id: string; actionsLeft: number; }
export const consumableById = (id: string): Consumable | undefined => CONSUMABLES.find((c) => c.id === id);
export function buffBonuses(active: ActiveBuff): { xpPct: number; attack: number; gather: number } {
  const c = consumableById(active.id);
  if (!c || active.actionsLeft <= 0) return { xpPct: 0, attack: 0, gather: 0 };
  return { xpPct: Math.min(BUFF_CAPS.xpPct, c.buff.xpPct), attack: Math.min(BUFF_CAPS.attack, c.buff.attack), gather: Math.min(BUFF_CAPS.gather, c.buff.gather) };
}
export const tickBuff = (active: ActiveBuff): ActiveBuff =>
  active.actionsLeft > 1 ? { ...active, actionsLeft: active.actionsLeft - 1 } : { id: '', actionsLeft: 0 };

// Skill specialization: at level 50 in any skill of a group, choose one of
// three capped paths per group. Respec costs E Points plus a sink item.
export const SPEC_LEVEL = 50;
export const SPEC_RESPEC = { points: 500, item: 'Ledger Token', n: 1 };
export interface SpecOption { id: string; name: string; kind: 'xp' | 'gather' | 'attack' | 'defense'; amount: number; note: string; }
export interface SpecGroup { id: string; name: string; skills: Skill[]; options: SpecOption[]; }
export const SPEC_GROUPS: SpecGroup[] = [
  { id: 'gathering', name: 'Gathering', skills: ['Fishing', 'Mining', 'Woodcutting', 'Herblore'], options: [
    { id: 'tide-reader', name: 'Tide Reader', kind: 'xp', amount: 10, note: '+10% xp in Gathering skills (cap).' },
    { id: 'deep-harvest', name: 'Deep Harvest', kind: 'gather', amount: 2, note: '+2 gather everywhere.' },
    { id: 'hearth-warden-g', name: 'Hearth Warden', kind: 'defense', amount: 3, note: '+3 defense.' } ] },
  { id: 'combat', name: 'Combat', skills: ['Attack', 'Magic', 'Prayer', 'Agility'], options: [
    { id: 'sovereign-edge', name: 'Sovereign Edge', kind: 'attack', amount: 4, note: '+4 attack.' },
    { id: 'bastion-stance', name: 'Bastion Stance', kind: 'defense', amount: 4, note: '+4 defense.' },
    { id: 'battle-scholar', name: 'Battle Scholar', kind: 'xp', amount: 10, note: '+10% xp in Combat skills (cap).' } ] },
  { id: 'crafting', name: 'Crafting', skills: ['Smithing', 'Cooking', 'Alchemy', 'Jewelcrafting', 'Runecrafting'], options: [
    { id: 'master-hand', name: 'Master Hand', kind: 'xp', amount: 10, note: '+10% xp in Crafting skills (cap).' },
    { id: 'forge-guard', name: 'Forge Guard', kind: 'attack', amount: 2, note: '+2 attack.' },
    { id: 'provisioner', name: 'Provisioner', kind: 'gather', amount: 1, note: '+1 gather everywhere.' } ] },
  { id: 'market', name: 'Market', skills: ['Market Mastery'], options: [
    { id: 'ledger-sovereign', name: 'Ledger Sovereign', kind: 'xp', amount: 10, note: '+10% Market Mastery xp (cap).' },
    { id: 'opportunity-eye', name: 'Opportunity Eye', kind: 'gather', amount: 1, note: '+1 gather everywhere.' },
    { id: 'calm-capital', name: 'Calm Capital', kind: 'defense', amount: 2, note: '+2 defense.' } ] },
];
export const specGroupOf = (skill: Skill): SpecGroup | undefined => SPEC_GROUPS.find((g) => g.skills.includes(skill));
export function specUnlocked(group: SpecGroup, xp: Record<string, number>): boolean {
  return group.skills.some((sk) => levelFromXp(xp[sk] ?? 0) >= SPEC_LEVEL);
}
export function specBonuses(specs: Record<string, string>): { attack: number; defense: number; gather: number } {
  let attack = 0; let defense = 0; let gather = 0;
  for (const group of SPEC_GROUPS) {
    const opt = group.options.find((o) => o.id === specs[group.id]);
    if (!opt) continue;
    if (opt.kind === 'attack') attack += Math.min(4, opt.amount);
    if (opt.kind === 'defense') defense += Math.min(4, opt.amount);
    if (opt.kind === 'gather') gather += Math.min(2, opt.amount);
  }
  return { attack, defense, gather };
}
export function specXpPct(specs: Record<string, string>, skill: Skill): number {
  const group = specGroupOf(skill);
  const opt = group?.options.find((o) => o.id === specs[group.id]);
  return opt && opt.kind === 'xp' ? Math.min(10, opt.amount) : 0;
}

// Monster phases for the boss ladder: telegraphed thresholds, each phase
// fires once per fight. Shield absorbs a capped amount at 66% health,
// heal restores a capped amount at 33% (tier II+), enrage adds capped
// power at 33% (tier III+). Simulation is bounded; no infinite loop.
export function bossPhaseInfo(monsterIndex: number): string {
  const tier = bossTierOf(monsterIndex);
  if (tier === 0) return 'No phases; a straight fight.';
  if (tier === 1) return 'Phase at 66% health; shield absorbs up to 12 damage once.';
  if (tier === 2) return 'Phases; shield at 66% (absorbs 18 once), heal at 33% (+12% health once).';
  return 'Phases; shield at 66% (absorbs 24 once), heal at 33% (+15% once) and enrage (+4 power) below 33%.';
}
export function simulateFight(monsterIndex: number, monsterHp: number, monsterPower: number, atk: number, defense: number) {
  const tier = bossTierOf(monsterIndex);
  let hp = monsterHp; let rounds = 0; let taken = 0;
  let shieldUsed = false; let healUsed = false; let enraged = false;
  const phases: string[] = [];
  const shieldAmt = tier === 1 ? 12 : tier === 2 ? 18 : tier === 3 ? 24 : 0;
  while (hp > 0 && rounds < 100) {
    rounds += 1;
    let dmg = Math.max(1, atk);
    if (tier >= 1 && !shieldUsed && hp <= monsterHp * 0.66) {
      shieldUsed = true; const absorbed = Math.min(shieldAmt, dmg); dmg -= absorbed;
      phases.push(`shield phase absorbed ${absorbed}`);
    }
    hp -= dmg;
    if (hp > 0 && tier >= 2 && !healUsed && hp <= monsterHp * 0.33) {
      healUsed = true; const healed = Math.round(monsterHp * (tier === 3 ? 0.15 : 0.12));
      hp = Math.min(monsterHp, hp + healed); phases.push(`heal phase restored ${healed}`);
    }
    if (hp > 0 && tier >= 3 && hp <= monsterHp * 0.33 && !enraged) { enraged = true; phases.push('enrage phase; +4 power'); }
    if (hp > 0) taken += Math.max(0, monsterPower + (enraged ? 4 : 0) - defense);
  }
  return { rounds, taken, phases, won: hp <= 0 };
}

// Enchantment scrolls: permanent per-slot enchant, cap +2 per slot, each
// level consumes a gem plus E Points (sink). Bonus is flat and capped.
export const ENCHANT_MAX = 2;
export const ENCHANT_SLOTS = ['Weapon', 'Tool', 'Charm', 'Garment'];
export const enchantCost = (level: number) => ({ points: 300 * (level + 1), item: level === 0 ? 'Quartz Chip' : 'Cut Dawn Gem', n: 1 });
export function enchantBonuses(enchants: Record<string, number>) {
  const total = ENCHANT_SLOTS.reduce((sum, slot) => sum + Math.min(ENCHANT_MAX, enchants[slot] ?? 0), 0);
  return { attack: Math.min(4, total), defense: Math.min(4, total), gather: Math.min(2, Math.floor(total / 2)), total };
}

// Shared project hall (local): contribute ESC resources as a sink toward
// three tiers; each tier reward claims once. Contribution capped per action.
export interface ProjectTier { points: number; reward: number; title: string; }
export const PROJECT_TIERS: ProjectTier[] = [
  { points: 50, reward: 300, title: 'Hall Raiser' },
  { points: 150, reward: 700, title: 'Hall Keeper' },
  { points: 400, reward: 1500, title: 'Sovereign Patron' },
];
export const PROJECT_CONTRIBUTION_CAP = 20;
export const PROJECT_CONTRIBUTION_STEP = 5;
export interface ProjectState { points: number; claimed: number[]; contributed: number; }
export const emptyProject = (): ProjectState => ({ points: 0, claimed: [], contributed: 0 });
export function contributeProject(inv: Record<string, number>, state: ProjectState, item: string, qty: number):
  { inv: Record<string, number>; state: ProjectState; used: number } {
  const used = Math.max(0, Math.min(PROJECT_CONTRIBUTION_CAP, Math.floor(qty), inv[item] ?? 0));
  if (!used) return { inv, state, used: 0 };
  const nextInv = { ...inv, [item]: (inv[item] ?? 0) - used };
  if (nextInv[item] <= 0) delete nextInv[item];
  return { inv: nextInv, used, state: { ...state, points: state.points + used, contributed: state.contributed + used } };
}
export function claimProjectTier(state: ProjectState): { state: ProjectState; reward: number; tier: number } {
  const idx = PROJECT_TIERS.findIndex((t, i) => state.points >= t.points && !state.claimed.includes(i));
  if (idx < 0) return { state, reward: 0, tier: -1 };
  return { state: { ...state, claimed: [...state.claimed, idx] }, reward: PROJECT_TIERS[idx].reward, tier: idx };
}
export const nextProjectTier = (state: ProjectState): ProjectTier | null =>
  PROJECT_TIERS.find((t, i) => !state.claimed.includes(i)) ?? null;

// Daily bounty board: deterministic date-rotated target over existing
// metrics, progress from a same-day snapshot, claim once per day.
export interface Bounty { id: string; name: string; metric: keyof Metrics; target: number; reward: number; hint: string; }
export const BOUNTIES: Bounty[] = [
  { id: 'tide-bounty', name: 'Tide Bounty', metric: 'fish', target: 5, reward: 180, hint: 'Fish 5 times today (ESC Fishing).' },
  { id: 'warden-bounty', name: 'Warden Bounty', metric: 'kills', target: 3, reward: 200, hint: 'Defeat 3 monsters today (ESC).' },
  { id: 'forge-bounty', name: 'Forge Bounty', metric: 'crafts', target: 3, reward: 200, hint: 'Craft or refine 3 times today (ESC).' },
  { id: 'odyssey-bounty', name: 'Odyssey Bounty', metric: 'wins', target: 2, reward: 220, hint: 'Win 2 AI battles today (Galactic Odyssey).' },
  { id: 'collector-bounty', name: 'Collector Bounty', metric: 'packs', target: 2, reward: 180, hint: 'Open 2 packs today (Galactic Odyssey).' },
  { id: 'deep-bounty', name: 'Deep Bounty', metric: 'mine', target: 4, reward: 180, hint: 'Mine or gather 4 times today (ESC).' },
];
export const bountyForDay = (d = new Date()): Bounty => pickByDate(BOUNTIES, 23, d);
export interface BountySnap { day: string; metrics: Metrics; }
export const emptyBountySnap = (): BountySnap => ({ day: '', metrics: {} });
export function bountyProgress(metrics: Metrics, snap: BountySnap, d = new Date()): number {
  const b = bountyForDay(d);
  if (snap.day !== dayKey(d)) return 0;
  return Math.max(0, (metrics[b.metric] ?? 0) - (snap.metrics[b.metric] ?? 0));
}
export const bountyClaimKey = (d = new Date()): string => `${bountyForDay(d).id}@${dayKey(d)}`;

// Return Circuit (retention, 2026-12-29): a tomorrow preview that gives a
// concrete reason to come back without any new payout, timer pressure, or
// save migration. Pure read of the existing deterministic rotations plus the
// bounded login cycle. The login figure assumes today's claim is made (or
// already was) and the streak continues tomorrow; if a day is missed the
// existing comeback rule applies instead, so nothing here is a promise.
export interface ReturnCircuit {
  tomorrowKey: string;
  nextStreak: number;
  nextLoginReward: number;
  featuredMonster: string;
  featuredFish: string;
  featuredRealm: string;
  bountyName: string;
  bountyReward: number;
  expeditionName: string;
  expeditionReward: number;
}
export function returnCircuit(login: LoginState, d = new Date()): ReturnCircuit {
  const tomorrow = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  const offer = loginOffer(login, dayKey(d));
  const streakAfterToday = offer.claimable ? offer.streak : login.streak;
  const nextStreak = streakAfterToday + 1;
  const featured = featuredToday(tomorrow);
  const bounty = bountyForDay(tomorrow);
  const expedition = expeditionForDay(tomorrow);
  return {
    tomorrowKey: dayKey(tomorrow),
    nextStreak,
    nextLoginReward: LOGIN_REWARDS[(nextStreak - 1) % LOGIN_REWARDS.length],
    featuredMonster: featured.monster.name,
    featuredFish: featured.fish.name,
    featuredRealm: featured.realm,
    bountyName: bounty.name,
    bountyReward: bounty.reward,
    expeditionName: expedition.name,
    expeditionReward: expedition.reward,
  };
}

// Dungeon delve chains (Wave 4): four chained ESC dungeons, four floors
// each, fought in order with health carrying between floors (no rest
// inside; retreat or death ends the run). Entering consumes a key item
// from inventory (sink). Dungeons unlock in chain order by first clear of
// the previous dungeon. Rewards are bounded three ways: each floor pays
// its floor reward at most once per day per dungeon (retreat and re-enter
// cannot refarm a paid floor), the chain completion reward pays once per
// day, and the first-clear bonus pays once ever. A dungeon cleared today
// is sealed until tomorrow. Floor monsters scale visibly per floor and
// reuse the boss phase rules; loot is guaranteed and drop odds are the
// shown monster drop tables. ESC homes not bases; the delve starts from
// and returns to the home.
export interface Dungeon { id: string; name: string; theme: string; attackLevel: number; keyItem: string; floors: number[]; floorReward: number; chainReward: number; firstClearReward: number; }
export const DUNGEONS: Dungeon[] = [
  { id: 'hearth-cellar', name: 'Hearth Cellar', theme: 'Beneath the Parlour; rats, goblin gold and a knight who lost his way home.', attackLevel: 1, keyItem: 'Training Mark', floors: [0, 1, 12, 2], floorReward: 40, chainReward: 250, firstClearReward: 300 },
  { id: 'tidebound-vault', name: 'Tidebound Vault', theme: 'Drowned stone under the home waters; lanterns still lit for no one.', attackLevel: 10, keyItem: 'Ledger Token', floors: [3, 13, 4, 5], floorReward: 90, chainReward: 500, firstClearReward: 600 },
  { id: 'emberforge-depths', name: 'Emberforge Depths', theme: 'The Workshop forge has a basement, and the basement has opinions.', attackLevel: 25, keyItem: 'Aether Rune', floors: [6, 14, 7, 15], floorReward: 160, chainReward: 900, firstClearReward: 1100 },
  { id: 'sovereign-deep-home', name: 'Sovereign Deep Home', theme: 'The deepest room of the home that is not a base; sovereignty waits below.', attackLevel: 45, keyItem: 'Hearth Rune', floors: [8, 9, 16, 17], floorReward: 260, chainReward: 1500, firstClearReward: 2000 },
];
export const DUNGEON_FLOOR_HP_PCT = 10; // +10% monster health per floor past the first, shown in UI
export const DUNGEON_FLOOR_POWER = 1; // +1 monster power per floor past the first, shown in UI
export const dungeonById = (id: string): Dungeon | undefined => DUNGEONS.find((d) => d.id === id);
export interface DungeonState {
  activeId: string; floor: number; day: string;
  clearedToday: string[]; rewardedFloors: Record<string, number>;
  firstClears: string[]; runs: number; floorsCleared: number; completions: number;
}
export const emptyDungeon = (): DungeonState => ({ activeId: '', floor: 0, day: '', clearedToday: [], rewardedFloors: {}, firstClears: [], runs: 0, floorsCleared: 0, completions: 0 });
// Sanitize any persisted value (old saves have none) into a safe state;
// a new calendar day unseals dungeons and resets paid floors, while first
// clears and lifetime counters persist. An active run survives the day
// rollover only on the same day; overnight the delve is abandoned safely.
export function normalizeDungeon(raw: unknown, d = new Date()): DungeonState {
  const base = emptyDungeon();
  if (!raw || typeof raw !== 'object') return { ...base, day: dayKey(d) };
  const r = raw as Partial<DungeonState>;
  const validIds = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && !!dungeonById(x)) : []);
  const today = dayKey(d);
  const sameDay = r.day === today;
  const active = sameDay && typeof r.activeId === 'string' && dungeonById(r.activeId) ? r.activeId : '';
  const rewarded: Record<string, number> = {};
  if (sameDay && r.rewardedFloors && typeof r.rewardedFloors === 'object') {
    for (const [k, v] of Object.entries(r.rewardedFloors)) {
      if (dungeonById(k) && typeof v === 'number' && v > 0) rewarded[k] = Math.min(DUNGEONS.find((x) => x.id === k)!.floors.length, Math.floor(v));
    }
  }
  const num = (v: unknown) => (typeof v === 'number' && v > 0 ? Math.floor(v) : 0);
  return {
    activeId: active,
    floor: active ? Math.max(0, Math.min(3, Math.floor(typeof r.floor === 'number' ? r.floor : 0))) : 0,
    day: today,
    clearedToday: sameDay ? validIds(r.clearedToday) : [],
    rewardedFloors: rewarded,
    firstClears: validIds(r.firstClears),
    runs: num(r.runs), floorsCleared: num(r.floorsCleared), completions: num(r.completions),
  };
}
export const dungeonUnlocked = (state: DungeonState, id: string): boolean => {
  const idx = DUNGEONS.findIndex((d) => d.id === id);
  return idx === 0 || (idx > 0 && state.firstClears.includes(DUNGEONS[idx - 1].id));
};
export function dungeonFloor(dungeon: Dungeon, floor: number) {
  const f = Math.max(0, Math.min(dungeon.floors.length - 1, floor));
  const monsterIndex = dungeon.floors[f];
  const monster = MONSTERS[monsterIndex];
  return {
    floor: f, monsterIndex, monster,
    hp: Math.round(monster.hp * (1 + (DUNGEON_FLOOR_HP_PCT / 100) * f)),
    power: monster.power + DUNGEON_FLOOR_POWER * f,
    reward: dungeon.floorReward,
  };
}
export function startDungeon(state: DungeonState, id: string, inv: Record<string, number>, attackLevel: number, d = new Date()):
  { state: DungeonState; inv: Record<string, number>; ok: boolean; reason: string } {
  const cur = normalizeDungeon(state, d);
  const dungeon = dungeonById(id);
  if (!dungeon) return { state: cur, inv, ok: false, reason: 'Unknown dungeon.' };
  if (cur.activeId) return { state: cur, inv, ok: false, reason: `Already delving ${dungeonById(cur.activeId)?.name}; finish or retreat first.` };
  if (!dungeonUnlocked(cur, id)) return { state: cur, inv, ok: false, reason: `${dungeon.name} is chained shut; first-clear ${DUNGEONS[DUNGEONS.findIndex((x) => x.id === id) - 1].name} to open it.` };
  if (cur.clearedToday.includes(id)) return { state: cur, inv, ok: false, reason: `${dungeon.name} cleared today and sealed until tomorrow; chain reward pays once per day.` };
  if (attackLevel < dungeon.attackLevel) return { state: cur, inv, ok: false, reason: `${dungeon.name} needs Attack level ${dungeon.attackLevel}; you are level ${attackLevel}.` };
  if ((inv[dungeon.keyItem] ?? 0) < 1) return { state: cur, inv, ok: false, reason: `Entry consumes 1 ${dungeon.keyItem} from inventory (sink); you hold ${inv[dungeon.keyItem] ?? 0}.` };
  const nextInv = { ...inv, [dungeon.keyItem]: inv[dungeon.keyItem] - 1 };
  if (nextInv[dungeon.keyItem] <= 0) delete nextInv[dungeon.keyItem];
  return { inv: nextInv, ok: true, reason: '', state: { ...cur, activeId: id, floor: 0, runs: cur.runs + 1 } };
}
// Advance after a won floor. Floor reward pays only past the highest floor
// already paid today; the final floor also pays the once-per-day chain
// reward and, on the first completion ever, the once-only first clear.
export function advanceDungeon(state: DungeonState, d = new Date()):
  { state: DungeonState; floorReward: number; chainReward: number; firstClearReward: number; completed: boolean } {
  const cur = normalizeDungeon(state, d);
  const dungeon = dungeonById(cur.activeId);
  if (!dungeon) return { state: cur, floorReward: 0, chainReward: 0, firstClearReward: 0, completed: false };
  const paidThrough = cur.rewardedFloors[dungeon.id] ?? 0;
  const floorReward = cur.floor + 1 > paidThrough ? dungeon.floorReward : 0;
  const rewardedFloors = { ...cur.rewardedFloors, [dungeon.id]: Math.max(paidThrough, cur.floor + 1) };
  const floorsCleared = cur.floorsCleared + 1;
  if (cur.floor + 1 < dungeon.floors.length) {
    return { floorReward, chainReward: 0, firstClearReward: 0, completed: false, state: { ...cur, floor: cur.floor + 1, rewardedFloors, floorsCleared } };
  }
  const firstClearReward = cur.firstClears.includes(dungeon.id) ? 0 : dungeon.firstClearReward;
  return {
    floorReward, chainReward: dungeon.chainReward, firstClearReward, completed: true,
    state: {
      ...cur, activeId: '', floor: 0, rewardedFloors, floorsCleared,
      clearedToday: cur.clearedToday.includes(dungeon.id) ? cur.clearedToday : [...cur.clearedToday, dungeon.id],
      firstClears: cur.firstClears.includes(dungeon.id) ? cur.firstClears : [...cur.firstClears, dungeon.id],
      completions: cur.completions + 1,
    },
  };
}
export const retreatDungeon = (state: DungeonState, d = new Date()): DungeonState =>
  ({ ...normalizeDungeon(state, d), activeId: '', floor: 0 });

// ---------- Cross-surface streak ledger (Lane 3p) ----------
// Local prototype, no account, no server: the player carries one JSON
// code between Hub, Discord, and Telegram. Merge is union by (day,
// surface), idempotent and commutative; the streak derives from
// distinct days only, so a day marked twice still counts once.
// Import never pays: no points, claims, or multipliers move with the
// ledger, rewards stay earned locally on each surface. Seeding uses
// real recorded marks only, a stored count is never backfilled into
// invented days. Spec: your_files/streak-sync-ledger-2027-01-01.md.
export type StreakSurface = 'hub' | 'discord' | 'telegram';
export interface StreakLedgerEntry { d: string; s: StreakSurface; }
export const STREAK_LEDGER_KIND = 'en-streak-ledger';
export const STREAK_LEDGER_CAP = 1098; // 366 days x 3 surfaces
const STREAK_SURFACES: StreakSurface[] = ['hub', 'discord', 'telegram'];
const validLedgerDay = (d: unknown, today: string): d is string => {
  if (typeof d !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
  const [y, m, dd] = d.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, dd));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1
    && dt.getUTCDate() === dd && d <= today;
};
export function cleanStreakLedger(raw: unknown, today = dayKey()):
  { entries: StreakLedgerEntry[]; dropped: number } {
  const list = Array.isArray(raw) ? raw : [];
  const seen = new Set<string>(); const entries: StreakLedgerEntry[] = [];
  let dropped = Array.isArray(raw) ? 0 : 1;
  for (const e of list) {
    const d = (e as StreakLedgerEntry)?.d; const s = (e as StreakLedgerEntry)?.s;
    if (!validLedgerDay(d, today) || !STREAK_SURFACES.includes(s)) { dropped++; continue; }
    const key = `${d}|${s}`;
    if (seen.has(key)) continue;
    seen.add(key); entries.push({ d, s });
  }
  entries.sort((a, b) => a.d === b.d ? a.s.localeCompare(b.s) : a.d.localeCompare(b.d));
  return { entries: entries.slice(-STREAK_LEDGER_CAP), dropped };
}
export interface StreakLedgerStatus {
  days: number; surfaces: StreakSurface[]; count: number; best: number;
  state: 'done-today' | 'at-risk' | 'broken' | 'fresh'; line: string;
}
export function streakLedgerStatus(entries: StreakLedgerEntry[], today = dayKey()): StreakLedgerStatus {
  const clean = cleanStreakLedger(entries, today).entries;
  const days = [...new Set(clean.map((e) => e.d))];
  const surfaces = STREAK_SURFACES.filter((s) => clean.some((e) => e.s === s));
  let best = 0; let run = 0; let prev = '';
  for (const d of days) { run = prev && daysBetween(prev, d) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  const last = days[days.length - 1] || '';
  const gap = last ? daysBetween(last, today) : 0;
  const state = !last ? 'fresh' : gap === 0 ? 'done-today' : gap === 1 ? 'at-risk' : 'broken';
  const count = state === 'done-today' || state === 'at-risk' ? run : 0;
  const line = `Streak ledger; ${days.length} marked day${days.length === 1 ? '' : 's'} across ${surfaces.length} surface${surfaces.length === 1 ? '' : 's'}, live run x${count} (${state}), best x${best}. Standing only; no points moved, smooth pocket.`;
  return { days: days.length, surfaces, count, best, state, line };
}
export function mergeStreakLedger(current: unknown, incoming: unknown, today = dayKey()) {
  const before = cleanStreakLedger(current, today);
  const inc = cleanStreakLedger(incoming, today);
  const merged = cleanStreakLedger([...before.entries, ...inc.entries], today).entries;
  const beforeDays = new Set(before.entries.map((e) => e.d));
  const addedDays = [...new Set(merged.map((e) => e.d))].filter((d) => !beforeDays.has(d)).length;
  const addedMarks = merged.length - before.entries.length;
  const status = streakLedgerStatus(merged, today);
  const line = `Streak ledger sync; +${addedDays} new day${addedDays === 1 ? '' : 's'}, ${inc.entries.length - addedMarks} mark${inc.entries.length - addedMarks === 1 ? '' : 's'} already held, live run x${status.count} (${status.state}), best x${status.best} across ${status.surfaces.length} surface${status.surfaces.length === 1 ? '' : 's'}. Standing only; no points moved, smooth pocket.`;
  return { entries: merged, addedDays, addedMarks, dropped: inc.dropped, status, line };
}
export const encodeStreakLedger = (entries: unknown, today = dayKey()): string =>
  JSON.stringify({ v: 1, kind: STREAK_LEDGER_KIND, entries: cleanStreakLedger(entries, today).entries });
export function decodeStreakLedger(text: string, today = dayKey()):
  { ok: true; entries: StreakLedgerEntry[]; dropped: number } | { ok: false; error: string } {
  let parsed: unknown;
  try { parsed = JSON.parse(String(text).trim()); } catch {
    return { ok: false, error: 'Streak ledger rejected; paste the full sync code and try again.' };
  }
  const p = parsed as { v?: unknown; kind?: unknown; entries?: unknown };
  if (!p || typeof p !== 'object' || p.kind !== STREAK_LEDGER_KIND || p.v !== 1 || !Array.isArray(p.entries)) {
    return { ok: false, error: 'Streak ledger rejected; that code is not a v1 streak ledger.' };
  }
  const clean = cleanStreakLedger(p.entries, today);
  return { ok: true, entries: clean.entries, dropped: clean.dropped };
}
// Seed from real marks only: the last recorded claim/login day is one
// honest mark; the stored streak count never expands into past days.
export function seedStreakLedger(lastDay: string, surface: StreakSurface = 'hub', today = dayKey()): StreakLedgerEntry[] {
  return cleanStreakLedger([{ d: lastDay, s: surface }], today).entries;
}

// ---------- Lane 4aa: Daily streak/claim-all, Play pack/battle ----------
// Pure readiness reads mirroring each handler gate order; ready
// speaks the visible verb with exact standing, incomplete and
// claimed never speak it. Destructive one-tap forfeit and the
// weekly two-tap arm speak exact before the tap. Battle figures
// read single-source constants shared with the handlers.
export const BATTLE_PLAYER_HP = 30;
export const BATTLE_START_ENERGY = 3;
export const BATTLE_START_HAND = 3;
export const BATTLE_ENERGY_CAP = 6;
export const BATTLE_VICTORY_POINTS = 60;
export const BATTLE_VICTORY_KARMA = 10;
export const BATTLE_VICTORY_SCORE = 100;
export const BATTLE_STREAK_BONUS_PER = 10;
export const BATTLE_COMPANION_ATTACK_CAP = 3;
export const BATTLE_DEFENSE_KARMA = 3;
export const BATTLE_RALLY_HEAL = 2;
export const BATTLE_GARDEN_KARMA_PER_LEVEL = 2;
export const BATTLE_SHIELD_ARRAY_PER_LEVEL = 3;
export const BATTLE_ENERGY_CORE_LEVEL = 2;
export const BATTLE_ENERGY_CORE_BONUS = 1;
export const BATTLE_WAR_ROOM_PER_LEVEL = 1;
export const battleVictoryPoints = (battleStreak: number, tierId: string): number =>
  BATTLE_VICTORY_POINTS + Math.min(battleStreak * BATTLE_STREAK_BONUS_PER, BATTLE_STREAK_BONUS_CAP) + aiTierById(tierId).rewardBonus;
export const battleStartEnergy = (baseUp: Record<string, number>): number =>
  BATTLE_START_ENERGY + ((baseUp['energy-core'] ?? 0) >= BATTLE_ENERGY_CORE_LEVEL ? BATTLE_ENERGY_CORE_BONUS : 0);
export const battleStartShield = (deck: string[], baseUp: Record<string, number>): number =>
  synergyTotals(deck).shield + BATTLE_SHIELD_ARRAY_PER_LEVEL * (baseUp['shield-array'] ?? 0);
export interface BattleBonusParts { synergy: number; featured: number; warRoom: number; fusion: number; awaken: number; companionAttack: number; foil: number; rally: number; }
export const battleBonusDamage = (parts: BattleBonusParts): number =>
  parts.synergy + parts.featured + parts.warRoom * BATTLE_WAR_ROOM_PER_LEVEL + parts.fusion + parts.awaken
  + Math.min(BATTLE_COMPANION_ATTACK_CAP, parts.companionAttack) + parts.foil + parts.rally;

export interface PlayReadiness { state: 'ready' | 'incomplete' | 'claimed'; verb: string; subject: string; detail: string; reward?: number; }

// Streak sync: show, preview, confirm, cancel.
export function showStreakSyncReadiness(current: StreakLedgerEntry[], codeShown: boolean, today = dayKey()): PlayReadiness {
  const clean = cleanStreakLedger(current, today).entries;
  const status = streakLedgerStatus(clean, today);
  return { state: 'ready', verb: 'Show', subject: 'my streak sync code', detail: `${status.days} marked day${status.days === 1 ? '' : 's'}, ${clean.length} mark${clean.length === 1 ? '' : 's'} across ${status.surfaces.length} surface${status.surfaces.length === 1 ? '' : 's'}, live run ${status.count} (${status.state}), best ${status.best}; ${codeShown ? 'replaces the code shown below with a fresh copy of the same standing' : 'shows the code below to long-press and copy'}; you carry it yourself to Discord or Telegram, nothing is uploaded anywhere; standing only, no E Points, claims or multipliers move` };
}
export function previewStreakSyncReadiness(current: StreakLedgerEntry[], input: string, pendingShown: boolean, today = dayKey()): PlayReadiness {
  const subject = 'streak sync code';
  const clears = pendingShown ? 'the preview now shown is dropped' : 'no preview is shown';
  if (!input.trim()) return { state: 'incomplete', verb: 'Preview', subject, detail: `nothing pasted yet; paste a streak sync code first; tapping now merges nothing and ${clears}; standing only, no points move` };
  const decoded = decodeStreakLedger(input, today);
  if (!decoded.ok) return { state: 'incomplete', verb: 'Preview', subject, detail: `${input.length} characters pasted, not echoed back; ${decoded.error} Tapping now merges nothing and ${clears}; standing only, no points move` };
  const preview = mergeStreakLedger(current, decoded.entries, today);
  return { state: 'ready', verb: 'Preview', subject, detail: `${decoded.entries.length} incoming mark${decoded.entries.length === 1 ? '' : 's'}${decoded.dropped ? `, ${decoded.dropped} junk or future mark${decoded.dropped === 1 ? '' : 's'} dropped` : ', none dropped'}; ${preview.line} Preview only, nothing merges on this tap; confirm to merge these marks or cancel to drop the preview; standing only, no E Points move` };
}
export function confirmStreakSyncReadiness(current: StreakLedgerEntry[], pending: { entries: StreakLedgerEntry[]; dropped: number } | null, today = dayKey()): PlayReadiness {
  const subject = 'streak sync merge';
  if (!pending) return { state: 'incomplete', verb: 'Confirm', subject, detail: 'no preview is standing; preview a streak sync code first; tapping now merges nothing' };
  const before = cleanStreakLedger(current, today).entries;
  const merged = mergeStreakLedger(before, pending.entries, today);
  return { state: 'ready', verb: 'Confirm', subject, detail: `${merged.line} Ledger marks ${before.length} to ${merged.entries.length}${pending.dropped ? `, ${pending.dropped} junk or future mark${pending.dropped === 1 ? '' : 's'} stay dropped` : ''}; the preview and the pasted code clear after the merge; a day marked on two surfaces still counts once; standing only, no E Points, claims or multipliers move, nothing is uploaded` };
}
export function cancelStreakSyncReadiness(pending: { entries: StreakLedgerEntry[] } | null, current: StreakLedgerEntry[], today = dayKey()): PlayReadiness {
  const subject = 'streak sync preview';
  if (!pending) return { state: 'incomplete', verb: 'Cancel', subject, detail: 'no preview is standing; nothing to drop, standing untouched' };
  const marks = cleanStreakLedger(current, today).entries.length;
  return { state: 'ready', verb: 'Cancel', subject, detail: `drops the preview of ${pending.entries.length} incoming mark${pending.entries.length === 1 ? '' : 's'} on this one tap; nothing merges, your ${marks} ledger mark${marks === 1 ? '' : 's'} stay exactly as they are and the pasted code stays in the box to preview again; standing only, no points move` };
}

// Weekly claim-all: first tap arms this exact board, second banks.
export function claimAllWeeklyReadiness(board: WeeklyQuestBoard, claimedGoals: string[], armed: boolean): PlayReadiness {
  const subject = 'all weekly quests';
  const fresh = board.rows.filter((r) => r.claimable && !claimedGoals.includes(r.claimKey));
  if (board.boardClear || (!fresh.length && board.rows.length > 0 && board.claimedCount === board.rows.length)) {
    return { state: 'claimed', verb: 'Claim', subject, detail: `weekly board clear for ${board.week}, all ${board.rows.length} weekly quests claimed; new board Monday` };
  }
  if (!fresh.length) {
    const open = board.rows.filter((r) => !r.claimed && !claimedGoals.includes(r.claimKey));
    const nearest = open.sort((a, b) => (b.current / b.target) - (a.current / a.target))[0];
    return { state: 'incomplete', verb: 'Claim', subject, detail: `none ready for ${board.week}; board ${board.claimedCount} of ${board.rows.length} claimed${nearest ? `, nearest ${nearest.name} at ${nearest.current} of ${nearest.target} for ${nearest.reward} E Points` : ''}; finish one weekly quest and the confirmed sweep unlocks; tapping now claims nothing and pays nothing` };
  }
  const reward = fresh.reduce((sum, r) => sum + r.reward, 0);
  const names = fresh.map((r) => `${r.name} ${r.reward}`).join(', ');
  const claimedAfter = board.rows.filter((r) => r.claimed || claimedGoals.includes(r.claimKey)).length + fresh.length;
  const clears = claimedAfter === board.rows.length;
  if (!armed) return { state: 'ready', verb: 'Arm claim-all for', subject, detail: `first tap only arms the confirm for this exact board, ${fresh.length} weekly quest${fresh.length === 1 ? '' : 's'} ready (${names} E Points), plus ${reward} E Points standing for ${board.week}; nothing is claimed and nothing pays on this tap; a second tap on the same board banks it${clears ? ' and clears the weekly board' : ''}, and a changed board re-arms instead of paying stale` };
  return { state: 'ready', verb: 'Confirm claim-all for', subject, reward, detail: `second tap banks ${fresh.length} weekly quest${fresh.length === 1 ? '' : 's'} (${names} E Points) for ${board.week} exactly once; board ${board.claimedCount} of ${board.rows.length} claimed to ${claimedAfter} of ${board.rows.length}${clears ? ', weekly board clear, new board Monday' : ''}; already-claimed quests are skipped, never paid twice` };
}

// Pack: cost gate, odds, pity and spec credit exact.
export function openPackReadiness(points: number, pity: number, specAward: number): PlayReadiness {
  const subject = 'pack';
  const odds = PACK_ODDS.map((o) => `${o.rarity} ${o.pct} percent`).join(', ');
  if (points < PACK_COST) return { state: 'incomplete', verb: 'Open', subject, detail: `a pack costs ${PACK_COST} E Points and you hold ${points}, short by ${PACK_COST - points}; win battles or quest in ESC first; tapping now opens nothing and spends nothing; odds per card ${odds}, pity ${pity} of ${PITY_LIMIT}` };
  const guaranteed = pity >= PITY_LIMIT - 1;
  return { state: 'ready', verb: 'Open', subject, detail: `costs ${PACK_COST} E Points, balance ${points} to ${points - PACK_COST}; ${PACK_SIZE} cards at odds per card ${odds}; foil chance ${FOIL_CHANCE_PCT} percent per card for plus 1 battle damage; pity ${pity} of ${PITY_LIMIT} packs since Legendary or better, ${guaranteed ? 'so this pack is guaranteed Legendary or better, the first card upgraded if the roll misses' : `a Legendary or better resets pity to 0, otherwise pity rises to ${pity + 1} and Legendary or better is guaranteed by pack ${PITY_LIMIT} without one`}; plus ${specAward} speculation credit${specAward === 1 ? '' : 's'} toward the daily cap, no value promised; E Points only, no real money, no cash prize` };
}

// AI tier choice: locked mid-battle, otherwise exact tier standing.
export function aiTierReadiness(tierId: string, currentTierId: string, battleActive: boolean): PlayReadiness {
  const tier = AI_TIERS.find((t) => t.id === tierId);
  if (!tier) return { state: 'incomplete', verb: 'Choose', subject: 'AI tier', detail: 'that tier is not on the ladder; nothing changes' };
  if (battleActive) return { state: 'incomplete', verb: 'Choose', subject: `${tier.name} tier`, detail: `a battle is running; finish the current battle before changing AI tier; tapping now keeps ${aiTierById(currentTierId).name} for this fight and changes nothing` };
  const chosen = tier.id === currentTierId;
  return { state: 'ready', verb: 'Choose', subject: `${tier.name} tier`, detail: `${chosen ? 'already chosen; tapping again keeps it and restates the standing' : `switches from ${aiTierById(currentTierId).name} for the next battle`}; ${tier.aiHp} AI health, plus ${tier.damageBonus} AI damage per card, plus ${tier.rewardBonus} victory E Points; ${tier.note} No E Points move on this tap` };
}

export interface AiBattleReadinessState {
  hp: number; ai: number; energy: number; hand: string[]; draw: string[];
  turn: number; shield: number; tier: string; aiShield: number;
  burn: number; playerBurn: number; rally: number; aiRally: number; deck: string[];
}
export function startBattleReadiness(deck: string[], owned: Record<string, number>, tierId: string, baseUp: Record<string, number>, battleStreak: number): PlayReadiness {
  const tier = aiTierById(tierId);
  const subject = `battle vs ${tier.name}`;
  const check = validateDeck(deck, owned);
  if (!check.legal) return { state: 'incomplete', verb: 'Start', subject, detail: `deck not legal yet; ${check.notes[0]} First fix: ${check.fix} Tapping now starts nothing and spends nothing` };
  const energy = battleStartEnergy(baseUp);
  const shield = battleStartShield(deck, baseUp);
  const victory = battleVictoryPoints(battleStreak, tier.id);
  return { state: 'ready', verb: 'Start', subject, detail: `legal deck of ${deck.length} cards; you at ${BATTLE_PLAYER_HP} health, ${energy} energy${energy > BATTLE_START_ENERGY ? ` including the energy core bonus at level ${BATTLE_ENERGY_CORE_LEVEL} or more` : ''}, ${Math.min(BATTLE_START_HAND, deck.length)} cards in hand and ${Math.max(0, deck.length - BATTLE_START_HAND)} in the draw pile, starting shield ${shield}; ${tier.name} at ${tier.aiHp} health, plus ${tier.damageBonus} damage per AI card; victory pays ${victory} E Points at battle streak ${battleStreak} (base ${BATTLE_VICTORY_POINTS}, streak bonus capped at ${BATTLE_STREAK_BONUS_CAP}, tier bonus plus ${tier.rewardBonus}), plus ${BATTLE_VICTORY_KARMA} karma before any garden bonus and plus ${BATTLE_VICTORY_SCORE} score${deck.length === DECK_MAX ? ', and a full-deck win counts toward the win path' : ''}; keywords capped both sides, burn cap ${KEYWORD_CAPS.Burn}, rally cap ${KEYWORD_CAPS.Rally}; this fight is saved on this device and resumes if you close the app; local battle only, no fake online players` };
}
export function battleCardReadiness(battle: AiBattleReadinessState | null, cardId: string, bonusDamage: number, victoryPoints: number): PlayReadiness {
  if (!battle) return { state: 'incomplete', verb: 'Play', subject: 'card', detail: 'no battle is running; start a battle first' };
  const card = cardById(cardId);
  const subject = card.name;
  if (!battle.hand.includes(cardId)) return { state: 'incomplete', verb: 'Play', subject, detail: `not in your hand of ${battle.hand.length}; tapping now plays nothing` };
  if (card.cost > battle.energy) return { state: 'incomplete', verb: 'Play', subject, detail: `costs ${card.cost} energy and you hold ${battle.energy} this turn, short by ${card.cost - battle.energy}; end the turn to restore energy; tapping now plays nothing and spends nothing` };
  const effect = cardEffect(card);
  const kw = cardKeyword(card);
  const outcome = effect.kind === 'shield'
    ? `gains ${effect.amount} shield on top of your ${battle.shield}, absorbing AI damage before health, and deals no damage`
    : effect.kind === 'heal'
      ? `heals ${effect.amount} toward the ${BATTLE_HEALTH_CAP} health cap from ${battle.hp} and gains 1 energy, and deals no damage`
      : effect.kind === 'karma' && isDefense(card)
        ? `heals ${effect.amount} toward the ${BATTLE_HEALTH_CAP} health cap from ${battle.hp} and gains ${BATTLE_DEFENSE_KARMA} karma, and deals no damage`
        : effect.kind === 'draw'
          ? `deals ${card.power} plus ${bonusDamage} bonus damage to the AI, shield absorbing all but ${kw.keyword === 'Pierce' ? kw.amount : 0} pierced, then draws up to ${effect.amount} from your ${battle.draw.length} card draw pile`
          : effect.kind === 'rally'
            ? `deals ${effect.amount} plus ${bonusDamage} bonus damage to the AI, shield absorbing all but ${kw.keyword === 'Pierce' ? kw.amount : 0} pierced, and heals ${BATTLE_RALLY_HEAL} toward the ${BATTLE_HEALTH_CAP} cap`
            : effect.kind === 'karma'
              ? `deals ${card.power} plus ${bonusDamage} bonus damage to the AI, shield absorbing all but ${kw.keyword === 'Pierce' ? kw.amount : 0} pierced, and gains ${effect.amount} karma`
              : `deals ${effect.amount} plus ${bonusDamage} bonus damage to the AI, shield absorbing all but ${kw.keyword === 'Pierce' ? kw.amount : 0} pierced past its ${battle.aiShield} shield`;
  return { state: 'ready', verb: 'Play', subject, detail: `${card.type}, ${card.rarity}, ${card.realm}, power ${card.power}, cost ${card.cost} of your ${battle.energy} energy, leaving ${battle.energy - card.cost}; ${outcome}; keyword ${kw.label} capped; standing turn ${battle.turn}, your health ${battle.hp}, AI health ${battle.ai}, your shield ${battle.shield}, AI shield ${battle.aiShield}, burn on AI ${battle.burn}, burn on you ${battle.playerBurn}, rally ${battle.rally} of ${KEYWORD_CAPS.Rally}; if the AI falls this play, victory pays ${victoryPoints} E Points; bonus damage ${bonusDamage} already counts synergy, featured realm, base, fusion, awakening, companion, foil and rally where they stand` };
}
export function endTurnReadiness(battle: AiBattleReadinessState | null, victoryPoints: number, baseUp: Record<string, number>): PlayReadiness {
  if (!battle) return { state: 'incomplete', verb: 'End', subject: 'turn', detail: 'no battle is running; nothing to end' };
  const tier = aiTierById(battle.tier);
  if (battle.burn > 0 && battle.burn >= battle.ai) {
    return { state: 'ready', verb: 'End', subject: 'turn', detail: `burn ticks ${battle.burn} on the AI at ${battle.ai} health and finishes it before it plays; victory by burn pays ${victoryPoints} E Points, plus ${BATTLE_VICTORY_KARMA} karma and plus ${BATTLE_VICTORY_SCORE} score, battle streak rises by 1` };
  }
  const nextEnergy = Math.min(BATTLE_ENERGY_CAP, BATTLE_START_ENERGY + battle.turn) + ((baseUp['energy-core'] ?? 0) >= BATTLE_ENERGY_CORE_LEVEL ? BATTLE_ENERGY_CORE_BONUS : 0);
  const refill = Math.min(Math.max(0, BATTLE_START_HAND - battle.hand.length), battle.draw.length);
  return { state: 'ready', verb: 'End', subject: 'turn', detail: `${battle.burn > 0 ? `burn ticks ${battle.burn} on the AI first, ${battle.ai} to ${battle.ai - battle.burn} health, then decays to ${Math.max(0, battle.burn - 1)}; ` : 'no burn standing on the AI; '}${tier.name} then plays one card from its ${AI_DECK.length} card deck at plus ${tier.damageBonus} damage and plus ${battle.aiRally} rally, your ${battle.shield} shield absorbing all but any pierce, and burn on you ticks after its card; defeat resets your battle streak and loses no E Points; if you stand, turn ${battle.turn + 1} opens at ${nextEnergy} energy with your hand refilled by up to ${refill} toward ${BATTLE_START_HAND} from ${battle.draw.length} in the draw pile${battle.hand.length + battle.draw.length === 0 ? '; hand and draw pile are both empty, so the battle ends in a draw' : ''}; your health ${battle.hp}, AI health ${battle.ai} at this read` };
}
export function forfeitBattleReadiness(battle: AiBattleReadinessState | null, battleStreak: number, bestStreak: number): PlayReadiness {
  if (!battle) return { state: 'incomplete', verb: 'Forfeit', subject: 'battle', detail: 'no battle is running; nothing to forfeit' };
  return { state: 'ready', verb: 'Forfeit', subject: `battle vs ${aiTierById(battle.tier).name}`, detail: `destructive and immediate on this one tap, with no confirmation step; the turn ${battle.turn} fight is discarded at your health ${battle.hp} and AI health ${battle.ai}, battle streak resets ${battleStreak} to 0, best streak ${bestStreak} stands; no E Points lost, wins, score, karma, deck and collection untouched; rebuild and return stronger, or step down a tier` };
}

// Lane 4ab: game toggle, ESC rest, skill action, sink craft, delve
// floor and retreat readiness. Pure reads mirroring each handler gate
// order; random outcomes (fish species, delve attack roll and drops)
// speak exact bounded ranges, never a promised roll.
export function gameToggleReadiness(target: 'Galactic' | 'ESC', current: 'Galactic' | 'ESC', subTab: string, points: number, standing: string): PlayReadiness {
  const subject = target === 'Galactic' ? 'Galactic Odyssey' : 'ESC';
  const chosen = target === current;
  return { state: 'ready', verb: 'Open', subject, detail: `${chosen ? `already the chosen game; tapping again keeps it and returns to the Play lane${subTab === 'Play' ? ' you are on' : ` from the ${subTab} lane`}` : `switches the Play lane from ${current === 'Galactic' ? 'Galactic Odyssey' : 'ESC'} to ${subject} and opens the Play lane${subTab === 'Play' ? '' : ` from the ${subTab} lane`}`}; ${standing}; shared wallet ${points} E Points unchanged, one save for both games, nothing is spent, claimed or reset on this tap` };
}
export function restReadiness(room: string, homeLevel: number, hp: number, energy: number): PlayReadiness {
  const r = roomBonuses(room, homeLevel);
  const healthAfter = Math.max(hp, r.restHealth);
  const known = HOME_ROOMS.includes(room);
  return { state: 'ready', verb: 'Rest in your', subject: room, detail: `health ${hp} to ${healthAfter}${hp > r.restHealth ? `, never lowered below your standing health (this room restores to ${r.restHealth})` : ''}, energy set to exactly ${r.restEnergy} from ${energy}${energy > r.restEnergy ? ', lower than your standing energy' : ''}${room === 'Parlour' && r.level ? `, Parlour Hearth level ${r.level} in the math` : ''}${known && ROOM_EFFECTS[room] ? `; ${ROOM_EFFECTS[room].note}` : ''} No E Points move, combo and buffs untouched, homes not bases` };
}
export interface SkillActionReadinessInput {
  energy: number; xp: Record<string, number>; combo: { skill: string; count: number };
  buffActions: number; activeBuff: ActiveBuff; specs: Record<string, string>;
  room: string; homeLevel: number; gatherBonus: number; inv: Record<string, number>;
  fishingSpot: string; baitChoice: string; fishLog: Record<string, number>;
  featuredFishName: string; featuredResourceName: string; expedition: ExpeditionState;
}
export function skillActionReadiness(skill: Skill, input: SkillActionReadinessInput): PlayReadiness {
  const a = ACTIONS[skill];
  const subject = skill === 'Fishing' ? `Fishing; species roll by level ${levelFromXp(input.xp.Fishing ?? 0)}` : `${skill}; gain ${a.item}`;
  if (input.energy < SKILL_ACTION_ENERGY_COST) {
    return { state: 'incomplete', verb: a.verb, subject, detail: `a skill action costs ${SKILL_ACTION_ENERGY_COST} energy and you hold ${input.energy}, short by ${SKILL_ACTION_ENERGY_COST - input.energy}; rest at home to restore, then return; tapping now trains nothing and spends nothing` };
  }
  const streak = input.combo.skill === skill ? input.combo.count + 1 : 0;
  const quizMult = input.buffActions > 0 ? 1 + QUIZ_BUFF_PCT / 100 : 1;
  const buffMult = 1 + buffBonuses(input.activeBuff).xpPct / 100;
  const specMult = 1 + specXpPct(input.specs, skill) / 100;
  const roomMath = roomBonuses(input.room, input.homeLevel, skill);
  const gatherBonus = input.gatherBonus + roomMath.gatherBonus;
  let itemGain = 1 + Math.floor(gatherBonus / 3);
  const mults = `combo x${comboMultiplier(streak).toFixed(2)}${streak >= COMBO_CAP ? ' capped' : ''}${input.buffActions > 0 ? `, quiz buff plus ${QUIZ_BUFF_PCT}% (${input.buffActions} actions left, one ticks)` : ''}${buffMult > 1 ? `, meal or potion buff plus ${buffBonuses(input.activeBuff).xpPct}%${input.activeBuff.actionsLeft > 0 ? ` (${input.activeBuff.actionsLeft} actions left, one ticks)` : ''}` : ''}${specMult > 1 ? `, specialization plus ${specXpPct(input.specs, skill)}%` : ''}${roomMath.xpBonus ? `, room bonus plus ${roomMath.xpBonus} xp in your ${input.room}` : ''}`;
  const exp = advanceExpedition(input.expedition, skill === 'Fishing' ? 'fish' : 'gather');
  const expNote = exp.completedNow ? `; expedition ${expeditionDef(exp.state).name} completes, claim plus ${expeditionDef(exp.state).reward} E Points in the Expedition card once today` : exp.advanced ? `; expedition step ${exp.state.step + 1} of ${expeditionDef(exp.state).steps.length} advances` : '';
  const level = levelFromXp(input.xp[skill] ?? 0);
  if (skill === 'Fishing') {
    const spot = spotById(input.fishingSpot);
    const useSpot = level >= spot.level ? spot : FISHING_SPOTS[0];
    const bait = baitById(input.baitChoice);
    const baitUsed = !!bait && (input.inv[bait.name] ?? 0) >= 1;
    const weights = fishWeights(level, useSpot.id, baitUsed && bait ? bait.id : '');
    const top = [...weights].sort((x, y) => y.pct - x.pct)[0];
    const xpFor = (species: FishSpecies) => Math.round(species.xp * comboMultiplier(streak) * quizMult * buffMult * specMult * (species.name === input.featuredFishName ? 1 + FEATURED_BONUS.fishXpPct / 100 : 1) * (1 + speciesMastery(input.fishLog[species.name] ?? 0).xpPct / 100)) + roomMath.xpBonus;
    const xpValues = weights.map((w) => xpFor(w.species));
    return { state: 'ready', verb: 'Fish', subject, detail: `costs ${SKILL_ACTION_ENERGY_COST} energy, ${input.energy} to ${input.energy - SKILL_ACTION_ENERGY_COST}; casts at ${useSpot.name}${level < spot.level ? ` because ${spot.name} needs Fishing ${spot.level} and you are level ${level}` : ''}${bait ? baitUsed ? `, one ${bait.name} consumed (owned ${input.inv[bait.name] ?? 0} to ${(input.inv[bait.name] ?? 0) - 1}, plus ${bait.rareBonusPct}% rare weight)` : `, no ${bait.name} in inventory so the cast is unbaited` : ', no bait chosen'}; ${weights.length} eligible species, top catch ${top.species.name} at ${top.pct}%, species level ${Math.min(...weights.map((w) => w.species.level))} to ${Math.max(...weights.map((w) => w.species.level))}; the roll decides the species, xp lands between ${Math.min(...xpValues)} and ${Math.max(...xpValues)} Fishing xp by species, mastery and featured standing, never promised ahead; gains ${itemGain} of the caught species, collection log updates; ${mults}${expNote}` };
  }
  const featuredExtra = a.item === input.featuredResourceName ? FEATURED_BONUS.resourceExtra : 0;
  itemGain += featuredExtra;
  const xpGain = Math.round(a.xp * comboMultiplier(streak) * quizMult * buffMult * specMult) + roomMath.xpBonus;
  return { state: 'ready', verb: a.verb, subject, detail: `costs ${SKILL_ACTION_ENERGY_COST} energy, ${input.energy} to ${input.energy - SKILL_ACTION_ENERGY_COST}; level ${level} ${skill} at ${input.xp[skill] ?? 0} xp, plus ${xpGain} xp to ${(input.xp[skill] ?? 0) + xpGain}; gains ${itemGain} ${a.item}${featuredExtra ? ` including the featured resource plus ${featuredExtra}` : ''}, owned ${input.inv[a.item] ?? 0} to ${(input.inv[a.item] ?? 0) + itemGain}; ${mults}${expNote}` };
}
export function craftSinkReadiness(name: string, inputs: Record<string, number>, inv: Record<string, number>, xpSkill: string, xpGain: number, note: string, crafts: number): PlayReadiness {
  const missing = Object.entries(inputs).filter(([item, n]) => (inv[item] ?? 0) < n);
  const inputLine = Object.entries(inputs).map(([item, n]) => `${n} ${item} (have ${inv[item] ?? 0})`).join(', ');
  if (missing.length) {
    return { state: 'incomplete', verb: 'Craft', subject: name, detail: `missing ${missing.map(([item, n]) => `${n} ${item}, have ${inv[item] ?? 0}, short by ${n - (inv[item] ?? 0)}`).join(', ')}; inputs needed ${inputLine}; tapping now crafts nothing and consumes nothing` };
  }
  const after = Object.entries(inputs).map(([item, n]) => `${item} ${inv[item] ?? 0} to ${(inv[item] ?? 0) - n}`).join(', ');
  return { state: 'ready', verb: 'Craft', subject: name, detail: `inputs consumed as a sink, ${after}; owned ${name} ${inv[name] ?? 0} to ${(inv[name] ?? 0) + 1}${xpGain > 0 ? `, plus ${xpGain} ${xpSkill} xp` : ''}, crafts ${crafts} to ${crafts + 1}; ${note} No masterwork crit roll on this sink craft, no E Points move` };
}
export interface DelveReadinessInput {
  hp: number; points: number; attackLevel: number; attackBonus: number; defenseBonus: number;
  activeBuff: ActiveBuff; escStreak: number; expedition: ExpeditionState;
}
export function delveFloorReadiness(state: DungeonState, input: DelveReadinessInput): PlayReadiness {
  const cur = normalizeDungeon(state);
  const def = dungeonById(cur.activeId);
  if (!def) return { state: 'incomplete', verb: 'Delve', subject: 'dungeon floor', detail: 'no active delve; enter a dungeon first; health carries between floors, so rest at home before you descend; tapping now fights nothing' };
  const fl = dungeonFloor(def, cur.floor);
  const subject = `floor ${cur.floor + 1} of ${def.name}; fight ${fl.monster.name}`;
  const atkBase = 6 + input.attackLevel * 2 + input.attackBonus;
  const simLow = simulateFight(fl.monsterIndex, fl.hp, fl.power, atkBase, input.defenseBonus);
  const simHigh = simulateFight(fl.monsterIndex, fl.hp, fl.power, atkBase + 5, input.defenseBonus);
  const takenMin = Math.min(simLow.taken, simHigh.taken);
  const takenMax = Math.max(simLow.taken, simHigh.taken);
  const adv = advanceDungeon(cur);
  const totalReward = adv.floorReward + adv.chainReward + adv.firstClearReward;
  const lost = Math.floor((input.points * RESPAWN.pointsLossPercent) / 100);
  const death = input.hp <= takenMin ? `death is certain on this read: damage taken ${takenMin} to ${takenMax} against your ${input.hp} health, you wake in your Parlour at ${RESPAWN.health} health and ${RESPAWN.energy} energy, lose ${lost} carried E Points (${RESPAWN.pointsLossPercent}% of ${input.points}), deaths rise by 1, streak resets, paid floors stay paid today and re-entry needs a new ${def.keyItem}`
    : input.hp <= takenMax ? `death is possible on a low attack roll: damage taken ${takenMin} to ${takenMax} against your ${input.hp} health; if you fall you wake in your Parlour at ${RESPAWN.health} health, lose ${lost} carried E Points, paid floors stay paid today and re-entry needs a new ${def.keyItem}`
    : `you survive this floor on every attack roll: damage taken ${takenMin} to ${takenMax}, health ${input.hp} to ${input.hp - takenMax} or better`;
  const drops = monsterDrops(fl.monsterIndex).map((d) => `${d.item} ${d.chance}%`).join(', ');
  const exp = advanceExpedition(input.expedition, 'hunt');
  const expNote = exp.completedNow ? `; expedition ${expeditionDef(exp.state).name} completes on a win, claim plus ${expeditionDef(exp.state).reward} E Points once today` : exp.advanced ? `; expedition step ${exp.state.step + 1} of ${expeditionDef(exp.state).steps.length} advances on a win` : '';
  return { state: 'ready', verb: 'Delve', subject, detail: `${fl.monster.name} at ${fl.hp} health and ${fl.power} power (floor scaling plus ${DUNGEON_FLOOR_HP_PCT}% health and plus ${DUNGEON_FLOOR_POWER} power past floor 1), your attack roll ${atkBase} to ${atkBase + 5} at Attack level ${input.attackLevel} with plus ${input.attackBonus} bonus, defense plus ${input.defenseBonus}, rounds ${Math.min(simLow.rounds, simHigh.rounds)} to ${Math.max(simLow.rounds, simHigh.rounds)}; ${death}; on a win plus ${totalReward} E Points (floor ${adv.floorReward}${adv.floorReward ? '' : ', floor already paid today and retreat cannot refarm it'}, chain ${adv.chainReward} once today${adv.firstClearReward ? `, first clear ${adv.firstClearReward} once ever and the next dungeon opens` : ''}), loot ${fl.monster.loot} always, drops ${drops}, plus ${MONSTER_KILL_ATTACK_XP} Attack xp, monster streak ${input.escStreak} to ${input.escStreak + 1}${input.activeBuff.actionsLeft > 0 ? `, active buff ticks (${input.activeBuff.actionsLeft} actions left)` : ''}; ${adv.completed ? `${def.name} seals until tomorrow on completion` : `health carries to floor ${cur.floor + 2} with no rest inside`}${expNote}` };
}
export function retreatDelveReadiness(state: DungeonState, hp: number, room: string): PlayReadiness {
  const cur = normalizeDungeon(state);
  const def = dungeonById(cur.activeId);
  if (!def) return { state: 'incomplete', verb: 'Retreat', subject: 'to home', detail: 'no active delve to retreat from; tapping now changes nothing' };
  return { state: 'ready', verb: 'Retreat', subject: `from ${def.name} to home`, detail: `ends the run immediately on this one tap with no confirmation step, at floor ${cur.floor + 1} of ${def.floors.length}; the entry key is spent, paid floors stay paid today (paid through floor ${cur.rewardedFloors[def.id] ?? 0}), your health is unchanged at ${hp}, no E Points move and no record is erased; rest in your ${room}, then re-enter with a new ${def.keyItem} if you choose` };
}
