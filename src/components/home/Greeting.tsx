"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n/LocaleProvider";

type Part = "morning" | "afternoon" | "evening";

const JA: Record<Part, string> = {
  morning: "おはようございます",
  afternoon: "こんにちは",
  evening: "こんばんは",
};

function partOfDay(hour: number): Part {
  if (hour >= 4 && hour < 11) return "morning";
  if (hour >= 11 && hour < 17) return "afternoon";
  return "evening";
}

/** Time-of-day greeting in Japanese + the UI language. Uses the device clock, so it renders after mount. */
export function Greeting({ name }: { name: string }) {
  const { t } = useLocale();
  const [part, setPart] = useState<Part | null>(null);
  useEffect(() => setPart(partOfDay(new Date().getHours())), []);

  return (
    <div className="min-h-[3.75rem]" aria-live="polite">
      {part && (
        <>
          <p lang="ja" className="font-serif-jp text-lg font-semibold text-terracotta">
            {JA[part]}
          </p>
          <p className="text-[15px] text-ink-muted">{name ? t(`greet.${part}`, { name }) : t(`greet.${part}.plain`)}</p>
        </>
      )}
    </div>
  );
}
