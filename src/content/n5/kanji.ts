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
];
