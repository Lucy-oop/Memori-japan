"use client";

import { motion, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { Grade } from "@/lib/srs/scheduler";
import { CardIllustration } from "./CardIllustration";
import { RatingBar } from "./RatingBar";

const SWIPE_PX = 100;

/**
 * The card + its bottom action (Show answer, then the rating bar). Tap the card
 * to reveal; once revealed, swipe left = Again, right = Good.
 */
export function FlashCard({
  cardKey,
  revealed,
  onReveal,
  onRate,
  dueByGrade,
  now,
  busy,
  illustration = "/bg.png",
  children,
}: {
  cardKey: string;
  revealed: boolean;
  onReveal: () => void;
  onRate: (g: Grade) => void;
  dueByGrade: Partial<Record<Grade, Date>>;
  now: Date;
  busy: boolean;
  illustration?: string;
  /** The card body. Mark the revealed part with `onClick={e => e.stopPropagation()}` if it holds buttons. */
  children: React.ReactNode;
}) {
  const { t } = useLocale();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 240], [-5, 5]);
  const againHint = useTransform(x, [-SWIPE_PX, -24], [1, 0]);
  const goodHint = useTransform(x, [24, SWIPE_PX], [0, 1]);
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x <= -SWIPE_PX) onRate(1);
    else if (info.offset.x >= SWIPE_PX) onRate(3);
  };

  return (
    <>
      <motion.article
        key={cardKey}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        drag={revealed ? "x" : false}
        dragSnapToOrigin
        dragElastic={0.6}
        onDragEnd={onDragEnd}
        style={{ x, rotate }}
        onClick={onReveal}
        className="relative flex min-h-0 flex-1 touch-pan-y flex-col overflow-hidden rounded-card border border-hairline bg-surface shadow-card select-none dark:shadow-none"
      >
        <CardIllustration src={illustration} className="h-36" position="50% 80%" />

        {revealed && (
          <>
            <motion.span style={{ opacity: againHint }} className="absolute top-4 left-4 z-10 rounded-full bg-wrong px-3 py-1 text-sm font-bold text-white">
              {t("rate.again")}
            </motion.span>
            <motion.span style={{ opacity: goodHint }} className="absolute top-4 right-4 z-10 rounded-full bg-correct px-3 py-1 text-sm font-bold text-white">
              {t("rate.good")}
            </motion.span>
          </>
        )}

        <div className={`relative flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pb-36 ${revealed ? "pt-8" : "justify-center"}`}>
          {children}
        </div>
      </motion.article>

      <div className="pt-3 pb-[max(env(safe-area-inset-bottom),1rem)]">
        {revealed ? (
          <>
            <RatingBar dueByGrade={dueByGrade} now={now} disabled={busy} onRate={onRate} />
            <p className="mt-2 text-center text-xs text-ink-muted">{t("study.swipeHint")}</p>
          </>
        ) : (
          <PrimaryButton onClick={onReveal}>{t("study.showAnswer")}</PrimaryButton>
        )}
      </div>
    </>
  );
}

export function PrimaryButton({
  onClick,
  children,
  disabled,
}: {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark disabled:opacity-60 dark:shadow-none"
    >
      {children}
    </button>
  );
}
