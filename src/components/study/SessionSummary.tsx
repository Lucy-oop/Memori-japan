"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SakuraFall } from "@/components/illustrations/SakuraFall";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { softSpring } from "@/lib/motion";
import { durationParts } from "@/lib/plan";
import { CardIllustration } from "./CardIllustration";

export type SessionStats = {
  reviews: number;
  again: number;
  startedAt: number;
  /** Earliest next due date among cards studied this session (ISO). */
  nextDue: string | null;
};

function formatClock(ms: number) {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** End-of-session card, or "All caught up" when there was nothing to study. */
export function SessionSummary({ stats, emptyBody }: { stats: SessionStats; emptyBody: string }) {
  const { t } = useLocale();
  const empty = stats.reviews === 0;
  const next = stats.nextDue ? durationParts(new Date(stats.nextDue).getTime() - Date.now()) : null;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center md:max-w-xl gap-5 px-4 py-8">
      {!empty && <SakuraFall />}
      <motion.section
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={softSpring}
        className="relative overflow-hidden rounded-[28px] bg-surface shadow-card dark:border dark:border-hairline dark:shadow-none"
      >
        <div className="relative h-52">
          <CardIllustration src="/illustrations/card-summary.webp" className="h-52" position="50% 45%" fade="to bottom" />
        </div>
        <div className="relative px-6 pb-6 text-center">
          <h1 className="text-2xl font-bold text-ink">{t(empty ? "empty.title" : "summary.title")}</h1>
          {empty ? (
            <p className="mt-2 text-ink-muted">{emptyBody}</p>
          ) : (
            <>
              <dl className="mt-5 grid grid-cols-3 gap-2">
                <Stat label={t("summary.cards")} value={String(stats.reviews)} />
                <Stat label={t("summary.again")} value={String(stats.again)} tone="text-wrong" />
                <Stat label={t("summary.time")} value={formatClock(Date.now() - stats.startedAt)} />
              </dl>
              {next && (
                <p className="mt-4 text-sm text-ink-muted">
                  {t("summary.next", { when: t("time.in", { t: t(next.key, { n: next.n }) }) })}
                </p>
              )}
            </>
          )}
        </div>
      </motion.section>
      <Link
        href="/"
        className="flex min-h-14 items-center justify-center rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark dark:shadow-none"
      >
        {t("summary.home")}
      </Link>
    </main>
  );
}

function Stat({ label, value, tone = "text-ink" }: { label: string; value: string; tone?: string }) {
  return (
    <div className="rounded-panel bg-washi px-2 py-3">
      <dd className={`tabular text-2xl font-bold ${tone}`}>{value}</dd>
      <dt className="text-xs text-ink-muted">{label}</dt>
    </div>
  );
}
