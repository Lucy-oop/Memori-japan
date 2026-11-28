// TEMPORARY Me page: just enough settings to live with until we design it.
import Link from "next/link";
import { LogOut } from "lucide-react";
import { signOut } from "@/app/actions";
import { ArchivedList } from "@/components/settings/ArchivedList";
import { LevelSwitcher } from "@/components/settings/LevelSwitcher";
import { LocaleSwitch, MotionSwitch, ThemeSwitch } from "@/components/settings/PreferenceSwitches";
import { AVAILABLE_LEVELS } from "@/content";
import { getT } from "@/lib/i18n/server";
import { trackCheckpoint } from "@/lib/profile";
import { getSession } from "@/lib/session";

export default async function MePage() {
  const [t, session] = await Promise.all([getT(), getSession()]);
  if (!session) return null;
  const { profile } = session;

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-5 px-4 pt-[max(env(safe-area-inset-top),1.25rem)] pb-32">
      <h1 className="text-2xl font-bold text-ink">{t("nav.me")}</h1>

      <section className="rounded-card border border-hairline bg-surface p-5 shadow-card dark:shadow-none">
        <p className="text-sm font-semibold text-ink-muted">{t("me.plan")}</p>
        <p className="mt-2 font-serif-jp text-3xl font-semibold">{profile.targetLevel}</p>
        <p className="tabular text-ink">
          {(() => {
            const plan = profile.targetLevel ? profile.plans[profile.targetLevel] : undefined;
            const cp = plan ? trackCheckpoint(plan, "goi") : { week: profile.startWeek, day: profile.startDay };
            return t("plan.weekDay", { w: cp.week, d: cp.day });
          })()}
        </p>
        <p className="tabular text-ink">{t("home.dailyLimit", { n: profile.dailyNewLimit })}</p>
        {session.mode === "supabase" && session.email && (
          <p className="mt-2 text-sm text-ink-muted">{session.email}</p>
        )}
        {session.mode === "demo" && <p className="mt-2 text-sm text-ink-muted">{t("home.demoBadge")}</p>}
      </section>

      <section className="flex flex-col gap-3 rounded-card border border-hairline bg-surface p-5 shadow-card dark:shadow-none">
        <p className="text-sm font-semibold text-ink-muted">{t("me.level")}</p>
        <LevelSwitcher active={profile.targetLevel} plans={profile.plans} available={AVAILABLE_LEVELS} />
      </section>

      <section className="flex flex-col items-start gap-3 rounded-card border border-hairline bg-surface p-5 shadow-card dark:shadow-none">
        <p className="text-sm font-semibold text-ink-muted">{t("settings.language")}</p>
        <LocaleSwitch />
        <p className="mt-2 text-sm font-semibold text-ink-muted">{t("settings.theme")}</p>
        <ThemeSwitch />
        <p className="mt-2 text-sm font-semibold text-ink-muted">{t("settings.motion")}</p>
        <MotionSwitch />
        <p className="-mt-1 text-xs text-ink-muted">{t("settings.motionHint")}</p>
      </section>

      <ArchivedList mode={session.mode} />

      <form action={signOut}>
        <button
          type="submit"
          className="flex min-h-12 items-center gap-2 rounded-full bg-sand px-5 font-semibold text-ink"
        >
          <LogOut size={18} aria-hidden />
          {t("home.signOut")}
        </button>
      </form>

      <Link href="/styleguide" className="text-sm text-ink-muted underline underline-offset-4">
        Styleguide
      </Link>
    </main>
  );
}
