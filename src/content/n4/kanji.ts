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
  // ---- Week 2 「あげる・もらう」, Day 1 · 貸し借り
  {
    id: "n4-k-okuru", level: "N4", week: 2, day: 1,
    compound: "送る", reading: "おくる",
    meaningEn: "to send; to see (someone) off", meaningMy: "ပို့သည်",
    parts: [C.送],
  },
  {
    id: "n4-k-kariru", level: "N4", week: 2, day: 1,
    compound: "借りる", reading: "かりる",
    meaningEn: "to borrow", meaningMy: "ငှားယူသည်",
    parts: [C.借],
  },
  {
    id: "n4-k-kasu", level: "N4", week: 2, day: 1,
    compound: "貸す", reading: "かす",
    meaningEn: "to lend", meaningMy: "ငှားပေးသည်",
    parts: [C.貸],
  },
  {
    id: "n4-k-kaesu", level: "N4", week: 2, day: 1,
    compound: "返す", reading: "かえす",
    meaningEn: "to give back; to return", meaningMy: "ပြန်ပေးသည်",
    parts: [C.返],
  },
  // ---- Week 2 「あげる・もらう」, Day 2 · プレゼント
  {
    id: "n4-k-shinamono", level: "N4", week: 2, day: 2,
    compound: "品物", reading: "しなもの",
    meaningEn: "goods; article", meaningMy: "ကုန်ပစ္စည်း",
    parts: [C.品, C.物],
  },
  {
    id: "n4-k-shashin", level: "N4", week: 2, day: 2,
    compound: "写真", reading: "しゃしん",
    meaningEn: "photograph", meaningMy: "ဓာတ်ပုံ",
    parts: [C.写, C.真],
  },
  {
    id: "n4-k-eiga", level: "N4", week: 2, day: 2,
    compound: "映画", reading: "えいが",
    meaningEn: "film; movie", meaningMy: "ရုပ်ရှင်",
    parts: [C.映, C.画],
  },
  {
    id: "n4-k-ongaku", level: "N4", week: 2, day: 2,
    compound: "音楽", reading: "おんがく",
    meaningEn: "music", meaningMy: "ဂီတ",
    parts: [C.音, C.楽],
  },
  // ---- Week 2 「あげる・もらう」, Day 3 · 会社の人
  {
    id: "n4-k-senpai", level: "N4", week: 2, day: 3,
    compound: "先輩", reading: "せんぱい",
    meaningEn: "senior (at school or work)", meaningMy: "(ကျောင်း၊ အလုပ်) အကြီး",
    parts: [C.先, C.輩],
  },
  {
    id: "n4-k-buchou", level: "N4", week: 2, day: 3,
    compound: "部長", reading: "ぶちょう",
    meaningEn: "department manager", meaningMy: "ဌာနမှူး",
    parts: [C.部, C.長],
  },
  {
    id: "n4-k-shain", level: "N4", week: 2, day: 3,
    compound: "社員", reading: "しゃいん",
    meaningEn: "company employee", meaningMy: "ကုမ္ပဏီဝန်ထမ်း",
    parts: [C.社, C.員],
  },
  {
    id: "n4-k-tenin", level: "N4", week: 2, day: 3,
    compound: "店員", reading: "てんいん",
    meaningEn: "shop assistant", meaningMy: "အရောင်းဝန်ထမ်း",
    parts: [C.店, C.員],
  },
  // ---- Week 2 「あげる・もらう」, Day 4 · 習いごと
  {
    id: "n4-k-oshieru", level: "N4", week: 2, day: 4,
    compound: "教える", reading: "おしえる",
    meaningEn: "to teach; to tell", meaningMy: "သင်ပေးသည်၊ ပြောပြသည်",
    parts: [C.教],
  },
  {
    id: "n4-k-narau", level: "N4", week: 2, day: 4,
    compound: "習う", reading: "ならう",
    meaningEn: "to learn (from someone)", meaningMy: "(တစ်ဦးထံမှ) သင်ယူသည်",
    parts: [C.習],
  },
  {
    id: "n4-k-benkyou", level: "N4", week: 2, day: 4,
    compound: "勉強", reading: "べんきょう",
    meaningEn: "study", meaningMy: "စာလေ့လာခြင်း",
    parts: [C.勉, C.強],
  },
  {
    id: "n4-k-kenkyuu", level: "N4", week: 2, day: 4,
    compound: "研究", reading: "けんきゅう",
    meaningEn: "research", meaningMy: "သုတေသန",
    parts: [C.研, C.究],
  },
  // ---- Week 2 「あげる・もらう」, Day 5 · お客さん
  {
    id: "n4-k-kyaku", level: "N4", week: 2, day: 5,
    compound: "客", reading: "きゃく",
    meaningEn: "customer; guest", meaningMy: "ဖောက်သည်၊ ဧည့်သည်",
    parts: [C.客],
  },
  {
    id: "n4-k-shoutai", level: "N4", week: 2, day: 5,
    compound: "招待", reading: "しょうたい",
    meaningEn: "invitation", meaningMy: "ဖိတ်ကြားခြင်း",
    parts: [C.招, C.待],
  },
  {
    id: "n4-k-setsumei", level: "N4", week: 2, day: 5,
    compound: "説明", reading: "せつめい",
    meaningEn: "explanation", meaningMy: "ရှင်းပြခြင်း",
    parts: [C.説, C.明],
  },
  {
    id: "n4-k-shoukai", level: "N4", week: 2, day: 5,
    compound: "紹介", reading: "しょうかい",
    meaningEn: "introduction", meaningMy: "မိတ်ဆက်ခြင်း",
    parts: [C.紹, C.介],
  },
  // ---- Week 2 「あげる・もらう」, Day 6 · ていねいに
  {
    id: "n4-k-shinsetsu", level: "N4", week: 2, day: 6,
    compound: "親切", reading: "しんせつ",
    meaningEn: "kind", meaningMy: "ကြင်နာသော",
    parts: [C.親, C.切],
  },
  {
    id: "n4-k-teinei", level: "N4", week: 2, day: 6,
    compound: "丁寧", reading: "ていねい",
    meaningEn: "polite; careful", meaningMy: "ယဉ်ကျေးသော၊ သေချာသေသပ်သော",
    parts: [C.丁, C.寧],
  },
  {
    id: "n4-k-tadashii", level: "N4", week: 2, day: 6,
    compound: "正しい", reading: "ただしい",
    meaningEn: "correct; right", meaningMy: "မှန်ကန်သော",
    parts: [C.正],
  },
  {
    id: "n4-k-chuui", level: "N4", week: 2, day: 6,
    compound: "注意", reading: "ちゅうい",
    meaningEn: "attention; caution", meaningMy: "သတိထားခြင်း",
    parts: [C.注, C.意],
  },
];
