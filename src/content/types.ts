// Built-in study content. Original material organised by JLPT level and the
// 6-week × 7-day plan (day 7 of each week is a review day: no new items).
// Burmese (`*My`) text is a draft until a native speaker has reviewed it.

import type { JlptLevel } from "@/lib/profile";

export type LessonRef = {
  level: JlptLevel;
  /** 1–6 */
  week: number;
  /** 1–7. Day 7 is the review + test day: no new Goi or Grammar, but the 漢字 book teaches kanji on it too. */
  day: number;
};

// ---------------------------------------------------------------- Kanji ---

export type KanjiPart = {
  char: string;
  meaningEn: string;
  meaningMy: string;
  /** On'yomi in katakana. */
  on: string[];
  /** Kun'yomi in hiragana; okurigana after a "・" (e.g. "う・ける"). */
  kun: string[];
};

export type KanjiCard = LessonRef & {
  /** Stable id, e.g. "n3-k-chuushajou". Never change once shipped. */
  id: string;
  compound: string;
  /** Hiragana reading of the whole compound. */
  reading: string;
  meaningEn: string;
  meaningMy: string;
  /** One entry per kanji character in `compound`, in order. */
  parts: KanjiPart[];
};

// ------------------------------------------------------------------ Goi ---

export type PartOfSpeech =
  | "noun"
  | "verb"
  | "suru-verb"
  | "i-adjective"
  | "na-adjective"
  | "adverb"
  | "expression"
  | "conjunction"
  | "counter";

export type ExampleSentence = {
  ja: string;
  /** Full hiragana reading of `ja` (for audio fallback and furigana). */
  reading: string;
  en: string;
  my: string;
};

export type GoiCard = LessonRef & {
  /** Stable id, e.g. "n3-v-chuusha". */
  id: string;
  /** The word in hiragana/katakana — the answer the learner recalls. */
  kana: string;
  /** Standard written form with kanji, or null for kana-only words. */
  kanji: string | null;
  pos: PartOfSpeech;
  /** Primary meaning shown on the card front. */
  meaningMy: string;
  meaningEn: string;
  example: ExampleSentence;
};

// -------------------------------------------------------------- Grammar ---

/** 問題2 (文の組み立て) slots: three plain ones and the ★ one, written in `sentence`. */
export const ORDER_SLOT = "＿＿＿";
export const ORDER_STAR = "＿★＿";

export type GrammarQuestion = {
  /** Stable id, e.g. "n3-g-bakari-q1". */
  id: string;
  /**
   * Japanese sentence. 問題1 (文法形式の判断): one blank written as "（　）".
   * 問題2 (文の組み立て, when `order` is set): four slots, ORDER_SLOT ×3 and ORDER_STAR ×1.
   */
  sentence: string;
  /** Exactly four choices (問題2: the four pieces, shuffled). */
  options: [string, string, string, string];
  /** Index of the correct option (問題2: the piece that goes in ★). */
  answer: 0 | 1 | 2 | 3;
  /** The full sentence with the blank filled in (問題2: the pieces in order). */
  full: string;
  /** 問題2 only: the option indexes in sentence order (slot 1 → slot 4). */
  order?: [number, number, number, number];
  translationEn: string;
  translationMy: string;
};

export type SakubunItem = {
  /** Stable id, e.g. "n3-g-bakari-s1". */
  id: string;
  /** Prompt the learner translates into Japanese. */
  my: string;
  en: string;
  /** Model answer. */
  answer: string;
  /** Part of `answer` to highlight (the pattern in use). Must be a substring of `answer`. */
  highlight: string;
  /** Other acceptable answers. */
  alternatives: string[];
  /** Optional vocabulary hints. */
  hints: { ja: string; reading: string }[];
};

export type GrammarPattern = LessonRef & {
  /** Stable id, e.g. "n3-g-bakari". */
  id: string;
  /** The pattern as learners see it, e.g. "〜てばかりいる". */
  pattern: string;
  /** How it attaches, e.g. "V-て + ばかりいる". */
  formation: string;
  meaningEn: string;
  meaningMy: string;
  explanationEn: string;
  explanationMy: string;
  /** Exactly three. */
  questions: GrammarQuestion[];
  /** Exactly three. */
  sakubun: SakubunItem[];
  /**
   * One exam-style question kept for the Day 7 test only (never in daily
   * quizzes), id "<pattern id>-t1". Lives in <level>/tests.ts.
   */
  test?: GrammarQuestion;
};

/** Every MC question of a pattern, the Day 7 test question included (for id lookups). */
export function allQuestions(p: GrammarPattern): GrammarQuestion[] {
  return p.test ? [...p.questions, p.test] : p.questions;
}

// ------------------------------------------------------- Confusables ---

/** An item in a "Don't confuse with…" note: a deck item, or plain text for one not in the decks. */
export type ConfusableRef =
  | { kind: "grammar" | "goi" | "kanji"; id: string }
  | { text: string; reading?: string; meaningMy: string; meaningEn: string };

/** One note about items learners mix up. Shown on every deck item it names. */
export type Confusable = {
  /** Stable id, e.g. "n3-c-okage-sei". */
  id: string;
  items: ConfusableRef[];
  /** Spoken Burmese, 1–3 short sentences. */
  noteMy: string;
  noteEn: string;
};

// ---------------------------------------------------------------- Level ---

export type LevelContent = {
  level: JlptLevel;
  kanji: KanjiCard[];
  goi: GoiCard[];
  grammar: GrammarPattern[];
  /** "Don't confuse with…" notes (selective, high-signal). */
  confusables?: Confusable[];
};

/** The sentence with every blank / slot filled: 問題1 with the answer, 問題2 with the pieces in order. */
export function filledSentence(q: Pick<GrammarQuestion, "sentence" | "options" | "answer" | "order">): string {
  if (!q.order) return q.sentence.replace("（　）", q.options[q.answer]);
  let k = 0;
  return q.sentence.replace(/＿＿＿|＿★＿/g, () => q.options[q.order![k++]]);
}
