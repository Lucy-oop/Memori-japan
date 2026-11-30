// Day 7 weekly test (実戦問題): a fixed 18-question paper per (level, week),
// built from that week's lessons (Kanji: Days 1–7, as the book teaches kanji
// on Day 7 too; Goi and Grammar: Days 1–6). Same paper every take; only the option
// order is reshuffled. Pure functions — no storage, no React.
//
//   漢字 reading 4 · 漢字 writing 2 · 語彙 meaning 3 · 語彙 in context 3 · 文法 6

import type { GoiCard, GrammarPattern, KanjiCard, LevelContent } from "@/content/types";
import { rng, shuffle } from "./gym";
import { PLAN_DAYS, type GymTrack, type JlptLevel } from "./profile";

export const BLANK = "（　）";

export const TEST_SECTIONS = ["kanjiRead", "kanjiWrite", "goiMeaning", "goiContext", "grammar"] as const;
export type TestSection = (typeof TEST_SECTIONS)[number];

export const SECTION_SIZES: Record<TestSection, number> = { kanjiRead: 4, kanjiWrite: 2, goiMeaning: 3, goiContext: 3, grammar: 6 };
/** Questions on a full paper (18). */
export const PAPER_SIZE = Object.values(SECTION_SIZES).reduce((a, b) => a + b, 0);
export const SECTION_TRACK: Record<TestSection, GymTrack> = {
  kanjiRead: "kanji",
  kanjiWrite: "kanji",
  goiMeaning: "goi",
  goiContext: "goi",
  grammar: "grammar",
};

export type TestQuestion = {
  /** `${section}:${itemId}` — stable for a paper. */
  id: string;
  section: TestSection;
  track: GymTrack;
  /** Kanji / Goi card id, or the grammar question id (what Mistakes tracks). */
  itemId: string;
  /** The stem: a word, a reading, a Burmese meaning, or a sentence with （　）. */
  prompt: string;
  promptLang: "ja" | "my";
  /** Small line under the stem (English meaning for 語彙 meaning). */
  promptSub?: string;
  /** Exactly four; `answer` is the correct index. */
  options: string[];
  answer: number;
  /** Shown on the results screen. */
  explain: { ja?: string; my?: string; en?: string };
};

/** Two papers per week; retakes alternate A → B → A… so every test question gets used. */
export type PaperId = "A" | "B";
export type TestPaper = { level: JlptLevel; week: number; paper: PaperId; questions: TestQuestion[] };

/** Paper for the next take, given how many times this week was taken before. */
export function paperForTake(previousTakes: number): PaperId {
  return previousTakes % 2 === 0 ? "A" : "B";
}

// ---------------------------------------------------------------- kana ---

const VOICED: Record<string, string> = {
  か: "が", き: "ぎ", く: "ぐ", け: "げ", こ: "ご",
  さ: "ざ", し: "じ", す: "ず", せ: "ぜ", そ: "ぞ",
  た: "だ", て: "で", と: "ど",
  は: "ば", ひ: "び", ふ: "ぶ", へ: "べ", ほ: "ぼ",
};
const UNVOICED: Record<string, string> = Object.fromEntries(Object.entries(VOICED).map(([a, b]) => [b, a]));
/** Where a long vowel can drop out (こう → こ, しゅう → しゅ). */
const O_U_ROW = new Set([..."おこそとのほもよろごぞどぼぽうくすつぬふむゆるぐずづぶぷょゅ"]);
/** Where a long vowel is plausibly added (こ → こう, しょ → しょう); not after plain u-row (よやく → よやくう). */
const LENGTHENS = new Set([..."こそとのほもよろごぞどぼぽょゅ"]);
/** No っ after a vowel, ん or another っ (ほうっこく). */
const NO_SOKUON_AFTER = new Set([..."あいうえおんっー"]);
const E_ROW = new Set([..."えけせてねへめれげぜでべぺ"]);
const SOKUON_BEFORE = new Set([..."かきくけこさしすせそたちてとぱぴぷぺぽ"]);
const SMALL_TO_BIG: Record<string, string> = { ゃ: "や", ゅ: "ゆ", ょ: "よ" };

/**
 * Near-miss readings, as on the real exam: long ↔ short vowel, voiced ↔
 * unvoiced, small っ added or dropped, small ゃゅょ written big. Grouped by
 * kind so a question can mix kinds.
 */
export function nearMissReadings(reading: string): string[][] {
  const chars = [...reading];
  const set = (i: number, c: string) => [...chars.slice(0, i), c, ...chars.slice(i + 1)].join("");
  const del = (i: number) => [...chars.slice(0, i), ...chars.slice(i + 1)].join("");
  const ins = (i: number, c: string) => [...chars.slice(0, i), c, ...chars.slice(i)].join("");
  const longShort: string[] = [];
  const voicing: string[] = [];
  const sokuon: string[] = [];
  const small: string[] = [];
  chars.forEach((c, i) => {
    const prev = chars[i - 1];
    const next = chars[i + 1];
    if (c === "う" && prev && O_U_ROW.has(prev)) longShort.push(del(i));
    else if (c === "い" && prev && E_ROW.has(prev)) longShort.push(del(i));
    else if (LENGTHENS.has(c) && next !== "う" && next !== "ゃ" && next !== "ゅ" && next !== "ょ") longShort.push(ins(i + 1, "う"));
    if (VOICED[c]) voicing.push(set(i, VOICED[c]));
    else if (UNVOICED[c]) voicing.push(set(i, UNVOICED[c]));
    if (c === "っ") sokuon.push(del(i));
    else if (i > 0 && SOKUON_BEFORE.has(c) && !NO_SOKUON_AFTER.has(prev)) sokuon.push(ins(i, "っ"));
    if (SMALL_TO_BIG[c]) small.push(set(i, SMALL_TO_BIG[c]));
  });
  const clean = (list: string[]) => [...new Set(list)].filter((r) => r !== reading && r.length > 0);
  return [clean(longShort), clean(voicing), clean(sokuon), clean(small)];
}

/** Take up to `n` from groups, one per group in turn (shuffled), so the mix varies. */
function roundRobin(groups: string[][], n: number, rand: () => number, exclude: Set<string>): string[] {
  const queues = shuffle(groups.map((g) => shuffle(g, rand)), rand);
  const out: string[] = [];
  while (out.length < n && queues.some((q) => q.length > 0)) {
    for (const q of queues) {
      const next = q.shift();
      if (next !== undefined && !exclude.has(next) && !out.includes(next)) out.push(next);
      if (out.length === n) break;
    }
  }
  return out;
}

// ------------------------------------------------------------- builders ---

function fill(correct: string, distractors: string[], backup: string[], rand: () => number): string[] | null {
  const opts = [correct];
  for (const d of [...distractors, ...shuffle(backup, rand)]) {
    if (opts.length === 4) break;
    if (d && !opts.includes(d)) opts.push(d);
  }
  return opts.length === 4 ? opts : null;
}

function kanjiRead(card: KanjiCard, pool: KanjiCard[], rand: () => number): TestQuestion | null {
  const near = roundRobin(nearMissReadings(card.reading), 3, rand, new Set(pool.map((k) => k.reading)));
  const options = fill(card.reading, near, pool.filter((k) => k.id !== card.id).map((k) => k.reading), rand);
  if (!options) return null;
  return {
    id: `kanjiRead:${card.id}`, section: "kanjiRead", track: "kanji", itemId: card.id,
    prompt: card.compound, promptLang: "ja", options, answer: 0,
    explain: { ja: `${card.compound}（${card.reading}）`, my: card.meaningMy, en: card.meaningEn },
  };
}

/** Same-sound swaps: replace one kanji with another of the same on'yomi (駐車場 → 注車場). */
function sameSoundSwaps(card: KanjiCard, all: KanjiCard[]): string[] {
  const byOn = new Map<string, Set<string>>();
  for (const k of all) for (const p of k.parts) for (const on of p.on) (byOn.get(on) ?? byOn.set(on, new Set()).get(on)!).add(p.char);
  const chars = [...card.compound];
  const real = new Set(all.map((k) => k.compound));
  const out: string[] = [];
  card.parts.forEach((part) => {
    const i = chars.indexOf(part.char);
    if (i < 0) return;
    for (const on of part.on)
      for (const c of byOn.get(on) ?? []) {
        if (c === part.char) continue;
        const swapped = [...chars.slice(0, i), c, ...chars.slice(i + 1)].join("");
        if (!real.has(swapped)) out.push(swapped);
      }
  });
  return [...new Set(out)];
}

function kanjiWrite(card: KanjiCard, pool: KanjiCard[], all: KanjiCard[], rand: () => number): TestQuestion | null {
  const swaps = shuffle(sameSoundSwaps(card, all), rand).slice(0, 3);
  const options = fill(card.compound, swaps, pool.filter((k) => k.id !== card.id && k.compound.length === card.compound.length).map((k) => k.compound), rand)
    ?? fill(card.compound, swaps, all.filter((k) => k.id !== card.id).map((k) => k.compound), rand);
  if (!options) return null;
  return {
    id: `kanjiWrite:${card.id}`, section: "kanjiWrite", track: "kanji", itemId: card.id,
    prompt: card.reading, promptLang: "ja", options, answer: 0,
    explain: { ja: `${card.reading} → ${card.compound}`, my: card.meaningMy, en: card.meaningEn },
  };
}

const written = (g: GoiCard) => g.kanji ?? g.kana;

function goiDistractors(card: GoiCard, pool: GoiCard[], all: GoiCard[], rand: () => number): string[] {
  const samePos = (list: GoiCard[]) => shuffle(list.filter((g) => g.id !== card.id && g.pos === card.pos).map(written), rand);
  return [...samePos(pool), ...samePos(all)];
}

function goiMeaning(card: GoiCard, pool: GoiCard[], all: GoiCard[], rand: () => number): TestQuestion | null {
  const options = fill(written(card), goiDistractors(card, pool, all, rand), all.filter((g) => g.id !== card.id).map(written), rand);
  if (!options) return null;
  return {
    id: `goiMeaning:${card.id}`, section: "goiMeaning", track: "goi", itemId: card.id,
    prompt: card.meaningMy, promptLang: "my", promptSub: card.meaningEn, options, answer: 0,
    explain: { ja: card.kanji ? `${card.kanji}（${card.kana}）` : card.kana, my: card.meaningMy, en: card.meaningEn },
  };
}

/** The example sentence with the word blanked — only when it appears there unchanged. */
export function canBlank(card: GoiCard): boolean {
  const w = written(card);
  return card.example.ja.includes(w) && card.example.ja.split(w).length === 2;
}

function goiContext(card: GoiCard, pool: GoiCard[], all: GoiCard[], rand: () => number): TestQuestion | null {
  if (!canBlank(card)) return null;
  const w = written(card);
  const others = goiDistractors(card, pool, all, rand).filter((d) => !card.example.ja.includes(d));
  const options = fill(w, others, [], rand);
  if (!options) return null;
  return {
    id: `goiContext:${card.id}`, section: "goiContext", track: "goi", itemId: card.id,
    prompt: card.example.ja.replace(w, BLANK), promptLang: "ja", options, answer: 0,
    explain: { ja: card.example.ja, my: card.example.my, en: card.example.en },
  };
}

function grammarQ(p: GrammarPattern): TestQuestion {
  const q = p.test ?? p.questions[p.questions.length - 1];
  return {
    id: `grammar:${q.id}`, section: "grammar", track: "grammar", itemId: q.id,
    prompt: q.sentence, promptLang: "ja", options: [...q.options], answer: q.answer,
    explain: { ja: q.full, my: q.translationMy, en: q.translationEn },
  };
}

// --------------------------------------------------------------- paper ---

const STUDY_DAYS = Array.from({ length: PLAN_DAYS - 1 }, (_, i) => i + 1);
const ALL_DAYS = Array.from({ length: PLAN_DAYS }, (_, i) => i + 1);

/**
 * One item per day (Days 1–6). Each day's items are shuffled the same way for
 * both papers; Paper A takes the first (preferring `ok` items), Paper B the
 * second — so the two papers don't overlap. Days with nothing are skipped.
 */
function onePerDay<T extends { day: number }>(items: T[], rand: () => number, slot: number, ok: (t: T) => boolean = () => true, days = STUDY_DAYS): T[] {
  return days.flatMap((d) => {
    const today = shuffle(items.filter((i) => i.day === d), rand);
    const ranked = [...today.filter(ok), ...today.filter((t) => !ok(t))];
    const pick = ranked[slot] ?? ranked[0];
    return pick ? [pick] : [];
  });
}

/** The fixed paper for one week. Fewer questions only if the week lacks content. */
export function buildPaper(content: LevelContent, week: number, paper: PaperId = "A"): TestPaper {
  // Picking uses the same stream for both papers; distractors get their own.
  const pickRand = rng(`week-test:${content.level}:w${week}`);
  const rand = rng(`week-test:${content.level}:w${week}:${paper}`);
  const slot = paper === "A" ? 0 : 1;
  const inWeek = <T extends { week: number; day: number }>(list: T[], lastDay = PLAN_DAYS - 1) => list.filter((i) => i.week === week && i.day <= lastDay);
  const kanji = inWeek(content.kanji, PLAN_DAYS);
  const goi = inWeek(content.goi);
  const grammar = inWeek(content.grammar);
  const questions: TestQuestion[] = [];

  // 漢字: one card per day; the two with the best same-sound swaps become writing questions.
  const kPicks = onePerDay(kanji, pickRand, slot, undefined, ALL_DAYS);
  const writeIds = new Set(
    [...kPicks]
      .sort((a, b) => sameSoundSwaps(b, content.kanji).length - sameSoundSwaps(a, content.kanji).length || a.day - b.day)
      .slice(0, SECTION_SIZES.kanjiWrite)
      .map((k) => k.id),
  );
  const reads = kPicks.filter((k) => !writeIds.has(k.id)).slice(0, SECTION_SIZES.kanjiRead);
  for (const k of reads) push(kanjiRead(k, kanji, rand));
  for (const k of kPicks.filter((k) => writeIds.has(k.id))) push(kanjiWrite(k, kanji, content.kanji, rand));

  // 語彙: one word per day, preferring words whose example can be blanked; first 3 blankable → context.
  const gPicks = onePerDay(goi, pickRand, slot, canBlank);
  const ctxIds = new Set(gPicks.filter(canBlank).slice(0, SECTION_SIZES.goiContext).map((g) => g.id));
  const meaning = gPicks.filter((g) => !ctxIds.has(g.id)).slice(0, SECTION_SIZES.goiMeaning);
  for (const g of meaning) push(goiMeaning(g, goi, content.goi, rand));
  for (const g of gPicks.filter((g) => ctxIds.has(g.id))) push(goiContext(g, goi, content.goi, rand));

  // 文法: one pattern per day.
  for (const p of onePerDay(grammar, pickRand, slot)) push(grammarQ(p));

  return { level: content.level, week, paper, questions };

  function push(q: TestQuestion | null) {
    if (q) questions.push(q);
  }
}

/** A take: same questions, options reshuffled with this take's seed. */
export function shuffleTake(paper: TestPaper, seed: string): TestQuestion[] {
  const rand = rng(`take:${seed}`);
  return paper.questions.map((q) => {
    const order = shuffle([0, 1, 2, 3], rand);
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
  });
}

export type TrackScore = { right: number; total: number };
export type TestScore = Record<GymTrack, TrackScore>;

export function scoreTake(questions: TestQuestion[], answers: (number | null)[]): { score: TestScore; missed: TestQuestion[] } {
  const score: TestScore = { kanji: { right: 0, total: 0 }, goi: { right: 0, total: 0 }, grammar: { right: 0, total: 0 } };
  const missed: TestQuestion[] = [];
  questions.forEach((q, i) => {
    score[q.track].total += 1;
    if (answers[i] === q.answer) score[q.track].right += 1;
    else missed.push(q);
  });
  return { score, missed };
}

/** Where "Move on" goes: next week Day 1, or null after the last week. */
export function nextWeekStart(week: number, lastWeek: number): { week: number; day: number } | null {
  return week < lastWeek ? { week: week + 1, day: 1 } : null;
}
