"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import { Volume2, X } from "lucide-react";
import { loadLevel } from "@/content";
import type { KanjiCard } from "@/content/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { computeToday } from "@/lib/plan";
import type { JlptLevel, LevelPlan } from "@/lib/profile";
import { getProgressStore, newClientId } from "@/lib/progress/store";
import { buildQueue, shouldRequeue, type QueueItem } from "@/lib/srs/queue";
import { previewDue, reviewCard, type Grade, type StoredCard } from "@/lib/srs/scheduler";
import { getAutoplay, speakJapanese } from "@/lib/speech";
import { CardIllustration } from "./CardIllustration";
import { RatingBar } from "./RatingBar";
import { SessionSummary, type SessionStats } from "./SessionSummary";

type Phase = "loading" | "study" | "done";
const SWIPE_PX = 100;

export function KanjiSession({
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
  const { t } = useLocale();
  const store = useMemo(() => getProgressStore(mode), [mode]);

  const [phase, setPhase] = useState<Phase>("loading");
  const [cards, setCards] = useState<Record<string, KanjiCard>>({});
  const [states, setStates] = useState<Record<string, StoredCard>>({});
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [dueByGrade, setDueByGrade] = useState<Partial<Record<Grade, Date>>>({});
  const [busy, setBusy] = useState(false);
  const [noVoice, setNoVoice] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [stats, setStats] = useState<SessionStats>({ reviews: 0, again: 0, startedAt: Date.now(), nextDue: null });
  const shownAt = useRef(Date.now());
  const studied = useRef(new Set<string>());

  // Load the deck and today's progress, then build the queue.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [content, kanji, goi] = await Promise.all([loadLevel(level), store.load("kanji"), store.load("goi")]);
      if (cancelled) return;
      const start = new Date();
      const view = computeToday({ content, plan, dailyNewLimit, kanji, goi, now: start });
      const q = buildQueue({ orderedIds: view.kanjiIds, states: kanji.states, now: start, newAllowance: view.summary.kanji.new });
      setCards(Object.fromEntries(content.kanji.map((c) => [c.id, c])));
      setStates(kanji.states);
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
  }, [level, plan, dailyNewLimit, store]);

  const current = queue[0] ? cards[queue[0].cardId] : undefined;
  const doneCount = stats.reviews;
  const total = doneCount + queue.length;

  const speak = useCallback(async (text: string) => {
    const ok = await speakJapanese(text);
    setNoVoice(!ok);
  }, []);

  const reveal = useCallback(async () => {
    if (!current || revealed) return;
    setRevealed(true);
    const at = new Date();
    setNow(at);
    if (getAutoplay()) void speak(current.reading);
    setDueByGrade(await previewDue(states[current.id] ?? null, current.id, at));
  }, [current, revealed, speak, states]);

  const rate = useCallback(
    async (grade: Grade) => {
      if (!current || !revealed || busy) return;
      setBusy(true);
      const at = new Date();
      const prev = states[current.id] ?? null;
      const out = await reviewCard(prev, current.id, grade, at);
      await store.save({
        track: "kanji",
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
    [busy, current, queue, revealed, states, store],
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

  // Swipe left = Again, right = Good (only once the answer is showing).
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 240], [-5, 5]);
  const againHint = useTransform(x, [-SWIPE_PX, -24], [1, 0]);
  const goodHint = useTransform(x, [24, SWIPE_PX], [0, 1]);
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x <= -SWIPE_PX) void rate(1);
    else if (info.offset.x >= SWIPE_PX) void rate(3);
  };

  if (phase === "loading") {
    return (
      <Shell title={`${level}`} count={null}>
        <div className="grid flex-1 place-items-center text-ink-muted">{t("study.loading")}</div>
      </Shell>
    );
  }

  if (phase === "done" || !current) {
    return <SessionSummary stats={stats} />;
  }

  return (
    <Shell title={level} count={{ n: doneCount + 1, total }} progress={total ? doneCount / total : 0}>
      <motion.article
        key={`${current.id}-${doneCount}`}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        drag={revealed ? "x" : false}
        dragSnapToOrigin
        dragElastic={0.6}
        onDragEnd={onDragEnd}
        style={{ x, rotate }}
        onClick={() => void reveal()}
        className="relative flex min-h-0 flex-1 touch-pan-y flex-col overflow-hidden rounded-card border border-hairline bg-surface shadow-card select-none dark:shadow-none"
      >
        <CardIllustration src="/bg.png" className="h-36" position="50% 80%" />

        {revealed && (
          <>
            <motion.span style={{ opacity: againHint }} className="absolute top-4 left-4 z-10 rounded-full bg-wrong px-3 py-1 text-sm font-bold text-white">
              {t("rate.again")}
            </motion.span>
            <motion.span style={{ opacity: goodHint }} className="absolute top-4 right-4 z-10 rounded-full bg-correct px-3 py-1 text-sm font-bold text-white">
              {t("rate.good")}
            </motion.span>
          </>
        )}

        <div className={`relative flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pb-36 ${revealed ? "pt-8" : "justify-center"}`}>
          <motion.h2
            layout="position"
            lang="ja"
            className="text-center font-serif-jp text-[3.5rem] leading-tight font-semibold tracking-wide text-ink"
          >
            {current.compound}
          </motion.h2>

          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="mt-4 flex flex-col gap-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-center gap-2">
                  <p lang="ja" className="text-jp text-2xl text-ink">
                    {current.reading}
                  </p>
                  <button
                    type="button"
                    onClick={() => void speak(current.reading)}
                    aria-label={t("study.listen")}
                    className="grid size-11 place-items-center rounded-full text-terracotta transition-colors hover:bg-sand"
                  >
                    <Volume2 size={22} aria-hidden />
                  </button>
                </div>
                {noVoice && <p className="text-center text-xs text-ink-muted">{t("study.noVoice")}</p>}

                <div className="text-center">
                  <p lang="my" className="text-my text-lg font-semibold text-ink">
                    {current.meaningMy}
                  </p>
                  <p lang="en" className="text-ink-muted">
                    {current.meaningEn}
                  </p>
                </div>

                <section className="rounded-panel border border-hairline bg-washi/60 p-3">
                  <p className="mb-2 text-xs font-semibold text-ink-muted">{t("kanji.parts")}</p>
                  <ul className="flex flex-col gap-2.5">
                    {current.parts.map((p, i) => (
                      <li key={`${p.char}-${i}`} className="flex items-start gap-3">
                        <span lang="ja" className="w-10 shrink-0 text-center font-serif-jp text-3xl leading-none font-semibold text-kanji">
                          {p.char}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm text-ink">
                            <span lang="my" className="text-my">{p.meaningMy}</span>
                            <span className="text-ink-muted"> · {p.meaningEn}</span>
                          </p>
                          <p lang="ja" className="text-jp text-xs text-ink-muted">
                            {p.on.length > 0 && (
                              <span className="mr-3">
                                <span className="mr-1 rounded bg-sand px-1">音</span>
                                {p.on.join("・")}
                              </span>
                            )}
                            {p.kun.length > 0 && (
                              <span>
                                <span className="mr-1 rounded bg-sand px-1">訓</span>
                                {p.kun.map((k, j) => (
                                  <Kun key={k} value={k} last={j === p.kun.length - 1} />
                                ))}
                              </span>
                            )}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.article>

      <div className="pt-3 pb-[max(env(safe-area-inset-bottom),1rem)]">
        {revealed ? (
          <>
            <RatingBar dueByGrade={dueByGrade} now={now} disabled={busy} onRate={(g) => void rate(g)} />
            <p className="mt-2 text-center text-xs text-ink-muted">{t("study.swipeHint")}</p>
          </>
        ) : (
          <button
            type="button"
            onClick={() => void reveal()}
            className="flex min-h-14 w-full items-center justify-center rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark dark:shadow-none"
          >
            {t("study.showAnswer")}
          </button>
        )}
      </div>
    </Shell>
  );
}

/** Kun'yomi with the okurigana (after "・") shown lighter. */
function Kun({ value, last }: { value: string; last: boolean }) {
  const [stem, okurigana] = value.split("・");
  return (
    <span>
      {stem}
      {okurigana && <span className="opacity-60">{okurigana}</span>}
      {!last && "、"}
    </span>
  );
}

function Shell({
  title,
  count,
  progress = 0,
  children,
}: {
  title: string;
  count: { n: number; total: number } | null;
  progress?: number;
  children: React.ReactNode;
}) {
  const { t } = useLocale();
  return (
    <main className="mx-auto flex h-dvh w-full max-w-md flex-col px-4 pt-[max(env(safe-area-inset-top),0.75rem)]">
      <header className="flex h-12 shrink-0 items-center gap-3">
        <Link
          href="/"
          aria-label={t("study.close")}
          className="-ml-2 grid size-11 place-items-center rounded-full text-ink-muted transition-colors hover:bg-sand hover:text-ink"
        >
          <X size={22} aria-hidden />
        </Link>
        <p className="flex flex-1 items-center gap-2 font-bold text-ink">
          <span lang="ja" className="font-serif-jp text-xl text-kanji">漢</span>
          {t("track.kanji")}
          <span className="rounded-full bg-sand px-2 py-0.5 text-xs font-semibold text-ink-muted">{title}</span>
        </p>
        {count && (
          <span className="tabular text-sm font-semibold text-ink-muted">
            {count.n} / {count.total}
          </span>
        )}
      </header>
      <div className="mb-3 h-1.5 shrink-0 overflow-hidden rounded-full bg-hairline" aria-hidden>
        <div className="h-full rounded-full bg-terracotta transition-[width] duration-300" style={{ width: `${progress * 100}%` }} />
      </div>
      {children}
    </main>
  );
}

