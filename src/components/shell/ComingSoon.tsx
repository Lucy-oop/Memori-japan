import { SakuraMark } from "@/components/brand/SakuraMark";
import { getT } from "@/lib/i18n/server";

/** TEMPORARY stand-in for screens we haven't designed yet. */
export async function ComingSoon({ title }: { title: string }) {
  const t = await getT();
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-3 px-6 pb-32 text-center">
      <SakuraMark size={44} title="" />
      <h1 className="text-2xl font-bold text-ink">{title}</h1>
      <p className="text-ink-muted">
        {t("soon.title")} · {t("soon.body")}
      </p>
    </main>
  );
}
