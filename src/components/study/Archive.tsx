"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Archive as ArchiveIcon } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { snappyTap, softSpring } from "@/lib/motion";

/** Subtle "Already know" action on the back of Goi/Kanji cards. */
export function ArchiveButton({ onArchive }: { onArchive: () => void }) {
  const { t } = useLocale();
  return (
    <div className="flex justify-center">
      <motion.button
        type="button"
        whileTap={snappyTap}
        onClick={(e) => {
          e.stopPropagation();
          onArchive();
        }}
        className="flex min-h-10 items-center gap-1.5 rounded-full border border-hairline bg-surface/90 px-4 text-sm font-semibold text-ink-muted shadow-[0_2px_10px_rgba(47,43,39,0.08)] backdrop-blur-sm transition-colors hover:bg-sand hover:text-ink dark:shadow-none"
      >
        <ArchiveIcon size={16} aria-hidden />
        {t("archive.know")}
      </motion.button>
    </div>
  );
}

/** "Archived · Undo" for 5 seconds after archiving. */
export function UndoToast({ show, onUndo, onDismiss }: { show: boolean; onUndo: () => void; onDismiss: () => void }) {
  const { t } = useLocale();
  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(onDismiss, 5000);
    return () => clearTimeout(timer);
  }, [show, onDismiss]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={softSpring}
          className="fixed inset-x-0 bottom-[max(env(safe-area-inset-bottom),6.5rem)] z-50 mx-auto flex w-[min(calc(100%-2rem),24rem)] items-center gap-3 rounded-full bg-ink px-5 py-2.5 text-sm text-washi shadow-card"
        >
          <ArchiveIcon size={16} aria-hidden />
          <span className="flex-1">{t("archive.done")}</span>
          <button type="button" onClick={onUndo} className="min-h-9 rounded-full px-3 font-bold text-peach hover:bg-white/10 dark:text-terracotta">
            {t("archive.undo")}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
