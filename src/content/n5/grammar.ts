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
  // ------------------------------------------------------------ W2 D1 ---
  {
    id: "n5-g-o-v", level: "N5", week: 2, day: 1,
    pattern: "N を V", formation: "N（もの）+ を + V",
    meaningEn: "を marks the object of an action", meaningMy: "~ကို (လုပ်ရပ်ခံ ကံပြ)",
    explanationEn: "を (read お) marks the thing an action is done to: パンを食べます (eat bread), 本を読みます (read a book). 何を (なにを) asks what.",
    explanationMy: "を (အသံထွက် お) က လုပ်ရပ်ကို ခံရတဲ့ ပစ္စည်းကို ပြပါတယ်။ パンを食べます = ပေါင်မုန့် စားတယ်၊ 本を読みます = စာအုပ် ဖတ်တယ်။ 何を (なにを) က 'ဘာကိုလဲ' လို့ မေးတာပါ။",
    questions: [
      { id: "n5-g-o-v-q1", sentence: "毎朝、パン（　）食べます。", options: ["に", "を", "へ", "が"], answer: 1, full: "毎朝、パンを食べます。", translationEn: "I eat bread every morning.", translationMy: "မနက်တိုင်း ပေါင်မုန့် စားတယ်။" },
      { id: "n5-g-o-v-q2", sentence: "「昨日、何（　）しましたか。」「映画を見ました。」", options: ["へ", "で", "を", "に"], answer: 2, full: "「昨日、何をしましたか。」「映画を見ました。」", translationEn: "\"What did you do yesterday?\" \"I watched a film.\"", translationMy: "\"မနေ့က ဘာလုပ်ခဲ့လဲ။\" \"ရုပ်ရှင် ကြည့်ခဲ့တယ်။\"" },
      { id: "n5-g-o-v-q3", sentence: "喫茶店でコーヒー（　）飲みました。", options: ["で", "へ", "と", "を"], answer: 3, full: "喫茶店でコーヒーを飲みました。", translationEn: "I had a coffee at a café.", translationMy: "ကော်ဖီဆိုင်မှာ ကော်ဖီ သောက်ခဲ့တယ်။" },
    ],
    sakubun: [
      { id: "n5-g-o-v-s1", my: "မနက်တိုင်း နွားနို့ သောက်တယ်။", en: "I drink milk every morning.", answer: "毎朝、牛乳を飲みます。", highlight: "牛乳を飲みます", alternatives: ["毎朝牛乳を飲みます。"], hints: [{ ja: "牛乳", reading: "ぎゅうにゅう" }] },
      { id: "n5-g-o-v-s2", my: "ဒီည ဘာ စားမလဲ။", en: "What will you eat tonight?", answer: "今晩、何を食べますか。", highlight: "何を食べますか", alternatives: ["今晩は何を食べますか。"], hints: [{ ja: "今晩", reading: "こんばん" }] },
      { id: "n5-g-o-v-s3", my: "မနေ့က သူငယ်ချင်းဆီ စာ ရေးခဲ့တယ်။", en: "Yesterday I wrote a letter to a friend.", answer: "昨日、友だちに手紙を書きました。", highlight: "手紙を書きました", alternatives: ["昨日は友だちに手紙を書きました。"], hints: [{ ja: "手紙", reading: "てがみ" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D2 ---
  {
    id: "n5-g-masenka", level: "N5", week: 2, day: 2,
    pattern: "〜ませんか／〜ましょう", formation: "V-ます形 + ませんか（さそう）／ ましょう",
    meaningEn: "won't you ~? (invitation) / let's ~", meaningMy: "~ကြမလား (ဖိတ်ခေါ်ခြင်း) / ~ကြစို့",
    explanationEn: "〜ませんか politely invites someone (Won't you…? / Shall we…?). 〜ましょう suggests doing something together (Let's…) and is the usual way to say yes to an invitation: 「ええ、行きましょう。」",
    explanationMy: "〜ませんか က တစ်ယောက်ယောက်ကို ယဉ်ကျေးစွာ ဖိတ်ခေါ်တာပါ (~ကြမလား)။ 〜ましょう က အတူတူ လုပ်ကြစို့ လို့ အကြံပြုတာပါ။ ဖိတ်ခေါ်တာကို လက်ခံတဲ့အခါလည်း 「ええ、行きましょう。」 လို့ ပြန်ဖြေလေ့ ရှိပါတယ်။",
    questions: [
      { id: "n5-g-masenka-q1", sentence: "「一緒に昼ご飯を食べ（　）。」「ええ、食べましょう。」", options: ["ました", "ませんか", "ません", "ませんでした"], answer: 1, full: "「一緒に昼ご飯を食べませんか。」「ええ、食べましょう。」", translationEn: "\"Would you like to have lunch together?\" \"Sure, let's.\"", translationMy: "\"အတူတူ နေ့လယ်စာ စားကြမလား။\" \"အင်း၊ စားကြစို့။\"" },
      { id: "n5-g-masenka-q2", sentence: "「土曜日に映画を見ませんか。」「いいですね。（　）。」", options: ["見ません", "見ました", "見ましょう", "見ませんでした"], answer: 2, full: "「土曜日に映画を見ませんか。」「いいですね。見ましょう。」", translationEn: "\"Shall we see a film on Saturday?\" \"Sounds good. Let's.\"", translationMy: "\"စနေနေ့ ရုပ်ရှင် ကြည့်ကြမလား။\" \"ကောင်းသားပဲ။ ကြည့်ကြစို့။\"" },
      { id: "n5-g-masenka-q3", sentence: "疲れましたね。ちょっと（　）。", options: ["休みました", "休みません", "休みませんでした", "休みましょう"], answer: 3, full: "疲れましたね。ちょっと休みましょう。", translationEn: "We're tired, aren't we? Let's take a short break.", translationMy: "ပင်ပန်းပြီနော်။ ခဏ နားကြစို့။" },
    ],
    sakubun: [
      { id: "n5-g-masenka-s1", my: "အတူတူ ကော်ဖီ သောက်ကြမလား။", en: "Would you like to have a coffee together?", answer: "一緒にコーヒーを飲みませんか。", highlight: "飲みませんか", alternatives: ["いっしょにコーヒーを飲みませんか。"], hints: [{ ja: "一緒に", reading: "いっしょに" }] },
      { id: "n5-g-masenka-s2", my: "ဒီည အတူတူ ဂျပန်စာ လေ့လာကြစို့။", en: "Let's study Japanese together tonight.", answer: "今晩、一緒に日本語を勉強しましょう。", highlight: "勉強しましょう", alternatives: ["今晩、いっしょに日本語を勉強しましょう。"], hints: [{ ja: "今晩", reading: "こんばん" }] },
      { id: "n5-g-masenka-s3", my: "နောက်အပတ် ပန်းခြံကို သွားကြမလား။", en: "Shall we go to the park next week?", answer: "来週、公園へ行きませんか。", highlight: "行きませんか", alternatives: ["来週、公園に行きませんか。"], hints: [{ ja: "公園", reading: "こうえん" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D3 ---
  {
    id: "n5-g-i-adj", level: "N5", week: 2, day: 3,
    pattern: "い-adjectives：〜いです／〜くないです／〜かったです", formation: "〜い + N ／ 〜いです ／ 〜くないです ／ 〜かったです",
    meaningEn: "describing with い-adjectives: is / isn't / was", meaningMy: "い-နာမဝိသေသန (~သည် / မ~ / ~ခဲ့သည်)",
    explanationEn: "い-adjectives end in い and change that い: 高い → 高くないです (isn't expensive), 高かったです (was expensive). Before a noun, use the plain form: 高い本. いい is irregular: よくないです, よかったです.",
    explanationMy: "い-နာမဝိသေသနတွေက い နဲ့ ဆုံးပြီး အဲဒီ い ကို ပြောင်းပါတယ်။ 高い → 高くないです (ဈေးမကြီးဘူး)၊ 高かったです (ဈေးကြီးခဲ့တယ်)။ နာမ်ရှေ့မှာ မူရင်းပုံစံ သုံးပါ (高い本 = ဈေးကြီးတဲ့ စာအုပ်)။ いい ကတော့ ခြွင်းချက်ပါ — よくないです၊ よかったです။",
    questions: [
      { id: "n5-g-i-adj-q1", sentence: "このかばんはあまり（　）です。", options: ["高い", "高かった", "高くない", "高いじゃない"], answer: 2, full: "このかばんはあまり高くないです。", translationEn: "This bag isn't very expensive.", translationMy: "ဒီအိတ်က သိပ် ဈေးမကြီးဘူး။" },
      { id: "n5-g-i-adj-q2", sentence: "昨日はとても（　）です。", options: ["暑い", "暑かった", "暑いでした", "暑くない"], answer: 1, full: "昨日はとても暑かったです。", translationEn: "It was very hot yesterday.", translationMy: "မနေ့က အရမ်း ပူခဲ့တယ်။" },
      { id: "n5-g-i-adj-q3", sentence: "「旅行はどうでしたか。」「とても（　）です。」", options: ["いかった", "いいかった", "よくない", "よかった"], answer: 3, full: "「旅行はどうでしたか。」「とてもよかったです。」", translationEn: "\"How was your trip?\" \"It was great.\"", translationMy: "\"ခရီးက ဘယ်လိုလဲ။\" \"အရမ်း ကောင်းခဲ့တယ်။\"" },
    ],
    sakubun: [
      { id: "n5-g-i-adj-s1", my: "ဒီ ဟင်းက အရမ်း စပ်တယ်။", en: "This dish is very spicy.", answer: "この料理はとても辛いです。", highlight: "辛いです", alternatives: [], hints: [{ ja: "料理", reading: "りょうり" }, { ja: "辛い", reading: "からい" }] },
      { id: "n5-g-i-adj-s2", my: "ဒီနေ့ မအေးဘူး။", en: "It isn't cold today.", answer: "今日は寒くないです。", highlight: "寒くないです", alternatives: ["今日は寒くありません。"], hints: [{ ja: "寒い", reading: "さむい" }] },
      { id: "n5-g-i-adj-s3", my: "ပါတီက အရမ်း ပျော်စရာ ကောင်းခဲ့တယ်။", en: "The party was a lot of fun.", answer: "パーティーはとても楽しかったです。", highlight: "楽しかったです", alternatives: [], hints: [{ ja: "楽しい", reading: "たのしい" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D4 ---
  {
    id: "n5-g-na-adj", level: "N5", week: 2, day: 4,
    pattern: "な-adjectives：〜です／〜じゃありません・〜な N", formation: "〜な + N ／ 〜です ／ 〜じゃありません ／ 〜でした",
    meaningEn: "describing with な-adjectives: is / isn't / was", meaningMy: "な-နာမဝိသေသန (~သည် / မ~ / ~ခဲ့သည်)",
    explanationEn: "な-adjectives behave like nouns before です: 静かです, 静かじゃありません, 静かでした. Before a noun add な: 静かな町. きれい and ゆうめい end in い but are な-adjectives.",
    explanationMy: "な-နာမဝိသေသနတွေက です ရှေ့မှာ နာမ်လိုပဲ သုံးပါတယ်: 静かです (တိတ်ဆိတ်တယ်)၊ 静かじゃありません (မတိတ်ဆိတ်ဘူး)၊ 静かでした (တိတ်ဆိတ်ခဲ့တယ်)။ နာမ်ရှေ့မှာ な ထည့်ပါ: 静かな町 (တိတ်ဆိတ်တဲ့ မြို့)။ きれい နဲ့ ゆうめい က い နဲ့ ဆုံးပေမဲ့ な-နာမဝိသေသနတွေပါ။",
    questions: [
      { id: "n5-g-na-adj-q1", sentence: "ここは（　）町ですね。", options: ["静か", "静かの", "静かな", "静かい"], answer: 2, full: "ここは静かな町ですね。", translationEn: "This is a quiet town, isn't it?", translationMy: "ဒီနေရာက တိတ်ဆိတ်တဲ့ မြို့လေးပဲနော်။" },
      { id: "n5-g-na-adj-q2", sentence: "私の部屋はあまり（　）。", options: ["きれくないです", "きれいじゃありません", "きれいくないです", "きれいな"], answer: 1, full: "私の部屋はあまりきれいじゃありません。", translationEn: "My room isn't very clean.", translationMy: "ကျွန်တော့် အခန်းက သိပ် မသန့်ရှင်းဘူး။" },
      { id: "n5-g-na-adj-q3", sentence: "「昨日のお祭りはにぎやかでしたか。」「はい、とても（　）。」", options: ["にぎやかです", "にぎやかかったです", "にぎやかじゃありませんでした", "にぎやかでした"], answer: 3, full: "「昨日のお祭りはにぎやかでしたか。」「はい、とてもにぎやかでした。」", translationEn: "\"Was yesterday's festival lively?\" \"Yes, very.\"", translationMy: "\"မနေ့က ပွဲတော်က စည်ကားလား။\" \"ဟုတ်ကဲ့၊ အရမ်း စည်ကားခဲ့တယ်။\"" },
    ],
    sakubun: [
      { id: "n5-g-na-adj-s1", my: "ကျွန်တော့် မြို့က စည်ကားတဲ့ မြို့ပါ။", en: "My town is a lively town.", answer: "私の町はにぎやかな町です。", highlight: "にぎやかな町", alternatives: [], hints: [{ ja: "町", reading: "まち" }] },
      { id: "n5-g-na-adj-s2", my: "ဒီ အခန်းက သိပ် မတိတ်ဆိတ်ဘူး။", en: "This room isn't very quiet.", answer: "この部屋はあまり静かじゃありません。", highlight: "静かじゃありません", alternatives: ["この部屋はあまり静かではありません。"], hints: [{ ja: "部屋", reading: "へや" }, { ja: "静か", reading: "しずか" }] },
      { id: "n5-g-na-adj-s3", my: "မနေ့က ကျွန်မ အရမ်း အားခဲ့တယ်။", en: "I had lots of free time yesterday.", answer: "昨日はとても暇でした。", highlight: "暇でした", alternatives: ["昨日はとてもひまでした。"], hints: [{ ja: "暇", reading: "ひま" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D5 ---
  {
    id: "n5-g-arimasu-imasu", level: "N5", week: 2, day: 5,
    pattern: "あります／います", formation: "N（もの）が あります ／ N（人・動物）が います",
    meaningEn: "there is / have (things: あります; people and animals: います)", meaningMy: "(ပစ္စည်း) ရှိသည် / (လူ၊ တိရစ္ဆာန်) ရှိသည်",
    explanationEn: "Both mean there is / have. Use あります for things and plants, います for people and animals. The negatives are ありません and いません.",
    explanationMy: "နှစ်ခုလုံး 'ရှိတယ်' ပါ။ ပစ္စည်း၊ အပင်တွေအတွက် あります၊ လူ၊ တိရစ္ဆာန်တွေအတွက် います ကို သုံးပါ။ အငြင်းက ありません／いません ပါ။",
    questions: [
      { id: "n5-g-arimasu-imasu-q1", sentence: "教室に学生が十人（　）。", options: ["あります", "です", "います", "がいます"], answer: 2, full: "教室に学生が十人います。", translationEn: "There are ten students in the classroom.", translationMy: "စာသင်ခန်းထဲမှာ ကျောင်းသား ဆယ်ယောက် ရှိတယ်။" },
      { id: "n5-g-arimasu-imasu-q2", sentence: "冷蔵庫にジュースが（　）。", options: ["います", "あります", "いません", "です"], answer: 1, full: "冷蔵庫にジュースがあります。", translationEn: "There's juice in the fridge.", translationMy: "ရေခဲသေတ္တာထဲမှာ ဖျော်ရည် ရှိတယ်။" },
      { id: "n5-g-arimasu-imasu-q3", sentence: "「犬がいますか。」「いいえ、（　）。でも、猫がいます。」", options: ["ありません", "ないです", "いります", "いません"], answer: 3, full: "「犬がいますか。」「いいえ、いません。でも、猫がいます。」", translationEn: "\"Do you have a dog?\" \"No, I don't. But I have a cat.\"", translationMy: "\"ခွေး ရှိလား။\" \"ဟင့်အင်း၊ မရှိဘူး။ ဒါပေမဲ့ ကြောင် ရှိတယ်။\"" },
    ],
    sakubun: [
      { id: "n5-g-arimasu-imasu-s1", my: "ကျွန်တော့်မှာ အစ်မ နှစ်ယောက် ရှိတယ်။", en: "I have two older sisters.", answer: "私は姉が二人います。", highlight: "二人います", alternatives: ["姉が二人います。"], hints: [{ ja: "姉", reading: "あね" }, { ja: "二人", reading: "ふたり" }] },
      { id: "n5-g-arimasu-imasu-s2", my: "ဒီနားမှာ ဘဏ် ရှိလား။", en: "Is there a bank near here?", answer: "この近くに銀行がありますか。", highlight: "銀行がありますか", alternatives: [], hints: [{ ja: "近く", reading: "ちかく" }] },
      { id: "n5-g-arimasu-imasu-s3", my: "အခန်းထဲမှာ ဘယ်သူမှ မရှိဘူး။", en: "There's no one in the room.", answer: "部屋にだれもいません。", highlight: "だれもいません", alternatives: ["部屋の中にだれもいません。"], hints: [{ ja: "部屋", reading: "へや" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D6 ---
  {
    id: "n5-g-ga-hoshii", level: "N5", week: 2, day: 6,
    pattern: "〜が ほしい", formation: "N + が + ほしいです",
    meaningEn: "want (something)", meaningMy: "(ပစ္စည်း) လိုချင်သည်",
    explanationEn: "Says what you want to have: 車がほしいです (I want a car). The thing you want takes が, and ほしい changes like an い-adjective: ほしくないです (don't want), ほしかったです (wanted). Use it about yourself, or to ask someone else (何がほしいですか).",
    explanationMy: "ကိုယ်လိုချင်တဲ့ ပစ္စည်းကို ပြောတာပါ: 車がほしいです (ကား လိုချင်တယ်)။ လိုချင်တဲ့ ပစ္စည်းနောက်မှာ が ထည့်ပြီး ほしい က い-နာမဝိသေသနလို ပြောင်းပါတယ်: ほしくないです (မလိုချင်ဘူး)၊ ほしかったです (လိုချင်ခဲ့တယ်)။ ကိုယ့်အကြောင်း ပြောတဲ့အခါ ဒါမှမဟုတ် တခြားလူကို မေးတဲ့အခါ (何がほしいですか) သုံးပါ။",
    questions: [
      { id: "n5-g-ga-hoshii-q1", sentence: "私は新しいパソコン（　）ほしいです。", options: ["を", "が", "に", "で"], answer: 1, full: "私は新しいパソコンがほしいです。", translationEn: "I want a new computer.", translationMy: "ကျွန်တော် ကွန်ပျူတာ အသစ် လိုချင်တယ်။" },
      { id: "n5-g-ga-hoshii-q2", sentence: "「誕生日に何が（　）ですか。」「時計がほしいです。」", options: ["ほしく", "ほしくない", "ほしい", "ほしかった"], answer: 2, full: "「誕生日に何がほしいですか。」「時計がほしいです。」", translationEn: "\"What do you want for your birthday?\" \"I want a watch.\"", translationMy: "\"မွေးနေ့မှာ ဘာ လိုချင်လဲ။\" \"နာရီ လိုချင်တယ်။\"" },
      { id: "n5-g-ga-hoshii-q3", sentence: "「今、何がほしいですか。」「何も（　）です。」", options: ["ほしい", "ほしかった", "ほしいじゃない", "ほしくない"], answer: 3, full: "「今、何がほしいですか。」「何もほしくないです。」", translationEn: "\"What do you want right now?\" \"I don't want anything.\"", translationMy: "\"အခု ဘာ လိုချင်လဲ။\" \"ဘာမှ မလိုချင်ဘူး။\"" },
    ],
    sakubun: [
      { id: "n5-g-ga-hoshii-s1", my: "ကျွန်မ ကား အသစ် လိုချင်တယ်။", en: "I want a new car.", answer: "私は新しい車がほしいです。", highlight: "車がほしいです", alternatives: ["新しい車がほしいです。"], hints: [{ ja: "車", reading: "くるま" }] },
      { id: "n5-g-ga-hoshii-s2", my: "အခု ဘာမှ မလိုချင်ဘူး။", en: "I don't want anything right now.", answer: "今は何もほしくないです。", highlight: "ほしくないです", alternatives: ["今は何もほしくありません。"], hints: [{ ja: "何も", reading: "なにも" }] },
      { id: "n5-g-ga-hoshii-s3", my: "ပိတ်ရက်ရှည် လိုချင်တယ်။", en: "I want a long holiday.", answer: "長い休みがほしいです。", highlight: "休みがほしいです", alternatives: [], hints: [{ ja: "休み", reading: "やすみ" }] },
    ],
  },
  // ------------------------------------------------------------ W3 D1 ---
  {
    id: "n5-g-wa-ni-arimasu", level: "N5", week: 3, day: 1,
    pattern: "N は（場所）に あります／います", formation: "N（もの）は 場所 に あります ／ N（人・動物）は 場所 に います",
    meaningEn: "N is (located) in/at ~", meaningMy: "N သည် (နေရာ)တွင် ရှိသည်",
    explanationEn: "To say where something you're already talking about is, put it first with は and the place with に: トイレは二階にあります (The toilet is on the second floor). Use います for people and animals. どこにありますか asks where.",
    explanationMy: "ပြောနေတဲ့ ပစ္စည်းတစ်ခု ဘယ်မှာ ရှိလဲ ပြောချင်ရင် အဲဒီပစ္စည်းကို は နဲ့ ရှေ့မှာ ထားပြီး နေရာကို に နဲ့ ပြပါ: トイレは二階にあります (အိမ်သာက နှစ်ထပ်မှာ ရှိတယ်)။ လူ၊ တိရစ္ဆာန်ဆိုရင် います ကို သုံးပါ။ どこにありますか က 'ဘယ်မှာ ရှိလဲ' လို့ မေးတာပါ။",
    questions: [
      { id: "n5-g-wa-ni-arimasu-q1", sentence: "「トイレはどこにありますか。」「二階（　）あります。」", options: ["を", "で", "に", "へ"], answer: 2, full: "「トイレはどこにありますか。」「二階にあります。」", translationEn: "\"Where is the toilet?\" \"It's on the second floor.\"", translationMy: "\"အိမ်သာ ဘယ်မှာ ရှိလဲ။\" \"နှစ်ထပ်မှာ ရှိပါတယ်။\"" },
      { id: "n5-g-wa-ni-arimasu-q2", sentence: "田中さんは今、会議室に（　）。", options: ["あります", "います", "にいます", "がいます"], answer: 1, full: "田中さんは今、会議室にいます。", translationEn: "Mr Tanaka is in the meeting room now.", translationMy: "တာနာကာစံက အခု အစည်းအဝေးခန်းထဲမှာ ရှိတယ်။" },
      { id: "n5-g-wa-ni-arimasu-q3", sentence: "「私の傘は（　）にありますか。」「ドアの横にありますよ。」", options: ["どれ", "どこ", "だれ", "なに"], answer: 1, full: "「私の傘はどこにありますか。」「ドアの横にありますよ。」", translationEn: "\"Where's my umbrella?\" \"It's by the door.\"", translationMy: "\"ကျွန်တော့် ထီး ဘယ်မှာ ရှိလဲ။\" \"တံခါးဘေးမှာ ရှိတယ်လေ။\"" },
    ],
    sakubun: [
      { id: "n5-g-wa-ni-arimasu-s1", my: "ဘဏ်က ဘူတာရှေ့မှာ ရှိတယ်။", en: "The bank is in front of the station.", answer: "銀行は駅の前にあります。", highlight: "駅の前にあります", alternatives: [], hints: [{ ja: "銀行", reading: "ぎんこう" }] },
      { id: "n5-g-wa-ni-arimasu-s2", my: "အမေ အခု မီးဖိုချောင်ထဲမှာ ရှိတယ်။", en: "My mother is in the kitchen now.", answer: "母は今、台所にいます。", highlight: "台所にいます", alternatives: ["母は今台所にいます。"], hints: [{ ja: "台所", reading: "だいどころ" }] },
      { id: "n5-g-wa-ni-arimasu-s3", my: "ခင်ဗျားရဲ့ အိတ် ဘယ်မှာ ရှိလဲ။", en: "Where is your bag?", answer: "あなたのかばんはどこにありますか。", highlight: "どこにありますか", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W3 D2 ---
  {
    id: "n5-g-no-ue", level: "N5", week: 3, day: 2,
    pattern: "N の 上／下／中／前／後ろ", formation: "N + の + 上・下・中・前・後ろ・となり（+ に）",
    meaningEn: "on / under / in / in front of / behind N", meaningMy: "N ၏ အပေါ် / အောက် / အထဲ / ရှေ့ / နောက်",
    explanationEn: "Position words come after the noun with の: 机の上 (on the desk), 箱の中 (in the box), 駅の前 (in front of the station). Add に to say where something is: 机の上にあります.",
    explanationMy: "နေရာပြ စကားလုံးတွေကို နာမ်နောက်မှာ の နဲ့ တွဲပါ: 机の上 (စားပွဲပေါ်)၊ 箱の中 (သေတ္တာထဲ)၊ 駅の前 (ဘူတာရှေ့)။ ဘယ်မှာ ရှိလဲ ပြောရင် に ထည့်ပါ: 机の上にあります။",
    questions: [
      { id: "n5-g-no-ue-q1", sentence: "本は机の（　）にあります。", options: ["上の", "上", "上を", "上へ"], answer: 1, full: "本は机の上にあります。", translationEn: "The book is on the desk.", translationMy: "စာအုပ်က စားပွဲပေါ်မှာ ရှိတယ်။" },
      { id: "n5-g-no-ue-q2", sentence: "かばんの（　）に財布があります。", options: ["中", "右に", "中で", "上を"], answer: 0, full: "かばんの中に財布があります。", translationEn: "There's a wallet in the bag.", translationMy: "အိတ်ထဲမှာ ပိုက်ဆံအိတ် ရှိတယ်။" },
      { id: "n5-g-no-ue-q3", sentence: "駅（　）前に本屋があります。", options: ["に", "の", "で", "が"], answer: 1, full: "駅の前に本屋があります。", translationEn: "There's a bookshop in front of the station.", translationMy: "ဘူတာရှေ့မှာ စာအုပ်ဆိုင် ရှိတယ်။" },
    ],
    sakubun: [
      { id: "n5-g-no-ue-s1", my: "ကုလားထိုင်အောက်မှာ ကြောင် ရှိတယ်။", en: "There's a cat under the chair.", answer: "いすの下に猫がいます。", highlight: "いすの下に", alternatives: [], hints: [{ ja: "猫", reading: "ねこ" }] },
      { id: "n5-g-no-ue-s2", my: "သေတ္တာထဲမှာ ဘာ ရှိလဲ။", en: "What's in the box?", answer: "箱の中に何がありますか。", highlight: "箱の中に", alternatives: [], hints: [{ ja: "箱", reading: "はこ" }] },
      { id: "n5-g-no-ue-s3", my: "ကျွန်တော့် အိမ်က ကျောင်းနောက်မှာ ရှိတယ်။", en: "My house is behind the school.", answer: "私の家は学校の後ろにあります。", highlight: "学校の後ろに", alternatives: ["私のうちは学校の後ろにあります。"], hints: [{ ja: "後ろ", reading: "うしろ" }] },
    ],
  },
  // ------------------------------------------------------------ W3 D3 ---
  {
    id: "n5-g-te-kudasai", level: "N5", week: 3, day: 3,
    pattern: "〜て ください", formation: "V-て形 + ください",
    meaningEn: "please (do) ~", meaningMy: "~ပါ (တောင်းဆိုခြင်း)",
    explanationEn: "The て-form + ください is a polite request: ここに名前を書いてください (Please write your name here). て-forms: 書く→書いて, 読む→読んで, 見る→見て, する→して, 来る→来て.",
    explanationMy: "て-ပုံစံ + ください က ယဉ်ကျေးစွာ တောင်းဆိုတာပါ: ここに名前を書いてください (ဒီမှာ နာမည် ရေးပေးပါ)။ て-ပုံစံ: 書く→書いて၊ 読む→読んで၊ 見る→見て၊ する→して၊ 来る→来て။",
    questions: [
      { id: "n5-g-te-kudasai-q1", sentence: "すみません、もう一度（　）ください。", options: ["言い", "言って", "言う", "言った"], answer: 1, full: "すみません、もう一度言ってください。", translationEn: "Sorry, could you say that again, please?", translationMy: "တစ်ဆိတ်လောက်၊ နောက်တစ်ခါ ပြန်ပြောပေးပါ။" },
      { id: "n5-g-te-kudasai-q2", sentence: "この漢字の読み方を（　）ください。", options: ["教える", "教えた", "教えて", "教え"], answer: 2, full: "この漢字の読み方を教えてください。", translationEn: "Please tell me how to read this kanji.", translationMy: "ဒီ ခန်းဂျီးကို ဘယ်လို ဖတ်လဲ သင်ပေးပါ။" },
      { id: "n5-g-te-kudasai-q3", sentence: "駅の前で左に（　）ください。", options: ["曲がりて", "曲がんで", "曲がいて", "曲がって"], answer: 3, full: "駅の前で左に曲がってください。", translationEn: "Please turn left in front of the station.", translationMy: "ဘူတာရှေ့မှာ ဘယ်ဘက်ကို ကွေ့ပါ။" },
    ],
    sakubun: [
      { id: "n5-g-te-kudasai-s1", my: "ဒီမှာ ခဏ စောင့်ပေးပါ။", en: "Please wait here a moment.", answer: "ここで少し待ってください。", highlight: "待ってください", alternatives: ["ちょっとここで待ってください。"], hints: [{ ja: "待つ", reading: "まつ" }] },
      { id: "n5-g-te-kudasai-s2", my: "ဖြည်းဖြည်း ပြောပေးပါ။", en: "Please speak slowly.", answer: "ゆっくり話してください。", highlight: "話してください", alternatives: ["ゆっくり言ってください。"], hints: [] },
      { id: "n5-g-te-kudasai-s3", my: "ဒီ စာကြောင်းကို ဖတ်ပေးပါ။", en: "Please read this sentence.", answer: "この文を読んでください。", highlight: "読んでください", alternatives: [], hints: [{ ja: "文", reading: "ぶん" }] },
    ],
  },
  // ------------------------------------------------------------ W3 D4 ---
  {
    id: "n5-g-te-iru", level: "N5", week: 3, day: 4,
    pattern: "〜ている（いま している）", formation: "V-て形 + います",
    meaningEn: "be ~ing (an action in progress)", meaningMy: "~နေသည်",
    explanationEn: "V-て + います says an action is going on right now: 今、雨が降っています (It's raining now). 何をしていますか asks what someone is doing.",
    explanationMy: "V-て + います က အခု လုပ်နေဆဲ လုပ်ရပ်ကို ပြပါတယ်: 今、雨が降っています (အခု မိုးရွာနေတယ်)။ 何をしていますか က 'ဘာလုပ်နေလဲ' လို့ မေးတာပါ။",
    questions: [
      { id: "n5-g-te-iru-q1", sentence: "「今、何をしていますか。」「本を（　）います。」", options: ["読み", "読んで", "読む", "読んだ"], answer: 1, full: "「今、何をしていますか。」「本を読んでいます。」", translationEn: "\"What are you doing now?\" \"I'm reading a book.\"", translationMy: "\"အခု ဘာလုပ်နေလဲ။\" \"စာအုပ် ဖတ်နေတယ်။\"" },
      { id: "n5-g-te-iru-q2", sentence: "外で子どもたちが（　）。", options: ["遊びています", "遊ぶています", "遊んでください", "遊んでいます"], answer: 3, full: "外で子どもたちが遊んでいます。", translationEn: "The children are playing outside.", translationMy: "ကလေးတွေ အပြင်မှာ ကစားနေကြတယ်။" },
      { id: "n5-g-te-iru-q3", sentence: "「もしもし、今どこですか。」「今、電車に（　）います。」", options: ["乗んで", "乗って", "乗りて", "乗った"], answer: 1, full: "「もしもし、今どこですか。」「今、電車に乗っています。」", translationEn: "\"Hello, where are you now?\" \"I'm on the train.\"", translationMy: "\"ဟယ်လို၊ အခု ဘယ်မှာလဲ။\" \"အခု ရထားစီးနေတယ်။\"" },
    ],
    sakubun: [
      { id: "n5-g-te-iru-s1", my: "အခု မိုး ရွာနေတယ်။", en: "It's raining now.", answer: "今、雨が降っています。", highlight: "降っています", alternatives: ["今雨が降っています。"], hints: [{ ja: "降る", reading: "ふる" }] },
      { id: "n5-g-te-iru-s2", my: "အဖေက တီဗီ ကြည့်နေတယ်။", en: "My father is watching TV.", answer: "父はテレビを見ています。", highlight: "見ています", alternatives: [], hints: [] },
      { id: "n5-g-te-iru-s3", my: "ဘာ လုပ်နေလဲ။", en: "What are you doing?", answer: "何をしていますか。", highlight: "していますか", alternatives: ["今、何をしていますか。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W3 D5 ---
  {
    id: "n5-g-te-mo-ii", level: "N5", week: 3, day: 5,
    pattern: "〜ても いいです", formation: "V-て形 + も いいです（か）",
    meaningEn: "may ~; it's OK to ~", meaningMy: "~လို့ ရသည် (ခွင့်ပြုခြင်း)",
    explanationEn: "V-て + もいいです gives permission, and with か it asks for it: 写真を撮ってもいいですか (May I take a photo?). Answer はい、どうぞ (yes, go ahead) or すみません、ちょっと… (sorry, that's a bit…).",
    explanationMy: "V-て + もいいです က ခွင့်ပြုတာပါ၊ か ထည့်ရင် ခွင့်တောင်းတာ ဖြစ်ပါတယ်: 写真を撮ってもいいですか (ဓာတ်ပုံ ရိုက်လို့ ရမလား)။ ပြန်ဖြေရင် はい、どうぞ (ရပါတယ်) ဒါမှမဟုတ် すみません、ちょっと… (တောင်းပန်ပါတယ်၊ နည်းနည်း…) လို့ ဖြေပါ။",
    questions: [
      { id: "n5-g-te-mo-ii-q1", sentence: "「ここに座っても（　）ですか。」「はい、どうぞ。」", options: ["よく", "いい", "いけない", "だめ"], answer: 1, full: "「ここに座ってもいいですか。」「はい、どうぞ。」", translationEn: "\"May I sit here?\" \"Yes, go ahead.\"", translationMy: "\"ဒီမှာ ထိုင်လို့ ရမလား။\" \"ဟုတ်ကဲ့၊ ထိုင်ပါ။\"" },
      { id: "n5-g-te-mo-ii-q2", sentence: "窓を（　）もいいですか。", options: ["開け", "開ける", "開けて", "開けた"], answer: 2, full: "窓を開けてもいいですか。", translationEn: "May I open the window?", translationMy: "ပြတင်းပေါက် ဖွင့်လို့ ရမလား။" },
      { id: "n5-g-te-mo-ii-q3", sentence: "「この辞書を（　）もいいですか。」「ええ、いいですよ。」", options: ["使い", "使う", "使った", "使って"], answer: 3, full: "「この辞書を使ってもいいですか。」「ええ、いいですよ。」", translationEn: "\"May I use this dictionary?\" \"Sure.\"", translationMy: "\"ဒီ အဘိဓာန် သုံးလို့ ရမလား။\" \"ရပါတယ်။\"" },
    ],
    sakubun: [
      { id: "n5-g-te-mo-ii-s1", my: "ဒီ ဖုန်း သုံးလို့ ရမလား။", en: "May I use this phone?", answer: "この電話を使ってもいいですか。", highlight: "使ってもいいですか", alternatives: [], hints: [{ ja: "使う", reading: "つかう" }] },
      { id: "n5-g-te-mo-ii-s2", my: "ဓာတ်ပုံ ရိုက်လို့ ရပါတယ်။", en: "You may take photos.", answer: "写真を撮ってもいいです。", highlight: "撮ってもいいです", alternatives: ["写真をとってもいいです。"], hints: [{ ja: "撮る", reading: "とる" }] },
      { id: "n5-g-te-mo-ii-s3", my: "ဒီနေ့ စောစော ပြန်လို့ ရမလား။", en: "May I go home early today?", answer: "今日は早く帰ってもいいですか。", highlight: "帰ってもいいですか", alternatives: [], hints: [{ ja: "早く", reading: "はやく" }] },
    ],
  },
  // ------------------------------------------------------------ W3 D6 ---
  {
    id: "n5-g-te-wa-ikemasen", level: "N5", week: 3, day: 6,
    pattern: "〜ては いけません", formation: "V-て形 + は いけません",
    meaningEn: "must not ~", meaningMy: "~၍ မဖြစ်ပါ (တားမြစ်ခြင်း)",
    explanationEn: "V-て + はいけません forbids something: ここでたばこを吸ってはいけません (You must not smoke here). It's strong, so it's used mostly for rules and signs, and as the no-answer to 〜てもいいですか.",
    explanationMy: "V-て + はいけません က တစ်ခုခုကို တားမြစ်တာပါ: ここでたばこを吸ってはいけません (ဒီမှာ ဆေးလိပ် မသောက်ရဘူး)။ အဓိပ္ပာယ် ပြင်းလို့ စည်းကမ်း၊ ဆိုင်းဘုတ်တွေမှာ အများဆုံး သုံးပြီး 〜てもいいですか ကို 'မရဘူး' လို့ ဖြေတဲ့အခါလည်း သုံးပါတယ်။",
    questions: [
      { id: "n5-g-te-wa-ikemasen-q1", sentence: "図書館で大きい声で（　）はいけません。", options: ["話し", "話して", "話す", "話した"], answer: 1, full: "図書館で大きい声で話してはいけません。", translationEn: "You must not talk loudly in the library.", translationMy: "စာကြည့်တိုက်ထဲမှာ အသံကျယ်ကျယ်နဲ့ စကား မပြောရဘူး။" },
      { id: "n5-g-te-wa-ikemasen-q2", sentence: "「ここで写真を撮ってもいいですか。」「いいえ、撮っては（　）。」", options: ["いいです", "ください", "いけません", "います"], answer: 2, full: "「ここで写真を撮ってもいいですか。」「いいえ、撮ってはいけません。」", translationEn: "\"May I take photos here?\" \"No, you mustn't.\"", translationMy: "\"ဒီမှာ ဓာတ်ပုံ ရိုက်လို့ ရမလား။\" \"ဟင့်အင်း၊ မရိုက်ရပါဘူး။\"" },
      { id: "n5-g-te-wa-ikemasen-q3", sentence: "授業中に携帯電話を使っ（　）いけません。", options: ["てに", "てを", "てが", "ては"], answer: 3, full: "授業中に携帯電話を使ってはいけません。", translationEn: "You must not use your phone during class.", translationMy: "အတန်းချိန်မှာ ဖုန်း မသုံးရဘူး။" },
    ],
    sakubun: [
      { id: "n5-g-te-wa-ikemasen-s1", my: "ဒီမှာ ဆေးလိပ် မသောက်ရဘူး။", en: "You must not smoke here.", answer: "ここでたばこを吸ってはいけません。", highlight: "吸ってはいけません", alternatives: [], hints: [{ ja: "吸う", reading: "すう" }] },
      { id: "n5-g-te-wa-ikemasen-s2", my: "ဒီ အခန်းထဲ မဝင်ရဘူး။", en: "You must not enter this room.", answer: "この部屋に入ってはいけません。", highlight: "入ってはいけません", alternatives: [], hints: [{ ja: "入る", reading: "はいる" }] },
      { id: "n5-g-te-wa-ikemasen-s3", my: "စာမေးပွဲမှာ အဘိဓာန် မကြည့်ရဘူး။", en: "You must not look at a dictionary during the test.", answer: "テストで辞書を見てはいけません。", highlight: "見てはいけません", alternatives: [], hints: [{ ja: "辞書", reading: "じしょ" }] },
    ],
  },
  // ------------------------------------------------------------ W4 D1 ---
  {
    id: "n5-g-te-sequence", level: "N5", week: 4, day: 1,
    pattern: "〜て、〜（順番）", formation: "V1-て、V2-て、V3（ます）",
    meaningEn: "do ~ and then ~ (in order)", meaningMy: "~ပြီး ~ (အစဉ်လိုက်)",
    explanationEn: "Link actions in the order they happen with the て-form. Only the last verb shows tense and politeness: 朝起きて、シャワーを浴びて、会社へ行きます.",
    explanationMy: "လုပ်ရပ်တွေကို ဖြစ်တဲ့ အစဉ်အတိုင်း て-ပုံစံနဲ့ ဆက်ပါ။ နောက်ဆုံး ကြိယာကပဲ အချိန်နဲ့ ယဉ်ကျေးမှုကို ပြပါတယ်: 朝起きて、シャワーを浴びて、会社へ行きます (မနက် အိပ်ရာထ၊ ရေချိုးပြီး ရုံးသွားတယ်)။",
    questions: [
      { id: "n5-g-te-sequence-q1", sentence: "昨日はデパートへ（　）、靴を買いました。", options: ["行き", "行く", "行って", "行った"], answer: 2, full: "昨日はデパートへ行って、靴を買いました。", translationEn: "Yesterday I went to the department store and bought shoes.", translationMy: "မနေ့က ကုန်တိုက်သွားပြီး ဖိနပ် ဝယ်ခဲ့တယ်။" },
      { id: "n5-g-te-sequence-q2", sentence: "毎晩、ご飯を食べて、シャワーを（　）、寝ます。", options: ["浴びって", "浴びて", "浴んで", "浴びた"], answer: 1, full: "毎晩、ご飯を食べて、シャワーを浴びて、寝ます。", translationEn: "Every evening I eat, have a shower and go to bed.", translationMy: "ညတိုင်း ထမင်းစား၊ ရေချိုးပြီး အိပ်တယ်။" },
      { id: "n5-g-te-sequence-q3", sentence: "駅で友だちに（　）、一緒に映画を見ました。", options: ["会いて", "会んで", "会った", "会って"], answer: 3, full: "駅で友だちに会って、一緒に映画を見ました。", translationEn: "I met my friend at the station, and we watched a film together.", translationMy: "ဘူတာမှာ သူငယ်ချင်းနဲ့ တွေ့ပြီး အတူတူ ရုပ်ရှင် ကြည့်ခဲ့တယ်။" },
    ],
    sakubun: [
      { id: "n5-g-te-sequence-s1", my: "မနက် ခြောက်နာရီ အိပ်ရာထပြီး လမ်းလျှောက်တယ်။", en: "I get up at six in the morning and go for a walk.", answer: "朝六時に起きて、散歩します。", highlight: "起きて、", alternatives: [], hints: [{ ja: "散歩", reading: "さんぽ" }] },
      { id: "n5-g-te-sequence-s2", my: "ဈေးဝယ်ပြီး အိမ်ပြန်ခဲ့တယ်။", en: "I did some shopping and went home.", answer: "買い物をして、家に帰りました。", highlight: "買い物をして、", alternatives: ["買い物をして、うちへ帰りました。"], hints: [{ ja: "買い物", reading: "かいもの" }] },
      { id: "n5-g-te-sequence-s3", my: "ဒီ စာအုပ်ကို ဖတ်ပြီး အစီရင်ခံစာ ရေးပါ။", en: "Read this book and write a report.", answer: "この本を読んで、レポートを書いてください。", highlight: "読んで、", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W4 D2 ---
  {
    id: "n5-g-te-kara", level: "N5", week: 4, day: 2,
    pattern: "〜てから", formation: "V1-て + から、V2",
    meaningEn: "after doing ~ (first), ~", meaningMy: "~ပြီးမှ ~",
    explanationEn: "V1-てから V2 stresses that V1 comes first and then V2: 手を洗ってから、食べましょう (Let's wash our hands first, then eat).",
    explanationMy: "V1-てから V2 က V1 ကို အရင် လုပ်ပြီးမှ V2 ကို လုပ်တယ် ဆိုတာ အလေးပေး ပြောတာပါ: 手を洗ってから、食べましょう (လက်ဆေးပြီးမှ စားကြစို့)။",
    questions: [
      { id: "n5-g-te-kara-q1", sentence: "宿題を（　）から、テレビを見ます。", options: ["した", "する", "して", "し"], answer: 2, full: "宿題をしてから、テレビを見ます。", translationEn: "I'll watch TV after I've done my homework.", translationMy: "အိမ်စာ လုပ်ပြီးမှ တီဗီ ကြည့်မယ်။" },
      { id: "n5-g-te-kara-q2", sentence: "日本へ来て（　）、日本語の勉強を始めました。", options: ["まで", "から", "ので", "に"], answer: 1, full: "日本へ来てから、日本語の勉強を始めました。", translationEn: "I started studying Japanese after I came to Japan.", translationMy: "ဂျပန်ကို ရောက်ပြီးမှ ဂျပန်စာ စလေ့လာခဲ့တယ်။" },
      { id: "n5-g-te-kara-q3", sentence: "電話を（　）から、行きます。", options: ["かけ", "かけた", "かける", "かけて"], answer: 3, full: "電話をかけてから、行きます。", translationEn: "I'll go after I've made a phone call.", translationMy: "ဖုန်းဆက်ပြီးမှ သွားမယ်။" },
    ],
    sakubun: [
      { id: "n5-g-te-kara-s1", my: "လက်ဆေးပြီးမှ စားပါ။", en: "Wash your hands before you eat.", answer: "手を洗ってから、食べてください。", highlight: "洗ってから", alternatives: ["手を洗ってから食べてください。"], hints: [{ ja: "洗う", reading: "あらう" }] },
      { id: "n5-g-te-kara-s2", my: "အလုပ်ပြီးမှ ဂျင်ကို သွားမယ်။", en: "I'll go to the gym after work.", answer: "仕事が終わってから、ジムへ行きます。", highlight: "終わってから", alternatives: ["仕事が終わってから、ジムに行きます。"], hints: [{ ja: "終わる", reading: "おわる" }] },
      { id: "n5-g-te-kara-s3", my: "ဆရာ့ကို မေးပြီးမှ ဆုံးဖြတ်မယ်။", en: "I'll decide after asking the teacher.", answer: "先生に聞いてから、決めます。", highlight: "聞いてから", alternatives: [], hints: [{ ja: "決める", reading: "きめる" }] },
    ],
  },
  // ------------------------------------------------------------ W4 D3 ---
  {
    id: "n5-g-tai", level: "N5", week: 4, day: 3,
    pattern: "〜たいです", formation: "V-ます形 + たいです",
    meaningEn: "want to ~", meaningMy: "~ချင်သည်",
    explanationEn: "Drop ます and add たい to say what you want to do: 食べます → 食べたいです (I want to eat). たい changes like an い-adjective: 行きたくないです (don't want to go). The object can take を or が (水が飲みたい). For things you want to have, use 〜がほしい.",
    explanationMy: "ます ကို ဖြုတ်ပြီး たい ထည့်ရင် 'လုပ်ချင်တယ်' ဖြစ်ပါတယ်: 食べます → 食べたいです (စားချင်တယ်)။ たい က い-နာမဝိသေသနလို ပြောင်းပါတယ်: 行きたくないです (မသွားချင်ဘူး)။ ကံကို を ဒါမှမဟုတ် が နဲ့ ပြနိုင်ပါတယ် (水が飲みたい)။ ပစ္စည်း လိုချင်ရင်တော့ 〜がほしい ကို သုံးပါ။",
    questions: [
      { id: "n5-g-tai-q1", sentence: "夏休みに北海道へ（　）たいです。", options: ["行く", "行き", "行って", "行か"], answer: 1, full: "夏休みに北海道へ行きたいです。", translationEn: "I want to go to Hokkaido in the summer holidays.", translationMy: "နွေရာသီ ပိတ်ရက်မှာ ဟော့ကိုင်းဒိုး သွားချင်တယ်။" },
      { id: "n5-g-tai-q2", sentence: "疲れましたから、今日はどこへも行き（　）です。", options: ["たい", "たかった", "たくない", "ない"], answer: 2, full: "疲れましたから、今日はどこへも行きたくないです。", translationEn: "I'm tired, so I don't want to go anywhere today.", translationMy: "ပင်ပန်းလို့ ဒီနေ့ ဘယ်ကိုမှ မသွားချင်ဘူး။" },
      { id: "n5-g-tai-q3", sentence: "「何が食べたいですか。」「すしが（　）です。」", options: ["食べます", "食べたかった", "ほしいたい", "食べたい"], answer: 3, full: "「何が食べたいですか。」「すしが食べたいです。」", translationEn: "\"What do you want to eat?\" \"I want to eat sushi.\"", translationMy: "\"ဘာ စားချင်လဲ။\" \"ဆူရှီ စားချင်တယ်။\"" },
    ],
    sakubun: [
      { id: "n5-g-tai-s1", my: "ဂျပန်ကို သွားချင်တယ်။", en: "I want to go to Japan.", answer: "日本へ行きたいです。", highlight: "行きたいです", alternatives: ["日本に行きたいです。"], hints: [] },
      { id: "n5-g-tai-s2", my: "ဒီနေ့ ဘာမှ မစားချင်ဘူး။", en: "I don't want to eat anything today.", answer: "今日は何も食べたくないです。", highlight: "食べたくないです", alternatives: ["今日は何も食べたくありません。"], hints: [{ ja: "何も", reading: "なにも" }] },
      { id: "n5-g-tai-s3", my: "အေးတဲ့ ရေ သောက်ချင်တယ်။", en: "I want to drink some cold water.", answer: "冷たい水が飲みたいです。", highlight: "飲みたいです", alternatives: ["冷たい水を飲みたいです。"], hints: [{ ja: "冷たい", reading: "つめたい" }] },
    ],
  },
  // ------------------------------------------------------------ W4 D4 ---
  {
    id: "n5-g-naide-kudasai", level: "N5", week: 4, day: 4,
    pattern: "〜ないで ください", formation: "V-ない形 + で ください",
    meaningEn: "please don't ~", meaningMy: "မ~ပါနှင့် (တောင်းဆိုခြင်း)",
    explanationEn: "The ない-form + でください politely asks someone not to do something: ここで写真を撮らないでください (Please don't take photos here). It's softer than 〜てはいけません.",
    explanationMy: "ない-ပုံစံ + でください က တစ်ယောက်ယောက်ကို မလုပ်ဖို့ ယဉ်ကျေးစွာ တောင်းဆိုတာပါ: ここで写真を撮らないでください (ဒီမှာ ဓာတ်ပုံ မရိုက်ပါနဲ့)။ 〜てはいけません ထက် ပျော့ပါတယ်။",
    questions: [
      { id: "n5-g-naide-kudasai-q1", sentence: "危ないですから、ここで（　）ください。", options: ["遊ばなくて", "遊ばないで", "遊んで", "遊びないで"], answer: 1, full: "危ないですから、ここで遊ばないでください。", translationEn: "It's dangerous, so please don't play here.", translationMy: "အန္တရာယ်များလို့ ဒီမှာ မကစားပါနဲ့။" },
      { id: "n5-g-naide-kudasai-q2", sentence: "授業に（　）ないでください。", options: ["遅れて", "遅れる", "遅れ", "遅れた"], answer: 2, full: "授業に遅れないでください。", translationEn: "Please don't be late for class.", translationMy: "အတန်းကို နောက်မကျပါနဲ့။" },
      { id: "n5-g-naide-kudasai-q3", sentence: "私は大丈夫ですから、心配し（　）ください。", options: ["なくて", "ても", "ては", "ないで"], answer: 3, full: "私は大丈夫ですから、心配しないでください。", translationEn: "I'm fine, so please don't worry.", translationMy: "ကျွန်တော် အဆင်ပြေပါတယ်၊ စိတ်မပူပါနဲ့။" },
    ],
    sakubun: [
      { id: "n5-g-naide-kudasai-s1", my: "ဒီမှာ ကား မရပ်ပါနဲ့။", en: "Please don't park your car here.", answer: "ここに車を止めないでください。", highlight: "止めないでください", alternatives: [], hints: [{ ja: "止める", reading: "とめる" }] },
      { id: "n5-g-naide-kudasai-s2", my: "စာမေးပွဲချိန်မှာ ဖုန်း မကြည့်ပါနဲ့။", en: "Please don't look at your phone during the test.", answer: "テスト中、スマホを見ないでください。", highlight: "見ないでください", alternatives: ["テスト中は、スマホを見ないでください。"], hints: [{ ja: "テスト中", reading: "てすとちゅう" }] },
      { id: "n5-g-naide-kudasai-s3", my: "မမေ့ပါနဲ့နော်။", en: "Please don't forget, OK?", answer: "忘れないでくださいね。", highlight: "忘れないでください", alternatives: ["忘れないでください。"], hints: [{ ja: "忘れる", reading: "わすれる" }] },
    ],
  },
  // ------------------------------------------------------------ W4 D5 ---
  {
    id: "n5-g-nakereba", level: "N5", week: 4, day: 5,
    pattern: "〜なければ なりません", formation: "V-ない形（〜ない → 〜なければ）+ なりません",
    meaningEn: "must ~; have to ~", meaningMy: "~ရမည် (မဖြစ်မနေ)",
    explanationEn: "Change ない to なければ and add なりません to say something is necessary: 明日は早く起きなければなりません (I have to get up early tomorrow). In casual speech people often shorten it to 〜なきゃ.",
    explanationMy: "ない ကို なければ ပြောင်းပြီး なりません ထည့်ရင် မဖြစ်မနေ လုပ်ရမယ် ဆိုတဲ့ အဓိပ္ပာယ်ပါ: 明日は早く起きなければなりません (မနက်ဖြန် စောစော ထရမယ်)။ ရင်းနှီးတဲ့ စကားပြောမှာ 〜なきゃ လို့ အတိုကောက် ပြောလေ့ ရှိပါတယ်။",
    questions: [
      { id: "n5-g-nakereba-q1", sentence: "明日はテストですから、勉強し（　）なりません。", options: ["なくて", "なければ", "ないで", "ては"], answer: 1, full: "明日はテストですから、勉強しなければなりません。", translationEn: "There's a test tomorrow, so I have to study.", translationMy: "မနက်ဖြန် စာမေးပွဲ ရှိလို့ စာကျက်ရမယ်။" },
      { id: "n5-g-nakereba-q2", sentence: "薬を一日三回（　）なりません。", options: ["飲みなければ", "飲んでなければ", "飲まなければ", "飲まないで"], answer: 2, full: "薬を一日三回飲まなければなりません。", translationEn: "I have to take the medicine three times a day.", translationMy: "ဆေးကို တစ်နေ့ သုံးကြိမ် သောက်ရမယ်။" },
      { id: "n5-g-nakereba-q3", sentence: "図書館の本は来週の月曜日までに返さなければ（　）。", options: ["いいです", "ください", "なりません", "あります"], answer: 2, full: "図書館の本は来週の月曜日までに返さなければなりません。", translationEn: "I have to return the library books by next Monday.", translationMy: "စာကြည့်တိုက်က စာအုပ်တွေကို နောက်အပတ် တနင်္လာနေ့ မတိုင်ခင် ပြန်ပေးရမယ်။" },
    ],
    sakubun: [
      { id: "n5-g-nakereba-s1", my: "ဒီနေ့ ည ကိုးနာရီ မတိုင်ခင် အိမ်ပြန်ရမယ်။", en: "Today I have to be home by nine p.m.", answer: "今日は夜九時までに家に帰らなければなりません。", highlight: "帰らなければなりません", alternatives: [], hints: [{ ja: "までに", reading: "までに" }] },
      { id: "n5-g-nakereba-s2", my: "မနက်ဖြန် ဆေးရုံ သွားရမယ်။", en: "I have to go to the hospital tomorrow.", answer: "明日、病院へ行かなければなりません。", highlight: "行かなければなりません", alternatives: ["明日、病院に行かなければなりません。"], hints: [{ ja: "病院", reading: "びょういん" }] },
      { id: "n5-g-nakereba-s3", my: "ဒီ အစီရင်ခံစာကို ဒီနေ့ ရေးရမယ်။", en: "I have to write this report today.", answer: "このレポートを今日書かなければなりません。", highlight: "書かなければなりません", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W4 D6 ---
  {
    id: "n5-g-nakute-mo-ii", level: "N5", week: 4, day: 6,
    pattern: "〜なくても いいです", formation: "V-ない形（〜ない → 〜なくて）+ も いいです",
    meaningEn: "don't have to ~", meaningMy: "မ~လည်း ရသည် (မလိုအပ်ခြင်း)",
    explanationEn: "Change ない to なくて and add もいいです to say something isn't necessary: 明日は来なくてもいいです (You don't have to come tomorrow). It's the no-answer to 〜なければなりませんか.",
    explanationMy: "ない ကို なくて ပြောင်းပြီး もいいです ထည့်ရင် 'မလုပ်လည်း ရတယ်၊ မလိုဘူး' ဆိုတဲ့ အဓိပ္ပာယ်ပါ: 明日は来なくてもいいです (မနက်ဖြန် မလာလည်း ရတယ်)။ 〜なければなりませんか လို့ မေးရင် 'မလိုပါဘူး' လို့ ဖြေတဲ့အခါ သုံးပါတယ်။",
    questions: [
      { id: "n5-g-nakute-mo-ii-q1", sentence: "明日は休みですから、早く起き（　）いいです。", options: ["なければ", "なくても", "ないで", "ないでも"], answer: 1, full: "明日は休みですから、早く起きなくてもいいです。", translationEn: "Tomorrow's a day off, so you don't have to get up early.", translationMy: "မနက်ဖြန် ပိတ်ရက်မို့ စောစော မထလည်း ရတယ်။" },
      { id: "n5-g-nakute-mo-ii-q2", sentence: "「靴を脱がなければなりませんか。」「いいえ、（　）いいです。」", options: ["脱がなければ", "脱いでは", "脱ぎなくても", "脱がなくても"], answer: 3, full: "「靴を脱がなければなりませんか。」「いいえ、脱がなくてもいいです。」", translationEn: "\"Do I have to take off my shoes?\" \"No, you don't have to.\"", translationMy: "\"ဖိနပ် ချွတ်ရမလား။\" \"ဟင့်အင်း၊ မချွတ်လည်း ရပါတယ်။\"" },
      { id: "n5-g-nakute-mo-ii-q3", sentence: "この薬は毎日（　）もいいです。", options: ["飲まないで", "飲まなくて", "飲まなければ", "飲みなくて"], answer: 1, full: "この薬は毎日飲まなくてもいいです。", translationEn: "You don't have to take this medicine every day.", translationMy: "ဒီဆေးကို နေ့တိုင်း မသောက်လည်း ရတယ်။" },
    ],
    sakubun: [
      { id: "n5-g-nakute-mo-ii-s1", my: "မနက်ဖြန် မလာလည်း ရတယ်။", en: "You don't have to come tomorrow.", answer: "明日は来なくてもいいです。", highlight: "来なくてもいいです", alternatives: [], hints: [] },
      { id: "n5-g-nakute-mo-ii-s2", my: "ဒီ စာအုပ်ကို ပြန်မပေးလည်း ရတယ်။", en: "You don't have to give this book back.", answer: "この本は返さなくてもいいです。", highlight: "返さなくてもいいです", alternatives: [], hints: [{ ja: "返す", reading: "かえす" }] },
      { id: "n5-g-nakute-mo-ii-s3", my: "ဒီနေ့ အိမ်စာ မလုပ်လည်း ရလား။", en: "Is it OK if I don't do the homework today?", answer: "今日は宿題をしなくてもいいですか。", highlight: "しなくてもいいですか", alternatives: [], hints: [{ ja: "宿題", reading: "しゅくだい" }] },
    ],
  },
  // ------------------------------------------------------------ W5 D1 ---
  {
    id: "n5-g-ta-koto-ga-aru", level: "N5", week: 5, day: 1,
    pattern: "〜たことが あります", formation: "V-た形 + ことが あります／ありません",
    meaningEn: "have (ever) done ~ (experience)", meaningMy: "~ဖူးသည် (အတွေ့အကြုံ)",
    explanationEn: "V-た + ことがあります talks about experience: 富士山に登ったことがあります (I have climbed Mount Fuji). ことがありません means never. It describes your life so far, so it isn't used with a specific time like 昨日.",
    explanationMy: "V-た + ことがあります က အတွေ့အကြုံကို ပြောတာပါ: 富士山に登ったことがあります (ဖူဂျီတောင် တက်ဖူးတယ်)။ ことがありません ဆိုရင် 'တစ်ခါမှ မ~ဖူးဘူး' ပါ။ ဘဝတစ်လျှောက် အတွေ့အကြုံ ဖြစ်လို့ 昨日 (မနေ့က) လို တိကျတဲ့ အချိန်နဲ့ မသုံးပါဘူး။",
    questions: [
      { id: "n5-g-ta-koto-ga-aru-q1", sentence: "私は日本の映画を（　）ことがあります。", options: ["見て", "見た", "見ます", "見ました"], answer: 1, full: "私は日本の映画を見たことがあります。", translationEn: "I have seen a Japanese film.", translationMy: "ကျွန်တော် ဂျပန် ရုပ်ရှင် ကြည့်ဖူးတယ်။" },
      { id: "n5-g-ta-koto-ga-aru-q2", sentence: "「すしを食べたことがありますか。」「いいえ、一度も（　）。」", options: ["あります", "ありません", "ました", "いません"], answer: 1, full: "「すしを食べたことがありますか。」「いいえ、一度もありません。」", translationEn: "\"Have you ever eaten sushi?\" \"No, never.\"", translationMy: "\"ဆူရှီ စားဖူးလား။\" \"ဟင့်အင်း၊ တစ်ခါမှ မစားဖူးဘူး။\"" },
      { id: "n5-g-ta-koto-ga-aru-q3", sentence: "北海道へ行った（　）がありますか。", options: ["もの", "こと", "ところ", "とき"], answer: 1, full: "北海道へ行ったことがありますか。", translationEn: "Have you ever been to Hokkaido?", translationMy: "ဟော့ကိုင်းဒိုးကို ရောက်ဖူးလား။" },
    ],
    sakubun: [
      { id: "n5-g-ta-koto-ga-aru-s1", my: "ကျွန်မ ဂျပန်ကို သွားဖူးတယ်။", en: "I have been to Japan.", answer: "私は日本へ行ったことがあります。", highlight: "行ったことがあります", alternatives: ["日本に行ったことがあります。"], hints: [] },
      { id: "n5-g-ta-koto-ga-aru-s2", my: "ဆူမို တစ်ခါမှ မကြည့်ဖူးဘူး။", en: "I've never watched sumo.", answer: "相撲を一度も見たことがありません。", highlight: "見たことがありません", alternatives: ["相撲は一度も見たことがありません。"], hints: [{ ja: "相撲", reading: "すもう" }, { ja: "一度も", reading: "いちども" }] },
      { id: "n5-g-ta-koto-ga-aru-s3", my: "ဂျပန် ဟင်းလျာ ချက်ဖူးလား။", en: "Have you ever cooked Japanese food?", answer: "日本料理を作ったことがありますか。", highlight: "作ったことがありますか", alternatives: [], hints: [{ ja: "作る", reading: "つくる" }] },
    ],
  },
  // ------------------------------------------------------------ W5 D2 ---
  {
    id: "n5-g-tari-tari", level: "N5", week: 5, day: 2,
    pattern: "〜たり〜たり します", formation: "V1-たり、V2-たり + します",
    meaningEn: "do things like ~ and ~", meaningMy: "~လိုက် ~လိုက် ပြုလုပ်သည်",
    explanationEn: "Lists a few example actions, not all of them and in no special order: 日曜日は掃除をしたり、買い物に行ったりします (On Sundays I do things like cleaning and shopping). Make たり from the た-form and finish with します.",
    explanationMy: "လုပ်တဲ့ အရာတွေထဲက ဥပမာ တချို့ကိုပဲ အစဉ်မလိုက်ဘဲ ပြောတာပါ: 日曜日は掃除をしたり、買い物に行ったりします (တနင်္ဂနွေနေ့ဆို သန့်ရှင်းရေး လုပ်လိုက်၊ ဈေးဝယ် သွားလိုက် လုပ်တယ်)။ た-ပုံစံကနေ たり ကို လုပ်ပြီး နောက်ဆုံးမှာ します နဲ့ အဆုံးသတ်ပါ။",
    questions: [
      { id: "n5-g-tari-tari-q1", sentence: "休みの日は本を読んだり、音楽を（　）します。", options: ["聞くたり", "聞いたり", "聞いて", "聞いた"], answer: 1, full: "休みの日は本を読んだり、音楽を聞いたりします。", translationEn: "On days off I do things like reading and listening to music.", translationMy: "ပိတ်ရက်ဆို စာအုပ်ဖတ်လိုက်၊ သီချင်း နားထောင်လိုက် လုပ်တယ်။" },
      { id: "n5-g-tari-tari-q2", sentence: "昨日は友だちと話したり、ゲームをしたり（　）。", options: ["します", "ません", "しました", "たり"], answer: 2, full: "昨日は友だちと話したり、ゲームをしたりしました。", translationEn: "Yesterday I chatted and played games with friends.", translationMy: "မနေ့က သူငယ်ချင်းတွေနဲ့ စကားပြောလိုက်၊ ဂိမ်းကစားလိုက် လုပ်ခဲ့တယ်။" },
      { id: "n5-g-tari-tari-q3", sentence: "夏休みは海で（　）、山に登ったりしたいです。", options: ["泳ぐたり", "泳がたり", "泳いだ", "泳いだり"], answer: 3, full: "夏休みは海で泳いだり、山に登ったりしたいです。", translationEn: "In the summer holidays I want to do things like swimming in the sea and climbing mountains.", translationMy: "နွေရာသီ ပိတ်ရက်မှာ ပင်လယ်မှာ ရေကူးလိုက်၊ တောင်တက်လိုက် လုပ်ချင်တယ်။" },
    ],
    sakubun: [
      { id: "n5-g-tari-tari-s1", my: "ညဘက်ဆို တီဗီ ကြည့်လိုက်၊ စာအုပ် ဖတ်လိုက် လုပ်တယ်။", en: "In the evenings I do things like watching TV and reading.", answer: "夜はテレビを見たり、本を読んだりします。", highlight: "見たり、本を読んだり", alternatives: [], hints: [] },
      { id: "n5-g-tari-tari-s2", my: "မနေ့က ပန်းခြံမှာ လမ်းလျှောက်လိုက်၊ ဓာတ်ပုံ ရိုက်လိုက် လုပ်ခဲ့တယ်။", en: "Yesterday I walked in the park and took photos, among other things.", answer: "昨日は公園を散歩したり、写真を撮ったりしました。", highlight: "散歩したり、写真を撮ったり", alternatives: [], hints: [{ ja: "撮る", reading: "とる" }] },
      { id: "n5-g-tari-tari-s3", my: "ပိတ်ရက်ဆို သီချင်းဆိုလိုက်၊ ဂီတာ တီးလိုက် လုပ်တယ်။", en: "On days off I do things like singing and playing the guitar.", answer: "休みの日は歌を歌ったり、ギターをひいたりします。", highlight: "歌ったり、ギターをひいたり", alternatives: [], hints: [{ ja: "歌う", reading: "うたう" }] },
    ],
  },
  // ------------------------------------------------------------ W5 D3 ---
  {
    id: "n5-g-yori", level: "N5", week: 5, day: 3,
    pattern: "A は B より〜", formation: "A は B より + adjective ／ A と B と どちらが〜ですか",
    meaningEn: "A is more ~ than B", meaningMy: "A သည် B ထက် ပို၍ ~သည်",
    explanationEn: "より marks what you compare against: 東京は大阪より大きいです (Tokyo is bigger than Osaka). To ask which, say AとBとどちらが〜ですか and answer Aのほうが〜です.",
    explanationMy: "より က နှိုင်းယှဉ်တဲ့ အရာကို ပြပါတယ်: 東京は大阪より大きいです (တိုကျိုက အိုဆာကာထက် ကြီးတယ်)။ ဘယ်ဟာလဲ မေးချင်ရင် AとBとどちらが〜ですか လို့ မေးပြီး Aのほうが〜です လို့ ဖြေပါ။",
    questions: [
      { id: "n5-g-yori-q1", sentence: "今日は昨日（　）暑いです。", options: ["から", "より", "まで", "ほう"], answer: 1, full: "今日は昨日より暑いです。", translationEn: "Today is hotter than yesterday.", translationMy: "ဒီနေ့က မနေ့ကထက် ပူတယ်။" },
      { id: "n5-g-yori-q2", sentence: "「バスと電車と（　）が速いですか。」「電車のほうが速いです。」", options: ["どれ", "どこ", "どちら", "なに"], answer: 2, full: "「バスと電車とどちらが速いですか。」「電車のほうが速いです。」", translationEn: "\"Which is faster, the bus or the train?\" \"The train is faster.\"", translationMy: "\"ဘတ်စ်ကားနဲ့ ရထား ဘယ်ဟာ ပိုမြန်လဲ။\" \"ရထားက ပိုမြန်တယ်။\"" },
      { id: "n5-g-yori-q3", sentence: "「肉と魚とどちらが好きですか。」「魚の（　）が好きです。」", options: ["より", "から", "の", "ほう"], answer: 3, full: "「肉と魚とどちらが好きですか。」「魚のほうが好きです。」", translationEn: "\"Which do you like better, meat or fish?\" \"I like fish better.\"", translationMy: "\"အသားနဲ့ ငါး ဘယ်ဟာ ပိုကြိုက်လဲ။\" \"ငါးကို ပိုကြိုက်တယ်။\"" },
    ],
    sakubun: [
      { id: "n5-g-yori-s1", my: "ရန်ကုန်က မန္တလေးထက် ကြီးတယ်။", en: "Yangon is bigger than Mandalay.", answer: "ヤンゴンはマンダレーより大きいです。", highlight: "マンダレーより", alternatives: [], hints: [] },
      { id: "n5-g-yori-s2", my: "ကော်ဖီနဲ့ လက်ဖက်ရည် ဘယ်ဟာ ပိုကြိုက်လဲ။", en: "Which do you like better, coffee or tea?", answer: "コーヒーとお茶とどちらが好きですか。", highlight: "どちらが", alternatives: ["コーヒーと紅茶とどちらが好きですか。"], hints: [] },
      { id: "n5-g-yori-s3", my: "ညီမလေးက ကျွန်မထက် အရပ်ရှည်တယ်။", en: "My younger sister is taller than me.", answer: "妹は私より背が高いです。", highlight: "私より", alternatives: [], hints: [{ ja: "背", reading: "せ" }] },
    ],
  },
  // ------------------------------------------------------------ W5 D4 ---
  {
    id: "n5-g-ichiban", level: "N5", week: 5, day: 4,
    pattern: "〜の中で〜が いちばん〜", formation: "N（グループ）の中で + X が いちばん + adjective",
    meaningEn: "X is the most ~ of (a group)", meaningMy: "(အုပ်စု)ထဲတွင် X သည် အ~ဆုံး ဖြစ်သည်",
    explanationEn: "いちばん (一番) means most: 家族の中で父がいちばん背が高いです (My father is the tallest in my family). Ask with 〜の中で何／だれ／どこ／いつがいちばん〜ですか.",
    explanationMy: "いちばん (一番) က 'အ~ဆုံး' ပါ: 家族の中で父がいちばん背が高いです (မိသားစုထဲမှာ အဖေက အရပ်အရှည်ဆုံး)။ မေးချင်ရင် 〜の中で何／だれ／どこ／いつがいちばん〜ですか လို့ မေးပါ။",
    questions: [
      { id: "n5-g-ichiban-q1", sentence: "果物の中で、りんごが（　）好きです。", options: ["より", "いちばん", "ほう", "どちら"], answer: 1, full: "果物の中で、りんごがいちばん好きです。", translationEn: "Of all fruits, I like apples the most.", translationMy: "သစ်သီးတွေထဲမှာ ပန်းသီးကို အကြိုက်ဆုံးပဲ။" },
      { id: "n5-g-ichiban-q2", sentence: "クラスの（　）で、だれがいちばん背が高いですか。", options: ["間", "上", "中", "前"], answer: 2, full: "クラスの中で、だれがいちばん背が高いですか。", translationEn: "Who is the tallest in the class?", translationMy: "အတန်းထဲမှာ ဘယ်သူက အရပ်အရှည်ဆုံးလဲ။" },
      { id: "n5-g-ichiban-q3", sentence: "「一年で（　）がいちばん好きですか。」「春がいちばん好きです。」", options: ["どれ", "だれ", "どこ", "いつ"], answer: 3, full: "「一年でいつがいちばん好きですか。」「春がいちばん好きです。」", translationEn: "\"Which time of year do you like best?\" \"I like spring best.\"", translationMy: "\"တစ်နှစ်ထဲမှာ ဘယ်အချိန်ကို အကြိုက်ဆုံးလဲ။\" \"နွေဦးကို အကြိုက်ဆုံးပဲ။\"" },
    ],
    sakubun: [
      { id: "n5-g-ichiban-s1", my: "မိသားစုထဲမှာ အမေက အစောဆုံး အိပ်ရာထတယ်။", en: "In my family, my mother gets up the earliest.", answer: "家族の中で母がいちばん早く起きます。", highlight: "いちばん早く", alternatives: [], hints: [] },
      { id: "n5-g-ichiban-s2", my: "ဂျပန် ဟင်းလျာထဲမှာ ဘာကို အကြိုက်ဆုံးလဲ။", en: "Which Japanese dish do you like best?", answer: "日本料理の中で何がいちばん好きですか。", highlight: "何がいちばん", alternatives: [], hints: [] },
      { id: "n5-g-ichiban-s3", my: "ဒီဆိုင်မှာ ဒီ ကိတ်မုန့်က အရသာ အရှိဆုံးပဲ။", en: "This cake is the most delicious in this shop.", answer: "この店で、このケーキがいちばんおいしいです。", highlight: "いちばんおいしい", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W5 D5 ---
  {
    id: "n5-g-ga-suki", level: "N5", week: 5, day: 5,
    pattern: "〜が 好きです／上手です", formation: "N が + 好き・きらい・上手・下手 です",
    meaningEn: "like / be good at ~ (with が)", meaningMy: "~ကို ကြိုက်သည် / ~တွင် တော်သည်",
    explanationEn: "好き (like), きらい (dislike), 上手 (good at) and 下手 (bad at) take が for their object: 私はサッカーが好きです. They are な-adjectives, so the negative is 好きじゃありません. Use 上手 about other people; said about yourself it can sound like boasting.",
    explanationMy: "好き (ကြိုက်)၊ きらい (မုန်း)၊ 上手 (တော်)၊ 下手 (ညံ့) တို့က ကံကို が နဲ့ ပြပါတယ်: 私はサッカーが好きです (ဘောလုံး ကြိုက်တယ်)။ な-နာမဝိသေသနတွေမို့ အငြင်းက 好きじゃありません (မကြိုက်ဘူး) ပါ။ 上手 ကို တခြားလူအတွက် သုံးပါ၊ ကိုယ့်ကိုယ်ကို ပြောရင် ကြွားသလို ဖြစ်တတ်ပါတယ်။",
    questions: [
      { id: "n5-g-ga-suki-q1", sentence: "私は甘いもの（　）好きです。", options: ["を", "が", "に", "で"], answer: 1, full: "私は甘いものが好きです。", translationEn: "I like sweet things.", translationMy: "ကျွန်တော် အချိုတွေ ကြိုက်တယ်။" },
      { id: "n5-g-ga-suki-q2", sentence: "田中さんは歌が（　）ですね。", options: ["上手な", "上手に", "上手", "上手の"], answer: 2, full: "田中さんは歌が上手ですね。", translationEn: "Mr Tanaka is good at singing, isn't he?", translationMy: "တာနာကာစံက သီချင်းဆို တော်တယ်နော်။" },
      { id: "n5-g-ga-suki-q3", sentence: "私は野菜があまり（　）。", options: ["好きくないです", "好きません", "好きじゃありません", "好きでした"], answer: 2, full: "私は野菜があまり好きじゃありません。", translationEn: "I don't like vegetables very much.", translationMy: "ကျွန်တော် ဟင်းသီးဟင်းရွက် သိပ် မကြိုက်ဘူး။" },
    ],
    sakubun: [
      { id: "n5-g-ga-suki-s1", my: "ကျွန်တော် ဘောလုံး ကြိုက်တယ်။", en: "I like football.", answer: "私はサッカーが好きです。", highlight: "サッカーが好き", alternatives: [], hints: [] },
      { id: "n5-g-ga-suki-s2", my: "ညီလေးက ပုံဆွဲ တော်တယ်။", en: "My younger brother is good at drawing.", answer: "弟は絵が上手です。", highlight: "絵が上手", alternatives: [], hints: [{ ja: "絵", reading: "え" }, { ja: "上手", reading: "じょうず" }] },
      { id: "n5-g-ga-suki-s3", my: "ကျွန်မ ခွေး သိပ် မကြိုက်ဘူး။", en: "I don't like dogs very much.", answer: "私は犬があまり好きじゃありません。", highlight: "好きじゃありません", alternatives: ["私は犬があまり好きではありません。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W5 D6 ---
  {
    id: "n5-g-toki", level: "N5", week: 5, day: 6,
    pattern: "〜とき", formation: "V（る／た）・い-adj・な-adj な・N の + とき",
    meaningEn: "when ~; at the time of ~", meaningMy: "~သည့်အခါ",
    explanationEn: "とき means when: 子どものとき (as a child), 暇なとき (when I'm free), 寒いとき (when it's cold). With verbs, the る-form means the action hasn't happened yet (日本へ行くとき, on the way to Japan) and the た-form means it already has (日本へ行ったとき, when I was in Japan).",
    explanationMy: "とき က 'အခါ၊ တုန်းက' ပါ: 子どものとき (ကလေးတုန်းက)၊ 暇なとき (အားတဲ့အခါ)၊ 寒いとき (အေးတဲ့အခါ)။ ကြိယာနဲ့ဆိုရင် る-ပုံစံက မဖြစ်သေးခင် (日本へ行くとき = ဂျပန်ကို သွားတုန်း)၊ た-ပုံစံက ဖြစ်ပြီးနောက် (日本へ行ったとき = ဂျပန်ရောက်တုန်း) ကို ပြပါတယ်။",
    questions: [
      { id: "n5-g-toki-q1", sentence: "子ども（　）とき、よくこの公園で遊びました。", options: ["の", "な", "に", "で"], answer: 0, full: "子どものとき、よくこの公園で遊びました。", translationEn: "When I was a child, I often played in this park.", translationMy: "ကလေးတုန်းက ဒီ ပန်းခြံမှာ ခဏခဏ ကစားခဲ့တယ်။" },
      { id: "n5-g-toki-q2", sentence: "暇（　）とき、何をしますか。", options: ["の", "な", "に", "だ"], answer: 1, full: "暇なとき、何をしますか。", translationEn: "What do you do when you're free?", translationMy: "အားတဲ့အခါ ဘာလုပ်လဲ။" },
      { id: "n5-g-toki-q3", sentence: "道が（　）とき、人に聞きます。", options: ["わからなくて", "わからないの", "わからない", "わからないな"], answer: 2, full: "道がわからないとき、人に聞きます。", translationEn: "When I don't know the way, I ask someone.", translationMy: "လမ်း မသိတဲ့အခါ လူကို မေးတယ်။" },
    ],
    sakubun: [
      { id: "n5-g-toki-s1", my: "ကလေးတုန်းက ရန်ကုန်မှာ နေခဲ့တယ်။", en: "When I was a child, I lived in Yangon.", answer: "子どものとき、ヤンゴンに住んでいました。", highlight: "子どものとき", alternatives: [], hints: [{ ja: "住む", reading: "すむ" }] },
      { id: "n5-g-toki-s2", my: "ခေါင်းကိုက်တဲ့အခါ ဒီဆေးကို သောက်ပါ။", en: "Take this medicine when you have a headache.", answer: "頭が痛いとき、この薬を飲んでください。", highlight: "痛いとき", alternatives: [], hints: [{ ja: "痛い", reading: "いたい" }] },
      { id: "n5-g-toki-s3", my: "အားတဲ့အခါ ဂျပန်စာ လေ့လာတယ်။", en: "When I'm free, I study Japanese.", answer: "暇なとき、日本語を勉強します。", highlight: "暇なとき", alternatives: ["ひまなとき、日本語を勉強します。"], hints: [{ ja: "暇", reading: "ひま" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D1 ---
  {
    id: "n5-g-deshou", level: "N5", week: 6, day: 1,
    pattern: "〜でしょう", formation: "V・い-adj（普通形）／ な-adj・N + でしょう",
    meaningEn: "probably ~ (a guess); ~, right?", meaningMy: "~လိမ့်မည် (ခန့်မှန်းခြင်း)",
    explanationEn: "でしょう marks a guess: 明日は雨でしょう (It'll probably rain tomorrow). It's the weather forecast's favourite word. Said with rising intonation (〜でしょう？) it checks that the listener agrees: …, right?",
    explanationMy: "でしょう က ခန့်မှန်းတာကို ပြပါတယ်: 明日は雨でしょう (မနက်ဖြန် မိုးရွာလိမ့်မယ်)။ မိုးလေဝသ ခန့်မှန်းချက်တွေမှာ အသုံးများပါတယ်။ အသံ မြှင့်ပြီး 〜でしょう？ လို့ ပြောရင် 'ဟုတ်တယ်မလား' လို့ အတည်ပြု မေးတာ ဖြစ်ပါတယ်။",
    questions: [
      { id: "n5-g-deshou-q1", sentence: "明日は雨が（　）でしょう。", options: ["降ります", "降る", "降って", "降った"], answer: 1, full: "明日は雨が降るでしょう。", translationEn: "It will probably rain tomorrow.", translationMy: "မနက်ဖြန် မိုးရွာလိမ့်မယ်။" },
      { id: "n5-g-deshou-q2", sentence: "北海道の冬はとても（　）でしょう。", options: ["寒いです", "寒くて", "寒い", "寒かったです"], answer: 2, full: "北海道の冬はとても寒いでしょう。", translationEn: "Winter in Hokkaido must be very cold.", translationMy: "ဟော့ကိုင်းဒိုးရဲ့ ဆောင်းရာသီက အရမ်း အေးမှာပဲ။" },
      { id: "n5-g-deshou-q3", sentence: "田中さんは今日、来ない（　）。", options: ["ましょう", "ません", "ください", "でしょう"], answer: 3, full: "田中さんは今日、来ないでしょう。", translationEn: "Mr Tanaka probably won't come today.", translationMy: "တာနာကာစံ ဒီနေ့ လာမှာ မဟုတ်လောက်ဘူး။" },
    ],
    sakubun: [
      { id: "n5-g-deshou-s1", my: "မနက်ဖြန် နေသာလိမ့်မယ်။", en: "It'll probably be sunny tomorrow.", answer: "明日は晴れるでしょう。", highlight: "晴れるでしょう", alternatives: ["明日は晴れでしょう。"], hints: [{ ja: "晴れる", reading: "はれる" }] },
      { id: "n5-g-deshou-s2", my: "ဒီ စာမေးပွဲက လွယ်လိမ့်မယ်။", en: "This test will probably be easy.", answer: "このテストは簡単でしょう。", highlight: "簡単でしょう", alternatives: [], hints: [{ ja: "簡単", reading: "かんたん" }] },
      { id: "n5-g-deshou-s3", my: "သူ အခု အိမ်မှာ ရှိလိမ့်မယ်။", en: "He's probably at home now.", answer: "彼は今、家にいるでしょう。", highlight: "いるでしょう", alternatives: ["彼は今家にいるでしょう。"], hints: [{ ja: "彼", reading: "かれ" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D2 ---
  {
    id: "n5-g-to-omou", level: "N5", week: 6, day: 2,
    pattern: "〜と 思います", formation: "普通形 + と 思います（な-adj・N + だと 思います）",
    meaningEn: "I think (that) ~", meaningMy: "~ဟု ထင်သည်",
    explanationEn: "と思います gives your opinion or guess softly: この本はおもしろいと思います (I think this book is interesting). Use the plain form before と, adding だ after な-adjectives and nouns: 便利だと思います. Ask for someone's opinion with 〜をどう思いますか.",
    explanationMy: "と思います က ကိုယ့်အမြင် ဒါမှမဟုတ် ခန့်မှန်းချက်ကို ပျော့ပျော့ ပြောတာပါ: この本はおもしろいと思います (ဒီ စာအုပ်က စိတ်ဝင်စားစရာ ကောင်းတယ်လို့ ထင်တယ်)။ と ရှေ့မှာ ရိုးရိုးပုံစံ သုံးပြီး な-နာမဝိသေသန၊ နာမ်ဆိုရင် だ ထည့်ပါ: 便利だと思います။ သူများရဲ့ အမြင် မေးရင် 〜をどう思いますか လို့ မေးပါ။",
    questions: [
      { id: "n5-g-to-omou-q1", sentence: "明日は雨が降る（　）思います。", options: ["を", "と", "が", "に"], answer: 1, full: "明日は雨が降ると思います。", translationEn: "I think it will rain tomorrow.", translationMy: "မနက်ဖြန် မိုးရွာမယ်လို့ ထင်တယ်။" },
      { id: "n5-g-to-omou-q2", sentence: "このレストランはとても（　）と思います。", options: ["おいしいです", "おいしくて", "おいしいだ", "おいしい"], answer: 3, full: "このレストランはとてもおいしいと思います。", translationEn: "I think this restaurant is very good.", translationMy: "ဒီ စားသောက်ဆိုင်က အရမ်း အရသာရှိတယ်လို့ ထင်တယ်။" },
      { id: "n5-g-to-omou-q3", sentence: "地下鉄はとても（　）と思います。", options: ["便利", "便利な", "便利だ", "便利です"], answer: 2, full: "地下鉄はとても便利だと思います。", translationEn: "I think the subway is very convenient.", translationMy: "မြေအောက်ရထားက အရမ်း အဆင်ပြေတယ်လို့ ထင်တယ်။" },
    ],
    sakubun: [
      { id: "n5-g-to-omou-s1", my: "ဒီ ရုပ်ရှင်က စိတ်ဝင်စားစရာ ကောင်းတယ်လို့ ထင်တယ်။", en: "I think this film is interesting.", answer: "この映画はおもしろいと思います。", highlight: "おもしろいと思います", alternatives: [], hints: [] },
      { id: "n5-g-to-omou-s2", my: "တာနာကာစံ မနက်ဖြန် လာမယ်လို့ ထင်တယ်။", en: "I think Mr Tanaka will come tomorrow.", answer: "田中さんは明日来ると思います。", highlight: "来ると思います", alternatives: ["明日、田中さんは来ると思います。"], hints: [] },
      { id: "n5-g-to-omou-s3", my: "ဒီ အဘိဓာန်က အသုံးဝင်တယ်လို့ ထင်တယ်။", en: "I think this dictionary is handy.", answer: "この辞書は便利だと思います。", highlight: "便利だと思います", alternatives: [], hints: [{ ja: "便利", reading: "べんり" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D3 ---
  {
    id: "n5-g-tsumori", level: "N5", week: 6, day: 3,
    pattern: "〜つもりです", formation: "V-る形 ／ V-ない形 + つもりです",
    meaningEn: "intend to ~; plan to ~", meaningMy: "~ရန် ရည်ရွယ်သည်",
    explanationEn: "V-る + つもりです states a plan you've already made: 来年、日本へ行くつもりです (I plan to go to Japan next year). For a plan not to do something, use V-ない + つもりです.",
    explanationMy: "V-る + つもりです က ဆုံးဖြတ်ထားပြီးသား အစီအစဉ်ကို ပြောတာပါ: 来年、日本へ行くつもりです (နောက်နှစ် ဂျပန် သွားဖို့ ရည်ရွယ်ထားတယ်)။ မလုပ်ဖို့ ရည်ရွယ်ရင် V-ない + つもりです ကို သုံးပါ။",
    questions: [
      { id: "n5-g-tsumori-q1", sentence: "夏休みに国へ（　）つもりです。", options: ["帰ります", "帰る", "帰って", "帰った"], answer: 1, full: "夏休みに国へ帰るつもりです。", translationEn: "I plan to go back to my country in the summer holidays.", translationMy: "နွေရာသီ ပိတ်ရက်မှာ ကိုယ့်နိုင်ငံကို ပြန်ဖို့ ရည်ရွယ်ထားတယ်။" },
      { id: "n5-g-tsumori-q2", sentence: "もうたばこは（　）つもりです。", options: ["吸う", "吸って", "吸わない", "吸った"], answer: 2, full: "もうたばこは吸わないつもりです。", translationEn: "I'm not going to smoke any more.", translationMy: "ဆေးလိပ် မသောက်တော့ဖို့ ဆုံးဖြတ်ထားတယ်။" },
      { id: "n5-g-tsumori-q3", sentence: "「週末は何をするつもりですか。」「友だちと山に（　）つもりです。」", options: ["登ります", "登って", "登った", "登る"], answer: 3, full: "「週末は何をするつもりですか。」「友だちと山に登るつもりです。」", translationEn: "\"What are you planning to do at the weekend?\" \"I'm planning to climb a mountain with friends.\"", translationMy: "\"စနေတနင်္ဂနွေမှာ ဘာလုပ်ဖို့ ရည်ရွယ်ထားလဲ။\" \"သူငယ်ချင်းတွေနဲ့ တောင်တက်ဖို့ ရည်ရွယ်ထားတယ်။\"" },
    ],
    sakubun: [
      { id: "n5-g-tsumori-s1", my: "နောက်နှစ် ဂျပန်ကို သွားဖို့ ရည်ရွယ်ထားတယ်။", en: "I plan to go to Japan next year.", answer: "来年、日本へ行くつもりです。", highlight: "行くつもりです", alternatives: ["来年、日本に行くつもりです。"], hints: [] },
      { id: "n5-g-tsumori-s2", my: "ဒီည ဘယ်ကိုမှ မသွားဖို့ စဉ်းစားထားတယ်။", en: "I'm not planning to go anywhere tonight.", answer: "今晩はどこへも行かないつもりです。", highlight: "行かないつもりです", alternatives: ["今晩はどこにも行かないつもりです。"], hints: [{ ja: "今晩", reading: "こんばん" }] },
      { id: "n5-g-tsumori-s3", my: "ဒီနှစ် ဂျပန်စာ စာမေးပွဲ ဖြေဖို့ ရည်ရွယ်ထားတယ်။", en: "I plan to take a Japanese exam this year.", answer: "今年、日本語の試験を受けるつもりです。", highlight: "受けるつもりです", alternatives: [], hints: [{ ja: "試験", reading: "しけん" }, { ja: "受ける", reading: "うける" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D4 ---
  {
    id: "n5-g-mae-ni-ato-de", level: "N5", week: 6, day: 4,
    pattern: "〜前に／〜た後で", formation: "V-る形 + 前に ／ V-た形 + 後で ／ N の + 前に・後で",
    meaningEn: "before ~ / after ~", meaningMy: "~မတိုင်မီ / ~ပြီးနောက်",
    explanationEn: "前に means before and takes the dictionary form, even about the past: 寝る前に歯を磨きます. 後で means after and takes the た-form: 食べた後で、散歩します. With nouns use の: 食事の前に, 授業の後で.",
    explanationMy: "前に က 'မတိုင်ခင်' ပါ၊ အတိတ်အကြောင်း ပြောရင်တောင် ကြိယာ မူရင်းပုံစံ သုံးပါတယ်: 寝る前に歯を磨きます (မအိပ်ခင် သွားတိုက်တယ်)။ 後で က 'ပြီးနောက်' ပါ၊ た-ပုံစံ သုံးပါတယ်: 食べた後で、散歩します (စားပြီးနောက် လမ်းလျှောက်တယ်)။ နာမ်နဲ့ဆိုရင် の ထည့်ပါ: 食事の前に၊ 授業の後で။",
    questions: [
      { id: "n5-g-mae-ni-ato-de-q1", sentence: "寝る（　）、歯を磨きます。", options: ["後で", "前に", "ながら", "たり"], answer: 1, full: "寝る前に、歯を磨きます。", translationEn: "I brush my teeth before going to bed.", translationMy: "မအိပ်ခင် သွားတိုက်တယ်။" },
      { id: "n5-g-mae-ni-ato-de-q2", sentence: "晩ご飯を（　）後で、テレビを見ます。", options: ["食べる", "食べた", "食べて", "食べない"], answer: 1, full: "晩ご飯を食べた後で、テレビを見ます。", translationEn: "After dinner, I watch TV.", translationMy: "ညစာ စားပြီးနောက် တီဗီ ကြည့်တယ်။" },
      { id: "n5-g-mae-ni-ato-de-q3", sentence: "授業の（　）、先生に質問しました。", options: ["後ろで", "後の", "後で", "後を"], answer: 2, full: "授業の後で、先生に質問しました。", translationEn: "After class, I asked the teacher a question.", translationMy: "အတန်းပြီးနောက် ဆရာ့ကို မေးခွန်း မေးခဲ့တယ်။" },
    ],
    sakubun: [
      { id: "n5-g-mae-ni-ato-de-s1", my: "မအိပ်ခင် စာအုပ် ဖတ်တယ်။", en: "I read before going to sleep.", answer: "寝る前に、本を読みます。", highlight: "寝る前に", alternatives: [], hints: [] },
      { id: "n5-g-mae-ni-ato-de-s2", my: "အလုပ်ပြီးနောက် သူငယ်ချင်းနဲ့ ထမင်းစားခဲ့တယ်။", en: "After work I had a meal with a friend.", answer: "仕事の後で、友だちとご飯を食べました。", highlight: "仕事の後で", alternatives: ["仕事が終わった後で、友だちとご飯を食べました。"], hints: [] },
      { id: "n5-g-mae-ni-ato-de-s3", my: "ရုပ်ရှင်ကြည့်ပြီးနောက် ကော်ဖီ သောက်ကြမလား။", en: "Shall we have coffee after the film?", answer: "映画を見た後で、コーヒーを飲みませんか。", highlight: "見た後で", alternatives: [], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W6 D5 ---
  {
    id: "n5-g-nagara", level: "N5", week: 6, day: 5,
    pattern: "〜ながら", formation: "V-ます形 + ながら、V",
    meaningEn: "while ~ing (two things at once)", meaningMy: "~ရင်း ~သည်",
    explanationEn: "The ます-stem + ながら means one person doing two things at the same time: 音楽を聞きながら勉強します (I study while listening to music). The main action comes last.",
    explanationMy: "V-ます stem + ながら က တစ်ယောက်တည်း လုပ်ရပ် နှစ်ခုကို တစ်ပြိုင်နက် လုပ်တာပါ: 音楽を聞きながら勉強します (သီချင်း နားထောင်ရင်း စာကျက်တယ်)။ အဓိက လုပ်ရပ်ကို နောက်မှာ ထားပါ။",
    questions: [
      { id: "n5-g-nagara-q1", sentence: "音楽を（　）ながら、勉強します。", options: ["聞く", "聞き", "聞いて", "聞いた"], answer: 1, full: "音楽を聞きながら、勉強します。", translationEn: "I study while listening to music.", translationMy: "သီချင်း နားထောင်ရင်း စာကျက်တယ်။" },
      { id: "n5-g-nagara-q2", sentence: "父はいつも新聞を読み（　）、朝ご飯を食べます。", options: ["たり", "てから", "ながら", "前に"], answer: 2, full: "父はいつも新聞を読みながら、朝ご飯を食べます。", translationEn: "My father always eats breakfast while reading the newspaper.", translationMy: "အဖေက အမြဲ သတင်းစာ ဖတ်ရင်း မနက်စာ စားတယ်။" },
      { id: "n5-g-nagara-q3", sentence: "歩き（　）スマホを見てはいけません。", options: ["てから", "たり", "まで", "ながら"], answer: 3, full: "歩きながらスマホを見てはいけません。", translationEn: "You mustn't look at your phone while walking.", translationMy: "လမ်းလျှောက်ရင်း ဖုန်း မကြည့်ရဘူး။" },
    ],
    sakubun: [
      { id: "n5-g-nagara-s1", my: "တီဗီ ကြည့်ရင်း ထမင်းစားတယ်။", en: "I eat while watching TV.", answer: "テレビを見ながら、ご飯を食べます。", highlight: "見ながら", alternatives: [], hints: [] },
      { id: "n5-g-nagara-s2", my: "သီချင်းဆိုရင်း ဟင်းချက်တယ်။", en: "I cook while singing.", answer: "歌を歌いながら、料理をします。", highlight: "歌いながら", alternatives: [], hints: [{ ja: "歌う", reading: "うたう" }] },
      { id: "n5-g-nagara-s3", my: "အလုပ်လုပ်ရင်း ဂျပန်စာ လေ့လာနေတယ်။", en: "I'm studying Japanese while working.", answer: "働きながら、日本語を勉強しています。", highlight: "働きながら", alternatives: [], hints: [{ ja: "働く", reading: "はたらく" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D6 ---
  {
    id: "n5-g-kara-ga", level: "N5", week: 6, day: 6,
    pattern: "〜から（理由）／〜が（でも）", formation: "S1 + から、S2（理由）／ S1 + が、S2（逆のこと）",
    meaningEn: "because ~ / ~, but ~", meaningMy: "~သောကြောင့် / ~သော်လည်း",
    explanationEn: "から after a sentence gives the reason: 雨ですから、タクシーで帰ります (It's raining, so I'll take a taxi home). が joins two contrasting sentences: 日本語は難しいですが、おもしろいです (Japanese is hard, but interesting). Here both follow the polite form.",
    explanationMy: "ဝါကျနောက်က から က အကြောင်းပြချက်ကို ပြပါတယ်: 雨ですから、タクシーで帰ります (မိုးရွာနေလို့ တက္ကစီနဲ့ ပြန်မယ်)။ が က ဆန့်ကျင်ဘက် ဝါကျ နှစ်ခုကို ဆက်ပါတယ်: 日本語は難しいですが、おもしろいです (ဂျပန်စာက ခက်ပေမဲ့ စိတ်ဝင်စားစရာ ကောင်းတယ်)။ ဒီမှာ နှစ်ခုလုံးကို ယဉ်ကျေးပုံစံနောက်မှာ ထားပါတယ်။",
    questions: [
      { id: "n5-g-kara-ga-q1", sentence: "時間がありません（　）、タクシーで行きましょう。", options: ["が", "から", "まで", "より"], answer: 1, full: "時間がありませんから、タクシーで行きましょう。", translationEn: "We don't have time, so let's take a taxi.", translationMy: "အချိန် မရှိလို့ တက္ကစီနဲ့ သွားကြစို့။" },
      { id: "n5-g-kara-ga-q2", sentence: "この店の料理はおいしいです（　）、ちょっと高いです。", options: ["から", "と", "が", "まで"], answer: 2, full: "この店の料理はおいしいですが、ちょっと高いです。", translationEn: "The food at this restaurant is good, but a bit expensive.", translationMy: "ဒီဆိုင်က ဟင်းက စားလို့ ကောင်းပေမဲ့ နည်းနည်း ဈေးကြီးတယ်။" },
      { id: "n5-g-kara-ga-q3", sentence: "「どうして食べないんですか。」「おなかがいっぱいです（　）。」", options: ["が", "でも", "より", "から"], answer: 3, full: "「どうして食べないんですか。」「おなかがいっぱいですから。」", translationEn: "\"Why aren't you eating?\" \"Because I'm full.\"", translationMy: "\"ဘာလို့ မစားတာလဲ။\" \"ဗိုက်ပြည့်နေလို့ပါ။\"" },
    ],
    sakubun: [
      { id: "n5-g-kara-ga-s1", my: "ပင်ပန်းလို့ စောစော အိပ်မယ်။", en: "I'm tired, so I'll go to bed early.", answer: "疲れましたから、早く寝ます。", highlight: "疲れましたから", alternatives: ["疲れたから、早く寝ます。"], hints: [{ ja: "疲れる", reading: "つかれる" }] },
      { id: "n5-g-kara-ga-s2", my: "ဒီ အိတ်က လှပေမဲ့ လေးတယ်။", en: "This bag is nice, but heavy.", answer: "このかばんはきれいですが、重いです。", highlight: "きれいですが", alternatives: [], hints: [{ ja: "重い", reading: "おもい" }] },
      { id: "n5-g-kara-ga-s3", my: "မိုးရွာနေလို့ ထီး ယူသွားပါ။", en: "It's raining, so take an umbrella.", answer: "雨が降っていますから、傘を持って行ってください。", highlight: "降っていますから", alternatives: [], hints: [{ ja: "持って行く", reading: "もっていく" }] },
    ],
  },
];
