// Study tab: this week's tests and the Library — everything unlocked up to
// the learner's checkpoint, searchable (sessions start from Home).
import type { Metadata } from "next";
import { Library } from "@/components/library/Library";
import { PageHeader } from "@/components/shell/PageHeader";
import { PAGE_MAIN_WIDE } from "@/components/shell/pageMain";
import { WeeklyTests } from "@/components/test/WeeklyTests";
import { AVAILABLE_LEVELS } from "@/content";
import { getT } from "@/lib/i18n/server";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Study" };

export default async function StudyPage() {
  const [t, session] = await Promise.all([getT(), getSession()]);
  if (!session) return null;
  const level = session.profile.targetLevel ?? "N3";
  const plan = session.profile.plans[level] ?? { startWeek: 1, startDay: 1 };
  const ready = AVAILABLE_LEVELS.includes(level);

  return (
    <main className={PAGE_MAIN_WIDE}>
      <PageHeader title={t("nav.study")} />
      {/* Desktop: weekly tests beside the Library. */}
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:items-start lg:gap-8">
        {ready && (
          <div className="lg:sticky lg:top-10">
            <WeeklyTests mode={session.mode} level={level} plan={plan} />
          </div>
        )}
        <Library mode={session.mode} level={level} plan={plan} />
      </div>
    </main>
  );
}
