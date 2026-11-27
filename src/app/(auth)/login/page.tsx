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
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-washi md:items-center md:justify-center md:bg-sand md:px-6 md:py-10">
      {/* Phone: edge to edge. md+: one framed card, so the scenery never stretches across a wide monitor. */}
      <div className="flex w-full flex-1 flex-col md:max-w-md md:flex-none md:overflow-hidden md:rounded-card md:border md:border-hairline md:bg-washi md:shadow-card">
        {/* Sky gradient behind everything; scenery sits below the text in normal flow,
          so a longer (e.g. two-line Burmese) tagline pushes it down instead of overlapping. */}
        <div className="relative flex flex-1 flex-col bg-linear-to-b from-(--ill-sky-top) to-(--ill-sky-bottom)">
          <div className="relative flex justify-end px-4 pt-[max(env(safe-area-inset-top),1rem)]">
            <LocaleSwitch />
          </div>

          <div className="relative mx-auto mt-[4dvh] mb-6 flex w-full max-w-md flex-col items-center px-6 text-center md:mb-10">
            <SakuraMark size={56} title="" />
            <h1
              lang="en"
              className="mt-3 font-serif-jp text-[2.75rem] leading-none font-semibold tracking-tight text-ink"
            >
              Memori
            </h1>
            <p className="mt-3 max-w-[20rem] text-[15px] text-balance text-ink-muted">
              {t("app.tagline")}
            </p>
          </div>

          {/* Height follows width (the scenery's own 390:240 ratio), so nothing is cropped;
            the dvh cap only trims empty sky above the sun on very short phones. */}
          <div className="relative mt-auto aspect-390/240 max-h-[34dvh] w-full shrink-0 md:max-h-none">
            <MountainHero className="absolute inset-0 h-full w-full" />
          </div>
        </div>

        <LoginSheet
          configured={isSupabaseConfigured}
          initialError={error ? "error.auth" : undefined}
        />
      </div>
    </main>
  );
}
