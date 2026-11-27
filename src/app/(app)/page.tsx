import Link from "next/link";
import { Settings } from "lucide-react";
import { loadLevel } from "@/content";
import { Wordmark } from "@/components/brand/SakuraMark";
import { Greeting } from "@/components/home/Greeting";
import { TodayPanel } from "@/components/home/TodayPanel";
import { getT } from "@/lib/i18n/server";
import { computeToday } from "@/lib/plan";
import { EMPTY_SNAPSHOT } from "@/lib/progress/types";
import { getSession } from "@/lib/session";

export default async function HomePage() {
  const [t, session] = await Promise.all([getT(), getSession()]);
  if (!session) return null;
  const { profile } = session;
  const level = profile.targetLevel ?? "N3";
  const plan = profile.plans[level] ?? { startWeek: profile.startWeek, startDay: profile.startDay };

  // Server first paint: the plan with no progress. TodayPanel then loads the
  // learner's progress in the browser (demo storage or Supabase).
  const initial = computeToday({
    content: await loadLevel(level),
    plan,
    dailyNewLimit: profile.dailyNewLimit,
    kanji: EMPTY_SNAPSHOT,
    goi: EMPTY_SNAPSHOT,
    now: new Date(),
  });

  const name =
    profile.displayName ?? (session.mode === "supabase" ? session.email?.split("@")[0] : null) ?? "";

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-5 px-4 pt-[max(env(safe-area-inset-top),1.25rem)] pb-32">
      <header className="flex items-center justify-between">
        <Wordmark />
        <div className="flex items-center gap-2">
          {session.mode === "demo" && (
            <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink-muted">
              {t("home.demoBadge")}
            </span>
          )}
          {/* Settings left the nav when Stats took its slot; this is its way in. */}
          <Link
            href="/me"
            aria-label={t("home.settings")}
            className="flex size-11 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-sand hover:text-ink"
          >
            <Settings size={22} aria-hidden />
          </Link>
        </div>
      </header>

      <Greeting name={name} />

      <TodayPanel
        mode={session.mode}
        level={level}
        plan={plan}
        dailyNewLimit={profile.dailyNewLimit}
        initial={initial}
      />
    </main>
  );
}
