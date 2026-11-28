"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { softSpring } from "@/lib/motion";

/** Bottom sheet on phones, centered card on wider screens. Esc / backdrop closes. */
export function Sheet({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: React.ReactNode }) {
  const { t } = useLocale();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center" role="dialog" aria-modal="true" aria-label={label}>
          <motion.button
            type="button"
            aria-label={t("study.close")}
            className="absolute inset-0 bg-ink/30 backdrop-blur-[1px] dark:bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={softSpring}
            className="relative max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-t-[28px] bg-surface p-5 pb-[max(env(safe-area-inset-bottom),1.25rem)] shadow-card md:rounded-[28px] dark:border dark:border-hairline"
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-hairline md:hidden" aria-hidden />
            <button
              type="button"
              onClick={onClose}
              aria-label={t("study.close")}
              className="absolute top-3 right-3 grid size-10 place-items-center rounded-full text-ink-muted hover:bg-sand"
            >
              <X size={20} aria-hidden />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
