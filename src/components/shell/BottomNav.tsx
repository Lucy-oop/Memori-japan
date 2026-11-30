"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BookOpen, House, Languages, RotateCcw, type LucideIcon } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { MessageKey } from "@/lib/i18n/dictionary";
import { pillSpring, snappyTap } from "@/lib/motion";

const MotionLink = motion.create(Link);

const TABS: { href: string; label: MessageKey; icon: LucideIcon }[] = [
  { href: "/", label: "nav.home", icon: House },
  { href: "/study", label: "nav.study", icon: BookOpen },
  { href: "/translate", label: "nav.translate", icon: Languages },
  { href: "/mistakes", label: "nav.mistakes", icon: RotateCcw },
];

/** Full-screen study sessions hide the nav so the rating buttons own the bottom edge. */
const FOCUS_ROUTES = ["/study/kanji", "/study/goi", "/study/grammar", "/study/session", "/study/test", "/mistakes/practice", "/progress"];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Floating pill nav. The only surface in Memori allowed a translucent blur
 * (falls back to solid when the user asks for reduced transparency).
 */
export function BottomNav() {
  const pathname = usePathname();
  const { t } = useLocale();
  // Optimistic highlight: the tapped tab lights up on click, before the
  // route commits (whileTap already gives pointer-down feedback); it hands back to the pathname once navigation lands.
  const [tapped, setTapped] = useState<string | null>(null);
  useEffect(() => setTapped(null), [pathname]);
  if (FOCUS_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`))) return null;

  return (
    <nav
      aria-label={t("nav.label")}
      className="nav-pill fixed inset-x-0 bottom-[max(env(safe-area-inset-bottom),0.75rem)] z-40 mx-auto w-[min(calc(100%-1.5rem),26rem)] rounded-full border border-hairline bg-white/90 p-1.5 shadow-[0_8px_28px_rgba(47,43,39,0.08)] backdrop-blur-md dark:bg-[#24211E]/90 dark:shadow-[0_8px_28px_rgba(0,0,0,0.35)]"
    >
      <ul className="grid grid-cols-4">
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = tapped ? tapped === href : isActive(pathname, href);
          return (
            <li key={href}>
              <MotionLink
                href={href}
                // Full prefetch (not just the loading shell): the four tabs are tiny
                // RSC payloads, so the real screen is usually already here on tap.
                prefetch
                onClick={() => setTapped(href)}
                aria-current={isActive(pathname, href) ? "page" : undefined}
                whileTap={snappyTap}
                className={`relative flex min-h-13 touch-manipulation flex-col items-center justify-center gap-1 rounded-full text-[11px] leading-none font-semibold transition-colors ${
                  active ? "text-terracotta" : "text-ink-muted hover:text-ink"
                }`}
              >
                {/* One highlight that glides between tabs. */}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    transition={pillSpring}
                    className="absolute inset-0 rounded-full bg-peach/45 dark:bg-terracotta/15"
                    aria-hidden
                  />
                )}
                <Icon size={21} strokeWidth={active ? 2.4 : 1.9} aria-hidden className="relative" />
                <span className="relative max-w-full truncate px-0.5 leading-tight">{t(label)}</span>
              </MotionLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
