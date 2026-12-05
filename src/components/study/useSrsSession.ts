"use client";

// One FSRS flashcard session (Kanji or Goi): loads the unlocked pool and the
// learner's progress, picks the session for the chosen scope (practice gym),
// reveals, rates, saves, re-queues learning cards, and archives ("Already
// know"). The session components only render the card faces.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { levelsUpTo } from "@/content/levels";
import { loadLevel } from "@/lib/content/packs";
import type { LevelContent } from "@/content/types";
import { FLASHCARD_SIZES, REST_DAYS, lessonItems, pickScope, type GymItem, type Scope, type Signals } from "@/lib/gym";
import { applyMistake, gradeResult, LEECH_MISSES, localDay } from "@/lib/mistakes";
import { trackCheckpoint, type JlptLevel, type LevelPlan } from "@/lib/profile";
import { archivedIds, getArchiveStore } from "@/lib/progress/archiveStore";
import { loadMyWords } from "@/lib/progress/myWordsStore";
import { getProgressStore, newClientId, type Track } from "@/lib/progress/store";
import { shouldRequeue, type QueueItem } from "@/lib/srs/queue";
import { previewDue, reviewCard, type Grade, type StoredCard } from "@/lib/srs/scheduler";
import type { SessionStats } from "./SessionSummary";

export type SessionPhase = "loading" | "study" | "done";

const DECK: Record<Track, (c: LevelContent) => GymItem[]> = {
  kanji: (c) => c.kanji,
  goi: (c) => c.goi,
};

/** What the gym needs to know about a card from its FSRS state. */
export function flashcardSignals(state: StoredCard | undefined, now: Date): Signals {
  if (!state) return { seen: false, due: false, weak: false, lastSeen: null };
  return {
    seen: true,
    due: state.scheduleStatus !== "suspended" && new Date(state.dueAt) <= now,
    weak: Boolean(state.mistake?.inMistakes) || (state.mistake?.misses ?? 0) >= LEECH_MISSES,
    lastSeen: state.lastReviewAt,
  };
}

export function useSrsSession<C extends { id: string }>({
  track,
  mode,
  level,
  plan,
  dailyNewLimit,
  fixedIds,
  scope = "today",
}: {
  track: Track;
  mode: "demo" | "supabase";
  level: JlptLevel;
  plan: LevelPlan;
  dailyNewLimit: number;
  /** Mistakes practice: study exactly these cards (any level), no new cards. */
  fixedIds?: string[];
  /** Practice-gym scope (ignored with fixedIds). */
  scope?: Scope;
}) {
  const store = useMemo(() => getProgressStore(mode), [mode]);
  const archive = useMemo(() => getArchiveStore(mode), [mode]);
  const [lastArchived, setLastArchived] = useState<QueueItem | null>(null);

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
      const [content, kanji, goi, mine, archived] = await Promise.all([
        loadLevel(level),
        store.load("kanji"),
        store.load("goi"),
        loadMyWords(mode, level),
        archive.list(),
      ]);
      const all = await Promise.all(levelsUpTo(level).map((l) => (l === level ? content : loadLevel(l))));
      if (cancelled) return;
      const start = new Date();
      const snap = track === "kanji" ? kanji : goi;
      const gone = archivedIds(archived, track);
      // Every card this session might show: all built-in levels + personal words.
      const deck: GymItem[] = [...all, mine.personal].flatMap((c) => DECK[track](c));
      const known = new Set(deck.map((c) => c.id));
      let q: QueueItem[];
      if (fixedIds) {
        q = fixedIds.filter((id) => known.has(id) && !gone.has(id)).map((cardId) => ({ cardId, isNew: false }));
      } else {
        const cp = trackCheckpoint(plan, track);
        // Random mix never brings back a card whose last rating was Easy.
        const items = deck.filter((c) => !gone.has(c.id) && !(scope === "random" && snap.states[c.id]?.lastRating === 4));
        // Daily new-card limit, split between Kanji and Goi.
        const newAllowance = Math.max(0, Math.ceil(dailyNewLimit / 2) - snap.introducedToday.length);
        const ids = pickScope({
          scope,
          items,
          signals: (id) => flashcardSignals(snap.states[id], start),
          level,
          checkpoint: cp,
          newAllowance,
          sizes: FLASHCARD_SIZES,
          // Practice sessions don't repeat: a card studied in the last two weeks waits
          // (unless its review is due) while there are others to practise.
          ...(scope === "mix" || scope === "random" || scope === "sprint" ? { avoidRecent: { days: REST_DAYS, now: start } } : {}),
          // Random mix draws afresh each time; the other scopes keep one order per day.
          seed: scope === "random" ? `${start.getTime()}|${track}` : `${localDay(start)}|${track}`,
        });
        q = ids.map((cardId) => ({ cardId, isNew: !snap.states[cardId] }));
        // Words saved from the Study Lens: unseen ones join today's lesson.
        if (scope === "today") {
          const queued = new Set(ids);
          const inLesson = new Set(lessonItems(items, level, cp).map((i) => i.id));
          for (const id of mine.pinned[track]) {
            if (known.has(id) && !gone.has(id) && !snap.states[id] && !queued.has(id) && !inLesson.has(id)) {
              q.push({ cardId: id, isNew: true });
            }
          }
        }
      }
      setCards(Object.fromEntries(deck.map((c) => [c.id, c as unknown as C])));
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
  }, [track, mode, level, plan, dailyNewLimit, scope, store, archive]);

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
      out.card.lastRating = grade;
      void store.save({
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

  /** "Already know": take the card out of rotation (no rating saved) and move on. */
  const archiveCurrent = useCallback(async () => {
    if (!current || busy) return;
    const head = queue[0];
    await archive.archive(track, current.id);
    const next = queue.filter((i) => i.cardId !== current.id);
    setQueue(next);
    setLastArchived(head);
    setRevealed(false);
    setDueByGrade({});
    shownAt.current = Date.now();
    if (next.length === 0) setPhase("done");
  }, [archive, busy, current, queue, track]);

  /** Undo the last archive: restore it and show it again now. */
  const undoArchive = useCallback(async () => {
    if (!lastArchived) return;
    await archive.restore(track, lastArchived.cardId);
    setQueue((q) => [lastArchived, ...q]);
    setLastArchived(null);
    setRevealed(false);
    setPhase("study");
  }, [archive, lastArchived, track]);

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

  return {
    phase,
    current,
    revealed,
    reveal,
    rate,
    dueByGrade,
    now,
    busy,
    stats,
    doneCount,
    total,
    archiveCurrent,
    undoArchive,
    lastArchived,
    clearLastArchived: () => setLastArchived(null),
  };
}
