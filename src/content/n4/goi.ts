import type { GoiCard } from "../types";

// N4 vocabulary: Memori's own plan (docs/n4-syllabus-map.md), 10 words per
// study day. Every example and all Burmese/English are Memori's own.
// Burmese (`*My`) is a draft pending native review.

export const N4_GOI: GoiCard[] = [
  // ---- Week 1 「ふつうの話し方」, Day 1 · 家族と自分
  {
    id: "n4-v-sofu", level: "N4", week: 1, day: 1,
    kana: "そふ", kanji: "祖父", pos: "noun",
    meaningMy: "(ကိုယ့်) အဘိုး", meaningEn: "(my) grandfather",
    example: {
      ja: "祖父は八十歳です。",
      reading: "そふははちじゅっさいです。",
      en: "My grandfather is eighty.",
      my: "အဘိုးက အသက် ရှစ်ဆယ်ပါ။",
    },
  },
  {
    id: "n4-v-sobo", level: "N4", week: 1, day: 1,
    kana: "そぼ", kanji: "祖母", pos: "noun",
    meaningMy: "(ကိုယ့်) အဘွား", meaningEn: "(my) grandmother",
    example: {
      ja: "祖母は田舎に住んでいます。",
      reading: "そぼはいなかにすんでいます。",
      en: "My grandmother lives in the countryside.",
      my: "အဘွားက တောမှာ နေတယ်။",
    },
  },
  {
    id: "n4-v-ryoushin", level: "N4", week: 1, day: 1,
    kana: "りょうしん", kanji: "両親", pos: "noun",
    meaningMy: "မိဘ (နှစ်ပါး)", meaningEn: "parents",
    example: {
      ja: "両親は元気です。",
      reading: "りょうしんはげんきです。",
      en: "My parents are well.",
      my: "မိဘတွေ နေကောင်းကြပါတယ်။",
    },
  },
  {
    id: "n4-v-tsuma", level: "N4", week: 1, day: 1,
    kana: "つま", kanji: "妻", pos: "noun",
    meaningMy: "(ကိုယ့်) ဇနီး", meaningEn: "(my) wife",
    example: {
      ja: "妻は看護師です。",
      reading: "つまはかんごしです。",
      en: "My wife is a nurse.",
      my: "ဇနီးက သူနာပြုပါ။",
    },
  },
  {
    id: "n4-v-otto", level: "N4", week: 1, day: 1,
    kana: "おっと", kanji: "夫", pos: "noun",
    meaningMy: "(ကိုယ့်) ခင်ပွန်း", meaningEn: "(my) husband",
    example: {
      ja: "夫は料理が上手です。",
      reading: "おっとはりょうりがじょうずです。",
      en: "My husband is a good cook.",
      my: "ခင်ပွန်းက ဟင်းချက် တော်တယ်။",
    },
  },
  {
    id: "n4-v-musuko", level: "N4", week: 1, day: 1,
    kana: "むすこ", kanji: "息子", pos: "noun",
    meaningMy: "သား", meaningEn: "son",
    example: {
      ja: "息子は小学生です。",
      reading: "むすこはしょうがくせいです。",
      en: "My son is at primary school.",
      my: "သားက မူလတန်းကျောင်းသားပါ။",
    },
  },
  {
    id: "n4-v-musume", level: "N4", week: 1, day: 1,
    kana: "むすめ", kanji: "娘", pos: "noun",
    meaningMy: "သမီး", meaningEn: "daughter",
    example: {
      ja: "娘は今年、大学に入りました。",
      reading: "むすめはことし、だいがくにはいりました。",
      en: "My daughter started university this year.",
      my: "သမီးက ဒီနှစ် တက္ကသိုလ် ဝင်ခဲ့တယ်။",
    },
  },
  {
    id: "n4-v-itoko", level: "N4", week: 1, day: 1,
    kana: "いとこ", kanji: null, pos: "noun",
    meaningMy: "ဝမ်းကွဲ (ညီအစ်ကို၊ ညီအစ်မ)", meaningEn: "cousin",
    example: {
      ja: "いとこはアメリカに住んでいます。",
      reading: "いとこはアメリカにすんでいます。",
      en: "My cousin lives in America.",
      my: "ဝမ်းကွဲက အမေရိကမှာ နေတယ်။",
    },
  },

  {
    id: "n4-v-oji", level: "N4", week: 1, day: 1,
    kana: "おじ", kanji: null, pos: "noun",
    meaningMy: "ဦးလေး", meaningEn: "uncle",
    example: {
      ja: "おじは大阪で店をやっています。",
      reading: "おじはおおさかでみせをやっています。",
      en: "My uncle runs a shop in Osaka.",
      my: "ဦးလေးက အိုဆာကာမှာ ဆိုင်ဖွင့်ထားတယ်။",
    },
  },
  {
    id: "n4-v-oba", level: "N4", week: 1, day: 1,
    kana: "おば", kanji: null, pos: "noun",
    meaningMy: "အဒေါ်", meaningEn: "aunt",
    example: {
      ja: "おばからプレゼントをもらいました。",
      reading: "おばからプレゼントをもらいました。",
      en: "I got a present from my aunt.",
      my: "အဒေါ်ဆီက လက်ဆောင် ရခဲ့တယ်။",
    },
  },
  // ---- Week 1 「ふつうの話し方」, Day 2 · できること
  {
    id: "n4-v-dekiru", level: "N4", week: 1, day: 2,
    kana: "できる", kanji: null, pos: "verb",
    meaningMy: "တတ်နိုင်သည်၊ ပြီးစီးသည်", meaningEn: "can; to be able; to be ready",
    example: {
      ja: "妹はフランス語ができます。",
      reading: "いもうとはフランスごができます。",
      en: "My younger sister can speak French.",
      my: "ညီမလေးက ပြင်သစ်စကား တတ်တယ်။",
    },
  },
  {
    id: "n4-v-tokui", level: "N4", week: 1, day: 2,
    kana: "とくい", kanji: "得意", pos: "na-adjective",
    meaningMy: "(မိမိ၏) အားသာချက်ဖြစ်သော", meaningEn: "good at; one's strong point",
    example: {
      ja: "私は数学が得意です。",
      reading: "わたしはすうがくがとくいです。",
      en: "Maths is my strong subject.",
      my: "ကျွန်တော် သင်္ချာ တော်တယ်။",
    },
  },
  {
    id: "n4-v-nigate", level: "N4", week: 1, day: 2,
    kana: "にがて", kanji: "苦手", pos: "na-adjective",
    meaningMy: "မကျွမ်းကျင်သော၊ မနှစ်သက်သော", meaningEn: "weak at; not fond of",
    example: {
      ja: "私は朝が苦手です。",
      reading: "わたしはあさがにがてです。",
      en: "I'm not a morning person.",
      my: "ကျွန်တော် မနက်စောစော မထနိုင်ဘူး။",
    },
  },
  {
    id: "n4-v-heta", level: "N4", week: 1, day: 2,
    kana: "へた", kanji: "下手", pos: "na-adjective",
    meaningMy: "ညံ့ဖျင်းသော", meaningEn: "poor at; unskilled",
    example: {
      ja: "私は歌が下手です。",
      reading: "わたしはうたがへたです。",
      en: "I'm bad at singing.",
      my: "ကျွန်တော် သီချင်းဆို ညံ့တယ်။",
    },
  },
  {
    id: "n4-v-jouzu", level: "N4", week: 1, day: 2,
    kana: "じょうず", kanji: "上手", pos: "na-adjective",
    meaningMy: "(အခြားသူ) ကျွမ်းကျင်သော", meaningEn: "skilful; good at (said of others)",
    example: {
      ja: "山田さんはダンスが上手ですね。",
      reading: "やまださんはダンスがじょうずですね。",
      en: "Ms Yamada is a great dancer, isn't she?",
      my: "ယာမာဒါစံက ကခုန် တော်တယ်နော်။",
    },
  },
  {
    id: "n4-v-sukii", level: "N4", week: 1, day: 2,
    kana: "スキー", kanji: null, pos: "noun",
    meaningMy: "နှင်းလျှောစီးခြင်း (ski)", meaningEn: "skiing",
    example: {
      ja: "冬に北海道でスキーをしました。",
      reading: "ふゆにほっかいどうでスキーをしました。",
      en: "I went skiing in Hokkaido in the winter.",
      my: "ဆောင်းရာသီမှာ ဟော့ကိုင်းဒိုးမှာ နှင်းလျှောစီးခဲ့တယ်။",
    },
  },
  {
    id: "n4-v-dansu", level: "N4", week: 1, day: 2,
    kana: "ダンス", kanji: null, pos: "noun",
    meaningMy: "အက", meaningEn: "dance; dancing",
    example: {
      ja: "毎週、ダンスを習っています。",
      reading: "まいしゅう、ダンスをならっています。",
      en: "I take dance lessons every week.",
      my: "အပတ်တိုင်း အက သင်နေတယ်။",
    },
  },
  {
    id: "n4-v-hiku", level: "N4", week: 1, day: 2,
    kana: "ひく", kanji: "弾く", pos: "verb",
    meaningMy: "(ဂီတာ၊ စန္ဒယား) တီးသည်", meaningEn: "to play (piano, guitar…)",
    example: {
      ja: "姉はピアノが弾けます。",
      reading: "あねはピアノがひけます。",
      en: "My older sister can play the piano.",
      my: "အစ်မက စန္ဒယား တီးတတ်တယ်။",
    },
  },
  {
    id: "n4-v-kikai", level: "N4", week: 1, day: 2,
    kana: "きかい", kanji: "機械", pos: "noun",
    meaningMy: "စက်", meaningEn: "machine",
    example: {
      ja: "この機械の使い方がわかりません。",
      reading: "このきかいのつかいかたがわかりません。",
      en: "I don't know how to use this machine.",
      my: "ဒီ စက်ကို ဘယ်လို သုံးရလဲ မသိဘူး။",
    },
  },
  {
    id: "n4-v-shikata", level: "N4", week: 1, day: 2,
    kana: "しかた", kanji: "仕方", pos: "noun",
    meaningMy: "နည်းလမ်း", meaningEn: "way of doing; method",
    example: {
      ja: "料理の仕方を母に習いました。",
      reading: "りょうりのしかたをははにならいました。",
      en: "I learned how to cook from my mother.",
      my: "ဟင်းချက်နည်းကို အမေဆီက သင်ခဲ့တယ်။",
    },
  },
  // ---- Week 1 「ふつうの話し方」, Day 3 · これからの予定
  {
    id: "n4-v-shuumatsu", level: "N4", week: 1, day: 3,
    kana: "しゅうまつ", kanji: "週末", pos: "noun",
    meaningMy: "အပတ်ကုန် (စနေ၊ တနင်္ဂနွေ)", meaningEn: "weekend",
    example: {
      ja: "週末は何をしますか。",
      reading: "しゅうまつはなにをしますか。",
      en: "What are you doing at the weekend?",
      my: "စနေတနင်္ဂနွေမှာ ဘာလုပ်မလဲ။",
    },
  },
  {
    id: "n4-v-saraishuu", level: "N4", week: 1, day: 3,
    kana: "さらいしゅう", kanji: "再来週", pos: "noun",
    meaningMy: "နောက်နှစ်ပတ်", meaningEn: "the week after next",
    example: {
      ja: "再来週、テストがあります。",
      reading: "さらいしゅう、テストがあります。",
      en: "There's a test the week after next.",
      my: "နောက်နှစ်ပတ်မှာ စာမေးပွဲ ရှိတယ်။",
    },
  },
  {
    id: "n4-v-sarainen", level: "N4", week: 1, day: 3,
    kana: "さらいねん", kanji: "再来年", pos: "noun",
    meaningMy: "နောက်နှစ်နှစ်", meaningEn: "the year after next",
    example: {
      ja: "再来年、大学を卒業します。",
      reading: "さらいねん、だいがくをそつぎょうします。",
      en: "I'll graduate from university the year after next.",
      my: "နောက်နှစ်နှစ်မှာ တက္ကသိုလ် ပြီးမယ်။",
    },
  },
  {
    id: "n4-v-kondo", level: "N4", week: 1, day: 3,
    kana: "こんど", kanji: "今度", pos: "noun",
    meaningMy: "နောက်တစ်ကြိမ်၊ ယခုတစ်ကြိမ်", meaningEn: "next time; this time",
    example: {
      ja: "今度、一緒に食事に行きましょう。",
      reading: "こんど、いっしょにしょくじにいきましょう。",
      en: "Let's go for a meal together sometime.",
      my: "နောက်တစ်ခါ အတူတူ စားသောက်ဖို့ သွားကြစို့။",
    },
  },
  {
    id: "n4-v-kono-aida", level: "N4", week: 1, day: 3,
    kana: "このあいだ", kanji: "この間", pos: "noun",
    meaningMy: "ဟိုတလောက", meaningEn: "the other day",
    example: {
      ja: "この間、駅で先生に会いました。",
      reading: "このあいだ、えきでせんせいにあいました。",
      en: "The other day I ran into my teacher at the station.",
      my: "ဟိုတလောက ဘူတာမှာ ဆရာနဲ့ တွေ့ခဲ့တယ်။",
    },
  },
  {
    id: "n4-v-korekara", level: "N4", week: 1, day: 3,
    kana: "これから", kanji: null, pos: "expression",
    meaningMy: "ယခုမှစ၍", meaningEn: "from now (on)",
    example: {
      ja: "これから会議があります。",
      reading: "これからかいぎがあります。",
      en: "I've got a meeting now.",
      my: "အခုပဲ အစည်းအဝေး ရှိတယ်။",
    },
  },
  {
    id: "n4-v-hisashiburi", level: "N4", week: 1, day: 3,
    kana: "ひさしぶり", kanji: "久しぶり", pos: "expression",
    meaningMy: "အတော်ကြာမှ", meaningEn: "after a long time; long time no see",
    example: {
      ja: "久しぶりに国の友だちに会いました。",
      reading: "ひさしぶりにくにのともだちにあいました。",
      en: "I met a friend from home for the first time in ages.",
      my: "အတော်ကြာမှ နိုင်ငံက သူငယ်ချင်းနဲ့ ပြန်တွေ့ခဲ့တယ်။",
    },
  },
  {
    id: "n4-v-mousugu", level: "N4", week: 1, day: 3,
    kana: "もうすぐ", kanji: null, pos: "adverb",
    meaningMy: "မကြာမီ", meaningEn: "soon; shortly",
    example: {
      ja: "もうすぐ夏休みです。",
      reading: "もうすぐなつやすみです。",
      en: "The summer holidays are almost here.",
      my: "မကြာခင် နွေရာသီ ပိတ်ရက် ရောက်တော့မယ်။",
    },
  },
  {
    id: "n4-v-sorosoro", level: "N4", week: 1, day: 3,
    kana: "そろそろ", kanji: null, pos: "adverb",
    meaningMy: "(အချိန်ရောက်၍) ~ချိန်ရောက်ပြီ", meaningEn: "it's about time; soon",
    example: {
      ja: "そろそろ帰りましょう。",
      reading: "そろそろかえりましょう。",
      en: "It's about time we went home.",
      my: "ပြန်ချိန် ရောက်ပြီ၊ ပြန်ကြစို့။",
    },
  },
  {
    id: "n4-v-saikin", level: "N4", week: 1, day: 3,
    kana: "さいきん", kanji: "最近", pos: "noun",
    meaningMy: "မကြာသေးမီက၊ အခုတလော", meaningEn: "recently; these days",
    example: {
      ja: "最近、よく眠れません。",
      reading: "さいきん、よくねむれません。",
      en: "I haven't been sleeping well lately.",
      my: "အခုတလော အိပ်လို့ မပျော်ဘူး။",
    },
  },
  // ---- Week 1 「ふつうの話し方」, Day 4 · ときどき
  {
    id: "n4-v-tamani", level: "N4", week: 1, day: 4,
    kana: "たまに", kanji: null, pos: "adverb",
    meaningMy: "ရံဖန်ရံခါ", meaningEn: "once in a while",
    example: {
      ja: "たまに家族に手紙を書きます。",
      reading: "たまにかぞくにてがみをかきます。",
      en: "I write to my family once in a while.",
      my: "ရံဖန်ရံခါ မိသားစုဆီ စာ ရေးတယ်။",
    },
  },
  {
    id: "n4-v-yoku", level: "N4", week: 1, day: 4,
    kana: "よく", kanji: null, pos: "adverb",
    meaningMy: "မကြာခဏ၊ ကောင်းကောင်း", meaningEn: "often; well",
    example: {
      ja: "このレストランにはよく来ます。",
      reading: "このレストランにはよくきます。",
      en: "I come to this restaurant often.",
      my: "ဒီ စားသောက်ဆိုင်ကို ခဏခဏ လာတယ်။",
    },
  },
  {
    id: "n4-v-mazu", level: "N4", week: 1, day: 4,
    kana: "まず", kanji: null, pos: "adverb",
    meaningMy: "ပထမဦးစွာ", meaningEn: "first (of all)",
    example: {
      ja: "まず手を洗ってください。",
      reading: "まずてをあらってください。",
      en: "First, please wash your hands.",
      my: "အရင်ဆုံး လက်ဆေးပါ။",
    },
  },

  {
    id: "n4-v-zehi", level: "N4", week: 1, day: 4,
    kana: "ぜひ", kanji: null, pos: "adverb",
    meaningMy: "မဖြစ်မနေ", meaningEn: "by all means; do (please)",
    example: {
      ja: "ぜひ一度、ミャンマーに来てください。",
      reading: "ぜひいちど、ミャンマーにきてください。",
      en: "Do come to Myanmar some time.",
      my: "တစ်ခါလောက် မြန်မာပြည်ကို မဖြစ်မနေ လာလည်ပါ။",
    },
  },
  {
    id: "n4-v-kitto", level: "N4", week: 1, day: 4,
    kana: "きっと", kanji: null, pos: "adverb",
    meaningMy: "သေချာပေါက်", meaningEn: "surely; certainly",
    example: {
      ja: "明日はきっと晴れるでしょう。",
      reading: "あしたはきっとはれるでしょう。",
      en: "It will surely be sunny tomorrow.",
      my: "မနက်ဖြန် သေချာပေါက် နေသာမှာပါ။",
    },
  },
  {
    id: "n4-v-kanarazu", level: "N4", week: 1, day: 4,
    kana: "かならず", kanji: "必ず", pos: "adverb",
    meaningMy: "မုချ၊ မပျက်မကွက်", meaningEn: "without fail; always",
    example: {
      ja: "寝る前に必ず歯を磨きます。",
      reading: "ねるまえにかならずはをみがきます。",
      en: "I always brush my teeth before bed.",
      my: "မအိပ်ခင် မပျက်မကွက် သွားတိုက်တယ်။",
    },
  },
  {
    id: "n4-v-zutto", level: "N4", week: 1, day: 4,
    kana: "ずっと", kanji: null, pos: "adverb",
    meaningMy: "တစ်ချိန်လုံး၊ အများကြီး (ပို၍)", meaningEn: "all the time; much (more)",
    example: {
      ja: "昨日はずっと家にいました。",
      reading: "きのうはずっといえにいました。",
      en: "I was at home all day yesterday.",
      my: "မနေ့က တစ်နေကုန် အိမ်မှာပဲ ရှိခဲ့တယ်။",
    },
  },
  {
    id: "n4-v-itsudemo", level: "N4", week: 1, day: 4,
    kana: "いつでも", kanji: null, pos: "adverb",
    meaningMy: "အချိန်မရွေး", meaningEn: "any time; always",
    example: {
      ja: "困ったときは、いつでも電話してください。",
      reading: "こまったときは、いつでもでんわしてください。",
      en: "Call me any time you're in trouble.",
      my: "အခက်အခဲ ရှိရင် အချိန်မရွေး ဖုန်းဆက်ပါ။",
    },
  },

  {
    id: "n4-v-yatto", level: "N4", week: 1, day: 4,
    kana: "やっと", kanji: null, pos: "adverb",
    meaningMy: "နောက်ဆုံးတော့", meaningEn: "at last; finally",
    example: {
      ja: "やっと宿題が終わりました。",
      reading: "やっとしゅくだいがおわりました。",
      en: "I've finally finished my homework.",
      my: "နောက်ဆုံးတော့ အိမ်စာ ပြီးသွားပြီ။",
    },
  },
  {
    id: "n4-v-dandan", level: "N4", week: 1, day: 4,
    kana: "だんだん", kanji: null, pos: "adverb",
    meaningMy: "တဖြည်းဖြည်း", meaningEn: "gradually",
    example: {
      ja: "だんだん寒くなりました。",
      reading: "だんだんさむくなりました。",
      en: "It has gradually got colder.",
      my: "တဖြည်းဖြည်း အေးလာတယ်။",
    },
  },
  // ---- Week 1 「ふつうの話し方」, Day 5 · 理由を言う①
  {
    id: "n4-v-urusai", level: "N4", week: 1, day: 5,
    kana: "うるさい", kanji: null, pos: "i-adjective",
    meaningMy: "ဆူညံသော", meaningEn: "noisy; annoying",
    example: {
      ja: "隣の部屋がうるさいです。",
      reading: "となりのへやがうるさいです。",
      en: "The room next door is noisy.",
      my: "ဘေးအခန်းက ဆူညံတယ်။",
    },
  },
  {
    id: "n4-v-semai", level: "N4", week: 1, day: 5,
    kana: "せまい", kanji: "狭い", pos: "i-adjective",
    meaningMy: "ကျဉ်းသော", meaningEn: "small; narrow; cramped",
    example: {
      ja: "私の部屋は狭いです。",
      reading: "わたしのへやはせまいです。",
      en: "My room is small.",
      my: "ကျွန်တော့် အခန်းက ကျဉ်းတယ်။",
    },
  },
  {
    id: "n4-v-hiroi", level: "N4", week: 1, day: 5,
    kana: "ひろい", kanji: "広い", pos: "i-adjective",
    meaningMy: "ကျယ်သော", meaningEn: "spacious; wide",
    example: {
      ja: "この公園はとても広いです。",
      reading: "このこうえんはとてもひろいです。",
      en: "This park is very big.",
      my: "ဒီ ပန်းခြံက အရမ်း ကျယ်တယ်။",
    },
  },
  {
    id: "n4-v-tsumetai", level: "N4", week: 1, day: 5,
    kana: "つめたい", kanji: "冷たい", pos: "i-adjective",
    meaningMy: "(ထိတွေ့၍) အေးသော", meaningEn: "cold (to the touch)",
    example: {
      ja: "冬は水がとても冷たいです。",
      reading: "ふゆはみずがとてもつめたいです。",
      en: "In winter the water is very cold.",
      my: "ဆောင်းရာသီမှာ ရေက အရမ်း အေးတယ်။",
    },
  },
  {
    id: "n4-v-nurui", level: "N4", week: 1, day: 5,
    kana: "ぬるい", kanji: null, pos: "i-adjective",
    meaningMy: "နွေးရုံသာ နွေးသော", meaningEn: "lukewarm",
    example: {
      ja: "このお茶はぬるいです。",
      reading: "このおちゃはぬるいです。",
      en: "This tea has gone lukewarm.",
      my: "ဒီ လက်ဖက်ရည်က နွေးရုံပဲ နွေးတော့တယ်။",
    },
  },
  {
    id: "n4-v-katai", level: "N4", week: 1, day: 5,
    kana: "かたい", kanji: "固い", pos: "i-adjective",
    meaningMy: "မာသော", meaningEn: "hard; stiff",
    example: {
      ja: "このパンは固いです。",
      reading: "このパンはかたいです。",
      en: "This bread is hard.",
      my: "ဒီ ပေါင်မုန့်က မာတယ်။",
    },
  },
  {
    id: "n4-v-yawarakai", level: "N4", week: 1, day: 5,
    kana: "やわらかい", kanji: "柔らかい", pos: "i-adjective",
    meaningMy: "ပျော့သော", meaningEn: "soft",
    example: {
      ja: "このベッドは柔らかいです。",
      reading: "このベッドはやわらかいです。",
      en: "This bed is soft.",
      my: "ဒီ အိပ်ရာက ပျော့တယ်။",
    },
  },
  {
    id: "n4-v-kibishii", level: "N4", week: 1, day: 5,
    kana: "きびしい", kanji: "厳しい", pos: "i-adjective",
    meaningMy: "တင်းကျပ်သော", meaningEn: "strict",
    example: {
      ja: "私の父はとても厳しいです。",
      reading: "わたしのちちはとてもきびしいです。",
      en: "My father is very strict.",
      my: "ကျွန်တော့် အဖေက အရမ်း တင်းကျပ်တယ်။",
    },
  },
  {
    id: "n4-v-yasashii-kind", level: "N4", week: 1, day: 5,
    kana: "やさしい", kanji: "優しい", pos: "i-adjective",
    meaningMy: "သဘောကောင်းသော", meaningEn: "kind; gentle",
    example: {
      ja: "先生はいつも優しいです。",
      reading: "せんせいはいつもやさしいです。",
      en: "The teacher is always kind.",
      my: "ဆရာက အမြဲ သဘောကောင်းတယ်။",
    },
  },
  {
    id: "n4-v-sugoi", level: "N4", week: 1, day: 5,
    kana: "すごい", kanji: null, pos: "i-adjective",
    meaningMy: "အံ့သြစရာကောင်းသော", meaningEn: "amazing; tremendous",
    example: {
      ja: "すごい雨ですね。",
      reading: "すごいあめですね。",
      en: "What heavy rain!",
      my: "မိုးတွေ အရမ်း သည်းတာပဲ။",
    },
  },
  // ---- Week 1 「ふつうの話し方」, Day 6 · 理由を言う②
  {
    id: "n4-v-kowareru", level: "N4", week: 1, day: 6,
    kana: "こわれる", kanji: "壊れる", pos: "verb",
    meaningMy: "ပျက်စီးသည်", meaningEn: "to break (down)",
    example: {
      ja: "パソコンが壊れて、仕事ができません。",
      reading: "パソコンがこわれて、しごとができません。",
      en: "My computer broke, so I can't work.",
      my: "ကွန်ပျူတာ ပျက်သွားလို့ အလုပ် မလုပ်နိုင်ဘူး။",
    },
  },

  {
    id: "n4-v-wasuremono", level: "N4", week: 1, day: 6,
    kana: "わすれもの", kanji: "忘れ物", pos: "noun",
    meaningMy: "မေ့ကျန်ခဲ့သော ပစ္စည်း", meaningEn: "something left behind",
    example: {
      ja: "電車に忘れ物をしてしまいました。",
      reading: "でんしゃにわすれものをしてしまいました。",
      en: "I left something on the train.",
      my: "ရထားပေါ်မှာ ပစ္စည်း မေ့ကျန်ခဲ့တယ်။",
    },
  },

  {
    id: "n4-v-nebou", level: "N4", week: 1, day: 6,
    kana: "ねぼう", kanji: "寝坊", pos: "suru-verb",
    meaningMy: "အိပ်ရာထ နောက်ကျခြင်း", meaningEn: "oversleeping",
    example: {
      ja: "寝坊して、電車に遅れました。",
      reading: "ねぼうして、でんしゃにおくれました。",
      en: "I overslept and missed my train.",
      my: "အိပ်ရာထ နောက်ကျလို့ ရထား မမီခဲ့ဘူး။",
    },
  },
  {
    id: "n4-v-youji", level: "N4", week: 1, day: 6,
    kana: "ようじ", kanji: "用事", pos: "noun",
    meaningMy: "ကိစ္စ", meaningEn: "something to do; errand",
    example: {
      ja: "今日は用事があるので、早く帰ります。",
      reading: "きょうはようじがあるので、はやくかえります。",
      en: "I have something to do today, so I'm leaving early.",
      my: "ဒီနေ့ ကိစ္စ ရှိလို့ စောစော ပြန်မယ်။",
    },
  },
  {
    id: "n4-v-teiden", level: "N4", week: 1, day: 6,
    kana: "ていでん", kanji: "停電", pos: "suru-verb",
    meaningMy: "မီးပျက်ခြင်း", meaningEn: "power cut",
    example: {
      ja: "昨日の夜、二時間停電しました。",
      reading: "きのうのよる、にじかんていでんしました。",
      en: "Last night the power was out for two hours.",
      my: "မနေ့ညက နှစ်နာရီ မီးပျက်ခဲ့တယ်။",
    },
  },

  {
    id: "n4-v-kenka", level: "N4", week: 1, day: 6,
    kana: "けんか", kanji: null, pos: "suru-verb",
    meaningMy: "ရန်ဖြစ်ခြင်း", meaningEn: "quarrel; fight",
    example: {
      ja: "昨日、弟とけんかしました。",
      reading: "きのう、おとうととけんかしました。",
      en: "I had a fight with my younger brother yesterday.",
      my: "မနေ့က ညီလေးနဲ့ ရန်ဖြစ်ခဲ့တယ်။",
    },
  },
  {
    id: "n4-v-shippai", level: "N4", week: 1, day: 6,
    kana: "しっぱい", kanji: "失敗", pos: "suru-verb",
    meaningMy: "ကျရှုံးခြင်း", meaningEn: "failure; mistake",
    example: {
      ja: "試験に失敗しました。",
      reading: "しけんにしっぱいしました。",
      en: "I failed the exam.",
      my: "စာမေးပွဲ ကျခဲ့တယ်။",
    },
  },
  {
    id: "n4-v-nakusu", level: "N4", week: 1, day: 6,
    kana: "なくす", kanji: null, pos: "verb",
    meaningMy: "ပျောက်ဆုံးသည်", meaningEn: "to lose (something)",
    example: {
      ja: "駅で財布をなくしました。",
      reading: "えきでさいふをなくしました。",
      en: "I lost my wallet at the station.",
      my: "ဘူတာမှာ ပိုက်ဆံအိတ် ပျောက်သွားတယ်။",
    },
  },

  {
    id: "n4-v-rusu", level: "N4", week: 1, day: 6,
    kana: "るす", kanji: "留守", pos: "noun",
    meaningMy: "(အိမ်တွင်) မရှိခြင်း", meaningEn: "being out; nobody home",
    example: {
      ja: "電話しましたが、留守でした。",
      reading: "でんわしましたが、るすでした。",
      en: "I called, but nobody was home.",
      my: "ဖုန်းဆက်ခဲ့ပေမဲ့ အိမ်မှာ မရှိဘူး။",
    },
  },
  {
    id: "n4-v-jishin", level: "N4", week: 1, day: 6,
    kana: "じしん", kanji: "地震", pos: "noun",
    meaningMy: "ငလျင်", meaningEn: "earthquake",
    example: {
      ja: "昨日の夜、地震がありました。",
      reading: "きのうのよる、じしんがありました。",
      en: "There was an earthquake last night.",
      my: "မနေ့ညက ငလျင် လှုပ်ခဲ့တယ်။",
    },
  },
];
