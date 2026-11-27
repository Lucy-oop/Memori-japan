import type { Metadata } from "next";
import { SakuraMark } from "@/components/brand/SakuraMark";
import { LoginSheet } from "@/components/auth/LoginSheet";
import { MountainHero } from "@/components/illustrations/MountainHero";
import { LocaleSwitch } from "@/components/settings/PreferenceSwitches";
import { getT } from "@/lib/i18n/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const t = await getT();
  const { error } = await searchParams;

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-washi">
      {/* Sky gradient behind everything; scenery sits below the text in normal flow,
          so a longer (e.g. two-line Burmese) tagline pushes it down instead of overlapping. */}
      <div className="relative flex flex-1 flex-col bg-linear-to-b from-(--ill-sky-top) to-(--ill-sky-bottom)">
        <div className="relative flex justify-end px-4 pt-[max(env(safe-area-inset-top),1rem)]">
          <LocaleSwitch />
        </div>

        <div className="relative mx-auto mt-[4dvh] flex w-full max-w-md flex-col items-center px-6 text-center">
          <SakuraMark size={56} title="" />
          <h1 lang="en" className="mt-3 font-serif-jp text-[2.75rem] leading-none font-semibold tracking-tight text-ink">
            Memori
          </h1>
          <p className="mt-3 max-w-[20rem] text-[15px] text-balance text-ink-muted">{t("app.tagline")}</p>
        </div>

        <div className="relative mt-auto h-[clamp(150px,26dvh,300px)] shrink-0">
          <MountainHero className="absolute inset-0 h-full w-full" />
        </div>
      </div>

      <LoginSheet configured={isSupabaseConfigured} initialError={error ? "error.auth" : undefined} />
    </main>
  );
}
