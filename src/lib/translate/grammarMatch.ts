// Study Lens (free pipeline): find Memori's built-in grammar patterns in a
// Japanese text. Hand-tuned regexes per pattern id — specific enough to avoid
// obvious false positives (せいで inside 先生で, ように inside ようになる).

import type { GrammarPattern } from "@/content/types";

export const GRAMMAR_MATCHERS: Record<string, RegExp> = {
  // W1
  "n3-g-te-bakari": /[てで]ばかり(い|じゃ|で(?!なく))/,
  "n3-g-tokoro-da": /(る|た|てい|でい)ところ(だ|です|な|で|でし)/,
  "n3-g-uchi-ni": /うちに/,
  "n3-g-saichuu-ni": /最中/,
  "n3-g-ni-yotte": /によ(って|る|り)/,
  "n3-g-ni-tsuite": /につい(て|ての)/,
  "n3-g-you-ni": /ように(?!な[るっりれ]|す|し)/,
  "n3-g-you-ni-suru": /ように(する|して|しま|しよ|した|しな)/,
  "n3-g-koto-ni-suru": /ことに(する|した|しま|しよ|しよう)/,
  "n3-g-koto-ni-naru": /ことに(なる|なっ|なり|なれ)/,
  "n3-g-wake-da": /わけ(だ|です)/,
  "n3-g-wake-dewa-nai": /わけ(では|じゃ)(ない|あり|なく)/,
  // W2
  "n3-g-bakari-de-naku": /ばかり(で|じゃ)なく/,
  "n3-g-sae": /さえ/,
  "n3-g-tabi-ni": /(たび|度)に/,
  "n3-g-tsuide-ni": /ついでに/,
  "n3-g-ppoi": /っぽ[いくかけさ]/,
  "n3-g-rashii": /らし[いくさ]/,
  "n3-g-okage-de": /おかげ(で|だ|です|さま)/,
  "n3-g-sei-de": /(?<=[いたなの])せい(で|だ|か)/,
  "n3-g-ni-totte": /にとって/,
  "n3-g-ni-taishite": /に対(し|する)/,
  "n3-g-te-mo-kamawanai": /[てで]も(構|かま)[わい]/,
  "n3-g-hazu-ga-nai": /はず(が|は)(ない|あり)/,
  // W3
  "n3-g-koto-wa-nai": /(?<!な[いく])ことは(ない|ありません)/,
  "n3-g-wake-ni-wa-ikanai": /わけにはいか/,
  "n3-g-you-to-suru": /[おこそとのほもよろごぞどぼぽょ]うと(する|した|して|しても|したら|しな|しま)/,
  "n3-g-ba-hodo": /(ば|れば|ければ)[^、。]{1,6}?ほど/,
  "n3-g-toori-ni": /(とおり|通り|どおり)(に|だ|です|の|、)/,
  "n3-g-mama": /まま/,
  "n3-g-kke": /っけ/,
  "n3-g-zu-ni": /ずに/,
  "n3-g-kara-koso": /からこそ/,
  "n3-g-ni-kurabete": /に(比|くら)べ/,
  "n3-g-furi-o-suru": /ふりを/,
  "n3-g-gachi": /がち/,
  // W4
  "n3-g-you-ni-naru": /ように(なる|なっ|なり|なれ)/,
  "n3-g-koto-ni-shite-iru": /ことにして(い|お)/,
  "n3-g-beki-da": /べき/,
  "n3-g-nai-koto-wa-nai": /な[いく]ことは(ない|ありません)/,
  "n3-g-to-shite": /として/,
  "n3-g-to-tomo-ni": /と(とも|共)に/,
  "n3-g-ippou-da": /一方(だ|です|な)/,
  "n3-g-ni-tsurete": /につれ/,
  "n3-g-ta-bakari": /[ただ]ばかり(だ|です|な|の|で)/,
  "n3-g-ppanashi": /っぱなし/,
  "n3-g-ni-shite-wa": /にしては/,
  "n3-g-hodo-degree": /(い|な|[うくすつぬふむゆるぐずぶ]|た)ほど/,
  // W5
  "n3-g-te-tamaranai": /[てで]たまらな/,
  "n3-g-wari-ni": /(わり|割)に/,
  "n3-g-kuse-ni": /くせに/,
  "n3-g-hazu-da": /はず(だ|です|なのに)/,
  "n3-g-mono-da": /もの(だ|です)/,
  "n3-g-koto-da": /ことだ[。！]?$|ことだ[。！]/,
  "n3-g-kara-to-itte": /からといって/,
  "n3-g-ni-chigainai": /に(違|ちが)いな/,
  "n3-g-ni-kanshite": /に関(し|する)/,
  "n3-g-o-hajime": /を(はじめ|始め)/,
  "n3-g-ni-shite-mo": /にしても/,
  "n3-g-osore-ga-aru": /(おそれ|恐れ)(が|も)ある/,
  // W6
  "n3-g-shika-nai": /しか(ない|ありません)/,
  "n3-g-ni-kagiru": /に限る/,
  "n3-g-ue-ni": /(?<=[いなたるだ])(うえ|上)に/,
  "n3-g-koto-kara": /ことから/,
  "n3-g-ni-shitagatte": /に(従|したが)っ/,
  "n3-g-ta-totan": /とたん/,
  "n3-g-muke": /向け/,
  "n3-g-darake": /だらけ/,
  "n3-g-gimi": /気味/,
  "n3-g-kawari-ni": /(かわり|代わり)に/,
  "n3-g-ba-yokatta": /ばよかった/,
  "n3-g-you-ga-nai": /ようがな/,
};

/** Built-in patterns used in `text`, in order of appearance (at most `max`). */
export function findGrammar(text: string, patterns: GrammarPattern[], max = 4): GrammarPattern[] {
  const hits: { at: number; p: GrammarPattern }[] = [];
  for (const p of patterns) {
    const re = GRAMMAR_MATCHERS[p.id];
    const m = re?.exec(text);
    if (m) hits.push({ at: m.index, p });
  }
  // A more specific pattern at the same spot wins (ようになる over ように, ないことはない over ことはない).
  const sorted = hits.sort((a, b) => a.at - b.at);
  const out: GrammarPattern[] = [];
  for (const h of sorted) {
    if (out.includes(h.p)) continue;
    out.push(h.p);
    if (out.length === max) break;
  }
  return out;
}
