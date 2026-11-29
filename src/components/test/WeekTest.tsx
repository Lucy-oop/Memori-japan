"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { loadLevel } from "@/content";
import { Choice } from "@/components/study/GrammarQuiz";
import { FuriganaToggle, RubyText, useFurigana, useFuriganaToggle } from "@/components/study/RubyText";
import { StudyLoading, StudyShell } from "@/components/study/StudyShell";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { JlptLevel, LevelPlan } from "@/lib/profile";
import { getWeekTestStore, recordAnswers } from "@/lib/progress/weekTestStore";
import { newClientId } from "@/lib/progress/store";
import { BLANK, buildPaper, paperForTake, scoreTake, shuffleTake, type PaperId, type TestQuestion } from "@/lib/weekTest";
import { WeekTestResults } from "./WeekTestResults";

/** How long a picked answer stays highlighted before the next question. */
const ADVANCE_MS = 380;

/**
 * Day 7 test (実戦問題): one question per screen, exam style — tapping an
 * answer moves on; right/wrong is only shown on the results screen.
 */
export function WeekTest({ mode, level, plan, week }: { mode: "demo" | "supabase"; level: JlptLevel; plan: LevelPlan; week: number }) {
  const { t } = useLocale();
  const takeId = useRef(newClientId());
  const [questions, setQuestions] = useState<TestQuestion[] | null>(null);
  const [paper, setPaper] = useState<PaperId>("A");
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  // Exam mode: furigana off unless the learner turns it on (grammar questions only).
  const furi = useFurigana();
  const [showFuri, toggleFuri] = useFuriganaToggle("test");

  useEffect(() => {
    let cancelled = false;
    // Retakes alternate Paper A / Paper B.
    void Promise.all([loadLevel(level), getWeekTestStore(mode).list(level)]).then(([content, past]) => {
      if (cancelled) return;
      const p = paperForTake(past.filter((r) => r.week === week).length);
      setPaper(p);
      setQuestions(shuffleTake(buildPaper(content, week, p), takeId.current));
    });
    return () => {
      cancelled = true;
    };
  }, [mode, level, week]);

  const done = questions !== null && index >= questions.length;
  const result = useMemo(() => (done && questions ? scoreTake(questions, answers) : null), [done, questions, answers]);

  // Save once, when the last answer is in.
  useEffect(() => {
    if (!done || !questions || !result) return;
    const at = new Date();
    void (async () => {
      try {
        await recordAnswers(mode, questions, answers, at);
        await getWeekTestStore(mode).save({
          level,
          week,
          score: result.score,
          missed: result.missed.map((q) => q.id),
          takenAt: at.toISOString(),
          clientId: takeId.current,
        });
      } catch {
        setSaveFailed(true);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once per take
  }, [done]);

  const choose = useCallback(
    (i: number) => {
      if (picked !== null || !questions || index >= questions.length) return;
      setPicked(i);
      setTimeout(() => {
        setAnswers((a) => [...a, i]);
        setIndex((n) => n + 1);
        setPicked(null);
      }, ADVANCE_MS);
    },
    [picked, questions, index],
  );

  // Keys 1–4 on desktop.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= 4) choose(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [choose]);

  if (!questions) return <StudyLoading track="test" level={level} />;
  if (questions.length === 0)
    return (
      <StudyShell track="test" level={level} count={null}>
        <p className="grid flex-1 place-items-center text-center text-ink-muted">{t("test.empty")}</p>
      </StudyShell>
    );
  if (done && result)
    return <WeekTestResults level={level} plan={plan} week={week} questions={questions} answers={answers} score={result.score} missed={result.missed} saveFailed={saveFailed} />;

  const q = questions[index];
  return (
    <StudyShell
      track="test"
      level={`${level} · W${week} · ${paper}`}
      count={{ n: index + 1, total: questions.length }}
      progress={index / questions.length}
      headerExtra={q.section === "grammar" ? <FuriganaToggle on={showFuri} onToggle={toggleFuri} /> : undefined}
    >
      <div className="scrollbar-none -mx-1.5 flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto px-1.5 pt-0.5 pb-6">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="mt-2 flex flex-col gap-3"
          >
            <p className="flex items-center justify-between gap-2 text-xs font-semibold text-ink-muted">
              <span className="rounded-full bg-sand px-2.5 py-1">{t(`test.section.${q.section}`)}</span>
              <span className="hidden md:inline">{t("test.examNote")}</span>
            </p>
            <Stem q={q} ask={t(`test.ask.${q.section}`)} markup={q.section === "grammar" ? furi.get(`${q.itemId}:s`) : undefined} showFuri={showFuri} />
            <ul className="flex flex-col gap-2.5" role="list">
              {q.options.map((opt, i) => (
                <li key={`${q.id}-${i}`}>
                  <Choice
                    label={opt}
                    labelNode={q.section === "grammar" ? <RubyText markup={furi.option(opt)} text={opt} show={showFuri} /> : undefined}
                    n={i + 1}
                    state={picked === null ? "idle" : picked === i ? "picked" : "dim"}
                    disabled={picked !== null}
                    onClick={() => choose(i)}
                  />
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="pt-2 pb-[max(env(safe-area-inset-bottom),1rem)] text-center text-xs text-ink-muted md:hidden">{t("test.examNote")}</p>
    </StudyShell>
  );
}

/** The question card: the word / reading / meaning / sentence being asked about. */
function Stem({ q, ask, markup, showFuri }: { q: TestQuestion; ask: string; markup?: string; showFuri: boolean }) {
  const big = q.section === "kanjiRead" || q.section === "kanjiWrite";
  return (
    <section className="rounded-[28px] border border-[#EBE2D6] bg-surface px-4 py-5 shadow-card dark:border-hairline dark:shadow-none">
      <p className="text-xs font-semibold text-ink-muted">{ask}</p>
      {big ? (
        <p lang="ja" className={`mt-3 mb-1 text-center ${q.section === "kanjiRead" ? "font-serif-jp text-[2.75rem]" : "text-jp text-[2rem]"} leading-tight font-semibold text-ink`}>
          {q.section === "kanjiRead" ? <span className="underline decoration-terracotta/60 decoration-2 underline-offset-8">{q.prompt}</span> : q.prompt}
        </p>
      ) : q.promptLang === "my" ? (
        <div className="mt-3 mb-1 text-center">
          <p lang="my" className="text-my text-2xl font-semibold text-ink">{q.prompt}</p>
          {q.promptSub && <p lang="en" className="mt-1 text-ink-muted">{q.promptSub}</p>}
        </div>
      ) : (
        <p lang="ja" className={`text-jp mt-2 text-[1.2rem] text-pretty text-ink [line-break:strict] ${markup && showFuri ? "leading-[2.3]" : "leading-[1.9]"}`}>
          {markup ? <RubyText markup={markup} text={q.prompt} show={showFuri} blank={<BlankBox />} /> : <BlankSentence text={q.prompt} />}
        </p>
      )}
    </section>
  );
}

function BlankBox() {
  return <span className="mx-0.5 inline-flex h-[1.55em] min-w-16 items-center justify-center rounded-lg border border-dashed border-terracotta/60 bg-sand px-2.5 align-middle">{"\u3000"}</span>;
}

export function BlankSentence({ text, fill }: { text: string; fill?: string }) {
  const [before, after = ""] = text.split(BLANK);
  return (
    <>
      {before}
      <span
        className={`mx-0.5 inline-flex min-w-16 items-center justify-center rounded-lg border px-2.5 py-0.5 align-baseline leading-[1.5] ${
          fill ? "border-correct/30 bg-correct-soft font-semibold text-[#2F5A3D] dark:border-correct/40 dark:bg-correct/20 dark:text-[#A3C8AD]" : "border-dashed border-terracotta/60 bg-sand"
        }`}
      >
        {fill ?? "　"}
      </span>
      {after}
    </>
  );
}
