// TEMPORARY home placeholder — proves sign-in → onboarding → app works.
// Replaced when we design the real home screen.
import Link from "next/link";
import { LogOut } from "lucide-react";
import { signOut } from "@/app/actions";
import { Wordmark } from "@/components/brand/SakuraMark";
import { getT } from "@/lib/i18n/server";
import { getSession } from "@/lib/session";

export default async function HomePlaceholder() {
  const [t, session] = await Promise.all([getT(), getSession()]);
  if (!session) return null;
  const { profile } = session;

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-6 px-4 py-10">
      <header className="flex items-center justify-between">
        <Wordmark />
        {session.mode === "demo" && (
          <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink-muted">
            {t("home.demoBadge")}
          </span>
        )}
      </header>

      <section className="rounded-card border border-hairline bg-surface p-6 shadow-card dark:shadow-none">
        <p className="text-ink-muted">{t("home.placeholder")}</p>
        <p className="mt-3 font-serif-jp text-4xl font-semibold">{profile.targetLevel}</p>
        <p className="tabular mt-2 text-ink">
          {t("plan.weekDay", { w: profile.startWeek, d: profile.startDay })}
        </p>
        <p className="tabular text-ink">{t("home.dailyLimit", { n: profile.dailyNewLimit })}</p>
        {session.mode === "supabase" && session.email && (
          <p className="mt-3 text-sm text-ink-muted">{session.email}</p>
        )}
      </section>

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
