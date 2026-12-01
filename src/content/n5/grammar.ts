// N5 grammar (Memori's own plan: docs/n5-syllabus-map.md), days 1–6; day 7
// is review. Original sentences. Burmese text is a draft until reviewed by a
// native speaker.

import type { GrammarPattern } from "../types";

export const N5_GRAMMAR: GrammarPattern[] = [
  // ------------------------------------------------------------ W1 D1 ---
  {
    id: "n5-g-wa-desu", level: "N5", week: 1, day: 1,
    pattern: "N は N です", formation: "N1 は N2 です／じゃありません／ですか",
    meaningEn: "N1 is N2 (polite)", meaningMy: "N1 သည် N2 ဖြစ်သည်",
    explanationEn: "The basic polite sentence. は (read わ) marks the topic and です closes the sentence politely. The negative is じゃありません (ではありません in writing), and adding か makes a question.",
    explanationMy: "ယဉ်ယဉ်ကျေးကျေး ပြောတဲ့ အခြေခံဝါကျပါ။ は (အသံထွက် わ) က ပြောမယ့်အကြောင်းအရာ (topic) ကို ပြပြီး です နဲ့ ယဉ်ကျေးစွာ အဆုံးသတ်ပါတယ်။ အငြင်းဆိုရင် じゃありません (စာရေးရင် ではありません)၊ နောက်မှာ か ထည့်ရင် မေးခွန်း ဖြစ်ပါတယ်။",
    questions: [
      { id: "n5-g-wa-desu-q1", sentence: "私（　）マウンです。", options: ["は", "を", "に", "で"], answer: 0, full: "私はマウンです。", translationEn: "I'm Maung.", translationMy: "ကျွန်တော် မောင် ပါ။" },
      { id: "n5-g-wa-desu-q2", sentence: "「キンさんはエンジニアです（　）。」「はい、そうです。」", options: ["か", "を", "に", "が"], answer: 0, full: "「キンさんはエンジニアですか。」「はい、そうです。」", translationEn: "\"Is Khin an engineer?\" \"Yes, she is.\"", translationMy: "\"ခင်က အင်ဂျင်နီယာလား။\" \"ဟုတ်ကဲ့၊ ဟုတ်ပါတယ်။\"" },
      { id: "n5-g-wa-desu-q3", sentence: "「あなたは先生ですか。」「いいえ、先生（　）。」", options: ["です", "でした", "じゃありません", "ですか"], answer: 2, full: "「あなたは先生ですか。」「いいえ、先生じゃありません。」", translationEn: "\"Are you a teacher?\" \"No, I'm not a teacher.\"", translationMy: "\"ခင်ဗျားက ဆရာလား။\" \"ဟင့်အင်း၊ ဆရာ မဟုတ်ပါဘူး။\"" },
    ],
    sakubun: [
      { id: "n5-g-wa-desu-s1", my: "ကျွန်တော် ကျောင်းသားပါ။", en: "I'm a student.", answer: "私は学生です。", highlight: "は学生です", alternatives: ["わたしは学生です。"], hints: [{ ja: "学生", reading: "がくせい" }] },
      { id: "n5-g-wa-desu-s2", my: "ကျွန်မ ဆရာမ မဟုတ်ပါဘူး။", en: "I'm not a teacher.", answer: "私は先生じゃありません。", highlight: "じゃありません", alternatives: ["私は先生ではありません。"], hints: [{ ja: "先生", reading: "せんせい" }] },
      { id: "n5-g-wa-desu-s3", my: "အောင်က ဆရာဝန်လား။", en: "Is Aung a doctor?", answer: "アウンさんは医者ですか。", highlight: "医者ですか", alternatives: ["アウンさんはお医者さんですか。"], hints: [{ ja: "医者", reading: "いしゃ" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D2 ---
  {
    id: "n5-g-kore-sore-are", level: "N5", week: 1, day: 2,
    pattern: "これ／それ／あれ・この N", formation: "これ・それ・あれ + は ／ この・その・あの + N",
    meaningEn: "this / that / that over there", meaningMy: "ဤအရာ / ထိုအရာ / ဟိုအရာ",
    explanationEn: "これ is near the speaker, それ near the listener, あれ away from both. They stand alone (これは本です). Before a noun use この・その・あの (この本). どれ／どの ask which one.",
    explanationMy: "これ = ပြောသူနားက ပစ္စည်း၊ それ = နားထောင်သူနားက ပစ္စည်း၊ あれ = နှစ်ယောက်လုံးနဲ့ ဝေးတဲ့ ပစ္စည်းပါ။ သူတို့ချည်း သုံးပါတယ် (これは本です = ဒါ စာအုပ်ပါ)။ နာမ်ရှေ့မှာဆိုရင် この・その・あの ကို သုံးပါ (この本 = ဒီစာအုပ်)။ どれ／どの က 'ဘယ်ဟာလဲ' လို့ မေးတာပါ။",
    questions: [
      { id: "n5-g-kore-sore-are-q1", sentence: "（　）は私の傘です。", options: ["これ", "この", "ここ", "こんな"], answer: 0, full: "これは私の傘です。", translationEn: "This is my umbrella.", translationMy: "ဒါ ကျွန်တော့် ထီးပါ။" },
      { id: "n5-g-kore-sore-are-q2", sentence: "（　）本はだれのですか。", options: ["それ", "その", "そこ", "それは"], answer: 1, full: "その本はだれのですか。", translationEn: "Whose is that book?", translationMy: "အဲဒီ စာအုပ်က ဘယ်သူ့ဟာလဲ။" },
      { id: "n5-g-kore-sore-are-q3", sentence: "「（　）が山田さんのかばんですか。」「あれです。」", options: ["どこ", "どの", "どれ", "だれ"], answer: 2, full: "「どれが山田さんのかばんですか。」「あれです。」", translationEn: "\"Which one is Mr Yamada's bag?\" \"That one over there.\"", translationMy: "\"ဘယ်ဟာက ယာမာဒါစံရဲ့ အိတ်လဲ။\" \"ဟိုဟာပါ။\"" },
    ],
    sakubun: [
      { id: "n5-g-kore-sore-are-s1", my: "ဒါ ဂျပန်စာ စာအုပ်ပါ။", en: "This is a Japanese book.", answer: "これは日本語の本です。", highlight: "これは", alternatives: [], hints: [{ ja: "日本語", reading: "にほんご" }] },
      { id: "n5-g-kore-sore-are-s2", my: "အဲဒီ နာရီက ဘယ်သူ့ဟာလဲ။", en: "Whose is that watch?", answer: "その時計はだれのですか。", highlight: "その時計", alternatives: ["その時計はだれの時計ですか。"], hints: [{ ja: "時計", reading: "とけい" }] },
      { id: "n5-g-kore-sore-are-s3", my: "ဟိုက လူက တာနာကာ ဆရာပါ။", en: "That person over there is Mr Tanaka, the teacher.", answer: "あの人は田中先生です。", highlight: "あの人", alternatives: ["あの方は田中先生です。"], hints: [{ ja: "田中", reading: "たなか" }, { ja: "先生", reading: "せんせい" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D3 ---
  {
    id: "n5-g-kara-made", level: "N5", week: 1, day: 3,
    pattern: "〜から〜まで", formation: "N（時間・場所）+ から ／ N + まで",
    meaningEn: "from ~ to/until ~", meaningMy: "~မှ ~အထိ",
    explanationEn: "から marks the starting point and まで the end point, in time (九時から五時まで) or in place (家から駅まで). Each can also be used on its own.",
    explanationMy: "から က စမှတ်၊ まで က ဆုံးမှတ်ကို ပြပါတယ်။ အချိန်အတွက်ရော (九時から五時まで = ကိုးနာရီကနေ ငါးနာရီအထိ) နေရာအတွက်ရော (家から駅まで = အိမ်ကနေ ဘူတာအထိ) သုံးပါတယ်။ တစ်ခုချင်း သီးသန့်လည်း သုံးလို့ရပါတယ်။",
    questions: [
      { id: "n5-g-kara-made-q1", sentence: "銀行は九時（　）三時までです。", options: ["まで", "から", "に", "で"], answer: 1, full: "銀行は九時から三時までです。", translationEn: "The bank is open from nine to three.", translationMy: "ဘဏ်က ကိုးနာရီကနေ သုံးနာရီအထိ ဖွင့်တယ်။" },
      { id: "n5-g-kara-made-q2", sentence: "毎日、朝八時から夜七時（　）働きます。", options: ["から", "まで", "に", "と"], answer: 1, full: "毎日、朝八時から夜七時まで働きます。", translationEn: "Every day I work from eight in the morning until seven at night.", translationMy: "နေ့တိုင်း မနက် ရှစ်နာရီကနေ ည ခုနစ်နာရီအထိ အလုပ်လုပ်တယ်။" },
      { id: "n5-g-kara-made-q3", sentence: "家（　）駅まで、自転車で十分です。", options: ["から", "まで", "へ", "を"], answer: 0, full: "家から駅まで、自転車で十分です。", translationEn: "From home to the station is ten minutes by bike.", translationMy: "အိမ်ကနေ ဘူတာအထိ စက်ဘီးနဲ့ ဆယ်မိနစ်ပါ။" },
    ],
    sakubun: [
      { id: "n5-g-kara-made-s1", my: "အတန်းက ကိုးနာရီကနေ တစ်နာရီအထိပါ။", en: "Class is from nine to one.", answer: "授業は九時から一時までです。", highlight: "九時から一時まで", alternatives: ["クラスは九時から一時までです。"], hints: [{ ja: "授業", reading: "じゅぎょう" }] },
      { id: "n5-g-kara-made-s2", my: "ရန်ကုန်ကနေ မန္တလေးအထိ ဘတ်စ်ကားနဲ့ သွားတယ်။", en: "I go from Yangon to Mandalay by bus.", answer: "ヤンゴンからマンダレーまでバスで行きます。", highlight: "ヤンゴンからマンダレーまで", alternatives: ["ヤンゴンからマンダレーまで、バスで行きます。"], hints: [] },
      { id: "n5-g-kara-made-s3", my: "ပိတ်ရက်က တနင်္လာနေ့ကနေ ဗုဒ္ဓဟူးနေ့အထိပါ။", en: "The holiday is from Monday to Wednesday.", answer: "休みは月曜日から水曜日までです。", highlight: "月曜日から水曜日まで", alternatives: [], hints: [{ ja: "月曜日", reading: "げつようび" }, { ja: "水曜日", reading: "すいようび" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D4 ---
  {
    id: "n5-g-masu", level: "N5", week: 1, day: 4,
    pattern: "〜ます／〜ません／〜ました／〜ませんでした", formation: "V-ます形：〜ます（今・これから）／〜ません／〜ました（過去）／〜ませんでした",
    meaningEn: "polite verb endings: do / don't / did / didn't", meaningMy: "(ယဉ်ကျေးစွာ) ~သည် / မ~ / ~ခဲ့သည် / မ~ခဲ့",
    explanationEn: "Polite verbs change their ending for tense and negation: 食べます (eat, will eat), 食べません (don't eat), 食べました (ate), 食べませんでした (didn't eat). Time words such as 昨日 (yesterday) or 毎日 (every day) tell you which form to use.",
    explanationMy: "ယဉ်ကျေးတဲ့ ကြိယာတွေက အချိန်နဲ့ အငြင်းအလိုက် အဆုံးသတ် ပြောင်းပါတယ်။ 食べます = စားတယ်/စားမယ်၊ 食べません = မစားဘူး၊ 食べました = စားခဲ့တယ်၊ 食べませんでした = မစားခဲ့ဘူး။ 昨日 (မနေ့က)၊ 毎日 (နေ့တိုင်း) လို အချိန်ပြစကားတွေကို ကြည့်ပြီး ရွေးပါ။",
    questions: [
      { id: "n5-g-masu-q1", sentence: "昨日、図書館で本を（　）。", options: ["読みます", "読みました", "読みません", "読んで"], answer: 1, full: "昨日、図書館で本を読みました。", translationEn: "Yesterday I read a book at the library.", translationMy: "မနေ့က စာကြည့်တိုက်မှာ စာအုပ် ဖတ်ခဲ့တယ်။" },
      { id: "n5-g-masu-q2", sentence: "「お茶を飲みますか。」「いいえ、（　）。」", options: ["飲みます", "飲みました", "飲みません", "飲みませんでした"], answer: 2, full: "「お茶を飲みますか。」「いいえ、飲みません。」", translationEn: "\"Do you drink tea?\" \"No, I don't.\"", translationMy: "\"လက်ဖက်ရည် သောက်လား။\" \"ဟင့်အင်း၊ မသောက်ဘူး။\"" },
      { id: "n5-g-masu-q3", sentence: "先週の日曜日はどこへも（　）。", options: ["行きます", "行きません", "行きました", "行きませんでした"], answer: 3, full: "先週の日曜日はどこへも行きませんでした。", translationEn: "Last Sunday I didn't go anywhere.", translationMy: "ပြီးခဲ့တဲ့ တနင်္ဂနွေနေ့က ဘယ်မှ မသွားခဲ့ဘူး။" },
    ],
    sakubun: [
      { id: "n5-g-masu-s1", my: "မနေ့က ဂျပန်စာ လေ့လာခဲ့တယ်။", en: "I studied Japanese yesterday.", answer: "昨日、日本語を勉強しました。", highlight: "勉強しました", alternatives: ["昨日は日本語を勉強しました。"], hints: [{ ja: "勉強", reading: "べんきょう" }] },
      { id: "n5-g-masu-s2", my: "ကျွန်တော် အသား မစားဘူး။", en: "I don't eat meat.", answer: "私は肉を食べません。", highlight: "食べません", alternatives: ["肉は食べません。"], hints: [{ ja: "肉", reading: "にく" }] },
      { id: "n5-g-masu-s3", my: "ဒီနေ့ မနက် မနက်စာ မစားခဲ့ဘူး။", en: "I didn't eat breakfast this morning.", answer: "今朝、朝ご飯を食べませんでした。", highlight: "食べませんでした", alternatives: ["今朝は朝ご飯を食べませんでした。"], hints: [{ ja: "今朝", reading: "けさ" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D5 ---
  {
    id: "n5-g-e-iku", level: "N5", week: 1, day: 5,
    pattern: "（場所）へ 行きます", formation: "場所 + へ（に）+ 行く・来る・帰る",
    meaningEn: "go / come / return to (a place)", meaningMy: "(နေရာ)သို့ သွားသည် / လာသည် / ပြန်သည်",
    explanationEn: "へ (read え) marks the direction of movement with 行く, 来る and 帰る; に works too. どこへ asks where to, and どこへも + a negative verb means nowhere.",
    explanationMy: "へ (အသံထွက် え) က 行く (သွား)၊ 来る (လာ)၊ 帰る (ပြန်) နဲ့ သွားရာ ဦးတည်ရာကို ပြပါတယ်။ に လည်း သုံးလို့ရပါတယ်။ どこへ = ဘယ်ကိုလဲ၊ どこへも + အငြင်းကြိယာ = ဘယ်ကိုမှ မ~ ပါ။",
    questions: [
      { id: "n5-g-e-iku-q1", sentence: "来週、京都（　）行きます。", options: ["へ", "を", "で", "が"], answer: 0, full: "来週、京都へ行きます。", translationEn: "I'm going to Kyoto next week.", translationMy: "နောက်အပတ် ကျိုတိုကို သွားမယ်။" },
      { id: "n5-g-e-iku-q2", sentence: "「明日、どこへ行きますか。」「どこ（　）行きません。」", options: ["へも", "へ", "に", "から"], answer: 0, full: "「明日、どこへ行きますか。」「どこへも行きません。」", translationEn: "\"Where are you going tomorrow?\" \"I'm not going anywhere.\"", translationMy: "\"မနက်ဖြန် ဘယ်သွားမလဲ။\" \"ဘယ်ကိုမှ မသွားဘူး။\"" },
      { id: "n5-g-e-iku-q3", sentence: "去年、日本へ（　）。今、東京に住んでいます。", options: ["来ました", "来ます", "行きません", "帰りません"], answer: 0, full: "去年、日本へ来ました。今、東京に住んでいます。", translationEn: "I came to Japan last year. Now I live in Tokyo.", translationMy: "မနှစ်က ဂျပန်ကို ရောက်လာခဲ့တယ်။ အခု တိုကျိုမှာ နေတယ်။" },
    ],
    sakubun: [
      { id: "n5-g-e-iku-s1", my: "မနက်ဖြန် စာတိုက်ကို သွားမယ်။", en: "I'll go to the post office tomorrow.", answer: "明日、郵便局へ行きます。", highlight: "郵便局へ行きます", alternatives: ["明日、郵便局に行きます。"], hints: [{ ja: "郵便局", reading: "ゆうびんきょく" }] },
      { id: "n5-g-e-iku-s2", my: "ဒီနေ့ ဘယ်ကိုမှ မသွားဘူး။", en: "I'm not going anywhere today.", answer: "今日はどこへも行きません。", highlight: "どこへも行きません", alternatives: ["今日はどこにも行きません。"], hints: [] },
      { id: "n5-g-e-iku-s3", my: "ညီမလေး မနေ့က ဂျပန်ကို ရောက်လာတယ်။", en: "My younger sister came to Japan yesterday.", answer: "妹は昨日日本へ来ました。", highlight: "日本へ来ました", alternatives: ["妹は昨日、日本に来ました。"], hints: [{ ja: "妹", reading: "いもうと" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D6 ---
  {
    id: "n5-g-de-shudan", level: "N5", week: 1, day: 6,
    pattern: "N で（手段）", formation: "N（乗り物・道具・言葉）+ で + V",
    meaningEn: "by / with / in (means)", meaningMy: "~ဖြင့် (နည်းလမ်း၊ ယာဉ်၊ ကိရိယာ)",
    explanationEn: "で marks the means: a vehicle (バスで), a tool (はしで) or a language (日本語で). On foot is 歩いて, not 足で. 何で (なにで) asks how.",
    explanationMy: "で က လုပ်တဲ့ နည်းလမ်းကို ပြပါတယ်။ ယာဉ် (バスで = ဘတ်စ်ကားနဲ့)၊ ကိရိယာ (はしで = တူနဲ့)၊ ဘာသာစကား (日本語で = ဂျပန်လိုနဲ့)။ လမ်းလျှောက်ပြီး ဆိုရင်တော့ 歩いて လို့ ပြောပါ၊ 足で မဟုတ်ပါ။ 何で (なにで) က 'ဘာနဲ့လဲ' လို့ မေးတာပါ။",
    questions: [
      { id: "n5-g-de-shudan-q1", sentence: "毎日、電車（　）会社へ行きます。", options: ["で", "を", "に", "が"], answer: 0, full: "毎日、電車で会社へ行きます。", translationEn: "I go to work by train every day.", translationMy: "နေ့တိုင်း ရထားနဲ့ ရုံး သွားတယ်။" },
      { id: "n5-g-de-shudan-q2", sentence: "日本人ははし（　）ご飯を食べます。", options: ["で", "に", "へ", "から"], answer: 0, full: "日本人ははしでご飯を食べます。", translationEn: "Japanese people eat rice with chopsticks.", translationMy: "ဂျပန်လူမျိုးတွေက တူနဲ့ ထမင်းစားကြတယ်။" },
      { id: "n5-g-de-shudan-q3", sentence: "「何（　）来ましたか。」「タクシーで来ました。」", options: ["で", "へ", "を", "が"], answer: 0, full: "「何で来ましたか。」「タクシーで来ました。」", translationEn: "\"How did you get here?\" \"I came by taxi.\"", translationMy: "\"ဘာနဲ့ လာခဲ့တာလဲ။\" \"တက္ကစီနဲ့ လာခဲ့တာပါ။\"" },
    ],
    sakubun: [
      { id: "n5-g-de-shudan-s1", my: "ကျွန်တော် ဘတ်စ်ကားနဲ့ ကျောင်း သွားတယ်။", en: "I go to school by bus.", answer: "私はバスで学校へ行きます。", highlight: "バスで", alternatives: ["バスで学校へ行きます。", "私はバスで学校に行きます。"], hints: [] },
      { id: "n5-g-de-shudan-s2", my: "မေးလ်နဲ့ ပို့ပေးပါ။", en: "Please send it by email.", answer: "メールで送ってください。", highlight: "メールで", alternatives: [], hints: [{ ja: "送る", reading: "おくる" }] },
      { id: "n5-g-de-shudan-s3", my: "ဒီစကားလုံးကို ဂျပန်လို ဘယ်လို ပြောလဲ။", en: "How do you say this word in Japanese?", answer: "この言葉は日本語で何と言いますか。", highlight: "日本語で", alternatives: ["これは日本語で何と言いますか。"], hints: [{ ja: "言葉", reading: "ことば" }, { ja: "何と", reading: "なんと" }] },
    ],
  },
];
