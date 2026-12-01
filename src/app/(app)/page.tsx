import Link from "next/link";
import { ChartLine, Settings } from "lucide-react";
import { AVAILABLE_LEVELS, loadLevel } from "@/content";
import { Wordmark } from "@/components/brand/SakuraMark";
import { TodayPanel } from "@/components/home/TodayPanel";
import { SyncBadge } from "@/components/shell/SyncBadge";
import { gymPools, lessonStatus } from "@/lib/gym";
import { getT } from "@/lib/i18n/server";
import { trackCheckpoint } from "@/lib/profile";
import { getSession } from "@/lib/session";

export default async function HomePage() {
  const [t, session] = await Promise.all([getT(), getSession()]);
  if (!session) return null;
  const { profile } = session;
  const level = profile.targetLevel ?? "N3";
  const plan = profile.plans[level] ?? { startWeek: profile.startWeek, startDay: profile.startDay };

  // Server first paint: the checkpoint lesson with no progress. TodayPanel then
  // loads the learner's progress in the browser (demo storage or Supabase).
  const pools = gymPools(await Promise.all(AVAILABLE_LEVELS.map((l) => loadLevel(l))));
  const unseen = () => ({ seen: false, due: false, weak: false, lastSeen: null });
  const initial = lessonStatus({
    level,
    checkpoints: {
      kanji: trackCheckpoint(plan, "kanji"),
      goi: trackCheckpoint(plan, "goi"),
      grammar: trackCheckpoint(plan, "grammar"),
    },
    pools,
    signals: { kanji: unseen, goi: unseen, grammar: unseen },
  });

  // Only a name the learner chose; never an email handle like "tomon5609".
  const name = profile.displayName?.trim() ?? "";

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-5 px-4 pt-[max(env(safe-area-inset-top),1.25rem)] pb-[calc(9rem+env(safe-area-inset-bottom))]">
      <header className="flex items-center justify-between">
        <Wordmark />
        <div className="flex items-center gap-0.5">
          <SyncBadge />
          {session.mode === "demo" && (
            <span className="rounded-full bg-sand px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-ink-muted">
              {t("home.demoBadge")}
            </span>
          )}
          {/* Progress and Settings live here, not in the tab bar. */}
          <Link
            href="/progress"
            aria-label={t("home.openProgress")}
            className="flex size-11 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-sand hover:text-ink"
          >
            <ChartLine size={22} aria-hidden />
          </Link>
          <Link
            href="/me"
            aria-label={t("home.settings")}
            className="flex size-11 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-sand hover:text-ink"
          >
            <Settings size={22} aria-hidden />
          </Link>
        </div>
      </header>

      <TodayPanel
        mode={session.mode}
        level={level}
        plan={plan}
        dailyNewLimit={profile.dailyNewLimit}
        initial={initial}
        name={name}
      />
    </main>
  );
}
