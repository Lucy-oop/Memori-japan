"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpenCheck, CalendarRange, Layers, Shuffle, Zap, type LucideIcon } from "lucide-react";
import { Sheet } from "@/components/shell/Sheet";
import { SCOPES, isScope, type Scope } from "@/lib/gym";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pillSpring, snappyTap } from "@/lib/motion";
import type { GymTrack } from "@/lib/profile";

const LAST_SCOPE_KEY = "memori-scope-v1";
const ICON: Record<Scope, LucideIcon> = { today: BookOpenCheck, week: CalendarRange, mix: Layers, sprint: Zap, random: Shuffle };

function lastScope(): Scope {
  try {
    const v = localStorage.getItem(LAST_SCOPE_KEY);
    return isScope(v) ? v : "today";
  } catch {
    return "today";
  }
}

/** Pick a practice scope, then start: all tracks (Continue) or one track. */
export function ScopeSheet({ open, onClose, track }: { open: boolean; onClose: () => void; track: "all" | GymTrack }) {
  const { t } = useLocale();
  const router = useRouter();
  const [scope, setScope] = useState<Scope>("today");

  useEffect(() => {
    if (open) setScope(lastScope());
  }, [open]);

  const href = track === "all" ? `/study/session?scope=${scope}` : `/study/${track}?scope=${scope}`;
  // Warm the chosen session route while the sheet is open, so Start switches screens at once.
  useEffect(() => {
    if (open) router.prefetch(href);
  }, [open, href, router]);

  const start = () => {
    try {
      localStorage.setItem(LAST_SCOPE_KEY, scope);
    } catch {
      // Not remembered; fine.
    }
    router.push(href);
  };

  return (
    <Sheet
      open={open}
      onClose={onClose}
      label={t("scope.title")}
      title={
        <>
          <h2 className="text-lg font-bold text-ink">{t("scope.title")}</h2>
          <p className="text-sm text-ink-muted">{t(track === "all" ? "scope.allTracks" : `track.${track}`)}</p>
        </>
      }
      footer={
        <motion.button type="button" whileTap={snappyTap} onClick={start}
          className="flex min-h-14 w-full items-center justify-center rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark dark:shadow-none">
          {t("scope.start")}
        </motion.button>
      }
    >
      <div className="flex flex-col gap-3 pt-1">
        <div className="flex flex-col gap-2" role="radiogroup" aria-label={t("scope.title")}>
          {SCOPES.map((s) => {
            const Icon = ICON[s];
            const active = scope === s;
            return (
              <button key={s} type="button" role="radio" aria-checked={active} onClick={() => setScope(s)}
                className="relative flex min-h-16 items-center gap-3 rounded-[20px] px-4 py-3 text-left">
                {active ? (
                  <motion.span layoutId="scope-active" transition={pillSpring} className="absolute inset-0 rounded-[20px] bg-peach/45 ring-2 ring-terracotta dark:bg-terracotta/15" aria-hidden />
                ) : (
                  <span className="absolute inset-0 rounded-[20px] bg-sand/70" aria-hidden />
                )}
                <span className={`relative grid size-10 shrink-0 place-items-center rounded-full ${active ? "bg-terracotta text-white" : "bg-surface text-ink-muted"}`}>
                  <Icon size={20} aria-hidden />
                </span>
                <span className="relative min-w-0 flex-1">
                  <span className="block font-bold text-ink">{t(`scope.${s}`)}</span>
                  <span className="block text-sm text-ink-muted">{t(`scope.${s}.hint`)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </Sheet>
  );
}
