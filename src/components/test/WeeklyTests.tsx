"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, Lock } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { PLAN_DAYS, PLAN_WEEKS, trackCheckpoint, type JlptLevel, type LevelPlan } from "@/lib/profile";
import { bestByWeek, getWeekTestStore, type WeekTestResult } from "@/lib/progress/weekTestStore";

/** Study tab: each week's Day 7 test — best score, or locked until you reach Day 7. */
export function WeeklyTests({ mode, level, plan }: { mode: "demo" | "supabase"; level: JlptLevel; plan: LevelPlan }) {
  const { t } = useLocale();
  const [results, setResults] = useState<WeekTestResult[]>([]);
  useEffect(() => {
    void getWeekTestStore(mode).list(level).then(setResults);
  }, [mode, level]);
  const best = useMemo(() => bestByWeek(results), [results]);
  const cp = trackCheckpoint({ ...plan, tracks: undefined }, "goi");
  const open = (w: number) => w < cp.week || (w === cp.week && cp.day === PLAN_DAYS);

  return (
    <section className="flex flex-col gap-3">
      <h2 className="flex items-center gap-2 text-sm font-semibold text-ink-muted">
        <span lang="ja" className="font-serif-jp text-lg text-terracotta">試</span>
        {t("test.weekly")} · {level}
      </h2>
      <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-2">
        {Array.from({ length: PLAN_WEEKS }, (_, i) => i + 1).map((w) => {
          const b = best.get(w);
          const detail = !open(w) ? t("test.locked") : b ? t("test.best", { r: b.right, t: b.total }) : t("test.notTaken");
          const inner = (
            <>
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-ink">{t("test.weekN", { n: w })}</span>
                <span className={`tabular block text-xs ${b && b.right === b.total ? "font-semibold text-correct dark:text-[#A3C8AD]" : "text-ink-muted"}`}>{detail}</span>
              </span>
              {open(w) ? <ChevronRight size={18} className="shrink-0 text-ink-muted" aria-hidden /> : <Lock size={15} className="shrink-0 text-ink-muted" aria-hidden />}
            </>
          );
          return (
            <li key={w}>
              {open(w) ? (
                <Link href={`/study/test?week=${w}&level=${level}`}
                  className="flex min-h-16 items-center gap-2 rounded-panel border border-hairline bg-surface px-3.5 py-2.5 shadow-card transition-colors hover:border-peach dark:shadow-none">
                  {inner}
                </Link>
              ) : (
                <div aria-disabled className="flex min-h-16 items-center gap-2 rounded-panel border border-dashed border-hairline px-3.5 py-2.5 opacity-60">
                  {inner}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
