import type { Metadata } from "next";
import { PAGE_MAIN, PageHeader } from "@/components/shell/PageHeader";
import { StatsView } from "@/components/stats/StatsView";
import { getT } from "@/lib/i18n/server";
import { getExamSession, getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Stats" };

/** Streak heatmap, this week, level readiness and the JLPT countdown with a pace check. */
export default async function StatsPage() {
  const [t, session, savedExam] = await Promise.all([getT(), getSession(), getExamSession()]);
  if (!session) return null;
  const level = session.profile.targetLevel ?? "N3";
  return (
    <main className={`${PAGE_MAIN} md:max-w-3xl`}>
      <PageHeader title={t("nav.stats")} />
      <StatsView mode={session.mode} level={level} plan={session.profile.plans[level] ?? null} savedExam={savedExam} />
    </main>
  );
}
