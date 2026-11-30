import type { Metadata } from "next";
import { BackHeader } from "@/components/shell/PageHeader";
import { PAGE_MAIN } from "@/components/shell/pageMain";
import { StatsView } from "@/components/stats/StatsView";
import { getT } from "@/lib/i18n/server";
import { getExamSession, getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Progress" };

/** /progress (from Home): JLPT countdown + pace, streak heatmap, this week, level readiness. */
export default async function ProgressPage() {
  const [t, session, savedExam] = await Promise.all([getT(), getSession(), getExamSession()]);
  if (!session) return null;
  const level = session.profile.targetLevel ?? "N3";
  return (
    <main className={`${PAGE_MAIN} pb-[calc(3rem+env(safe-area-inset-bottom))] md:max-w-3xl`}>
      <BackHeader title={t("progress.title")} />
      <StatsView mode={session.mode} level={level} plan={session.profile.plans[level] ?? null} savedExam={savedExam} />
    </main>
  );
}
