"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import type { GrammarPattern } from "@/content/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { snappyTap, softSpring } from "@/lib/motion";
import { PrimaryButton } from "./FlashCard";
import { GrammarSummary } from "./GrammarSummary";
import { Highlighted } from "./Highlighted";
import { ConfusableNotes } from "@/components/confusables/ConfusableNotes";
import { NoVoiceNote, SpeakButton, useStopSpeechOn } from "./SpeakButton";
import { StudyLoading, StudyShell, type SessionProps } from "./StudyShell";
import { useGrammarLesson } from "./useGrammarLesson";

const BLANK = "（　）";

/**
 * Grammar MC: pick one of four. Answering locks the choices, colours them
 * (sage = right, vermilion = your wrong pick) and slides in the explanation.
 * No intro card: the pattern is explained only after answering.
 */
export function GrammarQuiz(props: SessionProps) {
  const { badge, closeHref, onDone } = props;
  const { t, locale } = useLocale();
  const { items: lesson, record, tally } = useGrammarLesson(props);
  const items = useMemo(() => lesson?.quiz ?? [], [lesson]);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const shownAt = useRef(Date.now());
  const panelRef = useRef<HTMLDivElement>(null);

  const item = items[index];
  // Never carry audio over to the next question or off the screen.
  useStopSpeechOn(item?.q.id);
  const answered = chosen !== null;

  const choose = useCallback(
    (i: number) => {
      if (!item || answered) return;
      setChosen(i);
      const right = i === item.q.answer;
      void record({ itemId: item.q.id, kind: "mc", result: right ? "right" : "wrong", choice: i, durationMs: Date.now() - shownAt.current });
      // Bring the explanation into view on short screens.
      setTimeout(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 260);
    },
    [item, answered, record],
  );

  const next = useCallback(() => {
    setChosen(null);
    setIndex((n) => n + 1);
    shownAt.current = Date.now();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!answered && ["1", "2", "3", "4"].includes(e.key)) choose(Number(e.key) - 1);
      else if (answered && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answered, choose, next]);

  const finished = lesson !== null && !item;
  useEffect(() => {
    if (finished && onDone) onDone(tally);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  if (!lesson || (finished && onDone)) return <StudyLoading track="grammar" level={badge ?? props.level} closeHref={closeHref} />;
  if (!item) return <GrammarSummary kind="mc" tally={tally} total={items.length} />;

  const { pattern, q } = item;
  const right = chosen === q.answer;

  return (
    <StudyShell track="grammar" level={badge ?? props.level} closeHref={closeHref} count={{ n: index + 1, total: items.length }} progress={(index + (answered ? 1 : 0)) / items.length}>
      <div className="scrollbar-none -mx-1.5 flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto px-1.5 pt-0.5 pb-6">
        {/* The question sits just under the header, answered or not. */}
        <div className="mt-2 flex flex-col gap-3">
        <motion.section
          key={q.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-[28px] border border-[#EBE2D6] bg-surface px-4 py-5 shadow-card dark:border-hairline dark:shadow-none"
        >
          <p className="text-xs font-semibold text-ink-muted">{t("grammar.choose")}</p>
          <p lang="ja" className="text-jp mt-2 text-[1.2rem] leading-[1.9] text-pretty text-ink [line-break:strict]">
            <Sentence sentence={q.sentence} fill={answered ? q.options[q.answer] : null} />
          </p>
        </motion.section>

        <ul className="flex flex-col gap-2.5" role="list">
          {q.options.map((opt, i) => (
            <li key={`${q.id}-${i}`}>
              <Choice
                label={opt}
                n={i + 1}
                state={!answered ? "idle" : i === q.answer ? "right" : i === chosen ? "wrong" : "dim"}
                disabled={answered}
                onClick={() => choose(i)}
              />
            </li>
          ))}
        </ul>

        <AnimatePresence>
          {answered && (
            <motion.div
              ref={panelRef}
              initial={{ height: 0, opacity: 0, y: 14 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: 14 }}
              transition={softSpring}
              className="overflow-hidden"
            >
              <NoteCard tone={right ? "right" : "wrong"}>
                <p className={`flex items-center gap-2 font-bold ${right ? "text-correct dark:text-[#A3C8AD]" : "text-wrong dark:text-[#EE9A8C]"}`}>
                  {right ? <Check size={20} aria-hidden /> : <X size={20} aria-hidden />}
                  {t(right ? "grammar.right" : "grammar.wrong")}
                </p>

                <div className="mt-3 flex items-start gap-1">
                  <p lang="ja" className="text-jp flex-1 text-ink" style={RULED_STYLE}>
                    <Highlighted text={q.full} part={q.options[q.answer]} className="font-semibold text-grammar dark:text-[#9DB0C6]" />
                  </p>
                  <SpeakButton size={18} text={q.full} />
                </div>
                <NoVoiceNote />
                <p lang="my" className="text-my text-sm text-ink">{q.translationMy}</p>
                <p lang="en" className="text-sm text-ink-muted">{q.translationEn}</p>

                <PatternNote pattern={pattern} locale={locale} />
                <ConfusableNotes itemId={pattern.id} className="mt-3" />
              </NoteCard>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>

      {/* Solid washi bar with a soft fade, so the note never looks cut off under it. */}
      <div className="relative bg-washi pt-2 pb-[max(env(safe-area-inset-bottom),1rem)] before:pointer-events-none before:absolute before:inset-x-0 before:-top-6 before:h-6 before:bg-linear-to-t before:from-washi before:to-transparent">
        {answered ? (
          <PrimaryButton onClick={next}>
            {t(index + 1 < items.length ? "grammar.next" : "grammar.finish")}
            <ArrowRight size={20} aria-hidden />
          </PrimaryButton>
        ) : (
          <p className="py-4 text-center text-xs text-ink-muted">
            {t("grammar.keysHint")}
            <span className="hidden md:inline">{t("grammar.keysSuffix")}</span>
          </p>
        )}
      </div>
    </StudyShell>
  );
}

/**
 * The question sentence; the blank shows as a box. Once answered it always
 * holds the correct answer, in sage — never the right answer in red.
 */
function Sentence({ sentence, fill }: { sentence: string; fill: string | null }) {
  const [before, after = ""] = sentence.split(BLANK);
  return (
    <>
      {before}
      <span
        className={`mx-0.5 inline-flex min-w-16 items-center justify-center rounded-lg border px-2.5 py-0.5 align-baseline leading-[1.5] transition-colors ${
          fill === null
            ? "border-dashed border-terracotta/60 bg-sand"
            : "border-correct/30 bg-correct-soft font-semibold text-[#2F5A3D] dark:border-correct/40 dark:bg-correct/20 dark:text-[#A3C8AD]"
        }`}
      >
        {fill === null ? (
          "\u3000"
        ) : (
          // The correct answer springs into the blank.
          <motion.span
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="inline-block"
          >
            {fill}
          </motion.span>
        )}
      </span>
      {after}
    </>
  );
}

export function Choice({
  label,
  lang = "ja",
  n,
  state,
  disabled,
  onClick,
}: {
  label: string;
  lang?: string;
  n: number;
  /** picked = chosen in exam mode (no right/wrong shown yet). */
  state: "idle" | "right" | "wrong" | "dim" | "picked";
  disabled: boolean;
  onClick: () => void;
}) {
  const styles = {
    idle: "border border-[#EBE2D6] bg-surface text-ink shadow-card hover:bg-washi dark:border-hairline dark:shadow-none",
    right: "bg-correct-soft text-correct ring-2 ring-correct/60 dark:bg-correct/20 dark:text-[#A3C8AD]",
    wrong: "bg-wrong-soft text-wrong ring-2 ring-wrong/50 dark:bg-wrong/15 dark:text-[#EE9A8C]",
    dim: "border border-[#EBE2D6] bg-surface/70 text-ink-muted opacity-60 dark:border-hairline",
    picked: "bg-peach/45 text-ink ring-2 ring-terracotta dark:bg-terracotta/15",
  }[state];
  // Right: a soft pop. Your wrong pick: a gentle shake.
  const feedback =
    state === "right"
      ? { scale: [1, 0.96, 1.03, 1], x: 0, transition: { duration: 0.4 } }
      : state === "wrong"
        ? { x: [0, -7, 7, -4, 4, 0], scale: 1, transition: { duration: 0.35 } }
        : state === "picked"
          ? { scale: [1, 0.97, 1], x: 0, transition: { duration: 0.25 } }
          : { scale: 1, x: 0 };
  const medallion = {
    idle: "bg-sand text-ink-muted",
    right: "bg-correct text-white",
    wrong: "bg-wrong text-white",
    dim: "bg-sand text-ink-muted",
    picked: "bg-terracotta text-white",
  }[state];
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-keyshortcuts={String(n)}
      animate={feedback}
      whileTap={disabled ? undefined : snappyTap}
      className={`flex min-h-14 w-full items-center gap-3 rounded-[22px] px-3.5 py-2 text-left transition-colors ${styles}`}
    >
      <span className={`tabular grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold ${medallion}`}>
        {state === "right" ? <DrawnCheck /> : state === "wrong" ? <X size={16} strokeWidth={3} aria-hidden /> : n}
      </span>
      <span lang={lang} className={`flex-1 text-lg ${lang === "ja" ? "text-jp" : ""}`}>
        {label}
      </span>
    </motion.button>
  );
}

/** A checkmark that draws itself (pathLength 0 → 1). */
function DrawnCheck() {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, ease: "easeOut", delay: 0.05 }} />
    </svg>
  );
}

/** Warm stationery note card: faint ruled paper and a strip of washi tape. */
export function NoteCard({ tone, children }: { tone: "right" | "wrong" | "plain"; children: React.ReactNode }) {
  const tape = { right: "bg-correct/25", wrong: "bg-peach/80 dark:bg-terracotta/30", plain: "bg-peach/80 dark:bg-terracotta/30" }[tone];
  return (
    <div className="relative pt-3">
      {/* Washi tape settles onto the top edge. */}
      <motion.span
        aria-hidden
        initial={{ y: -8, rotate: -9, opacity: 0 }}
        animate={{ y: 0, rotate: -3, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
        className={`absolute top-0.5 left-8 z-10 h-5 w-20 rounded-[3px] ${tape}`}
      />
      <div className="relative rounded-[24px] bg-[#FFFCF6] p-5 pb-6 shadow-card dark:border dark:border-hairline dark:bg-surface dark:shadow-none">
        {children}
      </div>
    </div>
  );
}

/** Faint notebook rules — only behind Japanese lines, never behind Burmese. */
export const RULED_STYLE: React.CSSProperties = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, transparent 0 calc(1.65em - 1px), color-mix(in srgb, var(--border-hairline) 60%, transparent) calc(1.65em - 1px) 1.65em)",
};

/** Pattern, how it attaches, meaning and the explanation in the UI language. */
export function PatternNote({ pattern, locale }: { pattern: GrammarPattern; locale: string }) {
  return (
    <div className="mt-4 rounded-[18px] bg-washi p-4 dark:bg-sand">
      <p lang="ja" className="font-serif-jp text-xl font-semibold text-grammar dark:text-[#9DB0C6]">
        {pattern.pattern}
      </p>
      <p lang="ja" className="text-jp text-xs text-ink-muted">
        {pattern.formation}
      </p>
      <p className="mt-2 text-sm font-semibold text-ink">
        <span lang="my" className="text-my">{pattern.meaningMy}</span>
        <span lang="en" className="font-normal text-ink-muted"> · {pattern.meaningEn}</span>
      </p>
      {locale === "my" ? (
        <p lang="my" className="text-my mt-1 text-sm text-ink">{pattern.explanationMy}</p>
      ) : (
        <p lang="en" className="mt-1 text-sm text-ink">{pattern.explanationEn}</p>
      )}
    </div>
  );
}

