import { C } from "../kanjiTable";
import type { KanjiCard } from "../types";

// N5 Kanji: Memori's own plan (docs/n5-syllabus-map.md). A mix of core
// single-kanji words and essential compounds, 3 per study day. Burmese is a
// draft pending native review.

export const N5_KANJI: KanjiCard[] = [
  // ---- Week 1 「はじめまして」, Day 1 · あいさつ・自己紹介
  {
    id: "n5-k-hito", level: "N5", week: 1, day: 1,
    compound: "人", reading: "ひと",
    meaningEn: "person", meaningMy: "လူ",
    parts: [C.人],
  },
  {
    id: "n5-k-nihon", level: "N5", week: 1, day: 1,
    compound: "日本", reading: "にほん",
    meaningEn: "Japan", meaningMy: "ဂျပန်နိုင်ငံ",
    parts: [C.日, C.本],
  },
  {
    id: "n5-k-namae", level: "N5", week: 1, day: 1,
    compound: "名前", reading: "なまえ",
    meaningEn: "name", meaningMy: "နာမည်",
    parts: [C.名, C.前],
  },
  // ---- Week 1 「はじめまして」, Day 2 · これ・それ・あれ
  {
    id: "n5-k-gakusei", level: "N5", week: 1, day: 2,
    compound: "学生", reading: "がくせい",
    meaningEn: "student", meaningMy: "ကျောင်းသား",
    parts: [C.学, C.生],
  },
  {
    id: "n5-k-sensei", level: "N5", week: 1, day: 2,
    compound: "先生", reading: "せんせい",
    meaningEn: "teacher", meaningMy: "ဆရာ၊ ဆရာမ",
    parts: [C.先, C.生],
  },
  {
    id: "n5-k-hon", level: "N5", week: 1, day: 2,
    compound: "本", reading: "ほん",
    meaningEn: "book", meaningMy: "စာအုပ်",
    parts: [C.本],
  },
  // ---- Week 1 「はじめまして」, Day 3 · 数字と時間
  {
    id: "n5-k-hyaku", level: "N5", week: 1, day: 3,
    compound: "百", reading: "ひゃく",
    meaningEn: "hundred", meaningMy: "တစ်ရာ",
    parts: [C.百],
  },
  {
    id: "n5-k-sen", level: "N5", week: 1, day: 3,
    compound: "千", reading: "せん",
    meaningEn: "thousand", meaningMy: "တစ်ထောင်",
    parts: [C.千],
  },
  {
    id: "n5-k-en", level: "N5", week: 1, day: 3,
    compound: "円", reading: "えん",
    meaningEn: "yen", meaningMy: "ယန်း (ဂျပန်ငွေ)",
    parts: [C.円],
  },
  // ---- Week 1 「はじめまして」, Day 4 · 毎日の生活
  {
    id: "n5-k-mainichi", level: "N5", week: 1, day: 4,
    compound: "毎日", reading: "まいにち",
    meaningEn: "every day", meaningMy: "နေ့တိုင်း",
    parts: [C.毎, C.日],
  },
  {
    id: "n5-k-ima", level: "N5", week: 1, day: 4,
    compound: "今", reading: "いま",
    meaningEn: "now", meaningMy: "အခု",
    parts: [C.今],
  },
  {
    id: "n5-k-gozen", level: "N5", week: 1, day: 4,
    compound: "午前", reading: "ごぜん",
    meaningEn: "morning; a.m.", meaningMy: "နံနက်ပိုင်း",
    parts: [C.午, C.前],
  },
  // ---- Week 1 「はじめまして」, Day 5 · どこへ行きますか
  {
    id: "n5-k-iku", level: "N5", week: 1, day: 5,
    compound: "行く", reading: "いく",
    meaningEn: "to go", meaningMy: "သွားသည်",
    parts: [C.行],
  },
  {
    id: "n5-k-kuru", level: "N5", week: 1, day: 5,
    compound: "来る", reading: "くる",
    meaningEn: "to come", meaningMy: "လာသည်",
    parts: [C.来],
  },
  {
    id: "n5-k-gakkou", level: "N5", week: 1, day: 5,
    compound: "学校", reading: "がっこう",
    meaningEn: "school", meaningMy: "ကျောင်း",
    parts: [C.学, C.校],
  },
  // ---- Week 1 「はじめまして」, Day 6 · だれと・なにで
  {
    id: "n5-k-chichi", level: "N5", week: 1, day: 6,
    compound: "父", reading: "ちち",
    meaningEn: "(my) father", meaningMy: "(ကိုယ့်) အဖေ",
    parts: [C.父],
  },
  {
    id: "n5-k-haha", level: "N5", week: 1, day: 6,
    compound: "母", reading: "はは",
    meaningEn: "(my) mother", meaningMy: "(ကိုယ့်) အမေ",
    parts: [C.母],
  },
  {
    id: "n5-k-otoko", level: "N5", week: 1, day: 6,
    compound: "男", reading: "おとこ",
    meaningEn: "man; male", meaningMy: "ယောက်ျား",
    parts: [C.男],
  },
  // ---- Week 2 「食べ物と買い物」, Day 1 · 食べる・飲む
  {
    id: "n5-k-taberu", level: "N5", week: 2, day: 1,
    compound: "食べる", reading: "たべる",
    meaningEn: "to eat", meaningMy: "စားသည်",
    parts: [C.食],
  },
  {
    id: "n5-k-nomu", level: "N5", week: 2, day: 1,
    compound: "飲む", reading: "のむ",
    meaningEn: "to drink", meaningMy: "သောက်သည်",
    parts: [C.飲],
  },
  {
    id: "n5-k-mizu", level: "N5", week: 2, day: 1,
    compound: "水", reading: "みず",
    meaningEn: "water", meaningMy: "ရေ",
    parts: [C.水],
  },
  // ---- Week 2 「食べ物と買い物」, Day 2 · レストランで
  {
    id: "n5-k-niku", level: "N5", week: 2, day: 2,
    compound: "肉", reading: "にく",
    meaningEn: "meat", meaningMy: "အသား",
    parts: [C.肉],
  },
  {
    id: "n5-k-sakana", level: "N5", week: 2, day: 2,
    compound: "魚", reading: "さかな",
    meaningEn: "fish", meaningMy: "ငါး",
    parts: [C.魚],
  },
  {
    id: "n5-k-ocha", level: "N5", week: 2, day: 2,
    compound: "お茶", reading: "おちゃ",
    meaningEn: "(green) tea", meaningMy: "(ဂျပန်) လက်ဖက်ရည်",
    parts: [C.茶],
  },
  // ---- Week 2 「食べ物と買い物」, Day 3 · い形容詞
  {
    id: "n5-k-takai", level: "N5", week: 2, day: 3,
    compound: "高い", reading: "たかい",
    meaningEn: "expensive; high, tall", meaningMy: "ဈေးကြီးသော၊ မြင့်သော",
    parts: [C.高],
  },
  {
    id: "n5-k-yasui", level: "N5", week: 2, day: 3,
    compound: "安い", reading: "やすい",
    meaningEn: "cheap", meaningMy: "ဈေးပေါသော",
    parts: [C.安],
  },
  {
    id: "n5-k-atarashii", level: "N5", week: 2, day: 3,
    compound: "新しい", reading: "あたらしい",
    meaningEn: "new", meaningMy: "သစ်သော",
    parts: [C.新],
  },
  // ---- Week 2 「食べ物と買い物」, Day 4 · な形容詞
  {
    id: "n5-k-furui", level: "N5", week: 2, day: 4,
    compound: "古い", reading: "ふるい",
    meaningEn: "old (of things)", meaningMy: "ဟောင်းသော",
    parts: [C.古],
  },
  {
    id: "n5-k-shiroi", level: "N5", week: 2, day: 4,
    compound: "白い", reading: "しろい",
    meaningEn: "white", meaningMy: "ဖြူသော",
    parts: [C.白],
  },
  {
    id: "n5-k-chiisai", level: "N5", week: 2, day: 4,
    compound: "小さい", reading: "ちいさい",
    meaningEn: "small", meaningMy: "သေးငယ်သော",
    parts: [C.小],
  },
  // ---- Week 2 「食べ物と買い物」, Day 5 · 店で
  {
    id: "n5-k-mise", level: "N5", week: 2, day: 5,
    compound: "店", reading: "みせ",
    meaningEn: "shop; store", meaningMy: "ဆိုင်",
    parts: [C.店],
  },
  {
    id: "n5-k-kau", level: "N5", week: 2, day: 5,
    compound: "買う", reading: "かう",
    meaningEn: "to buy", meaningMy: "ဝယ်သည်",
    parts: [C.買],
  },
  {
    id: "n5-k-hanbun", level: "N5", week: 2, day: 5,
    compound: "半分", reading: "はんぶん",
    meaningEn: "half", meaningMy: "တစ်ဝက်",
    parts: [C.半, C.分],
  },
  // ---- Week 2 「食べ物と買い物」, Day 6 · ほしいもの
  {
    id: "n5-k-kuruma", level: "N5", week: 2, day: 6,
    compound: "車", reading: "くるま",
    meaningEn: "car", meaningMy: "ကား",
    parts: [C.車],
  },
  {
    id: "n5-k-okane", level: "N5", week: 2, day: 6,
    compound: "お金", reading: "おかね",
    meaningEn: "money", meaningMy: "ပိုက်ဆံ",
    parts: [C.金],
  },
  {
    id: "n5-k-denwa", level: "N5", week: 2, day: 6,
    compound: "電話", reading: "でんわ",
    meaningEn: "telephone; phone call", meaningMy: "တယ်လီဖုန်း၊ ဖုန်းခေါ်ခြင်း",
    parts: [C.電, C.話],
  },
  // ---- Week 3 「町と場所」, Day 1 · 自然
  {
    id: "n5-k-yama", level: "N5", week: 3, day: 1,
    compound: "山", reading: "やま",
    meaningEn: "mountain", meaningMy: "တောင်",
    parts: [C.山],
  },
  {
    id: "n5-k-kawa", level: "N5", week: 3, day: 1,
    compound: "川", reading: "かわ",
    meaningEn: "river", meaningMy: "မြစ်",
    parts: [C.川],
  },
  {
    id: "n5-k-tenki", level: "N5", week: 3, day: 1,
    compound: "天気", reading: "てんき",
    meaningEn: "weather", meaningMy: "ရာသီဥတု",
    parts: [C.天, C.気],
  },
  // ---- Week 3 「町と場所」, Day 2 · どこにありますか
  {
    id: "n5-k-ue", level: "N5", week: 3, day: 2,
    compound: "上", reading: "うえ",
    meaningEn: "above; on top", meaningMy: "အပေါ်",
    parts: [C.上],
  },
  {
    id: "n5-k-shita", level: "N5", week: 3, day: 2,
    compound: "下", reading: "した",
    meaningEn: "below; under", meaningMy: "အောက်",
    parts: [C.下],
  },
  {
    id: "n5-k-naka", level: "N5", week: 3, day: 2,
    compound: "中", reading: "なか",
    meaningEn: "inside; middle", meaningMy: "အထဲ၊ အလယ်",
    parts: [C.中],
  },
  // ---- Week 3 「町と場所」, Day 3 · 道をきく
  {
    id: "n5-k-migi", level: "N5", week: 3, day: 3,
    compound: "右", reading: "みぎ",
    meaningEn: "right (side)", meaningMy: "ညာဘက်",
    parts: [C.右],
  },
  {
    id: "n5-k-hidari", level: "N5", week: 3, day: 3,
    compound: "左", reading: "ひだり",
    meaningEn: "left (side)", meaningMy: "ဘယ်ဘက်",
    parts: [C.左],
  },
  {
    id: "n5-k-soto", level: "N5", week: 3, day: 3,
    compound: "外", reading: "そと",
    meaningEn: "outside", meaningMy: "အပြင်",
    parts: [C.外],
  },
  // ---- Week 3 「町と場所」, Day 4 · 方角
  {
    id: "n5-k-higashi", level: "N5", week: 3, day: 4,
    compound: "東", reading: "ひがし",
    meaningEn: "east", meaningMy: "အရှေ့ဘက်",
    parts: [C.東],
  },
  {
    id: "n5-k-nishi", level: "N5", week: 3, day: 4,
    compound: "西", reading: "にし",
    meaningEn: "west", meaningMy: "အနောက်ဘက်",
    parts: [C.西],
  },
  {
    id: "n5-k-kita", level: "N5", week: 3, day: 4,
    compound: "北", reading: "きた",
    meaningEn: "north", meaningMy: "မြောက်ဘက်",
    parts: [C.北],
  },
  // ---- Week 3 「町と場所」, Day 5 · 旅行
  {
    id: "n5-k-minami", level: "N5", week: 3, day: 5,
    compound: "南", reading: "みなみ",
    meaningEn: "south", meaningMy: "တောင်ဘက်",
    parts: [C.南],
  },
  {
    id: "n5-k-sora", level: "N5", week: 3, day: 5,
    compound: "空", reading: "そら",
    meaningEn: "sky", meaningMy: "ကောင်းကင်",
    parts: [C.空],
  },
  {
    id: "n5-k-ame", level: "N5", week: 3, day: 5,
    compound: "雨", reading: "あめ",
    meaningEn: "rain", meaningMy: "မိုး",
    parts: [C.雨],
  },
  // ---- Week 3 「町と場所」, Day 6 · 会社・電車
  {
    id: "n5-k-kaisha", level: "N5", week: 3, day: 6,
    compound: "会社", reading: "かいしゃ",
    meaningEn: "company; office", meaningMy: "ကုမ္ပဏီ",
    parts: [C.会, C.社],
  },
  {
    id: "n5-k-densha", level: "N5", week: 3, day: 6,
    compound: "電車", reading: "でんしゃ",
    meaningEn: "(electric) train", meaningMy: "ရထား",
    parts: [C.電, C.車],
  },
  {
    id: "n5-k-denki", level: "N5", week: 3, day: 6,
    compound: "電気", reading: "でんき",
    meaningEn: "electricity; (electric) light", meaningMy: "လျှပ်စစ်၊ မီး",
    parts: [C.電, C.気],
  },
];
