"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SakuraFall } from "@/components/illustrations/SakuraFall";
import { CardIllustration } from "@/components/study/CardIllustration";
import { GoiSession } from "@/components/study/GoiSession";
import { GrammarQuiz } from "@/components/study/GrammarQuiz";
import { KanjiSession } from "@/components/study/KanjiSession";
import { SakubunSession } from "@/components/study/SakubunSession";
import { StudyLoading, type SessionProps } from "@/components/study/StudyShell";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { softSpring } from "@/lib/motion";
import { levelsOf } from "@/content/levels";
import { buildMistakes, loadAllContentWithMine, practiceGroups, type MistakeTrack, type PracticeKind } from "@/lib/mistakesList";
import { archiveKey, getArchiveStore } from "@/lib/progress/archiveStore";
import { getGrammarStore } from "@/lib/progress/grammarStore";
import { getProgressStore } from "@/lib/progress/store";

type Tally = { right: number; close: number; wrong: number };

const SESSIONS: Record<PracticeKind, (p: SessionProps) => React.ReactNode> = {
  kanji: (p) => <KanjiSession {...p} />,
  goi: (p) => <GoiSession {...p} />,
  mc: (p) => <GrammarQuiz {...p} />,
  sakubun: (p) => <SakubunSession {...p} />,
};

/**
 * Practise the mistakes of one track (or all): Kanji → Goi → Quiz → 作文, each
 * as its normal session over exactly those items. Items that already moved
 * today are skipped unless `includeToday`.
 */
export function MistakesPractice({
  track,
  includeToday,
  only,
  ...base
}: Omit<SessionProps, "fixedIds" | "onDone" | "badge" | "closeHref"> & {
  track: "all" | MistakeTrack;
  includeToday: boolean;
  /** Just these item ids (e.g. a Day 7 test's misses). */
  only?: string[];
}) {
  const { t } = useLocale();
  const [groups, setGroups] = useState<{ kind: PracticeKind; ids: string[] }[] | null>(null);
  const [step, setStep] = useState(0);
  const [tally, setTally] = useState<Tally>({ right: 0, close: 0, wrong: 0 });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const progress = getProgressStore(base.mode);
      const [kanji, goi, grammar, archivedList] = await Promise.all([
        progress.load("kanji"),
        progress.load("goi"),
        getGrammarStore(base.mode).load(),
        getArchiveStore(base.mode).list(),
      ]);
      // Only the levels the learner has actually practised (never a pack they don't need).
      const contents = await loadAllContentWithMine(base.mode, levelsOf([...Object.keys(kanji.states), ...Object.keys(goi.states), ...Object.keys(grammar)]));
      if (cancelled) return;
      const entries = buildMistakes({ contents, kanji, goi, grammar, now: new Date(), archived: new Set(archivedList.map((a) => archiveKey(a.track, a.cardId))) }).filter(
        (e) => (track === "all" || e.track === track) && (includeToday || e.ready) && (!only || only.includes(e.id)),
      );
      setGroups(practiceGroups(entries));
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `only` comes from the URL; the page remounts on change.
  }, [base.mode, track, includeToday]);

  const onDone = useCallback((r: Tally) => {
    setTally((t) => ({ right: t.right + r.right, close: t.close + r.close, wrong: t.wrong + r.wrong }));
    setStep((s) => s + 1);
  }, []);

  if (!groups) return <StudyLoading track="grammar" level={t("nav.mistakes")} closeHref="/mistakes" />;

  const group = groups[step];
  if (group) {
    return (
      <div key={`${group.kind}-${step}`} className="contents">
        {SESSIONS[group.kind]({ ...base, fixedIds: group.ids, badge: t("nav.mistakes"), closeHref: "/mistakes", onDone })}
      </div>
    );
  }

  const total = tally.right + tally.close + tally.wrong;
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center md:max-w-xl gap-3 px-4 py-8">
      {tally.right > 0 && <SakuraFall />}
      <motion.section
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={softSpring}
        className="relative overflow-hidden rounded-[28px] bg-surface shadow-card dark:border dark:border-hairline dark:shadow-none"
      >
        <div className="relative h-48">
          <CardIllustration src="/illustrations/card-summary.webp" className="h-48" position="50% 45%" fade="to bottom" />
        </div>
        <div className="relative px-6 pb-6 text-center">
          <h1 className="text-2xl font-bold text-ink">{t(total === 0 ? "mistakes.nothingReady" : "mistakes.doneTitle")}</h1>
          {total > 0 && (
            <>
              <p className="tabular mt-4 text-5xl font-bold text-ink">
                {tally.right}
                <span className="text-2xl text-ink-muted"> / {total}</span>
              </p>
              <p className="mt-1 text-ink-muted">{t("grammar.score")}</p>
            </>
          )}
          <p className="mt-3 text-sm text-ink-muted">{t("mistakes.doneBody")}</p>
        </div>
      </motion.section>
      <Link
        href="/mistakes"
        className="flex min-h-14 items-center justify-center rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark dark:shadow-none"
      >
        {t("mistakes.back")}
      </Link>
    </main>
  );
}
