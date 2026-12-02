"use client";

// Home widgets: animated ring + numbers, week strip, dome stat tiles,
// dusk-navy continue card and the tactile track pills.

import { useEffect } from "react";
import Link from "next/link";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useStill } from "@/lib/motionPref";
import { ArrowRight, Check, Play } from "lucide-react";
import { pinePath } from "@/components/illustrations/MountainHero";
import type { DayCell } from "@/lib/activity";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pop, quickSpring, snappyTap, softSpring } from "@/lib/motion";

const MotionLink = motion.create(Link);

/** Number that counts up to `value` (instant with reduced motion). */
export function CountUp({ value }: { value: number }) {
  const still = useStill();
  // Always start at 0 so the server and first client render match; reduced motion jumps straight to the value.
  const mv = useMotionValue(0);
  const shown = useTransform(mv, (v) => Math.round(v));
  useEffect(() => {
    if (still) {
      mv.set(value);
      return;
    }
    const c = animate(mv, value, { duration: 0.9, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [mv, value, still]);
  return <motion.span className="tabular">{shown}</motion.span>;
}

/** Daily-goal ring; the arc draws itself (pathLength) on mount and on change. */
export function GoalRing({ done, total, label, size = 64 }: { done: number; total: number; label: string; size?: number }) {
  const stroke = 6;
  const r = (size - stroke) / 2;
  const ratio = total > 0 ? Math.min(done / total, 1) : 0;
  return (
    <div role="img" aria-label={label} className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-sand" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          className="stroke-terracotta"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: Math.max(ratio, 0.0001) }}
          transition={{ ...softSpring, stiffness: 120 }}
          style={{ opacity: ratio > 0 ? 1 : 0 }}
        />
      </svg>
      <span className="absolute text-xs font-bold text-ink">
        <CountUp value={done} />
        <span className="text-ink-muted">/{total}</span>
      </span>
    </div>
  );
}

const WEEKDAY_KEYS = ["week.0", "week.1", "week.2", "week.3", "week.4", "week.5", "week.6"] as const;

/** M T W T F S S with a dot per day: done = filled, today = terracotta ring, upcoming = sand. */
export function WeekStrip({ days }: { days: DayCell[] }) {
  const { t } = useLocale();
  return (
    <ol className="grid grid-cols-7 gap-1" aria-label={t("home.week")}>
      {days.map((d, i) => (
        <li key={d.day} className="flex flex-col items-center gap-1.5">
          <span className={`text-[11px] leading-none font-semibold ${d.isToday ? "text-terracotta" : "text-ink-muted"}`}>
            {t(WEEKDAY_KEYS[d.weekday])}
          </span>
          <motion.span
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ ...quickSpring, delay: 0.15 + i * 0.04 }}
            aria-label={t(d.done ? "home.dayDone" : d.future ? "home.dayAhead" : "home.dayMissed")}
            className={`grid size-8 place-items-center rounded-full ${
              d.done
                ? d.isToday
                  ? "bg-terracotta text-white ring-4 ring-terracotta/20"
                  : "bg-ink text-surface"
                : d.isToday
                  ? "border-2 border-terracotta"
                  : d.future
                    ? "bg-[#EFE8DC] dark:bg-sand"
                    : "border-[1.5px] border-dashed border-[#D8CEC0] dark:border-hairline"
            }`}
          >
            {d.done && <Check size={14} strokeWidth={3} aria-hidden />}
          </motion.span>
        </li>
      ))}
    </ol>
  );
}

/** Arch-topped stat tile. Text colours are chosen for contrast on each fill. */
export function DomeTile({
  value,
  label,
  tone,
  href,
}: {
  value: number;
  label: string;
  tone: "sage" | "peach" | "navy";
  href?: string;
}) {
  // All three use white text: sage #5D7C66 ≈ 4.6:1, terracotta #B9583A ≈ 4.6:1, navy higher.
  const fill = {
    sage: "bg-kanji text-white",
    peach: "bg-[#B9583A] text-white",
    navy: "bg-navy text-white dark:ring-1 dark:ring-white/10",
  }[tone];
  const body = (
    <>
      <span className="font-serif-jp text-[1.75rem] leading-none font-semibold">
        <CountUp value={value} />
      </span>
      <span className="mt-1.5 line-clamp-2 px-2 text-center text-xs leading-snug font-semibold">{label}</span>
    </>
  );
  const cls = `flex min-h-[6.5rem] flex-col items-center justify-end rounded-t-[44px] rounded-b-[20px] pt-6 pb-4 ${fill}`;
  return href ? (
    <MotionLink href={href} variants={pop} whileTap={snappyTap} className={cls}>
      {body}
    </MotionLink>
  ) : (
    <motion.div variants={pop} className={cls}>
      {body}
    </motion.div>
  );
}

/** Dusk-navy feature card with pine silhouettes and a glowing play button. */
export function ContinueCard({
  onClick,
  title,
  subtitle,
  finished,
}: {
  onClick: () => void;
  title: string;
  subtitle: string;
  finished: boolean;
}) {
  const still = useStill();
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className="relative flex min-h-32 w-full items-center gap-4 overflow-hidden rounded-[28px] bg-navy p-5 text-left text-white shadow-card dark:shadow-none dark:ring-1 dark:ring-white/10"
    >
      <svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="300" cy="78" r="46" fill="#E38C6B" opacity="0.12" />
        <path d="M0 96 Q80 70 170 88 T400 80 V120 H0 Z" fill="#3B4D63" opacity="0.8" />
        <path d="M0 108 Q120 92 240 106 T400 102 V120 H0 Z" fill="#22303F" />
        {[[22, 112, 34], [44, 116, 48], [366, 112, 40], [386, 116, 30]].map(([x, b, h]) => (
          <path key={x} d={pinePath(x, b, h)} fill="#1A2533" />
        ))}
      </svg>
      <div className="relative min-w-0 flex-1">
        <p className="text-lg leading-snug font-bold">{title}</p>
        <p className="mt-1 text-sm text-white/75">{subtitle}</p>
      </div>
      <span className="relative grid size-16 shrink-0 place-items-center">
        {!finished && !still && (
          <motion.span
            className="absolute inset-0 rounded-full bg-terracotta"
            initial={{ scale: 1, opacity: 0.45 }}
            animate={{ scale: 1.35, opacity: 0 }}
            transition={{ duration: 2.2, ease: "easeOut", repeat: Infinity }}
            aria-hidden
          />
        )}
        <span className="relative grid size-16 place-items-center rounded-full bg-terracotta shadow-[0_0_28px_rgba(227,140,107,0.55)]">
          {finished ? <Check size={26} strokeWidth={2.6} aria-hidden /> : <Play size={24} fill="currentColor" className="ml-1" aria-hidden />}
        </span>
      </span>
    </motion.button>
  );
}

const TRACK_STYLE = {
  goi: { glyph: "語", wash: "bg-goi-soft", ink: "text-goi", button: "bg-goi" },
  kanji: { glyph: "漢", wash: "bg-kanji-soft", ink: "text-kanji", button: "bg-kanji" },
  grammar: { glyph: "文", wash: "bg-grammar-soft", ink: "text-grammar dark:text-[#9DB0C6]", button: "bg-grammar dark:bg-[#3B4D63]" },
} as const;

/** Wide soft-tinted pill: ink medallion on the left, solid round action on the right. */
export function TrackPill({
  track,
  onClick,
  title,
  detail,
}: {
  track: keyof typeof TRACK_STYLE;
  onClick: () => void;
  title: string;
  detail: string;
}) {
  const s = TRACK_STYLE[track];
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={snappyTap}
      className={`flex w-full items-center gap-3.5 rounded-[24px] p-4 text-left md:min-h-44 md:flex-col md:items-stretch md:gap-3 md:p-5 ${s.wash} dark:border dark:border-hairline dark:bg-surface`}
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface shadow-card dark:bg-sand dark:shadow-none">
        <span lang="ja" className={`font-serif-jp text-2xl leading-none font-semibold ${s.ink}`}>
          {s.glyph}
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold text-ink">{title}</span>
        <span className="tabular block truncate text-sm text-ink-muted md:line-clamp-2 md:whitespace-normal">{detail}</span>
      </span>
      <span className={`grid size-11 shrink-0 place-items-center rounded-full text-white md:self-end ${s.button}`} aria-hidden>
        <ArrowRight size={20} strokeWidth={2.4} />
      </span>
    </motion.button>
  );
}
