"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo, type Variants } from "framer-motion";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { snappyTap, softSpring } from "@/lib/motion";
import type { Grade } from "@/lib/srs/scheduler";
import { CardIllustration } from "./CardIllustration";
import { RatingBar } from "./RatingBar";

const SWIPE_PX = 100;

const flip: Variants = {
  front: { rotateY: 0, scale: [1, 1.02, 1], transition: { ...softSpring, scale: { duration: 0.45 } } },
  back: { rotateY: 180, scale: [1, 1.02, 1], transition: { ...softSpring, scale: { duration: 0.45 } } },
};

/** Slides in from the right; leaves left for Again, right for the others. */
const slide: Variants = {
  enter: { x: 48, opacity: 0 },
  show: { x: 0, opacity: 1, transition: softSpring },
  exit: (dir: number) => ({ x: dir * 80, opacity: 0, transition: { duration: 0.18, ease: "easeIn" } }),
};

/**
 * Paper flashcard with a 3D Y-axis flip. Tap the front (or Show answer) to
 * flip; once the back shows, swipe left = Again, right = Good, or use the
 * rating bar. The back repeats the prompt at its top so it stands alone.
 */
export function FlashCard({
  cardKey,
  revealed,
  onReveal,
  onRate,
  dueByGrade,
  now,
  busy,
  step,
  illustration = "/illustrations/card-kanji.webp",
  front,
  back,
}: {
  cardKey: string;
  revealed: boolean;
  onReveal: () => void;
  onRate: (g: Grade) => void;
  dueByGrade: Partial<Record<Grade, Date>>;
  now: Date;
  busy: boolean;
  /** Position in the session, for the step dots. */
  step: { n: number; total: number };
  illustration?: string;
  front: React.ReactNode;
  back: React.ReactNode;
}) {
  const { t } = useLocale();
  const exitDir = useRef(1);
  const rate = (g: Grade) => {
    exitDir.current = g === 1 ? -1 : 1;
    onRate(g);
  };

  return (
    <>
      <div className="flex min-h-0 flex-1 flex-col justify-center">
      <div className="relative h-[clamp(360px,calc(100dvh-290px),540px)] w-full" style={{ perspective: 1200 }}>
        {/* The deck: two paper cards peeking beneath the current one. */}
        <div aria-hidden className="absolute inset-0 translate-y-[18px] scale-[0.92] rounded-[32px] bg-surface/55 shadow-card dark:border dark:border-hairline dark:bg-surface/40 dark:shadow-none" />
        <div aria-hidden className="absolute inset-0 translate-y-[9px] scale-[0.96] rounded-[32px] bg-surface/80 shadow-card dark:border dark:border-hairline dark:bg-surface/70 dark:shadow-none" />
        <AnimatePresence mode="wait" custom={exitDir.current} initial={false}>
          <SwipeCard key={cardKey} revealed={revealed} onRate={rate}>
            <motion.div
              variants={flip}
              initial={false}
              animate={revealed ? "back" : "front"}
              style={{ transformStyle: "preserve-3d" }}
              className="relative h-full"
            >
              {/* Front */}
              <div
                role="button"
                tabIndex={revealed ? -1 : 0}
                aria-hidden={revealed}
                aria-label={t("study.showAnswer")}
                onClick={onReveal}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onReveal();
                }}
                className="absolute inset-0 flex cursor-pointer flex-col overflow-hidden rounded-[32px] bg-surface shadow-card backface-hidden select-none dark:border dark:border-hairline dark:shadow-none"
              >
                <CardIllustration src={illustration} className="h-36" position="50% 80%" />
                <div className="relative flex flex-1 flex-col justify-center px-6 pb-28">{front}</div>
              </div>
              {/* Back */}
              <div
                aria-hidden={!revealed}
                style={{ transform: "rotateY(180deg)" }}
                className="absolute inset-0 flex flex-col overflow-hidden rounded-[32px] bg-surface shadow-card backface-hidden dark:border dark:border-hairline dark:shadow-none"
              >
                {/* The same art, faintly, so flipping feels like turning the same card over. */}
                <CardIllustration src={illustration} className="h-28" position="50% 80%" faint />
                <div className="relative min-h-0 flex-1 overflow-y-auto p-6 pb-20">{revealed && back}</div>
              </div>
            </motion.div>
          </SwipeCard>
        </AnimatePresence>
      </div>
      </div>

      <div className="my-4">
        <StepDots n={step.n} total={step.total} />
      </div>

      <div className="pb-[max(env(safe-area-inset-bottom),1rem)]">
        {revealed ? (
          <>
            <RatingBar dueByGrade={dueByGrade} now={now} disabled={busy} onRate={rate} />
            <p className="mt-2 text-center text-xs text-ink-muted">{t("study.swipeHint")}</p>
          </>
        ) : (
          <PrimaryButton onClick={onReveal}>{t("study.showAnswer")}</PrimaryButton>
        )}
      </div>
    </>
  );
}

function SwipeCard({ revealed, onRate, children }: { revealed: boolean; onRate: (g: Grade) => void; children: React.ReactNode }) {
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
    <motion.div
      variants={slide}
      initial="enter"
      animate="show"
      exit="exit"
      drag={revealed ? "x" : false}
      dragSnapToOrigin
      dragElastic={0.6}
      onDragEnd={onDragEnd}
      style={{ x, rotate }}
      className="absolute inset-0 touch-pan-y"
    >
      {children}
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
    </motion.div>
  );
}

/** Small step dots under the card; the current one carries a terracotta marker. Long sessions show a window. */
export function StepDots({ n, total }: { n: number; total: number }) {
  const WINDOW = 9;
  if (total <= 1) return <div className="h-5" aria-hidden />;
  const start = Math.max(1, Math.min(n - Math.floor(WINDOW / 2), total - WINDOW + 1));
  const end = Math.min(total, start + WINDOW - 1);
  const dots = Array.from({ length: end - start + 1 }, (_, i) => start + i);
  return (
    <div className="flex h-5 items-center justify-center gap-1.5" aria-hidden>
      {dots.map((d) =>
        d === n ? (
          <motion.span key="active" layoutId="step-active" transition={softSpring} className="h-1.5 w-4 rounded-full bg-terracotta" />
        ) : (
          <span key={d} className={`size-1.5 rounded-full ${d < n ? "bg-ink-muted/50" : "bg-hairline"}`} />
        ),
      )}
    </div>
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
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? undefined : snappyTap}
      className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark disabled:opacity-60 dark:shadow-none"
    >
      {children}
    </motion.button>
  );
}

/** Editorial vertical timeline: a thin hairline with small terracotta dots. */
export function Timeline({ children }: { children: React.ReactNode }) {
  return <ol className="relative ml-1.5 flex flex-col gap-4 border-l border-hairline">{children}</ol>;
}

export function TimelineItem({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <li className="relative pl-5">
      <span className="absolute top-[0.45rem] -left-[4.5px] size-2 rounded-full bg-terracotta ring-4 ring-surface" aria-hidden />
      {label && <p className="mb-0.5 text-[11px] font-semibold tracking-wide text-ink-muted uppercase">{label}</p>}
      {children}
    </li>
  );
}
