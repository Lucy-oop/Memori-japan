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
  // ---- Week 4 「一週間の予定」, Day 1 · 曜日①
  {
    id: "n5-k-getsuyoubi", level: "N5", week: 4, day: 1,
    compound: "月曜日", reading: "げつようび",
    meaningEn: "Monday", meaningMy: "တနင်္လာနေ့",
    parts: [C.月, C.曜, C.日],
  },
  {
    id: "n5-k-kayoubi", level: "N5", week: 4, day: 1,
    compound: "火曜日", reading: "かようび",
    meaningEn: "Tuesday", meaningMy: "အင်္ဂါနေ့",
    parts: [C.火, C.曜, C.日],
  },
  {
    id: "n5-k-suiyoubi", level: "N5", week: 4, day: 1,
    compound: "水曜日", reading: "すいようび",
    meaningEn: "Wednesday", meaningMy: "ဗုဒ္ဓဟူးနေ့",
    parts: [C.水, C.曜, C.日],
  },
  // ---- Week 4 「一週間の予定」, Day 2 · 曜日②
  {
    id: "n5-k-mokuyoubi", level: "N5", week: 4, day: 2,
    compound: "木曜日", reading: "もくようび",
    meaningEn: "Thursday", meaningMy: "ကြာသပတေးနေ့",
    parts: [C.木, C.曜, C.日],
  },
  {
    id: "n5-k-kinyoubi", level: "N5", week: 4, day: 2,
    compound: "金曜日", reading: "きんようび",
    meaningEn: "Friday", meaningMy: "သောကြာနေ့",
    parts: [C.金, C.曜, C.日],
  },
  {
    id: "n5-k-doyoubi", level: "N5", week: 4, day: 2,
    compound: "土曜日", reading: "どようび",
    meaningEn: "Saturday", meaningMy: "စနေနေ့",
    parts: [C.土, C.曜, C.日],
  },
  // ---- Week 4 「一週間の予定」, Day 3 · 時間
  {
    id: "n5-k-isshuukan", level: "N5", week: 4, day: 3,
    compound: "一週間", reading: "いっしゅうかん",
    meaningEn: "one week", meaningMy: "တစ်ပတ်",
    parts: [C.一, C.週, C.間],
  },
  {
    id: "n5-k-nani", level: "N5", week: 4, day: 3,
    compound: "何", reading: "なに",
    meaningEn: "what", meaningMy: "ဘာ",
    parts: [C.何],
  },
  {
    id: "n5-k-jikan", level: "N5", week: 4, day: 3,
    compound: "時間", reading: "じかん",
    meaningEn: "time; hours", meaningMy: "အချိန်၊ နာရီ",
    parts: [C.時, C.間],
  },
  // ---- Week 4 「一週間の予定」, Day 4 · 前と後
  {
    id: "n5-k-gogo", level: "N5", week: 4, day: 4,
    compound: "午後", reading: "ごご",
    meaningEn: "afternoon; p.m.", meaningMy: "မွန်းလွဲပိုင်း",
    parts: [C.午, C.後],
  },
  {
    id: "n5-k-mae", level: "N5", week: 4, day: 4,
    compound: "前", reading: "まえ",
    meaningEn: "front; before", meaningMy: "ရှေ့၊ အရင်",
    parts: [C.前],
  },
  {
    id: "n5-k-atode", level: "N5", week: 4, day: 4,
    compound: "後で", reading: "あとで",
    meaningEn: "later", meaningMy: "နောက်မှ",
    parts: [C.後],
  },
  // ---- Week 4 「一週間の予定」, Day 5 · 休み
  {
    id: "n5-k-yasumu", level: "N5", week: 4, day: 5,
    compound: "休む", reading: "やすむ",
    meaningEn: "to rest; to take a day off", meaningMy: "အနားယူသည်၊ ပျက်ကွက်သည်",
    parts: [C.休],
  },
  {
    id: "n5-k-hairu", level: "N5", week: 4, day: 5,
    compound: "入る", reading: "はいる",
    meaningEn: "to enter; to go in", meaningMy: "ဝင်သည်",
    parts: [C.入],
  },
  {
    id: "n5-k-deru", level: "N5", week: 4, day: 5,
    compound: "出る", reading: "でる",
    meaningEn: "to go out; to leave", meaningMy: "ထွက်သည်",
    parts: [C.出],
  },
  // ---- Week 4 「一週間の予定」, Day 6 · 家で
  {
    id: "n5-k-kaeru", level: "N5", week: 4, day: 6,
    compound: "帰る", reading: "かえる",
    meaningEn: "to go home; to return", meaningMy: "ပြန်သည်",
    parts: [C.帰],
  },
  {
    id: "n5-k-yomu", level: "N5", week: 4, day: 6,
    compound: "読む", reading: "よむ",
    meaningEn: "to read", meaningMy: "ဖတ်သည်",
    parts: [C.読],
  },
  {
    id: "n5-k-kaku", level: "N5", week: 4, day: 6,
    compound: "書く", reading: "かく",
    meaningEn: "to write", meaningMy: "ရေးသည်",
    parts: [C.書],
  },
  // ---- Week 5 「経験と比べること」, Day 1 · 見る・聞く
  {
    id: "n5-k-miru", level: "N5", week: 5, day: 1,
    compound: "見る", reading: "みる",
    meaningEn: "to see; to watch", meaningMy: "ကြည့်သည်၊ မြင်သည်",
    parts: [C.見],
  },
  {
    id: "n5-k-kiku", level: "N5", week: 5, day: 1,
    compound: "聞く", reading: "きく",
    meaningEn: "to listen; to ask", meaningMy: "နားထောင်သည်၊ မေးသည်",
    parts: [C.聞],
  },
  {
    id: "n5-k-hanasu", level: "N5", week: 5, day: 1,
    compound: "話す", reading: "はなす",
    meaningEn: "to speak; to talk", meaningMy: "စကားပြောသည်",
    parts: [C.話],
  },
  // ---- Week 5 「経験と比べること」, Day 2 · 人に会う
  {
    id: "n5-k-iu", level: "N5", week: 5, day: 2,
    compound: "言う", reading: "いう",
    meaningEn: "to say", meaningMy: "ပြောဆိုသည်",
    parts: [C.言],
  },
  {
    id: "n5-k-au", level: "N5", week: 5, day: 2,
    compound: "会う", reading: "あう",
    meaningEn: "to meet", meaningMy: "တွေ့သည်",
    parts: [C.会],
  },
  {
    id: "n5-k-tatsu", level: "N5", week: 5, day: 2,
    compound: "立つ", reading: "たつ",
    meaningEn: "to stand", meaningMy: "ရပ်သည်",
    parts: [C.立],
  },
  // ---- Week 5 「経験と比べること」, Day 3 · 多い・少ない
  {
    id: "n5-k-ooi", level: "N5", week: 5, day: 3,
    compound: "多い", reading: "おおい",
    meaningEn: "many; a lot", meaningMy: "များသော",
    parts: [C.多],
  },
  {
    id: "n5-k-sukunai", level: "N5", week: 5, day: 3,
    compound: "少ない", reading: "すくない",
    meaningEn: "few; little", meaningMy: "နည်းသော",
    parts: [C.少],
  },
  {
    id: "n5-k-koukou", level: "N5", week: 5, day: 3,
    compound: "高校", reading: "こうこう",
    meaningEn: "high school", meaningMy: "အထက်တန်းကျောင်း",
    parts: [C.高, C.校],
  },
  // ---- Week 5 「経験と比べること」, Day 4 · 家族
  {
    id: "n5-k-onna", level: "N5", week: 5, day: 4,
    compound: "女", reading: "おんな",
    meaningEn: "woman; female", meaningMy: "မိန်းမ",
    parts: [C.女],
  },
  {
    id: "n5-k-kodomo", level: "N5", week: 5, day: 4,
    compound: "子ども", reading: "こども",
    meaningEn: "child", meaningMy: "ကလေး",
    parts: [C.子],
  },
  {
    id: "n5-k-hitori", level: "N5", week: 5, day: 4,
    compound: "一人", reading: "ひとり",
    meaningEn: "one person; alone", meaningMy: "တစ်ယောက်",
    parts: [C.一, C.人],
  },
  // ---- Week 5 「経験と比べること」, Day 5 · 体①
  {
    id: "n5-k-me", level: "N5", week: 5, day: 5,
    compound: "目", reading: "め",
    meaningEn: "eye", meaningMy: "မျက်စိ",
    parts: [C.目],
  },
  {
    id: "n5-k-mimi", level: "N5", week: 5, day: 5,
    compound: "耳", reading: "みみ",
    meaningEn: "ear", meaningMy: "နား",
    parts: [C.耳],
  },
  {
    id: "n5-k-kuchi", level: "N5", week: 5, day: 5,
    compound: "口", reading: "くち",
    meaningEn: "mouth", meaningMy: "ပါးစပ်",
    parts: [C.口],
  },
  // ---- Week 5 「経験と比べること」, Day 6 · 体②
  {
    id: "n5-k-te", level: "N5", week: 5, day: 6,
    compound: "手", reading: "て",
    meaningEn: "hand", meaningMy: "လက်",
    parts: [C.手],
  },
  {
    id: "n5-k-ashi", level: "N5", week: 5, day: 6,
    compound: "足", reading: "あし",
    meaningEn: "foot; leg", meaningMy: "ခြေထောက်",
    parts: [C.足],
  },
  {
    id: "n5-k-senshuu", level: "N5", week: 5, day: 6,
    compound: "先週", reading: "せんしゅう",
    meaningEn: "last week", meaningMy: "ပြီးခဲ့သော အပတ်",
    parts: [C.先, C.週],
  },
  // ---- Week 6 「気持ちと予定」, Day 1 · 数える①
  {
    id: "n5-k-hitotsu", level: "N5", week: 6, day: 1,
    compound: "一つ", reading: "ひとつ",
    meaningEn: "one (thing)", meaningMy: "တစ်ခု",
    parts: [C.一],
  },
  {
    id: "n5-k-futatsu", level: "N5", week: 6, day: 1,
    compound: "二つ", reading: "ふたつ",
    meaningEn: "two (things)", meaningMy: "နှစ်ခု",
    parts: [C.二],
  },
  {
    id: "n5-k-mittsu", level: "N5", week: 6, day: 1,
    compound: "三つ", reading: "みっつ",
    meaningEn: "three (things)", meaningMy: "သုံးခု",
    parts: [C.三],
  },
  // ---- Week 6 「気持ちと予定」, Day 2 · 数える②
  {
    id: "n5-k-yottsu", level: "N5", week: 6, day: 2,
    compound: "四つ", reading: "よっつ",
    meaningEn: "four (things)", meaningMy: "လေးခု",
    parts: [C.四],
  },
  {
    id: "n5-k-itsutsu", level: "N5", week: 6, day: 2,
    compound: "五つ", reading: "いつつ",
    meaningEn: "five (things)", meaningMy: "ငါးခု",
    parts: [C.五],
  },
  {
    id: "n5-k-muttsu", level: "N5", week: 6, day: 2,
    compound: "六つ", reading: "むっつ",
    meaningEn: "six (things)", meaningMy: "ခြောက်ခု",
    parts: [C.六],
  },
  // ---- Week 6 「気持ちと予定」, Day 3 · 数える③
  {
    id: "n5-k-nanatsu", level: "N5", week: 6, day: 3,
    compound: "七つ", reading: "ななつ",
    meaningEn: "seven (things)", meaningMy: "ခုနစ်ခု",
    parts: [C.七],
  },
  {
    id: "n5-k-yattsu", level: "N5", week: 6, day: 3,
    compound: "八つ", reading: "やっつ",
    meaningEn: "eight (things)", meaningMy: "ရှစ်ခု",
    parts: [C.八],
  },
  {
    id: "n5-k-kokonotsu", level: "N5", week: 6, day: 3,
    compound: "九つ", reading: "ここのつ",
    meaningEn: "nine (things)", meaningMy: "ကိုးခု",
    parts: [C.九],
  },
  // ---- Week 6 「気持ちと予定」, Day 4 · 来年
  {
    id: "n5-k-juu", level: "N5", week: 6, day: 4,
    compound: "十", reading: "じゅう",
    meaningEn: "ten", meaningMy: "ဆယ်",
    parts: [C.十],
  },
  {
    id: "n5-k-man", level: "N5", week: 6, day: 4,
    compound: "万", reading: "まん",
    meaningEn: "ten thousand", meaningMy: "တစ်သောင်း",
    parts: [C.万],
  },
  {
    id: "n5-k-rainen", level: "N5", week: 6, day: 4,
    compound: "来年", reading: "らいねん",
    meaningEn: "next year", meaningMy: "နောက်နှစ်",
    parts: [C.来, C.年],
  },
  // ---- Week 6 「気持ちと予定」, Day 5 · 毎週
  {
    id: "n5-k-konshuu", level: "N5", week: 6, day: 5,
    compound: "今週", reading: "こんしゅう",
    meaningEn: "this week", meaningMy: "ယခုအပတ်",
    parts: [C.今, C.週],
  },
  {
    id: "n5-k-raishuu", level: "N5", week: 6, day: 5,
    compound: "来週", reading: "らいしゅう",
    meaningEn: "next week", meaningMy: "နောက်အပတ်",
    parts: [C.来, C.週],
  },
  {
    id: "n5-k-maishuu", level: "N5", week: 6, day: 5,
    compound: "毎週", reading: "まいしゅう",
    meaningEn: "every week", meaningMy: "အပတ်တိုင်း",
    parts: [C.毎, C.週],
  },
  // ---- Week 6 「気持ちと予定」, Day 6 · 外国語
  {
    id: "n5-k-nihongo", level: "N5", week: 6, day: 6,
    compound: "日本語", reading: "にほんご",
    meaningEn: "Japanese (language)", meaningMy: "ဂျပန်ဘာသာစကား",
    parts: [C.日, C.本, C.語],
  },
  {
    id: "n5-k-gaikoku", level: "N5", week: 6, day: 6,
    compound: "外国", reading: "がいこく",
    meaningEn: "foreign country; abroad", meaningMy: "နိုင်ငံခြား",
    parts: [C.外, C.国],
  },
  {
    id: "n5-k-otona", level: "N5", week: 6, day: 6,
    compound: "大人", reading: "おとな",
    meaningEn: "adult", meaningMy: "လူကြီး",
    parts: [C.大, C.人],
  },
];
