import { DailyLog } from './supabase';
import { START_DATE_STR, RACE_DATE_STR, TOTAL_DAYS } from './constants';

// ─── Date utilities ───────────────────────────────────────────────────────────

export function todayStr(): string {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

/** 'YYYY-MM-DD' → 'Feb 17' (Canadian locale) */
export function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });
}

/** Number of days from startStr to endStr (exclusive end) */
export function daysBetween(startStr: string, endStr: string): number {
  const start = new Date(startStr + 'T12:00:00');
  const end = new Date(endStr + 'T12:00:00');
  return Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}

/** Days remaining until race (negative = after race) */
export function daysUntilRace(today: string = todayStr()): number {
  return daysBetween(today, RACE_DATE_STR);
}

/** Day number in plan (1 = Feb 17, 44 = Apr 1) */
export function dayInPlan(dateStr: string = todayStr()): number {
  return daysBetween(START_DATE_STR, dateStr) + 1;
}

/** Week number (1–7) for a given date */
export function weekOfDate(dateStr: string): number {
  const day = daysBetween(START_DATE_STR, dateStr); // 0-indexed
  return Math.min(7, Math.floor(day / 7) + 1);
}

/** Current week based on today */
export function currentWeekNum(today: string = todayStr()): number {
  if (today < START_DATE_STR) return 0;
  if (today > RACE_DATE_STR) return 7;
  return weekOfDate(today);
}

/** Day of week abbreviation (Mon, Tue, …) */
export function dayOfWeekAbbr(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-CA', { weekday: 'short' });
}

// ─── Computed stats (SPEC.md section 9) ──────────────────────────────────────

export function totalKm(logs: DailyLog[]): number {
  return logs.reduce((sum, l) => sum + (l.run_distance ?? 0), 0);
}

/** Consecutive logged days counting back from today */
export function streak(logs: DailyLog[]): number {
  const logDates = new Set(logs.map(l => l.date));
  const today = todayStr();
  let current = today;
  let count = 0;

  // Walk back from today
  for (let i = 0; i <= TOTAL_DAYS; i++) {
    const [y, m, d] = current.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    const dateStr = date.toISOString().split('T')[0];
    if (!logDates.has(dateStr)) break;
    count++;
    date.setDate(date.getDate() - 1);
    current = date.toISOString().split('T')[0];
  }
  return count;
}

export function longest(logs: DailyLog[]): number {
  if (logs.length === 0) return 0;
  return Math.max(...logs.map(l => l.run_distance ?? 0));
}

/** Planned km for all run days up to and including today */
export function plannedKmToDate(planDays: { date: string; km: number }[], today: string = todayStr()): number {
  return planDays
    .filter(d => d.date <= today && d.km > 0)
    .reduce((sum, d) => sum + d.km, 0);
}

export function completionPct(logs: DailyLog[], planDays: { date: string; km: number }[], today: string = todayStr()): number {
  const planned = plannedKmToDate(planDays, today);
  if (planned === 0) return 0;
  return Math.round((totalKm(logs) / planned) * 100);
}

/** Actual km per week (weeks 1–7), indexed 0–6 */
export function weekActual(logs: DailyLog[]): number[] {
  const result = [0, 0, 0, 0, 0, 0, 0];
  for (const log of logs) {
    if (log.run_distance && log.run_distance > 0) {
      const week = weekOfDate(log.date);
      if (week >= 1 && week <= 7) {
        result[week - 1] += log.run_distance;
      }
    }
  }
  return result;
}

/**
 * Count of training weeks (1–6) where ≥4 days have log entries,
 * counting from week 1 with no gaps.
 */
export function consecutiveWeeks(logs: DailyLog[]): number {
  const logDates = new Set(logs.map(l => l.date));
  let count = 0;

  for (let w = 1; w <= 6; w++) {
    // Find dates for this week
    const baseDate = new Date(START_DATE_STR + 'T12:00:00');
    baseDate.setDate(baseDate.getDate() + (w - 1) * 7);

    let daysLogged = 0;
    for (let d = 0; d < 7; d++) {
      const day = new Date(baseDate);
      day.setDate(day.getDate() + d);
      const dateStr = day.toISOString().split('T')[0];
      if (logDates.has(dateStr)) daysLogged++;
    }

    if (daysLogged >= 4) {
      count++;
    } else {
      break; // no gaps allowed
    }
  }
  return count;
}

export function sleepHitRate(logs: DailyLog[]): { pct: number; hit: number; total: number } {
  const withData = logs.filter(l => l.sleep_hours !== null);
  const hit = withData.filter(l => (l.sleep_hours ?? 0) >= 7).length;
  return { pct: withData.length ? Math.round((hit / withData.length) * 100) : 0, hit, total: withData.length };
}

export function screenHitRate(logs: DailyLog[]): { pct: number; hit: number; total: number } {
  const withData = logs.filter(l => l.screen_time !== null);
  const hit = withData.filter(l => (l.screen_time ?? Infinity) <= 2.5).length;
  return { pct: withData.length ? Math.round((hit / withData.length) * 100) : 0, hit, total: withData.length };
}

export function readingTotal(logs: DailyLog[]): number {
  return logs.reduce((sum, l) => sum + (l.reading_minutes ?? 0), 0);
}

export function readingDays(logs: DailyLog[]): number {
  return logs.filter(l => (l.reading_minutes ?? 0) > 0).length;
}

export function checkInsCount(logs: DailyLog[]): number {
  return logs.filter(l => l.check_in === true).length;
}

export function disciplineDays(logs: DailyLog[]): number {
  return logs.filter(l => {
    const sleepOk = l.sleep_hours !== null && l.sleep_hours >= 7;
    const screenOk = l.screen_time !== null && l.screen_time <= 2.5;
    const readingOk = l.reading_minutes !== null && l.reading_minutes >= 15;
    return sleepOk && screenOk && readingOk;
  }).length;
}

export function inDangerZone(week: number): boolean {
  return week === 5 || week === 6;
}

/** Format reading time: 'Xh Ym' or 'Xm' */
export function formatReadingTime(minutes: number): string {
  if (minutes >= 60) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
  }
  return `${minutes}m`;
}

/** Format km: '12.3' (1 decimal, drop trailing zero) */
export function fmtKm(km: number): string {
  if (km === 0) return '0';
  return km % 1 === 0 ? km.toFixed(0) : km.toFixed(1);
}

/** Get reading log sorted by total time per title */
export function readingLog(logs: DailyLog[]): { title: string; totalMinutes: number }[] {
  const map = new Map<string, number>();
  for (const log of logs) {
    if (log.reading_title && (log.reading_minutes ?? 0) > 0) {
      const title = log.reading_title.trim();
      map.set(title, (map.get(title) ?? 0) + (log.reading_minutes ?? 0));
    }
  }
  return Array.from(map.entries())
    .map(([title, totalMinutes]) => ({ title, totalMinutes }))
    .sort((a, b) => b.totalMinutes - a.totalMinutes);
}
