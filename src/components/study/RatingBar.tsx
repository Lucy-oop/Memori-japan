"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { MessageKey } from "@/lib/i18n/dictionary";
import { durationParts } from "@/lib/plan";
import type { Grade } from "@/lib/srs/scheduler";

const BUTTONS: { grade: Grade; label: MessageKey; className: string }[] = [
  {
    grade: 1,
    label: "rate.again",
    className: "bg-wrong-soft text-wrong border-wrong/25 dark:bg-wrong/15 dark:text-[#EE9A8C] dark:border-wrong/50",
  },
  {
    grade: 2,
    label: "rate.hard",
    className: "bg-hard-soft text-hard border-hard/25 dark:bg-hard/15 dark:text-[#E3B57E] dark:border-hard/50",
  },
  {
    grade: 3,
    label: "rate.good",
    className: "bg-correct-soft text-correct border-correct/25 dark:bg-correct/20 dark:text-[#A3C8AD] dark:border-correct/60",
  },
  {
    grade: 4,
    label: "rate.easy",
    className: "bg-easy-soft text-easy border-easy/25 dark:bg-easy/20 dark:text-[#A6C3D8] dark:border-easy/60",
  },
];

/** Again · Hard · Good · Easy, each with when the card comes back. */
export function RatingBar({
  dueByGrade,
  now,
  disabled,
  onRate,
}: {
  dueByGrade: Partial<Record<Grade, Date>>;
  now: Date;
  disabled: boolean;
  onRate: (grade: Grade) => void;
}) {
  const { t } = useLocale();
  return (
    <div className="grid grid-cols-4 gap-2">
      {BUTTONS.map(({ grade, label, className }) => {
        const due = dueByGrade[grade];
        const parts = due ? durationParts(due.getTime() - now.getTime()) : null;
        return (
          <motion.button
            key={grade}
            whileTap={disabled ? undefined : { scale: 0.94, boxShadow: "0 0 0 6px rgba(216, 107, 73, 0.12)" }}
            type="button"
            disabled={disabled}
            onClick={() => onRate(grade)}
            aria-keyshortcuts={String(grade)}
            className={`relative flex min-h-16 flex-col items-center justify-center gap-0.5 rounded-[20px] border px-1 disabled:opacity-60 ${className}`}
          >
            {/* Keycap hint for tablet keyboards (700px+). */}
            <kbd className="tabular absolute top-1.5 right-2 hidden rounded-md border border-current/25 px-1 text-[10px] leading-4 font-bold opacity-60 md:block">{grade}</kbd>
            <span className="text-sm font-bold">{t(label)}</span>
            <span className="tabular text-[13px] font-semibold tracking-wide opacity-85">{parts ? t(parts.key, { n: parts.n }) : "…"}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
