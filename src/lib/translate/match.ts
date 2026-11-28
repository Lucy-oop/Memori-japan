// Links Study Lens results to Memori's built-in content, so a word chip can
// save the exact built-in card and a grammar chip can open our pattern note.

import type { GoiCard, GrammarPattern, KanjiCard, LevelContent } from "@/content/types";
import type { GrammarItem, VocabItem } from "./types";

export type BuiltinMatch =
  | { track: "goi"; card: GoiCard }
  | { track: "kanji"; card: KanjiCard };

/** Same word = same written form (kanji or kana) and same reading. */
export function matchVocab(contents: LevelContent[], v: VocabItem): BuiltinMatch | null {
  for (const c of contents) {
    const goi = c.goi.find((g) => g.kana === v.reading && (g.kanji === v.word || g.kana === v.word));
    if (goi) return { track: "goi", card: goi };
  }
  for (const c of contents) {
    const kanji = c.kanji.find((k) => k.compound === v.word && k.reading === v.reading);
    if (kanji) return { track: "kanji", card: kanji };
  }
  return null;
}

/** "〜わけにはいかない／〜ないわけにはいかない" → ["わけにはいかない", "ないわけにはいかない"] */
function patternKeys(p: string): string[] {
  return p
    .replace(/（[^）]*）|\([^)]*\)/g, "")
    .split(/[／/]/)
    .map((s) => s.replace(/^[〜~\s]+/, "").trim())
    .filter(Boolean);
}

export function matchGrammar(contents: LevelContent[], g: GrammarItem): GrammarPattern | null {
  const wanted = new Set([...patternKeys(g.knownPattern), ...patternKeys(g.pattern)]);
  for (const c of contents) {
    for (const p of c.grammar) {
      if (p.pattern === g.knownPattern || patternKeys(p.pattern).some((k) => wanted.has(k))) return p;
    }
  }
  return null;
}
