"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, RotateCcw } from "lucide-react";
import type { LevelContent } from "@/content/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { levelsOf } from "@/content/levels";
import { loadAllContentWithMine } from "@/lib/mistakesList";
import { softSpring } from "@/lib/motion";
import { getArchiveStore, type Archived } from "@/lib/progress/archiveStore";

/** Settings: cards marked "Already know", each restorable. */
export function ArchivedList({ mode }: { mode: "demo" | "supabase" }) {
  const { t } = useLocale();
  const store = useMemo(() => getArchiveStore(mode), [mode]);
  const [list, setList] = useState<Archived[]>([]);
  const [contents, setContents] = useState<LevelContent[]>([]);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    void store.list().then((l) => {
      setList(l);
      return loadAllContentWithMine(mode, levelsOf(l.map((a) => a.cardId))).then(setContents);
    });
  }, [store, mode]);

  const describe = (a: Archived) => {
    for (const c of contents) {
      if (a.track === "kanji") {
        const k = c.kanji.find((x) => x.id === a.cardId);
        if (k) return { word: k.compound, reading: k.reading, meaning: k.meaningMy, level: c.level };
      } else {
        const g = c.goi.find((x) => x.id === a.cardId);
        if (g) return { word: g.kanji ?? g.kana, reading: g.kana, meaning: g.meaningMy, level: g.week === 0 ? null : c.level };
      }
    }
    return { word: a.cardId, reading: "", meaning: "", level: null };
  };

  const restore = async (a: Archived) => {
    setBusy(a.cardId);
    await store.restore(a.track, a.cardId);
    setList((l) => l.filter((x) => !(x.track === a.track && x.cardId === a.cardId)));
    setBusy(null);
  };

  return (
    <section className="rounded-card border border-hairline bg-surface shadow-card dark:shadow-none">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className="flex min-h-14 w-full items-center justify-between px-5 text-left font-semibold text-ink">
        <span>{t("archive.title", { n: list.length })}</span>
        <ChevronDown size={18} className={`text-ink-muted transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={softSpring} className="overflow-hidden">
            {list.length === 0 ? (
              <p className="border-t border-sand px-5 py-4 text-sm text-ink-muted">{t("archive.empty")}</p>
            ) : (
              <ul>
                {list.map((a) => {
                  const d = describe(a);
                  return (
                    <li key={`${a.track}:${a.cardId}`} className="flex items-center gap-3 border-t border-sand px-5 py-2.5">
                      <div className="min-w-0 flex-1">
                        <p className="flex items-baseline gap-2">
                          <span lang="ja" className="text-jp font-semibold text-ink">{d.word}</span>
                          {d.reading && d.reading !== d.word && <span lang="ja" className="text-jp text-xs text-ink-muted">{d.reading}</span>}
                        </p>
                        {d.meaning && <p lang="my" className="text-my truncate text-sm text-ink-muted">{d.meaning}</p>}
                      </div>
                      <span className="shrink-0 rounded-full bg-sand px-2 py-0.5 text-[10px] font-bold text-ink-muted">
                        {d.level ? `${d.level} · ` : ""}{t(a.track === "goi" ? "track.goi" : "track.kanji")}
                      </span>
                      <button type="button" onClick={() => void restore(a)} disabled={busy === a.cardId}
                        aria-label={t("archive.restoreWord", { word: d.word })}
                        className="flex min-h-10 shrink-0 items-center gap-1 rounded-full px-3 text-sm font-semibold text-terracotta hover:bg-sand disabled:opacity-50">
                        <RotateCcw size={15} aria-hidden />
                        {t("archive.restore")}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
