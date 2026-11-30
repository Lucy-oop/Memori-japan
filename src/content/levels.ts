// Level list and lesson-order helpers. Pure: no content imports, so browser
// code can use it without bundling any deck (decks reach the browser as packs).
import type { JlptLevel } from "@/lib/profile";
import type { LessonRef } from "./types";

/** Levels that have content today, in the order learners usually take them. */
export const AVAILABLE_LEVELS: JlptLevel[] = ["N3"];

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
