"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeftRight, ChevronRight } from "lucide-react";
import { loadLevel } from "@/lib/content/packs";
import type { LevelContent } from "@/content/types";
import { Sheet } from "@/components/shell/Sheet";
import { confusablesFor, type PeekItem, type ResolvedConfusable } from "@/lib/confusables";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { snappyTap } from "@/lib/motion";
import { SpeakButton } from "@/components/study/SpeakButton";
import { isLevel, type JlptLevel } from "@/lib/profile";

// One load per level per page (the chunks are cached by the bundler anyway).
const cache = new Map<JlptLevel, Promise<LevelContent>>();
function content(level: JlptLevel) {
  if (!cache.has(level)) cache.set(level, loadLevel(level));
  return cache.get(level)!;
}

const TONE: Record<PeekItem["kind"], string> = {
  grammar: "text-grammar dark:text-[#9DB0C6]",
  goi: "text-goi",
  kanji: "text-kanji",
  text: "text-ink",
};

/**
 * "Don't confuse with…" (မရောထွေးပါစေနဲ့) callouts for one item, if it has
 * any. Linked items open a small peek sheet with their summary.
 */
export function ConfusableNotes({ itemId, className = "" }: { itemId: string; className?: string }) {
  const { t, locale } = useLocale();
  const [notes, setNotes] = useState<ResolvedConfusable[]>([]);
  const [peek, setPeek] = useState<PeekItem | null>(null);
  const level = itemId.split("-")[0]?.toUpperCase();

  useEffect(() => {
    let cancelled = false;
    setNotes([]);
    if (!isLevel(level)) return;
    void content(level).then((c) => !cancelled && setNotes(confusablesFor(c, itemId)));
    return () => {
      cancelled = true;
    };
  }, [itemId, level]);

  if (notes.length === 0) return null;
  return (
    <div className={`flex flex-col gap-2.5 ${className}`} onClick={(e) => e.stopPropagation()}>
      {notes.map((n) => (
        <motion.aside
          key={n.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="rounded-[18px] border border-dashed border-terracotta/40 bg-washi/80 px-3.5 py-3 dark:border-terracotta/30 dark:bg-sand/60"
        >
          <p className="flex items-center gap-1.5 text-xs font-bold text-terracotta">
            <ArrowLeftRight size={14} aria-hidden />
            <span lang={locale === "my" ? "my" : "en"} className={locale === "my" ? "text-my" : ""}>{t("confuse.title")}</span>
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {n.others.map((o) =>
              o.kind === "text" ? (
                <span key={o.key} lang="ja" className="text-jp rounded-full border border-hairline bg-surface px-3 py-1 text-sm font-semibold text-ink-muted">
                  {o.label}
                </span>
              ) : (
                <motion.button key={o.key} type="button" whileTap={snappyTap} onClick={() => setPeek(o)}
                  className={`text-jp flex min-h-9 items-center gap-0.5 rounded-full border border-hairline bg-surface pr-2 pl-3 text-sm font-semibold transition-colors hover:border-peach ${TONE[o.kind]}`}>
                  <span lang="ja">{o.label}</span>
                  <ChevronRight size={14} className="text-ink-muted" aria-hidden />
                </motion.button>
              ),
            )}
          </div>
          {locale === "my" ? (
            <p lang="my" className="text-my mt-2 text-sm leading-relaxed text-ink">{n.noteMy}</p>
          ) : (
            <p lang="en" className="mt-2 text-sm leading-relaxed text-ink">{n.noteEn}</p>
          )}
        </motion.aside>
      ))}

      <PeekSheet item={peek} level={level ?? ""} onClose={() => setPeek(null)} />
    </div>
  );
}

/** Small sheet with one item's summary: reading, meaning, formation and lesson. */
export function PeekSheet({ item, level, onClose }: { item: PeekItem | null; level: string; onClose: () => void }) {
  const { t } = useLocale();
  return (
    <Sheet open={item !== null} onClose={onClose} label={item?.label ?? ""}
      title={item && <p className="text-xs font-semibold text-ink-muted">{t(`track.${item.kind === "text" ? "grammar" : item.kind}`)}</p>}>
      {item && (
        <div className="flex flex-col items-center gap-1 pb-2 text-center">
          <p lang="ja" className={`${item.kind === "grammar" ? "font-serif-jp text-3xl" : "font-serif-jp text-[2.5rem]"} leading-tight font-semibold ${TONE[item.kind]}`}>
            {item.label}
          </p>
          {item.reading && (
            <div className="flex items-center gap-1">
              <p lang="ja" className="text-jp text-lg text-ink">{item.reading}</p>
              {item.kind !== "grammar" && <SpeakButton size={18} text={item.reading} />}
            </div>
          )}
          {item.formation && <p lang="ja" className="text-jp text-xs text-ink-muted">{item.formation}</p>}
          <p lang="my" className="text-my mt-2 text-lg font-semibold text-ink">{item.meaningMy}</p>
          <p lang="en" className="text-ink-muted">{item.meaningEn}</p>
          {item.lesson && (
            <p className="tabular mt-3 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink-muted">
              {t("confuse.lesson", { level, w: item.lesson.week, d: item.lesson.day })}
            </p>
          )}
        </div>
      )}
    </Sheet>
  );
}
