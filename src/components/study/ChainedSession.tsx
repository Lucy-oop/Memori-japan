"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SakuraFall } from "@/components/illustrations/SakuraFall";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { softSpring } from "@/lib/motion";
import { CardIllustration } from "./CardIllustration";
import { GoiSession } from "./GoiSession";
import { GrammarQuiz } from "./GrammarQuiz";
import { KanjiSession } from "./KanjiSession";
import type { SessionProps } from "./StudyShell";

type Tally = { right: number; close: number; wrong: number };
const STEPS = ["kanji", "goi", "grammar"] as const;

/** Continue: one scope across Kanji → Goi → Grammar, then one summary. */
export function ChainedSession(props: Omit<SessionProps, "fixedIds" | "onDone" | "badge" | "closeHref">) {
  const { t } = useLocale();
  const [step, setStep] = useState(0);
  const [tally, setTally] = useState<Tally>({ right: 0, close: 0, wrong: 0 });
  const badge = t(`scope.${props.scope ?? "today"}.short`);

  const onDone = useCallback((r: Tally) => {
    setTally((x) => ({ right: x.right + r.right, close: x.close + r.close, wrong: x.wrong + r.wrong }));
    setStep((s) => s + 1);
  }, []);

  const shared = { ...props, badge, closeHref: "/", onDone };
  const current = STEPS[step];
  if (current === "kanji") return <KanjiSession key="kanji" {...shared} />;
  if (current === "goi") return <GoiSession key="goi" {...shared} />;
  if (current === "grammar") return <GrammarQuiz key="grammar" {...shared} />;

  const total = tally.right + tally.close + tally.wrong;
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center md:max-w-xl gap-3 px-4 py-8">
      {total > 0 && <SakuraFall />}
      <motion.section
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={softSpring}
        className="relative overflow-hidden rounded-[28px] bg-surface shadow-card dark:border dark:border-hairline dark:shadow-none"
      >
        <div className="relative h-48">
          <CardIllustration src="/illustrations/card-summary.webp" className="h-48" position="50% 45%" fade="to bottom" />
        </div>
        <div className="relative px-6 pb-6 text-center">
          <h1 className="text-2xl font-bold text-ink">{t(total === 0 ? "empty.title" : "summary.title")}</h1>
          {total > 0 ? (
            <>
              <p className="tabular mt-4 text-5xl font-bold text-ink">
                {tally.right}
                <span className="text-2xl text-ink-muted"> / {total}</span>
              </p>
              <p className="mt-1 text-ink-muted">{t("chain.right")}</p>
            </>
          ) : (
            <p className="mt-2 text-ink-muted">{t("chain.empty")}</p>
          )}
        </div>
      </motion.section>
      <Link
        href="/"
        className="flex min-h-14 items-center justify-center rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark dark:shadow-none"
      >
        {t("summary.home")}
      </Link>
    </main>
  );
}
