// TEMPORARY Study tab: the per-level Kanji decks the user asked for, as a
// plain list. The full Study screen (all tracks, weeks/days) is designed later.
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PAGE_MAIN, PageHeader } from "@/components/shell/PageHeader";
import { WeeklyTests } from "@/components/test/WeeklyTests";
import { AVAILABLE_LEVELS, loadLevel } from "@/content";
import { getT } from "@/lib/i18n/server";
import { JLPT_LEVELS } from "@/lib/profile";
import { getSession } from "@/lib/session";

export default async function StudyPage() {
  const [t, session] = await Promise.all([getT(), getSession()]);
  if (!session) return null;
  const counts = Object.fromEntries(
    await Promise.all(JLPT_LEVELS.map(async (l) => [l, (await loadLevel(l)).kanji.length] as const)),
  );

  return (
    <main className={PAGE_MAIN}>
      <PageHeader title={t("nav.study")} />

      {(() => {
        const level = session.profile.targetLevel ?? "N3";
        const plan = session.profile.plans[level];
        return plan && AVAILABLE_LEVELS.includes(level) ? <WeeklyTests mode={session.mode} level={level} plan={plan} /> : null;
      })()}

      <section className="flex flex-col gap-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-ink-muted">
          <span lang="ja" className="font-serif-jp text-lg text-kanji">漢</span>
          {t("study.decks")}
        </h2>
        {JLPT_LEVELS.map((level) => {
          const ready = AVAILABLE_LEVELS.includes(level);
          const inner = (
            <>
              <span className="grid size-12 place-items-center rounded-choice bg-kanji-soft font-serif-jp text-xl font-semibold text-kanji dark:bg-sand">
                {level}
              </span>
              <span className="flex-1">
                <span className="block font-bold text-ink">
                  {level} {t("track.kanji")}
                </span>
                <span className="tabular text-sm text-ink-muted">
                  {ready ? t("study.deckCount", { n: counts[level] }) : t("me.comingSoon")}
                </span>
              </span>
              {ready && <ChevronRight size={20} className="text-ink-muted" aria-hidden />}
            </>
          );
          return ready ? (
            <Link
              key={level}
              href={`/study/kanji?level=${level}`}
              className="flex items-center gap-3 rounded-panel border border-hairline bg-surface p-3 shadow-card transition-colors hover:border-peach dark:shadow-none"
            >
              {inner}
            </Link>
          ) : (
            <div key={level} aria-disabled className="flex items-center gap-3 rounded-panel border border-dashed border-hairline p-3 opacity-60">
              {inner}
            </div>
          );
        })}
      </section>
    </main>
  );
}
