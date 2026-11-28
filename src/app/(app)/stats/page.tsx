import type { Metadata } from "next";
import { ART, FramedIllustration } from "@/components/brand/Illustration";
import { getT } from "@/lib/i18n/server";

export const metadata: Metadata = { title: "Stats" };

// Placeholder until Phase C (streak heatmap, level readiness, JLPT pace).
export default async function StatsPage() {
  const t = await getT();
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-5 px-4 pt-[max(env(safe-area-inset-top),1.25rem)] pb-32">
      <h1 className="text-2xl font-bold text-ink">{t("nav.stats")}</h1>
      <section className="overflow-hidden rounded-[28px] bg-surface p-3 shadow-card dark:border dark:border-hairline dark:shadow-none">
        <FramedIllustration src={ART.statsEmpty} className="aspect-[16/9]" priority />
        <div className="px-4 pt-5 pb-4 text-center">
          <h2 className="text-xl font-bold text-ink">{t("stats.emptyTitle")}</h2>
          <p className="mx-auto mt-2 max-w-[20rem] text-ink-muted">{t("stats.emptyBody")}</p>
        </div>
      </section>
    </main>
  );
}
