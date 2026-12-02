"use client";

import { motion } from "framer-motion";
import { Archive as ArchiveIcon, ArchiveRestore, MousePointerClick } from "lucide-react";
import type { GoiCard, GrammarPattern, KanjiCard } from "@/content/types";
import { ConfusableNotes } from "@/components/confusables/ConfusableNotes";
import { SpeakButton } from "@/components/study/SpeakButton";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { JlptLevel } from "@/lib/profile";
import type { MyWord } from "@/lib/progress/myWordsStore";
import { snappyTap } from "@/lib/motion";

export type InspectTarget =
  | { kind: "kanji"; card: KanjiCard; level: JlptLevel }
  | { kind: "goi"; card: GoiCard; level: JlptLevel }
  | { kind: "grammar"; card: GrammarPattern; level: JlptLevel }
  | { kind: "mine"; card: MyWord; level: JlptLevel };

const INK = {
  kanji: "text-kanji",
  goi: "text-goi",
  grammar: "text-grammar dark:text-[#9DB0C6]",
  mine: "text-ink",
} as const;

/**
 * Everything about one Library item, in place: readings, kanji parts,
 * meanings, example with audio and "Already know". The sticky right pane of the
 * Library on wide screens; the body of the detail dialog on tablets.
 */
export function CardInspector({
  target,
  archived,
  onToggleArchive,
}: {
  target: InspectTarget | null;
  archived: boolean;
  onToggleArchive: () => void;
}) {
  const { t, locale } = useLocale();
  if (!target) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-card border border-dashed border-hairline p-8 text-center text-sm text-ink-muted">
        <MousePointerClick size={28} aria-hidden />
        {t("library.inspectHint")}
      </div>
    );
  }
  const my = locale === "my";
  const lesson = target.kind === "mine" ? null : target.card;
  const word =
    target.kind === "kanji" ? target.card.compound : target.kind === "goi" ? (target.card.kanji ?? target.card.kana) : target.kind === "grammar" ? target.card.pattern : target.card.word;
  const reading =
    target.kind === "kanji" ? target.card.reading : target.kind === "goi" ? (target.card.kanji ? target.card.kana : null) : target.kind === "mine" && target.card.reading !== target.card.word ? target.card.reading : null;
  const example =
    target.kind === "goi"
      ? { ja: target.card.example.ja, my: target.card.example.my, en: target.card.example.en }
      : target.kind === "grammar" && target.card.questions[0]
        ? { ja: target.card.questions[0].full, my: target.card.questions[0].translationMy, en: target.card.questions[0].translationEn }
        : target.kind === "mine" && target.card.exampleJa
          ? { ja: target.card.exampleJa, my: target.card.exampleMy, en: target.card.exampleEn }
          : null;
  const canArchive = target.kind === "kanji" || target.kind === "goi";

  return (
    <motion.article
      key={`${target.kind}:${"id" in target.card ? target.card.id : target.card.cardId}`}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 360, damping: 30 }}
      className="flex flex-col gap-4"
      aria-label={word}
    >
      <header className="flex flex-col items-center gap-1 text-center">
        <p className="text-xs font-semibold text-ink-muted">
          {t(`track.${target.kind === "mine" ? "goi" : target.kind}`)}
          {lesson && ` · ${t("confuse.lesson", { level: target.level, w: lesson.week, d: lesson.day })}`}
        </p>
        <p lang="ja" className={`font-serif-jp leading-tight font-semibold ${target.kind === "grammar" ? "text-3xl" : "text-[2.75rem]"} ${INK[target.kind]}`}>
          {word}
        </p>
        {reading && (
          <div className="flex items-center gap-1">
            <p lang="ja" className="text-jp text-lg text-ink">{reading}</p>
            <SpeakButton size={18} text={reading} />
          </div>
        )}
        {!reading && target.kind !== "grammar" && <SpeakButton size={18} text={word} />}
        {target.kind === "goi" && <p className="text-xs font-semibold text-ink-muted">{t(`pos.${target.card.pos}`)}</p>}
        {target.kind === "grammar" && <p lang="ja" className="text-jp text-sm text-ink-muted">{target.card.formation}</p>}
      </header>

      <div className="rounded-[20px] bg-sand/70 px-4 py-3 text-center">
        <p lang="my" className="text-my text-lg font-semibold text-ink">{target.card.meaningMy}</p>
        <p lang="en" className="text-ink-muted">{target.card.meaningEn}</p>
      </div>

      {target.kind === "kanji" && target.card.parts.length > 0 && (
        <section>
          <h3 className="mb-2 text-xs font-semibold text-ink-muted">{t("kanji.parts")}</h3>
          <ul className="grid gap-2 sm:grid-cols-2">
            {target.card.parts.map((p, i) => (
              <li key={`${p.char}-${i}`} className="flex items-center gap-3 rounded-2xl border border-hairline px-3 py-2">
                <span lang="ja" className="font-serif-jp text-3xl font-semibold text-kanji">{p.char}</span>
                <span className="min-w-0 text-sm">
                  <span lang="my" className="text-my block text-ink">{p.meaningMy}</span>
                  <span lang="en" className="block text-ink-muted">{p.meaningEn}</span>
                  <span lang="ja" className="text-jp block truncate text-xs text-ink-muted">
                    {[...p.on, ...p.kun].join("、")}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {target.kind === "grammar" && (
        <p lang={my ? "my" : "en"} className={`text-sm leading-relaxed text-ink ${my ? "text-my" : ""}`}>
          {my ? target.card.explanationMy : target.card.explanationEn}
        </p>
      )}

      {example && (
        <section className="rounded-[20px] border border-hairline px-4 py-3">
          <h3 className="mb-1 text-xs font-semibold text-ink-muted">{t("goi.example")}</h3>
          <div className="flex items-start gap-2">
            <p lang="ja" className="text-jp flex-1 text-lg leading-relaxed text-ink">{example.ja}</p>
            <SpeakButton size={18} text={example.ja} />
          </div>
          <p lang="my" className="text-my mt-1 text-sm text-ink">{example.my}</p>
          <p lang="en" className="text-sm text-ink-muted">{example.en}</p>
        </section>
      )}

      {target.kind !== "mine" && <ConfusableNotes itemId={target.card.id} />}

      {canArchive && (
        <motion.button
          type="button"
          whileTap={snappyTap}
          onClick={onToggleArchive}
          aria-pressed={archived}
          className={`mx-auto flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${
            archived ? "border-terracotta/50 bg-peach/40 text-terracotta dark:bg-terracotta/15" : "border-hairline text-ink-muted hover:bg-sand hover:text-ink"
          }`}
        >
          {archived ? <ArchiveRestore size={16} aria-hidden /> : <ArchiveIcon size={16} aria-hidden />}
          {archived ? t("archive.restore") : t("archive.know")}
        </motion.button>
      )}
    </motion.article>
  );
}
