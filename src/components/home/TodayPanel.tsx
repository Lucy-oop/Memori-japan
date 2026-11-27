"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { loadLevel } from "@/content";
import { NatureScene } from "@/components/illustrations/NatureScene";
import { currentStreak, weekStrip } from "@/lib/activity";
import { countMistakes } from "@/lib/grammar/progress";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { fadeUp, softSpring, stagger } from "@/lib/motion";
import { computeToday, type TodayView } from "@/lib/plan";
import type { JlptLevel, LevelPlan } from "@/lib/profile";
import { loadActiveDays } from "@/lib/progress/activityStore";
import { getGrammarStore } from "@/lib/progress/grammarStore";
import { getProgressStore } from "@/lib/progress/store";
import { Greeting } from "./Greeting";
import { ContinueCard, DomeTile, GoalRing, TrackPill, WeekStrip } from "./widgets";

/**
 * Home below the header: illustrated hero with the Today card rising over its
 * edge, stat domes, the continue card and the three track pills. First render
 * uses the server's numbers (no progress yet); then this browser's progress
 * store fills in the real ones.
 */
export function TodayPanel({
  mode,
  level,
  plan,
  dailyNewLimit,
  initial,
  name,
}: {
  mode: "demo" | "supabase";
  level: JlptLevel;
  plan: LevelPlan;
  dailyNewLimit: number;
  initial: TodayView;
  name: string;
}) {
  const { t } = useLocale();
  const [view, setView] = useState(initial);
  const [days, setDays] = useState<Set<string>>(new Set());
  // The device clock decides "today"; null on the server render.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let cancelled = false;
    const store = getProgressStore(mode);
    (async () => {
      const [content, kanji, goi, grammar, active] = await Promise.all([
        loadLevel(level),
        store.load("kanji"),
        store.load("goi"),
        getGrammarStore(mode).load(),
        loadActiveDays(mode),
      ]);
      if (cancelled) return;
      const flashcardMistakes = [...Object.values(kanji.states), ...Object.values(goi.states)].filter(
        (c) => c.mistake?.inMistakes,
      ).length;
      const mistakes = countMistakes(grammar) + flashcardMistakes;
      const at = new Date();
      setView(computeToday({ content, plan, dailyNewLimit, kanji, goi, now: at, mistakes }));
      setDays(active);
      setNow(at);
    })();
    return () => {
      cancelled = true;
    };
  }, [mode, level, plan, dailyNewLimit]);

  const { summary, lesson } = view;
  const finished = summary.total > 0 && summary.done >= summary.total;
  const left = Math.max(0, summary.total - summary.done);
  const strip = now ? weekStrip(days, now) : null;
  const streak = now ? currentStreak(days, now) : 0;

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="flex flex-col gap-5">
      {/* Hero: the scene, with the Today card rising over its lower edge. */}
      <motion.section variants={fadeUp}>
        <div className="relative overflow-hidden rounded-[28px]">
          <NatureScene className="block aspect-[400/250] w-full" />
          <div className="absolute top-4 left-5">
            <Greeting name={name} />
          </div>
        </div>
        <motion.div
          layout
          transition={softSpring}
          className="relative mx-3 -mt-10 rounded-[28px] bg-surface p-5 shadow-card dark:border dark:border-hairline dark:shadow-none"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink-muted">{t("home.todayLesson")}</p>
              <p className="mt-1 flex items-center gap-2">
                <span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-bold text-white">{level}</span>
                <span className="tabular text-xl font-bold text-ink">{t("plan.weekDay", { w: lesson.week, d: lesson.day })}</span>
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                {finished ? t("home.allDone") : t("home.minutes", { n: summary.minutes })}
              </p>
            </div>
            <GoalRing
              done={summary.done}
              total={summary.total}
              label={t("home.progress", { done: summary.done, total: summary.total })}
            />
          </div>
          <div className="mt-4 min-h-[3.25rem] border-t border-sand pt-4">{strip && <WeekStrip days={strip} />}</div>
        </motion.div>
      </motion.section>

      <motion.section variants={fadeUp} className="grid grid-cols-3 gap-3">
        <DomeTile tone="sage" value={left} label={t("home.leftToday")} />
        <DomeTile tone="peach" value={summary.mistakes} label={t("nav.mistakes")} href="/mistakes" />
        <DomeTile tone="navy" value={streak} label={t("home.streak")} />
      </motion.section>

      <motion.div variants={fadeUp}>
        {/* Kanji until the mixed Kanji → Goi → Grammar session exists. */}
        <ContinueCard
          href="/study/kanji"
          finished={finished}
          title={t(finished ? "home.allDone" : summary.done > 0 ? "home.continue" : "home.start")}
          subtitle={finished ? t("home.reviewAgain") : t("home.continueSub", { n: summary.minutes })}
        />
      </motion.div>

      <motion.section variants={fadeUp} className="flex flex-col gap-3" aria-label={t("home.tracks")}>
        <TrackPill
          track="goi"
          href="/study/goi"
          title={t("track.goi")}
          detail={`${t("home.due", { n: summary.goi.due })} · ${t("home.new", { n: summary.goi.new })}`}
        />
        <TrackPill
          track="kanji"
          href="/study/kanji"
          title={t("track.kanji")}
          detail={`${t("home.due", { n: summary.kanji.due })} · ${t("home.new", { n: summary.kanji.new })}`}
        />
        <TrackPill
          track="grammar"
          href="/study/grammar"
          title={t("track.grammar")}
          detail={t("home.questions", { n: summary.grammarQuestions })}
        />
      </motion.section>
    </motion.div>
  );
}
