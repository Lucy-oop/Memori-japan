"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChartLine, Settings, type LucideIcon } from "lucide-react";
import { SakuraMark, Wordmark } from "@/components/brand/SakuraMark";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { MessageKey } from "@/lib/i18n/dictionary";
import { pillSpring } from "@/lib/motion";
import type { JlptLevel } from "@/lib/profile";
import { TABS, isActive } from "./navRoutes";

const EXTRA: { href: string; label: MessageKey; icon: LucideIcon }[] = [
  { href: "/progress", label: "progress.title", icon: ChartLine },
  { href: "/me", label: "home.settings", icon: Settings },
];

/**
 * Tablet and desktop navigation: a solid washi rail on the left (no blur;
 * only the phone pill is translucent). Icons over labels on tablets, a
 * wordmark and inline labels from lg up. Progress and Settings sit at the
 * bottom, since there is room for them here.
 */
export function SideNav({ level }: { level: JlptLevel }) {
  const pathname = usePathname();
  const { t } = useLocale();
  // Same optimistic highlight as the phone pill.
  const [tapped, setTapped] = useState<string | null>(null);
  useEffect(() => setTapped(null), [pathname]);

  const item = (href: string, label: MessageKey, Icon: LucideIcon, active: boolean, glide: boolean) => (
    <li key={href}>
      <Link
        href={href}
        prefetch
        onClick={() => setTapped(href)}
        aria-current={isActive(pathname, href) ? "page" : undefined}
        className={`relative flex min-h-16 touch-manipulation flex-col items-center justify-center gap-1 rounded-[20px] px-1 text-[11px] leading-tight font-semibold transition-[color,transform] duration-100 active:scale-[0.97] lg:min-h-12 lg:flex-row lg:justify-start lg:gap-3 lg:rounded-full lg:px-3.5 lg:text-[15px] ${
          active ? "text-terracotta" : "text-ink-muted hover:text-ink"
        }`}
      >
        {active &&
          (glide ? (
            <motion.span layoutId="rail-active" transition={pillSpring} className="absolute inset-0 rounded-[inherit] bg-peach/45 dark:bg-terracotta/15" aria-hidden />
          ) : (
            <span className="absolute inset-0 rounded-[inherit] bg-peach/45 dark:bg-terracotta/15" aria-hidden />
          ))}
        <Icon size={22} strokeWidth={active ? 2.4 : 1.9} aria-hidden className="relative shrink-0" />
        <span className="relative max-w-full truncate text-center lg:text-left">{t(label)}</span>
      </Link>
    </li>
  );

  const on = (href: string) => (tapped ? tapped === href : isActive(pathname, href));

  return (
    <nav
      aria-label={t("nav.label")}
      className="fixed inset-y-0 left-0 z-40 hidden w-20 flex-col border-r border-hairline bg-washi px-1.5 pt-[max(env(safe-area-inset-top),1.5rem)] pb-[max(env(safe-area-inset-bottom),1.25rem)] md:flex lg:w-[220px] lg:px-3"
    >
      <Link href="/" className="mb-8 flex justify-center lg:justify-start lg:px-3" aria-label="Memori">
        <span className="lg:hidden">
          <SakuraMark size={36} title="" />
        </span>
        <span className="hidden lg:block">
          <Wordmark />
        </span>
      </Link>
      <Link href="/me" className="mb-5 hidden items-center gap-2 rounded-full bg-sand px-3 py-1.5 text-xs font-bold text-ink-muted transition-colors hover:text-ink lg:flex">
        <span className="rounded-full bg-navy px-2 py-0.5 text-[11px] text-white dark:bg-[#9DB0C6] dark:text-[#1B2430]">{level}</span>
        <span className="truncate">{t(`level.${level}`)}</span>
      </Link>
      <ul className="flex flex-col gap-1.5">{TABS.map(({ href, label, icon }) => item(href, label, icon, on(href), true))}</ul>
      <ul className="mt-auto flex flex-col gap-1.5">{EXTRA.map(({ href, label, icon }) => item(href, label, icon, on(href), false))}</ul>
    </nav>
  );
}
