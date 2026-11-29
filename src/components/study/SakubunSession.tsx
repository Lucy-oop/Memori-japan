"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, EyeOff, Lightbulb, PencilLine } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { MessageKey } from "@/lib/i18n/dictionary";
import type { GrammarResult } from "@/lib/grammar/progress";
import { snappyTap, softSpring } from "@/lib/motion";
import { PrimaryButton } from "./FlashCard";
import { NoteCard, PatternNote } from "./GrammarQuiz";
import { GrammarSummary } from "./GrammarSummary";
import { FuriganaToggle, RubyText, useFurigana, useFuriganaToggle } from "./RubyText";
import { ConfusableNotes } from "@/components/confusables/ConfusableNotes";
import { NoVoiceNote, SpeakButton, useStopSpeechOn } from "./SpeakButton";
import { StudyLoading, StudyShell, type SessionProps } from "./StudyShell";
import { useGrammarLesson } from "./useGrammarLesson";

const HIDE_EN_KEY = "memori-sakubun-hide-en";

const GRADES: {
  result: GrammarResult;
  label: MessageKey;
  className: string;
}[] = [
  {
    result: "wrong",
    label: "sakubun.missed",
    className:
      "bg-wrong-soft text-wrong border-wrong/25 dark:bg-wrong/15 dark:text-[#EE9A8C] dark:border-wrong/50",
  },
  {
    result: "close",
    label: "sakubun.close",
    className:
      "bg-hard-soft text-hard border-hard/25 dark:bg-hard/15 dark:text-[#E3B57E] dark:border-hard/50",
  },
  {
    result: "right",
    label: "sakubun.got",
    className:
      "bg-correct-soft text-correct border-correct/25 dark:bg-correct/20 dark:text-[#A3C8AD] dark:border-correct/60",
  },
];

/**
 * 作文: a Burmese sentence → the learner writes the Japanese on paper or in
 * their head (no typing) → Show answer → grade yourself Missed / Close / Got it.
 */
export function SakubunSession(props: SessionProps) {
  const { badge, closeHref, onDone } = props;
  const { t, locale } = useLocale();
  const furi = useFurigana();
  const [showFuri, toggleFuri] = useFuriganaToggle("daily");
  const { items: lesson, record, tally } = useGrammarLesson(props);
  const items = useMemo(() => lesson?.sakubun ?? [], [lesson]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [hints, setHints] = useState(false);
  const [hideEn, setHideEn] = useState(false);
  const [busy, setBusy] = useState(false);
  const shownAt = useRef(Date.now());

  useEffect(() => {
    try {
      setHideEn(localStorage.getItem(HIDE_EN_KEY) === "1");
    } catch {
      // Storage blocked: English stays visible.
    }
  }, []);

  const toggleEn = () => {
    setHideEn((h) => {
      try {
        localStorage.setItem(HIDE_EN_KEY, h ? "0" : "1");
      } catch {
        // Not remembered; fine.
      }
      return !h;
    });
  };

  const item = items[index];
  // Never carry audio over to the next sentence or off the screen.
  useStopSpeechOn(item?.s.id);

  const reveal = useCallback(() => {
    if (!item || revealed) return;
    setRevealed(true);
  }, [item, revealed]);

  const grade = useCallback(
    async (result: GrammarResult) => {
      if (!item || !revealed || busy) return;
      setBusy(true);
      await record({
        itemId: item.s.id,
        kind: "sakubun",
        result,
        choice: null,
        durationMs: Date.now() - shownAt.current,
      });
      setRevealed(false);
      setHints(false);
      setIndex((n) => n + 1);
      shownAt.current = Date.now();
      setBusy(false);
    },
    [item, revealed, busy, record],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!revealed && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        reveal();
      } else if (revealed && ["1", "2", "3"].includes(e.key)) {
        void grade(GRADES[Number(e.key) - 1].result);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [revealed, reveal, grade]);

  const finished = lesson !== null && !item;
  useEffect(() => {
    if (finished && onDone) onDone(tally);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  if (!lesson || (finished && onDone))
    return (
      <StudyLoading
        track="sakubun"
        level={badge ?? props.level}
        closeHref={closeHref}
      />
    );
  if (!item)
    return <GrammarSummary kind="sakubun" tally={tally} total={items.length} />;

  const { pattern, s } = item;

  return (
    <StudyShell
      track="sakubun"
      level={badge ?? props.level}
      closeHref={closeHref}
      count={{ n: index + 1, total: items.length }}
      progress={index / items.length}
      headerExtra={<FuriganaToggle on={showFuri} onToggle={toggleFuri} />}
    >
      <div className="scrollbar-none -mx-1.5 flex min-h-0 flex-1 flex-col gap-3 overflow-x-hidden overflow-y-auto px-1.5 pt-0.5 pb-4">
        <motion.section
          key={s.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-[28px] bg-surface p-5 shadow-card dark:border dark:border-hairline dark:shadow-none"
        >
          <p className="flex items-center gap-2 text-xs font-semibold text-ink-muted">
            <PencilLine size={14} aria-hidden />
            {t("sakubun.prompt")}
          </p>
          <p
            lang="my"
            className="text-my mt-3 text-[1.35rem] font-semibold text-ink"
          >
            {s.my}
          </p>
          <div className="mt-1 flex items-start gap-2">
            <p
              lang="en"
              className={`flex-1 text-sm text-ink-muted ${hideEn ? "select-none blur-sm" : ""}`}
              aria-hidden={hideEn}
            >
              {s.en}
            </p>
            <button
              type="button"
              onClick={toggleEn}
              aria-label={t(hideEn ? "sakubun.showEn" : "sakubun.hideEn")}
              aria-pressed={hideEn}
              className="-mt-2.5 -mr-2 grid size-10 shrink-0 place-items-center rounded-full text-ink-muted hover:bg-sand"
            >
              {hideEn ? (
                <Eye size={18} aria-hidden />
              ) : (
                <EyeOff size={18} aria-hidden />
              )}
            </button>
          </div>

          {s.hints.length > 0 &&
            (hints || revealed ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {s.hints.map((h) => (
                  <li
                    key={h.ja}
                    className="rounded-full border border-hairline bg-washi px-3 py-1 text-sm"
                  >
                    <span lang="ja" className="text-jp text-ink">
                      {h.ja}
                    </span>
                    {h.reading !== h.ja && (
                      <span
                        lang="ja"
                        className="text-jp ml-1.5 text-xs text-ink-muted"
                      >
                        {h.reading}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <button
                type="button"
                onClick={() => setHints(true)}
                className="mt-3 flex min-h-10 items-center gap-2 rounded-full border border-hairline bg-washi px-4 text-sm font-semibold text-ink-muted hover:border-peach"
              >
                <Lightbulb size={16} className="text-hard" aria-hidden />
                {t("sakubun.hints", { n: s.hints.length })}
              </button>
            ))}

          {!revealed && (
            <p className="mt-4 text-xs text-ink-muted">{t("sakubun.paper")}</p>
          )}
        </motion.section>

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={softSpring}
              className="overflow-hidden"
            >
              <NoteCard tone="plain">
                <p className="text-xs font-semibold text-ink-muted">
                  {t("sakubun.model")}
                </p>
                <div className="mt-1 flex items-start gap-1">
                  <p lang="ja" className={`text-jp flex-1 text-xl text-ink ${showFuri ? "leading-[2.3]" : ""}`}>
                    <RubyText
                      markup={furi.get(s.id)}
                      text={s.answer}
                      show={showFuri}
                      highlight={s.highlight}
                      highlightClass="font-semibold text-grammar underline decoration-grammar/40 decoration-2 underline-offset-4 dark:text-[#9DB0C6]"
                    />
                  </p>
                  <SpeakButton text={s.answer} />
                </div>
                <NoVoiceNote />

                {s.alternatives.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs font-semibold text-ink-muted">
                      {t("sakubun.alsoRight")}
                    </p>
                    <ul className="mt-1 flex flex-col gap-1">
                      {s.alternatives.map((a) => (
                        <li
                          key={a}
                          lang="ja"
                          className="text-jp text-sm text-ink"
                        >
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <PatternNote pattern={pattern} locale={locale} />
                <ConfusableNotes itemId={pattern.id} className="mt-3" />
              </NoteCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="pt-2 pb-[max(env(safe-area-inset-bottom),1rem)]">
        {revealed ? (
          <>
            <div className="grid grid-cols-3 gap-2">
              {GRADES.map((g, i) => (
                <motion.button
                  key={g.result}
                  type="button"
                  disabled={busy}
                  onClick={() => void grade(g.result)}
                  aria-keyshortcuts={String(i + 1)}
                  whileTap={snappyTap}
                  className={`flex min-h-14 items-center justify-center rounded-full border px-2 text-sm font-bold disabled:opacity-60 ${g.className}`}
                >
                  {t(g.label)}
                </motion.button>
              ))}
            </div>
            <p className="mt-2 text-center text-xs text-ink-muted">
              {t("sakubun.gradeHint")}
            </p>
          </>
        ) : (
          <PrimaryButton onClick={reveal}>
            {t("study.showAnswer")}
          </PrimaryButton>
        )}
      </div>
    </StudyShell>
  );
}
