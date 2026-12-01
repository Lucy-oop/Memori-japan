"use client";

import Link from "next/link";
import { PencilLine } from "lucide-react";
import { motion } from "framer-motion";
import { SakuraFall } from "@/components/illustrations/SakuraFall";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { softSpring } from "@/lib/motion";
import { CardIllustration } from "./CardIllustration";
import type { GrammarTally } from "./useGrammarLesson";

/** End of a grammar Quiz or 作文 round. After the quiz it offers 作文 for the same lesson. */
export function GrammarSummary({ kind, tally, total }: { kind: "mc" | "sakubun"; tally: GrammarTally; total: number }) {
  const { t } = useLocale();
  const empty = total === 0;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center md:max-w-xl gap-3 px-4 py-8">
      {!empty && <SakuraFall />}
      <motion.section
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={softSpring}
        className="relative overflow-hidden rounded-[28px] bg-surface shadow-card dark:border dark:border-hairline dark:shadow-none"
      >
        <div className="relative h-52">
          <CardIllustration src="/illustrations/card-grammar.webp" className="h-52" position="50% 45%" fade="to bottom" />
        </div>
        <div className="relative px-6 pb-6 text-center">
          <h1 className="text-2xl font-bold text-ink">{t(empty ? "empty.title" : "summary.title")}</h1>
          {empty ? (
            <p className="mt-2 text-ink-muted">{t("empty.grammar")}</p>
          ) : kind === "mc" ? (
            <>
              <p className="tabular mt-4 text-5xl font-bold text-ink">
                {tally.right}
                <span className="text-2xl text-ink-muted"> / {total}</span>
              </p>
              <p className="mt-1 text-ink-muted">{t("grammar.score")}</p>
              {tally.wrong > 0 && <p className="mt-3 text-sm text-wrong">{t("grammar.toMistakes", { n: tally.wrong })}</p>}
            </>
          ) : (
            <dl className="mt-5 grid grid-cols-3 gap-2">
              <Stat label={t("sakubun.got")} value={tally.right} tone="text-correct" />
              <Stat label={t("sakubun.close")} value={tally.close} tone="text-hard" />
              <Stat label={t("sakubun.missed")} value={tally.wrong} tone="text-wrong" />
            </dl>
          )}
        </div>
      </motion.section>

      {kind === "mc" && !empty && (
        <Link
          href="/study/grammar?mode=write"
          className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark dark:shadow-none"
        >
          <PencilLine size={20} aria-hidden />
          {t("grammar.toSakubun")}
        </Link>
      )}
      <Link
        href="/"
        className={`flex min-h-14 items-center justify-center rounded-full px-6 font-semibold transition-colors ${
          kind === "mc" && !empty
            ? "bg-sand text-ink hover:bg-hairline"
            : "bg-terracotta text-white shadow-cta hover:bg-terracotta-dark dark:shadow-none"
        }`}
      >
        {t("summary.home")}
      </Link>
    </main>
  );
}

function Stat({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <div className="rounded-panel bg-washi px-2 py-3">
      <dd className={`tabular text-2xl font-bold ${tone}`}>{value}</dd>
      <dt className="text-xs text-ink-muted">{label}</dt>
    </div>
  );
}
