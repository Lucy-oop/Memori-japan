"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo, type Variants } from "framer-motion";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { snappyTap, softSpring, pillSpring } from "@/lib/motion";
import type { Grade } from "@/lib/srs/scheduler";
import { CardIllustration } from "./CardIllustration";
import { RatingBar } from "./RatingBar";

/** Drag past this (or flick faster than SWIPE_VELOCITY) to rate. */
const SWIPE_PX = 110;
const SWIPE_VELOCITY = 600;

/** 3D flip with a slight lift mid-turn. */
const FLIP_SPRING = { type: "spring", stiffness: 260, damping: 24 } as const;
const flip: Variants = {
  front: { rotateY: 0, scale: [1, 1.03, 1], transition: { ...FLIP_SPRING, scale: { duration: 0.5, times: [0, 0.5, 1] } } },
  back: { rotateY: 180, scale: [1, 1.03, 1], transition: { ...FLIP_SPRING, scale: { duration: 0.5, times: [0, 0.5, 1] } } },
};

/**
 * The next card rises out of the deck (from the peeking card's size and
 * offset); a rated card flies off — left for Again, right for the others.
 */
const slide: Variants = {
  enter: { scale: 0.96, y: 15, opacity: 0.85 },
  show: { scale: 1, y: 0, opacity: 1, transition: softSpring },
  exit: (dir: number) => ({ x: dir * 460, rotate: dir * 14, opacity: 0, transition: { duration: 0.32, ease: [0.4, 0, 1, 1] } }),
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
  backFooter,
  tag,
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
  /** Pinned to the bottom of the back face (e.g. "Already know"). */
  backFooter?: React.ReactNode;
  /** Quiet lesson tag in the card's top-left, e.g. "W2 · D5". */
  tag?: string;
}) {
  const { t } = useLocale();
  const exitDir = useRef(1);
  const rate = (g: Grade) => {
    exitDir.current = g === 1 ? -1 : 1;
    onRate(g);
  };

  return (
    <>
      {/* The card fills the space between the header and the controls (capped), so there's no dead gap. */}
      <div className="relative mt-1 mb-5 min-h-[340px] w-full flex-1 md:max-h-[720px]" style={{ perspective: 1200 }}>
        {/* The deck: two paper cards peeking 6px and 12px beneath the current one; they step up as a card leaves. */}
        <motion.div
          key={`l2-${cardKey}`}
          aria-hidden
          initial={{ y: 18, scale: 0.88, opacity: 0 }}
          animate={{ y: 12, scale: 0.92, opacity: 1 }}
          transition={softSpring}
          style={{ transformOrigin: "50% 100%" }}
          className="absolute inset-0 rounded-[32px] border border-[#DCCBB6] bg-[#EFE5D8] shadow-[0_8px_20px_rgba(47,43,39,0.10)] dark:border-[#4A423A] dark:bg-[#2A2622] dark:shadow-none"
        />
        <motion.div
          key={`l1-${cardKey}`}
          aria-hidden
          initial={{ y: 12, scale: 0.92 }}
          animate={{ y: 6, scale: 0.96 }}
          transition={softSpring}
          style={{ transformOrigin: "50% 100%" }}
          className="absolute inset-0 rounded-[32px] border border-[#E3D5C3] bg-[#F7F0E7] shadow-[0_6px_16px_rgba(47,43,39,0.09)] dark:border-[#544B42] dark:bg-[#332E29] dark:shadow-none"
        />
        <FlipShadow revealed={revealed} />
        <AnimatePresence custom={exitDir.current}>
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
                className="absolute inset-0 flex cursor-pointer flex-col overflow-hidden rounded-[32px] bg-linear-to-b from-[#FFFEFB] to-[#FAF5EC] border border-[#EAE0D2]/80 shadow-[0_10px_30px_rgba(47,43,39,0.08)] dark:from-[#2B2723] dark:to-[#221F1B] dark:border-[#3A342E] dark:shadow-none backface-hidden select-none"
              >
                <CardIllustration src={illustration} className="h-44" position="50% 80%" />
                {tag && <LessonTag>{tag}</LessonTag>}
                {/* Optical centre of the paper above the art, not of the whole card. */}
                <div className="relative flex flex-1 flex-col justify-center px-6 pt-10 pb-36">{front}</div>
                {step.n === 1 && (
                  <p className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
                    <span className="rounded-full bg-[#FFFEFB]/75 px-3 py-1 text-xs font-medium text-ink-muted backdrop-blur-sm dark:bg-black/25">{t("study.tapToFlip")}</span>
                  </p>
                )}
              </div>
              {/* Back */}
              <div
                aria-hidden={!revealed}
                style={{ transform: "rotateY(180deg)" }}
                className="absolute inset-0 flex flex-col overflow-hidden rounded-[32px] bg-linear-to-b from-[#FFFEFB] to-[#FAF5EC] border border-[#EAE0D2]/80 shadow-[0_10px_30px_rgba(47,43,39,0.08)] dark:from-[#2B2723] dark:to-[#221F1B] dark:border-[#3A342E] dark:shadow-none backface-hidden"
              >
                {/* The same art, faintly, so flipping feels like turning the same card over. */}
                <CardIllustration src={illustration} className="h-36" position="50% 80%" faint />
                {tag && <LessonTag>{tag}</LessonTag>}
                <div className="scrollbar-none relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-6 pb-20">{revealed && back}</div>
                {revealed && backFooter && (
                  // A soft paper fade behind the pill so long notes never run under it.
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-linear-to-t from-[#FAF5EC] via-[#FAF5EC]/85 to-transparent pt-8 pb-4 dark:from-[#221F1B] dark:via-[#221F1B]/85">
                    <div className="pointer-events-auto">{backFooter}</div>
                  </div>
                )}
              </div>
            </motion.div>
          </SwipeCard>
        </AnimatePresence>
      </div>

      <StepDots n={step.n} total={step.total} />

      {/* Same height front and back, so the card never jumps when it flips. */}
      <div className="mt-3 flex min-h-[6.75rem] flex-col justify-center pb-[max(env(safe-area-inset-bottom),1.25rem)]">
        {revealed ? (
          <>
            <RatingBar dueByGrade={dueByGrade} now={now} disabled={busy} onRate={rate} />
            <p className="mt-2 text-center text-xs text-ink-muted">{t("study.swipeHint")}</p>
          </>
        ) : (
          <PrimaryButton onClick={onReveal}>
            {t("study.showAnswer")}
            {/* Keycap hint for tablet keyboards (700px+). */}
            <kbd className="hidden rounded-md border border-white/40 px-1.5 text-[11px] leading-5 font-bold text-white/80 md:inline">Space</kbd>
          </PrimaryButton>
        )}
      </div>
    </>
  );
}

function SwipeCard({ revealed, onRate, children }: { revealed: boolean; onRate: (g: Grade) => void; children: React.ReactNode }) {
  const { t } = useLocale();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-160, 0, 160], [-10, 0, 10]);
  const againHint = useTransform(x, [-SWIPE_PX, -20], [1, 0]);
  const goodHint = useTransform(x, [20, SWIPE_PX], [0, 1]);
  const againScale = useTransform(x, [-SWIPE_PX, -20], [1, 0.8]);
  const goodScale = useTransform(x, [20, SWIPE_PX], [0.8, 1]);
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x <= -SWIPE_PX || info.velocity.x <= -SWIPE_VELOCITY) onRate(1);
    else if (info.offset.x >= SWIPE_PX || info.velocity.x >= SWIPE_VELOCITY) onRate(3);
  };
  return (
    <motion.div
      variants={slide}
      initial="enter"
      animate="show"
      exit="exit"
      drag={revealed ? "x" : false}
      dragSnapToOrigin
      dragElastic={0.7}
      onDragEnd={onDragEnd}
      style={{ x, rotate }}
      className="absolute inset-0 touch-pan-y"
    >
      {children}
      {revealed && (
        <>
          {/* Stamps that emerge on the corners as the card is dragged. */}
          <motion.span
            style={{ opacity: againHint, scale: againScale }}
            className="absolute top-6 right-5 z-10 rotate-12 rounded-full border-2 border-wrong bg-wrong-soft px-4 py-1.5 text-base font-extrabold tracking-wide text-wrong uppercase shadow-card dark:bg-[#3A2522]"
          >
            {t("rate.again")}
          </motion.span>
          <motion.span
            style={{ opacity: goodHint, scale: goodScale }}
            className="absolute top-6 left-5 z-10 -rotate-12 rounded-full border-2 border-correct bg-correct-soft px-4 py-1.5 text-base font-extrabold tracking-wide text-correct uppercase shadow-card dark:bg-[#22302A]"
          >
            {t("rate.good")}
          </motion.span>
        </>
      )}
    </motion.div>
  );
}

/** A soft floor shadow that spreads while the card lifts and turns over. */
function FlipShadow({ revealed }: { revealed: boolean }) {
  return (
    <motion.div
      key={String(revealed)}
      aria-hidden
      className="absolute inset-x-10 -bottom-3 h-8 rounded-full bg-ink/10 blur-xl dark:bg-black/40"
      initial={{ opacity: 0.35, scaleX: 1 }}
      animate={{ opacity: [0.35, 0.7, 0.35], scaleX: [1, 1.15, 1] }}
      transition={{ duration: 0.5, times: [0, 0.5, 1] }}
    />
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
          <motion.span key="active" layoutId="step-active" transition={pillSpring} className="h-1.5 w-4 rounded-full bg-terracotta" />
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
      className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 font-semibold text-white shadow-[0_6px_18px_rgba(216,107,73,0.25)] transition-colors hover:bg-terracotta-dark disabled:opacity-60 dark:shadow-[0_6px_18px_rgba(0,0,0,0.35)]"
    >
      {children}
    </motion.button>
  );
}

function LessonTag({ children }: { children: React.ReactNode }) {
  return <span className="tabular absolute top-4 left-5 z-10 text-[11px] font-semibold tracking-wide text-ink-muted/60">{children}</span>;
}

/** Editorial vertical timeline: a thin hairline with small terracotta dots. */
export function Timeline({ children }: { children: React.ReactNode }) {
  return <ol className="relative ml-1.5 flex flex-col gap-4 border-l border-hairline">{children}</ol>;
}

export function TimelineItem({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <li className="relative pl-5">
      {label && <p className="mb-0.5 text-[11px] font-semibold tracking-wide text-ink-muted uppercase">{label}</p>}
      <div className="relative">
        {/* The dot sits on the first content line, not on the small label. */}
        <span className="absolute top-[0.6rem] -left-[24.5px] size-2 rounded-full bg-terracotta ring-4 ring-surface" aria-hidden />
        {children}
      </div>
    </li>
  );
}
