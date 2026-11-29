import type { JlptLevel } from "@/lib/profile";
import type { LessonRef, LevelContent } from "./types";

/**
 * Loads one level's content. Each level is its own chunk (dynamic import),
 * so learners only download the level they open.
 */
export async function loadLevel(level: JlptLevel): Promise<LevelContent> {
  switch (level) {
    case "N3": {
      const [{ N3_KANJI }, { N3_GOI }, { N3_GRAMMAR }, { N3_TESTS }, { N3_CONFUSABLES }] = await Promise.all([
        import("./n3/kanji"),
        import("./n3/goi"),
        import("./n3/grammar"),
        import("./n3/tests"),
        import("./n3/confusables"),
      ]);
      return {
        level,
        kanji: N3_KANJI,
        goi: N3_GOI,
        grammar: N3_GRAMMAR.map((p) => ({ ...p, test: N3_TESTS[p.id] })),
        confusables: N3_CONFUSABLES,
      };
    }
    // N4, N5 and N2 content arrives in later batches.
    default:
      return { level, kanji: [], goi: [], grammar: [] };
  }
}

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

/** Grammar furigana markup for a level (empty for levels without it). Loaded only by grammar screens. */
export async function loadFurigana(level: JlptLevel): Promise<Record<string, string>> {
  switch (level) {
    case "N3":
      return (await import("./n3/furigana")).N3_FURIGANA;
    default:
      return {};
  }
}
