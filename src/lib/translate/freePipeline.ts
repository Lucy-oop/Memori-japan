import "server-only";

// Study Lens, $0 pipeline: kuromojin (furigana + word chips) + Memori's own
// decks and grammar matchers + DeepL (Burmese / English / Japanese).
//
// DeepL calls per translation: 2 for Japanese input (→ Burmese, → English,
// each batching the sentence with the word glosses), up to 4 for Burmese or
// English input (→ Japanese first). Input is capped at 1,500 characters.

import { AVAILABLE_LEVELS, loadLevel } from "@/content";
import type { LevelContent } from "@/content/types";
import { deeplTranslate } from "./deepl";
import { TranslateError } from "./errors";
import { findGrammar } from "./grammarMatch";
import { candidates, segmentsFor, sentenceAt, tokenize, type Candidate } from "./japanese";
import type { JlptTag, TranslateResult, VocabItem } from "./types";

const BURMESE = /[က-႟]/g;
const JAPANESE = /[぀-ヿ一-龯々]/g;

/** Which language the learner typed: whichever script dominates. */
export function detectLanguage(text: string): "ja" | "my" | "en" {
  const my = text.match(BURMESE)?.length ?? 0;
  const ja = text.match(JAPANESE)?.length ?? 0;
  if (ja === 0 && my === 0) return "en";
  return my > ja ? "my" : "ja";
}

let contentsPromise: Promise<LevelContent[]> | null = null;
const contents = () => (contentsPromise ??= Promise.all(AVAILABLE_LEVELS.map(loadLevel)));

/** A built-in card for this word (same written form and reading), with its level. */
function deckMatch(all: LevelContent[], c: Candidate) {
  for (const lc of all) {
    const g = lc.goi.find((x) => x.kana === c.reading && (x.kanji === c.word || x.kana === c.word));
    if (g) return { meaningMy: g.meaningMy, meaningEn: g.meaningEn, jlpt: lc.level as JlptTag, pos: g.pos };
    const k = lc.kanji.find((x) => x.compound === c.word && x.reading === c.reading);
    if (k) return { meaningMy: k.meaningMy, meaningEn: k.meaningEn, jlpt: lc.level as JlptTag, pos: c.pos };
  }
  return null;
}

export async function translateFree(text: string, zawgyi = false): Promise<TranslateResult> {
  const lang = detectLanguage(text);

  // 1. The Japanese text, and the translation(s) we already know.
  let japanese = text;
  let burmese = "";
  let english = "";
  if (lang === "my") {
    [japanese] = await deeplTranslate([text], "JA", "MY");
    [english] = await deeplTranslate([text], "EN-US", "MY");
    burmese = text;
  } else if (lang === "en") {
    [japanese] = await deeplTranslate([text], "JA", "EN");
    [burmese] = await deeplTranslate([text], "MY", "EN");
    english = text;
  }

  // 2. Furigana, word candidates, grammar.
  const all = await contents();
  const tokens = await tokenize(japanese);
  const words = await candidates(tokens);
  const matched = words.map((w) => ({ w, deck: deckMatch(all, w) }));
  const unknown = matched.filter((m) => !m.deck).map((m) => m.w.word);
  const grammar = findGrammar(japanese, all.flatMap((c) => c.grammar));

  // 3. One batched request per target language: the text (if still needed) + unknown words.
  const [myOut, enOut] = await Promise.all([
    deeplTranslate([...(lang === "ja" ? [japanese] : []), ...unknown], "MY", "JA"),
    deeplTranslate([...(lang === "ja" ? [japanese] : []), ...unknown], "EN-US", "JA"),
  ]);
  if (lang === "ja") {
    burmese = myOut.shift() ?? "";
    english = enOut.shift() ?? "";
  }
  const gloss = new Map(unknown.map((w, i) => [w, { my: myOut[i] ?? "", en: enOut[i] ?? "" }]));

  if (!japanese.trim() || (!burmese.trim() && !english.trim())) throw new TranslateError("failed", "DeepL returned an empty translation");

  // Examples: the sentence the word is in; its translations only when the text is one sentence.
  const single = sentenceAt(japanese, 0) === japanese.trim();
  const vocab: VocabItem[] = matched.map(({ w, deck }) => ({
    word: w.word,
    reading: w.reading,
    pos: deck?.pos ?? w.pos,
    jlpt: deck?.jlpt ?? "none",
    meaningMy: deck?.meaningMy ?? gloss.get(w.word)?.my ?? "",
    meaningEn: deck?.meaningEn ?? gloss.get(w.word)?.en ?? "",
    exampleJa: sentenceAt(japanese, w.at),
    exampleMy: single ? burmese : "",
    exampleEn: single ? english : "",
  })).filter((v) => v.meaningMy && v.meaningEn);

  return {
    sourceLanguage: lang,
    notice: zawgyi && lang === "my" ? "This Burmese looks like Zawgyi; the translation may be off. / Zawgyi စာလုံးဖြစ်နေပုံရလို့ ဘာသာပြန်တာ မှားနိုင်ပါတယ်။" : "",
    japanese,
    segments: segmentsFor(tokens),
    burmese,
    english,
    vocab,
    grammar: grammar.map((p) => ({ pattern: p.pattern, knownPattern: p.pattern, meaningMy: p.meaningMy, meaningEn: p.meaningEn })),
  };
}
