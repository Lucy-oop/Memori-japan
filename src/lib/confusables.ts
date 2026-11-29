// "Don't confuse with…" (မရောထွေးပါစေနဲ့): find the notes for one item and
// turn each note's other items into peekable summaries. Pure — no React.

import type { ConfusableRef, LevelContent } from "@/content/types";

export type PeekItem = {
  key: string;
  kind: "grammar" | "goi" | "kanji" | "text";
  label: string;
  reading?: string;
  /** Grammar only. */
  formation?: string;
  meaningMy: string;
  meaningEn: string;
  /** Null for items outside the decks. */
  lesson: { week: number; day: number } | null;
};

export type ResolvedConfusable = { id: string; noteMy: string; noteEn: string; others: PeekItem[] };

export function resolveRef(content: LevelContent, ref: ConfusableRef): PeekItem | null {
  if ("text" in ref)
    return { key: `text:${ref.text}`, kind: "text", label: ref.text, reading: ref.reading, meaningMy: ref.meaningMy, meaningEn: ref.meaningEn, lesson: null };
  if (ref.kind === "grammar") {
    const p = content.grammar.find((x) => x.id === ref.id);
    return p ? { key: p.id, kind: "grammar", label: p.pattern, formation: p.formation, meaningMy: p.meaningMy, meaningEn: p.meaningEn, lesson: p } : null;
  }
  if (ref.kind === "goi") {
    const w = content.goi.find((x) => x.id === ref.id);
    return w ? { key: w.id, kind: "goi", label: w.kanji ?? w.kana, reading: w.kanji ? w.kana : undefined, meaningMy: w.meaningMy, meaningEn: w.meaningEn, lesson: w } : null;
  }
  const c = content.kanji.find((x) => x.id === ref.id);
  return c ? { key: c.id, kind: "kanji", label: c.compound, reading: c.reading, meaningMy: c.meaningMy, meaningEn: c.meaningEn, lesson: c } : null;
}

/**
 * Notes that name `itemId`, each with the *other* items (not this one, and not
 * the same word from the other deck — 危険 in Goi and in Kanji).
 */
export function confusablesFor(content: LevelContent, itemId: string): ResolvedConfusable[] {
  const notes = (content.confusables ?? []).filter((c) => c.items.some((r) => "id" in r && r.id === itemId));
  if (notes.length === 0) return [];
  const self = notes[0].items.find((r): r is Extract<ConfusableRef, { id: string }> => "id" in r && r.id === itemId);
  const selfLabel = self ? resolveRef(content, self)?.label : undefined;
  return notes.map((c) => {
    const seen = new Set<string>();
    const others = c.items
      .map((r) => resolveRef(content, r))
      .filter((p): p is PeekItem => p !== null && p.key !== itemId && p.label !== selfLabel)
      .filter((p) => (seen.has(p.label) ? false : (seen.add(p.label), true)));
    return { id: c.id, noteMy: c.noteMy, noteEn: c.noteEn, others };
  });
}
