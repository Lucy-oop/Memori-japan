"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/dictionary";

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
            className={`flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors ${
              active ? "bg-surface text-ink shadow-card" : "text-ink-muted hover:text-ink"
            }`}
          >
            {opt.label}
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
