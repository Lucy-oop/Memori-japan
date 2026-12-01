// Level list and lesson-order helpers. Pure: no content imports, so browser
// code can use it without bundling any deck (decks reach the browser as packs).
import { JLPT_LEVELS, type JlptLevel } from "@/lib/profile";
import type { LessonRef } from "./types";

/** Levels that have content today, in the order learners usually take them. */
export const AVAILABLE_LEVELS: JlptLevel[] = ["N5", "N4", "N3"];

/**
 * The shipped levels a learner at `level` can practise: theirs and every
 * easier one (N5 → N5; N4 → N5, N4; N3 → N5, N4, N3). Screens load only these
 * packs, so a learner never downloads a level above their own.
 */
export function levelsUpTo(level: JlptLevel): JlptLevel[] {
  const rank = JLPT_LEVELS.indexOf(level);
  return AVAILABLE_LEVELS.filter((l) => JLPT_LEVELS.indexOf(l) <= rank);
}

/** Shipped levels that the given content ids belong to (ids start with n5-, n4-, n3-…). */
export function levelsOf(ids: Iterable<string>): JlptLevel[] {
  const found = new Set<string>();
  for (const id of ids) found.add(id.slice(0, id.indexOf("-")).toUpperCase());
  return AVAILABLE_LEVELS.filter((l) => found.has(l));
}

/** Plan order: week, then day. Stable for items in the same lesson. */
export function byLesson<T extends LessonRef>(a: T, b: T) {
  return a.week - b.week || a.day - b.day;
}

/**
 * Order new items for a learner who starts at (startWeek, startDay):
 * lessons from the start point first, then the earlier ones they skipped.
 */
export function inPlanOrder<T extends LessonRef>(items: T[], startWeek: number, startDay: number): T[] {
  const sorted = [...items].sort(byLesson);
  const isFromStart = (i: T) => i.week > startWeek || (i.week === startWeek && i.day >= startDay);
  return [...sorted.filter(isFromStart), ...sorted.filter((i) => !isFromStart(i))];
}
