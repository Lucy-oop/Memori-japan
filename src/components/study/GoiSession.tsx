"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import type { GoiCard } from "@/content/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { snappyTap } from "@/lib/motion";
import { ConfusableNotes } from "@/components/confusables/ConfusableNotes";
import { ArchiveButton, UndoToast } from "./Archive";
import { FlashCard, Timeline, TimelineItem } from "./FlashCard";
import { Highlighted } from "./Highlighted";
import { SessionSummary } from "./SessionSummary";
import { CenteredAudioRow, NoVoiceNote, SpeakButton, useStopSpeechOn } from "./SpeakButton";
import { StudyLoading, StudyShell, type SessionProps } from "./StudyShell";
import { useSrsSession } from "./useSrsSession";

/** Goi: Burmese meaning on the front → recall the Japanese word → reveal → rate (FSRS). */
export function GoiSession({
  mode,
  level,
  plan,
  dailyNewLimit,
  fixedIds,
  scope,
  badge,
  closeHref,
  onDone,
}: SessionProps) {
  const { t } = useLocale();
  const s = useSrsSession<GoiCard>({
    track: "goi",
    mode,
    level,
    plan,
    dailyNewLimit,
    fixedIds,
    scope,
  });
  const done = s.phase === "done" || (s.phase === "study" && !s.current);
  useEffect(() => {
    if (done && onDone)
      onDone({
        right: s.stats.reviews - s.stats.again,
        close: 0,
        wrong: s.stats.again,
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);
  const current = s.current;

  // The first-kana hint resets with every card.
  const [hint, setHint] = useState(false);
  const cardKey = current ? `${current.id}-${s.doneCount}` : "";
  useEffect(() => setHint(false), [cardKey]);
  // Never carry audio over to the next card or off the screen.
  useStopSpeechOn(cardKey);

  if (s.phase === "loading" || (done && onDone))
    return (
      <StudyLoading track="goi" level={badge ?? level} closeHref={closeHref} />
    );
  if (s.phase === "done" || !current)
    return <SessionSummary stats={s.stats} emptyBody={t("empty.goi")} />;

  const written = current.kanji ?? current.kana;

  const pos = (
    <span className="rounded-full bg-goi-soft px-3 py-1 text-xs font-bold text-goi dark:bg-goi/15">
      {t(`pos.${current.pos}`)}
    </span>
  );

  return (
    <StudyShell
      track="goi"
      level={badge ?? level}
      closeHref={closeHref}
      count={{ n: s.doneCount + 1, total: s.total }}
      progress={s.total ? s.doneCount / s.total : 0}
    >
      <FlashCard
        cardKey={cardKey}
        revealed={s.revealed}
        onReveal={() => void s.reveal()}
        onRate={(g) => void s.rate(g)}
        dueByGrade={s.dueByGrade}
        now={s.now}
        busy={s.busy}
        step={{ n: s.doneCount + 1, total: s.total }}
        illustration="/illustrations/card-goi.webp"
        front={
          /* What the learner recalls *from*. */
          <div className="flex flex-col items-center gap-3 text-center">
            {pos}
            <p
              lang="my"
              className="text-my text-[1.75rem] font-semibold text-ink"
            >
              {current.meaningMy}
            </p>
            <p lang="en" className="-mt-2 text-ink-muted">
              {current.meaningEn}
            </p>
            <motion.button
              type="button"
              whileTap={snappyTap}
              onClick={(e) => {
                e.stopPropagation();
                setHint(true);
              }}
              disabled={hint}
              className="mt-2 flex min-h-11 items-center gap-2 rounded-full bg-sand px-4 text-sm font-semibold text-ink-muted transition-colors enabled:hover:bg-hairline"
            >
              <Lightbulb size={16} aria-hidden className="text-hard" />
              {hint ? (
                <span lang="ja" className="text-jp text-lg font-bold text-ink">
                  {current.kana[0]}…
                </span>
              ) : (
                t("goi.hint")
              )}
            </motion.button>
          </div>
        }
        tag={current.week > 0 ? `W${current.week} · D${current.day}` : undefined}
        backFooter={<ArchiveButton onArchive={() => void s.archiveCurrent()} />}
        back={
          // Landscape / desktop (1024px+): the Japanese and audio on the left, meanings and example on the right.
          <div className="flex flex-col gap-5 lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-10">
            {/* The prompt, small, so the back stands alone. */}
            <div className="flex flex-col items-center gap-1.5 text-center lg:col-start-2 lg:row-start-1 lg:items-start lg:text-left">
              {pos}
              <p lang="my" className="text-my font-semibold text-ink">
                {current.meaningMy}
              </p>
              <p lang="en" className="-mt-1 text-sm text-ink-muted">
                {current.meaningEn}
              </p>
            </div>

            {/* The recalled answer is the spoken word: kana big, kanji form underneath. */}
            <div className="flex flex-col items-center lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:self-center">
              <CenteredAudioRow text={current.kana}>
                <p lang="ja" className="text-jp text-[2.5rem] leading-tight font-semibold text-ink">
                  {current.kana}
                </p>
              </CenteredAudioRow>
              {current.kanji && (
                <p
                  lang="ja"
                  className="font-serif-jp text-2xl font-semibold text-ink-muted"
                >
                  {current.kanji}
                </p>
              )}
              <NoVoiceNote />
            </div>

            {current.example.ja && (
              <div className="lg:col-start-2"><Timeline>
                <TimelineItem label={t("goi.example")}>
                  <div className="flex items-start gap-1">
                    <p lang="ja" className="text-jp flex-1 pt-0.5 text-lg text-ink">
                      <Highlighted
                        text={current.example.ja}
                        part={written}
                        className="font-semibold text-goi"
                      />
                    </p>
                    <div className="-mt-1.5 -mr-2 shrink-0">
                      <SpeakButton size={18} text={current.example.ja} />
                    </div>
                  </div>
                  <p lang="my" className="text-my text-sm text-ink">
                    {current.example.my}
                  </p>
                  <p lang="en" className="text-sm text-ink-muted">
                    {current.example.en}
                  </p>
                </TimelineItem>
              </Timeline></div>
            )}
            <ConfusableNotes itemId={current.id} className="lg:col-start-2" />
          </div>
        }
      />
      <UndoToast show={s.lastArchived !== null} onUndo={() => void s.undoArchive()} onDismiss={s.clearLastArchived} />
    </StudyShell>
  );
}
