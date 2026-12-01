import type { GoiCard } from "../types";

// N5 vocabulary: Memori's own plan (docs/n5-syllabus-map.md), 8 words per
// study day. Every example and all Burmese/English are Memori's own.
// Burmese (`*My`) is a draft pending native review.

export const N5_GOI: GoiCard[] = [
  // ---- Week 1 「はじめまして」, Day 1 · あいさつ・自己紹介
  {
    id: "n5-v-watashi", level: "N5", week: 1, day: 1,
    kana: "わたし", kanji: "私", pos: "noun",
    meaningMy: "ကျွန်တော်၊ ကျွန်မ", meaningEn: "I; me",
    example: {
      ja: "私はミャンマー人です。",
      reading: "わたしはミャンマーじんです。",
      en: "I'm from Myanmar.",
      my: "ကျွန်တော် မြန်မာလူမျိုးပါ။",
    },
  },
  {
    id: "n5-v-anata", level: "N5", week: 1, day: 1,
    kana: "あなた", kanji: null, pos: "noun",
    meaningMy: "သင်၊ ခင်ဗျား", meaningEn: "you",
    example: {
      ja: "あなたも学生ですか。",
      reading: "あなたもがくせいですか。",
      en: "Are you a student too?",
      my: "ခင်ဗျားလည်း ကျောင်းသားလား။",
    },
  },
  {
    id: "n5-v-kaishain", level: "N5", week: 1, day: 1,
    kana: "かいしゃいん", kanji: "会社員", pos: "noun",
    meaningMy: "ကုမ္ပဏီဝန်ထမ်း", meaningEn: "company employee",
    example: {
      ja: "兄は会社員です。",
      reading: "あにはかいしゃいんです。",
      en: "My older brother is a company employee.",
      my: "အစ်ကိုက ကုမ္ပဏီဝန်ထမ်းပါ။",
    },
  },
  {
    id: "n5-v-isha", level: "N5", week: 1, day: 1,
    kana: "いしゃ", kanji: "医者", pos: "noun",
    meaningMy: "ဆရာဝန်", meaningEn: "doctor",
    example: {
      ja: "山田さんはお医者さんです。",
      reading: "やまださんはおいしゃさんです。",
      en: "Mr Yamada is a doctor.",
      my: "ယာမာဒါစံက ဆရာဝန်ပါ။",
    },
  },
  {
    id: "n5-v-kuni", level: "N5", week: 1, day: 1,
    kana: "くに", kanji: "国", pos: "noun",
    meaningMy: "နိုင်ငံ", meaningEn: "country",
    example: {
      ja: "お国はどちらですか。",
      reading: "おくにはどちらですか。",
      en: "Which country are you from?",
      my: "ဘယ်နိုင်ငံကလဲ။",
    },
  },
  {
    id: "n5-v-daigaku", level: "N5", week: 1, day: 1,
    kana: "だいがく", kanji: "大学", pos: "noun",
    meaningMy: "တက္ကသိုလ်", meaningEn: "university",
    example: {
      ja: "姉はヤンゴン大学の学生です。",
      reading: "あねはヤンゴンだいがくのがくせいです。",
      en: "My older sister is a student at Yangon University.",
      my: "အစ်မက ရန်ကုန်တက္ကသိုလ် ကျောင်းသူပါ။",
    },
  },
  {
    id: "n5-v-hajimemashite", level: "N5", week: 1, day: 1,
    kana: "はじめまして", kanji: null, pos: "expression",
    meaningMy: "(ပထမဆုံးတွေ့ချိန်) နှုတ်ဆက်စကား", meaningEn: "nice to meet you (on first meeting)",
    example: {
      ja: "はじめまして。キンです。",
      reading: "はじめまして。キンです。",
      en: "Nice to meet you. I'm Khin.",
      my: "တွေ့ရတာ ဝမ်းသာပါတယ်။ ကျွန်မ ခင် ပါ။",
    },
  },
  {
    id: "n5-v-douzo-yoroshiku", level: "N5", week: 1, day: 1,
    kana: "どうぞよろしく", kanji: null, pos: "expression",
    meaningMy: "(မိတ်ဆက်ရာတွင်) ခင်ခင်မင်မင် ဆက်ဆံပေးပါ", meaningEn: "pleased to meet you (when introducing yourself)",
    example: {
      ja: "マウンです。どうぞよろしくお願いします。",
      reading: "マウンです。どうぞよろしくおねがいします。",
      en: "I'm Maung. Pleased to meet you.",
      my: "ကျွန်တော် မောင် ပါ။ ခင်ခင်မင်မင် ဆက်ဆံပေးပါ။",
    },
  },
  // ---- Week 1 「はじめまして」, Day 2 · これ・それ・あれ
  {
    id: "n5-v-kaban", level: "N5", week: 1, day: 2,
    kana: "かばん", kanji: null, pos: "noun",
    meaningMy: "အိတ် (လွယ်အိတ်၊ ဆွဲအိတ်)", meaningEn: "bag",
    example: {
      ja: "これは私のかばんです。",
      reading: "これはわたしのかばんです。",
      en: "This is my bag.",
      my: "ဒါ ကျွန်တော့် အိတ်ပါ။",
    },
  },
  {
    id: "n5-v-tokei", level: "N5", week: 1, day: 2,
    kana: "とけい", kanji: "時計", pos: "noun",
    meaningMy: "နာရီ (လက်ပတ်နာရီ၊ တိုင်ကပ်နာရီ)", meaningEn: "watch; clock",
    example: {
      ja: "その時計は日本のですか。",
      reading: "そのとけいはにほんのですか。",
      en: "Is that watch a Japanese one?",
      my: "အဲဒီ နာရီက ဂျပန်ကလား။",
    },
  },
  {
    id: "n5-v-kasa", level: "N5", week: 1, day: 2,
    kana: "かさ", kanji: "傘", pos: "noun",
    meaningMy: "ထီး", meaningEn: "umbrella",
    example: {
      ja: "あの傘はだれのですか。",
      reading: "あのかさはだれのですか。",
      en: "Whose umbrella is that over there?",
      my: "ဟိုက ထီးက ဘယ်သူ့ဟာလဲ။",
    },
  },
  {
    id: "n5-v-kutsu", level: "N5", week: 1, day: 2,
    kana: "くつ", kanji: "靴", pos: "noun",
    meaningMy: "ဖိနပ်", meaningEn: "shoes",
    example: {
      ja: "新しい靴を買いました。",
      reading: "あたらしいくつをかいました。",
      en: "I bought new shoes.",
      my: "ဖိနပ်အသစ် ဝယ်ခဲ့တယ်။",
    },
  },
  {
    id: "n5-v-boushi", level: "N5", week: 1, day: 2,
    kana: "ぼうし", kanji: "帽子", pos: "noun",
    meaningMy: "ဦးထုပ်", meaningEn: "hat; cap",
    example: {
      ja: "この帽子はいくらですか。",
      reading: "このぼうしはいくらですか。",
      en: "How much is this hat?",
      my: "ဒီ ဦးထုပ် ဘယ်လောက်လဲ။",
    },
  },
  {
    id: "n5-v-enpitsu", level: "N5", week: 1, day: 2,
    kana: "えんぴつ", kanji: "鉛筆", pos: "noun",
    meaningMy: "ခဲတံ", meaningEn: "pencil",
    example: {
      ja: "鉛筆で名前を書いてください。",
      reading: "えんぴつでなまえをかいてください。",
      en: "Please write your name in pencil.",
      my: "ခဲတံနဲ့ နာမည် ရေးပါ။",
    },
  },
  {
    id: "n5-v-tsukue", level: "N5", week: 1, day: 2,
    kana: "つくえ", kanji: "机", pos: "noun",
    meaningMy: "စာရေးစားပွဲ", meaningEn: "desk",
    example: {
      ja: "机の上に辞書があります。",
      reading: "つくえのうえにじしょがあります。",
      en: "There's a dictionary on the desk.",
      my: "စာရေးစားပွဲပေါ်မှာ အဘိဓာန် ရှိတယ်။",
    },
  },
  {
    id: "n5-v-isu", level: "N5", week: 1, day: 2,
    kana: "いす", kanji: null, pos: "noun",
    meaningMy: "ကုလားထိုင်", meaningEn: "chair",
    example: {
      ja: "このいすに座ってください。",
      reading: "このいすにすわってください。",
      en: "Please sit on this chair.",
      my: "ဒီ ကုလားထိုင်မှာ ထိုင်ပါ။",
    },
  },
  // ---- Week 1 「はじめまして」, Day 3 · 数字と時間
  {
    id: "n5-v-ji", level: "N5", week: 1, day: 3,
    kana: "じ", kanji: "時", pos: "counter",
    meaningMy: "(အချိန်) နာရီ", meaningEn: "o'clock",
    example: {
      ja: "今、三時です。",
      reading: "いま、さんじです。",
      en: "It's three o'clock now.",
      my: "အခု သုံးနာရီ ရှိပြီ။",
    },
  },
  {
    id: "n5-v-fun", level: "N5", week: 1, day: 3,
    kana: "ふん", kanji: "分", pos: "counter",
    meaningMy: "မိနစ်", meaningEn: "minute(s)",
    example: {
      ja: "駅まで十分かかります。",
      reading: "えきまでじゅっぷんかかります。",
      en: "It takes ten minutes to the station.",
      my: "ဘူတာအထိ ဆယ်မိနစ် ကြာတယ်။",
    },
  },
  {
    id: "n5-v-han", level: "N5", week: 1, day: 3,
    kana: "はん", kanji: "半", pos: "noun",
    meaningMy: "(နာရီ) ခွဲ၊ တစ်ဝက်", meaningEn: "half (past the hour)",
    example: {
      ja: "七時半に起きます。",
      reading: "しちじはんにおきます。",
      en: "I get up at half past seven.",
      my: "ခုနစ်နာရီခွဲမှာ အိပ်ရာထတယ်။",
    },
  },
  {
    id: "n5-v-nanji", level: "N5", week: 1, day: 3,
    kana: "なんじ", kanji: "何時", pos: "noun",
    meaningMy: "ဘယ်နှနာရီ", meaningEn: "what time",
    example: {
      ja: "今、何時ですか。",
      reading: "いま、なんじですか。",
      en: "What time is it now?",
      my: "အခု ဘယ်နှနာရီ ရှိပြီလဲ။",
    },
  },
  {
    id: "n5-v-asa", level: "N5", week: 1, day: 3,
    kana: "あさ", kanji: "朝", pos: "noun",
    meaningMy: "မနက်", meaningEn: "morning",
    example: {
      ja: "朝、コーヒーを飲みます。",
      reading: "あさ、コーヒーをのみます。",
      en: "I drink coffee in the morning.",
      my: "မနက်ဆို ကော်ဖီ သောက်တယ်။",
    },
  },
  {
    id: "n5-v-hiru", level: "N5", week: 1, day: 3,
    kana: "ひる", kanji: "昼", pos: "noun",
    meaningMy: "နေ့လယ်", meaningEn: "noon; daytime",
    example: {
      ja: "昼は会社の近くで食べます。",
      reading: "ひるはかいしゃのちかくでたべます。",
      en: "At lunchtime I eat near the office.",
      my: "နေ့လယ်စာကို ရုံးနားမှာ စားတယ်။",
    },
  },
  {
    id: "n5-v-yuugata", level: "N5", week: 1, day: 3,
    kana: "ゆうがた", kanji: "夕方", pos: "noun",
    meaningMy: "ညနေ (နေဝင်ချိန်)", meaningEn: "early evening",
    example: {
      ja: "夕方、公園を散歩します。",
      reading: "ゆうがた、こうえんをさんぽします。",
      en: "In the early evening I take a walk in the park.",
      my: "ညနေဘက် ပန်းခြံထဲ လမ်းလျှောက်တယ်။",
    },
  },
  {
    id: "n5-v-yoru", level: "N5", week: 1, day: 3,
    kana: "よる", kanji: "夜", pos: "noun",
    meaningMy: "ည", meaningEn: "night; evening",
    example: {
      ja: "夜、テレビを見ます。",
      reading: "よる、テレビをみます。",
      en: "At night I watch TV.",
      my: "ညဆို တီဗီ ကြည့်တယ်။",
    },
  },
  // ---- Week 1 「はじめまして」, Day 4 · 毎日の生活
  {
    id: "n5-v-okiru", level: "N5", week: 1, day: 4,
    kana: "おきる", kanji: "起きる", pos: "verb",
    meaningMy: "(အိပ်ရာမှ) ထသည်", meaningEn: "to get up; to wake up",
    example: {
      ja: "毎朝六時に起きます。",
      reading: "まいあさろくじにおきます。",
      en: "I get up at six every morning.",
      my: "မနက်တိုင်း ခြောက်နာရီမှာ အိပ်ရာထတယ်။",
    },
  },
  {
    id: "n5-v-neru", level: "N5", week: 1, day: 4,
    kana: "ねる", kanji: "寝る", pos: "verb",
    meaningMy: "အိပ်သည်", meaningEn: "to sleep; to go to bed",
    example: {
      ja: "昨日は十一時に寝ました。",
      reading: "きのうはじゅういちじにねました。",
      en: "Yesterday I went to bed at eleven.",
      my: "မနေ့က ဆယ့်တစ်နာရီမှာ အိပ်ခဲ့တယ်။",
    },
  },
  {
    id: "n5-v-hataraku", level: "N5", week: 1, day: 4,
    kana: "はたらく", kanji: "働く", pos: "verb",
    meaningMy: "အလုပ်လုပ်သည်", meaningEn: "to work",
    example: {
      ja: "姉は銀行で働いています。",
      reading: "あねはぎんこうではたらいています。",
      en: "My older sister works at a bank.",
      my: "အစ်မက ဘဏ်မှာ အလုပ်လုပ်တယ်။",
    },
  },
  {
    id: "n5-v-asobu", level: "N5", week: 1, day: 4,
    kana: "あそぶ", kanji: "遊ぶ", pos: "verb",
    meaningMy: "ကစားသည်၊ (သူငယ်ချင်းနှင့်) အပြင်ထွက်လည်သည်", meaningEn: "to play; to hang out",
    example: {
      ja: "日曜日は友だちと遊びます。",
      reading: "にちようびはともだちとあそびます。",
      en: "On Sundays I hang out with friends.",
      my: "တနင်္ဂနွေနေ့ဆို သူငယ်ချင်းတွေနဲ့ လျှောက်လည်တယ်။",
    },
  },
  {
    id: "n5-v-benkyou", level: "N5", week: 1, day: 4,
    kana: "べんきょう", kanji: "勉強", pos: "suru-verb",
    meaningMy: "စာလေ့လာခြင်း", meaningEn: "study",
    example: {
      ja: "毎晩、日本語を勉強します。",
      reading: "まいばん、にほんごをべんきょうします。",
      en: "I study Japanese every evening.",
      my: "ညတိုင်း ဂျပန်စာ လေ့လာတယ်။",
    },
  },
  {
    id: "n5-v-owaru", level: "N5", week: 1, day: 4,
    kana: "おわる", kanji: "終わる", pos: "verb",
    meaningMy: "ပြီးဆုံးသည်", meaningEn: "to end; to finish",
    example: {
      ja: "仕事は五時に終わります。",
      reading: "しごとはごじにおわります。",
      en: "Work finishes at five.",
      my: "အလုပ်က ငါးနာရီမှာ ပြီးတယ်။",
    },
  },
  {
    id: "n5-v-hajimaru", level: "N5", week: 1, day: 4,
    kana: "はじまる", kanji: "始まる", pos: "verb",
    meaningMy: "စတင်သည်", meaningEn: "to begin",
    example: {
      ja: "授業は九時に始まります。",
      reading: "じゅぎょうはくじにはじまります。",
      en: "Class begins at nine.",
      my: "အတန်းက ကိုးနာရီမှာ စတယ်။",
    },
  },
  {
    id: "n5-v-asagohan", level: "N5", week: 1, day: 4,
    kana: "あさごはん", kanji: "朝ご飯", pos: "noun",
    meaningMy: "မနက်စာ", meaningEn: "breakfast",
    example: {
      ja: "今日は朝ご飯を食べませんでした。",
      reading: "きょうはあさごはんをたべませんでした。",
      en: "I didn't eat breakfast today.",
      my: "ဒီနေ့ မနက်စာ မစားခဲ့ဘူး။",
    },
  },
  // ---- Week 1 「はじめまして」, Day 5 · どこへ行きますか
  {
    id: "n5-v-eki", level: "N5", week: 1, day: 5,
    kana: "えき", kanji: "駅", pos: "noun",
    meaningMy: "ဘူတာ(ရုံ)", meaningEn: "station",
    example: {
      ja: "駅はどこですか。",
      reading: "えきはどこですか。",
      en: "Where is the station?",
      my: "ဘူတာ ဘယ်မှာလဲ။",
    },
  },
  {
    id: "n5-v-ginkou", level: "N5", week: 1, day: 5,
    kana: "ぎんこう", kanji: "銀行", pos: "noun",
    meaningMy: "ဘဏ်", meaningEn: "bank",
    example: {
      ja: "明日、銀行へ行きます。",
      reading: "あした、ぎんこうへいきます。",
      en: "I'm going to the bank tomorrow.",
      my: "မနက်ဖြန် ဘဏ်ကို သွားမယ်။",
    },
  },
  {
    id: "n5-v-yuubinkyoku", level: "N5", week: 1, day: 5,
    kana: "ゆうびんきょく", kanji: "郵便局", pos: "noun",
    meaningMy: "စာတိုက်", meaningEn: "post office",
    example: {
      ja: "郵便局は九時からです。",
      reading: "ゆうびんきょくはくじからです。",
      en: "The post office opens at nine.",
      my: "စာတိုက်က ကိုးနာရီကစ ဖွင့်တယ်။",
    },
  },
  {
    id: "n5-v-toshokan", level: "N5", week: 1, day: 5,
    kana: "としょかん", kanji: "図書館", pos: "noun",
    meaningMy: "စာကြည့်တိုက်", meaningEn: "library",
    example: {
      ja: "図書館で本を読みます。",
      reading: "としょかんでほんをよみます。",
      en: "I read books at the library.",
      my: "စာကြည့်တိုက်မှာ စာအုပ် ဖတ်တယ်။",
    },
  },
  {
    id: "n5-v-byouin", level: "N5", week: 1, day: 5,
    kana: "びょういん", kanji: "病院", pos: "noun",
    meaningMy: "ဆေးရုံ", meaningEn: "hospital; clinic",
    example: {
      ja: "母と病院へ行きました。",
      reading: "ははとびょういんへいきました。",
      en: "I went to the hospital with my mother.",
      my: "အမေနဲ့ ဆေးရုံ သွားခဲ့တယ်။",
    },
  },
  {
    id: "n5-v-hikouki", level: "N5", week: 1, day: 5,
    kana: "ひこうき", kanji: "飛行機", pos: "noun",
    meaningMy: "လေယာဉ်", meaningEn: "airplane",
    example: {
      ja: "飛行機で日本へ来ました。",
      reading: "ひこうきでにほんへきました。",
      en: "I came to Japan by plane.",
      my: "လေယာဉ်နဲ့ ဂျပန်ကို လာခဲ့တယ်။",
    },
  },
  {
    id: "n5-v-depaato", level: "N5", week: 1, day: 5,
    kana: "デパート", kanji: null, pos: "noun",
    meaningMy: "ကုန်တိုက် (department store)", meaningEn: "department store",
    example: {
      ja: "日曜日にデパートへ行きませんか。",
      reading: "にちようびにデパートへいきませんか。",
      en: "Shall we go to the department store on Sunday?",
      my: "တနင်္ဂနွေနေ့ ကုန်တိုက် သွားကြမလား။",
    },
  },
  {
    id: "n5-v-kouen", level: "N5", week: 1, day: 5,
    kana: "こうえん", kanji: "公園", pos: "noun",
    meaningMy: "ပန်းခြံ", meaningEn: "park",
    example: {
      ja: "公園で子どもが遊んでいます。",
      reading: "こうえんでこどもがあそんでいます。",
      en: "Children are playing in the park.",
      my: "ပန်းခြံထဲမှာ ကလေးတွေ ကစားနေတယ်။",
    },
  },
  // ---- Week 1 「はじめまして」, Day 6 · だれと・なにで
  {
    id: "n5-v-kazoku", level: "N5", week: 1, day: 6,
    kana: "かぞく", kanji: "家族", pos: "noun",
    meaningMy: "မိသားစု", meaningEn: "family",
    example: {
      ja: "私の家族は五人です。",
      reading: "わたしのかぞくはごにんです。",
      en: "There are five people in my family.",
      my: "ကျွန်တော့် မိသားစုက ငါးယောက်ပါ။",
    },
  },
  {
    id: "n5-v-kyoudai", level: "N5", week: 1, day: 6,
    kana: "きょうだい", kanji: "兄弟", pos: "noun",
    meaningMy: "မောင်နှမ၊ ညီအစ်ကို", meaningEn: "siblings; brothers and sisters",
    example: {
      ja: "兄弟が三人います。",
      reading: "きょうだいがさんにんいます。",
      en: "I have three brothers and sisters.",
      my: "မောင်နှမ သုံးယောက် ရှိတယ်။",
    },
  },
  {
    id: "n5-v-tomodachi", level: "N5", week: 1, day: 6,
    kana: "ともだち", kanji: "友だち", pos: "noun",
    meaningMy: "သူငယ်ချင်း", meaningEn: "friend",
    example: {
      ja: "友だちと日本語を勉強します。",
      reading: "ともだちとにほんごをべんきょうします。",
      en: "I study Japanese with a friend.",
      my: "သူငယ်ချင်းနဲ့ ဂျပန်စာ လေ့လာတယ်။",
    },
  },
  {
    id: "n5-v-issho-ni", level: "N5", week: 1, day: 6,
    kana: "いっしょに", kanji: "一緒に", pos: "adverb",
    meaningMy: "အတူတူ", meaningEn: "together",
    example: {
      ja: "一緒に帰りましょう。",
      reading: "いっしょにかえりましょう。",
      en: "Let's go home together.",
      my: "အတူတူ ပြန်ကြရအောင်။",
    },
  },
  {
    id: "n5-v-aruite", level: "N5", week: 1, day: 6,
    kana: "あるいて", kanji: "歩いて", pos: "expression",
    meaningMy: "လမ်းလျှောက်၍", meaningEn: "on foot",
    example: {
      ja: "家から駅まで歩いて行きます。",
      reading: "いえからえきまであるいていきます。",
      en: "I walk from home to the station.",
      my: "အိမ်ကနေ ဘူတာအထိ လမ်းလျှောက်ပြီး သွားတယ်။",
    },
  },
  {
    id: "n5-v-jitensha", level: "N5", week: 1, day: 6,
    kana: "じてんしゃ", kanji: "自転車", pos: "noun",
    meaningMy: "စက်ဘီး", meaningEn: "bicycle",
    example: {
      ja: "自転車で学校へ行きます。",
      reading: "じてんしゃでがっこうへいきます。",
      en: "I go to school by bicycle.",
      my: "စက်ဘီးနဲ့ ကျောင်း သွားတယ်။",
    },
  },
  {
    id: "n5-v-takushii", level: "N5", week: 1, day: 6,
    kana: "タクシー", kanji: null, pos: "noun",
    meaningMy: "တက္ကစီ", meaningEn: "taxi",
    example: {
      ja: "雨ですから、タクシーで帰ります。",
      reading: "あめですから、タクシーでかえります。",
      en: "It's raining, so I'll go home by taxi.",
      my: "မိုးရွာနေလို့ တက္ကစီနဲ့ ပြန်မယ်။",
    },
  },
  {
    id: "n5-v-basu", level: "N5", week: 1, day: 6,
    kana: "バス", kanji: null, pos: "noun",
    meaningMy: "ဘတ်စ်ကား", meaningEn: "bus",
    example: {
      ja: "バスで会社へ行きます。",
      reading: "バスでかいしゃへいきます。",
      en: "I go to work by bus.",
      my: "ဘတ်စ်ကားနဲ့ ရုံး သွားတယ်။",
    },
  },
];
