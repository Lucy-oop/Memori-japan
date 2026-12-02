"use client";

import { useEffect } from "react";
import type { KanjiCard } from "@/content/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { ConfusableNotes } from "@/components/confusables/ConfusableNotes";
import { ArchiveButton, UndoToast } from "./Archive";
import { FlashCard, Timeline, TimelineItem } from "./FlashCard";
import { SessionSummary } from "./SessionSummary";
import { CenteredAudioRow, NoVoiceNote, useStopSpeechOn } from "./SpeakButton";
import { StudyLoading, StudyShell, type SessionProps } from "./StudyShell";
import { useSrsSession } from "./useSrsSession";

export function KanjiSession({ mode, level, plan, dailyNewLimit, fixedIds, scope, badge, closeHref, onDone }: SessionProps) {
  const { t } = useLocale();
  const s = useSrsSession<KanjiCard>({ track: "kanji", mode, level, plan, dailyNewLimit, fixedIds, scope });
  const done = s.phase === "done" || (s.phase === "study" && !s.current);
  useEffect(() => {
    if (done && onDone) onDone({ right: s.stats.reviews - s.stats.again, close: 0, wrong: s.stats.again });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);
  const current = s.current;
  // Never carry audio over to the next card or off the screen.
  useStopSpeechOn(current ? `${current.id}-${s.doneCount}` : null);

  if (s.phase === "loading" || (done && onDone)) return <StudyLoading track="kanji" level={badge ?? level} closeHref={closeHref} />;
  if (s.phase === "done" || !current) return <SessionSummary stats={s.stats} emptyBody={t("empty.kanji")} />;

  return (
    <StudyShell track="kanji" level={badge ?? level} closeHref={closeHref} count={{ n: s.doneCount + 1, total: s.total }} progress={s.total ? s.doneCount / s.total : 0}>
      <FlashCard
        cardKey={`${current.id}-${s.doneCount}`}
        revealed={s.revealed}
        onReveal={() => void s.reveal()}
        onRate={(g) => void s.rate(g)}
        dueByGrade={s.dueByGrade}
        now={s.now}
        busy={s.busy}
        step={{ n: s.doneCount + 1, total: s.total }}
        front={
          <h2 lang="ja" className="text-center font-serif-jp text-[3.5rem] leading-tight font-semibold tracking-wide text-ink">
            {current.compound}
          </h2>
        }
        tag={`W${current.week} · D${current.day}`}
        backFooter={<ArchiveButton onArchive={() => void s.archiveCurrent()} />}
        back={
          // Landscape / desktop (1024px+): the word and audio on the left, the breakdown on the right.
          <div className="flex flex-col gap-5 lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-10">
            <div className="flex flex-col items-center text-center lg:sticky lg:top-0 lg:row-span-2 lg:self-center">
              <h2 lang="ja" className="font-serif-jp text-[3rem] leading-tight font-semibold tracking-wide text-ink">
                {current.compound}
              </h2>
              <CenteredAudioRow text={current.reading}>
                <p lang="ja" className="text-jp text-2xl text-ink">
                  {current.reading}
                </p>
              </CenteredAudioRow>
              <NoVoiceNote />
              <p lang="my" className="text-my mt-1 text-lg font-semibold text-ink">
                {current.meaningMy}
              </p>
              <p lang="en" className="text-ink-muted">
                {current.meaningEn}
              </p>
            </div>

            <section className="lg:col-start-2">
              <p className="mb-3 text-xs font-semibold text-ink-muted">{t("kanji.parts")}</p>
              <Timeline>
                {current.parts.map((p, i) => (
                  <TimelineItem key={`${p.char}-${i}`}>
                    <div className="flex items-start gap-3">
                      <span lang="ja" className="w-9 shrink-0 font-serif-jp text-3xl leading-none font-semibold text-kanji">
                        {p.char}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm text-ink">
                          <span lang="my" className="text-my">{p.meaningMy}</span>
                          <span className="text-ink-muted"> · {p.meaningEn}</span>
                        </p>
                        <p lang="ja" className="text-jp text-xs text-ink-muted">
                          {p.on.length > 0 && (
                            <span className="mr-3">
                              <span className="mr-1 rounded bg-sand px-1">音</span>
                              {p.on.join("・")}
                            </span>
                          )}
                          {p.kun.length > 0 && (
                            <span>
                              <span className="mr-1 rounded bg-sand px-1">訓</span>
                              {p.kun.map((k, j) => (
                                <Kun key={k} value={k} last={j === p.kun.length - 1} />
                              ))}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </TimelineItem>
                ))}
              </Timeline>
            </section>
            <ConfusableNotes itemId={current.id} className="lg:col-start-2" />
          </div>
        }
      />
      <UndoToast show={s.lastArchived !== null} onUndo={() => void s.undoArchive()} onDismiss={s.clearLastArchived} />
    </StudyShell>
  );
}

/** Kun'yomi with the okurigana (after "・") shown lighter. */
function Kun({ value, last }: { value: string; last: boolean }) {
  const [stem, okurigana] = value.split("・");
  return (
    <span>
      {stem}
      {okurigana && <span className="opacity-60">{okurigana}</span>}
      {!last && "、"}
    </span>
  );
}
