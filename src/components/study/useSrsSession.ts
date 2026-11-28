"use client";

// One FSRS flashcard session (Kanji or Goi): loads the deck and today's
// progress, builds the queue, reveals, rates, saves, and re-queues learning
// cards. The session components only render the card faces.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AVAILABLE_LEVELS, loadLevel } from "@/content";
import type { LevelContent } from "@/content/types";
import { applyMistake, gradeResult } from "@/lib/mistakes";
import { loadMyWords } from "@/lib/progress/myWordsStore";
import { computeToday, type TodayView } from "@/lib/plan";
import type { JlptLevel, LevelPlan } from "@/lib/profile";
import { getProgressStore, newClientId, type Track } from "@/lib/progress/store";
import { buildQueue, shouldRequeue, type QueueItem } from "@/lib/srs/queue";
import { previewDue, reviewCard, type Grade, type StoredCard } from "@/lib/srs/scheduler";
import type { SessionStats } from "./SessionSummary";

export type SessionPhase = "loading" | "study" | "done";

const DECK: Record<Track, { cards: (c: LevelContent) => { id: string }[]; ids: (v: TodayView) => string[] }> = {
  kanji: { cards: (c) => c.kanji, ids: (v) => v.kanjiIds },
  goi: { cards: (c) => c.goi, ids: (v) => v.goiIds },
};

export function useSrsSession<C extends { id: string }>({
  track,
  mode,
  level,
  plan,
  dailyNewLimit,
  fixedIds,
}: {
  track: Track;
  mode: "demo" | "supabase";
  level: JlptLevel;
  plan: LevelPlan;
  dailyNewLimit: number;
  /** Mistakes practice: study exactly these cards (any level), no new cards. */
  fixedIds?: string[];
}) {
  const store = useMemo(() => getProgressStore(mode), [mode]);

  const [phase, setPhase] = useState<SessionPhase>("loading");
  const [cards, setCards] = useState<Record<string, C>>({});
  const [states, setStates] = useState<Record<string, StoredCard>>({});
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [dueByGrade, setDueByGrade] = useState<Partial<Record<Grade, Date>>>({});
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [stats, setStats] = useState<SessionStats>({ reviews: 0, again: 0, startedAt: Date.now(), nextDue: null });
  const shownAt = useRef(Date.now());
  const studied = useRef(new Set<string>());

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [content, kanji, goi, mine] = await Promise.all([
        loadLevel(level),
        store.load("kanji"),
        store.load("goi"),
        loadMyWords(mode, level),
      ]);
      const all = await Promise.all(AVAILABLE_LEVELS.map((l) => (l === level ? content : loadLevel(l))));
      if (cancelled) return;
      const start = new Date();
      const snap = track === "kanji" ? kanji : goi;
      // Every card this session might show: all built-in levels + personal words.
      const deck: { id: string }[] = [...all, mine.personal].flatMap((c) => DECK[track].cards(c));
      const known = new Set(deck.map((c) => c.id));
      let q: QueueItem[];
      if (fixedIds) {
        q = fixedIds.filter((id) => known.has(id)).map((cardId) => ({ cardId, isNew: false }));
      } else {
        const view = computeToday({ content, plan, dailyNewLimit, kanji, goi, now: start });
        // Words saved from the Study Lens are pinned: their reviews come due like
        // any card, and unseen ones are added on top of today's new-card limit.
        const pinned = mine.pinned[track].filter((id) => known.has(id));
        q = buildQueue({
          orderedIds: [...DECK[track].ids(view), ...pinned],
          states: snap.states,
          now: start,
          newAllowance: view.summary[track].new,
        });
        const queued = new Set(q.map((i) => i.cardId));
        for (const id of pinned) if (!snap.states[id] && !queued.has(id)) q.push({ cardId: id, isNew: true });
      }
      setCards(Object.fromEntries(deck.map((c) => [c.id, c as C])));
      setStates(snap.states);
      setQueue(q);
      setNow(start);
      setStats({ reviews: 0, again: 0, startedAt: Date.now(), nextDue: null });
      studied.current = new Set();
      shownAt.current = Date.now();
      setPhase(q.length > 0 ? "study" : "done");
    })();
    return () => {
      cancelled = true;
    };
    // fixedIds is read once per mount (the page keys the session).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track, mode, level, plan, dailyNewLimit, store]);

  const current: C | undefined = queue[0] ? cards[queue[0].cardId] : undefined;
  const doneCount = stats.reviews;
  const total = doneCount + queue.length;

  const reveal = useCallback(async () => {
    if (!current || revealed) return;
    setRevealed(true);
    const at = new Date();
    setNow(at);
    setDueByGrade(await previewDue(states[current.id] ?? null, current.id, at));
  }, [current, revealed, states]);

  const rate = useCallback(
    async (grade: Grade) => {
      if (!current || !revealed || busy) return;
      setBusy(true);
      const at = new Date();
      const prev = states[current.id] ?? null;
      const out = await reviewCard(prev, current.id, grade, at);
      // Mistakes list: Again only counts once the card has been learnt (reached
      // Review at least once: state Review or Relearning). New / learning cards
      // that are missed aren't mistakes yet.
      const result = gradeResult(grade);
      out.card.mistake =
        result === "wrong" && out.stateBefore < 2 ? prev?.mistake : applyMistake(prev?.mistake, result, at);
      await store.save({
        track,
        cardId: current.id,
        card: out.card,
        rating: grade,
        stateBefore: out.stateBefore,
        dueBefore: out.dueBefore,
        reviewedAt: at.toISOString(),
        durationMs: Date.now() - shownAt.current,
        clientId: newClientId(),
      });
      const nextStates = { ...states, [current.id]: out.card };
      studied.current.add(current.id);
      setStates(nextStates);
      setStats((s) => ({
        ...s,
        reviews: s.reviews + 1,
        again: s.again + (grade === 1 ? 1 : 0),
        // Earliest due date among the cards' *final* states this session.
        nextDue: [...studied.current].map((id) => nextStates[id].dueAt).sort()[0] ?? null,
      }));
      const [head, ...rest] = queue;
      const next = shouldRequeue(out.card.dueAt, at) ? [...rest, { ...head, isNew: false }] : rest;
      setQueue(next);
      setRevealed(false);
      setDueByGrade({});
      shownAt.current = Date.now();
      setBusy(false);
      if (next.length === 0) setPhase("done");
    },
    [busy, current, queue, revealed, states, store, track],
  );

  // Keyboard: Space/Enter reveal, 1–4 rate.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea")) return;
      if (!revealed && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        void reveal();
      } else if (revealed && ["1", "2", "3", "4"].includes(e.key)) {
        void rate(Number(e.key) as Grade);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [revealed, reveal, rate]);

  return { phase, current, revealed, reveal, rate, dueByGrade, now, busy, stats, doneCount, total };
}
