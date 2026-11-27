"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, ChartColumn, House, Languages, RotateCcw, type LucideIcon } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { MessageKey } from "@/lib/i18n/dictionary";

const TABS: { href: string; label: MessageKey; icon: LucideIcon }[] = [
  { href: "/", label: "nav.home", icon: House },
  { href: "/study", label: "nav.study", icon: BookOpen },
  { href: "/translate", label: "nav.translate", icon: Languages },
  { href: "/mistakes", label: "nav.mistakes", icon: RotateCcw },
  { href: "/stats", label: "nav.stats", icon: ChartColumn },
];

/** Full-screen study sessions hide the nav so the rating buttons own the bottom edge. */
const FOCUS_ROUTES = ["/study/kanji", "/study/goi", "/study/grammar", "/mistakes/practice"];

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
  if (FOCUS_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`))) return null;

  return (
    <nav
      aria-label={t("nav.label")}
      className="nav-pill fixed inset-x-0 bottom-[max(env(safe-area-inset-bottom),0.75rem)] z-40 mx-auto w-[min(calc(100%-1.5rem),26rem)] rounded-full border border-hairline bg-surface/80 p-1.5 shadow-card backdrop-blur-md dark:shadow-none"
    >
      <ul className="grid grid-cols-5">
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-13 flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-semibold transition-colors ${
                  active ? "bg-sand text-terracotta" : "text-ink-muted hover:text-ink"
                }`}
              >
                <Icon size={21} strokeWidth={active ? 2.4 : 2} aria-hidden />
                <span className="max-w-full truncate px-0.5 leading-tight">{t(label)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
