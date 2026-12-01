// Server-side content loader (TypeScript source). Browser code loads the same
// content from versioned JSON packs instead: see src/lib/content/packs.ts.
import type { JlptLevel } from "@/lib/profile";
import { assembleLevel } from "./assemble";
import { LEVEL_SOURCES } from "./sources";
import type { LevelContent } from "./types";

export { AVAILABLE_LEVELS, byLesson, inPlanOrder, levelsOf, levelsUpTo } from "./levels";

/** One level's content; empty for levels that have none yet. */
export async function loadLevel(level: JlptLevel): Promise<LevelContent> {
  const source = LEVEL_SOURCES[level];
  return source ? assembleLevel(level, await source.modules()) : { level, kanji: [], goi: [], grammar: [] };
}

/** Grammar furigana markup for a level (empty for levels without it). */
export async function loadFurigana(level: JlptLevel): Promise<Record<string, string>> {
  return (await LEVEL_SOURCES[level]?.furigana()) ?? {};
}
