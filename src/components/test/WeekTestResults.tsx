"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { saveCheckpoint } from "@/app/(app)/me/actions";
import { AVAILABLE_LEVELS } from "@/content/levels";
import { SakuraFall } from "@/components/illustrations/SakuraFall";
import { CardIllustration } from "@/components/study/CardIllustration";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { snappyTap, softSpring } from "@/lib/motion";
import { JLPT_LEVELS, PLAN_WEEKS, type GymTrack, type JlptLevel, type LevelPlan } from "@/lib/profile";
import { nextWeekStart, type TestQuestion, type TestScore } from "@/lib/weekTest";
import { BlankSentence } from "./WeekTest";

const GLYPH: Record<GymTrack, { glyph: string; color: string; bar: string }> = {
  kanji: { glyph: "漢", color: "text-kanji", bar: "bg-kanji" },
  goi: { glyph: "語", color: "text-goi", bar: "bg-goi" },
  grammar: { glyph: "文", color: "text-grammar dark:text-[#9DB0C6]", bar: "bg-grammar dark:bg-[#9DB0C6]" },
};

/** Results read in paper order: 漢字 → 語彙 → 文法. */
const ORDER: GymTrack[] = ["kanji", "goi", "grammar"];

const PRIMARY = "flex min-h-14 w-full items-center justify-center rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark disabled:opacity-60 dark:shadow-none";
const SECONDARY = "flex min-h-12 w-full items-center justify-center rounded-full bg-sand px-6 font-semibold text-ink transition-colors hover:bg-hairline disabled:opacity-60";

/** Score per track, what was missed, and where to go next. */
export function WeekTestResults({
  level,
  plan,
  week,
  questions,
  answers,
  score,
  missed,
  saveFailed,
}: {
  level: JlptLevel;
  plan: LevelPlan;
  week: number;
  questions: TestQuestion[];
  answers: (number | null)[];
  score: TestScore;
  missed: TestQuestion[];
  saveFailed: boolean;
}) {
  const { t } = useLocale();
  const router = useRouter();
  const [moving, setMoving] = useState(false);
  const right = ORDER.reduce((n, tr) => n + score[tr].right, 0);
  const total = questions.length;
  const next = nextWeekStart(week, PLAN_WEEKS);
  const anyWrong = missed.length > 0;
  const nextLevel = JLPT_LEVELS[JLPT_LEVELS.indexOf(level) + 1];

  const reviewHref = `/mistakes/practice?track=all&today=1&only=${encodeURIComponent([...new Set(missed.map((q) => q.itemId))].join(","))}`;
  const moveOn = async () => {
    if (!next) return;
    setMoving(true);
    const res = await saveCheckpoint(level, next, null);
    if (res.ok) {
      router.push("/");
      router.refresh();
    } else setMoving(false);
  };

  const moveOnButton = next && (
    <div>
      <motion.button type="button" whileTap={snappyTap} disabled={moving} onClick={() => void moveOn()} className={anyWrong ? SECONDARY : PRIMARY}>
        {t("test.moveOn", { n: next.week })}
      </motion.button>
      {plan.tracks && <p className="mt-1.5 text-center text-xs text-ink-muted">{t("test.moveOnAll", { n: next.week })}</p>}
    </div>
  );
  const mixHref = `/study/session?scope=mix`;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-3 px-4 md:max-w-2xl md:px-8 pt-[max(env(safe-area-inset-top),1.5rem)] pb-[max(env(safe-area-inset-bottom),1.5rem)]">
      {right > 0 && <SakuraFall />}
      <motion.section
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={softSpring}
        className="relative overflow-hidden rounded-[28px] bg-surface shadow-card dark:border dark:border-hairline dark:shadow-none"
      >
        <div className="relative h-36">
          <CardIllustration src="/illustrations/card-summary.webp" className="h-36" position="50% 45%" fade="to bottom" />
        </div>
        <div className="relative px-5 pb-5 text-center">
          <h1 className="text-2xl font-bold text-ink">{next ? t("test.done", { n: week }) : t("test.levelDone")}</h1>
          <p className="tabular mt-3 text-5xl font-bold text-ink">
            {right}
            <span className="text-2xl text-ink-muted"> / {total}</span>
          </p>
          {!anyWrong && <p className="mt-1 font-semibold text-correct dark:text-[#A3C8AD]">{t("test.perfect")}</p>}

          <ul className="mt-5 flex flex-col gap-2.5 text-left">
            {ORDER.map((tr, i) => {
              const s = score[tr];
              const ratio = s.total ? s.right / s.total : 0;
              return (
                <li key={tr} className="flex items-center gap-3">
                  <span lang="ja" className={`w-6 font-serif-jp text-xl ${GLYPH[tr].color}`}>{GLYPH[tr].glyph}</span>
                  <span className="w-16 text-sm font-semibold text-ink">{t(`track.${tr}`)}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-sand">
                    <motion.span
                      className={`block h-full origin-left rounded-full ${GLYPH[tr].bar}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: ratio }}
                      transition={{ ...softSpring, delay: 0.15 + i * 0.08 }}
                    />
                  </span>
                  <span className="tabular w-10 text-right text-sm font-bold text-ink">
                    {s.right}/{s.total}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </motion.section>

      {anyWrong && <MissedList questions={questions} answers={answers} missed={missed} />}
      {saveFailed && <p role="status" className="text-center text-sm text-ink-muted">{t("test.error")}</p>}

      <div className="mt-1 flex flex-col gap-2.5">
        {anyWrong && (
          <Link href={reviewHref} className={PRIMARY}>
            {t("test.review")}
          </Link>
        )}
        {next ? (
          moveOnButton
        ) : (
          <Link href={mixHref} className={anyWrong ? SECONDARY : PRIMARY}>
            {t("test.mix", { level })}
          </Link>
        )}
        {!next && nextLevel && !AVAILABLE_LEVELS.includes(nextLevel) && (
          <p className="text-center text-xs text-ink-muted">{t("test.nextSoon", { level: nextLevel })}</p>
        )}
        <Link href="/" className="flex min-h-11 items-center justify-center text-sm font-semibold text-ink-muted hover:text-ink">
          {t("test.home")}
        </Link>
      </div>
    </main>
  );
}

function MissedList({ questions, answers, missed }: { questions: TestQuestion[]; answers: (number | null)[]; missed: TestQuestion[] }) {
  const { t } = useLocale();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="rounded-card border border-hairline bg-surface shadow-card dark:shadow-none">
      <h2 className="px-5 pt-4 pb-2 text-sm font-semibold text-ink-muted">{t("test.missed", { n: missed.length })}</h2>
      <ul>
        {missed.map((q) => {
          const yours = answers[questions.indexOf(q)];
          const isOpen = open === q.id;
          return (
            <li key={q.id} className="border-t border-sand">
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : q.id)}
                className="flex min-h-14 w-full items-center gap-3 px-5 py-2 text-left">
                <span className={`font-serif-jp text-lg ${GLYPH[q.track].color}`} lang="ja">{GLYPH[q.track].glyph}</span>
                <span lang={q.promptLang} className={`min-w-0 flex-1 truncate ${q.promptLang === "ja" ? "text-jp" : "text-my"} text-ink`}>
                  {q.prompt}
                </span>
                <ChevronDown size={18} aria-hidden className={`shrink-0 text-ink-muted transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={softSpring} className="overflow-hidden">
                    <div className="flex flex-col gap-1.5 px-5 pb-4 text-sm">
                      <p className="flex flex-wrap gap-x-2">
                        <span className="text-ink-muted">{t("test.yourAnswer")}:</span>
                        <span lang="ja" className="text-jp font-semibold text-wrong line-through decoration-wrong/50 dark:text-[#EE9A8C]">
                          {yours === null || yours === undefined ? "—" : q.options[yours]}
                        </span>
                      </p>
                      <p className="flex flex-wrap gap-x-2">
                        <span className="text-ink-muted">{t("test.answer")}:</span>
                        <span lang="ja" className="text-jp font-semibold text-correct dark:text-[#A3C8AD]">{q.options[q.answer]}</span>
                      </p>
                      <div className="mt-1 rounded-[16px] bg-washi px-3 py-2 dark:bg-sand/60">
                        {q.explain.ja && (
                          <p lang="ja" className="text-jp text-ink">
                            {q.section === "grammar" || q.section === "goiContext" ? <BlankSentence text={q.prompt} fill={q.options[q.answer]} /> : q.explain.ja}
                          </p>
                        )}
                        {q.explain.my && <p lang="my" className="text-my text-ink">{q.explain.my}</p>}
                        {q.explain.en && <p lang="en" className="text-ink-muted">{q.explain.en}</p>}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
