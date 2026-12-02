"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { sheetSpring } from "@/lib/motion";
import { TABLET_QUERY, useMedia } from "@/lib/useBreakpoint";

/**
 * Bottom sheet on phones; a centered floating dialog on tablets and up (700px+). Esc / backdrop closes.
 * With `title` / `footer`, the header (handle, title, ✕) and footer stay pinned
 * and only the body scrolls.
 */
export function Sheet({
  open,
  onClose,
  label,
  title,
  footer,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  title?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { t } = useLocale();
  // Rendered into <body> so a transformed ancestor (the 3D flashcard) can't trap `fixed`.
  const [mounted, setMounted] = useState(false);
  const dialog = useMedia(TABLET_QUERY);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center" role="dialog" aria-modal="true" aria-label={label}>
          <motion.button
            type="button"
            aria-label={t("study.close")}
            className="absolute inset-0 bg-ink/30 backdrop-blur-sm md:bg-ink/25 md:backdrop-blur-md dark:bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            initial={dialog ? { opacity: 0, scale: 0.96, y: 12 } : { y: "100%" }}
            animate={dialog ? { opacity: 1, scale: 1, y: 0 } : { y: 0 }}
            exit={dialog ? { opacity: 0, scale: 0.97, y: 8 } : { y: "100%" }}
            transition={sheetSpring}
            className="relative flex max-h-[88dvh] w-full max-w-md flex-col overflow-hidden rounded-t-[28px] bg-surface shadow-card md:mx-6 md:max-h-[min(80dvh,46rem)] md:max-w-lg md:rounded-3xl md:shadow-[0_24px_64px_rgba(47,43,39,0.18)] dark:border dark:border-hairline"
          >
            <header className="shrink-0 px-5 pt-3">
              <div className="mx-auto h-1 w-10 rounded-full bg-hairline md:hidden" aria-hidden />
              <div className="flex min-h-12 items-center gap-3 pt-1">
                <div className="min-w-0 flex-1">{title}</div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t("study.close")}
                  className="-mr-2 grid size-10 shrink-0 place-items-center rounded-full text-ink-muted hover:bg-sand"
                >
                  <X size={20} aria-hidden />
                </button>
              </div>
            </header>
            <div className={`scrollbar-none min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5 ${footer ? "pb-3" : "pb-[max(env(safe-area-inset-bottom),1.25rem)]"}`}>
              {children}
            </div>
            {footer && (
              <footer className="shrink-0 border-t border-sand px-5 pt-3 pb-[max(env(safe-area-inset-bottom),1.25rem)]">{footer}</footer>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
