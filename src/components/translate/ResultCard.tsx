"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy, Info, Plus } from "lucide-react";
import { CenteredAudioRow, NoVoiceNote, SpeakButton, useStopSpeechOn } from "@/components/study/SpeakButton";
import { PatternNote } from "@/components/study/GrammarQuiz";
import type { GrammarPattern } from "@/content/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { fadeUp, snappyTap, stagger } from "@/lib/motion";
import type { BuiltinMatch } from "@/lib/translate/match";
import type { GrammarItem, TranslateResult, VocabItem } from "@/lib/translate/types";
import { Sheet } from "@/components/shell/Sheet";

export type VocabView = VocabItem & { key: string; match: BuiltinMatch | null; saved: boolean };
export type GrammarView = GrammarItem & { match: GrammarPattern | null };

/** Japanese with furigana (<ruby>) from the model's segments. */
function Furigana({ segments }: { segments: TranslateResult["segments"] }) {
  return (
    <>
      {segments.map((s, i) =>
        s.reading ? (
          <ruby key={i} className="[ruby-align:center] [ruby-position:over]">
            {s.text}
            <rt className="text-[0.55em] font-normal whitespace-nowrap text-ink-muted [ruby-align:center]">{s.reading}</rt>
          </ruby>
        ) : (
          <span key={i}>{s.text}</span>
        ),
      )}
    </>
  );
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const { t } = useLocale();
  const [done, setDone] = useState(false);
  return (
    <motion.button
      type="button"
      whileTap={snappyTap}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        } catch {
          // Clipboard blocked: nothing to do.
        }
      }}
      aria-label={done ? t("lens.copied") : label}
      className="grid size-11 shrink-0 place-items-center rounded-full text-ink-muted transition-colors hover:bg-sand hover:text-ink"
    >
      {done ? <Check size={18} className="text-correct" aria-hidden /> : <Copy size={18} aria-hidden />}
    </motion.button>
  );
}

export function ResultCard({
  result,
  sample,
  vocab,
  grammar,
  onToggleSave,
  busyKey,
  kanaDefault = false,
}: {
  result: TranslateResult;
  sample: boolean;
  vocab: VocabView[];
  grammar: GrammarView[];
  onToggleSave: (v: VocabView) => void;
  busyKey: string | null;
  /** Show the full hiragana line from the start (photo translations). */
  kanaDefault?: boolean;
}) {
  const { t, locale } = useLocale();
  const [wordKey, setWordKey] = useState<string | null>(null);
  const [grammarIdx, setGrammarIdx] = useState<number | null>(null);
  const [showKana, setShowKana] = useState(kanaDefault);
  // The whole sentence in kana: each piece's reading, or the piece itself.
  const kana = result.segments.map((s) => s.reading || s.text).join("");
  const hasKanji = result.segments.some((s) => s.reading);
  const word = vocab.find((v) => v.key === wordKey) ?? null;
  const gram = grammarIdx === null ? null : grammar[grammarIdx];
  // Opening/closing a sheet or a new result stops any audio.
  useStopSpeechOn(`${result.japanese}|${wordKey}|${grammarIdx}`);

  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      animate="show"
      className="relative overflow-hidden rounded-[28px] bg-surface shadow-card dark:border dark:border-hairline dark:shadow-none"
    >
      {sample && (
        <p className="bg-peach/40 px-5 py-1.5 text-center text-xs font-semibold text-terracotta-dark dark:bg-terracotta/15 dark:text-terracotta">
          {t("lens.sampleRibbon")}
        </p>
      )}
      <div className="flex flex-col gap-4 p-5">
        {result.notice && (
          <motion.p variants={fadeUp} className="flex gap-2 rounded-[16px] bg-sand px-3 py-2 text-sm text-ink">
            <Info size={16} className="mt-0.5 shrink-0 text-ink-muted" aria-hidden />
            {result.notice}
          </motion.p>
        )}

        {result.japanese && (
          <motion.div variants={fadeUp} className="flex items-start gap-1">
            <p lang="ja" className="text-jp flex-1 text-xl leading-[2.1] text-ink">
              <Furigana segments={result.segments} />
            </p>
            <div className="flex flex-col">
              <SpeakButton text={result.japanese} />
              <CopyButton text={result.japanese} label={t("lens.copyJa")} />
            </div>
          </motion.div>
        )}
        {result.japanese && hasKanji && (
          <motion.div variants={fadeUp} className="-mt-2">
            <button type="button" role="switch" aria-checked={showKana} aria-label={t("lens.kanaToggle")} onClick={() => setShowKana((k) => !k)}
              className={`flex min-h-8 items-center rounded-full px-3 text-xs font-bold transition-colors ${showKana ? "bg-goi-soft text-goi dark:bg-goi/15" : "bg-sand text-ink-muted hover:text-ink"}`}>
              <span lang="ja">{t("lens.kana")}</span>
            </button>
            {showKana && (
              <p lang="ja" className="text-jp mt-1.5 rounded-[14px] bg-washi px-3 py-2 text-base leading-relaxed text-ink-muted dark:bg-sand/60">
                {kana}
              </p>
            )}
          </motion.div>
        )}
        <NoVoiceNote />

        <motion.div variants={fadeUp} className="flex items-start gap-1 border-t border-sand pt-4">
          <div className="flex-1">
            <p lang="my" className="text-my text-lg text-ink">{result.burmese}</p>
            <p lang="en" className="mt-1 text-ink-muted">{result.english}</p>
          </div>
          <CopyButton text={result.burmese} label={t("lens.copyMy")} />
        </motion.div>

        {vocab.length > 0 && (
          <motion.div variants={fadeUp}>
            <p className="mb-2 text-xs font-semibold text-ink-muted">{t("lens.words")}</p>
            <ul className="flex flex-wrap gap-2">
              {vocab.map((v) => (
                <li key={v.key}>
                  <motion.button
                    type="button"
                    whileTap={snappyTap}
                    onClick={() => setWordKey(v.key)}
                    className={`flex min-h-10 items-center gap-1.5 rounded-full py-1 pr-1.5 pl-3 text-sm transition-colors ${
                      v.saved ? "bg-correct-soft text-ink dark:bg-correct/20" : "bg-goi-soft text-ink dark:bg-goi/15"
                    }`}
                  >
                    <span lang="ja" className="text-jp font-semibold">{v.word}</span>
                    {v.word !== v.reading && <span lang="ja" className="text-jp text-xs text-ink-muted">{v.reading}</span>}
                    {v.jlpt !== "none" && <span className="rounded-full bg-surface/80 px-1.5 text-[10px] font-bold text-ink-muted">{v.jlpt}</span>}
                    <span className={`grid size-7 place-items-center rounded-full ${v.saved ? "bg-correct text-white" : "bg-surface text-goi"}`} aria-hidden>
                      {v.saved ? <Check size={14} strokeWidth={3} /> : <Plus size={14} strokeWidth={3} />}
                    </span>
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {grammar.length > 0 && (
          <motion.div variants={fadeUp}>
            <p className="mb-2 text-xs font-semibold text-ink-muted">{t("lens.grammar")}</p>
            <ul className="flex flex-wrap gap-2">
              {grammar.map((g, i) => (
                <li key={`${g.pattern}-${i}`}>
                  <motion.button
                    type="button"
                    whileTap={snappyTap}
                    onClick={() => setGrammarIdx(i)}
                    className="flex min-h-10 items-center gap-1.5 rounded-full bg-grammar-soft px-3 text-sm text-grammar dark:bg-grammar/30 dark:text-[#9DB0C6]"
                  >
                    <span lang="ja" className="font-serif-jp font-semibold">{g.pattern}</span>
                    {g.match && <ArrowRight size={14} aria-hidden />}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>

      <Sheet open={word !== null} onClose={() => setWordKey(null)} label={word?.word ?? ""}>
        {word && (
          <div className="flex flex-col gap-4 pt-2">
            <div className="flex flex-col items-center text-center">
              <span className="rounded-full bg-goi-soft px-3 py-1 text-xs font-bold text-goi dark:bg-goi/15">{t(`pos.${word.pos}`)}</span>
              <div className="mt-2 w-full">
                <CenteredAudioRow text={word.reading}>
                  <p lang="ja" className="text-jp text-[2rem] leading-tight font-semibold text-ink">{word.reading}</p>
                </CenteredAudioRow>
              </div>
              {word.word !== word.reading && <p lang="ja" className="font-serif-jp text-xl font-semibold text-ink-muted">{word.word}</p>}
              <p lang="my" className="text-my mt-2 text-lg font-semibold text-ink">{word.meaningMy}</p>
              <p lang="en" className="text-ink-muted">{word.meaningEn}</p>
            </div>
            {word.exampleJa && (
              <div className="rounded-[18px] bg-washi p-3 dark:bg-sand/60">
                <div className="flex items-start gap-1">
                  <p lang="ja" className="text-jp flex-1 text-ink">{word.exampleJa}</p>
                  <SpeakButton size={18} text={word.exampleJa} />
                </div>
                <p lang="my" className="text-my text-sm text-ink">{word.exampleMy}</p>
                <p lang="en" className="text-sm text-ink-muted">{word.exampleEn}</p>
              </div>
            )}
            <p className="text-center text-xs text-ink-muted">
              {word.match
                ? t("lens.builtin", { level: word.match.card.level, track: t(word.match.track === "goi" ? "track.goi" : "track.kanji") })
                : t("lens.personal")}
            </p>
            <motion.button
              type="button"
              whileTap={snappyTap}
              disabled={busyKey === word.key}
              onClick={() => onToggleSave(word)}
              className={`flex min-h-14 w-full items-center justify-center gap-2 rounded-full px-6 font-semibold transition-colors disabled:opacity-60 ${
                word.saved ? "bg-sand text-ink hover:bg-hairline" : "bg-terracotta text-white shadow-cta hover:bg-terracotta-dark dark:shadow-none"
              }`}
            >
              {word.saved ? <Check size={20} aria-hidden /> : <Plus size={20} aria-hidden />}
              {t(word.saved ? "lens.unsave" : "lens.save")}
            </motion.button>
          </div>
        )}
      </Sheet>

      <Sheet open={gram !== null} onClose={() => setGrammarIdx(null)} label={gram?.pattern ?? ""}>
        {gram &&
          (gram.match ? (
            <div className="pt-2">
              <PatternNote pattern={gram.match} locale={locale} />
            </div>
          ) : (
            <div className="flex flex-col gap-2 pt-2">
              <p lang="ja" className="font-serif-jp text-xl font-semibold text-grammar dark:text-[#9DB0C6]">{gram.pattern}</p>
              <p lang="my" className="text-my text-ink">{gram.meaningMy}</p>
              <p lang="en" className="text-ink-muted">{gram.meaningEn}</p>
              <p className="mt-2 text-xs text-ink-muted">{t("lens.notInDeck")}</p>
            </div>
          ))}
      </Sheet>
    </motion.section>
  );
}
