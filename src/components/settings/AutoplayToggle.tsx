"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { getAutoplay, setAutoplay } from "@/lib/speech";

/** Device setting: speak the reading as soon as a card's answer shows. */
export function AutoplayToggle() {
  const { t } = useLocale();
  const [on, setOn] = useState(true);
  useEffect(() => setOn(getAutoplay()), []);

  return (
    <label className="flex w-full cursor-pointer items-center justify-between gap-4">
      <span className="font-semibold text-ink">{t("me.autoplay")}</span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => {
          setAutoplay(!on);
          setOn(!on);
        }}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${on ? "bg-terracotta" : "bg-hairline"}`}
      >
        <span
          className={`absolute top-0.5 size-6 rounded-full bg-white shadow transition-transform ${on ? "translate-x-5.5" : "translate-x-0.5"}`}
        />
      </button>
    </label>
  );
}
