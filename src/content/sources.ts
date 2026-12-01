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
  // Being written (D3); not in AVAILABLE_LEVELS yet, so not shipped or packed.
  N5: {
    modules: async () => {
      const [{ N5_KANJI }, { N5_GOI }, { N5_GRAMMAR }, { N5_TESTS }] = await Promise.all([
        import("./n5/kanji"),
        import("./n5/goi"),
        import("./n5/grammar"),
        import("./n5/tests"),
      ]);
      return { kanji: N5_KANJI, goi: N5_GOI, grammar: N5_GRAMMAR, tests: N5_TESTS };
    },
    furigana: async () => (await import("./n5/furigana")).N5_FURIGANA,
  },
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
