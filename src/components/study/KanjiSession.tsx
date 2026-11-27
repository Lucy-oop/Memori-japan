"use client";

import { useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { KanjiCard } from "@/content/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { getAutoplay } from "@/lib/speech";
import { FlashCard } from "./FlashCard";
import { SessionSummary } from "./SessionSummary";
import { NoVoiceNote, SpeakButton, useSpeech } from "./SpeakButton";
import { StudyLoading, StudyShell, type SessionProps } from "./StudyShell";
import { useSrsSession } from "./useSrsSession";

export function KanjiSession({ mode, level, plan, dailyNewLimit, fixedIds, badge, closeHref, onDone }: SessionProps) {
  const { t } = useLocale();
  const { speak, noVoice } = useSpeech();
  const onReveal = useCallback((c: KanjiCard) => {
    if (getAutoplay()) void speak(c.reading);
  }, [speak]);
  const s = useSrsSession<KanjiCard>({ track: "kanji", mode, level, plan, dailyNewLimit, onReveal, fixedIds });
  const done = s.phase === "done" || (s.phase === "study" && !s.current);
  useEffect(() => {
    if (done && onDone) onDone({ right: s.stats.reviews - s.stats.again, close: 0, wrong: s.stats.again });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);
  const current = s.current;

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
      >
        <motion.h2
          layout="position"
          lang="ja"
          className="text-center font-serif-jp text-[3.5rem] leading-tight font-semibold tracking-wide text-ink"
        >
          {current.compound}
        </motion.h2>

        <AnimatePresence>
          {s.revealed && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="mt-4 flex flex-col gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-center gap-2">
                <p lang="ja" className="text-jp text-2xl text-ink">
                  {current.reading}
                </p>
                <SpeakButton onClick={() => void speak(current.reading)} />
              </div>
              <NoVoiceNote show={noVoice} />

              <div className="text-center">
                <p lang="my" className="text-my text-lg font-semibold text-ink">
                  {current.meaningMy}
                </p>
                <p lang="en" className="text-ink-muted">
                  {current.meaningEn}
                </p>
              </div>

              <section className="rounded-panel border border-hairline bg-washi/60 p-3">
                <p className="mb-2 text-xs font-semibold text-ink-muted">{t("kanji.parts")}</p>
                <ul className="flex flex-col gap-2.5">
                  {current.parts.map((p, i) => (
                    <li key={`${p.char}-${i}`} className="flex items-start gap-3">
                      <span lang="ja" className="w-10 shrink-0 text-center font-serif-jp text-3xl leading-none font-semibold text-kanji">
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
                    </li>
                  ))}
                </ul>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </FlashCard>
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
