// Study Lens (free pipeline): find Memori's built-in grammar patterns in a
// Japanese text. Hand-tuned regexes per pattern id — specific enough to avoid
// obvious false positives (せいで inside 先生で, ように inside ようになる).

import type { GrammarPattern } from "@/content/types";

export const GRAMMAR_MATCHERS: Record<string, RegExp> = {
  // W1
  "n3-g-te-bakari": /[てで]ばかり(い|じゃ|で(?!なく))/,
  "n3-g-uchi-ni": /うちに/,
  "n3-g-saichuu-ni": /最中/,
  "n3-g-ni-yotte": /によ(って|る|り)/,
  "n3-g-you-ni": /ように(?!な[るっりれ]|す|し)/,
  "n3-g-you-ni-suru": /ように(する|して|しま|しよ|した|しな)/,
  "n3-g-koto-ni-suru": /ことに(する|した|しま|しよ|しよう)/,
  "n3-g-koto-ni-naru": /ことに(なる|なっ|なり|なれ)/,
  "n3-g-wake-da": /わけ(だ|です)/,
  "n3-g-wake-dewa-nai": /わけ(では|じゃ)(ない|あり|なく)/,
  // W2
  "n3-g-bakari-de-naku": /ばかり(で|じゃ)なく|ばかりか/,
  "n3-g-sae": /さえ/,
  "n3-g-tabi-ni": /(たび|度)に/,
  "n3-g-tsuide-ni": /ついでに/,
  "n3-g-ppoi": /っぽ[いくかけさ]/,
  "n3-g-rashii": /らし[いくさ]/,
  "n3-g-okage-de": /おかげ(で|だ|です|さま)/,
  "n3-g-sei-de": /(?<=[いたなの])せい(で|だ|か)/,
  "n3-g-ni-totte": /にとって/,
  "n3-g-ni-taishite": /に対(し|する)/,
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
  // W4
  "n3-g-you-ni-naru": /ように(なる|なっ|なり|なれ)/,
  "n3-g-beki-da": /べき/,
  "n3-g-nai-koto-wa-nai": /な[いく]ことは(ない|ありません)/,
  "n3-g-ppanashi": /っぱなし/,
  "n3-g-ni-shite-wa": /にしては/,
  "n3-g-hodo-degree": /(い|な|[うくすつぬふむゆるぐずぶ]|た)ほど/,
  // W5
  "n3-g-kuse-ni": /くせに/,
  "n3-g-hazu-da": /はず(だ|です|なのに)/,
  "n3-g-mono-da": /もの(だ|です)/,
  "n3-g-koto-da": /ことだ[。！]?$|ことだ[。！]/,
  "n3-g-ni-kanshite": /に関(し|する)/,
  "n3-g-ni-shite-mo": /にしても/,
  // W6
  "n3-g-shika-nai": /しか(ない|ありません)/,
  "n3-g-ta-totan": /とたん/,
  "n3-g-kawari-ni": /(かわり|代わり)に/,
  "n3-g-ba-yokatta": /ばよかった/,
  // Added with the 総まとめ re-alignment (2026-12-05).
  "n3-g-sasete-moraemasenka": /せてもらえ/,
  "n3-g-sasete-itadakemasenka": /せていただけ/,
  "n3-g-chau-toku": /ちゃ[うっいえ]|じゃ[うっ]|[っれんし]と(く|いた|いて|こう|か)|んど(く|いて|いた)/,
  "n3-g-nakucha": /なくちゃ|なきゃ|ないと(。|いけな)/,
  "n3-g-mitaina": /みたい[なに]/,
  "n3-g-masu-you-ni": /(ます|ません)ように/,
  "n3-g-you-to-shinai": /うとしな/,
  "n3-g-ni-yoru-to": /によ(ると|れば)/,
  "n3-g-sa-mi": /(高|広|重|切|深|長|強)さ|(楽し|痛|甘|苦|悲し)み/,
  "n3-g-koto-shiji": /(る|ない)こと。/,
  "n3-g-to-iu-no-wa": /(と|って)いうのは/,
  "n3-g-to-iu-koto": /ということ/,
  "n3-g-to-ieba": /と(いえば|いうと|いったら)/,
  "n3-g-to-iu-yori": /というより/,
  "n3-g-to-itte-mo": /といっても/,
  "n3-g-you-ni-iu": /ように(言|頼|注意)/,
  "n3-g-meireikei-to-iwareru": /(ろ|こい|せ|な)」と/,
  "n3-g-te-goran": /[てで]ごらん/,
  "n3-g-ikura-temo": /(いくら|どんなに|何度)[^。]*?[てで]も/,
  "n3-g-to-shitara": /と(したら|すれば)/,
  "n3-g-kiri": /[ただ]きり|二人きり/,
  "n3-g-te-moraitai": /[てで](もらい|いただき)たい/,
  "n3-g-nanka-nante": /なんか|なんて/,
  "n3-g-ni-kawatte": /にかわ(って|り)/,
  "n3-g-hodo-wa-nai": /ほど[^。、]{1,10}は(ない|なかった|ありません)/,
  "n3-g-koto-ka": /ことか/,
  "n3-g-n-datte": /んだって|るって。/,
  "n3-g-mon": /もん/,
  "n3-g-tsumari": /つまり|その結果|そのため/,
  "n3-g-nazenara": /なぜなら|なぜかというと|どうしてかというと/,
  "n3-g-wa-mochiron": /はもちろん/,
  "n3-g-kake": /(み|い|べ|れ|り|き)かけ/,
  "n3-g-tate": /(き|げ|り|れ|出)たて/,
  "n3-g-kiru": /切(る|っ|れ|ら|り)/,
  "n3-g-agaru": /(き|ち|み|け|来)(上が|上げ)/,
  "n3-g-to-ii-naa": /といい(なあ|な|です|ね)|(たら|ば)いいのに/,
  "n3-g-kana": /かな(あ)?。/,
  "n3-g-kara-nikakete": /から[^。]*にかけて/,
  "n3-g-ni-oite": /にお(いて|ける)/,
  "n3-g-tatoe": /たとえ/,
  "n3-g-towa-kagiranai": /とは限らな/,
  "n3-g-marude": /まるで/,
  "n3-g-dakedo": /だけど|ですから/,
  "n3-g-tokorode": /ところで/,
  "n3-g-moshi-tara": /もし/,
  "n3-g-to-shite-mo": /としても/,
  "n3-g-koto-wa-ga": /ことは[^。、]{1,6}(が|けど|けれど)/,
  "n3-g-tokoro-datta": /ところだった/,
  "n3-g-ta-tokoro": /[ただ]ところ(?!だ|で|に|を)/,
  "n3-g-te-hajimete": /[てで](はじめて|初めて)/,
  "n3-g-wake-ga-nai": /わけがな/,
  "n3-g-metta-ni": /めったに/,
  "n3-g-kesshite": /決して|少しも|ちっとも/,
  "n3-g-sono-ue": /その上|それに/,
  "n3-g-soretomo": /それとも/,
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
