import { C } from "../kanjiTable";
import type { KanjiCard } from "../types";

// N4 Kanji: Memori's own plan (docs/n4-syllabus-map.md), 4 per study day:
// everyday N4 words, mostly compounds plus key verbs and adjectives. Burmese
// is a draft pending native review.

export const N4_KANJI: KanjiCard[] = [
  // ---- Week 1 「ふつうの話し方」, Day 1 · 家族と自分
  {
    id: "n4-k-jibun", level: "N4", week: 1, day: 1,
    compound: "自分", reading: "じぶん",
    meaningEn: "oneself", meaningMy: "မိမိကိုယ်တိုင်",
    parts: [C.自, C.分],
  },
  {
    id: "n4-k-kazoku", level: "N4", week: 1, day: 1,
    compound: "家族", reading: "かぞく",
    meaningEn: "family", meaningMy: "မိသားစု",
    parts: [C.家, C.族],
  },
  {
    id: "n4-k-oya", level: "N4", week: 1, day: 1,
    compound: "親", reading: "おや",
    meaningEn: "parent", meaningMy: "မိဘ",
    parts: [C.親],
  },
  {
    id: "n4-k-shujin", level: "N4", week: 1, day: 1,
    compound: "主人", reading: "しゅじん",
    meaningEn: "husband; master (of a house or shop)", meaningMy: "ခင်ပွန်း၊ အိမ်ရှင်",
    parts: [C.主, C.人],
  },
  // ---- Week 1 「ふつうの話し方」, Day 2 · できること
  {
    id: "n4-k-shiru", level: "N4", week: 1, day: 2,
    compound: "知る", reading: "しる",
    meaningEn: "to know; to find out", meaningMy: "သိသည်",
    parts: [C.知],
  },
  {
    id: "n4-k-omou", level: "N4", week: 1, day: 2,
    compound: "思う", reading: "おもう",
    meaningEn: "to think; to feel", meaningMy: "ထင်သည်",
    parts: [C.思],
  },
  {
    id: "n4-k-kangaeru", level: "N4", week: 1, day: 2,
    compound: "考える", reading: "かんがえる",
    meaningEn: "to think about; to consider", meaningMy: "စဉ်းစားသည်",
    parts: [C.考],
  },
  {
    id: "n4-k-kotaeru", level: "N4", week: 1, day: 2,
    compound: "答える", reading: "こたえる",
    meaningEn: "to answer", meaningMy: "ဖြေသည်",
    parts: [C.答],
  },
  // ---- Week 1 「ふつうの話し方」, Day 3 · これからの予定
  {
    id: "n4-k-yoshuu", level: "N4", week: 1, day: 3,
    compound: "予習", reading: "よしゅう",
    meaningEn: "preparing for a lesson", meaningMy: "ကြိုတင်လေ့လာခြင်း",
    parts: [C.予, C.習],
  },
  {
    id: "n4-k-keikaku", level: "N4", week: 1, day: 3,
    compound: "計画", reading: "けいかく",
    meaningEn: "plan; project", meaningMy: "စီမံကိန်း",
    parts: [C.計, C.画],
  },
  {
    id: "n4-k-iken", level: "N4", week: 1, day: 3,
    compound: "意見", reading: "いけん",
    meaningEn: "opinion", meaningMy: "ထင်မြင်ချက်",
    parts: [C.意, C.見],
  },
  {
    id: "n4-k-riyuu", level: "N4", week: 1, day: 3,
    compound: "理由", reading: "りゆう",
    meaningEn: "reason", meaningMy: "အကြောင်းပြချက်",
    parts: [C.理, C.由],
  },
  // ---- Week 1 「ふつうの話し方」, Day 4 · ときどき
  {
    id: "n4-k-sekai", level: "N4", week: 1, day: 4,
    compound: "世界", reading: "せかい",
    meaningEn: "world", meaningMy: "ကမ္ဘာ",
    parts: [C.世, C.界],
  },
  {
    id: "n4-k-shakai", level: "N4", week: 1, day: 4,
    compound: "社会", reading: "しゃかい",
    meaningEn: "society", meaningMy: "လူ့အဖွဲ့အစည်း",
    parts: [C.社, C.会],
  },
  {
    id: "n4-k-bunka", level: "N4", week: 1, day: 4,
    compound: "文化", reading: "ぶんか",
    meaningEn: "culture", meaningMy: "ယဉ်ကျေးမှု",
    parts: [C.文, C.化],
  },
  {
    id: "n4-k-shuukan", level: "N4", week: 1, day: 4,
    compound: "習慣", reading: "しゅうかん",
    meaningEn: "custom; habit", meaningMy: "ဓလေ့၊ အလေ့အထ",
    parts: [C.習, C.慣],
  },
  // ---- Week 1 「ふつうの話し方」, Day 5 · 理由を言う①
  {
    id: "n4-k-isogu", level: "N4", week: 1, day: 5,
    compound: "急ぐ", reading: "いそぐ",
    meaningEn: "to hurry", meaningMy: "အလျင်လိုသည်",
    parts: [C.急],
  },
  {
    id: "n4-k-hajimeru", level: "N4", week: 1, day: 5,
    compound: "始める", reading: "はじめる",
    meaningEn: "to begin (something)", meaningMy: "စတင်သည်",
    parts: [C.始],
  },
  {
    id: "n4-k-owaru", level: "N4", week: 1, day: 5,
    compound: "終わる", reading: "おわる",
    meaningEn: "to end; to finish", meaningMy: "ပြီးဆုံးသည်",
    parts: [C.終],
  },
  {
    id: "n4-k-hayai", level: "N4", week: 1, day: 5,
    compound: "早い", reading: "はやい",
    meaningEn: "early", meaningMy: "စောသော",
    parts: [C.早],
  },
  // ---- Week 1 「ふつうの話し方」, Day 6 · 理由を言う②
  {
    id: "n4-k-fuben", level: "N4", week: 1, day: 6,
    compound: "不便", reading: "ふべん",
    meaningEn: "inconvenient", meaningMy: "အဆင်မပြေသော",
    parts: [C.不, C.便],
  },
  {
    id: "n4-k-tokubetsu", level: "N4", week: 1, day: 6,
    compound: "特別", reading: "とくべつ",
    meaningEn: "special", meaningMy: "အထူး",
    parts: [C.特, C.別],
  },
  {
    id: "n4-k-taisetsu", level: "N4", week: 1, day: 6,
    compound: "大切", reading: "たいせつ",
    meaningEn: "important; precious", meaningMy: "အရေးကြီးသော၊ တန်ဖိုးထားရသော",
    parts: [C.大, C.切],
  },
  {
    id: "n4-k-muri", level: "N4", week: 1, day: 6,
    compound: "無理", reading: "むり",
    meaningEn: "impossible; unreasonable", meaningMy: "မဖြစ်နိုင်သော၊ အလွန်အကျွံဖြစ်သော",
    parts: [C.無, C.理],
  },
];
