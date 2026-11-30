// One level's content from its source modules. Shared by the server loader
// (src/content/index.ts) and the pack build (scripts/build-packs.ts), so both
// produce exactly the same LevelContent.
import type { JlptLevel } from "@/lib/profile";
import type { Confusable, GoiCard, GrammarPattern, GrammarQuestion, KanjiCard, LevelContent } from "./types";

export type LevelModules = {
  kanji: KanjiCard[];
  goi: GoiCard[];
  grammar: GrammarPattern[];
  tests?: Record<string, GrammarQuestion>;
  confusables?: Confusable[];
};

export function assembleLevel(level: JlptLevel, m: LevelModules): LevelContent {
  return {
    level,
    kanji: m.kanji,
    goi: m.goi,
    grammar: m.grammar.map((p) => (m.tests?.[p.id] ? { ...p, test: m.tests[p.id] } : p)),
    confusables: m.confusables ?? [],
  };
}

/** The browser's unit of content: a level plus its grammar furigana. */
export type LevelPack = {
  /** Bumped when the pack's shape changes; older cached packs are ignored. */
  schema: number;
  content: LevelContent;
  furigana: Record<string, string>;
};

export const PACK_SCHEMA = 1;

export type PackManifest = {
  schema: number;
  levels: Partial<Record<JlptLevel, { file: string; hash: string; bytes: number }>>;
};
