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
];
