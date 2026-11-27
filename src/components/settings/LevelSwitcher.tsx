"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, LoaderCircle } from "lucide-react";
import { setActiveLevel } from "@/app/(app)/me/actions";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { JLPT_LEVELS, PLAN_DAYS, PLAN_WEEKS, type JlptLevel, type LevelPlans } from "@/lib/profile";

/**
 * Pick the active level. A level opened for the first time asks where to
 * start (same week/day choice as onboarding); levels without content yet are
 * shown as "Coming soon".
 */
export function LevelSwitcher({
  active,
  plans,
  available,
}: {
  active: JlptLevel | null;
  plans: LevelPlans;
  available: JlptLevel[];
}) {
  const { t } = useLocale();
  const [picking, setPicking] = useState<JlptLevel | null>(null);
  const [week, setWeek] = useState(1);
  const [day, setDay] = useState(1);
  const [pending, startTransition] = useTransition();

  const choose = (level: JlptLevel) => {
    if (level === active) return;
    if (plans[level]) startTransition(async () => void (await setActiveLevel(level)));
    else {
      setWeek(1);
      setDay(1);
      setPicking(level);
    }
  };

  const confirm = () => {
    if (!picking) return;
    const level = picking;
    startTransition(async () => {
      const res = await setActiveLevel(level, { startWeek: week, startDay: day });
      if (res.ok) setPicking(null);
    });
  };

  return (
    <div className="flex w-full flex-col gap-3">
      <div role="radiogroup" aria-label={t("me.level")} className="grid grid-cols-4 gap-2">
        {JLPT_LEVELS.map((level) => {
          const ready = available.includes(level);
          const selected = level === (picking ?? active);
          return (
            <button
              key={level}
              type="button"
              role="radio"
              aria-checked={level === active}
              disabled={!ready || pending}
              onClick={() => choose(level)}
              className={`relative flex min-h-16 flex-col items-center justify-center rounded-choice border font-serif-jp text-xl font-semibold transition-colors disabled:cursor-not-allowed ${
                selected ? "border-terracotta bg-surface text-ink ring-1 ring-terracotta" : "border-hairline bg-washi text-ink"
              } ${ready ? "" : "opacity-50"}`}
            >
              {level}
              {!ready && <span className="font-sans-ui text-[10px] font-semibold text-ink-muted">{t("me.comingSoon")}</span>}
              {level === active && (
                <span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-terracotta text-white">
                  <Check size={12} strokeWidth={3} aria-hidden />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-ink-muted">{t("me.levelHint")}</p>

      <AnimatePresence initial={false}>
        {picking && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-3 rounded-panel bg-sand p-4">
              <p className="font-semibold text-ink">{t("me.levelStart", { level: picking })}</p>
              <Chips label={t("plan.week")} count={PLAN_WEEKS} value={week} onChange={setWeek} />
              <Chips label={t("plan.day")} count={PLAN_DAYS} value={day} onChange={setDay} />
              <button
                type="button"
                onClick={confirm}
                disabled={pending}
                className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-terracotta px-5 font-semibold text-white"
              >
                {pending && <LoaderCircle size={18} className="animate-spin" aria-hidden />}
                {t("me.levelSwitch", { level: picking })}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Chips({ label, count, value, onChange }: { label: string; count: number; value: number; onChange: (n: number) => void }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-semibold text-ink-muted">{label}</p>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1.5">
        {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            onClick={() => onChange(n)}
            className={`tabular grid size-10 place-items-center rounded-choice border text-sm font-semibold ${
              value === n ? "border-terracotta bg-terracotta text-white" : "border-hairline bg-surface text-ink"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
