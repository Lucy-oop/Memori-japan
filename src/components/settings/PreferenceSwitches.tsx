"use client";

import { useEffect, useId, useState } from "react";
import { motion } from "framer-motion";
import { Monitor, Moon, Sparkles, Sun, Waves } from "lucide-react";
import { useTheme } from "next-themes";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/dictionary";
import { pillSpring } from "@/lib/motion";
import { useMotionPref, type MotionPref } from "@/lib/motionPref";

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T | undefined;
  options: { value: T; label: React.ReactNode; lang?: string }[];
  onChange: (value: T) => void;
}) {
  const pill = useId();
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full bg-sand p-1">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            lang={opt.lang}
            onClick={() => onChange(opt.value)}
            className={`relative flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors ${
              active ? "text-ink" : "text-ink-muted hover:text-ink"
            }`}
          >
            {/* The selected pill glides between options. */}
            {active && (
              <motion.span
                layoutId={`seg-${pill}`}
                transition={pillSpring}
                className="absolute inset-0 rounded-full bg-surface shadow-card"
                aria-hidden
              />
            )}
            <span className="relative flex items-center gap-1.5">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function LocaleSwitch() {
  const { locale, setLocale, t } = useLocale();
  return (
    <Segmented<Locale>
      label={t("settings.language")}
      value={locale}
      onChange={setLocale}
      options={[
        { value: "en", label: "EN", lang: "en" },
        { value: "my", label: <span className="text-my">မြန်မာ</span>, lang: "my" },
      ]}
    />
  );
}

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const { t } = useLocale();
  // The stored theme is only known on the client; avoid a hydration mismatch.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <Segmented
      label={t("settings.theme")}
      value={mounted ? theme : undefined}
      onChange={setTheme}
      options={[
        { value: "light", label: <><Sun size={16} aria-hidden />{t("theme.light")}</> },
        { value: "dark", label: <><Moon size={16} aria-hidden />{t("theme.dark")}</> },
        { value: "system", label: <><Monitor size={16} aria-hidden />{t("theme.system")}</> },
      ]}
    />
  );
}

export function MotionSwitch() {
  const { pref, setPref } = useMotionPref();
  const { t } = useLocale();
  return (
    <Segmented<MotionPref>
      label={t("settings.motion")}
      value={pref}
      onChange={setPref}
      options={[
        { value: "on", label: <><Sparkles size={16} aria-hidden />{t("motion.on")}</> },
        { value: "reduced", label: <><Waves size={16} aria-hidden />{t("motion.reduced")}</> },
        { value: "system", label: <><Monitor size={16} aria-hidden />{t("theme.system")}</> },
      ]}
    />
  );
}
