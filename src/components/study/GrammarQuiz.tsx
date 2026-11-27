"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import type { GrammarPattern } from "@/content/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { getAutoplay } from "@/lib/speech";
import { PrimaryButton } from "./FlashCard";
import { GrammarSummary } from "./GrammarSummary";
import { Highlighted } from "./Highlighted";
import { NoVoiceNote, SpeakButton, useSpeech } from "./SpeakButton";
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
  const { speak, noVoice } = useSpeech();
  const items = useMemo(() => lesson?.quiz ?? [], [lesson]);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const shownAt = useRef(Date.now());
  const panelRef = useRef<HTMLDivElement>(null);

  const item = items[index];
  const answered = chosen !== null;

  const choose = useCallback(
    (i: number) => {
      if (!item || answered) return;
      setChosen(i);
      const right = i === item.q.answer;
      void record({ itemId: item.q.id, kind: "mc", result: right ? "right" : "wrong", choice: i, durationMs: Date.now() - shownAt.current });
      if (getAutoplay()) void speak(item.q.full);
      // Bring the explanation into view on short screens.
      setTimeout(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 260);
    },
    [item, answered, record, speak],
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
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pb-4">
        <motion.section
          key={q.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-card border border-hairline bg-surface p-5 shadow-card dark:shadow-none"
        >
          <p className="text-xs font-semibold text-ink-muted">{t("grammar.choose")}</p>
          <p lang="ja" className="text-jp mt-2 text-xl text-ink">
            <Sentence sentence={q.sentence} fill={answered ? q.options[q.answer] : null} right={right} />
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
            <motion.section
              ref={panelRef}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className={`rounded-card border p-5 ${right ? "border-correct/30 bg-correct-soft dark:border-correct/50 dark:bg-surface" : "border-wrong/25 bg-wrong-soft dark:border-wrong/50 dark:bg-surface"}`}
            >
              <p className={`flex items-center gap-2 font-bold ${right ? "text-correct dark:text-[#A3C8AD]" : "text-wrong dark:text-[#EE9A8C]"}`}>
                {right ? <Check size={20} aria-hidden /> : <X size={20} aria-hidden />}
                {t(right ? "grammar.right" : "grammar.wrong")}
              </p>

              <div className="mt-3 flex items-start gap-1">
                <p lang="ja" className="text-jp flex-1 text-ink">
                  <Highlighted text={q.full} part={q.options[q.answer]} className="font-semibold text-grammar dark:text-[#9DB0C6]" />
                </p>
                <SpeakButton size={18} onClick={() => void speak(q.full)} />
              </div>
              <NoVoiceNote show={noVoice} />
              <p lang="my" className="text-my text-sm text-ink">{q.translationMy}</p>
              <p lang="en" className="text-sm text-ink-muted">{q.translationEn}</p>

              <PatternNote pattern={pattern} locale={locale} />
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      <div className="pt-2 pb-[max(env(safe-area-inset-bottom),1rem)]">
        {answered ? (
          <PrimaryButton onClick={next}>
            {t(index + 1 < items.length ? "grammar.next" : "grammar.finish")}
            <ArrowRight size={20} aria-hidden />
          </PrimaryButton>
        ) : (
          <p className="py-4 text-center text-xs text-ink-muted">{t("grammar.keysHint")}</p>
        )}
      </div>
    </StudyShell>
  );
}

/** The question sentence; the blank shows as a box, filled with the answer once answered. */
function Sentence({ sentence, fill, right }: { sentence: string; fill: string | null; right: boolean }) {
  const [before, after = ""] = sentence.split(BLANK);
  return (
    <>
      {before}
      <span
        className={`mx-0.5 inline-block min-w-16 rounded-md border-b-2 px-1.5 text-center ${
          fill === null
            ? "border-terracotta bg-sand"
            : right
              ? "border-correct bg-correct-soft font-semibold text-correct dark:bg-correct/20 dark:text-[#A3C8AD]"
              : "border-wrong bg-wrong-soft font-semibold text-wrong dark:bg-wrong/15 dark:text-[#EE9A8C]"
        }`}
      >
        {fill ?? "　"}
      </span>
      {after}
    </>
  );
}

function Choice({
  label,
  n,
  state,
  disabled,
  onClick,
}: {
  label: string;
  n: number;
  state: "idle" | "right" | "wrong" | "dim";
  disabled: boolean;
  onClick: () => void;
}) {
  const styles = {
    idle: "border-hairline bg-surface text-ink hover:border-peach shadow-card dark:shadow-none",
    right: "border-correct bg-correct-soft text-correct dark:bg-correct/20 dark:text-[#A3C8AD]",
    wrong: "border-wrong bg-wrong-soft text-wrong dark:bg-wrong/15 dark:text-[#EE9A8C]",
    dim: "border-hairline bg-surface text-ink-muted opacity-60",
  }[state];
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-keyshortcuts={String(n)}
      className={`flex min-h-14 w-full items-center gap-3 rounded-choice border px-4 text-left transition-colors active:scale-[0.99] ${styles}`}
    >
      <span className="tabular grid size-7 shrink-0 place-items-center rounded-full bg-sand text-xs font-bold text-ink-muted">
        {state === "right" ? <Check size={16} className="text-correct" aria-hidden /> : state === "wrong" ? <X size={16} className="text-wrong" aria-hidden /> : n}
      </span>
      <span lang="ja" className="text-jp flex-1 text-lg">
        {label}
      </span>
    </button>
  );
}

/** Pattern, how it attaches, meaning and the explanation in the UI language. */
export function PatternNote({ pattern, locale }: { pattern: GrammarPattern; locale: string }) {
  return (
    <div className="mt-4 rounded-panel border border-hairline bg-surface p-4">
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

