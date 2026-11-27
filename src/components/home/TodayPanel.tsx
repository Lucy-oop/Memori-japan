"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, RotateCcw } from "lucide-react";
import { loadLevel } from "@/content";
import { MountainHero } from "@/components/illustrations/MountainHero";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { computeToday, type TodayView } from "@/lib/plan";
import type { JlptLevel, LevelPlan } from "@/lib/profile";
import { countMistakes } from "@/lib/grammar/progress";
import { getGrammarStore } from "@/lib/progress/grammarStore";
import { getProgressStore } from "@/lib/progress/store";
import { ProgressRing } from "./ProgressRing";

/**
 * Today's lesson hero + track tiles. First render uses the server's numbers
 * (no progress yet); then this browser's progress store fills in the real ones.
 */
export function TodayPanel({
  mode,
  level,
  plan,
  dailyNewLimit,
  initial,
}: {
  mode: "demo" | "supabase";
  level: JlptLevel;
  plan: LevelPlan;
  dailyNewLimit: number;
  initial: TodayView;
}) {
  const { t } = useLocale();
  const [view, setView] = useState(initial);

  useEffect(() => {
    let cancelled = false;
    const store = getProgressStore(mode);
    (async () => {
      const [content, kanji, goi, grammar] = await Promise.all([
        loadLevel(level),
        store.load("kanji"),
        store.load("goi"),
        getGrammarStore(mode).load(),
      ]);
      if (cancelled) return;
      const flashcardMistakes = [...Object.values(kanji.states), ...Object.values(goi.states)].filter(
        (c) => c.mistake?.inMistakes,
      ).length;
      const mistakes = countMistakes(grammar) + flashcardMistakes;
      setView(computeToday({ content, plan, dailyNewLimit, kanji, goi, now: new Date(), mistakes }));
    })();
    return () => {
      cancelled = true;
    };
  }, [mode, level, plan, dailyNewLimit]);

  const { summary, lesson } = view;
  const finished = summary.total > 0 && summary.done >= summary.total;

  return (
    <>
      <section className="overflow-hidden rounded-card border border-hairline bg-linear-to-b from-(--ill-sky-top) to-(--ill-sky-bottom) shadow-card dark:shadow-none">
        <div className="flex items-start justify-between gap-4 px-5 pt-5">
          <div>
            <p className="text-sm font-semibold text-ink-muted">{t("home.todayLesson")}</p>
            <p className="mt-1 flex items-center gap-2">
              <span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-bold text-white">{level}</span>
              <span className="tabular text-xl font-bold text-ink">
                {t("plan.weekDay", { w: lesson.week, d: lesson.day })}
              </span>
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              {finished ? t("home.allDone") : t("home.minutes", { n: summary.minutes })}
            </p>
          </div>
          <ProgressRing
            done={summary.done}
            total={summary.total}
            label={t("home.progress", { done: summary.done, total: summary.total })}
          />
        </div>

        <div className="relative mt-2 h-40">
          <MountainHero variant="compact" className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-x-5 bottom-4">
            {/* Kanji until the mixed Kanji → Goi → Grammar session exists. */}
            <Link
              href="/study/kanji"
              className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark dark:shadow-none"
            >
              {t("home.start")}
              <ArrowRight size={20} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-3">
        <TrackTile
          href="/study/kanji"
          glyph="漢"
          label={t("track.kanji")}
          accent="text-kanji"
          tint="bg-kanji-soft border-kanji/25 dark:border-kanji/45"
          lines={[t("home.due", { n: summary.kanji.due }), t("home.new", { n: summary.kanji.new })]}
        />
        <TrackTile
          href="/study/goi"
          glyph="語"
          label={t("track.goi")}
          accent="text-goi"
          tint="bg-goi-soft border-goi/25 dark:border-goi/45"
          lines={[t("home.due", { n: summary.goi.due }), t("home.new", { n: summary.goi.new })]}
        />
        <TrackTile
          href="/study/grammar"
          glyph="文"
          label={t("track.grammar")}
          accent="text-grammar dark:text-[#9DB0C6]"
          tint="bg-grammar-soft border-grammar/20 dark:border-[#9DB0C6]/40"
          lines={[t("home.questions", { n: summary.grammarQuestions })]}
        />
      </section>

      {summary.mistakes > 0 && (
        <Link
          href="/mistakes"
          className="flex min-h-14 items-center gap-3 rounded-panel border border-hairline bg-wrong-soft px-4 text-wrong dark:bg-surface"
        >
          <RotateCcw size={20} aria-hidden />
          <span className="tabular flex-1 font-semibold">{t("home.mistakes", { n: summary.mistakes })}</span>
          <ChevronRight size={20} aria-hidden />
        </Link>
      )}
    </>
  );
}

function TrackTile({
  href,
  glyph,
  label,
  accent,
  tint,
  lines,
}: {
  href: string;
  glyph: string;
  label: string;
  accent: string;
  /** Soft track wash in light mode; dark mode keeps the neutral surface (the -soft hues are light-only). */
  tint: string;
  lines: string[];
}) {
  return (
    <Link
      href={href}
      className={`flex flex-col rounded-panel border p-3.5 shadow-card transition-colors hover:border-peach dark:bg-surface dark:shadow-none ${tint}`}
    >
      <span lang="ja" className={`font-serif-jp text-3xl leading-none font-semibold ${accent}`}>
        {glyph}
      </span>
      <span className="mt-2 text-sm font-bold text-ink">{label}</span>
      {lines.map((line) => (
        <span key={line} className="tabular text-xs text-ink-muted">
          {line}
        </span>
      ))}
    </Link>
  );
}
