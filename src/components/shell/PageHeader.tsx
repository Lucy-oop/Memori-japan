"use client";

import Link from "next/link";
import { ArrowLeft, Settings } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";

/** Main-tab page padding: the same top baseline on every tab. */
export const PAGE_MAIN = "mx-auto flex w-full max-w-md flex-col gap-4 px-4 pt-[max(env(safe-area-inset-top),1.5rem)] pb-[calc(9rem+env(safe-area-inset-bottom))]";

/** Tab title (+ optional subtitle / icon) with the ⚙ Settings button, identical on every main tab. */
export function PageHeader({ title, subtitle, icon }: { title: string; subtitle?: React.ReactNode; icon?: React.ReactNode }) {
  const { t } = useLocale();
  return (
    <header className="flex min-h-11 items-start justify-between gap-3">
      <div className="min-w-0">
        <h1 className="flex items-center gap-2 text-2xl leading-11 font-bold text-ink">
          {icon}
          {title}
        </h1>
        {subtitle && <p className="tabular -mt-1 text-sm text-ink-muted">{subtitle}</p>}
      </div>
      <Link
        href="/me"
        aria-label={t("home.settings")}
        className="-mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-sand hover:text-ink"
      >
        <Settings size={22} aria-hidden />
      </Link>
    </header>
  );
}

/** Pushed screens (no tab): back to Home, the title, and ⚙. */
export function BackHeader({ title, backHref = "/" }: { title: string; backHref?: string }) {
  const { t } = useLocale();
  return (
    <header className="flex min-h-11 items-center gap-2">
      <Link
        href={backHref}
        aria-label={t("common.back")}
        className="-ml-2 flex size-11 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-sand hover:text-ink"
      >
        <ArrowLeft size={22} aria-hidden />
      </Link>
      <h1 className="flex-1 text-2xl leading-11 font-bold text-ink">{title}</h1>
      <Link
        href="/me"
        aria-label={t("home.settings")}
        className="-mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-sand hover:text-ink"
      >
        <Settings size={22} aria-hidden />
      </Link>
    </header>
  );
}
