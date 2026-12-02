"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MoonStar, RotateCcw, X } from "lucide-react";
import { ART, FramedIllustration } from "@/components/brand/Illustration";
import { SakuraFall } from "@/components/illustrations/SakuraFall";
import { PAGE_MAIN_WIDE, PageHeader } from "@/components/shell/PageHeader";
import { Highlighted } from "@/components/study/Highlighted";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { CLEAR_STREAK } from "@/lib/mistakes";
import { fadeUp, snappyTap, softSpring, stagger, pillSpring } from "@/lib/motion";
import { levelsOf } from "@/content/levels";
import { buildMistakes, loadAllContentWithMine, type MistakeEntry, type MistakeTrack } from "@/lib/mistakesList";
import { archiveKey, getArchiveStore } from "@/lib/progress/archiveStore";
import { getGrammarStore } from "@/lib/progress/grammarStore";
import { getProgressStore } from "@/lib/progress/store";

type Filter = "all" | MistakeTrack;

const MotionLink = motion.create(Link);

/** `fill` is the sliding highlight, `text` the label colour while active. */
const FILTERS: { key: Filter; glyph?: string; fill: string; text: string }[] = [
  { key: "all", fill: "bg-terracotta", text: "text-white" },
  { key: "goi", glyph: "語", fill: "bg-goi-soft dark:bg-goi/20", text: "text-goi" },
  { key: "kanji", glyph: "漢", fill: "bg-kanji-soft dark:bg-kanji/20", text: "text-kanji" },
  { key: "grammar", glyph: "文", fill: "bg-grammar-soft dark:bg-grammar/40", text: "text-grammar dark:text-[#9DB0C6]" },
];

export function MistakesView({ mode }: { mode: "demo" | "supabase" }) {
  const { t } = useLocale();
  const [entries, setEntries] = useState<MistakeEntry[] | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const progress = getProgressStore(mode);
      const [kanji, goi, grammar, archivedList] = await Promise.all([
        progress.load("kanji"),
        progress.load("goi"),
        getGrammarStore(mode).load(),
        getArchiveStore(mode).list(),
      ]);
      // Only the levels the learner has actually practised (never a pack they don't need).
      const contents = await loadAllContentWithMine(mode, levelsOf([...Object.keys(kanji.states), ...Object.keys(goi.states), ...Object.keys(grammar)]));
      if (!cancelled) setEntries(buildMistakes({ contents, kanji, goi, grammar, now: new Date(), archived: new Set(archivedList.map((a) => archiveKey(a.track, a.cardId))) }));
    })();
    return () => {
      cancelled = true;
    };
  }, [mode]);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: 0, goi: 0, kanji: 0, grammar: 0 };
    for (const e of entries ?? []) {
      c.all++;
      c[e.track]++;
    }
    return c;
  }, [entries]);

  const shown = (entries ?? []).filter((e) => filter === "all" || e.track === filter);
  const ready = shown.filter((e) => e.ready).length;
  const waiting = shown.length - ready;
  const practiceHref = (includeToday: boolean) =>
    `/mistakes/practice?track=${filter}${includeToday ? "&today=1" : ""}`;

  return (
    <main className={PAGE_MAIN_WIDE}>
      <PageHeader
        title={t("nav.mistakes")}
        subtitle={entries && entries.length > 0 ? t("mistakes.toClear", { n: entries.length }) : undefined}
      />

      {entries === null ? (
        <p className="py-16 text-center text-ink-muted">{t("study.loading")}</p>
      ) : entries.length === 0 ? (
        <AllClear />
      ) : (
        <>
          {/* Wide screens: filters and the practice action share one compact bar. */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:min-w-0 lg:flex-1 lg:px-0" role="tablist" aria-label={t("mistakes.filter")}>
            <div className="flex w-max gap-2 py-1">
              {FILTERS.map((f) => {
                const active = filter === f.key;
                return (
                  <motion.button
                    key={f.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    whileTap={snappyTap}
                    onClick={() => {
                      setFilter(f.key);
                      setOpen(null);
                    }}
                    className={`relative flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors ${
                      active
                        ? f.text
                        : `bg-surface text-ink-muted shadow-card hover:text-ink dark:border dark:border-hairline dark:shadow-none ${counts[f.key] === 0 ? "opacity-55" : ""}`
                    }`}
                  >
                    {active && (
                      <motion.span layoutId="mistakes-filter" transition={pillSpring} className={`absolute inset-0 rounded-full ${f.fill}`} aria-hidden />
                    )}
                    {f.glyph && (
                      <span lang="ja" className="relative font-serif-jp text-base">
                        {f.glyph}
                      </span>
                    )}
                    <span className="relative">{t(f.key === "all" ? "mistakes.all" : `track.${f.key}`)}</span>
                    <span className="tabular relative opacity-80">{counts[f.key]}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

            {shown.length > 0 && (
              <div className="md:max-w-md lg:w-80 lg:max-w-none lg:shrink-0">
              {ready > 0 ? (
                <div>
                  <MotionLink
                    href={practiceHref(false)}
                    whileTap={snappyTap}
                    className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark dark:shadow-none"
                  >
                    <RotateCcw size={20} aria-hidden />
                    <span className="tabular">{t("mistakes.practice", { n: ready })}</span>
                  </MotionLink>
                  {waiting > 0 && (
                    <p className="mt-2 text-center text-xs text-ink-muted">
                      {t("mistakes.skipped", { n: waiting })}{" "}
                      <Link href={practiceHref(true)} className="font-semibold text-terracotta underline underline-offset-2">
                        {t("mistakes.include")}
                      </Link>
                    </p>
                  )}
                </div>
              ) : (
                <div className="flex gap-3 rounded-panel bg-sand px-4 py-3">
                  <MoonStar size={18} aria-hidden className="mt-0.5 shrink-0 text-ink-muted" />
                  <div className="min-w-0 text-left">
                    <p className="text-sm text-ink">{t("mistakes.allToday")}</p>
                    <Link href={practiceHref(true)} className="mt-1 inline-block text-sm font-semibold text-terracotta underline underline-offset-2">
                      {t("mistakes.practiceAnyway")}
                    </Link>
                  </div>
                </div>
              )}

              </div>
            )}
          </div>

          {shown.length === 0 ? (
            <p className="rounded-panel border border-dashed border-hairline py-8 text-center text-sm text-ink-muted">
              {t("mistakes.filterEmpty")}
            </p>
          ) : (
              <motion.ul key={filter} variants={stagger} initial="hidden" animate="show" className="flex flex-col gap-3 md:grid md:grid-cols-2 md:items-start">
                {shown.map((e) => (
                  <motion.li key={e.id} variants={fadeUp} layout="position">
                    <MistakeRow entry={e} open={open === e.id} onToggle={() => setOpen(open === e.id ? null : e.id)} />
                  </motion.li>
                ))}
              </motion.ul>
          )}
        </>
      )}
    </main>
  );
}

const BADGE: Record<MistakeEntry["kind"], { glyph: string; label: "track.kanji" | "track.goi" | "mistakes.quiz" | "track.sakubunShort"; tone: string }> = {
  kanji: { glyph: "漢", label: "track.kanji", tone: "bg-kanji-soft text-kanji dark:bg-kanji/15" },
  goi: { glyph: "語", label: "track.goi", tone: "bg-goi-soft text-goi dark:bg-goi/15" },
  mc: { glyph: "文", label: "mistakes.quiz", tone: "bg-grammar-soft text-grammar dark:bg-grammar/30 dark:text-[#9DB0C6]" },
  sakubun: { glyph: "作", label: "track.sakubunShort", tone: "bg-grammar-soft text-grammar dark:bg-grammar/30 dark:text-[#9DB0C6]" },
};

function MistakeRow({ entry: e, open, onToggle }: { entry: MistakeEntry; open: boolean; onToggle: () => void }) {
  const { t, locale } = useLocale();
  const badge = BADGE[e.kind];
  const today = !e.ready;

  return (
    <div className={`rounded-[24px] bg-surface shadow-card dark:border dark:border-hairline dark:shadow-none ${today ? "opacity-75" : ""}`}>
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full flex-col gap-1.5 p-4 text-left">
        <span className="flex items-center gap-2">
          <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${badge.tone}`}>
            <span lang="ja" className="font-serif-jp">{badge.glyph}</span>
            {t(badge.label)}
          </span>
          {(e.kind === "mc" || e.kind === "sakubun") && (
            <span lang="ja" className="font-serif-jp text-sm font-semibold text-grammar dark:text-[#9DB0C6]">
              {e.pattern.pattern}
            </span>
          )}
          <ChevronDown size={18} aria-hidden className={`ml-auto shrink-0 text-ink-muted transition-transform ${open ? "rotate-180" : ""}`} />
        </span>

        <RowMain entry={e} />

        <span className="mt-0.5 flex items-center gap-2 text-xs text-ink-muted">
          <span className="tabular inline-flex items-center gap-1.5 text-wrong dark:text-[#EE9A8C]">
            <X size={13} strokeWidth={3} aria-hidden />
            {t(e.misses === 1 ? "mistakes.miss" : "mistakes.misses", { n: e.misses })}
          </span>
          {e.leech && (
            <span className="rounded-full border border-hard/40 bg-hard-soft px-2 py-0.5 font-bold text-hard dark:bg-hard/15 dark:text-[#E3B57E]">
              {t("mistakes.leech")}
            </span>
          )}
          <span className="ml-auto flex items-center gap-1.5 rounded-full bg-sand px-2.5 py-1" aria-label={t("mistakes.progress", { n: e.streak, total: CLEAR_STREAK })}>
            {Array.from({ length: CLEAR_STREAK }, (_, i) => (
              <span key={i} className={`size-2 rounded-full ${i < e.streak ? "bg-correct" : "bg-surface ring-1 ring-ink-muted/35"}`} />
            ))}
            <span className="tabular font-semibold" aria-hidden>
              {e.streak}/{CLEAR_STREAK}
            </span>
          </span>
        </span>

        {today && (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
            <MoonStar size={14} aria-hidden />
            {t(e.streak > 0 ? "mistakes.reviewedToday" : "mistakes.missedToday")}
          </span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="mx-4 mb-4 rounded-[18px] bg-washi p-3 text-sm dark:bg-sand/60">
              <RowDetail entry={e} locale={locale} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** The missed item at a glance. */
function RowMain({ entry: e }: { entry: MistakeEntry }) {
  switch (e.kind) {
    case "kanji":
      return (
        <span className="flex items-baseline gap-3">
          <span lang="ja" className="font-serif-jp text-2xl font-semibold text-ink">{e.card.compound}</span>
          <span lang="my" className="text-my truncate text-sm text-ink-muted">{e.card.meaningMy}</span>
        </span>
      );
    case "goi":
      return (
        <span className="flex items-baseline gap-3">
          <span lang="ja" className="text-jp text-xl font-semibold text-ink">{e.card.kana}</span>
          {e.card.kanji && <span lang="ja" className="font-serif-jp text-sm text-ink-muted">{e.card.kanji}</span>}
          <span lang="my" className="text-my truncate text-sm text-ink-muted">{e.card.meaningMy}</span>
        </span>
      );
    case "mc":
      return (
        <span lang="ja" className="text-jp text-ink">
          {e.q.sentence}
        </span>
      );
    case "sakubun":
      return (
        <span lang="my" className="text-my text-ink">
          {e.s.my}
        </span>
      );
  }
}

/** Tap to peek at the answer. Looking doesn't count as practice. */
function RowDetail({ entry: e, locale }: { entry: MistakeEntry; locale: string }) {
  const explain = (p: { explanationMy: string; explanationEn: string }) =>
    locale === "my" ? <p lang="my" className="text-my mt-2 text-ink">{p.explanationMy}</p> : <p lang="en" className="mt-2 text-ink">{p.explanationEn}</p>;
  switch (e.kind) {
    case "kanji":
      return (
        <>
          <p lang="ja" className="text-jp text-lg text-ink">{e.card.reading}</p>
          <p lang="my" className="text-my text-ink">{e.card.meaningMy}</p>
          <p lang="en" className="text-ink-muted">{e.card.meaningEn}</p>
        </>
      );
    case "goi":
      return (
        <>
          <p lang="my" className="text-my text-ink">{e.card.meaningMy}</p>
          <p lang="en" className="text-ink-muted">{e.card.meaningEn}</p>
          <p lang="ja" className="text-jp mt-2 text-ink">
            <Highlighted text={e.card.example.ja} part={e.card.kanji ?? e.card.kana} className="font-semibold text-goi" />
          </p>
          <p lang="my" className="text-my text-ink-muted">{e.card.example.my}</p>
        </>
      );
    case "mc":
      return (
        <>
          <p lang="ja" className="text-jp text-ink">
            <Highlighted text={e.q.full} part={e.q.options[e.q.answer]} className="font-semibold text-correct dark:text-[#A3C8AD]" />
          </p>
          <p lang="my" className="text-my text-ink-muted">{e.q.translationMy}</p>
          {explain(e.pattern)}
        </>
      );
    case "sakubun":
      return (
        <>
          <p lang="ja" className="text-jp text-lg text-ink">
            <Highlighted text={e.s.answer} part={e.s.highlight} className="font-semibold text-grammar underline decoration-grammar/40 underline-offset-4 dark:text-[#9DB0C6]" />
          </p>
          <p lang="en" className="text-ink-muted">{e.s.en}</p>
          {explain(e.pattern)}
        </>
      );
  }
}

function AllClear() {
  const { t } = useLocale();
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={softSpring}
      className="relative mt-4 overflow-hidden rounded-[28px] bg-surface p-3 shadow-card dark:border dark:border-hairline dark:shadow-none"
    >
      <SakuraFall />
      <FramedIllustration src={ART.allClear} className="aspect-[16/9]" priority />
      <div className="flex flex-col items-center gap-2 px-4 pt-5 pb-4 text-center">
        <h2 className="text-2xl font-bold text-ink">{t("mistakes.emptyTitle")}</h2>
        <p className="max-w-[18rem] text-ink-muted">{t("mistakes.emptyBody")}</p>
        <Link href="/" className="mt-3 flex min-h-12 items-center rounded-full bg-sand px-6 font-semibold text-ink transition-colors hover:bg-hairline">
          {t("summary.home")}
        </Link>
      </div>
    </motion.section>
  );
}
