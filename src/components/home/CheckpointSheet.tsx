"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { saveCheckpoint } from "@/app/(app)/me/actions";
import { LevelArt } from "@/components/brand/Illustration";
import { Sheet } from "@/components/shell/Sheet";
import { AVAILABLE_LEVELS } from "@/content/levels";
import type { LevelContent } from "@/content/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pillSpring, snappyTap, softSpring } from "@/lib/motion";
import {
  GYM_TRACKS,
  JLPT_LEVELS,
  PLAN_DAYS,
  PLAN_WEEKS,
  lessonIndex,
  trackCheckpoint,
  type GymTrack,
  type JlptLevel,
  type Lesson,
  type LevelPlan,
} from "@/lib/profile";

const GLYPH: Record<GymTrack, { glyph: string; color: string }> = {
  goi: { glyph: "語", color: "text-goi" },
  kanji: { glyph: "漢", color: "text-kanji" },
  grammar: { glyph: "文", color: "text-grammar dark:text-[#9DB0C6]" },
};

/** Where am I in class? Level, week, day — shared, or per track. */
export function CheckpointSheet({
  open,
  onClose,
  level,
  plan,
  content,
  onSaved,
  onFailed,
  failed = false,
}: {
  open: boolean;
  onClose: () => void;
  level: JlptLevel;
  plan: LevelPlan;
  /** The selected level's content, for the "unlocks" summary. */
  content: LevelContent | null;
  onSaved: (level: JlptLevel, checkpoint: Lesson, tracks: Partial<Record<GymTrack, Lesson>> | null) => void;
  /** A same-level save was shown optimistically and then failed: restore `before`. */
  onFailed?: (before: LevelPlan) => void;
  /** Reopened after such a failure: show the error. */
  failed?: boolean;
}) {
  const { t } = useLocale();
  const shared = trackCheckpoint({ ...plan, tracks: undefined }, "goi");
  const [lvl, setLvl] = useState<JlptLevel>(level);
  const [cp, setCp] = useState<Lesson>(shared);
  const [custom, setCustom] = useState(Boolean(plan.tracks));
  const [tracks, setTracks] = useState<Record<GymTrack, Lesson>>({
    goi: trackCheckpoint(plan, "goi"),
    kanji: trackCheckpoint(plan, "kanji"),
    grammar: trackCheckpoint(plan, "grammar"),
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  // Reopening starts from what's saved.
  useEffect(() => {
    if (!open) return;
    setLvl(level);
    setCp(trackCheckpoint({ ...plan, tracks: undefined }, "goi"));
    setCustom(Boolean(plan.tracks));
    setTracks({ goi: trackCheckpoint(plan, "goi"), kanji: trackCheckpoint(plan, "kanji"), grammar: trackCheckpoint(plan, "grammar") });
    setError(failed);
  }, [open, level, plan, failed]);

  const unlockIdx = lessonIndex(cp);
  const counts =
    content && content.level === lvl
      ? {
          kanji: content.kanji.filter((k) => lessonIndex(k) <= unlockIdx).length,
          goi: content.goi.filter((g) => lessonIndex(g) <= unlockIdx).length,
          grammar: content.grammar.filter((g) => lessonIndex(g) <= unlockIdx).length,
        }
      : null;

  const save = async () => {
    setError(false);
    const overrides = custom ? tracks : null;
    if (lvl === level) {
      // Same level: close and show the new checkpoint at once; roll back only on failure.
      const before = plan;
      onSaved(lvl, cp, overrides);
      onClose();
      const res = await saveCheckpoint(lvl, cp, overrides).catch(() => ({ ok: false }));
      if (!res.ok) onFailed?.(before);
      return;
    }
    // Switching level re-renders Home for the new level, so that waits for the server.
    setSaving(true);
    const res = await saveCheckpoint(lvl, cp, overrides);
    setSaving(false);
    if (!res.ok) {
      setError(true);
      return;
    }
    onSaved(lvl, cp, overrides);
    onClose();
  };

  return (
    <Sheet
      open={open}
      onClose={onClose}
      label={t("cp.title")}
      title={<h2 className="text-lg font-bold text-ink">{t("cp.title")}</h2>}
      footer={
        <>
          {error && <p role="alert" className="mb-2 text-center text-sm text-wrong">{t("cp.error")}</p>}
          <motion.button type="button" whileTap={snappyTap} disabled={saving} onClick={() => void save()}
            className="flex min-h-14 w-full items-center justify-center rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark disabled:opacity-60 dark:shadow-none">
            {t("cp.save")}
          </motion.button>
        </>
      }
    >
      <div className="flex flex-col gap-4 pt-1">
        <LevelArt level={lvl} className="aspect-[5/2]" sizes="(max-width: 480px) 100vw, 448px" />

        <div>
          <p className="mb-2 text-xs font-semibold text-ink-muted">{t("cp.level")}</p>
          <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label={t("cp.level")}>
            {JLPT_LEVELS.map((l) => {
              const ready = AVAILABLE_LEVELS.includes(l);
              const active = lvl === l;
              return (
                <button
                  key={l}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  disabled={!ready}
                  onClick={() => setLvl(l)}
                  className={`relative flex min-h-12 flex-col items-center justify-center rounded-[16px] text-sm font-bold transition-colors disabled:opacity-45 ${
                    active ? "text-white" : "bg-sand text-ink"
                  }`}
                >
                  {active && <motion.span layoutId="cp-level" transition={pillSpring} className="absolute inset-0 rounded-[16px] bg-terracotta" aria-hidden />}
                  <span className="relative font-serif-jp text-base">{l}</span>
                  {!ready && <span className="relative text-[10px] font-semibold">{t("me.comingSoon")}</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-ink-muted">{t("cp.week")}</p>
          <div className="flex items-center gap-2">
            <motion.button type="button" whileTap={snappyTap} aria-label={t("cp.prevWeek")} disabled={cp.week <= 1}
              onClick={() => setCp((c) => ({ ...c, week: c.week - 1 }))}
              className="grid size-10 place-items-center rounded-full bg-sand text-ink disabled:opacity-40">
              <ChevronLeft size={18} aria-hidden />
            </motion.button>
            <span className="tabular min-w-20 text-center text-lg font-bold whitespace-nowrap text-ink">{t("cp.weekN", { n: cp.week })}</span>
            <motion.button type="button" whileTap={snappyTap} aria-label={t("cp.nextWeek")} disabled={cp.week >= PLAN_WEEKS}
              onClick={() => setCp((c) => ({ ...c, week: c.week + 1 }))}
              className="grid size-10 place-items-center rounded-full bg-sand text-ink disabled:opacity-40">
              <ChevronRight size={18} aria-hidden />
            </motion.button>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold text-ink-muted">{t("cp.day")}</p>
          <div className="grid grid-cols-7 gap-1.5" role="radiogroup" aria-label={t("cp.day")}>
            {Array.from({ length: PLAN_DAYS }, (_, i) => i + 1).map((d) => {
              const active = cp.day === d;
              return (
                <button key={d} type="button" role="radio" aria-checked={active}
                  onClick={() => setCp((c) => ({ ...c, day: d }))}
                  className={`relative flex min-h-11 flex-col items-center justify-center rounded-[14px] text-sm font-bold ${active ? "text-white" : "bg-sand text-ink"}`}>
                  {active && <motion.span layoutId="cp-day" transition={pillSpring} className="absolute inset-0 rounded-[14px] bg-terracotta" aria-hidden />}
                  <span className="tabular relative">{d}</span>
                  {d === PLAN_DAYS && <span className="relative text-[9px] leading-none font-semibold">{t("cp.review")}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {counts && (
          <p className="tabular rounded-[16px] bg-washi px-3 py-2 text-sm text-ink dark:bg-sand/60">
            {t("cp.unlocks", { level: lvl, w: cp.week, d: cp.day, kanji: counts.kanji, goi: counts.goi, grammar: counts.grammar })}
          </p>
        )}

        <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3">
          <span className="font-semibold text-ink">{t("cp.custom")}</span>
          <button type="button" role="switch" aria-checked={custom}
            onClick={() => {
              // Turning it on starts every track from the checkpoint chosen above.
              if (!custom) setTracks({ goi: cp, kanji: cp, grammar: cp });
              setCustom(!custom);
            }}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${custom ? "bg-terracotta" : "bg-hairline"}`}>
            <motion.span
              aria-hidden
              className="absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow"
              animate={{ x: custom ? 20 : 0 }}
              transition={pillSpring}
            />
          </button>
        </label>

        <AnimatePresence initial={false}>
        {custom && (
          <motion.ul
            key="tracks"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={softSpring}
            className="-mt-2 flex flex-col gap-2 overflow-hidden pt-2">
            {GYM_TRACKS.map((tr) => (
              <li key={tr} className="flex items-center gap-3 rounded-[16px] bg-sand/70 px-3 py-2">
                <span lang="ja" className={`font-serif-jp text-xl ${GLYPH[tr].color}`}>{GLYPH[tr].glyph}</span>
                <span className="flex-1 font-semibold text-ink">{t(`track.${tr}`)}</span>
                <select aria-label={t("cp.trackWeek", { track: t(`track.${tr}`) })} value={tracks[tr].week}
                  onChange={(e) => setTracks((x) => ({ ...x, [tr]: { ...x[tr], week: Number(e.target.value) } }))}
                  className="tabular min-h-10 rounded-full bg-surface px-3 text-sm font-semibold text-ink">
                  {Array.from({ length: PLAN_WEEKS }, (_, i) => <option key={i} value={i + 1}>W{i + 1}</option>)}
                </select>
                <select aria-label={t("cp.trackDay", { track: t(`track.${tr}`) })} value={tracks[tr].day}
                  onChange={(e) => setTracks((x) => ({ ...x, [tr]: { ...x[tr], day: Number(e.target.value) } }))}
                  className="tabular min-h-10 rounded-full bg-surface px-3 text-sm font-semibold text-ink">
                  {Array.from({ length: PLAN_DAYS }, (_, i) => <option key={i} value={i + 1}>D{i + 1}</option>)}
                </select>
              </li>
            ))}
          </motion.ul>
        )}
        </AnimatePresence>

      </div>
    </Sheet>
  );
}
