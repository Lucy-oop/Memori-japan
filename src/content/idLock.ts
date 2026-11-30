// The id lock. Progress (card_states, grammar_states, week_tests.missed,
// archived_cards, my_words) is stored by content id, so a shipped id must
// never disappear or be reused for something else. id-lock.json lists every
// shipped id; content.test.ts fails if one goes missing, and asks for
// `npm run ids:lock` when new ids appear.
import type { LevelContent } from "./types";

export type IdLock = Record<string, { kanji: string[]; goi: string[]; grammar: string[]; questions: string[]; sakubun: string[]; confusables: string[] }>;

export function collectIds(levels: LevelContent[]): IdLock {
  const lock: IdLock = {};
  for (const l of levels) {
    if (l.kanji.length + l.goi.length + l.grammar.length === 0) continue;
    lock[l.level] = {
      kanji: l.kanji.map((k) => k.id).sort(),
      goi: l.goi.map((g) => g.id).sort(),
      grammar: l.grammar.map((g) => g.id).sort(),
      questions: l.grammar.flatMap((g) => [...g.questions.map((q) => q.id), ...(g.test ? [g.test.id] : [])]).sort(),
      sakubun: l.grammar.flatMap((g) => g.sakubun.map((s) => s.id)).sort(),
      confusables: (l.confusables ?? []).map((c) => c.id).sort(),
    };
  }
  return lock;
}

/** Ids in `lock` that `current` no longer has, and ids in `current` that aren't locked yet. */
export function diffLock(lock: IdLock, current: IdLock) {
  const flat = (x: IdLock) => new Set(Object.values(x).flatMap((g) => Object.values(g).flat()));
  const before = flat(lock);
  const now = flat(current);
  return { removed: [...before].filter((id) => !now.has(id)), unlocked: [...now].filter((id) => !before.has(id)) };
}
