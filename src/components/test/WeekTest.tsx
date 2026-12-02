"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import { loadLevel } from "@/lib/content/packs";
import { allQuestions, type LevelContent } from "@/content/types";
import { ConfusableNotes } from "@/components/confusables/ConfusableNotes";
import { PrimaryButton } from "@/components/study/FlashCard";
import { Choice, NoteCard, PatternNote } from "@/components/study/GrammarQuiz";
import { CenteredAudioRow, NoVoiceNote, SpeakButton } from "@/components/study/SpeakButton";
import { FuriganaToggle, RubyText, useFurigana, useFuriganaToggle } from "@/components/study/RubyText";
import { StudyLoading, StudyShell } from "@/components/study/StudyShell";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pillSpring, softSpring } from "@/lib/motion";
import type { JlptLevel, LevelPlan } from "@/lib/profile";
import { getWeekTestStore, recordAnswers } from "@/lib/progress/weekTestStore";
import { newClientId } from "@/lib/progress/store";
import { BLANK, buildPaper, paperForTake, scoreTake, shuffleTake, type PaperId, type TestQuestion } from "@/lib/weekTest";
import { WeekTestResults } from "./WeekTestResults";

/** Exam mode: how long a picked answer stays highlighted before the next question. */
const ADVANCE_MS = 380;
const MODE_KEY = "memori-test-mode-v1";
type FeedbackMode = "instant" | "exam";

/**
 * Day 7 test (実戦問題), one question per screen. Instant feedback (default):
 * each answer is marked right away with a short explanation and Next.
 * Exam mode: tapping moves on; right/wrong only on the results screen.
 */
export function WeekTest({ mode, level, plan, week }: { mode: "demo" | "supabase"; level: JlptLevel; plan: LevelPlan; week: number }) {
  const { t, locale } = useLocale();
  const takeId = useRef(newClientId());
  const [content, setContent] = useState<LevelContent | null>(null);
  const [questions, setQuestions] = useState<TestQuestion[] | null>(null);
  const [paper, setPaper] = useState<PaperId>("A");
  const [feedback, setFeedback] = useState<FeedbackMode>("instant");
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  // Furigana is off by default in the test (grammar questions only).
  const furi = useFurigana();
  const [showFuri, toggleFuri] = useFuriganaToggle("test");

  useEffect(() => {
    try {
      const v = localStorage.getItem(MODE_KEY);
      if (v === "instant" || v === "exam") setFeedback(v);
    } catch {
      // Default stays.
    }
  }, []);
  const pickMode = (m: FeedbackMode) => {
    setFeedback(m);
    try {
      localStorage.setItem(MODE_KEY, m);
    } catch {
      // Not remembered; fine.
    }
  };

  useEffect(() => {
    let cancelled = false;
    // Retakes alternate Paper A / Paper B.
    void Promise.all([loadLevel(level), getWeekTestStore(mode).list(level)]).then(([c, past]) => {
      if (cancelled) return;
      const p = paperForTake(past.filter((r) => r.week === week).length);
      setContent(c);
      setPaper(p);
      setQuestions(shuffleTake(buildPaper(c, week, p), takeId.current));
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

  const advance = useCallback((answer: number) => {
    setAnswers((a) => [...a, answer]);
    setIndex((n) => n + 1);
    setPicked(null);
  }, []);

  const choose = useCallback(
    (i: number) => {
      if (!started || picked !== null || !questions || index >= questions.length) return;
      setPicked(i);
      if (feedback === "exam") setTimeout(() => advance(i), ADVANCE_MS);
      // Bring the explanation into view on short screens.
      else setTimeout(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 280);
    },
    [started, picked, questions, index, feedback, advance],
  );

  // Keys 1–4 answer; Enter / Space go on after instant feedback.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (picked === null && n >= 1 && n <= 4) choose(n - 1);
      else if (feedback === "instant" && picked !== null && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        advance(picked);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [choose, advance, picked, feedback]);

  if (!questions || !content) return <StudyLoading track="test" level={level} />;
  if (questions.length === 0)
    return (
      <StudyShell track="test" level={level} count={null}>
        <p className="grid flex-1 place-items-center text-center text-ink-muted">{t("test.empty")}</p>
      </StudyShell>
    );
  if (done && result)
    return <WeekTestResults level={level} plan={plan} week={week} questions={questions} answers={answers} score={result.score} missed={result.missed} saveFailed={saveFailed} />;

  const badge = `${level} · W${week} · ${paper}`;
  if (!started)
    return (
      <StudyShell track="test" level={badge} count={null}>
        <TestIntro week={week} paper={paper} total={questions.length} feedback={feedback} onPick={pickMode} onStart={() => setStarted(true)} />
      </StudyShell>
    );

  const q = questions[index];
  const instant = feedback === "instant";
  const answered = instant && picked !== null;
  const last = index + 1 >= questions.length;
  return (
    <StudyShell
      track="test"
      level={badge}
      count={{ n: index + 1, total: questions.length }}
      progress={(index + (answered ? 1 : 0)) / questions.length}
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
              {!instant && <span className="hidden md:inline">{t("test.examNote")}</span>}
            </p>
            <Stem
              q={q}
              ask={t(`test.ask.${q.section}`)}
              markup={q.section === "grammar" ? furi.get(`${q.itemId}:s`) : undefined}
              showFuri={showFuri}
              fill={answered && (q.section === "grammar" || q.section === "goiContext") ? q.options[q.answer] : undefined}
            />
            <ul className="flex flex-col gap-2.5 md:grid md:grid-cols-2 md:gap-3" role="list">
              {q.options.map((opt, i) => (
                <li key={`${q.id}-${i}`}>
                  <Choice
                    label={opt}
                    labelNode={q.section === "grammar" ? <RubyText markup={furi.option(opt)} text={opt} show={showFuri} /> : undefined}
                    n={i + 1}
                    state={
                      picked === null
                        ? "idle"
                        : instant
                          ? i === q.answer
                            ? "right"
                            : i === picked
                              ? "wrong"
                              : "dim"
                          : picked === i
                            ? "picked"
                            : "dim"
                    }
                    disabled={picked !== null}
                    onClick={() => choose(i)}
                  />
                </li>
              ))}
            </ul>

            <AnimatePresence>
              {answered && (
                <motion.div
                  ref={panelRef}
                  initial={{ height: 0, opacity: 0, y: 14 }}
                  animate={{ height: "auto", opacity: 1, y: 0 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={softSpring}
                  className="overflow-hidden"
                >
                  <Explanation q={q} right={picked === q.answer} content={content} locale={locale} furi={furi} showFuri={showFuri} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
      {instant ? (
        <div className="relative bg-washi pt-2 pb-[max(env(safe-area-inset-bottom),1rem)] before:pointer-events-none before:absolute before:inset-x-0 before:-top-6 before:h-6 before:bg-linear-to-t before:from-washi before:to-transparent">
          {answered ? (
            <PrimaryButton onClick={() => advance(picked)}>
              {t(last ? "grammar.finish" : "grammar.next")}
              <ArrowRight size={20} aria-hidden />
            </PrimaryButton>
          ) : (
            <p className="py-4 text-center text-xs text-ink-muted">
              {t("grammar.keysHint")}
              <span className="hidden md:inline">{t("grammar.keysSuffix")}</span>
            </p>
          )}
        </div>
      ) : (
        <p className="pt-2 pb-[max(env(safe-area-inset-bottom),1rem)] text-center text-xs text-ink-muted md:hidden">{t("test.examNote")}</p>
      )}
    </StudyShell>
  );
}

/** Before the first question: what's coming, and how answers are checked. */
function TestIntro({
  week,
  paper,
  total,
  feedback,
  onPick,
  onStart,
}: {
  week: number;
  paper: PaperId;
  total: number;
  feedback: FeedbackMode;
  onPick: (m: FeedbackMode) => void;
  onStart: () => void;
}) {
  const { t } = useLocale();
  return (
    <div className="flex flex-1 flex-col justify-center gap-4 pb-[max(env(safe-area-inset-bottom),1.25rem)]">
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={softSpring}
        className="rounded-[28px] border border-[#EBE2D6] bg-surface p-5 shadow-card dark:border-hairline dark:shadow-none"
      >
        <p lang="ja" className="font-serif-jp text-3xl font-semibold text-terracotta">試</p>
        <h1 className="mt-2 text-xl font-bold text-ink">{t("test.homeTitle", { n: week })}</h1>
        <p className="tabular mt-1 text-sm text-ink-muted">
          {t("test.paper", { p: paper })} · {t("test.homeSub", { n: total, m: 5 })}
        </p>
        <div className="mt-5 flex flex-col gap-2" role="radiogroup" aria-label={t("test.modeLabel")}>
          {(["instant", "exam"] as const).map((m) => {
            const active = feedback === m;
            return (
              <button key={m} type="button" role="radio" aria-checked={active} onClick={() => onPick(m)}
                className="relative flex min-h-16 items-center gap-3 rounded-[18px] px-4 py-2.5 text-left">
                {active ? (
                  <motion.span layoutId="test-mode" transition={pillSpring} className="absolute inset-0 rounded-[18px] bg-peach/45 ring-2 ring-terracotta dark:bg-terracotta/15" aria-hidden />
                ) : (
                  <span className="absolute inset-0 rounded-[18px] bg-sand/70" aria-hidden />
                )}
                <span className="relative flex-1">
                  <span className="block font-bold text-ink">{t(m === "instant" ? "test.modeInstant" : "test.modeExam")}</span>
                  <span className="block text-sm text-ink-muted">{t(m === "instant" ? "test.modeInstantHint" : "test.modeExamHint")}</span>
                </span>
              </button>
            );
          })}
        </div>
      </motion.section>
      <PrimaryButton onClick={onStart}>
        {t("test.start")}
        <ArrowRight size={20} aria-hidden />
      </PrimaryButton>
    </div>
  );
}

/** Instant feedback: the answer, its reading / meaning / audio, the rule and any confusable note. */
function Explanation({
  q,
  right,
  content,
  locale,
  furi,
  showFuri,
}: {
  q: TestQuestion;
  right: boolean;
  content: LevelContent;
  locale: string;
  furi: ReturnType<typeof useFurigana>;
  showFuri: boolean;
}) {
  const { t } = useLocale();
  const header = (
    <p className={`flex items-center gap-2 font-bold ${right ? "text-correct dark:text-[#A3C8AD]" : "text-wrong dark:text-[#EE9A8C]"}`}>
      {right ? <Check size={20} aria-hidden /> : <X size={20} aria-hidden />}
      {t(right ? "grammar.right" : "grammar.wrong")}
    </p>
  );

  if (q.track === "grammar") {
    const pattern = content.grammar.find((p) => allQuestions(p).some((x) => x.id === q.itemId));
    const full = q.explain.ja ?? "";
    return (
      <NoteCard tone={right ? "right" : "wrong"}>
        {header}
        <div className="mt-3 flex items-start gap-1">
          <p lang="ja" className={`text-jp flex-1 text-ink ${showFuri ? "leading-[2.2]" : ""}`}>
            <RubyText markup={furi.get(`${q.itemId}:f`)} text={full} show={showFuri} highlight={q.options[q.answer]} highlightClass="font-semibold text-grammar dark:text-[#9DB0C6]" />
          </p>
          <SpeakButton size={18} text={full} />
        </div>
        <NoVoiceNote />
        {q.explain.my && <p lang="my" className="text-my text-sm text-ink">{q.explain.my}</p>}
        {q.explain.en && <p lang="en" className="text-sm text-ink-muted">{q.explain.en}</p>}
        {pattern && (
          <>
            <PatternNote pattern={pattern} locale={locale} />
            <ConfusableNotes itemId={pattern.id} className="mt-3" />
          </>
        )}
      </NoteCard>
    );
  }

  if (q.track === "kanji") {
    const card = content.kanji.find((k) => k.id === q.itemId);
    if (!card) return <NoteCard tone={right ? "right" : "wrong"}>{header}</NoteCard>;
    return (
      <NoteCard tone={right ? "right" : "wrong"}>
        {header}
        <div className="mt-3 flex flex-col items-center text-center">
          <p lang="ja" className="font-serif-jp text-4xl font-semibold text-ink">{card.compound}</p>
          <CenteredAudioRow text={card.reading}>
            <p lang="ja" className="text-jp text-xl text-ink">{card.reading}</p>
          </CenteredAudioRow>
          <NoVoiceNote />
          <p lang="my" className="text-my mt-1 font-semibold text-ink">{card.meaningMy}</p>
          <p lang="en" className="text-sm text-ink-muted">{card.meaningEn}</p>
        </div>
        <ConfusableNotes itemId={card.id} className="mt-3" />
      </NoteCard>
    );
  }

  const word = content.goi.find((g) => g.id === q.itemId);
  if (!word) return <NoteCard tone={right ? "right" : "wrong"}>{header}</NoteCard>;
  const written = word.kanji ?? word.kana;
  return (
    <NoteCard tone={right ? "right" : "wrong"}>
      {header}
      <div className="mt-3 flex flex-col items-center text-center">
        <CenteredAudioRow text={word.kana}>
          <p lang="ja" className="text-jp text-3xl font-semibold text-ink">{word.kana}</p>
        </CenteredAudioRow>
        {word.kanji && <p lang="ja" className="font-serif-jp text-xl text-ink-muted">{word.kanji}</p>}
        <NoVoiceNote />
        <p lang="my" className="text-my mt-1 font-semibold text-ink">{word.meaningMy}</p>
        <p lang="en" className="text-sm text-ink-muted">{word.meaningEn}</p>
      </div>
      <div className="mt-3 flex items-start gap-1 border-t border-sand pt-3">
        <p lang="ja" className="text-jp flex-1 text-ink">
          <RubyText text={word.example.ja} show={false} highlight={written} highlightClass="font-semibold text-goi" />
        </p>
        <SpeakButton size={18} text={word.example.ja} />
      </div>
      <p lang="my" className="text-my text-sm text-ink">{word.example.my}</p>
      <p lang="en" className="text-sm text-ink-muted">{word.example.en}</p>
      <ConfusableNotes itemId={word.id} className="mt-3" />
    </NoteCard>
  );
}

/** The question card: the word / reading / meaning / sentence being asked about. */
function Stem({ q, ask, markup, showFuri, fill }: { q: TestQuestion; ask: string; markup?: string; showFuri: boolean; fill?: string }) {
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
          {markup ? (
            <RubyText markup={markup} text={q.prompt} show={showFuri} blank={fill ? <FilledBox text={fill} markup={undefined} /> : <BlankBox />} />
          ) : (
            <BlankSentence text={q.prompt} fill={fill} />
          )}
        </p>
      )}
    </section>
  );
}

function FilledBox({ text }: { text: string; markup?: string }) {
  return (
    <span className="mx-0.5 inline-flex h-[1.55em] min-w-16 items-center justify-center rounded-lg border border-correct/30 bg-correct-soft px-2.5 align-middle font-semibold text-[#2F5A3D] dark:border-correct/40 dark:bg-correct/20 dark:text-[#A3C8AD]">
      <motion.span initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 420, damping: 22 }} className="inline-block">
        {text}
      </motion.span>
    </span>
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
