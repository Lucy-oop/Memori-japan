// Study activity by calendar day (any track): the Home week strip and streak.
// Pure, so it's unit-tested. Days are local YYYY-MM-DD strings (see localDay).

import { localDay } from "@/lib/mistakes";

export type DayCell = { day: string; weekday: number; done: boolean; isToday: boolean; future: boolean };

/** Monday-first week containing `now`. weekday: 0 = Monday … 6 = Sunday. */
export function weekStrip(activeDays: Iterable<string>, now: Date): DayCell[] {
  const active = new Set(activeDays);
  const today = localDay(now);
  const mondayOffset = (now.getDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - mondayOffset + i);
    const day = localDay(d);
    return { day, weekday: i, done: active.has(day), isToday: day === today, future: day > today };
  });
}

/**
 * Consecutive days with activity, ending today — or yesterday, so the streak
 * doesn't show 0 in the morning before you've studied.
 */
export function currentStreak(activeDays: Iterable<string>, now: Date): number {
  const active = new Set(activeDays);
  const at = (back: number) => localDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - back));
  const start = active.has(at(0)) ? 0 : active.has(at(1)) ? 1 : -1;
  if (start < 0) return 0;
  let n = 0;
  while (active.has(at(start + n))) n++;
  return n;
}

/** ISO timestamps → set of local days. */
export function toDays(timestamps: Iterable<string>): Set<string> {
  const out = new Set<string>();
  for (const ts of timestamps) out.add(localDay(new Date(ts)));
  return out;
}
