// The one list of each level's source modules. Add a level here (and to
// AVAILABLE_LEVELS in levels.ts) and both the server loader and the pack
// build pick it up. Dynamic imports keep each level its own chunk on the server.
import type { JlptLevel } from "@/lib/profile";
import type { LevelModules } from "./assemble";

type LevelSource = {
  modules: () => Promise<LevelModules>;
  furigana: () => Promise<Record<string, string>>;
};

export const LEVEL_SOURCES: Partial<Record<JlptLevel, LevelSource>> = {
  N3: {
    modules: async () => {
      const [{ N3_KANJI }, { N3_GOI }, { N3_GRAMMAR }, { N3_TESTS }, { N3_CONFUSABLES }] = await Promise.all([
        import("./n3/kanji"),
        import("./n3/goi"),
        import("./n3/grammar"),
        import("./n3/tests"),
        import("./n3/confusables"),
      ]);
      return { kanji: N3_KANJI, goi: N3_GOI, grammar: N3_GRAMMAR, tests: N3_TESTS, confusables: N3_CONFUSABLES };
    },
    furigana: async () => (await import("./n3/furigana")).N3_FURIGANA,
  },
};
