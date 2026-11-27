import Link from "next/link";
import { ArrowRight, ChevronRight, RotateCcw } from "lucide-react";
import { Wordmark } from "@/components/brand/SakuraMark";
import { Greeting } from "@/components/home/Greeting";
import { ProgressRing } from "@/components/home/ProgressRing";
import { MountainHero } from "@/components/illustrations/MountainHero";
import { getT } from "@/lib/i18n/server";
import { SEED_COUNTS } from "@/lib/seed-data";
import { getSession } from "@/lib/session";
import { summarizeToday } from "@/lib/today";

export default async function HomePage() {
  const [t, session] = await Promise.all([getT(), getSession()]);
  if (!session) return null;
  const { profile } = session;

  // Seed-sized pools until the study tracks record real FSRS state.
  const today = summarizeToday({
    dailyNewLimit: profile.dailyNewLimit,
    kanji: { due: 0, newAvailable: SEED_COUNTS.kanji },
    goi: { due: 0, newAvailable: SEED_COUNTS.goi },
    grammarQuestions: SEED_COUNTS.grammar,
    mistakes: 0,
    done: 0,
  });

  const name =
    profile.displayName ?? (session.mode === "supabase" ? session.email?.split("@")[0] : null) ?? "";
  const finished = today.done >= today.total;

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-5 px-4 pt-[max(env(safe-area-inset-top),1.25rem)] pb-32">
      <header className="flex items-center justify-between">
        <Wordmark />
        {session.mode === "demo" && (
          <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink-muted">
            {t("home.demoBadge")}
          </span>
        )}
      </header>

      <Greeting name={name} />

      {/* Today hero */}
      <section className="overflow-hidden rounded-card border border-hairline bg-linear-to-b from-(--ill-sky-top) to-(--ill-sky-bottom) shadow-card dark:shadow-none">
        <div className="flex items-start justify-between gap-4 px-5 pt-5">
          <div>
            <p className="text-sm font-semibold text-ink-muted">{t("home.todayLesson")}</p>
            <p className="mt-1 flex items-center gap-2">
              <span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-bold text-white">
                {profile.targetLevel}
              </span>
              <span className="tabular text-xl font-bold text-ink">
                {t("plan.weekDay", { w: profile.startWeek, d: profile.startDay })}
              </span>
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              {finished ? t("home.allDone") : t("home.minutes", { n: today.minutes })}
            </p>
          </div>
          <ProgressRing
            done={today.done}
            total={today.total}
            label={t("home.progress", { done: today.done, total: today.total })}
          />
        </div>

        <div className="relative mt-2 h-40">
          <MountainHero variant="compact" className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-x-5 bottom-4">
            <Link
              href="/study/today"
              className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark dark:shadow-none"
            >
              {t("home.start")}
              <ArrowRight size={20} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Tracks */}
      <section className="grid grid-cols-3 gap-3">
        <TrackTile
          href="/study/kanji"
          glyph="漢"
          label={t("track.kanji")}
          accent="text-kanji"
          lines={[t("home.due", { n: today.kanji.due }), t("home.new", { n: today.kanji.new })]}
        />
        <TrackTile
          href="/study/goi"
          glyph="語"
          label={t("track.goi")}
          accent="text-goi"
          lines={[t("home.due", { n: today.goi.due }), t("home.new", { n: today.goi.new })]}
        />
        <TrackTile
          href="/study/grammar"
          glyph="文"
          label={t("track.grammar")}
          accent="text-grammar dark:text-[#9DB0C6]"
          lines={[t("home.questions", { n: today.grammarQuestions })]}
        />
      </section>

      {today.mistakes > 0 && (
        <Link
          href="/mistakes"
          className="flex min-h-14 items-center gap-3 rounded-panel border border-hairline bg-wrong-soft px-4 text-wrong dark:bg-surface"
        >
          <RotateCcw size={20} aria-hidden />
          <span className="tabular flex-1 font-semibold">{t("home.mistakes", { n: today.mistakes })}</span>
          <ChevronRight size={20} aria-hidden />
        </Link>
      )}
    </main>
  );
}

function TrackTile({
  href,
  glyph,
  label,
  accent,
  lines,
}: {
  href: string;
  glyph: string;
  label: string;
  accent: string;
  lines: string[];
}) {
  return (
    <Link
      href={href}
      className="flex flex-col rounded-panel border border-hairline bg-surface p-3.5 shadow-card transition-colors hover:border-peach dark:shadow-none"
    >
      <span lang="ja" className={`font-serif-jp text-3xl leading-none font-semibold ${accent}`}>
        {glyph}
      </span>
      <span className="mt-2 text-sm font-bold text-ink">{label}</span>
      {lines.map((line) => (
        <span key={line} className="tabular text-xs text-ink-muted">
          {line}
        </span>
      ))}
    </Link>
  );
}
