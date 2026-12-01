"use client";

import { LevelArt } from "@/components/brand/Illustration";
import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, LoaderCircle } from "lucide-react";
import { completeOnboarding } from "@/app/onboarding/actions";
import { LocaleSwitch } from "@/components/settings/PreferenceSwitches";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import {
  DAILY_LIMITS,
  DEFAULT_DAILY_LIMIT,
  JLPT_LEVELS,
  PLAN_DAYS,
  PLAN_WEEKS,
  type DailyLimit,
  type JlptLevel,
} from "@/lib/profile";

const STEPS = 3;

export function OnboardingFlow() {
  const { t } = useLocale();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [level, setLevel] = useState<JlptLevel | null>(null);
  const [startMode, setStartMode] = useState<"beginning" | "custom">("beginning");
  const [week, setWeek] = useState(1);
  const [day, setDay] = useState(1);
  const [limit, setLimit] = useState<DailyLimit>(DEFAULT_DAILY_LIMIT);
  const [error, setError] = useState(false);
  const [pending, startTransition] = useTransition();

  const go = (to: number) => {
    setDirection(to > step ? 1 : -1);
    setStep(to);
  };

  const finish = () => {
    if (!level) return;
    setError(false);
    startTransition(async () => {
      const result = await completeOnboarding({
        targetLevel: level,
        startWeek: startMode === "beginning" ? 1 : week,
        startDay: startMode === "beginning" ? 1 : day,
        dailyNewLimit: limit,
      });
      if (result?.error) setError(true);
    });
  };

  const canContinue = step !== 0 || level !== null;
  const isLast = step === STEPS - 1;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 md:max-w-xl pt-[max(env(safe-area-inset-top),1rem)]">
      <header className="grid h-12 grid-cols-[1fr_auto_1fr] items-center">
        <button
          type="button"
          onClick={() => go(step - 1)}
          aria-label={t("common.back")}
          className={`-ml-2 grid size-11 place-items-center justify-self-start rounded-full text-ink-muted transition-colors hover:bg-sand hover:text-ink ${
            step === 0 ? "invisible" : ""
          }`}
        >
          <ChevronLeft size={22} aria-hidden />
        </button>
        <div
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={STEPS}
          aria-valuenow={step + 1}
          aria-label={t("onb.progress", { n: step + 1, total: STEPS })}
          className="flex gap-2"
        >
          {Array.from({ length: STEPS }, (_, i) => (
            <span
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === step ? "w-6 bg-terracotta" : i < step ? "w-2 bg-terracotta" : "w-2 bg-hairline"
              }`}
            />
          ))}
        </div>
        <div className="justify-self-end">
          <LocaleSwitch />
        </div>
      </header>

      <div className="relative flex-1 overflow-hidden pt-6">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.section
            key={step}
            custom={direction}
            initial={{ opacity: 0, x: direction * 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -32 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {step === 0 && (
              <Step title={t("onb.level.title")} subtitle={t("onb.level.subtitle")}>
                <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label={t("onb.level.title")}>
                  {JLPT_LEVELS.map((l) => (
                    <ChoiceCard key={l} selected={level === l} onSelect={() => setLevel(l)}>
                      <LevelArt level={l} className="-mx-2 -mt-2 mb-3 aspect-[5/2] rounded-[16px]" />
                      <span className="font-serif-jp text-3xl font-semibold text-ink">{l}</span>
                      <span className="mt-1 block text-sm text-ink-muted">{t(`level.${l}`)}</span>
                    </ChoiceCard>
                  ))}
                </div>
              </Step>
            )}

            {step === 1 && (
              <Step title={t("onb.start.title")} subtitle={t("onb.start.subtitle")}>
                <div className="flex flex-col gap-3" role="radiogroup" aria-label={t("onb.start.title")}>
                  <ChoiceCard selected={startMode === "beginning"} onSelect={() => setStartMode("beginning")}>
                    <span className="block font-semibold text-ink">{t("onb.start.beginning")}</span>
                    <span className="tabular mt-0.5 block text-sm text-ink-muted">
                      {t("plan.weekDay", { w: 1, d: 1 })}
                    </span>
                  </ChoiceCard>
                  <ChoiceCard selected={startMode === "custom"} onSelect={() => setStartMode("custom")}>
                    <span className="block font-semibold text-ink">{t("onb.start.custom")}</span>
                    <span className="mt-0.5 block text-sm text-ink-muted">{t("onb.start.customHint")}</span>
                  </ChoiceCard>
                </div>

                <AnimatePresence initial={false}>
                  {startMode === "custom" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <ChipRow label={t("plan.week")} count={PLAN_WEEKS} value={week} onChange={setWeek} />
                      <ChipRow label={t("plan.day")} count={PLAN_DAYS} value={day} onChange={setDay} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Step>
            )}

            {step === 2 && (
              <Step title={t("onb.pace.title")} subtitle={t("onb.pace.subtitle")}>
                <div className="flex flex-col gap-3" role="radiogroup" aria-label={t("onb.pace.title")}>
                  {DAILY_LIMITS.map((n) => (
                    <ChoiceCard key={n} selected={limit === n} onSelect={() => setLimit(n)}>
                      <span className="flex items-baseline justify-between gap-3 pr-8">
                        <span className="font-semibold text-ink">{t(`pace.${n}`)}</span>
                        <span className="tabular text-sm text-ink-muted">{t("pace.cards", { n })}</span>
                      </span>
                      {n === DEFAULT_DAILY_LIMIT && (
                        <span className="mt-2 inline-block rounded-full bg-kanji-soft px-2.5 py-0.5 text-xs font-semibold text-kanji">
                          {t("onb.recommended")}
                        </span>
                      )}
                    </ChoiceCard>
                  ))}
                </div>
              </Step>
            )}
          </motion.section>
        </AnimatePresence>
      </div>

      <footer className="sticky bottom-0 bg-washi pt-4 pb-[max(env(safe-area-inset-bottom),1.25rem)]">
        {error && (
          <p role="alert" className="mb-3 rounded-panel bg-wrong-soft px-4 py-3 text-sm text-wrong">
            {t("error.generic")}
          </p>
        )}
        <button
          type="button"
          disabled={!canContinue || pending}
          onClick={isLast ? finish : () => go(step + 1)}
          className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark disabled:bg-hairline disabled:text-ink-muted disabled:shadow-none dark:shadow-none"
        >
          {pending ? <LoaderCircle size={20} className="animate-spin" aria-hidden /> : null}
          {t(isLast ? "onb.finish" : "onb.continue")}
          {!pending && <ArrowRight size={20} aria-hidden />}
        </button>
      </footer>
    </main>
  );
}

function Step({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-[1.625rem] leading-tight font-bold tracking-tight text-ink">{title}</h1>
        <p className="mt-2 text-ink-muted">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function ChoiceCard({
  selected,
  onSelect,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`relative overflow-hidden rounded-panel border bg-surface p-4 text-left transition-colors ${
        selected
          ? "border-terracotta ring-1 ring-terracotta"
          : "border-hairline shadow-card hover:border-peach dark:shadow-none"
      }`}
    >
      {children}
      <span
        aria-hidden
        className={`absolute top-3 right-3 grid size-6 place-items-center rounded-full transition-all ${
          selected ? "scale-100 bg-terracotta text-white shadow-card" : "scale-75 opacity-0"
        }`}
      >
        <Check size={14} strokeWidth={3} />
      </span>
    </button>
  );
}

function ChipRow({
  label,
  count,
  value,
  onChange,
}: {
  label: string;
  count: number;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="pt-5">
      <p className="mb-2 text-sm font-semibold text-ink">{label}</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            onClick={() => onChange(n)}
            className={`tabular grid size-11 place-items-center rounded-choice border text-base font-semibold transition-colors ${
              value === n
                ? "border-terracotta bg-terracotta text-white"
                : "border-hairline bg-surface text-ink hover:border-peach"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
