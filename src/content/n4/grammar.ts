// N4 grammar (Memori's own plan: docs/n4-syllabus-map.md), 1–2 patterns per
// study day (days 1–6; day 7 is review). Original sentences. Burmese text is a
// draft until reviewed by a native speaker.

import type { GrammarPattern } from "../types";

export const N4_GRAMMAR: GrammarPattern[] = [
  // ------------------------------------------------------------ W1 D1 ---
  {
    id: "n4-g-futsuukei", level: "N4", week: 1, day: 1,
    pattern: "普通形（ふつうの話し方）", formation: "V-る／V-ない／V-た／V-なかった ・ い-adj ・ な-adj／N + だ",
    meaningEn: "plain (casual) form", meaningMy: "ရိုးရိုးပုံစံ (ရင်းနှီးသော ပြောဆိုပုံ)",
    explanationEn: "Friends and family talk in the plain form: 行く (for 行きます), 行かない, 行った, 行かなかった. い-adjectives simply drop です (高い), and な-adjectives and nouns use だ (静かだ, 学生だ). Casual questions usually drop か and rise in tone: 行く？",
    explanationMy: "သူငယ်ချင်း၊ မိသားစုနဲ့ ပြောရင် ရိုးရိုးပုံစံ သုံးပါတယ်: 行く (行きます အစား)၊ 行かない၊ 行った၊ 行かなかった။ い-နာမဝိသေသနက です ကို ဖြုတ်လိုက်ရုံပဲ (高い)၊ な-နာမဝိသေသနနဲ့ နာမ်က だ ကို သုံးပါတယ် (静かだ၊ 学生だ)။ ရင်းနှီးတဲ့ မေးခွန်းမှာ か မပါဘဲ အသံ မြှင့်ပြီး မေးလေ့ ရှိပါတယ်: 行く？",
    questions: [
      { id: "n4-g-futsuukei-q1", sentence: "「明日、学校に（　）？」「うん、行く。」", options: ["行く", "行き", "行って", "行った"], answer: 0, full: "「明日、学校に行く？」「うん、行く。」", translationEn: "\"Are you going to school tomorrow?\" \"Yeah, I am.\"", translationMy: "\"မနက်ဖြန် ကျောင်း သွားမလား။\" \"အင်း၊ သွားမယ်။\"" },
      { id: "n4-g-futsuukei-q2", sentence: "昨日は雨（　）から、どこにも行かなかった。", options: ["だ", "だった", "な", "の"], answer: 1, full: "昨日は雨だったから、どこにも行かなかった。", translationEn: "It rained yesterday, so I didn't go anywhere.", translationMy: "မနေ့က မိုးရွာလို့ ဘယ်မှ မသွားခဲ့ဘူး။" },
      { id: "n4-g-futsuukei-q3", sentence: "「このケーキ、（　）？」「うん、すごくおいしい。」", options: ["おいしいだ", "おいしく", "おいしい", "おいしかっ"], answer: 2, full: "「このケーキ、おいしい？」「うん、すごくおいしい。」", translationEn: "\"Is this cake good?\" \"Yeah, really good.\"", translationMy: "\"ဒီ ကိတ်မုန့် စားလို့ ကောင်းလား။\" \"အင်း၊ အရမ်း ကောင်းတယ်။\"" },
    ],
    sakubun: [
      { id: "n4-g-futsuukei-s1", my: "မနေ့က ဘာလုပ်ခဲ့လဲ။ (သူငယ်ချင်းကို မေးတာ)", en: "What did you do yesterday? (to a friend)", answer: "昨日、何をした？", highlight: "何をした", alternatives: ["昨日何した？"], hints: [] },
      { id: "n4-g-futsuukei-s2", my: "ဒီနေ့ အလုပ် မသွားဘူး။ (ရင်းရင်းနှီးနှီး)", en: "I'm not going to work today. (casual)", answer: "今日は会社に行かない。", highlight: "行かない", alternatives: ["今日は仕事に行かない。"], hints: [] },
      { id: "n4-g-futsuukei-s3", my: "ဒီ အခန်းက တိတ်ဆိတ်တယ်။ (ရင်းရင်းနှီးနှီး)", en: "This room is quiet. (casual)", answer: "この部屋は静かだ。", highlight: "静かだ", alternatives: ["この部屋、静かだね。"], hints: [{ ja: "静か", reading: "しずか" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D1 ---
  {
    id: "n4-g-ndesu", level: "N4", week: 1, day: 1,
    pattern: "〜んです／〜のです", formation: "普通形（な-adj・N：〜な）+ んです",
    meaningEn: "explaining, or asking for an explanation", meaningMy: "(ရှင်းပြခြင်း၊ အကြောင်းမေးခြင်း) ~ခြင်း ဖြစ်သည်",
    explanationEn: "〜んです explains a situation or asks about one: 頭が痛いんです (It's that I have a headache). どうしたんですか asks what happened. After な-adjectives and nouns use な: 休みなんです. It sounds more personal than a plain statement.",
    explanationMy: "〜んです က အခြေအနေကို ရှင်းပြတာ ဒါမှမဟုတ် အကြောင်း မေးတာပါ: 頭が痛いんです (ခေါင်းကိုက်နေလို့ပါ)။ どうしたんですか က 'ဘာဖြစ်တာလဲ' လို့ မေးတာပါ။ な-နာမဝိသေသနနဲ့ နာမ်နောက်မှာ な ထည့်ပါ: 休みなんです။ ရိုးရိုးပြောတာထက် ရင်းနှီးတဲ့ ခံစားချက် ပါပါတယ်။",
    questions: [
      { id: "n4-g-ndesu-q1", sentence: "「どうして食べないんですか。」「おなかが痛い（　）。」", options: ["んだです", "んです", "なんです", "のでした"], answer: 1, full: "「どうして食べないんですか。」「おなかが痛いんです。」", translationEn: "\"Why aren't you eating?\" \"I've got a stomach ache.\"", translationMy: "\"ဘာလို့ မစားတာလဲ။\" \"ဗိုက်နာနေလို့ပါ။\"" },
      { id: "n4-g-ndesu-q2", sentence: "明日は休み（　）んです。", options: ["だ", "の", "な", "に"], answer: 2, full: "明日は休みなんです。", translationEn: "Tomorrow's my day off, you see.", translationMy: "မနက်ဖြန် ပိတ်ရက်မို့ပါ။" },
      { id: "n4-g-ndesu-q3", sentence: "「元気がないですね。どうした（　）か。」「ちょっと疲れているんです。」", options: ["ます", "でした", "なです", "んです"], answer: 3, full: "「元気がないですね。どうしたんですか。」「ちょっと疲れているんです。」", translationEn: "\"You look a bit down. What's wrong?\" \"I'm just a little tired.\"", translationMy: "\"အားမရှိသလိုပဲ။ ဘာဖြစ်လို့လဲ။\" \"နည်းနည်း ပင်ပန်းနေလို့ပါ။\"" },
    ],
    sakubun: [
      { id: "n4-g-ndesu-s1", my: "ဘာဖြစ်လို့လဲ။", en: "What's the matter?", answer: "どうしたんですか。", highlight: "んですか", alternatives: ["どうしたのですか。"], hints: [] },
      { id: "n4-g-ndesu-s2", my: "ခေါင်းကိုက်နေလို့ပါ။", en: "It's that I have a headache.", answer: "頭が痛いんです。", highlight: "痛いんです", alternatives: ["頭が痛いのです。"], hints: [{ ja: "痛い", reading: "いたい" }] },
      { id: "n4-g-ndesu-s3", my: "ဒီ အိတ်ကို ဘယ်မှာ ဝယ်ခဲ့တာလဲ။", en: "Where did you buy this bag?", answer: "このかばん、どこで買ったんですか。", highlight: "買ったんですか", alternatives: ["このかばんはどこで買ったんですか。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W1 D2 ---
  {
    id: "n4-g-koto-ga-dekiru", level: "N4", week: 1, day: 2,
    pattern: "〜ことが できる", formation: "V-る形 ／ N + が できます",
    meaningEn: "can ~; be able to ~", meaningMy: "~နိုင်သည်",
    explanationEn: "V-る + ことができる says something is possible or someone is able to do it: 漢字を読むことができます (I can read kanji). With nouns just use が: 日本語ができます. It is a little more formal than the potential form.",
    explanationMy: "V-る + ことができる က လုပ်လို့ ရတာ ဒါမှမဟုတ် လုပ်နိုင်စွမ်း ရှိတာကို ပြောတာပါ: 漢字を読むことができます (ခန်းဂျီး ဖတ်နိုင်တယ်)။ နာမ်နဲ့ဆိုရင် が ကိုပဲ သုံးပါ: 日本語ができます။ နိုင်ခြင်းပြပုံစံ (可能形) ထက် နည်းနည်း ပိုတရားဝင်ပါတယ်။",
    questions: [
      { id: "n4-g-koto-ga-dekiru-q1", sentence: "私はピアノを（　）ことができます。", options: ["ひいて", "ひく", "ひいた", "ひき"], answer: 1, full: "私はピアノをひくことができます。", translationEn: "I can play the piano.", translationMy: "ကျွန်တော် စန္ဒယား တီးနိုင်တယ်။" },
      { id: "n4-g-koto-ga-dekiru-q2", sentence: "この図書館では、本を二週間借りる（　）ができます。", options: ["の", "もの", "こと", "ところ"], answer: 2, full: "この図書館では、本を二週間借りることができます。", translationEn: "At this library you can borrow books for two weeks.", translationMy: "ဒီ စာကြည့်တိုက်မှာ စာအုပ်ကို နှစ်ပတ် ငှားလို့ ရတယ်။" },
      { id: "n4-g-koto-ga-dekiru-q3", sentence: "「日本語（　）できますか。」「はい、少しできます。」", options: ["に", "へ", "と", "が"], answer: 3, full: "「日本語ができますか。」「はい、少しできます。」", translationEn: "\"Do you speak Japanese?\" \"Yes, a little.\"", translationMy: "\"ဂျပန်စကား ပြောတတ်လား။\" \"ဟုတ်ကဲ့၊ နည်းနည်း ပြောတတ်ပါတယ်။\"" },
    ],
    sakubun: [
      { id: "n4-g-koto-ga-dekiru-s1", my: "ကျွန်မ ကား မောင်းနိုင်တယ်။", en: "I can drive a car.", answer: "私は車を運転することができます。", highlight: "運転することができます", alternatives: [], hints: [{ ja: "運転", reading: "うんてん" }] },
      { id: "n4-g-koto-ga-dekiru-s2", my: "ဒီ ဆိုင်မှာ ကတ်နဲ့ ငွေချေလို့ မရဘူး။", en: "You can't pay by card at this shop.", answer: "この店ではカードで払うことができません。", highlight: "払うことができません", alternatives: [], hints: [{ ja: "払う", reading: "はらう" }] },
      { id: "n4-g-koto-ga-dekiru-s3", my: "ဒီ ကွန်ပျူတာကို သုံးလို့ ရလား။", en: "Can I use this computer?", answer: "このパソコンを使うことができますか。", highlight: "使うことができますか", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W1 D2 ---
  {
    id: "n4-g-kanoukei", level: "N4", week: 1, day: 2,
    pattern: "可能形（〜える／〜られる）", formation: "Group 1：書く→書ける ／ Group 2：食べる→食べられる ／ する→できる・来る→来られる",
    meaningEn: "potential form: can ~", meaningMy: "နိုင်ခြင်းပြပုံစံ (~နိုင်သည်)",
    explanationEn: "The potential form is the everyday way to say can. Group 1 verbs change -u to -eru (書く→書ける, 話す→話せる); Group 2 verbs add られる (見る→見られる); する becomes できる and 来る becomes 来られる. The object often takes が: 漢字が読めます.",
    explanationMy: "နိုင်ခြင်းပြပုံစံက 'နိုင်တယ်' လို့ နေ့စဉ် ပြောတဲ့ ပုံစံပါ။ Group 1 ကြိယာက -u ကို -eru ပြောင်းပါတယ် (書く→書ける၊ 話す→話せる)၊ Group 2 က られる ထည့်ပါတယ် (見る→見られる)၊ する→できる၊ 来る→来られる ပါ။ ကံကို が နဲ့ ပြလေ့ ရှိပါတယ်: 漢字が読めます။",
    questions: [
      { id: "n4-g-kanoukei-q1", sentence: "私は漢字が少し（　）。", options: ["読みます", "読めます", "読まれます", "読めれます"], answer: 1, full: "私は漢字が少し読めます。", translationEn: "I can read a little kanji.", translationMy: "ကျွန်တော် ခန်းဂျီး နည်းနည်း ဖတ်တတ်တယ်။" },
      { id: "n4-g-kanoukei-q2", sentence: "朝早く（　）ので、ゆっくり朝ご飯が食べられます。", options: ["起かれる", "起けられる", "起きられる", "起きさせる"], answer: 2, full: "朝早く起きられるので、ゆっくり朝ご飯が食べられます。", translationEn: "I can get up early, so I have time for a relaxed breakfast.", translationMy: "မနက်စောစော ထနိုင်လို့ မနက်စာကို အေးအေးဆေးဆေး စားနိုင်တယ်။" },
      { id: "n4-g-kanoukei-q3", sentence: "「明日、パーティーに（　）？」「ごめん、明日は行けない。」", options: ["来れられる", "来させる", "来かれる", "来られる"], answer: 3, full: "「明日、パーティーに来られる？」「ごめん、明日は行けない。」", translationEn: "\"Can you come to the party tomorrow?\" \"Sorry, I can't make it tomorrow.\"", translationMy: "\"မနက်ဖြန် ပါတီကို လာနိုင်မလား။\" \"တောင်းပန်ပါတယ်၊ မနက်ဖြန် မလာနိုင်ဘူး။\"" },
    ],
    sakubun: [
      { id: "n4-g-kanoukei-s1", my: "ကျွန်တော် ရေ ငါးဆယ်မီတာ ကူးနိုင်တယ်။", en: "I can swim fifty metres.", answer: "私は五十メートル泳げます。", highlight: "泳げます", alternatives: [], hints: [{ ja: "泳ぐ", reading: "およぐ" }] },
      { id: "n4-g-kanoukei-s2", my: "ဟင်းစပ်တွေ မစားနိုင်ဘူး။", en: "I can't eat spicy food.", answer: "辛い料理が食べられません。", highlight: "食べられません", alternatives: [], hints: [{ ja: "辛い", reading: "からい" }] },
      { id: "n4-g-kanoukei-s3", my: "မနက်ဖြန် ခုနစ်နာရီမှာ လာနိုင်မလား။", en: "Can you come at seven tomorrow?", answer: "明日七時に来られますか。", highlight: "来られますか", alternatives: ["明日の七時に来られますか。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W1 D3 ---
  {
    id: "n4-g-ikoukei", level: "N4", week: 1, day: 3,
    pattern: "意向形（〜（よ）う）", formation: "Group 1：帰る→帰ろう ／ Group 2：食べる→食べよう ／ する→しよう・来る→来よう",
    meaningEn: "volitional form: let's ~ (casual)", meaningMy: "~ကြစို့ (ရင်းနှီးသော ပုံစံ)",
    explanationEn: "The volitional form is the casual version of 〜ましょう: 一緒に帰ろう (Let's go home together). Group 1 verbs change -u to -ou (帰る→帰ろう), Group 2 verbs add よう (食べる→食べよう), する→しよう, 来る→来よう.",
    explanationMy: "意向形 က 〜ましょう ရဲ့ ရင်းနှီးတဲ့ ပုံစံပါ: 一緒に帰ろう (အတူတူ ပြန်ကြစို့)။ Group 1 ကြိယာက -u ကို -ou ပြောင်းပါတယ် (帰る→帰ろう)၊ Group 2 က よう ထည့်ပါတယ် (食べる→食べよう)၊ する→しよう၊ 来る→来よう ပါ။",
    questions: [
      { id: "n4-g-ikoukei-q1", sentence: "疲れたね。ちょっと（　）。", options: ["休むう", "休もう", "休みよう", "休めよう"], answer: 1, full: "疲れたね。ちょっと休もう。", translationEn: "We're tired, aren't we? Let's take a break.", translationMy: "ပင်ပန်းပြီနော်။ ခဏ နားကြစို့။" },
      { id: "n4-g-ikoukei-q2", sentence: "「お昼、何を（　）か。」「ラーメンにしよう。」", options: ["食べろう", "食べおう", "食べよう", "食べるよう"], answer: 2, full: "「お昼、何を食べようか。」「ラーメンにしよう。」", translationEn: "\"What shall we have for lunch?\" \"Let's go with ramen.\"", translationMy: "\"နေ့လယ်စာ ဘာ စားကြမလဲ။\" \"ရာမင် စားကြစို့။\"" },
      { id: "n4-g-ikoukei-q3", sentence: "明日は早いから、もう（　）。", options: ["寝ろう", "寝おう", "寝るよう", "寝よう"], answer: 3, full: "明日は早いから、もう寝よう。", translationEn: "We've got an early start tomorrow, so let's go to bed now.", translationMy: "မနက်ဖြန် စောစော ထရမှာမို့ အခု အိပ်ကြစို့။" },
    ],
    sakubun: [
      { id: "n4-g-ikoukei-s1", my: "အတူတူ ပြန်ကြစို့။ (ရင်းရင်းနှီးနှီး)", en: "Let's go home together. (casual)", answer: "一緒に帰ろう。", highlight: "帰ろう", alternatives: [], hints: [] },
      { id: "n4-g-ikoukei-s2", my: "ဒီည ရုပ်ရှင် ကြည့်ကြစို့။", en: "Let's watch a film tonight.", answer: "今晩、映画を見よう。", highlight: "見よう", alternatives: [], hints: [] },
      { id: "n4-g-ikoukei-s3", my: "နောက်တစ်ခါ ထပ်လာကြစို့။", en: "Let's come here again.", answer: "また来よう。", highlight: "来よう", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W1 D3 ---
  {
    id: "n4-g-you-to-omou", level: "N4", week: 1, day: 3,
    pattern: "〜（よ）うと思う", formation: "意向形 + と 思います／思って います",
    meaningEn: "I'm thinking of ~ing; I intend to ~", meaningMy: "~မည်ဟု စဉ်းစားထားသည်",
    explanationEn: "Volitional form + と思う tells someone what you're thinking of doing: 夏休みに国へ帰ろうと思っています (I'm thinking of going home for the summer). と思っています suggests you have been thinking about it for a while. It's less settled than つもり.",
    explanationMy: "意向形 + と思う က ကိုယ်လုပ်ဖို့ စဉ်းစားထားတာကို ပြောတာပါ: 夏休みに国へ帰ろうと思っています (နွေရာသီ ပိတ်ရက်မှာ ကိုယ့်နိုင်ငံ ပြန်ဖို့ စဉ်းစားထားတယ်)။ と思っています ဆိုရင် အတော်ကြာကတည်းက စဉ်းစားနေတယ် ဆိုတဲ့ အဓိပ္ပာယ် ပါပါတယ်။ つもり လောက် မသေချာသေးပါဘူး။",
    questions: [
      { id: "n4-g-you-to-omou-q1", sentence: "来年、日本の大学に（　）と思っています。", options: ["入りよう", "入ろう", "入るよう", "入りろう"], answer: 1, full: "来年、日本の大学に入ろうと思っています。", translationEn: "I'm thinking of going to a Japanese university next year.", translationMy: "နောက်နှစ် ဂျပန် တက္ကသိုလ် တက်ဖို့ စဉ်းစားထားတယ်။" },
      { id: "n4-g-you-to-omou-q2", sentence: "週末は部屋を掃除しよう（　）思います。", options: ["を", "が", "と", "に"], answer: 2, full: "週末は部屋を掃除しようと思います。", translationEn: "I think I'll clean my room at the weekend.", translationMy: "စနေတနင်္ဂနွေမှာ အခန်း သန့်ရှင်းရေး လုပ်မယ်လို့ စဉ်းစားထားတယ်။" },
      { id: "n4-g-you-to-omou-q3", sentence: "「卒業したら、どうしますか。」「国で（　）と思っています。」", options: ["働くよう", "働きよう", "働けよう", "働こう"], answer: 3, full: "「卒業したら、どうしますか。」「国で働こうと思っています。」", translationEn: "\"What will you do after you graduate?\" \"I'm thinking of working back home.\"", translationMy: "\"ကျောင်းပြီးရင် ဘာလုပ်မလဲ။\" \"ကိုယ့်နိုင်ငံမှာ အလုပ်လုပ်ဖို့ စဉ်းစားထားတယ်။\"" },
    ],
    sakubun: [
      { id: "n4-g-you-to-omou-s1", my: "နွေရာသီ ပိတ်ရက်မှာ ကိုယ့်နိုင်ငံကို ပြန်ဖို့ စဉ်းစားထားတယ်။", en: "I'm thinking of going home for the summer holidays.", answer: "夏休みに国へ帰ろうと思っています。", highlight: "帰ろうと思っています", alternatives: ["夏休みに国に帰ろうと思っています。"], hints: [] },
      { id: "n4-g-you-to-omou-s2", my: "ကား အသစ် ဝယ်ဖို့ စဉ်းစားထားတယ်။", en: "I'm thinking of buying a new car.", answer: "新しい車を買おうと思っています。", highlight: "買おうと思っています", alternatives: [], hints: [] },
      { id: "n4-g-you-to-omou-s3", my: "မနက်ဖြန်ကစပြီး နေ့တိုင်း ပြေးမယ်လို့ စဉ်းစားထားတယ်။", en: "I'm thinking of running every day from tomorrow.", answer: "明日から毎日走ろうと思います。", highlight: "走ろうと思います", alternatives: [], hints: [{ ja: "走る", reading: "はしる" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D4 ---
  {
    id: "n4-g-yotei", level: "N4", week: 1, day: 4,
    pattern: "〜予定です", formation: "V-る形 ／ N の + 予定です",
    meaningEn: "be scheduled to ~ (a fixed plan)", meaningMy: "~ရန် စီစဉ်ထားသည်",
    explanationEn: "予定です describes an arrangement on the schedule, often involving other people: 会議は三時に始まる予定です (The meeting is scheduled to start at three). With nouns use の: 来週は出張の予定です. つもり is your own intention; 予定 is a fixed plan.",
    explanationMy: "予定です က အချိန်ဇယားထဲမှာ စီစဉ်ထားပြီးသား ကိစ္စကို ပြောတာပါ၊ တခြားလူတွေနဲ့ ဆိုင်တာ များပါတယ်: 会議は三時に始まる予定です (အစည်းအဝေးက သုံးနာရီမှာ စဖို့ စီစဉ်ထားတယ်)။ နာမ်နဲ့ဆိုရင် の ထည့်ပါ: 来週は出張の予定です။ つもり က ကိုယ့်ရည်ရွယ်ချက်၊ 予定 က သတ်မှတ်ထားပြီးသား အစီအစဉ်ပါ။",
    questions: [
      { id: "n4-g-yotei-q1", sentence: "飛行機は十時に（　）予定です。", options: ["着いて", "着く", "着いた", "着き"], answer: 1, full: "飛行機は十時に着く予定です。", translationEn: "The plane is scheduled to arrive at ten.", translationMy: "လေယာဉ်က ဆယ်နာရီမှာ ဆိုက်ရောက်ဖို့ စီစဉ်ထားတယ်။" },
      { id: "n4-g-yotei-q2", sentence: "来週の月曜日は出張（　）予定です。", options: ["な", "に", "の", "を"], answer: 2, full: "来週の月曜日は出張の予定です。", translationEn: "Next Monday I'm due to go on a business trip.", translationMy: "နောက်အပတ် တနင်္လာနေ့မှာ အလုပ်ကိစ္စနဲ့ ခရီးထွက်ဖို့ ရှိတယ်။" },
      { id: "n4-g-yotei-q3", sentence: "「結婚式はいつですか。」「六月の（　）です。」", options: ["こと", "つもり", "ところ", "予定"], answer: 3, full: "「結婚式はいつですか。」「六月の予定です。」", translationEn: "\"When is the wedding?\" \"It's planned for June.\"", translationMy: "\"မင်္ဂလာဆောင်က ဘယ်တော့လဲ။\" \"ဇွန်လမှာ ကျင်းပဖို့ စီစဉ်ထားပါတယ်။\"" },
    ],
    sakubun: [
      { id: "n4-g-yotei-s1", my: "ညီမလေး နောက်လ ဂျပန်ကို လာဖို့ ရှိတယ်။", en: "My younger sister is due to come to Japan next month.", answer: "妹は来月日本に来る予定です。", highlight: "来る予定です", alternatives: ["妹は来月、日本へ来る予定です。"], hints: [] },
      { id: "n4-g-yotei-s2", my: "အစည်းအဝေးက နှစ်နာရီကနေ စဖို့ စီစဉ်ထားတယ်။", en: "The meeting is scheduled to start at two.", answer: "会議は二時から始まる予定です。", highlight: "始まる予定です", alternatives: [], hints: [{ ja: "会議", reading: "かいぎ" }] },
      { id: "n4-g-yotei-s3", my: "မနက်ဖြန် ဘာ အစီအစဉ် ရှိလဲ။", en: "What are your plans for tomorrow?", answer: "明日は何か予定がありますか。", highlight: "予定がありますか", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W1 D4 ---
  {
    id: "n4-g-koto-ga-aru", level: "N4", week: 1, day: 4,
    pattern: "〜ことが ある（ときどき）", formation: "V-る形 ／ V-ない形 + ことが あります",
    meaningEn: "sometimes ~; there are times when ~", meaningMy: "တစ်ခါတစ်ရံ ~တတ်သည်",
    explanationEn: "V-る + ことがある says something happens sometimes: 朝ご飯を食べないことがあります (Sometimes I skip breakfast). Don't mix it up with V-た + ことがある (have done before), which is about experience.",
    explanationMy: "V-る + ことがある က တစ်ခါတစ်ရံ ဖြစ်တတ်တာကို ပြောတာပါ: 朝ご飯を食べないことがあります (တစ်ခါတစ်ရံ မနက်စာ မစားဖြစ်ဘူး)။ အတွေ့အကြုံကို ပြောတဲ့ V-た + ことがある (~ဖူးတယ်) နဲ့ မရောပါနဲ့။",
    questions: [
      { id: "n4-g-koto-ga-aru-q1", sentence: "忙しいときは、昼ご飯を（　）ことがあります。", options: ["食べないで", "食べない", "食べなく", "食べず"], answer: 1, full: "忙しいときは、昼ご飯を食べないことがあります。", translationEn: "When I'm busy, I sometimes skip lunch.", translationMy: "အလုပ်များတဲ့အခါ တစ်ခါတစ်ရံ နေ့လယ်စာ မစားဖြစ်ဘူး။" },
      { id: "n4-g-koto-ga-aru-q2", sentence: "この道は朝、とても込む（　）があります。", options: ["もの", "ところ", "ほう", "こと"], answer: 3, full: "この道は朝、とても込むことがあります。", translationEn: "This road sometimes gets very busy in the morning.", translationMy: "ဒီလမ်းက မနက်ပိုင်း တစ်ခါတစ်ရံ အရမ်း ကျပ်တယ်။" },
      { id: "n4-g-koto-ga-aru-q3", sentence: "「電車で会社へ行きますか。」「たいていそうですが、時々バスで（　）ことがあります。」", options: ["行って", "行き", "行く", "行こう"], answer: 2, full: "「電車で会社へ行きますか。」「たいていそうですが、時々バスで行くことがあります。」", translationEn: "\"Do you go to work by train?\" \"Usually, but sometimes I go by bus.\"", translationMy: "\"ရထားနဲ့ ရုံး သွားလား။\" \"များသောအားဖြင့် အဲဒီလိုပါ၊ ဒါပေမဲ့ တစ်ခါတစ်ရံ ဘတ်စ်ကားနဲ့ သွားတတ်တယ်။\"" },
    ],
    sakubun: [
      { id: "n4-g-koto-ga-aru-s1", my: "တစ်ခါတစ်ရံ အလုပ်ကို နောက်ကျတတ်တယ်။", en: "I'm sometimes late for work.", answer: "会社に遅れることがあります。", highlight: "遅れることがあります", alternatives: [], hints: [{ ja: "遅れる", reading: "おくれる" }] },
      { id: "n4-g-koto-ga-aru-s2", my: "ဒီ စက်က တစ်ခါတစ်ရံ အလုပ်မလုပ်ဘူး။", en: "This machine sometimes doesn't work.", answer: "この機械は時々動かないことがあります。", highlight: "動かないことがあります", alternatives: [], hints: [{ ja: "機械", reading: "きかい" }, { ja: "動く", reading: "うごく" }] },
      { id: "n4-g-koto-ga-aru-s3", my: "စနေနေ့မှာလည်း တစ်ခါတစ်ရံ ရုံးသွားတတ်တယ်။", en: "I sometimes go to the office on Saturdays too.", answer: "土曜日も会社へ行くことがあります。", highlight: "行くことがあります", alternatives: ["土曜日も会社に行くことがあります。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W1 D5 ---
  {
    id: "n4-g-shi", level: "N4", week: 1, day: 5,
    pattern: "〜し、〜し", formation: "普通形 + し、普通形 + し（な-adj・N：〜だし）",
    meaningEn: "~, and what's more ~ (listing reasons)", meaningMy: "~လည်း ~၊ ~လည်း ~ (အကြောင်းများ စီတန်းခြင်း)",
    explanationEn: "し lists two or more reasons or points, often leading to a conclusion: この店は安いし、おいしいし、よく来ます (This place is cheap and the food is good, so I come here often). Use the plain form before し, with だ after な-adjectives and nouns (静かだし).",
    explanationMy: "し က အကြောင်းပြချက် နှစ်ခုသုံးခုကို စီပြီး နိဂုံးတစ်ခုဆီ ဦးတည်ပြောတာပါ: この店は安いし、おいしいし、よく来ます (ဒီဆိုင်က ဈေးလည်း ပေါတယ်၊ စားလို့လည်း ကောင်းတယ်၊ ဒါကြောင့် ခဏခဏ လာတယ်)။ し ရှေ့မှာ ရိုးရိုးပုံစံ သုံးပြီး な-နာမဝိသေသန၊ နာမ်နောက်မှာ だ ထည့်ပါ (静かだし)။",
    questions: [
      { id: "n4-g-shi-q1", sentence: "この部屋は広い（　）、駅にも近いし、とてもいいです。", options: ["が", "し", "ので", "から"], answer: 1, full: "この部屋は広いし、駅にも近いし、とてもいいです。", translationEn: "This room is spacious and close to the station; it's really nice.", translationMy: "ဒီ အခန်းက ကျယ်လည်း ကျယ်တယ်၊ ဘူတာနဲ့လည်း နီးတယ်၊ အရမ်း ကောင်းတယ်။" },
      { id: "n4-g-shi-q2", sentence: "今日は雨（　）し、寒いし、出かけたくない。", options: ["な", "の", "だ", "で"], answer: 2, full: "今日は雨だし、寒いし、出かけたくない。", translationEn: "It's raining and cold today, so I don't want to go out.", translationMy: "ဒီနေ့ မိုးလည်း ရွာတယ်၊ အေးလည်း အေးတယ်၊ အပြင် မထွက်ချင်ဘူး။" },
      { id: "n4-g-shi-q3", sentence: "田中さんは親切だし、（　）し、みんなに人気があります。", options: ["おもしろくて", "おもしろいだ", "おもしろかって", "おもしろい"], answer: 3, full: "田中さんは親切だし、おもしろいし、みんなに人気があります。", translationEn: "Mr Tanaka is kind and funny, so he's popular with everyone.", translationMy: "တာနာကာစံက ကြင်နာလည်း ကြင်နာတယ်၊ ရယ်စရာလည်း ကောင်းတယ်၊ အားလုံးက ကြိုက်ကြတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-shi-s1", my: "ဒီ ဆိုင်က ဈေးလည်း ပေါတယ်၊ စားလို့လည်း ကောင်းတယ်။", en: "This place is cheap, and the food is good too.", answer: "この店は安いし、おいしいです。", highlight: "安いし", alternatives: ["この店は安いし、おいしいし、いいです。"], hints: [] },
      { id: "n4-g-shi-s2", my: "ဒီ မြို့က တိတ်ဆိတ်လည်း တိတ်ဆိတ်တယ်၊ သန့်ရှင်းလည်း သန့်ရှင်းတယ်။", en: "This town is quiet, and clean too.", answer: "この町は静かだし、きれいです。", highlight: "静かだし", alternatives: ["この町は静かだし、きれいだし、いいところです。"], hints: [] },
      { id: "n4-g-shi-s3", my: "အချိန်လည်း မရှိဘူး၊ ပိုက်ဆံလည်း မရှိဘူး။", en: "I don't have the time, and I don't have the money either.", answer: "時間もないし、お金もありません。", highlight: "時間もないし", alternatives: ["時間もないし、お金もない。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W1 D6 ---
  {
    id: "n4-g-node", level: "N4", week: 1, day: 6,
    pattern: "〜ので", formation: "普通形（な-adj・N：〜な）+ ので",
    meaningEn: "because ~; since ~ (soft, polite)", meaningMy: "~သောကြောင့် (ယဉ်ကျေးသော အကြောင်းပြချက်)",
    explanationEn: "ので gives a reason, like から, but sounds softer and more polite, so it suits requests and apologies: 電車が遅れたので、遅くなりました (The train was late, so I'm late). After な-adjectives and nouns use な: 雨なので.",
    explanationMy: "ので က から လိုပဲ အကြောင်းပြချက်ကို ပြပါတယ်၊ ဒါပေမဲ့ ပိုပျော့ပြီး ယဉ်ကျေးလို့ တောင်းဆိုတာ၊ တောင်းပန်တာတွေမှာ သင့်တော်ပါတယ်: 電車が遅れたので、遅くなりました (ရထား နောက်ကျလို့ နောက်ကျသွားပါတယ်)။ な-နာမဝိသေသန၊ နာမ်နောက်မှာ な ထည့်ပါ: 雨なので။",
    questions: [
      { id: "n4-g-node-q1", sentence: "熱がある（　）、早く帰ってもいいですか。", options: ["のに", "ので", "けど", "でも"], answer: 1, full: "熱があるので、早く帰ってもいいですか。", translationEn: "I have a fever, so may I go home early?", translationMy: "အဖျားရှိနေလို့ စောစော ပြန်လို့ ရမလား။" },
      { id: "n4-g-node-q2", sentence: "明日は休み（　）ので、ゆっくり寝ます。", options: ["だ", "の", "な", "で"], answer: 2, full: "明日は休みなので、ゆっくり寝ます。", translationEn: "Tomorrow's a day off, so I'll have a good long sleep.", translationMy: "မနက်ဖြန် ပိတ်ရက်မို့ အေးအေးဆေးဆေး အိပ်မယ်။" },
      { id: "n4-g-node-q3", sentence: "道が込んでいた（　）、約束の時間に遅れてしまいました。", options: ["のに", "まで", "ても", "ので"], answer: 3, full: "道が込んでいたので、約束の時間に遅れてしまいました。", translationEn: "The roads were busy, so I was late for the appointment.", translationMy: "လမ်းကျပ်နေလို့ ချိန်းထားတဲ့ အချိန်ကို နောက်ကျသွားတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-node-s1", my: "ရထား နောက်ကျလို့ အလုပ် နောက်ကျသွားတယ်။", en: "The train was late, so I was late for work.", answer: "電車が遅れたので、会社に遅れました。", highlight: "遅れたので", alternatives: [], hints: [{ ja: "遅れる", reading: "おくれる" }] },
      { id: "n4-g-node-s2", my: "ဒီနေ့ မိုးရွာနေလို့ အိမ်မှာပဲ နေမယ်။", en: "It's raining today, so I'll stay home.", answer: "今日は雨なので、家にいます。", highlight: "雨なので", alternatives: [], hints: [] },
      { id: "n4-g-node-s3", my: "အခု အလုပ်များနေလို့ နောက်မှ ဖုန်းပြန်ဆက်ပါမယ်။", en: "I'm busy right now, so I'll call you back later.", answer: "今忙しいので、後で電話します。", highlight: "忙しいので", alternatives: ["今、忙しいので、後でまた電話します。"], hints: [{ ja: "忙しい", reading: "いそがしい" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D1 ---
  {
    id: "n4-g-ageru-morau", level: "N4", week: 2, day: 1,
    pattern: "あげる／もらう", formation: "A は B に N を あげる ／ B は A に（から）N を もらう",
    meaningEn: "give (to someone else) / receive", meaningMy: "(သူတစ်ပါးအား) ပေးသည် / လက်ခံရရှိသည်",
    explanationEn: "あげる is giving outward from the speaker's side: 私は友だちに本をあげました. もらう is receiving: 私は友だちに（から）本をもらいました. When something is given to you, don't use あげる; that's くれる.",
    explanationMy: "あげる က ကိုယ့်ဘက်ကနေ တခြားသူကို ပေးတာပါ: 私は友だちに本をあげました (သူငယ်ချင်းကို စာအုပ် ပေးခဲ့တယ်)။ もらう က လက်ခံရတာပါ: 私は友だちに（から）本をもらいました (သူငယ်ချင်းဆီက စာအုပ် ရခဲ့တယ်)။ ကိုယ့်ကို ပေးတာဆိုရင် あげる မသုံးပါနဲ့၊ くれる ကို သုံးပါ။",
    questions: [
      { id: "n4-g-ageru-morau-q1", sentence: "私は妹に誕生日のプレゼントを（　）。妹はとても喜びました。", options: ["くれました", "あげました", "くださいました", "くれさせました"], answer: 1, full: "私は妹に誕生日のプレゼントをあげました。妹はとても喜びました。", translationEn: "I gave my younger sister a birthday present. She was very happy.", translationMy: "ညီမလေးကို မွေးနေ့လက်ဆောင် ပေးခဲ့တယ်။ ညီမလေး အရမ်း ပျော်သွားတယ်။" },
      { id: "n4-g-ageru-morau-q2", sentence: "私は先生（　）辞書をもらいました。", options: ["を", "から", "で", "へ"], answer: 1, full: "私は先生から辞書をもらいました。", translationEn: "I got a dictionary from my teacher.", translationMy: "ဆရာ့ဆီက အဘိဓာန် ရခဲ့တယ်။" },
      { id: "n4-g-ageru-morau-q3", sentence: "「そのかばん、いいね。」「ありがとう。姉に（　）んだ。」", options: ["あげた", "くれた", "やった", "もらった"], answer: 3, full: "「そのかばん、いいね。」「ありがとう。姉にもらったんだ。」", translationEn: "\"That bag's nice.\" \"Thanks. I got it from my sister.\"", translationMy: "\"အဲဒီ အိတ်လေး လှတယ်။\" \"ကျေးဇူး။ အစ်မဆီက ရထားတာ။\"" },
    ],
    sakubun: [
      { id: "n4-g-ageru-morau-s1", my: "သူငယ်ချင်းကို ချောကလက် ပေးခဲ့တယ်။", en: "I gave my friend some chocolate.", answer: "友だちにチョコレートをあげました。", highlight: "あげました", alternatives: [], hints: [] },
      { id: "n4-g-ageru-morau-s2", my: "အဘွားဆီက ပိုက်ဆံ ရခဲ့တယ်။", en: "I got some money from my grandmother.", answer: "祖母にお金をもらいました。", highlight: "もらいました", alternatives: ["祖母からお金をもらいました。"], hints: [{ ja: "祖母", reading: "そぼ" }] },
      { id: "n4-g-ageru-morau-s3", my: "မွေးနေ့မှာ ဘာ ရခဲ့လဲ။", en: "What did you get for your birthday?", answer: "誕生日に何をもらいましたか。", highlight: "もらいましたか", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W2 D1 ---
  {
    id: "n4-g-kureru", level: "N4", week: 2, day: 1,
    pattern: "くれる", formation: "（だれかが）私（のほうの人）に N を くれる",
    meaningEn: "give (to me or my side)", meaningMy: "(ကိုယ့်ကို / ကိုယ့်ဘက်က လူကို) ပေးသည်",
    explanationEn: "くれる is used when someone gives something to you or to someone on your side (family, friends): 友だちが私に花をくれました. The giver is the subject with が. Compare: 私が友だちにあげる (I give), 友だちが私にくれる (my friend gives me).",
    explanationMy: "くれる က တစ်ယောက်ယောက်က ကိုယ့်ကို ဒါမှမဟုတ် ကိုယ့်ဘက်က လူ (မိသားစု၊ သူငယ်ချင်း) ကို ပေးတဲ့အခါ သုံးပါတယ်: 友だちが私に花をくれました (သူငယ်ချင်းက ကျွန်တော့်ကို ပန်း ပေးခဲ့တယ်)။ ပေးတဲ့သူကို が နဲ့ ပြပါ။ နှိုင်းယှဉ်ကြည့်ပါ: 私が友だちにあげる (ကျွန်တော်က ပေးတယ်)၊ 友だちが私にくれる (သူငယ်ချင်းက ကျွန်တော့်ကို ပေးတယ်)။",
    questions: [
      { id: "n4-g-kureru-q1", sentence: "父が私に時計を（　）。", options: ["あげました", "くれました", "もらいました", "やりました"], answer: 1, full: "父が私に時計をくれました。", translationEn: "My father gave me a watch.", translationMy: "အဖေက ကျွန်တော့်ကို နာရီ ပေးခဲ့တယ်။" },
      { id: "n4-g-kureru-q2", sentence: "友だち（　）妹にお菓子をくれました。", options: ["を", "から", "が", "で"], answer: 2, full: "友だちが妹にお菓子をくれました。", translationEn: "My friend gave my younger sister some sweets.", translationMy: "သူငယ်ချင်းက ညီမလေးကို မုန့် ပေးခဲ့တယ်။" },
      { id: "n4-g-kureru-q3", sentence: "「このペン、だれが（　）の？」「おじさんがくれたの。」", options: ["あげた", "もらった", "やった", "くれた"], answer: 3, full: "「このペン、だれがくれたの？」「おじさんがくれたの。」", translationEn: "\"Who gave you this pen?\" \"My uncle did.\"", translationMy: "\"ဒီ ဘောပင် ဘယ်သူ ပေးတာလဲ။\" \"ဦးလေး ပေးတာ။\"" },
    ],
    sakubun: [
      { id: "n4-g-kureru-s1", my: "သူငယ်ချင်းက ကျွန်မကို ပန်းစည်း ပေးခဲ့တယ်။", en: "My friend gave me a bouquet.", answer: "友だちが私に花束をくれました。", highlight: "くれました", alternatives: ["友だちが花束をくれました。"], hints: [{ ja: "花束", reading: "はなたば" }] },
      { id: "n4-g-kureru-s2", my: "အမေက ညီလေးကို ဖိနပ်အသစ် ပေးခဲ့တယ်။", en: "My mother gave my younger brother new shoes.", answer: "母が弟に新しい靴をくれました。", highlight: "くれました", alternatives: [], hints: [] },
      { id: "n4-g-kureru-s3", my: "ဒီ ဓာတ်ပုံကို ဘယ်သူ ပေးတာလဲ။", en: "Who gave you this photo?", answer: "この写真はだれがくれたんですか。", highlight: "くれたんですか", alternatives: ["この写真、だれがくれたの？"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W2 D2 ---
  {
    id: "n4-g-te-ageru", level: "N4", week: 2, day: 2,
    pattern: "〜てあげる", formation: "V-て + あげる",
    meaningEn: "do ~ for someone (as a favour)", meaningMy: "(သူတစ်ပါးအတွက်) ~ပေးသည်",
    explanationEn: "V-て + あげる means doing something for someone else's benefit: 友だちに道を教えてあげました. Said straight to the person (〜てあげます) it can sound condescending, so with seniors use 〜ましょうか instead.",
    explanationMy: "V-て + あげる က တခြားသူ အကျိုးအတွက် တစ်ခုခု လုပ်ပေးတာပါ: 友だちに道を教えてあげました (သူငယ်ချင်းကို လမ်း ပြပေးခဲ့တယ်)။ အဲဒီလူကို တိုက်ရိုက် 〜てあげます လို့ ပြောရင် အထက်စီးဆန်တတ်လို့ အကြီးအကဲကို 〜ましょうか (~ပေးရမလား) လို့ ပြောပါ။",
    questions: [
      { id: "n4-g-te-ageru-q1", sentence: "弟に宿題を（　）あげました。", options: ["手伝い", "手伝って", "手伝う", "手伝った"], answer: 1, full: "弟に宿題を手伝ってあげました。", translationEn: "I helped my younger brother with his homework.", translationMy: "ညီလေးရဲ့ အိမ်စာကို ကူလုပ်ပေးခဲ့တယ်။" },
      { id: "n4-g-te-ageru-q2", sentence: "私はおばあさんの荷物を持って（　）。", options: ["くれました", "くださいました", "あげました", "くれさせました"], answer: 2, full: "私はおばあさんの荷物を持ってあげました。", translationEn: "I carried an elderly lady's bag for her.", translationMy: "အဘွားအိုရဲ့ ပစ္စည်းကို သယ်ပေးခဲ့တယ်။" },
      { id: "n4-g-te-ageru-q3", sentence: "寝る前に、子どもに絵本を（　）あげました。", options: ["読み", "読む", "読んだ", "読んで"], answer: 3, full: "寝る前に、子どもに絵本を読んであげました。", translationEn: "Before bed, I read my child a picture book.", translationMy: "မအိပ်ခင် ကလေးကို ပုံပြင်စာအုပ် ဖတ်ပြပေးခဲ့တယ်။" },
    ],
    sakubun: [
      { id: "n4-g-te-ageru-s1", my: "သူငယ်ချင်းကို ဂျပန်စာ သင်ပေးခဲ့တယ်။", en: "I taught my friend some Japanese.", answer: "友だちに日本語を教えてあげました。", highlight: "教えてあげました", alternatives: [], hints: [] },
      { id: "n4-g-te-ageru-s2", my: "ညီမလေးကို ကိတ်မုန့် လုပ်ပေးခဲ့တယ်။", en: "I made a cake for my younger sister.", answer: "妹にケーキを作ってあげました。", highlight: "作ってあげました", alternatives: [], hints: [] },
      { id: "n4-g-te-ageru-s3", my: "ကလေးကို ဓာတ်ပုံ ရိုက်ပေးခဲ့တယ်။", en: "I took a photo of the child for them.", answer: "子どもの写真を撮ってあげました。", highlight: "撮ってあげました", alternatives: [], hints: [{ ja: "撮る", reading: "とる" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D2 ---
  {
    id: "n4-g-te-morau", level: "N4", week: 2, day: 2,
    pattern: "〜てもらう", formation: "（私は）人 に V-て もらう",
    meaningEn: "have someone do ~ (for me); get someone to ~", meaningMy: "(သူတစ်ပါးက) ~ပေးတာကို ခံယူရသည်",
    explanationEn: "〜てもらう says you received a favour: 友だちに引っ越しを手伝ってもらいました (I got my friend to help me move). The helper takes に, and the sentence is told from the receiver's side, usually with gratitude.",
    explanationMy: "〜てもらう က ကိုယ့်အတွက် တစ်ယောက်ယောက်က လုပ်ပေးတာကို ခံယူရတာပါ: 友だちに引っ越しを手伝ってもらいました (သူငယ်ချင်းက အိမ်ပြောင်းတာ ကူပေးခဲ့တယ်)။ ကူညီပေးတဲ့သူကို に နဲ့ ပြပြီး လက်ခံရသူဘက်က ကျေးဇူးတင်စိတ်နဲ့ ပြောတာ များပါတယ်။",
    questions: [
      { id: "n4-g-te-morau-q1", sentence: "先生に作文を（　）もらいました。", options: ["直し", "直して", "直す", "直した"], answer: 1, full: "先生に作文を直してもらいました。", translationEn: "I had my teacher correct my essay.", translationMy: "ဆရာက ကျွန်တော့် စာစီစာကုံးကို ပြင်ပေးခဲ့တယ်။" },
      { id: "n4-g-te-morau-q2", sentence: "友だち（　）駅まで車で送ってもらいました。", options: ["が", "を", "に", "で"], answer: 2, full: "友だちに駅まで車で送ってもらいました。", translationEn: "My friend gave me a lift to the station.", translationMy: "သူငယ်ချင်းက ဘူတာအထိ ကားနဲ့ လိုက်ပို့ပေးခဲ့တယ်။" },
      { id: "n4-g-te-morau-q3", sentence: "私がわからなかったところを、田中さんに説明して（　）。", options: ["あげました", "くれました", "やりました", "もらいました"], answer: 3, full: "私がわからなかったところを、田中さんに説明してもらいました。", translationEn: "I had Mr Tanaka explain the parts I didn't understand.", translationMy: "ကျွန်တော် နားမလည်ခဲ့တဲ့ နေရာတွေကို တာနာကာစံက ရှင်းပြပေးခဲ့တယ်။" },
    ],
    sakubun: [
      { id: "n4-g-te-morau-s1", my: "အမေက ကျွန်မကို ထမင်းဘူး လုပ်ပေးခဲ့တယ်။", en: "My mother made me a packed lunch.", answer: "母にお弁当を作ってもらいました。", highlight: "作ってもらいました", alternatives: [], hints: [{ ja: "お弁当", reading: "おべんとう" }] },
      { id: "n4-g-te-morau-s2", my: "သူငယ်ချင်းက ကျွန်တော့်ကို စာအုပ် ငှားပေးခဲ့တယ်။", en: "My friend lent me a book.", answer: "友だちに本を貸してもらいました。", highlight: "貸してもらいました", alternatives: [], hints: [] },
      { id: "n4-g-te-morau-s3", my: "ဆရာက ကျွန်တော့်ကို ခန်းဂျီး ဖတ်နည်း သင်ပေးခဲ့တယ်။", en: "My teacher taught me how to read the kanji.", answer: "先生に漢字の読み方を教えてもらいました。", highlight: "教えてもらいました", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W2 D3 ---
  {
    id: "n4-g-te-kureru", level: "N4", week: 2, day: 3,
    pattern: "〜てくれる", formation: "人 が（私に）V-て くれる",
    meaningEn: "(someone) does ~ for me", meaningMy: "(ကိုယ့်အတွက်) ~ပေးသည်",
    explanationEn: "〜てくれる says someone kindly did something for you, told from their side with が: 友だちが引っ越しを手伝ってくれました. 〜てくれませんか is a polite request: Could you…?",
    explanationMy: "〜てくれる က တစ်ယောက်ယောက်က ကိုယ့်အတွက် ကြင်ကြင်နာနာ လုပ်ပေးတာကို ပြောတာပါ၊ လုပ်ပေးသူကို が နဲ့ ပြပါတယ်: 友だちが引っ越しを手伝ってくれました (သူငယ်ချင်းက အိမ်ပြောင်းတာ ကူပေးခဲ့တယ်)။ 〜てくれませんか က ယဉ်ကျေးစွာ တောင်းဆိုတာပါ (~ပေးနိုင်မလား)။",
    questions: [
      { id: "n4-g-te-kureru-q1", sentence: "父が駅まで迎えに来て（　）。", options: ["あげました", "もらいました", "くれました", "やりました"], answer: 2, full: "父が駅まで迎えに来てくれました。", translationEn: "My father came to pick me up at the station.", translationMy: "အဖေက ဘူတာအထိ လာကြိုပေးခဲ့တယ်။" },
      { id: "n4-g-te-kureru-q2", sentence: "すみません、ちょっと窓を閉めて（　）か。", options: ["あげません", "くれません", "やりません", "さしあげません"], answer: 1, full: "すみません、ちょっと窓を閉めてくれませんか。", translationEn: "Excuse me, could you close the window?", translationMy: "တစ်ဆိတ်လောက်၊ ပြတင်းပေါက် ပိတ်ပေးနိုင်မလား။" },
      { id: "n4-g-te-kureru-q3", sentence: "山田さんが写真を（　）くれました。", options: ["撮り", "撮る", "撮った", "撮って"], answer: 3, full: "山田さんが写真を撮ってくれました。", translationEn: "Ms Yamada took a photo for us.", translationMy: "ယာမာဒါစံက ဓာတ်ပုံ ရိုက်ပေးခဲ့တယ်။" },
    ],
    sakubun: [
      { id: "n4-g-te-kureru-s1", my: "သူငယ်ချင်းက ကျွန်တော့်ကို လမ်း ပြပေးခဲ့တယ်။", en: "My friend showed me the way.", answer: "友だちが道を教えてくれました。", highlight: "教えてくれました", alternatives: [], hints: [] },
      { id: "n4-g-te-kureru-s2", my: "ဒီ စာကို ဖတ်ပေးနိုင်မလား။", en: "Could you read this letter for me?", answer: "この手紙を読んでくれませんか。", highlight: "読んでくれませんか", alternatives: [], hints: [] },
      { id: "n4-g-te-kureru-s3", my: "အမေက မနက်တိုင်း နိုးပေးတယ်။", en: "My mother wakes me up every morning.", answer: "母が毎朝起こしてくれます。", highlight: "起こしてくれます", alternatives: [], hints: [{ ja: "起こす", reading: "おこす" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D3 ---
  {
    id: "n4-g-te-hoshii", level: "N4", week: 2, day: 3,
    pattern: "〜てほしい", formation: "人 に V-て ほしい ／ V-ないで ほしい",
    meaningEn: "want someone (else) to ~", meaningMy: "(သူတစ်ပါးအား) ~စေချင်သည်",
    explanationEn: "〜てほしい says you want someone else to do something: 父に早く帰ってほしい (I want my father to come home early). The person takes に; for not doing, use 〜ないでほしい. Compare 〜たい, which is about doing it yourself.",
    explanationMy: "〜てほしい က တခြားသူကို တစ်ခုခု လုပ်စေချင်တာကို ပြောတာပါ: 父に早く帰ってほしい (အဖေ စောစော ပြန်လာစေချင်တယ်)။ အဲဒီလူကို に နဲ့ ပြပြီး မလုပ်စေချင်ရင် 〜ないでほしい ကို သုံးပါ။ ကိုယ်တိုင် လုပ်ချင်တာဆိုရင်တော့ 〜たい ပါ။",
    questions: [
      { id: "n4-g-te-hoshii-q1", sentence: "子どもには、たくさん本を（　）ほしいです。", options: ["読み", "読んで", "読む", "読んだ"], answer: 1, full: "子どもには、たくさん本を読んでほしいです。", translationEn: "I want my children to read lots of books.", translationMy: "ကလေးတွေ စာအုပ်တွေ အများကြီး ဖတ်စေချင်တယ်။" },
      { id: "n4-g-te-hoshii-q2", sentence: "体に悪いから、部屋でたばこを（　）ほしいです。", options: ["吸わなくて", "吸って", "吸わないで", "吸わず"], answer: 2, full: "体に悪いから、部屋でたばこを吸わないでほしいです。", translationEn: "It's bad for your health, so I'd like you not to smoke in the room.", translationMy: "ကျန်းမာရေးအတွက် မကောင်းလို့ အခန်းထဲမှာ ဆေးလိပ် မသောက်စေချင်ဘူး။" },
      { id: "n4-g-te-hoshii-q3", sentence: "「誕生日に何がほしい？」「プレゼントはいらないけど、一緒に（　）ほしいな。」", options: ["いる", "いた", "い", "いて"], answer: 3, full: "「誕生日に何がほしい？」「プレゼントはいらないけど、一緒にいてほしいな。」", translationEn: "\"What do you want for your birthday?\" \"I don't need a present. I just want you to be with me.\"", translationMy: "\"မွေးနေ့မှာ ဘာ လိုချင်လဲ။\" \"လက်ဆောင် မလိုပါဘူး၊ အတူ ရှိနေစေချင်တာပဲ။\"" },
    ],
    sakubun: [
      { id: "n4-g-te-hoshii-s1", my: "အဖေ စောစော ပြန်လာစေချင်တယ်။", en: "I want my father to come home early.", answer: "父に早く帰ってほしいです。", highlight: "帰ってほしい", alternatives: [], hints: [] },
      { id: "n4-g-te-hoshii-s2", my: "ဒီ ကိစ္စကို ဘယ်သူ့ကိုမှ မပြောစေချင်ဘူး။", en: "I don't want you to tell anyone about this.", answer: "このことはだれにも言わないでほしいです。", highlight: "言わないでほしい", alternatives: [], hints: [] },
      { id: "n4-g-te-hoshii-s3", my: "ဆရာ ဖြည်းဖြည်း ပြောစေချင်တယ်။", en: "I'd like the teacher to speak slowly.", answer: "先生にゆっくり話してほしいです。", highlight: "話してほしい", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W2 D4 ---
  {
    id: "n4-g-tagaru", level: "N4", week: 2, day: 4,
    pattern: "〜たがる", formation: "V-ます形 + たがる（〜たがって います）",
    meaningEn: "(someone else) wants to ~", meaningMy: "(သူတစ်ပါး) ~ချင်နေသည်",
    explanationEn: "〜たい is only for yourself (or for asking the listener). For a third person's wishes use 〜たがる, usually as 〜たがっています: 弟は新しいゲームを買いたがっています (My brother wants to buy a new game). ほしい becomes ほしがる in the same way.",
    explanationMy: "〜たい ကို ကိုယ့်အတွက် (ဒါမှမဟုတ် နားထောင်သူကို မေးတဲ့အခါ) ပဲ သုံးပါတယ်။ တတိယလူရဲ့ ဆန္ဒဆိုရင် 〜たがる ကို 〜たがっています ပုံစံနဲ့ သုံးပါ: 弟は新しいゲームを買いたがっています (ညီလေးက ဂိမ်းအသစ် ဝယ်ချင်နေတယ်)။ ほしい လည်း ほしがる လို့ အလားတူ ပြောင်းပါတယ်။",
    questions: [
      { id: "n4-g-tagaru-q1", sentence: "弟は犬を（　）がっています。", options: ["飼いたい", "飼いた", "飼う", "飼って"], answer: 1, full: "弟は犬を飼いたがっています。", translationEn: "My younger brother wants to keep a dog.", translationMy: "ညီလေးက ခွေး မွေးချင်နေတယ်။" },
      { id: "n4-g-tagaru-q2", sentence: "子どもたちは外で（　）たがっています。", options: ["遊ぶ", "遊んで", "遊び", "遊ば"], answer: 2, full: "子どもたちは外で遊びたがっています。", translationEn: "The children want to play outside.", translationMy: "ကလေးတွေက အပြင်မှာ ကစားချင်နေကြတယ်။" },
      { id: "n4-g-tagaru-q3", sentence: "妹は新しいスマホを（　）。", options: ["ほしいです", "ほしたがっています", "ほしくています", "ほしがっています"], answer: 3, full: "妹は新しいスマホをほしがっています。", translationEn: "My younger sister wants a new smartphone.", translationMy: "ညီမလေးက စမတ်ဖုန်း အသစ် လိုချင်နေတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-tagaru-s1", my: "ညီလေးက ဂျပန်ကို သွားချင်နေတယ်။", en: "My younger brother wants to go to Japan.", answer: "弟は日本へ行きたがっています。", highlight: "行きたがっています", alternatives: ["弟は日本に行きたがっています。"], hints: [] },
      { id: "n4-g-tagaru-s2", my: "ကလေးက ကိတ်မုန့် စားချင်နေတယ်။", en: "The child wants to eat cake.", answer: "子どもはケーキを食べたがっています。", highlight: "食べたがっています", alternatives: [], hints: [] },
      { id: "n4-g-tagaru-s3", my: "အမေက ကား အသစ် လိုချင်နေတယ်။", en: "My mother wants a new car.", answer: "母は新しい車をほしがっています。", highlight: "ほしがっています", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W2 D4 ---
  {
    id: "n4-g-nasai", level: "N4", week: 2, day: 4,
    pattern: "〜なさい", formation: "V-ます形 + なさい",
    meaningEn: "do ~ (an instruction from a parent or teacher)", meaningMy: "~လော့ (မိဘ၊ ဆရာ၏ ညွှန်ကြားချက်)",
    explanationEn: "〜なさい is a firm but not rude instruction, used by parents to children, by teachers to students and in test instructions: 早く寝なさい (Go to bed now). Don't use it to people above you.",
    explanationMy: "〜なさい က ခိုင်ခိုင်မာမာ ညွှန်ကြားတာပါ၊ ရိုင်းတော့ မရိုင်းပါဘူး။ မိဘက ကလေးကို၊ ဆရာက ကျောင်းသားကို ပြောတာ၊ စာမေးပွဲ ညွှန်ကြားချက်တွေမှာ သုံးပါတယ်: 早く寝なさい (မြန်မြန် အိပ်တော့)။ ကိုယ့်ထက် အကြီးကို မသုံးပါနဲ့။",
    questions: [
      { id: "n4-g-nasai-q1", sentence: "もう九時ですよ。早く（　）なさい。", options: ["寝る", "寝", "寝て", "寝た"], answer: 1, full: "もう九時ですよ。早く寝なさい。", translationEn: "It's already nine o'clock. Go to bed now.", translationMy: "ကိုးနာရီ ရှိနေပြီ။ မြန်မြန် အိပ်တော့။" },
      { id: "n4-g-nasai-q2", sentence: "次の文を読んで、質問に（　）なさい。", options: ["答える", "答えて", "答え", "答えた"], answer: 2, full: "次の文を読んで、質問に答えなさい。", translationEn: "Read the following passage and answer the questions.", translationMy: "အောက်ပါ စာပိုဒ်ကို ဖတ်ပြီး မေးခွန်းတွေကို ဖြေပါ။" },
      { id: "n4-g-nasai-q3", sentence: "ゲームばかりしていないで、宿題を（　）なさい。", options: ["する", "して", "しろ", "し"], answer: 3, full: "ゲームばかりしていないで、宿題をしなさい。", translationEn: "Stop playing games all the time and do your homework.", translationMy: "ဂိမ်းပဲ မကစားနေနဲ့၊ အိမ်စာ လုပ်တော့။" },
    ],
    sakubun: [
      { id: "n4-g-nasai-s1", my: "အခန်း သန့်ရှင်းရေး လုပ်တော့။", en: "Clean your room.", answer: "部屋を掃除しなさい。", highlight: "しなさい", alternatives: [], hints: [] },
      { id: "n4-g-nasai-s2", my: "ဆေး သောက်လိုက်။", en: "Take your medicine.", answer: "薬を飲みなさい。", highlight: "飲みなさい", alternatives: [], hints: [] },
      { id: "n4-g-nasai-s3", my: "မစားခင် လက်ဆေးလိုက်။", en: "Wash your hands before you eat.", answer: "食べる前に手を洗いなさい。", highlight: "洗いなさい", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W2 D5 ---
  {
    id: "n4-g-sonkeigo", level: "N4", week: 2, day: 5,
    pattern: "尊敬語（お〜になる・いらっしゃる）", formation: "お + V-ます形 + に なる ／ いらっしゃる（行く・来る・いる）・召し上がる（食べる・飲む）・おっしゃる（言う）・ご覧になる（見る）",
    meaningEn: "respectful language (raising the other person)", meaningMy: "ရိုသေစကား (တစ်ဖက်လူကို မြှင့်၍ ပြောခြင်း)",
    explanationEn: "尊敬語 raises the person doing the action: customers, teachers, bosses. Regular verbs become お〜になる (お読みになる). Common verbs have special forms: いらっしゃる (go, come, be), 召し上がる (eat, drink), おっしゃる (say), ご覧になる (see). Never use it about yourself.",
    explanationMy: "尊敬語 က လုပ်ရပ် လုပ်တဲ့ တစ်ဖက်လူ (ဖောက်သည်၊ ဆရာ၊ အထက်လူကြီး) ကို မြှင့်ပြီး ပြောတာပါ။ ပုံမှန် ကြိယာတွေက お〜になる ဖြစ်ပါတယ် (お読みになる)။ အသုံးများတဲ့ ကြိယာတွေမှာ သီးသန့်ပုံစံ ရှိပါတယ်: いらっしゃる (သွား/လာ/ရှိ)၊ 召し上がる (စား/သောက်)၊ おっしゃる (ပြော)၊ ご覧になる (ကြည့်)။ ကိုယ့်အကြောင်း ပြောရင် ဘယ်တော့မှ မသုံးပါနဲ့။",
    questions: [
      { id: "n4-g-sonkeigo-q1", sentence: "社長は何時にこちらへ（　）か。", options: ["まいります", "いらっしゃいます", "おります", "いたします"], answer: 1, full: "社長は何時にこちらへいらっしゃいますか。", translationEn: "What time will the president be coming here?", translationMy: "ဥက္ကဋ္ဌ ဒီကို ဘယ်နှနာရီ ကြွမလဲ။" },
      { id: "n4-g-sonkeigo-q2", sentence: "先生、ケーキをどうぞ（　）ください。", options: ["いただいて", "食べられて", "召し上がって", "お食べして"], answer: 2, full: "先生、ケーキをどうぞ召し上がってください。", translationEn: "Please have some cake, sir.", translationMy: "ဆရာ၊ ကိတ်မုန့် သုံးဆောင်ပါ။" },
      { id: "n4-g-sonkeigo-q3", sentence: "田中様はもうこの資料をお読み（　）か。", options: ["しました", "いたしました", "でした", "になりました"], answer: 3, full: "田中様はもうこの資料をお読みになりましたか。", translationEn: "Has Mr Tanaka already read these documents?", translationMy: "တာနာကာ ဆရာက ဒီ စာရွက်စာတမ်းတွေကို ဖတ်ပြီးပြီလား။" },
    ],
    sakubun: [
      { id: "n4-g-sonkeigo-s1", my: "ဆရာ မနက်ဖြန် ဘယ်ကို ကြွမလဲ။", en: "Where will you be going tomorrow, sir?", answer: "先生は明日どちらへいらっしゃいますか。", highlight: "いらっしゃいますか", alternatives: ["先生、明日はどちらにいらっしゃいますか。"], hints: [] },
      { id: "n4-g-sonkeigo-s2", my: "ဒီ ရုပ်ရှင်ကို ကြည့်ဖူးပါသလား။ (ရိုသေစကား)", en: "Have you seen this film? (respectful)", answer: "この映画をご覧になったことがありますか。", highlight: "ご覧になった", alternatives: [], hints: [{ ja: "ご覧", reading: "ごらん" }] },
      { id: "n4-g-sonkeigo-s3", my: "ဥက္ကဋ္ဌက ဒီ စာအုပ်ကို ဖတ်ပြီးပါပြီ။ (ရိုသေစကား)", en: "The president has read this book. (respectful)", answer: "社長はこの本をお読みになりました。", highlight: "お読みになりました", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W2 D6 ---
  {
    id: "n4-g-kenjougo", level: "N4", week: 2, day: 6,
    pattern: "謙譲語（お〜する・まいる）", formation: "お + V-ます形 + する（いたす）／ まいる（行く・来る）・おる（いる）・申す（言う）・いただく（もらう・食べる）・拝見する（見る）",
    meaningEn: "humble language (lowering yourself)", meaningMy: "နှိမ့်ချစကား (မိမိကိုယ်ကို နှိမ့်၍ ပြောခြင်း)",
    explanationEn: "謙譲語 lowers your own action to show respect to the listener: お持ちします (Let me carry that for you). Special forms: まいる (go, come), おる (be), 申す (say), いただく (receive, eat), 拝見する (see). Use it for yourself, your company and your family, never for the other person.",
    explanationMy: "謙譲語 က ကိုယ့်လုပ်ရပ်ကို နှိမ့်ပြီး နားထောင်သူကို လေးစားကြောင်း ပြတာပါ: お持ちします (ကျွန်တော် သယ်ပေးပါမယ်)။ သီးသန့်ပုံစံတွေ: まいる (သွား/လာ)၊ おる (ရှိ)၊ 申す (ပြော)၊ いただく (လက်ခံ/စား)၊ 拝見する (ကြည့်)။ ကိုယ့်အတွက်၊ ကိုယ့်ကုမ္ပဏီ၊ မိသားစုအတွက်ပဲ သုံးပြီး တစ်ဖက်လူအတွက် ဘယ်တော့မှ မသုံးပါနဲ့။",
    questions: [
      { id: "n4-g-kenjougo-q1", sentence: "荷物、重そうですね。私が（　）ましょうか。", options: ["お持ちになり", "お持ちし", "持たれ", "お持ちなさい"], answer: 1, full: "荷物、重そうですね。私がお持ちしましょうか。", translationEn: "Your bag looks heavy. Shall I carry it for you?", translationMy: "ပစ္စည်းက လေးပုံရတယ်နော်။ ကျွန်တော် သယ်ပေးရမလား။" },
      { id: "n4-g-kenjougo-q2", sentence: "初めまして。ミャンマーから来たアウンと（　）。", options: ["おっしゃいます", "いらっしゃいます", "申します", "ございます"], answer: 2, full: "初めまして。ミャンマーから来たアウンと申します。", translationEn: "How do you do. My name is Aung, and I'm from Myanmar.", translationMy: "တွေ့ရတာ ဝမ်းသာပါတယ်။ မြန်မာပြည်က လာတဲ့ အောင် လို့ ခေါ်ပါတယ်။" },
      { id: "n4-g-kenjougo-q3", sentence: "明日の三時に、そちらへ（　）。", options: ["いらっしゃいます", "おいでになります", "来られます", "まいります"], answer: 3, full: "明日の三時に、そちらへまいります。", translationEn: "I will come to your office at three tomorrow.", translationMy: "မနက်ဖြန် သုံးနာရီမှာ အဲဒီကို လာခဲ့ပါမယ်။" },
    ],
    sakubun: [
      { id: "n4-g-kenjougo-s1", my: "နောက်မှ ဖုန်းပြန်ဆက်ပါ့မယ်။ (နှိမ့်ချစကား)", en: "I'll call you back later. (humble)", answer: "後でお電話します。", highlight: "お電話します", alternatives: ["後ほどお電話いたします。"], hints: [] },
      { id: "n4-g-kenjougo-s2", my: "ကျွန်မ ဒီ ကုမ္ပဏီမှာ အလုပ်လုပ်နေပါတယ်။ (နှိမ့်ချစကား)", en: "I work at this company. (humble)", answer: "私はこの会社で働いております。", highlight: "働いております", alternatives: [], hints: [] },
      { id: "n4-g-kenjougo-s3", my: "ကော်ဖီ သုံးဆောင်ပါမယ်။ (နှိမ့်ချစကား)", en: "I'll have some coffee, thank you. (humble)", answer: "コーヒーをいただきます。", highlight: "いただきます", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W3 D1 ---
  {
    id: "n4-g-tara", level: "N4", week: 3, day: 1,
    pattern: "〜たら", formation: "V-た ／ い-adj-かった ／ な-adj・N だった + ら",
    meaningEn: "if ~; when ~ (once ~ happens)", meaningMy: "~လျှင် / ~ပြီးလျှင်",
    explanationEn: "たら is the most flexible 'if / when': 雨が降ったら、行きません (If it rains, I won't go). It also means once something has happened: 駅に着いたら、電話してください (Call me when you get to the station). Make it from the past form + ら.",
    explanationMy: "たら က အသုံးအများဆုံး 'ရင်' ပါ: 雨が降ったら、行きません (မိုးရွာရင် မသွားဘူး)။ တစ်ခုခု ဖြစ်ပြီးရင် ဆိုတဲ့ အဓိပ္ပာယ်လည်း ရပါတယ်: 駅に着いたら、電話してください (ဘူတာ ရောက်ရင် ဖုန်းဆက်ပါ)။ အတိတ်ပုံစံ + ら နဲ့ ဖွဲ့ပါတယ်။",
    questions: [
      { id: "n4-g-tara-q1", sentence: "雨が（　）、試合は中止です。", options: ["降るたら", "降ったら", "降りたら", "降ってら"], answer: 1, full: "雨が降ったら、試合は中止です。", translationEn: "If it rains, the match will be cancelled.", translationMy: "မိုးရွာရင် ပွဲ ဖျက်မယ်။" },
      { id: "n4-g-tara-q2", sentence: "仕事が（　）、すぐ帰ります。", options: ["終わるたら", "終わりたら", "終わったら", "終わってら"], answer: 2, full: "仕事が終わったら、すぐ帰ります。", translationEn: "When work is over, I'll go straight home.", translationMy: "အလုပ်ပြီးရင် ချက်ချင်း ပြန်မယ်။" },
      { id: "n4-g-tara-q3", sentence: "もし宝くじが（　）、何をしますか。", options: ["当たるたら", "当たりたら", "当たったり", "当たったら"], answer: 3, full: "もし宝くじが当たったら、何をしますか。", translationEn: "If you won the lottery, what would you do?", translationMy: "ထီပေါက်ရင် ဘာလုပ်မလဲ။" },
    ],
    sakubun: [
      { id: "n4-g-tara-s1", my: "ဘူတာ ရောက်ရင် ဖုန်းဆက်ပါ။", en: "Call me when you get to the station.", answer: "駅に着いたら、電話してください。", highlight: "着いたら", alternatives: [], hints: [] },
      { id: "n4-g-tara-s2", my: "မနက်ဖြန် မိုးရွာရင် အိမ်မှာပဲ နေမယ်။", en: "If it rains tomorrow, I'll stay home.", answer: "明日雨が降ったら、家にいます。", highlight: "降ったら", alternatives: ["明日、雨が降ったら、うちにいます。"], hints: [] },
      { id: "n4-g-tara-s3", my: "အချိန်ရရင် ပန်းချီပြခန်း သွားချင်တယ်။", en: "If I have time, I'd like to go to the art museum.", answer: "時間があったら、美術館に行きたいです。", highlight: "あったら", alternatives: [], hints: [{ ja: "美術館", reading: "びじゅつかん" }] },
    ],
  },
  // ------------------------------------------------------------ W3 D1 ---
  {
    id: "n4-g-tara-dou", level: "N4", week: 3, day: 1,
    pattern: "〜たらどうですか", formation: "V-た + ら どうですか（〜たら？）",
    meaningEn: "why don't you ~? (a suggestion)", meaningMy: "~လျှင် မည်သို့နည်း (အကြံပြုခြင်း)",
    explanationEn: "〜たらどうですか gives a friendly suggestion: 少し休んだらどうですか (Why don't you rest a little?). Casually, just 〜たら？. It's advice to the listener, so don't use it to someone senior.",
    explanationMy: "〜たらどうですか က ဖော်ဖော်ရွေရွေ အကြံပြုတာပါ: 少し休んだらどうですか (ခဏ နားရင် ဘယ်လိုလဲ)။ ရင်းနှီးရင် 〜たら？ လို့ပဲ ပြောပါတယ်။ နားထောင်သူကို အကြံပေးတာမို့ အကြီးအကဲကို မသုံးပါနဲ့။",
    questions: [
      { id: "n4-g-tara-dou-q1", sentence: "顔色が悪いですね。病院へ（　）どうですか。", options: ["行くら", "行ったら", "行きたら", "行って"], answer: 1, full: "顔色が悪いですね。病院へ行ったらどうですか。", translationEn: "You look pale. Why don't you go to the hospital?", translationMy: "မျက်နှာ ဖြူဖတ်နေတယ်။ ဆေးရုံ သွားပြရင် ဘယ်လိုလဲ။" },
      { id: "n4-g-tara-dou-q2", sentence: "「眠いなあ。」「じゃあ、少し（　）？」", options: ["寝るら", "寝てら", "寝たら", "寝ったら"], answer: 2, full: "「眠いなあ。」「じゃあ、少し寝たら？」", translationEn: "\"I'm so sleepy.\" \"Then why don't you take a nap?\"", translationMy: "\"အိပ်ချင်လိုက်တာ။\" \"ဒါဆို ခဏ အိပ်လိုက်ရင်ရော။\"" },
      { id: "n4-g-tara-dou-q3", sentence: "そんなに疲れているなら、明日は会社を休んだら（　）ですか。", options: ["なに", "どれ", "どこ", "どう"], answer: 3, full: "そんなに疲れているなら、明日は会社を休んだらどうですか。", translationEn: "If you're that tired, why don't you take tomorrow off work?", translationMy: "အဲဒီလောက် ပင်ပန်းနေရင် မနက်ဖြန် အလုပ် နားရင် ဘယ်လိုလဲ။" },
    ],
    sakubun: [
      { id: "n4-g-tara-dou-s1", my: "ခဏ နားရင် ဘယ်လိုလဲ။", en: "Why don't you take a short rest?", answer: "少し休んだらどうですか。", highlight: "休んだらどうですか", alternatives: [], hints: [] },
      { id: "n4-g-tara-dou-s2", my: "ဆရာ့ကို မေးကြည့်ရင် ဘယ်လိုလဲ။", en: "Why don't you ask the teacher?", answer: "先生に聞いたらどうですか。", highlight: "聞いたらどうですか", alternatives: [], hints: [] },
      { id: "n4-g-tara-dou-s3", my: "စောစော အိပ်ရင်ရော။ (ရင်းရင်းနှီးနှီး)", en: "Why don't you go to bed early? (casual)", answer: "早く寝たら？", highlight: "寝たら", alternatives: ["早く寝たらどう？"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W3 D2 ---
  {
    id: "n4-g-ba", level: "N4", week: 3, day: 2,
    pattern: "〜ば", formation: "行く→行けば ／ 食べる→食べれば ／ 安い→安ければ ／ 〜ない→〜なければ ／ する→すれば・来る→来れば",
    meaningEn: "if ~ (a condition)", meaningMy: "~လျှင် (အခြေအနေ)",
    explanationEn: "ば states a condition and what follows from it: 安ければ、買います (If it's cheap, I'll buy it); 練習すれば、上手になります (If you practise, you'll get better). Form: -u → -eba (行けば), る → れば (食べれば), い → ければ (安ければ), する → すれば, 来る → 来れば.",
    explanationMy: "ば က အခြေအနေနဲ့ အဲဒီကနေ ဖြစ်လာမယ့် ရလဒ်ကို ပြပါတယ်: 安ければ、買います (ဈေးပေါရင် ဝယ်မယ်)၊ 練習すれば、上手になります (လေ့ကျင့်ရင် တော်လာမယ်)။ ပုံစံ: -u → -eba (行けば)၊ る → れば (食べれば)၊ い → ければ (安ければ)၊ する → すれば၊ 来る → 来れば။",
    questions: [
      { id: "n4-g-ba-q1", sentence: "この薬を（　）、すぐ治りますよ。", options: ["飲むば", "飲めば", "飲みば", "飲んば"], answer: 1, full: "この薬を飲めば、すぐ治りますよ。", translationEn: "If you take this medicine, you'll get better quickly.", translationMy: "ဒီဆေး သောက်ရင် မြန်မြန် ပျောက်မှာပါ။" },
      { id: "n4-g-ba-q2", sentence: "天気が（　）、富士山が見えます。", options: ["いければ", "よいば", "よければ", "いいば"], answer: 2, full: "天気がよければ、富士山が見えます。", translationEn: "If the weather is good, you can see Mount Fuji.", translationMy: "ရာသီဥတု သာယာရင် ဖူဂျီတောင်ကို မြင်ရတယ်။" },
      { id: "n4-g-ba-q3", sentence: "急が（　）、電車に間に合いませんよ。", options: ["ないば", "なけば", "なかれば", "なければ"], answer: 3, full: "急がなければ、電車に間に合いませんよ。", translationEn: "If you don't hurry, you'll miss the train.", translationMy: "မလောရင် ရထား မမီတော့ဘူးနော်။" },
    ],
    sakubun: [
      { id: "n4-g-ba-s1", my: "ဈေးပေါရင် ဝယ်မယ်။", en: "If it's cheap, I'll buy it.", answer: "安ければ、買います。", highlight: "安ければ", alternatives: [], hints: [] },
      { id: "n4-g-ba-s2", my: "ဒီ ခလုတ်ကို နှိပ်ရင် တံခါး ပွင့်တယ်။", en: "If you press this button, the door opens.", answer: "このボタンを押せば、ドアが開きます。", highlight: "押せば", alternatives: [], hints: [{ ja: "押す", reading: "おす" }] },
      { id: "n4-g-ba-s3", my: "အချိန် မရှိရင် နောက်မှ လုပ်လည်း ရတယ်။", en: "If you don't have time, you can do it later.", answer: "時間がなければ、後でしてもいいです。", highlight: "なければ", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W3 D2 ---
  {
    id: "n4-g-nara", level: "N4", week: 3, day: 2,
    pattern: "〜なら", formation: "普通形（な-adj・N：〜）+ なら",
    meaningEn: "if (it's the case that) ~; if it's ~ you mean", meaningMy: "~ဆိုလျှင် (ပြောသည့်အကြောင်းကို အခြေခံ၍)",
    explanationEn: "なら takes up what someone has just said and gives advice or an opinion about it: 京都へ行くなら、秋がいいですよ (If you're going to Kyoto, autumn is best). After a noun it means 'if it's ~ (you want)': 日本語なら、この本がいいです.",
    explanationMy: "なら က တစ်ဖက်လူ ခုနက ပြောတဲ့ အကြောင်းကို ယူပြီး အကြံ ဒါမှမဟုတ် ထင်မြင်ချက် ပေးတာပါ: 京都へ行くなら、秋がいいですよ (ကျိုတို သွားမယ်ဆိုရင် ဆောင်းဦးရာသီက ကောင်းတယ်)။ နာမ်နောက်မှာဆိုရင် '~ဆိုရင်တော့' ပါ: 日本語なら、この本がいいです (ဂျပန်စာဆိုရင်တော့ ဒီ စာအုပ် ကောင်းတယ်)။",
    questions: [
      { id: "n4-g-nara-q1", sentence: "「パソコンを買いたいんです。」「パソコン（　）、駅前の店が安いですよ。」", options: ["ので", "なら", "から", "けど"], answer: 1, full: "「パソコンを買いたいんです。」「パソコンなら、駅前の店が安いですよ。」", translationEn: "\"I want to buy a computer.\" \"If it's a computer you want, the shop by the station is cheap.\"", translationMy: "\"ကွန်ပျူတာ ဝယ်ချင်လို့ပါ။\" \"ကွန်ပျူတာ ဆိုရင်တော့ ဘူတာရှေ့က ဆိုင်က ဈေးပေါတယ်။\"" },
      { id: "n4-g-nara-q2", sentence: "北海道へ行く（　）、冬がいいですよ。", options: ["たら", "ば", "なら", "と"], answer: 2, full: "北海道へ行くなら、冬がいいですよ。", translationEn: "If you're going to Hokkaido, winter is the best time.", translationMy: "ဟော့ကိုင်းဒိုး သွားမယ်ဆိုရင် ဆောင်းရာသီက ကောင်းတယ်။" },
      { id: "n4-g-nara-q3", sentence: "「頭が痛いんです。」「頭が痛い（　）、今日は早く帰ったほうがいいですよ。」", options: ["のに", "けど", "ても", "なら"], answer: 3, full: "「頭が痛いんです。」「頭が痛いなら、今日は早く帰ったほうがいいですよ。」", translationEn: "\"I have a headache.\" \"If you have a headache, you'd better go home early today.\"", translationMy: "\"ခေါင်းကိုက်နေလို့ပါ။\" \"ခေါင်းကိုက်ရင် ဒီနေ့ စောစော ပြန်တာ ကောင်းမယ်။\"" },
    ],
    sakubun: [
      { id: "n4-g-nara-s1", my: "ဂျပန်စာ လေ့လာမယ်ဆိုရင် ဒီ စာအုပ် ကောင်းတယ်။", en: "If you're going to study Japanese, this book is good.", answer: "日本語を勉強するなら、この本がいいです。", highlight: "勉強するなら", alternatives: [], hints: [] },
      { id: "n4-g-nara-s2", my: "ကော်ဖီ ဆိုရင်တော့ ဒီ ဆိုင်က စားလို့ ကောင်းတယ်။", en: "If it's coffee you want, this café is good.", answer: "コーヒーなら、この店がおいしいです。", highlight: "コーヒーなら", alternatives: [], hints: [] },
      { id: "n4-g-nara-s3", my: "အားရင် အတူတူ ရုပ်ရှင် ကြည့်ကြရအောင်။", en: "If you're free, let's see a film together.", answer: "暇なら、一緒に映画を見ましょう。", highlight: "暇なら", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W3 D3 ---
  {
    id: "n4-g-to-shizen", level: "N4", week: 3, day: 3,
    pattern: "〜と（いつもそうなる）", formation: "V-る形 ／ V-ない形 + と、…",
    meaningEn: "when(ever) ~, (always) ~; if ~, then ~ (a natural result)", meaningMy: "~လျှင် (အမြဲ) ~ (သဘာဝ ရလဒ်)",
    explanationEn: "と links a condition to a result that always or naturally follows: 春になると、桜が咲きます (When spring comes, the cherry blossoms bloom); このボタンを押すと、お茶が出ます. The second half can't be a request, wish or invitation; use たら for those.",
    explanationMy: "と က အခြေအနေတစ်ခုနဲ့ အမြဲ ဒါမှမဟုတ် သဘာဝအတိုင်း ဖြစ်လာမယ့် ရလဒ်ကို ဆက်ပါတယ်: 春になると、桜が咲きます (နွေဦး ရောက်ရင် ချယ်ရီပန်း ပွင့်တယ်)၊ このボタンを押すと、お茶が出ます (ဒီ ခလုတ် နှိပ်ရင် လက်ဖက်ရည် ထွက်လာတယ်)။ နောက်ပိုင်းမှာ တောင်းဆိုတာ၊ ဆန္ဒ၊ ဖိတ်ခေါ်တာ မထားရပါ၊ အဲဒါတွေအတွက် たら ကို သုံးပါ။",
    questions: [
      { id: "n4-g-to-shizen-q1", sentence: "このボタンを押す（　）、切符が出ます。", options: ["なら", "と", "ても", "のに"], answer: 1, full: "このボタンを押すと、切符が出ます。", translationEn: "Press this button and a ticket comes out.", translationMy: "ဒီ ခလုတ်ကို နှိပ်ရင် လက်မှတ် ထွက်လာတယ်။" },
      { id: "n4-g-to-shizen-q2", sentence: "冬に（　）と、この湖は凍ります。", options: ["なった", "なって", "なる", "なれ"], answer: 2, full: "冬になると、この湖は凍ります。", translationEn: "When winter comes, this lake freezes.", translationMy: "ဆောင်းရာသီ ရောက်ရင် ဒီ ရေကန် ရေခဲတယ်။" },
      { id: "n4-g-to-shizen-q3", sentence: "この道をまっすぐ行く（　）、右に銀行があります。", options: ["のに", "ても", "ので", "と"], answer: 3, full: "この道をまっすぐ行くと、右に銀行があります。", translationEn: "Go straight along this road and you'll see a bank on the right.", translationMy: "ဒီလမ်းအတိုင်း တည့်တည့် သွားရင် ညာဘက်မှာ ဘဏ် ရှိတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-to-shizen-s1", my: "နွေဦး ရောက်ရင် ချယ်ရီပန်း ပွင့်တယ်။", en: "When spring comes, the cherry blossoms bloom.", answer: "春になると、桜が咲きます。", highlight: "春になると", alternatives: [], hints: [{ ja: "桜", reading: "さくら" }, { ja: "咲く", reading: "さく" }] },
      { id: "n4-g-to-shizen-s2", my: "ဒါကို လှည့်ရင် အသံ ကျယ်လာတယ်။", en: "Turn this and the sound gets louder.", answer: "これを回すと、音が大きくなります。", highlight: "回すと", alternatives: [], hints: [{ ja: "回す", reading: "まわす" }] },
      { id: "n4-g-to-shizen-s3", my: "ညာဘက် ကွေ့ရင် ဘူတာ ရှိတယ်။", en: "Turn right and you'll find the station.", answer: "右に曲がると、駅があります。", highlight: "曲がると", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W3 D3 ---
  {
    id: "n4-g-temo", level: "N4", week: 3, day: 3,
    pattern: "〜ても", formation: "V-て ／ い-adj-くて ／ な-adj・N で + も",
    meaningEn: "even if ~; even though ~", meaningMy: "~လျှင်တောင် / ~သော်လည်း",
    explanationEn: "ても means even if / even though: 雨が降っても、行きます (Even if it rains, I'll go). いくら〜ても means however much: いくら食べても、太りません. Don't confuse it with 〜てもいい (it's OK to).",
    explanationMy: "ても က 'ရင်တောင်' ပါ: 雨が降っても、行きます (မိုးရွာရင်တောင် သွားမယ်)။ いくら〜ても က 'ဘယ်လောက်ပဲ ~ပေမဲ့' ပါ: いくら食べても、太りません (ဘယ်လောက်ပဲ စားစား မဝဘူး)။ 〜てもいい (~လို့ ရတယ်) နဲ့ မရောပါနဲ့။",
    questions: [
      { id: "n4-g-temo-q1", sentence: "雨が（　）、サッカーの試合はあります。", options: ["降るても", "降っても", "降りても", "降ってでも"], answer: 1, full: "雨が降っても、サッカーの試合はあります。", translationEn: "Even if it rains, the football match will go ahead.", translationMy: "မိုးရွာရင်တောင် ဘောလုံးပွဲ ရှိမယ်။" },
      { id: "n4-g-temo-q2", sentence: "いくら（　）、この漢字が覚えられません。", options: ["書くても", "書きても", "書いても", "書いでも"], answer: 2, full: "いくら書いても、この漢字が覚えられません。", translationEn: "However many times I write it, I can't remember this kanji.", translationMy: "ဘယ်လောက်ပဲ ရေးရေး ဒီ ခန်းဂျီးကို မမှတ်မိဘူး။" },
      { id: "n4-g-temo-q3", sentence: "日本語が（　）、心配しないでください。", options: ["下手ても", "下手くても", "下手なでも", "下手でも"], answer: 3, full: "日本語が下手でも、心配しないでください。", translationEn: "Even if your Japanese isn't good, please don't worry.", translationMy: "ဂျပန်စကား မတော်ရင်တောင် စိတ်မပူပါနဲ့။" },
    ],
    sakubun: [
      { id: "n4-g-temo-s1", my: "မိုးရွာရင်တောင် သွားမယ်။", en: "Even if it rains, I'll go.", answer: "雨が降っても、行きます。", highlight: "降っても", alternatives: [], hints: [] },
      { id: "n4-g-temo-s2", my: "ဘယ်လောက်ပဲ စားစား မဝဘူး။", en: "However much I eat, I don't put on weight.", answer: "いくら食べても、太りません。", highlight: "食べても", alternatives: [], hints: [{ ja: "太る", reading: "ふとる" }] },
      { id: "n4-g-temo-s3", my: "ဈေးကြီးရင်တောင် ဝယ်မယ်။", en: "I'll buy it even if it's expensive.", answer: "高くても、買います。", highlight: "高くても", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W3 D4 ---
  {
    id: "n4-g-noni", level: "N4", week: 3, day: 4,
    pattern: "〜のに", formation: "普通形（な-adj・N：〜な）+ のに",
    meaningEn: "although ~ (unexpectedly, often with regret)", meaningMy: "~ပါလျက်နှင့် (မမျှော်လင့်ဘဲ)",
    explanationEn: "のに links two facts where the outcome goes against expectation, often with surprise, regret or a complaint: 一生懸命勉強したのに、試験に落ちました (I studied hard, and yet I failed). After な-adjectives and nouns use な: 日曜日なのに.",
    explanationMy: "のに က မျှော်လင့်ထားတာနဲ့ ဆန့်ကျင်တဲ့ အကြောင်း နှစ်ခုကို ဆက်ပြီး အံ့ဩတာ၊ နှမြောတာ၊ မကျေနပ်တာကို ပြပါတယ်: 一生懸命勉強したのに、試験に落ちました (အပတ်တကုတ် စာကျက်ခဲ့ပါလျက်နဲ့ စာမေးပွဲ ကျသွားတယ်)။ な-နာမဝိသေသန၊ နာမ်နောက်မှာ な ထည့်ပါ: 日曜日なのに။",
    questions: [
      { id: "n4-g-noni-q1", sentence: "約束した（　）、彼は来ませんでした。", options: ["ので", "のに", "から", "と"], answer: 1, full: "約束したのに、彼は来ませんでした。", translationEn: "He promised, and yet he didn't come.", translationMy: "ကတိပေးထားပါလျက်နဲ့ သူ မလာခဲ့ဘူး။" },
      { id: "n4-g-noni-q2", sentence: "今日は日曜日（　）のに、会社に行かなければなりません。", options: ["だ", "の", "な", "で"], answer: 2, full: "今日は日曜日なのに、会社に行かなければなりません。", translationEn: "It's Sunday today, but I have to go to work.", translationMy: "ဒီနေ့ တနင်္ဂနွေနေ့ ဖြစ်ပါလျက်နဲ့ အလုပ် သွားရဦးမယ်။" },
      { id: "n4-g-noni-q3", sentence: "薬を飲んだ（　）、まだ熱が下がりません。", options: ["ので", "から", "と", "のに"], answer: 3, full: "薬を飲んだのに、まだ熱が下がりません。", translationEn: "I took the medicine, but my fever still hasn't come down.", translationMy: "ဆေးသောက်ထားပါလျက်နဲ့ အဖျား မကျသေးဘူး။" },
    ],
    sakubun: [
      { id: "n4-g-noni-s1", my: "အစောကြီး ထွက်ခဲ့ပါလျက်နဲ့ နောက်ကျသွားတယ်။", en: "I left early, and yet I was late.", answer: "早く出たのに、遅れてしまいました。", highlight: "出たのに", alternatives: [], hints: [] },
      { id: "n4-g-noni-s2", my: "ဒီ အခန်းက ကျဉ်းပါလျက်နဲ့ ဈေးကြီးတယ်။", en: "This room is small, and yet it's expensive.", answer: "この部屋は狭いのに、高いです。", highlight: "狭いのに", alternatives: [], hints: [] },
      { id: "n4-g-noni-s3", my: "အခု နွေရာသီ ဖြစ်ပါလျက်နဲ့ အေးနေတယ်။", en: "It's summer now, but it's cold.", answer: "今は夏なのに、寒いです。", highlight: "夏なのに", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W3 D4 ---
  {
    id: "n4-g-kedo", level: "N4", week: 3, day: 4,
    pattern: "〜けど", formation: "普通形 ／ 丁寧形 + けど（けれど・けれども）",
    meaningEn: "but ~; ~, though (the casual が)", meaningMy: "~ပေမဲ့ (ရင်းနှီးသော が)",
    explanationEn: "けど is the conversational version of が: 行きたいけど、時間がない (I want to go, but I don't have time). It also softens a lead-in before a question or request: すみません、駅に行きたいんですけど….",
    explanationMy: "けど က が ရဲ့ စကားပြောပုံစံပါ: 行きたいけど、時間がない (သွားချင်ပေမဲ့ အချိန် မရှိဘူး)။ မေးခွန်း ဒါမှမဟုတ် တောင်းဆိုမှု မတိုင်ခင် စကားကို ပျော့စေဖို့လည်း သုံးပါတယ်: すみません、駅に行きたいんですけど… (တစ်ဆိတ်လောက်၊ ဘူတာ သွားချင်လို့ပါ…)။",
    questions: [
      { id: "n4-g-kedo-q1", sentence: "このラーメン、おいしい（　）、ちょっと高いね。", options: ["ので", "けど", "から", "と"], answer: 1, full: "このラーメン、おいしいけど、ちょっと高いね。", translationEn: "This ramen's tasty, but it's a bit pricey, isn't it?", translationMy: "ဒီ ရာမင်က စားလို့ ကောင်းပေမဲ့ နည်းနည်း ဈေးကြီးတယ်နော်။" },
      { id: "n4-g-kedo-q2", sentence: "行きたい（　）、今日は用事があるんだ。", options: ["から", "ので", "けど", "と"], answer: 2, full: "行きたいけど、今日は用事があるんだ。", translationEn: "I'd like to go, but I've got something on today.", translationMy: "သွားချင်ပေမဲ့ ဒီနေ့ ကိစ္စ ရှိနေလို့။" },
      { id: "n4-g-kedo-q3", sentence: "すみません、この近くに郵便局はありますか。ちょっと探しているんです（　）。", options: ["ので", "のに", "でも", "けど"], answer: 3, full: "すみません、この近くに郵便局はありますか。ちょっと探しているんですけど。", translationEn: "Excuse me, is there a post office near here? I'm looking for one.", translationMy: "တစ်ဆိတ်လောက်၊ ဒီနားမှာ စာတိုက် ရှိလား။ ရှာနေလို့ပါ။" },
    ],
    sakubun: [
      { id: "n4-g-kedo-s1", my: "ဒီ ရှပ်အင်္ကျီ လှပေမဲ့ ဈေးကြီးတယ်။ (ရင်းရင်းနှီးနှီး)", en: "This shirt is nice, but expensive. (casual)", answer: "このシャツ、いいけど高いね。", highlight: "いいけど", alternatives: ["このシャツはいいけど、高い。"], hints: [] },
      { id: "n4-g-kedo-s2", my: "ဆရာ၊ မေးစရာ ရှိလို့ပါ…", en: "Excuse me, sir, I have a question…", answer: "先生、質問があるんですけど…。", highlight: "あるんですけど", alternatives: ["先生、質問があるんですけど。"], hints: [] },
      { id: "n4-g-kedo-s3", my: "စောစော ထခဲ့ပေမဲ့ အိပ်ချင်နေတုန်းပဲ။ (ရင်းရင်းနှီးနှီး)", en: "I got up early, but I'm still sleepy. (casual)", answer: "早く起きたけど、まだ眠い。", highlight: "起きたけど", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W3 D5 ---
  {
    id: "n4-g-hou-ga-ii", level: "N4", week: 3, day: 5,
    pattern: "〜たほうがいい／〜ないほうがいい", formation: "V-た + ほうが いい ／ V-ない + ほうが いい",
    meaningEn: "you'd better ~ / you'd better not ~ (advice)", meaningMy: "~တာ ပိုကောင်းသည် / မ~တာ ပိုကောင်းသည် (အကြံပေးခြင်း)",
    explanationEn: "Use the た-form for 'you'd better do it' (早く寝たほうがいいですよ) and the ない-form for 'you'd better not' (無理しないほうがいいですよ). It's fairly strong advice, so soften it with よ or と思います.",
    explanationMy: "လုပ်သင့်တာကို အကြံပေးရင် た-ပုံစံ (早く寝たほうがいいですよ = စောစော အိပ်တာ ကောင်းမယ်)၊ မလုပ်သင့်တာဆိုရင် ない-ပုံစံ (無理しないほうがいいですよ = အလွန်အကျွံ မလုပ်တာ ကောင်းမယ်) သုံးပါ။ အကြံပေးချက် ပြင်းလို့ よ ဒါမှမဟုတ် と思います နဲ့ ပျော့အောင် ပြောပါ။",
    questions: [
      { id: "n4-g-hou-ga-ii-q1", sentence: "熱があるなら、早く（　）ほうがいいですよ。", options: ["寝て", "寝た", "寝ない", "寝よう"], answer: 1, full: "熱があるなら、早く寝たほうがいいですよ。", translationEn: "If you have a fever, you'd better go to bed early.", translationMy: "အဖျားရှိရင် စောစော အိပ်တာ ကောင်းမယ်။" },
      { id: "n4-g-hou-ga-ii-q2", sentence: "夜遅くまでゲームを（　）ほうがいいですよ。", options: ["した", "して", "しない", "しなかった"], answer: 2, full: "夜遅くまでゲームをしないほうがいいですよ。", translationEn: "You'd better not play games until late at night.", translationMy: "ညနက်တဲ့အထိ ဂိမ်း မကစားတာ ကောင်းမယ်။" },
      { id: "n4-g-hou-ga-ii-q3", sentence: "寒いから、コートを着た（　）がいいですよ。", options: ["こと", "もの", "ところ", "ほう"], answer: 3, full: "寒いから、コートを着たほうがいいですよ。", translationEn: "It's cold, so you'd better wear a coat.", translationMy: "အေးလို့ ကုတ်အင်္ကျီ ဝတ်တာ ကောင်းမယ်။" },
    ],
    sakubun: [
      { id: "n4-g-hou-ga-ii-s1", my: "ဆရာဝန်ဆီ သွားပြတာ ကောင်းမယ်။", en: "You'd better see a doctor.", answer: "医者に行ったほうがいいですよ。", highlight: "行ったほうがいい", alternatives: ["病院へ行ったほうがいいですよ。"], hints: [] },
      { id: "n4-g-hou-ga-ii-s2", my: "အလွန်အကျွံ မလုပ်တာ ကောင်းမယ်။", en: "You'd better not overdo it.", answer: "無理しないほうがいいですよ。", highlight: "しないほうがいい", alternatives: [], hints: [{ ja: "無理", reading: "むり" }] },
      { id: "n4-g-hou-ga-ii-s3", my: "ထီး ယူသွားတာ ကောင်းမယ်။", en: "You'd better take an umbrella.", answer: "傘を持って行ったほうがいいです。", highlight: "行ったほうがいい", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W3 D6 ---
  {
    id: "n4-g-nai-to-ikenai", level: "N4", week: 3, day: 6,
    pattern: "〜ないといけない／〜なくてはいけない", formation: "V-ない + と いけない ／ V-なくて + は いけない",
    meaningEn: "must ~; have to ~ (everyday)", meaningMy: "~ရမည် (နေ့စဉ်သုံး)",
    explanationEn: "Both mean have to, like 〜なければなりません but more everyday: 明日までにレポートを出さないといけない. In casual speech they shrink to 〜ないと and 〜なくちゃ: もう帰らないと (I have to go home now).",
    explanationMy: "နှစ်ခုလုံး 'ရမယ်' ပါ။ 〜なければなりません လိုပဲ ဒါပေမဲ့ နေ့စဉ်စကားမှာ ပိုသုံးပါတယ်: 明日までにレポートを出さないといけない (မနက်ဖြန် မတိုင်ခင် အစီရင်ခံစာ တင်ရမယ်)။ ရင်းနှီးတဲ့ စကားမှာ 〜ないと၊ 〜なくちゃ လို့ အတိုကောက် ပြောပါတယ်: もう帰らないと (ပြန်ရတော့မယ်)။",
    questions: [
      { id: "n4-g-nai-to-ikenai-q1", sentence: "明日は試験だから、勉強し（　）といけない。", options: ["なく", "ない", "なくて", "なければ"], answer: 1, full: "明日は試験だから、勉強しないといけない。", translationEn: "There's an exam tomorrow, so I have to study.", translationMy: "မနက်ဖြန် စာမေးပွဲ ရှိလို့ စာကျက်ရမယ်။" },
      { id: "n4-g-nai-to-ikenai-q2", sentence: "薬は毎日飲まなくて（　）いけません。", options: ["も", "を", "は", "が"], answer: 2, full: "薬は毎日飲まなくてはいけません。", translationEn: "You have to take the medicine every day.", translationMy: "ဆေးကို နေ့တိုင်း သောက်ရမယ်။" },
      { id: "n4-g-nai-to-ikenai-q3", sentence: "もう十時だ。早く帰ら（　）。", options: ["なくても", "ないで", "なくて", "ないと"], answer: 3, full: "もう十時だ。早く帰らないと。", translationEn: "It's already ten. I have to get home soon.", translationMy: "ဆယ်နာရီ ရှိနေပြီ။ မြန်မြန် ပြန်ရမယ်။" },
    ],
    sakubun: [
      { id: "n4-g-nai-to-ikenai-s1", my: "မနက်ဖြန် စောစော ထရမယ်။", en: "I have to get up early tomorrow.", answer: "明日は早く起きないといけません。", highlight: "起きないといけません", alternatives: ["明日は早く起きなくてはいけません。"], hints: [] },
      { id: "n4-g-nai-to-ikenai-s2", my: "ဒီ စာအုပ်ကို ဒီနေ့ ပြန်ပေးရမယ်။", en: "I have to return this book today.", answer: "この本を今日返さなくてはいけません。", highlight: "返さなくてはいけません", alternatives: ["この本を今日返さないといけません。"], hints: [] },
      { id: "n4-g-nai-to-ikenai-s3", my: "ဆေးသောက်ရမယ်။ (ရင်းရင်းနှီးနှီး)", en: "I've got to take my medicine. (casual)", answer: "薬を飲まないと。", highlight: "飲まないと", alternatives: ["薬を飲まなくちゃ。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W4 D1 ---
  {
    id: "n4-g-te-shimau", level: "N4", week: 4, day: 1,
    pattern: "〜てしまう", formation: "V-て + しまう（〜ちゃう・〜じゃう）",
    meaningEn: "end up ~ (regret) / finish ~ completely", meaningMy: "~လိုက်မိသည် (နောင်တ) / အပြီးသတ် ~လိုက်သည်",
    explanationEn: "〜てしまう has two uses: finishing something completely (宿題を全部やってしまいました) and something regrettable happening (財布をなくしてしまいました, I've gone and lost my wallet). In casual speech it becomes 〜ちゃう, or 〜じゃう after verbs whose て-form ends in で.",
    explanationMy: "〜てしまう မှာ အသုံး နှစ်မျိုး ရှိပါတယ်: တစ်ခုခုကို အပြီးသတ် လုပ်လိုက်တာ (宿題を全部やってしまいました = အိမ်စာ အားလုံး ပြီးအောင် လုပ်လိုက်ပြီ) နဲ့ မဖြစ်စေချင်တာ ဖြစ်သွားတာ (財布をなくしてしまいました = ပိုက်ဆံအိတ် ပျောက်သွားတယ်)။ ရင်းနှီးတဲ့ စကားမှာ 〜ちゃう ဖြစ်ပြီး て-ပုံစံ で နဲ့ ဆုံးတဲ့ ကြိယာတွေမှာ 〜じゃう ဖြစ်ပါတယ်။",
    questions: [
      { id: "n4-g-te-shimau-q1", sentence: "電車に傘を（　）しまいました。", options: ["忘れ", "忘れて", "忘れる", "忘れた"], answer: 1, full: "電車に傘を忘れてしまいました。", translationEn: "I've gone and left my umbrella on the train.", translationMy: "ရထားပေါ်မှာ ထီး မေ့ကျန်ခဲ့ပြီ။" },
      { id: "n4-g-te-shimau-q2", sentence: "ごめん、ケーキ、全部食べ（　）。", options: ["ちった", "じゃった", "ちゃった", "ちょった"], answer: 2, full: "ごめん、ケーキ、全部食べちゃった。", translationEn: "Sorry, I ate all the cake.", translationMy: "တောင်းပန်ပါတယ်၊ ကိတ်မုန့် အကုန် စားပစ်လိုက်မိပြီ။" },
      { id: "n4-g-te-shimau-q3", sentence: "宿題はもう（　）しまいました。", options: ["やり", "やる", "やった", "やって"], answer: 3, full: "宿題はもうやってしまいました。", translationEn: "I've already finished my homework.", translationMy: "အိမ်စာကို အပြီး လုပ်ပြီးသွားပြီ။" },
    ],
    sakubun: [
      { id: "n4-g-te-shimau-s1", my: "ပိုက်ဆံအိတ် ပျောက်သွားပြီ။", en: "I've lost my wallet.", answer: "財布をなくしてしまいました。", highlight: "なくしてしまいました", alternatives: [], hints: [] },
      { id: "n4-g-te-shimau-s2", my: "ဒီ စာအုပ်ကို တစ်ညတည်းနဲ့ အကုန် ဖတ်ပြီးသွားတယ်။", en: "I read this whole book in one night.", answer: "この本を一晩で全部読んでしまいました。", highlight: "読んでしまいました", alternatives: [], hints: [{ ja: "一晩", reading: "ひとばん" }] },
      { id: "n4-g-te-shimau-s3", my: "အိပ်ရာထ နောက်ကျသွားပြီ။ (ရင်းရင်းနှီးနှီး)", en: "I overslept. (casual)", answer: "寝坊しちゃった。", highlight: "しちゃった", alternatives: ["寝坊してしまった。"], hints: [{ ja: "寝坊", reading: "ねぼう" }] },
    ],
  },
  // ------------------------------------------------------------ W4 D1 ---
  {
    id: "n4-g-te-oku", level: "N4", week: 4, day: 1,
    pattern: "〜ておく", formation: "V-て + おく（〜とく）",
    meaningEn: "do ~ in advance; leave ~ as it is", meaningMy: "ကြိုတင် ~ထားသည် / ~ထားလိုက်သည်",
    explanationEn: "〜ておく means doing something in preparation (旅行の前に、ホテルを予約しておきます) or leaving something in a certain state (窓を開けておいてください, Please leave the window open). Casually it becomes 〜とく.",
    explanationMy: "〜ておく က ကြိုတင်ပြင်ဆင်ပြီး လုပ်ထားတာ (旅行の前に、ホテルを予約しておきます = ခရီးမထွက်ခင် ဟိုတယ် ကြိုမှာထားမယ်) ဒါမှမဟုတ် အခြေအနေတစ်ခုအတိုင်း ထားထားတာ (窓を開けておいてください = ပြတင်းပေါက် ဖွင့်ထားပါ) ကို ပြောတာပါ။ ရင်းနှီးရင် 〜とく ပါ။",
    questions: [
      { id: "n4-g-te-oku-q1", sentence: "お客さんが来るので、部屋を掃除して（　）。", options: ["おくます", "おきます", "おけます", "おかます"], answer: 1, full: "お客さんが来るので、部屋を掃除しておきます。", translationEn: "Guests are coming, so I'll clean the room beforehand.", translationMy: "ဧည့်သည် လာမှာမို့ အခန်းကို ကြိုပြီး သန့်ရှင်းရေး လုပ်ထားမယ်။" },
      { id: "n4-g-te-oku-q2", sentence: "会議の前に、資料を（　）おいてください。", options: ["コピーし", "コピーする", "コピーして", "コピーした"], answer: 2, full: "会議の前に、資料をコピーしておいてください。", translationEn: "Please copy the documents before the meeting.", translationMy: "အစည်းအဝေး မတိုင်ခင် စာရွက်စာတမ်းတွေကို ကော်ပီ ကူးထားပါ။" },
      { id: "n4-g-te-oku-q3", sentence: "暑いから、窓を開けて（　）ね。", options: ["おって", "おきて", "おけて", "おいて"], answer: 3, full: "暑いから、窓を開けておいてね。", translationEn: "It's hot, so leave the window open, OK?", translationMy: "ပူလို့ ပြတင်းပေါက် ဖွင့်ထားနော်။" },
    ],
    sakubun: [
      { id: "n4-g-te-oku-s1", my: "အစည်းအဝေး မတိုင်ခင် ဒီ စာရွက်တွေကို ဖတ်ထားပါ။", en: "Please read these documents before the meeting.", answer: "会議の前に、この資料を読んでおいてください。", highlight: "読んでおいて", alternatives: [], hints: [{ ja: "資料", reading: "しりょう" }] },
      { id: "n4-g-te-oku-s2", my: "ဘီယာကို ရေခဲသေတ္တာထဲ ထည့်ထားမယ်။", en: "I'll put the beer in the fridge (so it's cold).", answer: "ビールを冷蔵庫に入れておきます。", highlight: "入れておきます", alternatives: [], hints: [{ ja: "冷蔵庫", reading: "れいぞうこ" }] },
      { id: "n4-g-te-oku-s3", my: "တံခါးကို ဖွင့်ထားလိုက်။ (ရင်းရင်းနှီးနှီး)", en: "Leave the door open. (casual)", answer: "ドアを開けといて。", highlight: "開けといて", alternatives: ["ドアを開けておいて。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W4 D2 ---
  {
    id: "n4-g-te-miru", level: "N4", week: 4, day: 2,
    pattern: "〜てみる", formation: "V-て + みる",
    meaningEn: "try ~ing (to see what it's like)", meaningMy: "~ကြည့်သည် (စမ်းကြည့်ခြင်း)",
    explanationEn: "〜てみる means doing something to see what happens or what it's like: この服を着てみてもいいですか (May I try this on?). 〜てみたい means I'd like to try.",
    explanationMy: "〜てみる က ဘယ်လိုလဲ သိရအောင် စမ်းပြီး လုပ်ကြည့်တာပါ: この服を着てみてもいいですか (ဒီ အဝတ်ကို ဝတ်ကြည့်လို့ ရမလား)။ 〜てみたい = စမ်းကြည့်ချင်တယ်။",
    questions: [
      { id: "n4-g-te-miru-q1", sentence: "このくつ、（　）みてもいいですか。", options: ["はき", "はいて", "はく", "はいた"], answer: 1, full: "このくつ、はいてみてもいいですか。", translationEn: "May I try these shoes on?", translationMy: "ဒီ ဖိနပ်ကို စီးကြည့်လို့ ရမလား။" },
      { id: "n4-g-te-miru-q2", sentence: "おいしいかどうかわからないので、少し（　）みます。", options: ["食べ", "食べる", "食べて", "食べた"], answer: 2, full: "おいしいかどうかわからないので、少し食べてみます。", translationEn: "I don't know if it's good, so I'll try a little.", translationMy: "စားလို့ ကောင်းမကောင်း မသိလို့ နည်းနည်း စားကြည့်မယ်။" },
      { id: "n4-g-te-miru-q3", sentence: "一度、富士山に登って（　）です。", options: ["みるたい", "みったい", "みいたい", "みたい"], answer: 3, full: "一度、富士山に登ってみたいです。", translationEn: "I'd like to climb Mount Fuji once.", translationMy: "တစ်ခါလောက် ဖူဂျီတောင် တက်ကြည့်ချင်တယ်။" },
    ],
    sakubun: [
      { id: "n4-g-te-miru-s1", my: "ဒီ အင်္ကျီကို ဝတ်ကြည့်လို့ ရမလား။", en: "May I try this on?", answer: "この服を着てみてもいいですか。", highlight: "着てみても", alternatives: [], hints: [] },
      { id: "n4-g-te-miru-s2", my: "ဂျပန် ဟင်းလျာ ချက်ကြည့်ချင်တယ်။", en: "I'd like to try cooking Japanese food.", answer: "日本料理を作ってみたいです。", highlight: "作ってみたい", alternatives: [], hints: [] },
      { id: "n4-g-te-miru-s3", my: "ဒီ ဆိုင်ကို တစ်ခါ သွားကြည့်ကြစို့။", en: "Let's try going to this shop once.", answer: "この店に一度行ってみましょう。", highlight: "行ってみましょう", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W4 D2 ---
  {
    id: "n4-g-te-aru", level: "N4", week: 4, day: 2,
    pattern: "〜てある", formation: "他動詞 V-て + ある（N が V-て あります）",
    meaningEn: "has been ~ed (deliberately, and stays that way)", meaningMy: "(တမင်) ~ထားသည် (ရလဒ် အခြေအနေ)",
    explanationEn: "A transitive verb-て + ある describes a state someone left on purpose: 窓が開けてあります (The window has been opened, for a reason). The thing takes が. Compare 窓が開いています (the window is simply open).",
    explanationMy: "ကံပါ ကြိယာ (他動詞)-て + ある က တစ်ယောက်ယောက်က တမင် ပြင်ဆင်ထားခဲ့တဲ့ အခြေအနေကို ပြောတာပါ: 窓が開けてあります (ပြတင်းပေါက်ကို ဖွင့်ထားတယ် — ရည်ရွယ်ချက်ရှိရှိ)။ ပစ္စည်းကို が နဲ့ ပြပါ။ 窓が開いています (ပြတင်းပေါက် ပွင့်နေတယ် — ရိုးရိုး အခြေအနေ) နဲ့ နှိုင်းယှဉ်ကြည့်ပါ။",
    questions: [
      { id: "n4-g-te-aru-q1", sentence: "壁にカレンダーが（　）あります。", options: ["はり", "はって", "はる", "はった"], answer: 1, full: "壁にカレンダーがはってあります。", translationEn: "A calendar has been put up on the wall.", translationMy: "နံရံမှာ ပြက္ခဒိန် ကပ်ထားတယ်။" },
      { id: "n4-g-te-aru-q2", sentence: "テーブルの上に、もうお皿が並べて（　）。", options: ["います", "おきます", "あります", "しまいます"], answer: 2, full: "テーブルの上に、もうお皿が並べてあります。", translationEn: "The plates have already been set out on the table.", translationMy: "စားပွဲပေါ်မှာ ပန်းကန်တွေ စီထားပြီးပြီ။" },
      { id: "n4-g-te-aru-q3", sentence: "教室のドアに名前が（　）あります。", options: ["書き", "書く", "書いた", "書いて"], answer: 3, full: "教室のドアに名前が書いてあります。", translationEn: "Names are written on the classroom door.", translationMy: "စာသင်ခန်း တံခါးမှာ နာမည်တွေ ရေးထားတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-te-aru-s1", my: "ဒီ စာရွက်မှာ နာမည် ရေးထားတယ်။", en: "A name is written on this paper.", answer: "この紙に名前が書いてあります。", highlight: "書いてあります", alternatives: [], hints: [] },
      { id: "n4-g-te-aru-s2", my: "ပြတင်းပေါက်ကို (တမင်) ဖွင့်ထားတယ်။", en: "The window has been left open (on purpose).", answer: "窓が開けてあります。", highlight: "開けてあります", alternatives: [], hints: [] },
      { id: "n4-g-te-aru-s3", my: "ဟိုတယ်ကို ကြိုမှာထားပြီးပြီ။", en: "The hotel has already been booked.", answer: "ホテルはもう予約してあります。", highlight: "予約してあります", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W4 D3 ---
  {
    id: "n4-g-te-iru-kekka", level: "N4", week: 4, day: 3,
    pattern: "〜ている（結果の状態）", formation: "自動詞 V-て + いる（N が V-て います）",
    meaningEn: "is ~ (the state left by a change)", meaningMy: "~နေသည် (ပြောင်းလဲမှု၏ ရလဒ် အခြေအနေ)",
    explanationEn: "With verbs of change, 〜ている describes the state that remains, not an action in progress: 窓が開いています (The window is open), 電気がついています (The light is on), 結婚しています (I'm married).",
    explanationMy: "အခြေအနေ ပြောင်းလဲမှုကို ပြတဲ့ ကြိယာတွေနဲ့ဆိုရင် 〜ている က လုပ်နေဆဲ လုပ်ရပ် မဟုတ်ဘဲ ကျန်နေတဲ့ အခြေအနေကို ပြပါတယ်: 窓が開いています (ပြတင်းပေါက် ပွင့်နေတယ်)၊ 電気がついています (မီး လင်းနေတယ်)၊ 結婚しています (အိမ်ထောင် ရှိတယ်)။",
    questions: [
      { id: "n4-g-te-iru-kekka-q1", sentence: "見て。窓が（　）いますよ。", options: ["割って", "割れて", "割れ", "割り"], answer: 1, full: "見て。窓が割れていますよ。", translationEn: "Look. The window's broken.", translationMy: "ကြည့်စမ်း။ ပြတင်းပေါက် ကွဲနေတယ်။" },
      { id: "n4-g-te-iru-kekka-q2", sentence: "部屋の電気が（　）いるから、だれかいるでしょう。", options: ["つけて", "つき", "ついて", "つく"], answer: 2, full: "部屋の電気がついているから、だれかいるでしょう。", translationEn: "The light's on in the room, so someone must be in.", translationMy: "အခန်းထဲ မီး လင်းနေလို့ တစ်ယောက်ယောက် ရှိမှာပဲ။" },
      { id: "n4-g-te-iru-kekka-q3", sentence: "姉はもう（　）います。子どもが二人います。", options: ["結婚する", "結婚した", "結婚し", "結婚して"], answer: 3, full: "姉はもう結婚しています。子どもが二人います。", translationEn: "My older sister is married. She has two children.", translationMy: "အစ်မက အိမ်ထောင် ကျနေပြီ။ ကလေး နှစ်ယောက် ရှိတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-te-iru-kekka-s1", my: "ပြတင်းပေါက် ပွင့်နေတယ်။", en: "The window is open.", answer: "窓が開いています。", highlight: "開いています", alternatives: [], hints: [] },
      { id: "n4-g-te-iru-kekka-s2", my: "ဒီ ဆိုင်က ဒီနေ့ ပိတ်ထားတယ်။", en: "This shop is closed today.", answer: "この店は今日閉まっています。", highlight: "閉まっています", alternatives: ["この店は今日は閉まっています。"], hints: [] },
      { id: "n4-g-te-iru-kekka-s3", my: "စာအိတ်ထဲမှာ ဓာတ်ပုံ ပါနေတယ်။", en: "There's a photo in the envelope.", answer: "封筒に写真が入っています。", highlight: "入っています", alternatives: [], hints: [{ ja: "封筒", reading: "ふうとう" }] },
    ],
  },
  // ------------------------------------------------------------ W4 D3 ---
  {
    id: "n4-g-jidoushi-tadoushi", level: "N4", week: 4, day: 3,
    pattern: "自動詞と他動詞（開く／開ける）", formation: "N が 自動詞（開く・閉まる・つく・消える・止まる）／ N を 他動詞（開ける・閉める・つける・消す・止める）",
    meaningEn: "intransitive and transitive verb pairs", meaningMy: "ကံမဲ့ ကြိယာ နှင့် ကံပါ ကြိယာ အတွဲများ",
    explanationEn: "Many verbs come in pairs. Intransitive verbs describe what happens by itself and take が: ドアが開きます. Transitive verbs describe what someone does to something and take を: ドアを開けます. Common pairs: 開く／開ける, 閉まる／閉める, つく／つける, 消える／消す, 止まる／止める.",
    explanationMy: "ကြိယာ အများအပြားက အတွဲလိုက် ရှိပါတယ်။ ကံမဲ့ကြိယာ (自動詞) က အလိုလို ဖြစ်တာကို ပြပြီး が ယူပါတယ်: ドアが開きます (တံခါး ပွင့်တယ်)။ ကံပါကြိယာ (他動詞) က တစ်ယောက်ယောက်က တစ်ခုခုကို လုပ်တာကို ပြပြီး を ယူပါတယ်: ドアを開けます (တံခါး ဖွင့်တယ်)။ အသုံးများတဲ့ အတွဲတွေ: 開く／開ける၊ 閉まる／閉める၊ つく／つける၊ 消える／消す၊ 止まる／止める။",
    questions: [
      { id: "n4-g-jidoushi-tadoushi-q1", sentence: "風でドアが（　）。", options: ["開けました", "開きました", "開けさせました", "開けてあげました"], answer: 1, full: "風でドアが開きました。", translationEn: "The door blew open in the wind.", translationMy: "လေကြောင့် တံခါး ပွင့်သွားတယ်။" },
      { id: "n4-g-jidoushi-tadoushi-q2", sentence: "寝る前に、電気を（　）ください。", options: ["消えて", "消し", "消して", "消す"], answer: 2, full: "寝る前に、電気を消してください。", translationEn: "Please turn off the light before you go to bed.", translationMy: "မအိပ်ခင် မီး ပိတ်ပါ။" },
      { id: "n4-g-jidoushi-tadoushi-q3", sentence: "駅の前に車が（　）います。", options: ["止めて", "止まり", "止める", "止まって"], answer: 3, full: "駅の前に車が止まっています。", translationEn: "There's a car stopped in front of the station.", translationMy: "ဘူတာရှေ့မှာ ကား ရပ်ထားတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-jidoushi-tadoushi-s1", my: "ပြတင်းပေါက် ပိတ်ပါ။", en: "Please close the window.", answer: "窓を閉めてください。", highlight: "窓を閉めて", alternatives: [], hints: [] },
      { id: "n4-g-jidoushi-tadoushi-s2", my: "ရုတ်တရက် မီး ပျက်သွားတယ်။", en: "Suddenly the lights went out.", answer: "急に電気が消えました。", highlight: "電気が消えました", alternatives: [], hints: [] },
      { id: "n4-g-jidoushi-tadoushi-s3", my: "ဘတ်စ်ကားက ဘူတာရှေ့မှာ ရပ်တယ်။", en: "The bus stops in front of the station.", answer: "バスは駅の前に止まります。", highlight: "止まります", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W4 D4 ---
  {
    id: "n4-g-te-kuru", level: "N4", week: 4, day: 4,
    pattern: "〜てくる", formation: "V-て + くる",
    meaningEn: "go and ~ (and come back); have been ~ing (up to now)", meaningMy: "~ပြီး ပြန်လာသည် / ~လာသည် (ယခုအထိ)",
    explanationEn: "〜てくる has two main uses: going to do something and coming back (ちょっとコンビニで買ってきます, I'll just pop out to the shop) and a change that has been building up to now (だんだん寒くなってきました, It's been getting colder).",
    explanationMy: "〜てくる မှာ အဓိက အသုံး နှစ်မျိုး ရှိပါတယ်: တစ်ခုခု သွားလုပ်ပြီး ပြန်လာတာ (ちょっとコンビニで買ってきます = စတိုးဆိုင်မှာ ခဏ ဝယ်ပြီး ပြန်လာမယ်) နဲ့ အခုအချိန်အထိ ပြောင်းလဲလာတာ (だんだん寒くなってきました = တဖြည်းဖြည်း အေးလာတယ်)။",
    questions: [
      { id: "n4-g-te-kuru-q1", sentence: "ちょっとジュースを（　）きます。", options: ["買い", "買って", "買う", "買った"], answer: 1, full: "ちょっとジュースを買ってきます。", translationEn: "I'll just go and buy some juice.", translationMy: "ဖျော်ရည် ခဏ သွားဝယ်လိုက်ဦးမယ်။" },
      { id: "n4-g-te-kuru-q2", sentence: "最近、日本語がだんだんおもしろくなって（　）。", options: ["くました", "きいました", "きました", "こました"], answer: 2, full: "最近、日本語がだんだんおもしろくなってきました。", translationEn: "Recently Japanese has been getting more and more interesting.", translationMy: "အခုတလော ဂျပန်စာက တဖြည်းဖြည်း စိတ်ဝင်စားစရာ ကောင်းလာတယ်။" },
      { id: "n4-g-te-kuru-q3", sentence: "雨が（　）きましたね。傘を持っていますか。", options: ["降り", "降る", "降った", "降って"], answer: 3, full: "雨が降ってきましたね。傘を持っていますか。", translationEn: "It's started raining, hasn't it? Do you have an umbrella?", translationMy: "မိုး ရွာလာပြီနော်။ ထီး ပါလား။" },
    ],
    sakubun: [
      { id: "n4-g-te-kuru-s1", my: "စတိုးဆိုင်မှာ ခဏ သွားဝယ်လိုက်ဦးမယ်။", en: "I'll just pop to the convenience store.", answer: "ちょっとコンビニで買ってきます。", highlight: "買ってきます", alternatives: [], hints: [] },
      { id: "n4-g-te-kuru-s2", my: "တဖြည်းဖြည်း အေးလာတယ်။", en: "It's been getting colder and colder.", answer: "だんだん寒くなってきました。", highlight: "なってきました", alternatives: [], hints: [] },
      { id: "n4-g-te-kuru-s3", my: "အိမ်ကနေ ထမင်းဘူး ယူလာခဲ့တယ်။", en: "I brought a packed lunch from home.", answer: "家からお弁当を持ってきました。", highlight: "持ってきました", alternatives: [], hints: [{ ja: "お弁当", reading: "おべんとう" }] },
    ],
  },
  // ------------------------------------------------------------ W4 D4 ---
  {
    id: "n4-g-te-iku", level: "N4", week: 4, day: 4,
    pattern: "〜ていく", formation: "V-て + いく",
    meaningEn: "~ and go; go on ~ing (from now into the future)", meaningMy: "~ပြီး သွားသည် / ~သွားမည် (ယခုမှ ရှေ့သို့)",
    explanationEn: "〜ていく points the other way from 〜てくる: doing something and then going (傘を持っていきます, I'll take an umbrella) or a change continuing from now into the future (これからも日本語の勉強を続けていきます).",
    explanationMy: "〜ていく က 〜てくる ရဲ့ ဆန့်ကျင်ဘက် ဦးတည်ချက်ပါ: တစ်ခုခု လုပ်ပြီး သွားတာ (傘を持っていきます = ထီး ယူသွားမယ်) ဒါမှမဟုတ် အခုကနေ အနာဂတ်ဆီ ဆက်ပြောင်းလဲသွားမယ့် အရာ (これからも日本語の勉強を続けていきます = ဂျပန်စာကို ဆက်လေ့လာသွားမယ်)။",
    questions: [
      { id: "n4-g-te-iku-q1", sentence: "午後は雨だから、傘を持って（　）。", options: ["いくます", "いきます", "いいます", "いかます"], answer: 1, full: "午後は雨だから、傘を持っていきます。", translationEn: "It's going to rain this afternoon, so I'll take an umbrella.", translationMy: "နေ့လယ် မိုးရွာမှာမို့ ထီး ယူသွားမယ်။" },
      { id: "n4-g-te-iku-q2", sentence: "子どもたちは、元気に学校へ（　）いきました。", options: ["走り", "走る", "走って", "走った"], answer: 2, full: "子どもたちは、元気に学校へ走っていきました。", translationEn: "The children ran off to school full of energy.", translationMy: "ကလေးတွေက တက်တက်ကြွကြွ ကျောင်းကို ပြေးသွားကြတယ်။" },
      { id: "n4-g-te-iku-q3", sentence: "日本の人口は、これから減って（　）と言われています。", options: ["いき", "いって", "いった", "いく"], answer: 3, full: "日本の人口は、これから減っていくと言われています。", translationEn: "It is said that Japan's population will keep falling from now on.", translationMy: "ဂျပန်ရဲ့ လူဦးရေက ဒီကနေ ဆက်ပြီး ကျဆင်းသွားမယ်လို့ ဆိုကြတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-te-iku-s1", my: "ထီး ယူသွားမယ်။", en: "I'll take an umbrella.", answer: "傘を持っていきます。", highlight: "持っていきます", alternatives: [], hints: [] },
      { id: "n4-g-te-iku-s2", my: "ဒီကနေ ဆက်ပြီး ဂျပန်စာ လေ့လာသွားမယ်။", en: "I'll keep on studying Japanese from now on.", answer: "これからも日本語の勉強を続けていきます。", highlight: "続けていきます", alternatives: [], hints: [] },
      { id: "n4-g-te-iku-s3", my: "ကလေးက ပန်းခြံဘက်ကို ပြေးသွားတယ်။", en: "The child ran off towards the park.", answer: "子どもは公園のほうへ走っていきました。", highlight: "走っていきました", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W4 D5 ---
  {
    id: "n4-g-aida", level: "N4", week: 4, day: 5,
    pattern: "〜間／〜間に", formation: "V-ている・N の + 間（ずっと）／ 間に（そのうちのある時）",
    meaningEn: "while ~ (throughout) / while ~ (at some point during)", meaningMy: "~နေစဉ် တစ်လျှောက်လုံး / ~နေစဉ်အတွင်း",
    explanationEn: "間 means throughout a period: 夏休みの間、ずっと国にいました (I was back home for the whole summer holiday). 間に means at some point within it: 留守の間に、荷物が届きました (A parcel came while I was out).",
    explanationMy: "間 က အချိန်ကာလ တစ်လျှောက်လုံးပါ: 夏休みの間、ずっと国にいました (နွေရာသီ ပိတ်ရက် တစ်လျှောက်လုံး ကိုယ့်နိုင်ငံမှာ ရှိခဲ့တယ်)။ 間に က အဲဒီကာလအတွင်း တစ်ချိန်ချိန်ပါ: 留守の間に、荷物が届きました (အိမ်မှာ မရှိတုန်း ပါဆယ် ရောက်လာတယ်)။",
    questions: [
      { id: "n4-g-aida-q1", sentence: "電車に乗っている（　）、ずっと本を読んでいました。", options: ["間に", "間", "までに", "前に"], answer: 1, full: "電車に乗っている間、ずっと本を読んでいました。", translationEn: "I read a book the whole time I was on the train.", translationMy: "ရထားစီးနေတုန်း တစ်လျှောက်လုံး စာအုပ် ဖတ်နေခဲ့တယ်။" },
      { id: "n4-g-aida-q2", sentence: "留守の（　）、友だちが来たそうです。", options: ["間", "まで", "間に", "ながら"], answer: 2, full: "留守の間に、友だちが来たそうです。", translationEn: "Apparently a friend came round while I was out.", translationMy: "အိမ်မှာ မရှိတုန်း သူငယ်ချင်း လာသွားတယ်တဲ့။" },
      { id: "n4-g-aida-q3", sentence: "夏休みの（　）、ずっとアルバイトをしていました。", options: ["間に", "までに", "前に", "間"], answer: 3, full: "夏休みの間、ずっとアルバイトをしていました。", translationEn: "I worked part-time throughout the summer holidays.", translationMy: "နွေရာသီ ပိတ်ရက် တစ်လျှောက်လုံး အချိန်ပိုင်း အလုပ်လုပ်ခဲ့တယ်။" },
    ],
    sakubun: [
      { id: "n4-g-aida-s1", my: "ရထားစီးနေတုန်း တစ်လျှောက်လုံး သီချင်း နားထောင်နေခဲ့တယ်။", en: "I listened to music the whole time I was on the train.", answer: "電車に乗っている間、ずっと音楽を聞いていました。", highlight: "乗っている間", alternatives: [], hints: [] },
      { id: "n4-g-aida-s2", my: "အိမ်မှာ မရှိတုန်း ပါဆယ် ရောက်လာတယ်။", en: "A parcel arrived while I was out.", answer: "留守の間に、荷物が届きました。", highlight: "留守の間に", alternatives: [], hints: [{ ja: "留守", reading: "るす" }] },
      { id: "n4-g-aida-s3", my: "ဂျပန်မှာ ရှိနေတုန်း ဖူဂျီတောင် တက်ချင်တယ်။", en: "I want to climb Mount Fuji while I'm in Japan.", answer: "日本にいる間に、富士山に登りたいです。", highlight: "いる間に", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W4 D6 ---
  {
    id: "n4-g-made-ni", level: "N4", week: 4, day: 6,
    pattern: "〜までに", formation: "N（時）／ V-る + までに",
    meaningEn: "by ~ (a deadline)", meaningMy: "~မတိုင်မီ (နောက်ဆုံးအချိန်)",
    explanationEn: "までに sets a deadline: something has to happen before or by that time. 金曜日までにレポートを出してください (Hand in the report by Friday). Compare まで (until), for something that continues up to that time: 五時まで働きます.",
    explanationMy: "までに က နောက်ဆုံးအချိန် သတ်မှတ်တာပါ၊ အဲဒီအချိန် မတိုင်ခင် ဖြစ်ရမယ်: 金曜日までにレポートを出してください (သောကြာနေ့ မတိုင်ခင် အစီရင်ခံစာ တင်ပါ)။ まで (~အထိ) က အဲဒီအချိန်အထိ ဆက်ဖြစ်နေတာကို ပြပါတယ်: 五時まで働きます (ငါးနာရီအထိ အလုပ်လုပ်တယ်)။",
    questions: [
      { id: "n4-g-made-ni-q1", sentence: "この本は来週の月曜日（　）返してください。", options: ["まで", "までに", "から", "ので"], answer: 1, full: "この本は来週の月曜日までに返してください。", translationEn: "Please return this book by next Monday.", translationMy: "ဒီ စာအုပ်ကို နောက်အပတ် တနင်္လာနေ့ မတိုင်ခင် ပြန်ပေးပါ။" },
      { id: "n4-g-made-ni-q2", sentence: "昨日は夜十時（　）会社で働きました。", options: ["までに", "から", "まで", "に"], answer: 2, full: "昨日は夜十時まで会社で働きました。", translationEn: "Yesterday I worked at the office until ten at night.", translationMy: "မနေ့က ည ဆယ်နာရီအထိ ရုံးမှာ အလုပ်လုပ်ခဲ့တယ်။" },
      { id: "n4-g-made-ni-q3", sentence: "暗くなる（　）、家に帰りましょう。", options: ["まで", "のに", "ても", "までに"], answer: 3, full: "暗くなるまでに、家に帰りましょう。", translationEn: "Let's get home before it gets dark.", translationMy: "မှောင်မလာခင် အိမ်ပြန်ကြရအောင်။" },
    ],
    sakubun: [
      { id: "n4-g-made-ni-s1", my: "သောကြာနေ့ မတိုင်ခင် အစီရင်ခံစာ တင်ပါ။", en: "Please hand in the report by Friday.", answer: "金曜日までにレポートを出してください。", highlight: "金曜日までに", alternatives: [], hints: [] },
      { id: "n4-g-made-ni-s2", my: "ကိုးနာရီ မတိုင်ခင် ကျောင်း ရောက်ရမယ်။", en: "I have to be at school by nine.", answer: "九時までに学校に着かなければなりません。", highlight: "九時までに", alternatives: [], hints: [] },
      { id: "n4-g-made-ni-s3", my: "မှောင်မလာခင် ပြန်လာခဲ့နော်။ (ရင်းရင်းနှီးနှီး)", en: "Come back before it gets dark, OK? (casual)", answer: "暗くなるまでに帰ってきてね。", highlight: "暗くなるまでに", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W5 D1 ---
  {
    id: "n4-g-sou-da-yousu", level: "N4", week: 5, day: 1,
    pattern: "〜そうだ（様子）", formation: "V-ます形 ／ い-adj（〜い）／ な-adj + そうだ（いい → よさそう、ない → なさそう）",
    meaningEn: "looks ~; looks about to ~ (from what you see)", meaningMy: "~ပုံရသည် (မြင်တွေ့ရသည့်အပေါ် အခြေခံ၍)",
    explanationEn: "Attached to a verb stem or an adjective stem, そうだ describes how something looks: このケーキはおいしそうです (This cake looks delicious); 雨が降りそうです (It looks like rain). いい becomes よさそう and ない becomes なさそう. Before a noun it's そうな: 楽しそうな顔.",
    explanationMy: "ကြိယာ stem၊ နာမဝိသေသန stem နောက်မှာ そうだ တွဲရင် မြင်ရတဲ့ အသွင်ကို ပြောတာပါ: このケーキはおいしそうです (ဒီ ကိတ်မုန့် စားလို့ ကောင်းပုံရတယ်)၊ 雨が降りそうです (မိုးရွာတော့မယ့်ပုံပဲ)။ いい → よさそう၊ ない → なさそう ဖြစ်ပါတယ်။ နာမ်ရှေ့မှာ そうな ပါ: 楽しそうな顔 (ပျော်နေပုံရတဲ့ မျက်နှာ)။",
    questions: [
      { id: "n4-g-sou-da-yousu-q1", sentence: "このケーキ、とても（　）そうですね。", options: ["おいしく", "おいし", "おいしいだ", "おいしかっ"], answer: 1, full: "このケーキ、とてもおいしそうですね。", translationEn: "This cake looks really delicious, doesn't it?", translationMy: "ဒီ ကိတ်မုန့် စားလို့ အရမ်း ကောင်းပုံရတယ်နော်။" },
      { id: "n4-g-sou-da-yousu-q2", sentence: "空が暗いですね。雨が（　）そうです。", options: ["降って", "降りて", "降り", "降れ"], answer: 2, full: "空が暗いですね。雨が降りそうです。", translationEn: "The sky's dark. It looks like rain.", translationMy: "ကောင်းကင် မှောင်နေတယ်နော်။ မိုးရွာတော့မယ့်ပုံပဲ။" },
      { id: "n4-g-sou-da-yousu-q3", sentence: "田中さんは今日、元気が（　）そうですね。", options: ["な", "なく", "なし", "なさ"], answer: 3, full: "田中さんは今日、元気がなさそうですね。", translationEn: "Mr Tanaka doesn't look very well today, does he?", translationMy: "တာနာကာစံ ဒီနေ့ အားမရှိသလိုပဲနော်။" },
    ],
    sakubun: [
      { id: "n4-g-sou-da-yousu-s1", my: "ဒီ ဟင်း စားလို့ ကောင်းပုံရတယ်။", en: "This dish looks delicious.", answer: "この料理はおいしそうです。", highlight: "おいしそう", alternatives: [], hints: [] },
      { id: "n4-g-sou-da-yousu-s2", my: "ကလေးတွေက ပျော်နေပုံရတယ်။", en: "The children look like they're having fun.", answer: "子どもたちは楽しそうです。", highlight: "楽しそう", alternatives: [], hints: [] },
      { id: "n4-g-sou-da-yousu-s3", my: "ဒီ အိတ်က လေးပုံရတယ်။", en: "This bag looks heavy.", answer: "このかばんは重そうです。", highlight: "重そう", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W5 D1 ---
  {
    id: "n4-g-sou-da-denbun", level: "N4", week: 5, day: 1,
    pattern: "〜そうだ（伝聞）", formation: "普通形 + そうだ（〜によると、…そうだ）",
    meaningEn: "I hear that ~; apparently ~ (hearsay)", meaningMy: "~တဲ့ (ကြားသိရသည်)",
    explanationEn: "The plain form + そうだ reports something you heard or read: 明日は雨が降るそうです (I hear it'll rain tomorrow). The source often comes first with 〜によると. Compare 降りそうです (it looks like rain), which is your own guess from what you see.",
    explanationMy: "ရိုးရိုးပုံစံ + そうだ က ကြားခဲ့၊ ဖတ်ခဲ့တဲ့ အကြောင်းကို ပြန်ပြောတာပါ: 明日は雨が降るそうです (မနက်ဖြန် မိုးရွာမယ်တဲ့)။ ကြားသိရာ အရင်းအမြစ်ကို 〜によると (~အရ) နဲ့ ရှေ့မှာ ပြလေ့ ရှိပါတယ်။ 降りそうです (မိုးရွာမယ့်ပုံ — ကိုယ်တိုင် မြင်ပြီး ခန့်မှန်းတာ) နဲ့ မတူပါဘူး။",
    questions: [
      { id: "n4-g-sou-da-denbun-q1", sentence: "天気予報によると、明日は雪が（　）そうです。", options: ["降り", "降る", "降って", "降ります"], answer: 1, full: "天気予報によると、明日は雪が降るそうです。", translationEn: "According to the weather forecast, it's going to snow tomorrow.", translationMy: "မိုးလေဝသ ခန့်မှန်းချက်အရ မနက်ဖြန် နှင်းကျမယ်တဲ့။" },
      { id: "n4-g-sou-da-denbun-q2", sentence: "田中さんの話では、あの店のラーメンはとても（　）そうです。", options: ["おいし", "おいしく", "おいしい", "おいしくて"], answer: 2, full: "田中さんの話では、あの店のラーメンはとてもおいしいそうです。", translationEn: "According to Mr Tanaka, the ramen at that shop is really good.", translationMy: "တာနာကာစံ ပြောတာအရ အဲဒီဆိုင်က ရာမင် အရမ်း စားလို့ ကောင်းတယ်တဲ့။" },
      { id: "n4-g-sou-da-denbun-q3", sentence: "ニュースによると、昨日、大きい地震が（　）そうです。", options: ["あり", "ある", "あって", "あった"], answer: 3, full: "ニュースによると、昨日、大きい地震があったそうです。", translationEn: "According to the news, there was a big earthquake yesterday.", translationMy: "သတင်းအရ မနေ့က ငလျင်ကြီး လှုပ်ခဲ့တယ်တဲ့။" },
    ],
    sakubun: [
      { id: "n4-g-sou-da-denbun-s1", my: "မနက်ဖြန် မိုးရွာမယ်တဲ့။", en: "I hear it'll rain tomorrow.", answer: "明日は雨が降るそうです。", highlight: "降るそうです", alternatives: [], hints: [] },
      { id: "n4-g-sou-da-denbun-s2", my: "ဒီ ရုပ်ရှင်က အရမ်း စိတ်ဝင်စားစရာ ကောင်းတယ်တဲ့။", en: "Apparently this film is very interesting.", answer: "この映画はとてもおもしろいそうです。", highlight: "おもしろいそうです", alternatives: [], hints: [] },
      { id: "n4-g-sou-da-denbun-s3", my: "သတင်းအရ ရထား ရပ်နေတယ်တဲ့။", en: "According to the news, the trains have stopped.", answer: "ニュースによると、電車が止まっているそうです。", highlight: "止まっているそうです", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W5 D2 ---
  {
    id: "n4-g-you-da", level: "N4", week: 5, day: 2,
    pattern: "〜ようだ", formation: "普通形（な-adj：〜な ／ N：〜の）+ ようだ",
    meaningEn: "it seems that ~ (a judgement from what you notice)", meaningMy: "~ပုံရသည် (သတိထားမိသည့် အချက်ပေါ် အခြေခံ၍)",
    explanationEn: "ようだ gives a judgement based on what you notice: だれもいないようです (There seems to be nobody here). It's softer than saying it outright. Use な after な-adjectives and の after nouns: 留守のようです. It also makes comparisons: 夢のようです (It's like a dream).",
    explanationMy: "ようだ က သတိထားမိတဲ့ အချက်အလက်ပေါ် မူတည်ပြီး ဆုံးဖြတ်ပြောတာပါ: だれもいないようです (ဘယ်သူမှ မရှိပုံရတယ်)။ တိုက်ရိုက်ပြောတာထက် ပျော့ပါတယ်။ な-နာမဝိသေသနနောက်မှာ な၊ နာမ်နောက်မှာ の ထည့်ပါ: 留守のようです (အိမ်မှာ မရှိပုံရတယ်)။ နှိုင်းယှဉ်ပြောရာမှာလည်း သုံးပါတယ်: 夢のようです (အိပ်မက်လိုပဲ)။",
    questions: [
      { id: "n4-g-you-da-q1", sentence: "「田中さんはいますか。」「さあ、留守（　）ようですね。」", options: ["な", "だ", "の", "で"], answer: 2, full: "「田中さんはいますか。」「さあ、留守のようですね。」", translationEn: "\"Is Mr Tanaka in?\" \"Hmm, he seems to be out.\"", translationMy: "\"တာနာကာစံ ရှိလား။\" \"မသိဘူး၊ အိမ်မှာ မရှိပုံရတယ်။\"" },
      { id: "n4-g-you-da-q2", sentence: "この町は静か（　）ようです。", options: ["の", "な", "だ", "に"], answer: 1, full: "この町は静かなようです。", translationEn: "This town seems quiet.", translationMy: "ဒီ မြို့က တိတ်ဆိတ်ပုံရတယ်။" },
      { id: "n4-g-you-da-q3", sentence: "合格できて、（　）のようです。", options: ["夢な", "夢だ", "夢に", "夢"], answer: 3, full: "合格できて、夢のようです。", translationEn: "I passed! It's like a dream.", translationMy: "အောင်သွားလို့ အိပ်မက်လိုပဲ။" },
    ],
    sakubun: [
      { id: "n4-g-you-da-s1", my: "ဘယ်သူမှ မရှိပုံရတယ်။", en: "There seems to be nobody here.", answer: "だれもいないようです。", highlight: "いないようです", alternatives: [], hints: [] },
      { id: "n4-g-you-da-s2", my: "သူ အဖျားရှိနေပုံရတယ်။", en: "He seems to have a fever.", answer: "彼は熱があるようです。", highlight: "あるようです", alternatives: [], hints: [] },
      { id: "n4-g-you-da-s3", my: "အိပ်မက်လိုပဲ။", en: "It's like a dream.", answer: "夢のようです。", highlight: "夢のよう", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W5 D2 ---
  {
    id: "n4-g-mitai-da", level: "N4", week: 5, day: 2,
    pattern: "〜みたいだ", formation: "普通形（な-adj・N：〜）+ みたいだ（〜みたいな N ／ 〜みたいに V）",
    meaningEn: "seems ~; like ~ (the casual ようだ)", meaningMy: "~ပုံရသည်၊ ~လို (ရင်းနှီးသော ようだ)",
    explanationEn: "みたいだ is the conversational version of ようだ: 雨が降っているみたい (Looks like it's raining). Unlike ようだ, nouns and な-adjectives attach directly: 子どもみたい, 静かみたい. Before a noun it's みたいな (夢みたいな話), and before a verb みたいに (子どもみたいに泣く).",
    explanationMy: "みたいだ က ようだ ရဲ့ စကားပြောပုံစံပါ: 雨が降っているみたい (မိုးရွာနေပုံရတယ်)။ ようだ နဲ့ မတူတာက နာမ်၊ な-နာမဝိသေသနတွေကို တိုက်ရိုက် ဆက်တာပါ: 子どもみたい (ကလေးလိုပဲ)၊ 静かみたい။ နာမ်ရှေ့မှာ みたいな (夢みたいな話 = အိပ်မက်လို ဇာတ်လမ်း)၊ ကြိယာရှေ့မှာ みたいに (子どもみたいに泣く = ကလေးလို ငိုတယ်) ပါ။",
    questions: [
      { id: "n4-g-mitai-da-q1", sentence: "兄はまだ寝ている（　）だよ。", options: ["みたいな", "みたい", "みたく", "みた"], answer: 1, full: "兄はまだ寝ているみたいだよ。", translationEn: "Looks like my brother's still asleep.", translationMy: "အစ်ကို အိပ်နေတုန်းပဲ ထင်တယ်။" },
      { id: "n4-g-mitai-da-q2", sentence: "あの人、子ども（　）泣いているね。", options: ["みたいだ", "みたいな", "みたいに", "みたい"], answer: 2, full: "あの人、子どもみたいに泣いているね。", translationEn: "That man's crying like a child, isn't he?", translationMy: "အဲဒီလူ ကလေးလို ငိုနေတယ်နော်။" },
      { id: "n4-g-mitai-da-q3", sentence: "夢（　）話ですね。", options: ["みたいだ", "みたいに", "みたい", "みたいな"], answer: 3, full: "夢みたいな話ですね。", translationEn: "It sounds like something out of a dream.", translationMy: "အိပ်မက်လို ဇာတ်လမ်းပဲနော်။" },
    ],
    sakubun: [
      { id: "n4-g-mitai-da-s1", my: "အပြင်မှာ မိုးရွာနေပုံရတယ်။ (ရင်းရင်းနှီးနှီး)", en: "Looks like it's raining outside. (casual)", answer: "外は雨が降っているみたい。", highlight: "降っているみたい", alternatives: [], hints: [] },
      { id: "n4-g-mitai-da-s2", my: "အဲဒီ ကလေးက လူကြီးလို စကားပြောတယ်။", en: "That child talks like an adult.", answer: "あの子は大人みたいに話します。", highlight: "大人みたいに", alternatives: [], hints: [] },
      { id: "n4-g-mitai-da-s3", my: "ပန်းချီကားလို လှတဲ့ ရှုခင်းပါ။", en: "It's a view as pretty as a painting.", answer: "絵みたいなきれいな景色です。", highlight: "絵みたいな", alternatives: [], hints: [{ ja: "景色", reading: "けしき" }] },
    ],
  },
  // ------------------------------------------------------------ W5 D3 ---
  {
    id: "n4-g-kamoshirenai", level: "N4", week: 5, day: 3,
    pattern: "〜かもしれない", formation: "普通形（な-adj・N：〜）+ かもしれません",
    meaningEn: "might ~; may ~", meaningMy: "~ကောင်း ~လိမ့်မည် (ဖြစ်နိုင်ခြေ)",
    explanationEn: "かもしれない says something is possible but uncertain, roughly 50/50 or less: 午後は雨が降るかもしれません (It might rain this afternoon). Nouns and な-adjectives attach directly: 病気かもしれない. It's less sure than でしょう.",
    explanationMy: "かもしれない က ဖြစ်နိုင်ပေမဲ့ မသေချာတာကို ပြောတာပါ (၅၀ ရာခိုင်နှုန်းလောက် ဒါမှမဟုတ် အောက်): 午後は雨が降るかもしれません (နေ့လယ် မိုးရွာကောင်း ရွာမယ်)။ နာမ်၊ な-နာမဝိသေသနကို တိုက်ရိုက် ဆက်ပါ: 病気かもしれない (နေမကောင်းဖြစ်နေကောင်း ဖြစ်နေမယ်)။ でしょう ထက် ပိုမသေချာပါဘူး။",
    questions: [
      { id: "n4-g-kamoshirenai-q1", sentence: "道が込んでいるから、少し（　）かもしれません。", options: ["遅れ", "遅れる", "遅れて", "遅れます"], answer: 1, full: "道が込んでいるから、少し遅れるかもしれません。", translationEn: "The roads are busy, so I might be a little late.", translationMy: "လမ်းကျပ်နေလို့ နည်းနည်း နောက်ကျကောင်း နောက်ကျမယ်။" },
      { id: "n4-g-kamoshirenai-q2", sentence: "田中さんは今日休みです。病気（　）しれません。", options: ["だから", "なのに", "かも", "ので"], answer: 2, full: "田中さんは今日休みです。病気かもしれません。", translationEn: "Mr Tanaka is off today. He might be ill.", translationMy: "တာနာကာစံ ဒီနေ့ မလာဘူး။ နေမကောင်းဖြစ်နေကောင်း ဖြစ်နေမယ်။" },
      { id: "n4-g-kamoshirenai-q3", sentence: "かばんの中にない？じゃあ、電車に忘れた（　）。", options: ["かもしれなかった", "しれない", "かもない", "かもしれない"], answer: 3, full: "かばんの中にない？じゃあ、電車に忘れたかもしれない。", translationEn: "It's not in your bag? Then you might have left it on the train.", translationMy: "အိတ်ထဲမှာ မရှိဘူးလား။ ဒါဆို ရထားပေါ်မှာ မေ့ကျန်ခဲ့ကောင်း ကျန်ခဲ့မယ်။" },
    ],
    sakubun: [
      { id: "n4-g-kamoshirenai-s1", my: "နေ့လယ် မိုးရွာကောင်း ရွာမယ်။", en: "It might rain this afternoon.", answer: "午後は雨が降るかもしれません。", highlight: "降るかもしれません", alternatives: [], hints: [] },
      { id: "n4-g-kamoshirenai-s2", my: "ဒီ အဖြေ မှားကောင်း မှားမယ်။", en: "This answer might be wrong.", answer: "この答えは間違っているかもしれません。", highlight: "間違っているかもしれません", alternatives: [], hints: [] },
      { id: "n4-g-kamoshirenai-s3", my: "သူ မလာကောင်း မလာဘူး။ (ရင်းရင်းနှီးနှီး)", en: "He might not come. (casual)", answer: "彼は来ないかもしれない。", highlight: "来ないかもしれない", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W5 D3 ---
  {
    id: "n4-g-to-itte-imashita", level: "N4", week: 5, day: 3,
    pattern: "〜と言っていました／〜と伝えてください", formation: "普通形 + と 言って いました ／ と 伝えて ください",
    meaningEn: "(someone) said that ~ / please tell (someone) that ~", meaningMy: "~ဟု ပြောသွားသည် / ~ဟု ပြောပြပေးပါ",
    explanationEn: "〜と言っていました passes on what someone said: 田中さんは明日来ないと言っていました (Mr Tanaka said he won't come tomorrow). 〜と伝えてください asks someone to pass a message on: 遅れると伝えてください (Please tell them I'll be late).",
    explanationMy: "〜と言っていました က တစ်ယောက်ယောက် ပြောခဲ့တာကို ပြန်ပြောပြတာပါ: 田中さんは明日来ないと言っていました (တာနာကာစံက မနက်ဖြန် မလာဘူးလို့ ပြောသွားတယ်)။ 〜と伝えてください က သတင်းစကား ပါးပေးဖို့ တောင်းဆိုတာပါ: 遅れると伝えてください (နောက်ကျမယ်လို့ ပြောပြပေးပါ)။",
    questions: [
      { id: "n4-g-to-itte-imashita-q1", sentence: "母は、今日は帰りが遅くなる（　）言っていました。", options: ["を", "と", "に", "が"], answer: 1, full: "母は、今日は帰りが遅くなると言っていました。", translationEn: "My mother said she'd be home late today.", translationMy: "အမေက ဒီနေ့ နောက်ကျမှ ပြန်မယ်လို့ ပြောသွားတယ်။" },
      { id: "n4-g-to-itte-imashita-q2", sentence: "山田さんに、明日の会議は十時からだと（　）ください。", options: ["伝え", "伝える", "伝えて", "伝えた"], answer: 2, full: "山田さんに、明日の会議は十時からだと伝えてください。", translationEn: "Please tell Mr Yamada that tomorrow's meeting starts at ten.", translationMy: "မနက်ဖြန် အစည်းအဝေးက ဆယ်နာရီကစမယ်လို့ ယာမာဒါစံကို ပြောပြပေးပါ။" },
      { id: "n4-g-to-itte-imashita-q3", sentence: "先生は、テストは難しくない（　）言っていましたよ。", options: ["に", "が", "を", "と"], answer: 3, full: "先生は、テストは難しくないと言っていましたよ。", translationEn: "The teacher said the test wouldn't be hard.", translationMy: "ဆရာက စာမေးပွဲ မခက်ဘူးလို့ ပြောသွားတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-to-itte-imashita-s1", my: "အဖေက မနက်ဖြန် အလုပ် ပိတ်တယ်လို့ ပြောသွားတယ်။", en: "My father said he has the day off tomorrow.", answer: "父は明日休みだと言っていました。", highlight: "休みだと言っていました", alternatives: [], hints: [] },
      { id: "n4-g-to-itte-imashita-s2", my: "ဆရာ့ကို ဒီနေ့ မလာနိုင်ဘူးလို့ ပြောပြပေးပါ။", en: "Please tell the teacher I can't come today.", answer: "先生に今日は行けないと伝えてください。", highlight: "行けないと伝えてください", alternatives: [], hints: [] },
      { id: "n4-g-to-itte-imashita-s3", my: "ညီမလေးက ကိတ်မုန့် စားချင်တယ်လို့ ပြောတယ်။", en: "My younger sister said she wants to eat cake.", answer: "妹はケーキが食べたいと言っていました。", highlight: "食べたいと言っていました", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W5 D4 ---
  {
    id: "n4-g-ka-umekomi", level: "N4", week: 5, day: 4,
    pattern: "〜か（疑問詞の文を入れる）", formation: "疑問詞 + 普通形（な-adj・N：〜）+ か",
    meaningEn: "embedded question (what / where / when …)", meaningMy: "(မေးခွန်းကို ဝါကျထဲ ထည့်ခြင်း) ~လဲ ဆိုတာ",
    explanationEn: "To put a question with a question word inside a bigger sentence, end it with か: 駅はどこか教えてください (Please tell me where the station is); 何時に始まるかわかりません (I don't know what time it starts). Use the plain form; nouns and な-adjectives drop だ.",
    explanationMy: "မေးခွန်းစကားလုံး ပါတဲ့ မေးခွန်းကို ဝါကျကြီးထဲ ထည့်ချင်ရင် နောက်မှာ か ထည့်ပါ: 駅はどこか教えてください (ဘူတာ ဘယ်မှာလဲ ဆိုတာ ပြောပြပေးပါ)၊ 何時に始まるかわかりません (ဘယ်နှနာရီ စမလဲ မသိဘူး)။ ရိုးရိုးပုံစံ သုံးပြီး နာမ်နဲ့ な-နာမဝိသေသနမှာ だ ကို ဖြုတ်ပါ။",
    questions: [
      { id: "n4-g-ka-umekomi-q1", sentence: "会議が何時に始まる（　）、知っていますか。", options: ["の", "か", "と", "が"], answer: 1, full: "会議が何時に始まるか、知っていますか。", translationEn: "Do you know what time the meeting starts?", translationMy: "အစည်းအဝေး ဘယ်နှနာရီ စမလဲ သိလား။" },
      { id: "n4-g-ka-umekomi-q2", sentence: "犯人がだれ（　）、まだわかりません。", options: ["なか", "をか", "か", "にか"], answer: 2, full: "犯人がだれか、まだわかりません。", translationEn: "They still don't know who the culprit is.", translationMy: "တရားခံ ဘယ်သူလဲ မသိရသေးဘူး။" },
      { id: "n4-g-ka-umekomi-q3", sentence: "どこに財布を（　）か、思い出せません。", options: ["置いて", "置き", "置け", "置いた"], answer: 3, full: "どこに財布を置いたか、思い出せません。", translationEn: "I can't remember where I put my wallet.", translationMy: "ပိုက်ဆံအိတ်ကို ဘယ်မှာ ထားခဲ့လဲ ပြန်မမှတ်မိဘူး။" },
    ],
    sakubun: [
      { id: "n4-g-ka-umekomi-s1", my: "ဘူတာ ဘယ်မှာလဲ ဆိုတာ ပြောပြပေးပါ။", en: "Please tell me where the station is.", answer: "駅はどこか教えてください。", highlight: "どこか", alternatives: ["駅がどこにあるか教えてください。"], hints: [] },
      { id: "n4-g-ka-umekomi-s2", my: "ပါတီကို ဘယ်နှယောက် လာမလဲ မသိဘူး။", en: "I don't know how many people are coming to the party.", answer: "パーティーに何人来るかわかりません。", highlight: "何人来るか", alternatives: [], hints: [] },
      { id: "n4-g-ka-umekomi-s3", my: "ဘာ ဝယ်ရမလဲ စဉ်းစားနေတယ်။", en: "I'm thinking about what to buy.", answer: "何を買うか考えています。", highlight: "何を買うか", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W5 D4 ---
  {
    id: "n4-g-ka-dou-ka", level: "N4", week: 5, day: 4,
    pattern: "〜かどうか", formation: "普通形（な-adj・N：〜）+ かどうか",
    meaningEn: "whether (or not) ~", meaningMy: "~သလား မ~ဘူးလား ဆိုတာ",
    explanationEn: "For a yes/no question inside a sentence, add かどうか: 明日晴れるかどうかわかりません (I don't know whether it will be sunny tomorrow). Nouns and な-adjectives attach directly: 本当かどうか.",
    explanationMy: "ဟုတ်/မဟုတ် မေးခွန်းကို ဝါကျထဲ ထည့်ရင် かどうか ထည့်ပါ: 明日晴れるかどうかわかりません (မနက်ဖြန် နေသာမသာ မသိဘူး)။ နာမ်၊ な-နာမဝိသေသနကို တိုက်ရိုက် ဆက်ပါ: 本当かどうか (ဟုတ်မဟုတ်)။",
    questions: [
      { id: "n4-g-ka-dou-ka-q1", sentence: "パーティーに行ける（　）、まだわかりません。", options: ["どうか", "かどうか", "かどうかを", "のかど"], answer: 1, full: "パーティーに行けるかどうか、まだわかりません。", translationEn: "I don't know yet whether I can come to the party.", translationMy: "ပါတီကို လာနိုင်မလား မလာနိုင်ဘူးလား မသိသေးဘူး။" },
      { id: "n4-g-ka-dou-ka-q2", sentence: "その話が本当（　）、田中さんに聞いてみます。", options: ["だかどうか", "なかどうか", "かどうか", "でかどうか"], answer: 2, full: "その話が本当かどうか、田中さんに聞いてみます。", translationEn: "I'll ask Mr Tanaka whether that story is true.", translationMy: "အဲဒီ အကြောင်း ဟုတ်မဟုတ် တာနာကာစံကို မေးကြည့်မယ်။" },
      { id: "n4-g-ka-dou-ka-q3", sentence: "この服が似合うか（　）か、着てみないとわかりません。", options: ["なに", "いつ", "だれ", "どう"], answer: 3, full: "この服が似合うかどうか、着てみないとわかりません。", translationEn: "I won't know whether these clothes suit me until I try them on.", translationMy: "ဒီ အဝတ် ကိုက်မကိုက် ဝတ်မကြည့်ရင် မသိနိုင်ဘူး။" },
    ],
    sakubun: [
      { id: "n4-g-ka-dou-ka-s1", my: "မနက်ဖြန် နေသာမသာ မသိဘူး။", en: "I don't know whether it'll be sunny tomorrow.", answer: "明日晴れるかどうかわかりません。", highlight: "晴れるかどうか", alternatives: [], hints: [] },
      { id: "n4-g-ka-dou-ka-s2", my: "ဒီ အဖြေ မှန်မမှန် စစ်ကြည့်ပါ။", en: "Please check whether this answer is correct.", answer: "この答えが正しいかどうか調べてください。", highlight: "正しいかどうか", alternatives: [], hints: [{ ja: "調べる", reading: "しらべる" }] },
      { id: "n4-g-ka-dou-ka-s3", my: "သူ လာမလာ မေးကြည့်မယ်။", en: "I'll ask whether he's coming.", answer: "彼が来るかどうか聞いてみます。", highlight: "来るかどうか", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W5 D5 ---
  {
    id: "n4-g-to-iu", level: "N4", week: 5, day: 5,
    pattern: "〜という N", formation: "N1 + という + N2",
    meaningEn: "an N2 called N1", meaningMy: "N1 ဟု ခေါ်သော N2",
    explanationEn: "という introduces a name the listener may not know: 「さくら」という店 (a shop called Sakura). It's also used to ask what something is called: これは何という花ですか (What is this flower called?).",
    explanationMy: "という က နားထောင်သူ မသိလောက်တဲ့ နာမည်ကို မိတ်ဆက်တာပါ: 「さくら」という店 (\"ဆာကူရာ\" လို့ ခေါ်တဲ့ ဆိုင်)။ ဘာလို့ ခေါ်လဲ မေးရာမှာလည်း သုံးပါတယ်: これは何という花ですか (ဒါ ဘာပန်းလို့ ခေါ်လဲ)။",
    questions: [
      { id: "n4-g-to-iu-q1", sentence: "「タンタン」（　）店を知っていますか。", options: ["といって", "という", "とした", "となる"], answer: 1, full: "「タンタン」という店を知っていますか。", translationEn: "Do you know a shop called Tantan?", translationMy: "\"တန်တန်\" လို့ ခေါ်တဲ့ ဆိုင်ကို သိလား။" },
      { id: "n4-g-to-iu-q2", sentence: "これは何（　）花ですか。", options: ["とした", "となる", "という", "とある"], answer: 2, full: "これは何という花ですか。", translationEn: "What is this flower called?", translationMy: "ဒါ ဘာပန်းလို့ ခေါ်လဲ။" },
      { id: "n4-g-to-iu-q3", sentence: "私は「マウン」（　）者です。どうぞよろしく。", options: ["とした", "となる", "とある", "という"], answer: 3, full: "私は「マウン」という者です。どうぞよろしく。", translationEn: "My name is Maung. Pleased to meet you.", translationMy: "ကျွန်တော့်ကို \"မောင်\" လို့ ခေါ်ပါတယ်။ ခင်ခင်မင်မင် ဆက်ဆံပေးပါ။" },
    ],
    sakubun: [
      { id: "n4-g-to-iu-s1", my: "\"ယုမိ\" လို့ ခေါ်တဲ့ ဆိုင်မှာ ညစာ စားခဲ့တယ်။", en: "I had dinner at a restaurant called Yumi.", answer: "「ゆみ」という店で晩ご飯を食べました。", highlight: "という店", alternatives: [], hints: [] },
      { id: "n4-g-to-iu-s2", my: "ဒါ ဘာလို့ ခေါ်တဲ့ ဟင်းလဲ။", en: "What is this dish called?", answer: "これは何という料理ですか。", highlight: "何という", alternatives: [], hints: [] },
      { id: "n4-g-to-iu-s3", my: "မန္တလေး လို့ ခေါ်တဲ့ မြို့ကနေ လာခဲ့တာပါ။", en: "I come from a city called Mandalay.", answer: "マンダレーという町から来ました。", highlight: "という町", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W5 D6 ---
  {
    id: "n4-g-sugiru", level: "N4", week: 5, day: 6,
    pattern: "〜すぎる", formation: "V-ます形 ／ い-adj（〜い）／ な-adj + すぎる（いい → よすぎる、ない → なさすぎる）",
    meaningEn: "too ~; ~ too much", meaningMy: "လွန်ကဲစွာ ~သည်",
    explanationEn: "すぎる means too much: 食べすぎました (I ate too much); この問題は難しすぎます (This question is too hard). Drop ます or the final い and add すぎる. It usually has a negative feel.",
    explanationMy: "すぎる က 'လွန်လွန်းတယ်' ပါ: 食べすぎました (စားတာ များသွားတယ်)၊ この問題は難しすぎます (ဒီ ပုစ္ဆာက ခက်လွန်းတယ်)။ ます ဒါမှမဟုတ် နောက်ဆုံး い ကို ဖြုတ်ပြီး すぎる ထည့်ပါ။ များသောအားဖြင့် အဆိုးဘက် အဓိပ္ပာယ် ဆောင်ပါတယ်။",
    questions: [
      { id: "n4-g-sugiru-q1", sentence: "昨日の夜、お酒を（　）すぎて、頭が痛いです。", options: ["飲む", "飲み", "飲んで", "飲ん"], answer: 1, full: "昨日の夜、お酒を飲みすぎて、頭が痛いです。", translationEn: "I drank too much last night, and now I have a headache.", translationMy: "မနေ့ညက အရက် သောက်လွန်သွားလို့ ခေါင်းကိုက်နေတယ်။" },
      { id: "n4-g-sugiru-q2", sentence: "このかばんは（　）すぎて、買えません。", options: ["高い", "高く", "高", "高さ"], answer: 2, full: "このかばんは高すぎて、買えません。", translationEn: "This bag is too expensive for me to buy.", translationMy: "ဒီ အိတ်က ဈေးကြီးလွန်းလို့ မဝယ်နိုင်ဘူး။" },
      { id: "n4-g-sugiru-q3", sentence: "この部屋は（　）すぎて、勉強できません。", options: ["うるさく", "うるさな", "うるさい", "うるさ"], answer: 3, full: "この部屋はうるさすぎて、勉強できません。", translationEn: "This room is too noisy to study in.", translationMy: "ဒီ အခန်းက ဆူညံလွန်းလို့ စာ မကျက်နိုင်ဘူး။" },
    ],
    sakubun: [
      { id: "n4-g-sugiru-s1", my: "စားတာ များသွားတယ်။", en: "I ate too much.", answer: "食べすぎました。", highlight: "食べすぎました", alternatives: [], hints: [] },
      { id: "n4-g-sugiru-s2", my: "ဒီ ဖိနပ်က ကြီးလွန်းတယ်။", en: "These shoes are too big.", answer: "この靴は大きすぎます。", highlight: "大きすぎます", alternatives: [], hints: [] },
      { id: "n4-g-sugiru-s3", my: "အလုပ် လုပ်လွန်းရင် နေမကောင်း ဖြစ်မယ်နော်။", en: "If you work too much, you'll get ill.", answer: "働きすぎると、病気になりますよ。", highlight: "働きすぎる", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W6 D1 ---
  {
    id: "n4-g-ukemi", level: "N4", week: 6, day: 1,
    pattern: "受身（〜られる）", formation: "グループ1: 〜a + れる（書く→書かれる）／ グループ2: 〜られる（見る→見られる）／ する→される、来る→来られる；A は B に V-受身",
    meaningEn: "passive: be ~ed (by someone)", meaningMy: "~ခံရသည် (ပြုလုပ်ခံရခြင်း)",
    explanationEn: "The passive puts the person or thing the action happens to first, and marks the doer with に: 私は先生にほめられました (I was praised by the teacher). Group 1 verbs change the last sound to the a-row + れる (書く→書かれる), group 2 add られる (見る→見られる), and する/来る become される/来られる. When the doer is people in general, it's often left out: この本は世界中で読まれています.",
    explanationMy: "受身 က လုပ်ဆောင်ချက်ကို ခံရတဲ့သူ (ဒါမှမဟုတ် အရာ) ကို ရှေ့ထားပြီး လုပ်တဲ့သူကို に နဲ့ ပြတာပါ: 私は先生にほめられました (ကျွန်တော် ဆရာ့ဆီက ချီးကျူးခံရတယ်)။ グループ1 ကြိယာက နောက်ဆုံးအသံကို あ-တန်း ပြောင်းပြီး れる (書く→書かれる)၊ グループ2 က られる (見る→見られる)၊ する/来る က される/来られる ဖြစ်ပါတယ်။ လုပ်တဲ့သူက လူအများ ဆိုရင် မပြောဘဲ ချန်ထားလေ့ ရှိတယ်: この本は世界中で読まれています။",
    questions: [
      { id: "n4-g-ukemi-q1", sentence: "私は先生に（　）。", options: ["ほめました", "ほめられました", "ほめれました", "ほめらりました"], answer: 1, full: "私は先生にほめられました。", translationEn: "I was praised by the teacher.", translationMy: "ကျွန်တော် ဆရာ့ဆီက ချီးကျူးခံရတယ်။" },
      { id: "n4-g-ukemi-q2", sentence: "この寺は六百年前に（　）。", options: ["建てられました", "建たれました", "建てれられました", "建てらせました"], answer: 0, full: "この寺は六百年前に建てられました。", translationEn: "This temple was built six hundred years ago.", translationMy: "ဒီ ဘုရားကျောင်းကို လွန်ခဲ့တဲ့ နှစ်ခြောက်ရာက ဆောက်ခဲ့တာပါ။" },
      { id: "n4-g-ukemi-q3", sentence: "このアニメは世界中で（　）います。", options: ["見られて", "見らせて", "見れられて", "見かれて"], answer: 0, full: "このアニメは世界中で見られています。", translationEn: "This anime is watched all over the world.", translationMy: "ဒီ ကာတွန်းကို ကမ္ဘာအနှံ့မှာ ကြည့်ကြတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-ukemi-s1", my: "ဆရာက ကျွန်တော့်ကို ချီးကျူးခဲ့တယ်။ (ကျွန်တော့် ဘက်က 受身 နဲ့ ပြောပါ)", en: "I was praised by the teacher.", answer: "私は先生にほめられました。", highlight: "ほめられました", alternatives: ["先生にほめられました。"], hints: [] },
      { id: "n4-g-ukemi-s2", my: "ဒီ စာအုပ်ကို လူအများကြီး ဖတ်ကြတယ်။ (စာအုပ်ကို ရှေ့ထားပြီး ပြောပါ)", en: "This book is read by many people.", answer: "この本はたくさんの人に読まれています。", highlight: "読まれています", alternatives: ["この本は多くの人に読まれています。"], hints: [] },
      { id: "n4-g-ukemi-s3", my: "အမေက ကျွန်မကို မနက် ခြောက်နာရီမှာ နှိုးတယ်။ (ကျွန်မ ဘက်က 受身 နဲ့ ပြောပါ)", en: "I'm woken up by my mother at six in the morning.", answer: "私は母に朝六時に起こされます。", highlight: "起こされます", alternatives: ["私は朝六時に母に起こされます。", "母に朝六時に起こされます。"], hints: [{ ja: "起こす", reading: "おこす" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D1 ---
  {
    id: "n4-g-meiwaku-ukemi", level: "N4", week: 6, day: 1,
    pattern: "迷惑の受身", formation: "A は B に V-受身（自動詞も：雨に降られる）／ A は B に（A の）N を V-受身",
    meaningEn: "suffering passive: have something (unwelcome) happen to you", meaningMy: "(မလိုလားဘဲ) ခံလိုက်ရသည်",
    explanationEn: "Japanese often uses the passive when something someone did caused you trouble. Even intransitive verbs can do this: 雨に降られました (I got rained on), 赤ちゃんに泣かれて… (The baby cried and I…). When something of yours is affected, the thing keeps を and you are the subject: 弟にケーキを食べられました (My brother ate my cake — and I'm not happy).",
    explanationMy: "ဂျပန်လို တစ်ယောက်ယောက် လုပ်လိုက်တာကြောင့် ကိုယ် ဒုက္ခရောက်တဲ့အခါ 受身 ကို သုံးလေ့ ရှိတယ်။ 自動詞 (ကံမဲ့ ကြိယာ) တွေလည်း ရပါတယ်: 雨に降られました (မိုးမိသွားတယ်)၊ 赤ちゃんに泣かれて… (ကလေးက ငိုလို့…)။ ကိုယ့် ပစ္စည်းကို ထိခိုက်ရင် ပစ္စည်းက を နဲ့ ကျန်ပြီး ကိုယ်က ကတ္တားဖြစ်ပါတယ်: 弟にケーキを食べられました (ညီလေးက ကိတ်မုန့်ကို စားသွားလို့ ဝမ်းနည်းတယ်)။",
    questions: [
      { id: "n4-g-meiwaku-ukemi-q1", sentence: "電車の中で、知らない人に足を（　）。", options: ["踏みました", "踏まれました", "踏まらました", "踏めました"], answer: 1, full: "電車の中で、知らない人に足を踏まれました。", translationEn: "On the train, a stranger stepped on my foot.", translationMy: "ရထားပေါ်မှာ မသိတဲ့လူက ကျွန်တော့် ခြေထောက်ကို နင်းသွားတယ်။" },
      { id: "n4-g-meiwaku-ukemi-q2", sentence: "帰り道で雨に（　）、服がぬれてしまいました。", options: ["降って", "降られて", "降らせて", "降れて"], answer: 1, full: "帰り道で雨に降られて、服がぬれてしまいました。", translationEn: "I got caught in the rain on the way home and my clothes got wet.", translationMy: "အိမ်ပြန်လမ်းမှာ မိုးမိပြီး အဝတ်တွေ စိုသွားတယ်။" },
      { id: "n4-g-meiwaku-ukemi-q3", sentence: "弟に私のケーキを（　）、悲しかったです。", options: ["食べて", "食べられて", "食べらせて", "食べさられて"], answer: 1, full: "弟に私のケーキを食べられて、悲しかったです。", translationEn: "My little brother ate my cake, and I was sad.", translationMy: "ညီလေးက ကျွန်တော့် ကိတ်မုန့်ကို စားသွားလို့ ဝမ်းနည်းတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-meiwaku-ukemi-s1", my: "ခရီးသွားတုန်း မိုးမိသွားတယ်။ (受身 နဲ့)", en: "I got caught in the rain on my trip.", answer: "旅行中に雨に降られました。", highlight: "雨に降られました", alternatives: ["旅行のとき、雨に降られました。", "旅行中、雨に降られました。"], hints: [] },
      { id: "n4-g-meiwaku-ukemi-s2", my: "ဘေးခန်းက လူက တစ်ညလုံး ဆူညံနေလို့ အိပ်မပျော်ခဲ့ဘူး။ (受身 နဲ့)", en: "The person next door was noisy all night, so I couldn't sleep.", answer: "隣の人に一晩中騒がれて、眠れませんでした。", highlight: "騒がれて", alternatives: ["隣の人に一晩中騒がれて、寝られませんでした。"], hints: [{ ja: "騒ぐ", reading: "さわぐ" }, { ja: "一晩中", reading: "ひとばんじゅう" }] },
      { id: "n4-g-meiwaku-ukemi-s3", my: "ရထားပေါ်မှာ ပိုက်ဆံအိတ် အခိုးခံလိုက်ရတယ်။", en: "I had my wallet stolen on the train.", answer: "電車で財布を盗まれました。", highlight: "盗まれました", alternatives: ["電車の中で財布を盗まれました。"], hints: [{ ja: "盗む", reading: "ぬすむ" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D2 ---
  {
    id: "n4-g-shieki", level: "N4", week: 6, day: 2,
    pattern: "使役（〜させる）", formation: "グループ1: 〜a + せる（行く→行かせる）／ グループ2: 〜させる（食べる→食べさせる）／ する→させる、来る→来させる；人を V（自動詞）／ 人に N を V（他動詞）",
    meaningEn: "causative: make / let someone ~", meaningMy: "~စေသည်၊ ~ခိုင်းသည်၊ ~ခွင့်ပေးသည်",
    explanationEn: "The causative says someone makes or lets another person do something: 母は弟に野菜を食べさせました (Mum made my brother eat vegetables); 子どもを公園で遊ばせました (I let the children play in the park). Group 1: a-row + せる, group 2: させる, する→させる, 来る→来させる. With a verb that already has を, the person takes に; with a verb that doesn't, the person takes を.",
    explanationMy: "使役 က တစ်ယောက်က တခြားသူကို တစ်ခုခု လုပ်ခိုင်းတာ ဒါမှမဟုတ် လုပ်ခွင့်ပေးတာကို ပြောတာပါ: 母は弟に野菜を食べさせました (အမေက ညီလေးကို ဟင်းသီးဟင်းရွက် စားခိုင်းခဲ့တယ်)၊ 子どもを公園で遊ばせました (ကလေးတွေကို ပန်းခြံမှာ ကစားခွင့်ပေးခဲ့တယ်)။ グループ1: あ-တန်း + せる၊ グループ2: させる၊ する→させる၊ 来る→来させる။ を ပါပြီးသား ကြိယာဆိုရင် လူကို に နဲ့၊ を မပါတဲ့ ကြိယာဆိုရင် လူကို を နဲ့ ပြပါတယ်။",
    questions: [
      { id: "n4-g-shieki-q1", sentence: "母は弟に野菜を（　）。", options: ["食べました", "食べさせました", "食べらせました", "食べさせさせました"], answer: 1, full: "母は弟に野菜を食べさせました。", translationEn: "Mum made my little brother eat his vegetables.", translationMy: "အမေက ညီလေးကို ဟင်းသီးဟင်းရွက် စားခိုင်းခဲ့တယ်။" },
      { id: "n4-g-shieki-q2", sentence: "先生は遅れて来た学生を廊下に（　）。", options: ["立たせました", "立てさせました", "立たれました", "立ちせました"], answer: 0, full: "先生は遅れて来た学生を廊下に立たせました。", translationEn: "The teacher made the student who came late stand in the corridor.", translationMy: "ဆရာက နောက်ကျပြီး ရောက်လာတဲ့ ကျောင်းသားကို စင်္ကြံမှာ မတ်တပ်ရပ်ခိုင်းခဲ့တယ်။" },
      { id: "n4-g-shieki-q3", sentence: "部長は田中さんに会議の資料を（　）。", options: ["コピーさせました", "コピーしせました", "コピーさせりました", "コピーしられました"], answer: 0, full: "部長は田中さんに会議の資料をコピーさせました。", translationEn: "The manager had Tanaka copy the meeting documents.", translationMy: "ဌာနမှူးက တာနာကာစံကို အစည်းအဝေး စာရွက်တွေ မိတ္တူကူးခိုင်းခဲ့တယ်။" },
    ],
    sakubun: [
      { id: "n4-g-shieki-s1", my: "အမေက ညီလေးကို အခန်း သန့်ရှင်းရေး လုပ်ခိုင်းခဲ့တယ်။", en: "My mother made my little brother clean his room.", answer: "母は弟に部屋を掃除させました。", highlight: "掃除させました", alternatives: ["母は弟に部屋の掃除をさせました。"], hints: [] },
      { id: "n4-g-shieki-s2", my: "ဆရာက ကျောင်းသားတွေကို စာအုပ် ဖတ်ခိုင်းခဲ့တယ်။", en: "The teacher had the students read a book.", answer: "先生は学生に本を読ませました。", highlight: "読ませました", alternatives: ["先生は学生たちに本を読ませました。"], hints: [] },
      { id: "n4-g-shieki-s3", my: "ကလေးကို ပန်းခြံမှာ ကစားခွင့်ပေးခဲ့တယ်။", en: "I let my child play in the park.", answer: "子どもを公園で遊ばせました。", highlight: "遊ばせました", alternatives: ["子どもを公園で遊ばせてあげました。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W6 D2 ---
  {
    id: "n4-g-sasete-kudasai", level: "N4", week: 6, day: 2,
    pattern: "〜させてください", formation: "V-使役て形 + ください（帰る→帰らせてください、休む→休ませてください）",
    meaningEn: "please let me ~", meaningMy: "~ခွင့်ပြုပါ",
    explanationEn: "The causative て-form + ください politely asks permission to do something yourself: 今日は早く帰らせてください (Please let me go home early today). It sounds more humble than 〜てもいいですか, so it's common at work: 少し考えさせてください (Please let me think it over).",
    explanationMy: "使役 ရဲ့ て-ပုံစံ + ください က ကိုယ်တိုင် တစ်ခုခု လုပ်ခွင့် ယဉ်ယဉ်ကျေးကျေး တောင်းတာပါ: 今日は早く帰らせてください (ဒီနေ့ စောစော ပြန်ခွင့်ပြုပါ)။ 〜てもいいですか ထက် ပိုနှိမ့်ချတဲ့ လေသံ ဖြစ်လို့ အလုပ်မှာ အသုံးများတယ်: 少し考えさせてください (နည်းနည်း စဉ်းစားခွင့်ပေးပါ)။",
    questions: [
      { id: "n4-g-sasete-kudasai-q1", sentence: "すみません、頭が痛いので、今日は早く（　）ください。", options: ["帰って", "帰らせて", "帰られて", "帰させて"], answer: 1, full: "すみません、頭が痛いので、今日は早く帰らせてください。", translationEn: "Excuse me, I have a headache, so please let me go home early today.", translationMy: "တစ်ဆိတ်လောက်၊ ခေါင်းကိုက်နေလို့ ဒီနေ့ စောစော ပြန်ခွင့်ပြုပါ။" },
      { id: "n4-g-sasete-kudasai-q2", sentence: "その仕事、ぜひ私に（　）ください。私がやりたいんです。", options: ["やって", "やらせて", "やられて", "やりさせて"], answer: 1, full: "その仕事、ぜひ私にやらせてください。私がやりたいんです。", translationEn: "Please let me do that job. I want to do it.", translationMy: "အဲဒီ အလုပ်ကို ကျွန်တော့်ကို လုပ်ခွင့်ပေးပါ။ ကျွန်တော် လုပ်ချင်လို့ပါ။" },
      { id: "n4-g-sasete-kudasai-q3", sentence: "おいしそうですね。私にも少し（　）ください。", options: ["食べて", "食べさせて", "食べられて", "食べさせられて"], answer: 1, full: "おいしそうですね。私にも少し食べさせてください。", translationEn: "That looks delicious. Please let me have a little too.", translationMy: "စားလို့ကောင်းပုံရတယ်နော်။ ကျွန်တော့်ကိုလည်း နည်းနည်း စားခွင့်ပေးပါ။" },
    ],
    sakubun: [
      { id: "n4-g-sasete-kudasai-s1", my: "ဒီနေ့ စောစော ပြန်ခွင့်ပြုပါ။", en: "Please let me go home early today.", answer: "今日は早く帰らせてください。", highlight: "帰らせてください", alternatives: ["今日は早めに帰らせてください。"], hints: [] },
      { id: "n4-g-sasete-kudasai-s2", my: "နည်းနည်း စဉ်းစားခွင့်ပေးပါ။", en: "Please let me think about it a little.", answer: "少し考えさせてください。", highlight: "考えさせてください", alternatives: ["ちょっと考えさせてください。"], hints: [] },
      { id: "n4-g-sasete-kudasai-s3", my: "ကိုယ့်ကိုယ်ကို မိတ်ဆက်ခွင့်ပြုပါ။", en: "Please allow me to introduce myself.", answer: "自己紹介させてください。", highlight: "自己紹介させてください", alternatives: ["自己紹介をさせてください。"], hints: [{ ja: "自己紹介", reading: "じこしょうかい" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D3 ---
  {
    id: "n4-g-shieki-ukemi", level: "N4", week: 6, day: 3,
    pattern: "使役受身（〜させられる）", formation: "グループ1: 〜a + される（行く→行かされる。〜す の動詞は 話させられる）／ グループ2: 〜させられる（食べる→食べさせられる）／ する→させられる、来る→来させられる",
    meaningEn: "causative-passive: be made to ~ (against your will)", meaningMy: "(မလုပ်ချင်ဘဲ) လုပ်ခိုင်းခံရသည်",
    explanationEn: "Combining the causative and the passive says you were made to do something you didn't want to: 子どものとき、母に野菜を食べさせられました (As a child, my mother made me eat vegetables). The person who made you takes に. For group 1 verbs the short form 〜される is normal (行かされる, 待たされる), but verbs ending in す use させられる (話させられる).",
    explanationMy: "使役 နဲ့ 受身 ပေါင်းရင် မလုပ်ချင်ပေမဲ့ လုပ်ခိုင်းခံရတာကို ပြောတာပါ: 子どものとき、母に野菜を食べさせられました (ငယ်ငယ်တုန်းက အမေက ဟင်းသီးဟင်းရွက် စားခိုင်းလို့ စားခဲ့ရတယ်)။ ခိုင်းတဲ့သူကို に နဲ့ ပြပါတယ်။ グループ1 ကြိယာတွေမှာ အတို 〜される ကို များသောအားဖြင့် သုံးတယ် (行かされる၊ 待たされる)၊ ဒါပေမဲ့ す နဲ့ ဆုံးတဲ့ ကြိယာက させられる ပါ (話させられる)။",
    questions: [
      { id: "n4-g-shieki-ukemi-q1", sentence: "子どものとき、母に嫌いな野菜を（　）。", options: ["食べさせられました", "食べられさせました", "食べさせれました", "食べさらせました"], answer: 0, full: "子どものとき、母に嫌いな野菜を食べさせられました。", translationEn: "As a child, my mother made me eat vegetables I didn't like.", translationMy: "ငယ်ငယ်တုန်းက အမေက မကြိုက်တဲ့ ဟင်းသီးဟင်းရွက်တွေ စားခိုင်းလို့ စားခဲ့ရတယ်။" },
      { id: "n4-g-shieki-ukemi-q2", sentence: "昨日は部長に遅くまで（　）、とても疲れました。", options: ["働かされて", "働かさせれて", "働きされて", "働かせれて"], answer: 0, full: "昨日は部長に遅くまで働かされて、とても疲れました。", translationEn: "Yesterday the manager made me work late, and I was exhausted.", translationMy: "မနေ့က ဌာနမှူးက နောက်ကျတဲ့အထိ အလုပ်လုပ်ခိုင်းလို့ အရမ်း ပင်ပန်းတယ်။" },
      { id: "n4-g-shieki-ukemi-q3", sentence: "高校生のとき、毎日グラウンドを十周（　）。", options: ["走らされました", "走られさせました", "走りさせられました", "走らせれました"], answer: 0, full: "高校生のとき、毎日グラウンドを十周走らされました。", translationEn: "At high school, I was made to run ten laps of the field every day.", translationMy: "အထက်တန်း ကျောင်းသားတုန်းက နေ့တိုင်း ကွင်းကို ဆယ်ပတ် ပြေးခိုင်းခံရတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-shieki-ukemi-s1", my: "ဆရာက အတန်းရှေ့မှာ သီချင်းဆိုခိုင်းလို့ ဆိုခဲ့ရတယ်။ (ကျွန်တော့် ဘက်က 使役受身 နဲ့ ပြောပါ)", en: "I was made to sing in front of the class by the teacher.", answer: "私は先生にクラスの前で歌を歌わされました。", highlight: "歌わされました", alternatives: ["先生にクラスの前で歌を歌わされました。", "私は先生にクラスの前で歌を歌わせられました。"], hints: [] },
      { id: "n4-g-shieki-ukemi-s2", my: "ကုမ္ပဏီမှာ ညဆယ်နာရီထိ အလုပ်လုပ်ခိုင်းခံရတယ်။", en: "At the company I was made to work until ten at night.", answer: "会社で夜十時まで働かされました。", highlight: "働かされました", alternatives: ["会社で夜の十時まで働かされました。"], hints: [] },
      { id: "n4-g-shieki-ukemi-s3", my: "ငယ်ငယ်တုန်းက အမေက နေ့တိုင်း စာကျက်ခိုင်းလို့ ကျက်ခဲ့ရတယ်။ (ကျွန်မ ဘက်က ပြောပါ)", en: "As a child, I was made to study every day by my mother.", answer: "子どものとき、母に毎日勉強させられました。", highlight: "勉強させられました", alternatives: ["子どものころ、母に毎日勉強させられました。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W6 D3 ---
  {
    id: "n4-g-yasui-nikui", level: "N4", week: 6, day: 3,
    pattern: "〜やすい／〜にくい", formation: "V-ます形 + やすい／にくい（い-adjective のように活用：やすくて、にくかった）",
    meaningEn: "easy to ~ / hard to ~", meaningMy: "~ရလွယ်သော／~ရခက်သော",
    explanationEn: "Add やすい or にくい to a verb stem to say something is easy or hard to do: この本は読みやすいです (This book is easy to read); この薬は飲みにくいです (This medicine is hard to take). The result works like an い-adjective: 読みやすくて, わかりにくかった.",
    explanationMy: "ကြိယာ stem နောက်မှာ やすい ဒါမှမဟုတ် にくい တွဲရင် လုပ်ရလွယ်တာ၊ ခက်တာကို ပြောတာပါ: この本は読みやすいです (ဒီ စာအုပ်က ဖတ်ရလွယ်တယ်)၊ この薬は飲みにくいです (ဒီ ဆေးက သောက်ရခက်တယ်)။ い-နာမဝိသေသန လို ပြောင်းပါတယ်: 読みやすくて၊ わかりにくかった။",
    questions: [
      { id: "n4-g-yasui-nikui-q1", sentence: "このペンは書き（　）、とても便利です。", options: ["やすくて", "にくくて", "やすいで", "やすいて"], answer: 0, full: "このペンは書きやすくて、とても便利です。", translationEn: "This pen is easy to write with and very handy.", translationMy: "ဒီ ဘောပင်က ရေးရလွယ်ပြီး အရမ်း အသုံးဝင်တယ်။" },
      { id: "n4-g-yasui-nikui-q2", sentence: "先生の字は小さくて、読み（　）です。", options: ["やすい", "にくい", "やすく", "にくく"], answer: 1, full: "先生の字は小さくて、読みにくいです。", translationEn: "The teacher's handwriting is small and hard to read.", translationMy: "ဆရာ့ လက်ရေးက သေးလို့ ဖတ်ရခက်တယ်။" },
      { id: "n4-g-yasui-nikui-q3", sentence: "この靴は軽くて、（　）やすいです。", options: ["歩く", "歩き", "歩いて", "歩か"], answer: 1, full: "この靴は軽くて、歩きやすいです。", translationEn: "These shoes are light and easy to walk in.", translationMy: "ဒီ ဖိနပ်က ပေါ့ပြီး လမ်းလျှောက်ရ လွယ်တယ်။" },
    ],
    sakubun: [
      { id: "n4-g-yasui-nikui-s1", my: "ဒီ ဆရာရဲ့ ရှင်းပြချက်က နားလည်ရလွယ်တယ်။", en: "This teacher's explanations are easy to understand.", answer: "この先生の説明はわかりやすいです。", highlight: "わかりやすい", alternatives: ["この先生の説明は分かりやすいです。"], hints: [] },
      { id: "n4-g-yasui-nikui-s2", my: "ဒီ ဆေးက သောက်ရခက်တယ်။", en: "This medicine is hard to take.", answer: "この薬は飲みにくいです。", highlight: "飲みにくい", alternatives: [], hints: [] },
      { id: "n4-g-yasui-nikui-s3", my: "ဒီ ဖိနပ်က စီးပြီး လမ်းလျှောက်ရလွယ်တယ်။", en: "These shoes are easy to walk in.", answer: "この靴は歩きやすいです。", highlight: "歩きやすい", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W6 D4 ---
  {
    id: "n4-g-kata", level: "N4", week: 6, day: 4,
    pattern: "〜方（かた）", formation: "V-ます形 + 方（使う→使い方）；N を V → N の V-方（漢字を読む → 漢字の読み方）",
    meaningEn: "how to ~; the way of ~ing", meaningMy: "~ပုံ၊ ~နည်း",
    explanationEn: "A verb stem + 方 makes a noun meaning 'the way of doing': 使い方 (how to use), 行き方 (how to get there). It's a noun, so the object takes の, not を: 漢字の読み方 (how to read the kanji).",
    explanationMy: "ကြိယာ stem + 方 က 'လုပ်ပုံ၊ လုပ်နည်း' ဆိုတဲ့ နာမ် ဖြစ်သွားတာပါ: 使い方 (သုံးနည်း)၊ 行き方 (သွားရမယ့်လမ်း)။ နာမ် ဖြစ်လို့ ကံပုဒ်က を မဟုတ်ဘဲ の ကို သုံးပါတယ်: 漢字の読み方 (ခန်းဂျီး ဖတ်နည်း)။",
    questions: [
      { id: "n4-g-kata-q1", sentence: "すみません、この機械の（　）を教えてください。", options: ["使い方", "使う方", "使って方", "使った方"], answer: 0, full: "すみません、この機械の使い方を教えてください。", translationEn: "Excuse me, please tell me how to use this machine.", translationMy: "တစ်ဆိတ်လောက်၊ ဒီ စက်ကို သုံးနည်း သင်ပေးပါ။" },
      { id: "n4-g-kata-q2", sentence: "駅への（　）がわかりません。", options: ["行き方", "行く方", "行った方", "行って方"], answer: 0, full: "駅への行き方がわかりません。", translationEn: "I don't know how to get to the station.", translationMy: "ဘူတာကို သွားရမယ့်လမ်း မသိဘူး။" },
      { id: "n4-g-kata-q3", sentence: "この漢字（　）読み方を教えてください。", options: ["の", "を", "が", "に"], answer: 0, full: "この漢字の読み方を教えてください。", translationEn: "Please tell me how to read this kanji.", translationMy: "ဒီ ခန်းဂျီးကို ဖတ်နည်း ပြောပြပါ။" },
    ],
    sakubun: [
      { id: "n4-g-kata-s1", my: "ဒီ ဖုန်း သုံးနည်းကို သင်ပေးပါ။", en: "Please teach me how to use this phone.", answer: "この電話の使い方を教えてください。", highlight: "使い方", alternatives: ["このスマホの使い方を教えてください。", "この携帯の使い方を教えてください。"], hints: [] },
      { id: "n4-g-kata-s2", my: "ဘဏ်ကို သွားရမယ့်လမ်း မသိဘူး။", en: "I don't know how to get to the bank.", answer: "銀行への行き方がわかりません。", highlight: "行き方", alternatives: ["銀行への行き方が分かりません。", "銀行の行き方がわかりません。"], hints: [] },
      { id: "n4-g-kata-s3", my: "အဘွားဆီက မုန့်ဟင်းခါး ချက်နည်းကို သင်ခဲ့တယ်။", en: "I learned how to make mohinga from my grandmother.", answer: "祖母にモヒンガーの作り方を習いました。", highlight: "作り方", alternatives: ["祖母からモヒンガーの作り方を習いました。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W6 D4 ---
  {
    id: "n4-g-ku-naru", level: "N4", week: 6, day: 4,
    pattern: "〜く／〜になる", formation: "い-adj（〜い → 〜く）+ なる（いい → よくなる）／ な-adj・N + に + なる",
    meaningEn: "to become ~", meaningMy: "~လာသည်၊ ~ဖြစ်လာသည်",
    explanationEn: "なる means 'become'. い-adjectives change い to く: 寒くなりました (It's got cold); いい becomes よくなる. な-adjectives and nouns take に: 静かになりました (It's gone quiet), 医者になりたいです (I want to become a doctor).",
    explanationMy: "なる က 'ဖြစ်လာသည်' ပါ။ い-နာမဝိသေသနက い ကို く ပြောင်းတယ်: 寒くなりました (အေးလာပြီ)၊ いい က よくなる ဖြစ်ပါတယ်။ な-နာမဝိသေသနနဲ့ နာမ်က に တွဲတယ်: 静かになりました (တိတ်ဆိတ်သွားပြီ)၊ 医者になりたいです (ဆရာဝန် ဖြစ်ချင်တယ်)။",
    questions: [
      { id: "n4-g-ku-naru-q1", sentence: "夏になって、だんだん（　）なりました。", options: ["暑く", "暑い", "暑に", "暑"], answer: 0, full: "夏になって、だんだん暑くなりました。", translationEn: "Summer has come, and it's gradually got hot.", translationMy: "နွေရာသီ ရောက်လာပြီး တဖြည်းဖြည်း ပူလာတယ်။" },
      { id: "n4-g-ku-naru-q2", sentence: "薬を飲んで、体の具合が（　）なりました。", options: ["よく", "いく", "いいく", "よい"], answer: 0, full: "薬を飲んで、体の具合がよくなりました。", translationEn: "I took the medicine and I feel better.", translationMy: "ဆေးသောက်ပြီး နေကောင်းလာတယ်။" },
      { id: "n4-g-ku-naru-q3", sentence: "駅ができて、この町はとても（　）なりました。", options: ["便利に", "便利く", "便利", "便利な"], answer: 0, full: "駅ができて、この町はとても便利になりました。", translationEn: "A station was built, and this town has become very convenient.", translationMy: "ဘူတာ ဆောက်ပြီးတော့ ဒီ မြို့က အရမ်း အဆင်ပြေလာတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-ku-naru-s1", my: "ဈေးနှုန်းတွေ ဈေးကြီးလာပြီ။", en: "Prices have gone up.", answer: "値段が高くなりました。", highlight: "高くなりました", alternatives: ["物の値段が高くなりました。"], hints: [{ ja: "値段", reading: "ねだん" }] },
      { id: "n4-g-ku-naru-s2", my: "ဒီ မြို့က တိတ်ဆိတ်သွားပြီ။", en: "This town has become quiet.", answer: "この町は静かになりました。", highlight: "静かになりました", alternatives: [], hints: [] },
      { id: "n4-g-ku-naru-s3", my: "ကျွန်တော် ဆရာဝန် ဖြစ်ချင်တယ်။", en: "I want to become a doctor.", answer: "私は医者になりたいです。", highlight: "医者になりたい", alternatives: ["医者になりたいです。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W6 D5 ---
  {
    id: "n4-g-dake-shika", level: "N4", week: 6, day: 5,
    pattern: "〜だけ／〜しか〜ない", formation: "N（数量）+ だけ（肯定でも否定でも）／ N（数量）+ しか + V-ない（否定だけ）",
    meaningEn: "only ~ (だけ neutral; しか…ない 'no more than')", meaningMy: "~သာ၊ ~ပဲ",
    explanationEn: "だけ simply means 'only': 一杯だけ飲みました (I only drank one cup). しか also means 'only', but it always goes with a negative verb and stresses that it's not enough: 千円しかありません (I've only got 1,000 yen). Don't use しか with a positive verb.",
    explanationMy: "だけ က ရိုးရိုး 'ပဲ၊ သာ' ပါ: 一杯だけ飲みました (တစ်ခွက်ပဲ သောက်ခဲ့တယ်)။ しか လည်း 'ပဲ' ဆိုပေမဲ့ အမြဲ ငြင်းဆိုတဲ့ ကြိယာ (〜ない) နဲ့ တွဲပြီး 'မလုံလောက်ဘူး' ဆိုတဲ့ ခံစားချက် ပါတယ်: 千円しかありません (တစ်ထောင်ယန်းပဲ ရှိတော့တယ်)။ しか ကို အဟုတ် ကြိယာနဲ့ မတွဲရပါဘူး။",
    questions: [
      { id: "n4-g-dake-shika-q1", sentence: "財布に百円（　）ありません。", options: ["しか", "で", "を", "まで"], answer: 0, full: "財布に百円しかありません。", translationEn: "I've only got 100 yen in my wallet.", translationMy: "ပိုက်ဆံအိတ်ထဲမှာ တစ်ရာယန်းပဲ ရှိတယ်။" },
      { id: "n4-g-dake-shika-q2", sentence: "クラスで漢字が全部書けるのは私（　）です。", options: ["だけ", "しか", "も", "に"], answer: 0, full: "クラスで漢字が全部書けるのは私だけです。", translationEn: "I'm the only one in the class who can write all the kanji.", translationMy: "အတန်းထဲမှာ ခန်းဂျီး အကုန် ရေးနိုင်တာ ကျွန်တော် တစ်ယောက်ပဲ။" },
      { id: "n4-g-dake-shika-q3", sentence: "冷蔵庫には卵が二つ（　）入っていません。", options: ["しか", "まで", "が", "を"], answer: 0, full: "冷蔵庫には卵が二つしか入っていません。", translationEn: "There are only two eggs in the fridge.", translationMy: "ရေခဲသေတ္တာထဲမှာ ကြက်ဥ နှစ်လုံးပဲ ရှိတယ်။" },
    ],
    sakubun: [
      { id: "n4-g-dake-shika-s1", my: "ပိုက်ဆံ တစ်ထောင်ယန်းပဲ ရှိတော့တယ်။ (しか နဲ့)", en: "I only have 1,000 yen left.", answer: "千円しかありません。", highlight: "千円しか", alternatives: ["もう千円しかありません。", "お金が千円しかありません。", "お金は千円しかありません。"], hints: [] },
      { id: "n4-g-dake-shika-s2", my: "ဒီနေ့ ကော်ဖီ တစ်ခွက်ပဲ သောက်ခဲ့တယ်။ (だけ နဲ့)", en: "Today I only drank one cup of coffee.", answer: "今日はコーヒーを一杯だけ飲みました。", highlight: "一杯だけ", alternatives: [], hints: [{ ja: "一杯", reading: "いっぱい" }] },
      { id: "n4-g-dake-shika-s3", my: "အတန်းကို ကျောင်းသား ငါးယောက်ပဲ လာခဲ့တယ်။ (しか နဲ့)", en: "Only five students came to class.", answer: "クラスには学生が五人しか来ませんでした。", highlight: "五人しか", alternatives: ["授業には学生が五人しか来ませんでした。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W6 D6 ---
  {
    id: "n4-g-no-wa-no-ga", level: "N4", week: 6, day: 6,
    pattern: "〜のは〜だ／〜のが好き", formation: "普通形 + のは ～ だ（強調）／ V-辞書形 + のが 好き・嫌い・上手・下手",
    meaningEn: "it's ~ that…; (I) like ~ing", meaningMy: "~တာက ~ဖြစ်သည်၊ ~ရတာကို နှစ်သက်သည်",
    explanationEn: "の turns a verb phrase into a noun. With のは…だ you put the part you want to stress at the end: 私が生まれたのはヤンゴンです (It was in Yangon that I was born). With 好き, 嫌い, 上手 and 下手 the verb phrase takes のが: 妹は歌うのが好きです (My sister likes singing).",
    explanationMy: "の က ကြိယာ အပိုင်းကို နာမ် ဖြစ်အောင် ပြောင်းပေးတာပါ။ のは…だ နဲ့ အလေးပေးချင်တဲ့ အပိုင်းကို နောက်ဆုံးမှာ ထားတယ်: 私が生まれたのはヤンゴンです (ကျွန်တော် မွေးတာက ရန်ကုန်မှာပါ)။ 好き၊ 嫌い၊ 上手၊ 下手 နဲ့ဆိုရင် ကြိယာ အပိုင်းက のが ယူတယ်: 妹は歌うのが好きです (ညီမက သီချင်းဆိုရတာ ကြိုက်တယ်)။",
    questions: [
      { id: "n4-g-no-wa-no-ga-q1", sentence: "私は料理を（　）好きです。", options: ["作るのが", "作るが", "作りのが", "作ったのを"], answer: 0, full: "私は料理を作るのが好きです。", translationEn: "I like cooking.", translationMy: "ကျွန်တော် ဟင်းချက်ရတာ ကြိုက်တယ်။" },
      { id: "n4-g-no-wa-no-ga-q2", sentence: "私が日本に来た（　）、三年前です。", options: ["のは", "ので", "のを", "のに"], answer: 0, full: "私が日本に来たのは、三年前です。", translationEn: "It was three years ago that I came to Japan.", translationMy: "ကျွန်တော် ဂျပန်ကို ရောက်လာတာ လွန်ခဲ့တဲ့ သုံးနှစ်ကပါ။" },
      { id: "n4-g-no-wa-no-ga-q3", sentence: "弟は絵を（　）が上手です。", options: ["かくの", "かく", "かくと", "かいて"], answer: 0, full: "弟は絵をかくのが上手です。", translationEn: "My little brother is good at drawing.", translationMy: "ညီလေးက ပုံဆွဲတာ တော်တယ်။" },
    ],
    sakubun: [
      { id: "n4-g-no-wa-no-ga-s1", my: "ကျွန်တော် မွေးတာက ရန်ကုန်မှာပါ။ (のは နဲ့)", en: "It was in Yangon that I was born.", answer: "私が生まれたのはヤンゴンです。", highlight: "生まれたのは", alternatives: ["生まれたのはヤンゴンです。"], hints: [] },
      { id: "n4-g-no-wa-no-ga-s2", my: "ညီမက သီချင်းဆိုရတာ ကြိုက်တယ်။", en: "My younger sister likes singing.", answer: "妹は歌を歌うのが好きです。", highlight: "歌うのが好き", alternatives: ["妹は歌うのが好きです。"], hints: [] },
      { id: "n4-g-no-wa-no-ga-s3", my: "မနက်စောစော ထရတာ မကြိုက်ဘူး။ (ရင်းရင်းနှီးနှီး)", en: "I don't like getting up early. (casual)", answer: "朝早く起きるのが好きじゃない。", highlight: "起きるのが", alternatives: ["朝早く起きるのは好きじゃない。", "朝早く起きるのが嫌い。", "朝早く起きるのは嫌い。"], hints: [] },
    ],
  },
];
