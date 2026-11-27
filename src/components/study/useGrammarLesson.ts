"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { loadLevel } from "@/content";
import type { GrammarPattern } from "@/content/types";
import { applyResult, type GrammarItemState, type GrammarKind, type GrammarResult } from "@/lib/grammar/progress";
import { computeToday, type Lesson } from "@/lib/plan";
import type { JlptLevel, LevelPlan } from "@/lib/profile";
import { getGrammarStore, type GrammarStates } from "@/lib/progress/grammarStore";
import { getProgressStore, newClientId } from "@/lib/progress/store";

export type GrammarTally = { right: number; close: number; wrong: number };

/**
 * Today's grammar patterns (the lesson Home shows) plus a `record` function
 * that applies the mistakes rules and saves the answer.
 */
export function useGrammarLesson({
  mode,
  level,
  plan,
  dailyNewLimit,
}: {
  mode: "demo" | "supabase";
  level: JlptLevel;
  plan: LevelPlan;
  dailyNewLimit: number;
}) {
  const store = useMemo(() => getGrammarStore(mode), [mode]);
  const [patterns, setPatterns] = useState<GrammarPattern[] | null>(null);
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
      setPatterns(content.grammar.filter((g) => g.week === lesson.week && g.day === lesson.day));
    })();
    return () => {
      cancelled = true;
    };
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

  return { patterns, lesson, record, tally };
}
