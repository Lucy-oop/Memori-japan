"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AVAILABLE_LEVELS, loadLevel } from "@/content";
import type { GrammarPattern, GrammarQuestion, SakubunItem } from "@/content/types";
import { applyResult, type GrammarItemState, type GrammarKind, type GrammarResult } from "@/lib/grammar/progress";
import { computeToday, type Lesson } from "@/lib/plan";
import type { JlptLevel, LevelPlan } from "@/lib/profile";
import { getGrammarStore, type GrammarStates } from "@/lib/progress/grammarStore";
import { getProgressStore, newClientId } from "@/lib/progress/store";

export type GrammarTally = { right: number; close: number; wrong: number };
export type QuizItem = { pattern: GrammarPattern; q: GrammarQuestion };
export type SakubunEntry = { pattern: GrammarPattern; s: SakubunItem };

/**
 * Today's grammar items (the lesson Home shows), or exactly `fixedIds` from any
 * level (Mistakes practice), plus `record`, which applies the mistakes rule
 * and saves the answer.
 */
export function useGrammarLesson({
  mode,
  level,
  plan,
  dailyNewLimit,
  fixedIds,
}: {
  mode: "demo" | "supabase";
  level: JlptLevel;
  plan: LevelPlan;
  dailyNewLimit: number;
  fixedIds?: string[];
}) {
  const store = useMemo(() => getGrammarStore(mode), [mode]);
  const [items, setItems] = useState<{ quiz: QuizItem[]; sakubun: SakubunEntry[] } | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const states = useRef<GrammarStates>({});
  const [tally, setTally] = useState<GrammarTally>({ right: 0, close: 0, wrong: 0 });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const progress = getProgressStore(mode);
      const [content, kanji, goi, grammar] = await Promise.all([
        loadLevel(level),
        progress.load("kanji"),
        progress.load("goi"),
        store.load(),
      ]);
      if (cancelled) return;
      const { lesson } = computeToday({ content, plan, dailyNewLimit, kanji, goi, now: new Date() });
      states.current = grammar;
      setLesson(lesson);
      if (fixedIds) {
        const all = await Promise.all(AVAILABLE_LEVELS.map((l) => (l === level ? content : loadLevel(l))));
        if (cancelled) return;
        const patterns = all.flatMap((c) => c.grammar);
        const wanted = new Set(fixedIds);
        setItems({
          quiz: patterns.flatMap((p) => p.questions.filter((q) => wanted.has(q.id)).map((q) => ({ pattern: p, q }))),
          sakubun: patterns.flatMap((p) => p.sakubun.filter((x) => wanted.has(x.id)).map((x) => ({ pattern: p, s: x }))),
        });
      } else {
        const patterns = content.grammar.filter((g) => g.week === lesson.week && g.day === lesson.day);
        setItems({
          quiz: patterns.flatMap((p) => p.questions.map((q) => ({ pattern: p, q }))),
          sakubun: patterns.flatMap((p) => p.sakubun.map((x) => ({ pattern: p, s: x }))),
        });
      }
    })();
    return () => {
      cancelled = true;
    };
    // fixedIds is read once per mount (the page keys the session).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, level, plan, dailyNewLimit, store]);

  const record = useCallback(
    async ({ itemId, kind, result, choice, durationMs }: { itemId: string; kind: GrammarKind; result: GrammarResult; choice: number | null; durationMs: number }) => {
      const at = new Date();
      const state: GrammarItemState = applyResult(states.current[itemId], itemId, kind, result, at);
      states.current = { ...states.current, [itemId]: state };
      setTally((t) => ({ ...t, [result]: t[result] + 1 }));
      await store.save({ state, result, choice, answeredAt: at.toISOString(), durationMs, clientId: newClientId() });
    },
    [store],
  );

  return { items, lesson, record, tally };
}
