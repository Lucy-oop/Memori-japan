"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { levelsUpTo } from "@/content/levels";
import { loadLevel } from "@/lib/content/packs";
import type { GrammarPattern, GrammarQuestion, SakubunItem } from "@/content/types";
import { allQuestions } from "@/content/types";
import { applyResult, type GrammarItemState, type GrammarKind, type GrammarResult } from "@/lib/grammar/progress";
import { GRAMMAR_REST_DAYS, GRAMMAR_SIZES, lessonItems, pickScope, type GymItem, type Scope } from "@/lib/gym";
import { localDay } from "@/lib/mistakes";
import { trackCheckpoint, type JlptLevel, type Lesson, type LevelPlan } from "@/lib/profile";
import { getGrammarStore, type GrammarStates } from "@/lib/progress/grammarStore";
import { newClientId } from "@/lib/progress/store";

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
  fixedIds,
  scope = "today",
}: {
  mode: "demo" | "supabase";
  level: JlptLevel;
  plan: LevelPlan;
  dailyNewLimit: number;
  fixedIds?: string[];
  scope?: Scope;
}) {
  const store = useMemo(() => getGrammarStore(mode), [mode]);
  const [items, setItems] = useState<{ quiz: QuizItem[]; sakubun: SakubunEntry[] } | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const states = useRef<GrammarStates>({});
  const [tally, setTally] = useState<GrammarTally>({ right: 0, close: 0, wrong: 0 });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [content, grammar] = await Promise.all([loadLevel(level), store.load()]);
      if (cancelled) return;
      const cp = trackCheckpoint(plan, "grammar");
      states.current = grammar;
      setLesson(cp);
      const all = await Promise.all(levelsUpTo(level).map((l) => (l === level ? content : loadLevel(l))));
      if (cancelled) return;
      const patterns = all.flatMap((c) => c.grammar);
      if (fixedIds) {
        const wanted = new Set(fixedIds);
        setItems({
          quiz: patterns.flatMap((p) => allQuestions(p).filter((q) => wanted.has(q.id)).map((q) => ({ pattern: p, q }))),
          sakubun: patterns.flatMap((p) => p.sakubun.filter((x) => wanted.has(x.id)).map((x) => ({ pattern: p, s: x }))),
        });
      } else {
        // Quiz questions as gym items (each takes its pattern's lesson).
        const byId = new Map<string, QuizItem>();
        const questions: GymItem[] = patterns.flatMap((p) =>
          p.questions.map((q) => {
            byId.set(q.id, { pattern: p, q });
            return { id: q.id, level: p.level, week: p.week, day: p.day };
          }),
        );
        const now = new Date();
        const ids = pickScope({
          scope,
          items: questions,
          signals: (id) => {
            const st = grammar[id];
            return st
              ? { seen: true, due: false, weak: st.inMistakes || st.lastResult === "wrong", lastSeen: st.lastAt }
              : { seen: false, due: false, weak: false, lastSeen: null };
          },
          level,
          checkpoint: cp,
          newAllowance: GRAMMAR_SIZES.mix,
          sizes: GRAMMAR_SIZES,
          // No repeats: a question answered in the last two weeks waits while others remain.
          avoidRecent: { days: GRAMMAR_REST_DAYS, now },
          groupOf: (id) => byId.get(id)?.pattern.id ?? id,
          seed: scope === "random" ? `${now.getTime()}|grammar` : `${localDay(now)}|grammar`,
        });
        // 作文 always practises the checkpoint lesson's patterns.
        const lessonPatterns = lessonItems(patterns, level, cp);
        setItems({
          quiz: ids.map((id) => byId.get(id)!).filter(Boolean),
          sakubun: lessonPatterns.flatMap((p) => p.sakubun.map((x) => ({ pattern: p, s: x }))),
        });
      }
    })();
    return () => {
      cancelled = true;
    };
    // fixedIds is read once per mount (the page keys the session).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, level, plan, scope, store]);

  const record = useCallback(
    async ({ itemId, kind, result, choice, durationMs }: { itemId: string; kind: GrammarKind; result: GrammarResult; choice: number | null; durationMs: number }) => {
      const at = new Date();
      const state: GrammarItemState = applyResult(states.current[itemId], itemId, kind, result, at);
      states.current = { ...states.current, [itemId]: state };
      setTally((t) => ({ ...t, [result]: t[result] + 1 }));
      void store.save({ state, result, choice, answeredAt: at.toISOString(), durationMs, clientId: newClientId() });
    },
    [store],
  );

  return { items, lesson, record, tally };
}
