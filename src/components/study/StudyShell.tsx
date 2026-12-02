"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { softSpring } from "@/lib/motion";

export type StudyTrack = "kanji" | "goi" | "grammar" | "sakubun" | "test";

const TRACKS: Record<StudyTrack, { glyph: string; color: string; label: "track.kanji" | "track.goi" | "track.grammar" | "track.sakubun" | "track.test" }> = {
  kanji: { glyph: "漢", color: "text-kanji", label: "track.kanji" },
  goi: { glyph: "語", color: "text-goi", label: "track.goi" },
  grammar: { glyph: "文", color: "text-grammar dark:text-[#9DB0C6]", label: "track.grammar" },
  sakubun: { glyph: "作", color: "text-grammar dark:text-[#9DB0C6]", label: "track.sakubun" },
  test: { glyph: "試", color: "text-terracotta", label: "track.test" },
};

/** Full-height study screen: close button, track name + level, count, progress bar. */
export function StudyShell({
  track,
  level,
  count,
  progress = 0,
  closeHref = "/",
  headerExtra,
  children,
}: {
  /** Small control beside the count (e.g. the ふりがな toggle). */
  headerExtra?: React.ReactNode;
  track: StudyTrack;
  closeHref?: string;
  level: string;
  count: { n: number; total: number } | null;
  progress?: number;
  children: React.ReactNode;
}) {
  const { t } = useLocale();
  const { glyph, color, label } = TRACKS[track];
  // Card 1 of 10 already shows 10%: the bar tracks the card you're on.
  const shown = count && count.total ? Math.max(progress, count.n / count.total) : progress;
  return (
    <main className="mx-auto flex h-dvh w-full max-w-md flex-col px-4 pt-[max(env(safe-area-inset-top),0.75rem)] md:max-w-2xl md:px-8 md:pt-8 lg:max-w-4xl">
      <header className="flex h-12 shrink-0 items-center gap-3">
        <Link
          href={closeHref}
          aria-label={t("study.close")}
          className="-ml-2 grid size-11 place-items-center rounded-full text-ink-muted transition-colors hover:bg-sand hover:text-ink"
        >
          <X size={22} aria-hidden />
        </Link>
        <p className="flex min-w-0 flex-1 items-center gap-2 font-bold whitespace-nowrap text-ink">
          <span lang="ja" className={`font-serif-jp text-xl ${color}`}>
            {glyph}
          </span>
          <span className="truncate">{t(label)}</span>
          <span className="shrink-0 rounded-full bg-sand px-2 py-0.5 text-xs font-semibold text-ink-muted">{level}</span>
        </p>
        {headerExtra}
        {count && (
          <span className="tabular rounded-full bg-sand px-2.5 py-1 text-xs font-bold text-ink-muted">
            {count.n} / {count.total}
          </span>
        )}
      </header>
      <div className="mb-3 h-1 shrink-0 overflow-hidden rounded-full bg-sand" aria-hidden>
        <motion.div
          className="h-full origin-left rounded-full bg-terracotta"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: Math.min(1, shown) }}
          transition={softSpring}
        />
      </div>
      {children}
    </main>
  );
}

export function StudyLoading({ track, level, closeHref }: { track: StudyTrack; level: string; closeHref?: string }) {
  const { t } = useLocale();
  return (
    <StudyShell track={track} level={level} count={null} closeHref={closeHref}>
      <div className="grid flex-1 place-items-center text-ink-muted">{t("study.loading")}</div>
    </StudyShell>
  );
}

/** Shared props of every study session. The extras are for Mistakes practice. */
export type SessionProps = {
  mode: "demo" | "supabase";
  level: import("@/lib/profile").JlptLevel;
  plan: import("@/lib/profile").LevelPlan;
  dailyNewLimit: number;
  /** Study exactly these items (any level) instead of a gym scope. */
  fixedIds?: string[];
  /** Practice-gym scope (default: today's lesson). */
  scope?: import("@/lib/gym").Scope;
  /** Header chip text (defaults to the level). */
  badge?: string;
  closeHref?: string;
  /** Called instead of showing the summary when the round ends. */
  onDone?: (tally: { right: number; close: number; wrong: number }) => void;
};
