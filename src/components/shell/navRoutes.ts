import { BookOpen, House, Languages, RotateCcw, type LucideIcon } from "lucide-react";
import type { MessageKey } from "@/lib/i18n/dictionary";

export const TABS: { href: string; label: MessageKey; icon: LucideIcon }[] = [
  { href: "/", label: "nav.home", icon: House },
  { href: "/study", label: "nav.study", icon: BookOpen },
  { href: "/translate", label: "nav.translate", icon: Languages },
  { href: "/mistakes", label: "nav.mistakes", icon: RotateCcw },
];

/** Full-screen study sessions hide the navigation so the session owns the screen. */
export const FOCUS_ROUTES = ["/study/kanji", "/study/goi", "/study/grammar", "/study/session", "/study/test", "/mistakes/practice", "/progress"];

export const isFocusRoute = (pathname: string) => FOCUS_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`));

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
