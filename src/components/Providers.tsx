"use client";

import { ThemeProvider } from "next-themes";
import { MotionPrefProvider } from "@/lib/motionPref";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/dictionary";

export function Providers({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <MotionPrefProvider>
        <LocaleProvider initialLocale={locale}>{children}</LocaleProvider>
      </MotionPrefProvider>
    </ThemeProvider>
  );
}
