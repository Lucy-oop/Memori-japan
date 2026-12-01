// Builds the /mistakes list from stored progress + built-in content.
// `buildMistakes` is pure (unit-tested); `loadMistakes` fetches the inputs.

import { AVAILABLE_LEVELS } from "@/content/levels";
import type { JlptLevel } from "@/lib/profile";
import { loadLevel } from "@/lib/content/packs";
import type { GoiCard, GrammarPattern, GrammarQuestion, KanjiCard, LevelContent, SakubunItem } from "@/content/types";
import { allQuestions } from "@/content/types";
import { normalize, type GrammarItemState } from "@/lib/grammar/progress";
import { canStepToday, LEECH_MISSES, type MistakeState } from "@/lib/mistakes";
import type { ProgressSnapshot } from "@/lib/progress/types";

export type MistakeTrack = "goi" | "kanji" | "grammar";

type Base = MistakeState & {
  id: string;
  track: MistakeTrack;
  /** Practising today can move it toward clearing. */
  ready: boolean;
  leech: boolean;
};

export type MistakeEntry =
  | (Base & { kind: "kanji"; card: KanjiCard })
  | (Base & { kind: "goi"; card: GoiCard })
  | (Base & { kind: "mc"; pattern: GrammarPattern; q: GrammarQuestion })
  | (Base & { kind: "sakubun"; pattern: GrammarPattern; s: SakubunItem });

export function buildMistakes({
  contents,
  kanji,
  goi,
  grammar,
  now,
  archived,
}: {
  contents: LevelContent[];
  kanji: ProgressSnapshot;
  goi: ProgressSnapshot;
  grammar: Record<string, GrammarItemState>;
  now: Date;
  /** "kanji:<id>" / "goi:<id>" keys of archived cards: never listed. */
  archived?: Set<string>;
}): MistakeEntry[] {
  const out: MistakeEntry[] = [];
  const base = (id: string, track: MistakeTrack, m: MistakeState, flashcard: boolean): Base => ({
    ...m,
    id,
    track,
    ready: canStepToday(m, now),
    leech: flashcard && m.misses >= LEECH_MISSES,
  });

  for (const c of contents) {
    for (const card of c.kanji) {
      const m = kanji.states[card.id]?.mistake;
      if (m?.inMistakes && !archived?.has(`kanji:${card.id}`)) out.push({ ...base(card.id, "kanji", m, true), kind: "kanji", card });
    }
    for (const card of c.goi) {
      const m = goi.states[card.id]?.mistake;
      if (m?.inMistakes && !archived?.has(`goi:${card.id}`)) out.push({ ...base(card.id, "goi", m, true), kind: "goi", card });
    }
    for (const pattern of c.grammar) {
      for (const q of allQuestions(pattern)) {
        const g = grammar[q.id];
        if (g?.inMistakes) out.push({ ...base(q.id, "grammar", normalize(g), false), kind: "mc", pattern, q });
      }
      for (const s of pattern.sakubun) {
        const g = grammar[s.id];
        if (g?.inMistakes) out.push({ ...base(s.id, "grammar", normalize(g), false), kind: "sakubun", pattern, s });
      }
    }
  }

  // Ready today first; then closest to clearing; then most missed.
  return out.sort((a, b) => Number(b.ready) - Number(a.ready) || b.streak - a.streak || b.misses - a.misses);
}

/** Which session each entry is practised in, in the order "All" runs them. */
export const PRACTICE_ORDER = ["kanji", "goi", "mc", "sakubun"] as const;
export type PracticeKind = (typeof PRACTICE_ORDER)[number];

export function practiceGroups(entries: MistakeEntry[]): { kind: PracticeKind; ids: string[] }[] {
  return PRACTICE_ORDER.map((kind) => ({ kind, ids: entries.filter((e) => e.kind === kind).map((e) => e.id) })).filter(
    (g) => g.ids.length > 0,
  );
}

/** Built-in content for these levels (default: every shipped level). */
export async function loadAllContent(levels: readonly JlptLevel[] = AVAILABLE_LEVELS): Promise<LevelContent[]> {
  return Promise.all(levels.map((l) => loadLevel(l)));
}

/** Built-in levels plus the learner's personal words (saved from the Study Lens). */
export async function loadAllContentWithMine(mode: "demo" | "supabase", only?: readonly JlptLevel[]): Promise<LevelContent[]> {
  const { loadMyWords } = await import("@/lib/progress/myWordsStore");
  const [levels, mine] = await Promise.all([loadAllContent(only), loadMyWords(mode, AVAILABLE_LEVELS[AVAILABLE_LEVELS.length - 1])]);
  return [...levels, mine.personal];
}
