// N3 grammar, weeks 1–3 (days 1–6; day 7 is review). Original sentences.
// Burmese text is a draft until reviewed by a native speaker.

import type { GrammarPattern } from "../types";

export const N3_GRAMMAR: GrammarPattern[] = [
  // ------------------------------------------------------------ W1 D1 ---
  {
    id: "n3-g-te-bakari", level: "N3", week: 1, day: 1,
    pattern: "〜てばかりいる", formation: "V-て + ばかりいる",
    meaningEn: "do nothing but ~", meaningMy: "~ချည်းပဲ လုပ်နေသည်",
    explanationEn: "Says someone keeps doing one thing and nothing else. It usually carries criticism or complaint.",
    explanationMy: "တစ်ခုတည်းကိုပဲ အမြဲလုပ်နေတယ်ဆိုတာကို ပြောတဲ့အခါ သုံးပါတယ်။ များသောအားဖြင့် မကျေနပ်ခြင်း၊ ဝေဖန်ခြင်း အဓိပ္ပာယ် ပါပါတယ်။",
    questions: [
      { id: "n3-g-te-bakari-q1", sentence: "弟は勉強しないで、ゲームを（　）。", options: ["するばかりいる", "したばかりいる", "してばかりいる", "してばかりある"], answer: 2, full: "弟は勉強しないで、ゲームをしてばかりいる。", translationEn: "My younger brother doesn't study; he does nothing but play games.", translationMy: "ညီလေးက စာမကျက်ဘဲ ဂိမ်းပဲ ကစားနေတယ်။" },
      { id: "n3-g-te-bakari-q2", sentence: "母は最近、テレビを見て（　）、全然運動しない。", options: ["ばかりいて", "ばかりあって", "ところで", "うちに"], answer: 0, full: "母は最近、テレビを見てばかりいて、全然運動しない。", translationEn: "Lately my mother just watches TV and doesn't exercise at all.", translationMy: "အမေက အခုတလော တီဗီပဲ ကြည့်နေပြီး လေ့ကျင့်ခန်း လုံးဝ မလုပ်ဘူး။" },
      { id: "n3-g-te-bakari-q3", sentence: "文句を言って（　）いないで、自分で何とかしなさい。", options: ["ところ", "最中", "うち", "ばかり"], answer: 3, full: "文句を言ってばかりいないで、自分で何とかしなさい。", translationEn: "Stop just complaining and do something about it yourself.", translationMy: "ညည်းညူနေရုံပဲ မနေနဲ့၊ ကိုယ်တိုင် တစ်ခုခု ဖြေရှင်းပါ။" },
    ],
    sakubun: [
      { id: "n3-g-te-bakari-s1", my: "သူက အလုပ်မလုပ်ဘဲ အိပ်နေတာချည်းပဲ။", en: "He doesn't work; he does nothing but sleep.", answer: "彼は働かないで、寝てばかりいる。", highlight: "寝てばかりいる", alternatives: ["彼は仕事をしないで、寝てばかりいる。"], hints: [{ ja: "働く", reading: "はたらく" }] },
      { id: "n3-g-te-bakari-s2", my: "ငိုနေတာချည်းပဲ မနေဘဲ ဘာဖြစ်လဲ ပြောပြပါ။", en: "Don't just keep crying — tell me what happened.", answer: "泣いてばかりいないで、何があったか話してください。", highlight: "泣いてばかりいない", alternatives: ["泣いてばかりいないで、何があったか教えてください。"], hints: [{ ja: "泣く", reading: "なく" }] },
      { id: "n3-g-te-bakari-s3", my: "ကျွန်တော့်သူငယ်ချင်းက ဖုန်းပဲ ကြည့်နေတယ်။", en: "My friend does nothing but look at his phone.", answer: "友達はスマホを見てばかりいる。", highlight: "見てばかりいる", alternatives: ["友達は携帯を見てばかりいる。"], hints: [{ ja: "携帯", reading: "けいたい" }] },
    ],
  },
  {
    id: "n3-g-tokoro-da", level: "N3", week: 1, day: 1,
    pattern: "〜ところだ", formation: "V-る / V-ている / V-た + ところだ",
    meaningEn: "be about to / be in the middle of / have just ~", meaningMy: "~တော့မလို့ / ~နေတုန်း / ~ပြီးခါစ",
    explanationEn: "Marks the exact stage of an action: る-form = about to start, ている-form = in the middle of it, た-form = just finished.",
    explanationMy: "လုပ်ရပ်တစ်ခုရဲ့ အဆင့်ကို ပြပါတယ်။ る ပုံစံ = စတော့မယ်၊ ている ပုံစံ = လုပ်နေတုန်း၊ た ပုံစံ = ခုပဲ ပြီးသွားတယ်။",
    questions: [
      { id: "n3-g-tokoro-da-q1", sentence: "今から晩ご飯を（　）ところなんだけど、一緒にどう？", options: ["食べた", "食べる", "食べている", "食べて"], answer: 1, full: "今から晩ご飯を食べるところなんだけど、一緒にどう？", translationEn: "I'm just about to have dinner — want to join me?", translationMy: "အခု ညစာ စားတော့မလို့၊ အတူတူ စားမလား။" },
      { id: "n3-g-tokoro-da-q2", sentence: "「宿題は終わった？」「今、（　）ところだよ。あと半分ぐらい残ってる。」", options: ["やった", "やる", "やっている", "やって"], answer: 2, full: "「宿題は終わった？」「今、やっているところだよ。あと半分ぐらい残ってる。」", translationEn: "\"Did you finish your homework?\" \"I'm doing it now. About half is left.\"", translationMy: "\"အိမ်စာ ပြီးပြီလား။\" \"အခု လုပ်နေတုန်းပါ။ တစ်ဝက်လောက် ကျန်သေးတယ်။\"" },
      { id: "n3-g-tokoro-da-q3", sentence: "電車はたった今（　）ところです。次の電車は10分後です。", options: ["出た", "出る", "出ている", "出て"], answer: 0, full: "電車はたった今出たところです。次の電車は10分後です。", translationEn: "The train has just left. The next one comes in ten minutes.", translationMy: "ရထားက ခုလေးတင် ထွက်သွားပြီ။ နောက်ရထားက ၁၀ မိနစ်နေရင် လာမယ်။" },
    ],
    sakubun: [
      { id: "n3-g-tokoro-da-s1", my: "ကျွန်တော် အခုမှ အိမ်ပြန်ရောက်တာပါ။", en: "I've just got home.", answer: "今、家に帰ってきたところです。", highlight: "帰ってきたところ", alternatives: ["ちょうど今、家に帰ったところです。"], hints: [{ ja: "ちょうど", reading: "ちょうど" }] },
      { id: "n3-g-tokoro-da-s2", my: "အခု ရေချိုးတော့မလို့။", en: "I'm just about to take a bath.", answer: "これからお風呂に入るところです。", highlight: "入るところ", alternatives: ["今からお風呂に入るところです。"], hints: [{ ja: "お風呂", reading: "おふろ" }] },
      { id: "n3-g-tokoro-da-s3", my: "အခု အစည်းအဝေး လုပ်နေတုန်းမို့ နောက်မှ ဖုန်းပြန်ဆက်မယ်။", en: "I'm in a meeting right now, so I'll call you back later.", answer: "今、会議をしているところなので、後で電話します。", highlight: "しているところ", alternatives: ["今、会議をしているところだから、後でかけ直します。"], hints: [{ ja: "会議", reading: "かいぎ" }, { ja: "かけ直す", reading: "かけなおす" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D2 ---
  {
    id: "n3-g-uchi-ni", level: "N3", week: 1, day: 2,
    pattern: "〜うちに", formation: "V-る / V-ない / V-ている / い-adj / な-adj な / N の + うちに",
    meaningEn: "while (still) ~; before ~ changes", meaningMy: "~နေတုန်း(မှာပဲ) / မ~ခင်",
    explanationEn: "Do something while a state lasts, before it changes (若いうちに, 暗くならないうちに). With 〜ているうちに it can also mean something changed while you were doing it, without noticing.",
    explanationMy: "အခြေအနေတစ်ခု မပြောင်းလဲခင် အချိန်ရှိတုန်း လုပ်ထားပါ ဆိုတဲ့ အဓိပ္ပာယ်ပါ (若いうちに = ငယ်တုန်းမှာ)။ 〜ているうちに ဆိုရင် လုပ်နေရင်းနဲ့ သတိမထားမိဘဲ ပြောင်းလဲသွားတာကိုလည်း ပြနိုင်ပါတယ်။",
    questions: [
      { id: "n3-g-uchi-ni-q1", sentence: "温かい（　）、早く食べてください。", options: ["最中に", "ところに", "までに", "うちに"], answer: 3, full: "温かいうちに、早く食べてください。", translationEn: "Please eat it quickly while it's still warm.", translationMy: "ပူနေတုန်း မြန်မြန် စားပါ။" },
      { id: "n3-g-uchi-ni-q2", sentence: "雨が（　）うちに、帰りましょう。", options: ["降る", "降らない", "降った", "降っている"], answer: 1, full: "雨が降らないうちに、帰りましょう。", translationEn: "Let's go home before it starts raining.", translationMy: "မိုးမရွာခင် ပြန်ကြရအောင်။" },
      { id: "n3-g-uchi-ni-q3", sentence: "音楽を聞いている（　）、いつの間にか寝てしまった。", options: ["たびに", "ところに", "うちに", "ついでに"], answer: 2, full: "音楽を聞いているうちに、いつの間にか寝てしまった。", translationEn: "While I was listening to music, I fell asleep before I knew it.", translationMy: "သီချင်း နားထောင်နေရင်းနဲ့ ဘယ်အချိန်က အိပ်ပျော်သွားမှန်း မသိလိုက်ဘူး။" },
    ],
    sakubun: [
      { id: "n3-g-uchi-ni-s1", my: "ငယ်တုန်းမှာ နိုင်ငံခြား အများကြီး သွားချင်တယ်။", en: "I want to travel abroad a lot while I'm young.", answer: "若いうちに、たくさん外国へ行きたい。", highlight: "若いうちに", alternatives: ["若いうちに、いろいろな国に行きたいです。"], hints: [{ ja: "外国", reading: "がいこく" }] },
      { id: "n3-g-uchi-ni-s2", my: "မမေ့ခင် မှတ်စုစာအုပ်ထဲ ရေးထားမယ်။", en: "I'll write it in my notebook before I forget.", answer: "忘れないうちに、ノートに書いておきます。", highlight: "忘れないうちに", alternatives: ["忘れないうちに、メモしておこう。"], hints: [{ ja: "忘れる", reading: "わすれる" }] },
      { id: "n3-g-uchi-ni-s3", my: "မိုးမချုပ်ခင် အိမ်ပြန်ရောက်ချင်တယ်။", en: "I want to get home before it gets dark.", answer: "暗くならないうちに、家に帰りたい。", highlight: "暗くならないうちに", alternatives: ["明るいうちに、家に帰りたい。"], hints: [{ ja: "暗い", reading: "くらい" }] },
    ],
  },
  {
    id: "n3-g-saichuu-ni", level: "N3", week: 1, day: 2,
    pattern: "〜最中に", formation: "N の / V-ている + 最中に",
    meaningEn: "right in the middle of ~", meaningMy: "~နေတုန်း အလယ်မှာပဲ",
    explanationEn: "Something (usually unexpected or disturbing) happens right at the height of an ongoing action. Stronger than 〜ているときに.",
    explanationMy: "လုပ်ရပ်တစ်ခု လုပ်နေတုန်း အလယ်မှာပဲ မမျှော်လင့်တာ (အများအားဖြင့် အနှောင့်အယှက်) ဖြစ်လာတာကို ပြောပါတယ်။ 〜ているときに ထက် အဓိပ္ပာယ် ပိုပြင်းပါတယ်။",
    questions: [
      { id: "n3-g-saichuu-ni-q1", sentence: "会議の（　）に、電話が鳴った。", options: ["最中", "うち", "まま", "ついで"], answer: 0, full: "会議の最中に、電話が鳴った。", translationEn: "The phone rang right in the middle of the meeting.", translationMy: "အစည်းအဝေး လုပ်နေတုန်း အလယ်မှာ ဖုန်းမြည်လာတယ်။" },
      { id: "n3-g-saichuu-ni-q2", sentence: "料理を（　）最中に、停電になった。", options: ["する", "した", "しない", "している"], answer: 3, full: "料理をしている最中に、停電になった。", translationEn: "The power went out right while I was cooking.", translationMy: "ချက်ပြုတ်နေတုန်း အလယ်မှာ မီးပျက်သွားတယ်။" },
      { id: "n3-g-saichuu-ni-q3", sentence: "試験の最中（　）、隣の人の携帯電話が鳴り出した。", options: ["で", "に", "を", "と"], answer: 1, full: "試験の最中に、隣の人の携帯電話が鳴り出した。", translationEn: "Right in the middle of the exam, the phone of the person next to me started ringing.", translationMy: "စာမေးပွဲ ဖြေနေတုန်း အလယ်မှာ ဘေးကလူရဲ့ ဖုန်း မြည်လာတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-saichuu-ni-s1", my: "ဘောလုံးပွဲ ကစားနေတုန်း အလယ်မှာ မိုးရွာလာတယ်။", en: "It started raining right in the middle of the soccer match.", answer: "サッカーの試合の最中に、雨が降ってきた。", highlight: "の最中に", alternatives: ["サッカーをしている最中に、雨が降り出した。"], hints: [{ ja: "試合", reading: "しあい" }] },
      { id: "n3-g-saichuu-ni-s2", my: "ရေချိုးနေတုန်း အလယ်မှာ ဧည့်သည် ရောက်လာတယ်။", en: "A visitor came right while I was taking a shower.", answer: "シャワーを浴びている最中に、お客さんが来た。", highlight: "浴びている最中に", alternatives: ["シャワーの最中に、お客さんが来ました。"], hints: [{ ja: "浴びる", reading: "あびる" }] },
      { id: "n3-g-saichuu-ni-s3", my: "အင်တာဗျူး လုပ်နေတုန်း အလယ်မှာ ဖုန်းမြည်လာလို့ ရှက်သွားတယ်။", en: "My phone rang right in the middle of the interview, and I was embarrassed.", answer: "面接の最中に携帯が鳴って、恥ずかしかった。", highlight: "面接の最中に", alternatives: ["面接をしている最中に電話が鳴って、恥ずかしかった。"], hints: [{ ja: "面接", reading: "めんせつ" }, { ja: "恥ずかしい", reading: "はずかしい" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D3 ---
  {
    id: "n3-g-ni-yotte", level: "N3", week: 1, day: 3,
    pattern: "〜によって／〜による", formation: "N + によって / N + による + N",
    meaningEn: "depending on ~; because of ~; by ~", meaningMy: "~ပေါ်မူတည်ပြီး / ~ကြောင့် / ~က (ပြုလုပ်သည်)",
    explanationEn: "Main uses: (1) depending on (人によって違う), (2) cause (台風による被害), (3) the doer in a passive sentence or a means. Before a noun, use による.",
    explanationMy: "အဓိက အသုံး ၃ မျိုး ရှိပါတယ်- (၁) ~ပေါ်မူတည်ပြီး ကွာခြားတယ် (人によって違う)၊ (၂) အကြောင်းရင်း (台風による被害 = မုန်တိုင်းကြောင့် ပျက်စီးမှု)၊ (၃) passive ဝါကျမှာ ပြုလုပ်သူ သို့မဟုတ် နည်းလမ်း။ နာမ်ရှေ့မှာ による ကို သုံးပါ။",
    questions: [
      { id: "n3-g-ni-yotte-q1", sentence: "考え方は人（　）違います。", options: ["について", "にとって", "によって", "に対して"], answer: 2, full: "考え方は人によって違います。", translationEn: "Ways of thinking differ from person to person.", translationMy: "တွေးခေါ်ပုံက လူတစ်ယောက်နဲ့ တစ်ယောက် ကွာခြားတယ်။" },
      { id: "n3-g-ni-yotte-q2", sentence: "これは大雨（　）被害の写真です。", options: ["による", "によって", "について", "に対する"], answer: 0, full: "これは大雨による被害の写真です。", translationEn: "This is a photo of the damage caused by the heavy rain.", translationMy: "ဒါက မိုးသည်းထန်မှုကြောင့် ဖြစ်တဲ့ ပျက်စီးမှု ဓာတ်ပုံပါ။" },
      { id: "n3-g-ni-yotte-q3", sentence: "この橋は100年前に、ある外国人技術者（　）設計された。", options: ["について", "にとって", "に対して", "によって"], answer: 3, full: "この橋は100年前に、ある外国人技術者によって設計された。", translationEn: "This bridge was designed 100 years ago by a foreign engineer.", translationMy: "ဒီတံတားကို လွန်ခဲ့တဲ့ နှစ် ၁၀၀ က နိုင်ငံခြားသား အင်ဂျင်နီယာ တစ်ယောက်က ဒီဇိုင်းဆွဲခဲ့တာပါ။" },
    ],
    sakubun: [
      { id: "n3-g-ni-yotte-s1", my: "ရာသီဥတုပေါ် မူတည်ပြီး အစီအစဉ် ပြောင်းနိုင်တယ်။", en: "The plan may change depending on the weather.", answer: "天気によって、予定が変わるかもしれません。", highlight: "天気によって", alternatives: ["天気によっては、予定を変更するかもしれません。"], hints: [{ ja: "予定", reading: "よてい" }, { ja: "変更", reading: "へんこう" }] },
      { id: "n3-g-ni-yotte-s2", my: "ငလျင်ကြောင့် အိမ်တွေ အများကြီး ပျက်စီးသွားတယ်။", en: "Many houses were destroyed by the earthquake.", answer: "地震によって、多くの家が壊れた。", highlight: "地震によって", alternatives: ["地震による被害で、多くの家が壊れた。"], hints: [{ ja: "地震", reading: "じしん" }, { ja: "壊れる", reading: "こわれる" }, { ja: "被害", reading: "ひがい" }] },
      { id: "n3-g-ni-yotte-s3", my: "ဒီဝတ္ထုကို နာမည်ကြီး စာရေးဆရာ တစ်ယောက်က ရေးခဲ့တာပါ။", en: "This novel was written by a famous author.", answer: "この小説は有名な作家によって書かれた。", highlight: "作家によって", alternatives: ["この小説は、ある有名な作家によって書かれました。"], hints: [{ ja: "小説", reading: "しょうせつ" }, { ja: "作家", reading: "さっか" }] },
    ],
  },
  {
    id: "n3-g-ni-tsuite", level: "N3", week: 1, day: 3,
    pattern: "〜について", formation: "N + について / N + についての + N",
    meaningEn: "about ~; concerning ~", meaningMy: "~အကြောင်း / ~နှင့် ပတ်သက်၍",
    explanationEn: "Marks the topic of talking, thinking, studying, etc. Use についての before a noun. Different from に対して, which marks the target of a feeling or action.",
    explanationMy: "ပြောခြင်း၊ စဉ်းစားခြင်း၊ လေ့လာခြင်း စတာတွေရဲ့ အကြောင်းအရာကို ပြပါတယ်။ နာမ်ရှေ့မှာ についての ကို သုံးပါ။ ခံစားချက် သို့မဟုတ် လုပ်ရပ်ရဲ့ ဦးတည်ရာကို ပြတဲ့ に対して နဲ့ မတူပါ။",
    questions: [
      { id: "n3-g-ni-tsuite-q1", sentence: "明日のテストでは、日本の歴史（　）質問します。", options: ["にとって", "について", "によって", "に対して"], answer: 1, full: "明日のテストでは、日本の歴史について質問します。", translationEn: "In tomorrow's test, I'll ask questions about Japanese history.", translationMy: "မနက်ဖြန် စာမေးပွဲမှာ ဂျပန်သမိုင်းအကြောင်း မေးခွန်းတွေ မေးမယ်။" },
      { id: "n3-g-ni-tsuite-q2", sentence: "これは環境問題（　）本です。", options: ["について", "によって", "についての", "にとって"], answer: 2, full: "これは環境問題についての本です。", translationEn: "This is a book about environmental problems.", translationMy: "ဒါက ပတ်ဝန်းကျင် ပြဿနာအကြောင်း စာအုပ်ပါ။" },
      { id: "n3-g-ni-tsuite-q3", sentence: "将来の仕事（　）、両親とよく話し合った。", options: ["について", "にとって", "のついでに", "のたびに"], answer: 0, full: "将来の仕事について、両親とよく話し合った。", translationEn: "I talked a lot with my parents about my future job.", translationMy: "အနာဂတ် အလုပ်အကိုင်အကြောင်း မိဘတွေနဲ့ သေချာ တိုင်ပင်ခဲ့တယ်။" },
    ],
    sakubun: [
      { id: "n3-g-ni-tsuite-s1", my: "မြန်မာ အစားအစာအကြောင်း ဂျပန်သူငယ်ချင်းကို ရှင်းပြခဲ့တယ်။", en: "I explained Myanmar food to my Japanese friend.", answer: "日本人の友達にミャンマーの料理について説明した。", highlight: "料理について", alternatives: ["ミャンマーの食べ物について、日本人の友達に説明しました。"], hints: [{ ja: "説明", reading: "せつめい" }] },
      { id: "n3-g-ni-tsuite-s2", my: "ဒီပြဿနာနဲ့ ပတ်သက်ပြီး ခင်ဗျား ဘယ်လို ထင်လဲ။", en: "What do you think about this problem?", answer: "この問題について、どう思いますか。", highlight: "問題について", alternatives: ["この問題について、あなたはどう考えますか。"], hints: [{ ja: "問題", reading: "もんだい" }] },
      { id: "n3-g-ni-tsuite-s3", my: "ဂျပန် ယဉ်ကျေးမှုအကြောင်း စာအုပ်တစ်အုပ် ဝယ်ခဲ့တယ်။", en: "I bought a book about Japanese culture.", answer: "日本の文化についての本を買った。", highlight: "文化についての", alternatives: ["日本文化についての本を一冊買いました。"], hints: [{ ja: "文化", reading: "ぶんか" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D4 ---
  {
    id: "n3-g-you-ni", level: "N3", week: 1, day: 4,
    pattern: "〜ように", formation: "V-る / V-ない / V-potential + ように",
    meaningEn: "so that ~; in order that ~", meaningMy: "~အောင် / ~နိုင်အောင်",
    explanationEn: "States a goal you can't directly control: used with potential verbs, the ない-form, or non-volitional verbs (見える, なる). For a direct, intentional purpose use ために.",
    explanationMy: "ရည်ရွယ်ချက်ကို ပြပေမယ့် ကိုယ်တိုင် တိုက်ရိုက် ထိန်းချုပ်လို့ မရတဲ့ ရလဒ်အတွက် သုံးပါတယ် (ဖြစ်နိုင်ခြေကြိယာ၊ ない ပုံစံ၊ 見える/なる စတာတွေနဲ့)။ ကိုယ့်ဆန္ဒနဲ့ တိုက်ရိုက်လုပ်တဲ့ ရည်ရွယ်ချက်ဆိုရင် ために ကို သုံးပါ။",
    questions: [
      { id: "n3-g-you-ni-q1", sentence: "後ろの人にも（　）ように、大きい字で書いてください。", options: ["見る", "見せる", "見た", "見える"], answer: 3, full: "後ろの人にも見えるように、大きい字で書いてください。", translationEn: "Please write in large letters so that people at the back can see too.", translationMy: "နောက်ဘက်က လူတွေလည်း မြင်ရအောင် စာလုံးကြီးကြီး ရေးပါ။" },
      { id: "n3-g-you-ni-q2", sentence: "風邪を（　）ように、毎日うがいをしています。", options: ["ひく", "ひかない", "ひいた", "ひかなくて"], answer: 1, full: "風邪をひかないように、毎日うがいをしています。", translationEn: "I gargle every day so that I don't catch a cold.", translationMy: "အအေးမမိအောင် နေ့တိုင်း ပလုတ်ကျင်းပါတယ်။" },
      { id: "n3-g-you-ni-q3", sentence: "日本語が上手に話せる（　）、毎日練習しています。", options: ["ために", "ことに", "ように", "ところに"], answer: 2, full: "日本語が上手に話せるように、毎日練習しています。", translationEn: "I practice every day so that I can speak Japanese well.", translationMy: "ဂျပန်စကား ကောင်းကောင်း ပြောနိုင်အောင် နေ့တိုင်း လေ့ကျင့်နေတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-you-ni-s1", my: "နောက်မကျအောင် စောစော အိမ်က ထွက်ခဲ့တယ်။", en: "I left home early so that I wouldn't be late.", answer: "遅れないように、早く家を出た。", highlight: "遅れないように", alternatives: ["遅刻しないように、早めに家を出ました。"], hints: [{ ja: "遅れる", reading: "おくれる" }, { ja: "遅刻", reading: "ちこく" }] },
      { id: "n3-g-you-ni-s2", my: "ကလေးတွေလည်း နားလည်အောင် လွယ်လွယ်ကူကူ ရှင်းပြပါ။", en: "Please explain simply so that children can understand too.", answer: "子どもにも分かるように、簡単に説明してください。", highlight: "分かるように", alternatives: ["子どもでも理解できるように、やさしく説明してください。"], hints: [{ ja: "簡単", reading: "かんたん" }, { ja: "説明", reading: "せつめい" }, { ja: "理解", reading: "りかい" }] },
      { id: "n3-g-you-ni-s3", my: "ကလေးငယ် နိုးမလာအောင် တိုးတိုး ပြောပါ။", en: "Speak quietly so the baby doesn't wake up.", answer: "赤ちゃんが起きないように、小さい声で話してください。", highlight: "起きないように", alternatives: ["赤ちゃんが目を覚まさないように、静かに話してください。"], hints: [{ ja: "赤ちゃん", reading: "あかちゃん" }, { ja: "目を覚ます", reading: "めをさます" }] },
    ],
  },
  {
    id: "n3-g-you-ni-suru", level: "N3", week: 1, day: 4,
    pattern: "〜ようにする", formation: "V-る / V-ない + ようにする",
    meaningEn: "make an effort to ~; make sure to ~", meaningMy: "~အောင် ကြိုးစားသည် / ~ဖို့ ဂရုစိုက်သည်",
    explanationEn: "Shows a conscious effort or a habit you try to keep (毎日歩くようにしている). By contrast, ようになる describes a change that happened.",
    explanationMy: "အကျင့်တစ်ခုကို ထိန်းဖို့ သို့မဟုတ် တစ်ခုခုကို သတိထားလုပ်ဖို့ ကြိုးစားခြင်းကို ပြပါတယ် (毎日歩くようにしている = နေ့တိုင်း လမ်းလျှောက်ဖို့ ကြိုးစားနေတယ်)။ ようになる ကတော့ ပြောင်းလဲမှု ဖြစ်လာတာကို ပြောတာပါ။",
    questions: [
      { id: "n3-g-you-ni-suru-q1", sentence: "健康のために、なるべく毎朝野菜ジュースを（　）。", options: ["飲むようにしています", "飲むようになりました", "飲んでばかりいます", "飲むところです"], answer: 0, full: "健康のために、なるべく毎朝野菜ジュースを飲むようにしています。", translationEn: "For my health, I try to drink vegetable juice every morning when I can.", translationMy: "ကျန်းမာရေးအတွက် တတ်နိုင်သမျှ မနက်တိုင်း ဟင်းသီးဟင်းရွက် ဖျော်ရည် သောက်ဖို့ ကြိုးစားနေတယ်။" },
      { id: "n3-g-you-ni-suru-q2", sentence: "夜遅くには、甘い物を食べない（　）います。", options: ["ために", "ばかり", "ところ", "ようにして"], answer: 3, full: "夜遅くには、甘い物を食べないようにしています。", translationEn: "I make a point of not eating sweets late at night.", translationMy: "ညနက်ပိုင်းမှာ အချိုတွေ မစားဖို့ ဂရုစိုက်နေတယ်။" },
      { id: "n3-g-you-ni-suru-q3", sentence: "「明日は遅刻しない（　）。」「はい、気をつけます。」", options: ["ようになりなさい", "ようにしなさい", "ことにしなさい", "ところにしなさい"], answer: 1, full: "「明日は遅刻しないようにしなさい。」「はい、気をつけます。」", translationEn: "\"Make sure you aren't late tomorrow.\" \"Yes, I'll be careful.\"", translationMy: "\"မနက်ဖြန် နောက်မကျအောင် ဂရုစိုက်ပါ။\" \"ဟုတ်ကဲ့၊ သတိထားပါ့မယ်။\"" },
    ],
    sakubun: [
      { id: "n3-g-you-ni-suru-s1", my: "နေ့တိုင်း ဂျပန် ဝေါဟာရ ၁၀ လုံး မှတ်ဖို့ ကြိုးစားနေတယ်။", en: "I make a point of memorizing ten Japanese words every day.", answer: "毎日、日本語の単語を10個覚えるようにしています。", highlight: "覚えるようにしています", alternatives: ["毎日、単語を十個ずつ覚えるようにしている。"], hints: [{ ja: "単語", reading: "たんご" }, { ja: "覚える", reading: "おぼえる" }] },
      { id: "n3-g-you-ni-suru-s2", my: "အိပ်ခါနီးမှာ ဖုန်း မကြည့်ဖို့ ကြိုးစားနေတယ်။", en: "I try not to look at my phone before bed.", answer: "寝る前は、スマホを見ないようにしています。", highlight: "見ないようにしています", alternatives: ["寝る前には携帯を見ないようにしている。"], hints: [{ ja: "携帯", reading: "けいたい" }] },
      { id: "n3-g-you-ni-suru-s3", my: "နောက်ဆိုရင် အချိန်မီ ရောက်အောင် ဂရုစိုက်ပါ့မယ်။", en: "From now on, I'll make sure to arrive on time.", answer: "これからは、時間通りに来るようにします。", highlight: "来るようにします", alternatives: ["今後は、遅れないようにします。"], hints: [{ ja: "時間通り", reading: "じかんどおり" }, { ja: "今後", reading: "こんご" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D5 ---
  {
    id: "n3-g-koto-ni-suru", level: "N3", week: 1, day: 5,
    pattern: "〜ことにする", formation: "V-る / V-ない + ことにする",
    meaningEn: "decide to ~ (by one's own will)", meaningMy: "~ရန် (ကိုယ်တိုင်) ဆုံးဖြတ်သည်",
    explanationEn: "The speaker decides something by their own choice. ことにしている shows a personal rule or habit.",
    explanationMy: "ကိုယ့်ဆန္ဒနဲ့ကိုယ် ဆုံးဖြတ်တာကို ပြပါတယ်။ ことにしている ဆိုရင် ကိုယ်ပိုင် စည်းကမ်း သို့မဟုတ် အလေ့အထကို ပြပါတယ်။",
    questions: [
      { id: "n3-g-koto-ni-suru-q1", sentence: "いろいろ考えたが、大学院には行かないで就職する（　）。", options: ["ことがある", "ようになった", "ことにした", "わけだった"], answer: 2, full: "いろいろ考えたが、大学院には行かないで就職することにした。", translationEn: "I thought about it a lot and decided to get a job instead of going to graduate school.", translationMy: "အများကြီး စဉ်းစားပြီးနောက် ဘွဲ့လွန် မတက်တော့ဘဲ အလုပ်ဝင်ဖို့ ဆုံးဖြတ်လိုက်တယ်။" },
      { id: "n3-g-koto-ni-suru-q2", sentence: "来月から、毎朝ジョギングを（　）。", options: ["することにしました", "していることにしました", "したことにしました", "するようになりました"], answer: 0, full: "来月から、毎朝ジョギングをすることにしました。", translationEn: "I've decided to go jogging every morning starting next month.", translationMy: "နောက်လကစပြီး မနက်တိုင်း ပြေးဖို့ ဆုံးဖြတ်လိုက်တယ်။" },
      { id: "n3-g-koto-ni-suru-q3", sentence: "「今度の休み、どうするの？」「家族と京都へ（　）よ。」", options: ["行くようにした", "行くところだ", "行ってばかりいる", "行くことにした"], answer: 3, full: "「今度の休み、どうするの？」「家族と京都へ行くことにしたよ。」", translationEn: "\"What are you doing for the coming holiday?\" \"I've decided to go to Kyoto with my family.\"", translationMy: "\"လာမယ့် ပိတ်ရက်မှာ ဘာလုပ်မှာလဲ။\" \"မိသားစုနဲ့ ကျိုတိုကို သွားဖို့ ဆုံးဖြတ်ထားတယ်။\"" },
    ],
    sakubun: [
      { id: "n3-g-koto-ni-suru-s1", my: "ဒီနှစ်ကစပြီး ဆေးလိပ်ဖြတ်ဖို့ ဆုံးဖြတ်လိုက်တယ်။", en: "I've decided to quit smoking starting this year.", answer: "今年から、たばこをやめることにした。", highlight: "やめることにした", alternatives: ["今年から禁煙することにしました。"], hints: [{ ja: "禁煙", reading: "きんえん" }] },
      { id: "n3-g-koto-ni-suru-s2", my: "မိုးရွာနေလို့ ဒီနေ့ အပြင်မထွက်ဖို့ ဆုံးဖြတ်လိုက်တယ်။", en: "It's raining, so I decided not to go out today.", answer: "雨なので、今日は出かけないことにした。", highlight: "出かけないことにした", alternatives: ["雨が降っているから、今日は外出しないことにしました。"], hints: [{ ja: "外出", reading: "がいしゅつ" }] },
      { id: "n3-g-koto-ni-suru-s3", my: "ကျွန်တော် နေ့တိုင်း နေ့စဉ်မှတ်တမ်း ရေးဖို့ စည်းကမ်းချထားတယ်။", en: "I make it a rule to write in my diary every day.", answer: "毎日日記を書くことにしている。", highlight: "書くことにしている", alternatives: ["私は毎日、日記をつけることにしています。"], hints: [{ ja: "日記", reading: "にっき" }] },
    ],
  },
  {
    id: "n3-g-koto-ni-naru", level: "N3", week: 1, day: 5,
    pattern: "〜ことになる", formation: "V-る / V-ない + ことになる",
    meaningEn: "it has been decided that ~; end up ~", meaningMy: "~ရန် ဆုံးဖြတ်ချက် ဖြစ်လာသည် / ~ရမည် ဖြစ်လာသည်",
    explanationEn: "A decision or outcome made by others or by circumstances, not just by the speaker. ことになっている describes a rule or fixed arrangement.",
    explanationMy: "ကိုယ်တိုင် ဆုံးဖြတ်တာ မဟုတ်ဘဲ တခြားသူ (ကုမ္ပဏီ စသည်) သို့မဟုတ် အခြေအနေကြောင့် ဆုံးဖြတ်ခံရတာ၊ ဖြစ်လာတာကို ပြပါတယ်။ ことになっている က စည်းကမ်း သို့မဟုတ် သတ်မှတ်ထားချက်ကို ပြပါတယ်။",
    questions: [
      { id: "n3-g-koto-ni-naru-q1", sentence: "会社の命令で、来月から大阪支社で働く（　）。", options: ["ことにした", "ことになった", "ようにした", "ところだった"], answer: 1, full: "会社の命令で、来月から大阪支社で働くことになった。", translationEn: "By order of the company, I'll be working at the Osaka branch from next month.", translationMy: "ကုမ္ပဏီရဲ့ အမိန့်နဲ့ နောက်လကစပြီး အိုဆာကာ ရုံးခွဲမှာ အလုပ်လုပ်ရမယ် ဖြစ်သွားတယ်။" },
      { id: "n3-g-koto-ni-naru-q2", sentence: "この寮では、夜11時以降は外出してはいけない（　）。", options: ["ことにしている", "ようにしている", "ことになっている", "ところになっている"], answer: 2, full: "この寮では、夜11時以降は外出してはいけないことになっている。", translationEn: "In this dormitory, the rule is that you may not go out after 11 p.m.", translationMy: "ဒီအဆောင်မှာ ည ၁၁ နာရီနောက်ပိုင်း အပြင်မထွက်ရဘူးလို့ စည်းကမ်း သတ်မှတ်ထားတယ်။" },
      { id: "n3-g-koto-ni-naru-q3", sentence: "話し合いの結果、今年の旅行は中止する（　）。", options: ["ことになりました", "ことにしています", "ようにしています", "ばかりいます"], answer: 0, full: "話し合いの結果、今年の旅行は中止することになりました。", translationEn: "As a result of the discussion, it was decided that this year's trip will be cancelled.", translationMy: "ဆွေးနွေးပြီးတဲ့ ရလဒ်အနေနဲ့ ဒီနှစ်ခရီးကို ဖျက်သိမ်းဖို့ ဆုံးဖြတ်လိုက်ကြတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-koto-ni-naru-s1", my: "လာမယ့်လမှာ ကျွန်တော် လက်ထပ်ဖို့ ဖြစ်လာပါပြီ။", en: "It's been decided that I'll get married next month.", answer: "来月、結婚することになりました。", highlight: "結婚することになりました", alternatives: ["来月結婚することになった。"], hints: [{ ja: "結婚", reading: "けっこん" }] },
      { id: "n3-g-koto-ni-naru-s2", my: "ဒီရုံးထဲမှာ ဆေးလိပ် မသောက်ရဘူးလို့ သတ်မှတ်ထားတယ်။", en: "In this office, the rule is that you can't smoke.", answer: "この事務所では、たばこを吸ってはいけないことになっている。", highlight: "いけないことになっている", alternatives: ["この事務所では、たばこは吸えないことになっています。"], hints: [{ ja: "事務所", reading: "じむしょ" }] },
      { id: "n3-g-koto-ni-naru-s3", my: "ရုတ်တရက် မြန်မာပြည်ကို ပြန်ရမယ် ဖြစ်သွားတယ်။", en: "Suddenly, I ended up having to go back to Myanmar.", answer: "急に、ミャンマーに帰ることになった。", highlight: "帰ることになった", alternatives: ["急に、ミャンマーへ帰国することになりました。"], hints: [{ ja: "急に", reading: "きゅうに" }, { ja: "帰国", reading: "きこく" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D6 ---
  {
    id: "n3-g-wake-da", level: "N3", week: 1, day: 6,
    pattern: "〜わけだ", formation: "Plain form (な-adj な / N の・である) + わけだ",
    meaningEn: "that's why ~; no wonder ~; that means ~", meaningMy: "ဒါကြောင့် ~တာကိုး / ~တာ ဖြစ်တာပေါ့",
    explanationEn: "Draws a natural conclusion from a fact, or shows you now understand the reason (それで〜わけだ = 'so that's why').",
    explanationMy: "သိထားတဲ့ အချက်ကနေ သဘာဝကျတဲ့ ကောက်ချက်ချတဲ့အခါ၊ သို့မဟုတ် အကြောင်းရင်းကို အခုမှ နားလည်သွားတဲ့အခါ (ဪ ဒါကြောင့်ကိုး) သုံးပါတယ်။",
    questions: [
      { id: "n3-g-wake-da-q1", sentence: "「田中さん、10年もアメリカに住んでいたんだって。」「それで英語が上手な（　）。」", options: ["わけではない", "はずがない", "ところだ", "わけだ"], answer: 3, full: "「田中さん、10年もアメリカに住んでいたんだって。」「それで英語が上手なわけだ。」", translationEn: "\"I heard Tanaka-san lived in America for ten years.\" \"So that's why his English is so good.\"", translationMy: "\"တာနာကာစံ အမေရိကားမှာ ၁၀ နှစ်တောင် နေခဲ့တယ်တဲ့။\" \"ဒါကြောင့် အင်္ဂလိပ်စကား တော်တာကိုး။\"" },
      { id: "n3-g-wake-da-q2", sentence: "窓が全部開いている。寒い（　）。", options: ["わけだ", "わけではない", "はずがない", "ことにする"], answer: 0, full: "窓が全部開いている。寒いわけだ。", translationEn: "All the windows are open. No wonder it's cold.", translationMy: "ပြတင်းပေါက်တွေ အားလုံး ပွင့်နေတယ်။ ဒါကြောင့် အေးနေတာကိုး။" },
      { id: "n3-g-wake-da-q3", sentence: "1日に2時間ずつ勉強すれば、1週間で14時間勉強する（　）。", options: ["わけがない", "わけだ", "ことにする", "ようにする"], answer: 1, full: "1日に2時間ずつ勉強すれば、1週間で14時間勉強するわけだ。", translationEn: "If you study two hours a day, that means you study 14 hours a week.", translationMy: "တစ်နေ့ကို ၂ နာရီစီ စာကျက်ရင် တစ်ပတ်ကို ၁၄ နာရီ စာကျက်တာ ဖြစ်တာပေါ့။" },
    ],
    sakubun: [
      { id: "n3-g-wake-da-s1", my: "မနေ့က တစ်ညလုံး မအိပ်ခဲ့ဘူးလား။ ဒါကြောင့် အိပ်ချင်နေတာကိုး။", en: "You stayed up all night yesterday? No wonder you're sleepy.", answer: "昨日徹夜したの？それで眠いわけだ。", highlight: "眠いわけだ", alternatives: ["昨日は寝なかったんだ。だから眠いわけだね。"], hints: [{ ja: "徹夜", reading: "てつや" }, { ja: "眠い", reading: "ねむい" }] },
      { id: "n3-g-wake-da-s2", my: "သူမက ဂျပန်မှာ ကြီးပြင်းခဲ့တာကိုး။ ဂျပန်စကား တော်တာ မဆန်းပါဘူး။", en: "She grew up in Japan? That's why her Japanese is so good.", answer: "彼女は日本で育ったのか。日本語が上手なわけだ。", highlight: "上手なわけだ", alternatives: ["彼女は日本育ちだから、日本語がうまいわけだ。"], hints: [{ ja: "育つ", reading: "そだつ" }] },
      { id: "n3-g-wake-da-s3", my: "ဒီဆိုင်က ဈေးပေါပြီး စားလို့လည်း ကောင်းတယ်။ လူများတာ မဆန်းပါဘူး။", en: "This shop is cheap and the food is good. No wonder it's crowded.", answer: "この店は安くておいしい。人が多いわけだ。", highlight: "多いわけだ", alternatives: ["この店は安くておいしいから、混んでいるわけだ。"], hints: [{ ja: "混む", reading: "こむ" }] },
    ],
  },
  {
    id: "n3-g-wake-dewa-nai", level: "N3", week: 1, day: 6,
    pattern: "〜わけではない", formation: "Plain form (な-adj な / N の・である) + わけではない",
    meaningEn: "it doesn't mean that ~; not necessarily ~", meaningMy: "~တယ်ဆိုတာ မဟုတ်ပါဘူး / အမြဲတမ်း ~တာ မဟုတ်ဘူး",
    explanationEn: "Partly denies what someone might assume from the situation. Softer than a flat ない, and often paired with 別に, いつも or 全部.",
    explanationMy: "အခြေအနေကို ကြည့်ပြီး တစ်ဖက်သားက ထင်နိုင်တဲ့ အချက်ကို တစ်စိတ်တစ်ပိုင်း ငြင်းတဲ့အခါ သုံးပါတယ်။ ない ထက် ပိုပျော့ပြောင်းပြီး 別に၊ いつも၊ 全部 တို့နဲ့ မကြာခဏ တွဲသုံးပါတယ်။",
    questions: [
      { id: "n3-g-wake-dewa-nai-q1", sentence: "料理が嫌いな（　）が、忙しくて作る時間がない。", options: ["わけだ", "はずだ", "わけではない", "はずがない"], answer: 2, full: "料理が嫌いなわけではないが、忙しくて作る時間がない。", translationEn: "It's not that I dislike cooking, but I'm too busy to have time to cook.", translationMy: "ဟင်းချက်ရတာ မကြိုက်လို့ မဟုတ်ပါဘူး၊ အလုပ်များလို့ ချက်ချိန် မရှိတာပါ။" },
      { id: "n3-g-wake-dewa-nai-q2", sentence: "日本人だからといって、みんな納豆が好きな（　）。", options: ["わけだ", "わけではない", "ことになる", "ようにする"], answer: 1, full: "日本人だからといって、みんな納豆が好きなわけではない。", translationEn: "Just because someone is Japanese doesn't mean they all like natto.", translationMy: "ဂျပန်လူမျိုး ဖြစ်တိုင်း နတ်တိုကို ကြိုက်တယ်ဆိုတာ မဟုတ်ပါဘူး။" },
      { id: "n3-g-wake-dewa-nai-q3", sentence: "高い服がいつも質がいい（　）。安くていい服もたくさんある。", options: ["わけだ", "はずだ", "ところだ", "わけではない"], answer: 3, full: "高い服がいつも質がいいわけではない。安くていい服もたくさんある。", translationEn: "Expensive clothes aren't always good quality. There are many cheap, good clothes too.", translationMy: "ဈေးကြီးတဲ့ အဝတ်တိုင်း အရည်အသွေး ကောင်းတာ မဟုတ်ပါဘူး။ ဈေးပေါပြီး ကောင်းတဲ့ အဝတ်တွေလည်း အများကြီး ရှိတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-wake-dewa-nai-s1", my: "မင်းကို မုန်းလို့ မဟုတ်ပါဘူး။", en: "It's not that I dislike you.", answer: "あなたが嫌いなわけではありません。", highlight: "嫌いなわけではありません", alternatives: ["君のことが嫌いなわけじゃないよ。"], hints: [{ ja: "嫌い", reading: "きらい" }] },
      { id: "n3-g-wake-dewa-nai-s2", my: "ဂျပန်မှာ နေဖူးလို့ ဂျပန်စကားကို အကုန် နားလည်တာ မဟုတ်ပါဘူး။", en: "Just because I've lived in Japan doesn't mean I understand all Japanese.", answer: "日本に住んだことがあるからといって、日本語が全部分かるわけではない。", highlight: "分かるわけではない", alternatives: ["日本に住んでいたが、日本語が何でも分かるわけではない。"], hints: [{ ja: "全部", reading: "ぜんぶ" }] },
      { id: "n3-g-wake-dewa-nai-s3", my: "ပိုက်ဆံရှိတိုင်း ပျော်ရွှင်တာ မဟုတ်ပါဘူး။", en: "Having money doesn't necessarily mean being happy.", answer: "お金があれば幸せなわけではない。", highlight: "幸せなわけではない", alternatives: ["お金持ちがみんな幸せなわけではない。"], hints: [{ ja: "幸せ", reading: "しあわせ" }, { ja: "お金持ち", reading: "おかねもち" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D1 ---
  {
    id: "n3-g-bakari-de-naku", level: "N3", week: 2, day: 1,
    pattern: "〜ばかりでなく", formation: "Plain form (な-adj な / N) + ばかりでなく",
    meaningEn: "not only ~ (but also)", meaningMy: "~သာမက ~လည်း",
    explanationEn: "Adds something beyond the first item, usually followed by も. Same meaning as だけでなく but a little more formal.",
    explanationMy: "ပထမအချက်အပြင် နောက်ထပ်အချက်ကိုပါ ထပ်ပေါင်းပြောတဲ့အခါ သုံးပြီး နောက်မှာ も နဲ့ တွဲလေ့ရှိပါတယ်။ だけでなく နဲ့ အဓိပ္ပာယ်တူပြီး နည်းနည်း ပိုတရားဝင်ပါတယ်။",
    questions: [
      { id: "n3-g-bakari-de-naku-q1", sentence: "この店は、味（　）、サービスもいい。", options: ["ばかりでなく", "さえ", "ついでに", "おかげで"], answer: 0, full: "この店は、味ばかりでなく、サービスもいい。", translationEn: "This restaurant has not only good food but also good service.", translationMy: "ဒီဆိုင်က အရသာ ကောင်းရုံသာမက ဝန်ဆောင်မှုလည်း ကောင်းတယ်။" },
      { id: "n3-g-bakari-de-naku-q2", sentence: "彼は英語（　）、中国語も話せる。", options: ["さえ", "のたびに", "にとって", "ばかりでなく"], answer: 3, full: "彼は英語ばかりでなく、中国語も話せる。", translationEn: "He can speak not only English but also Chinese.", translationMy: "သူက အင်္ဂလိပ်စကားသာမက တရုတ်စကားလည်း ပြောတတ်တယ်။" },
      { id: "n3-g-bakari-de-naku-q3", sentence: "この公園は景色が（　）ばかりでなく、空気もきれいだ。", options: ["美しいな", "美しい", "美しく", "美しさ"], answer: 1, full: "この公園は景色が美しいばかりでなく、空気もきれいだ。", translationEn: "This park not only has beautiful scenery but also clean air.", translationMy: "ဒီပန်းခြံက ရှုခင်း လှရုံသာမက လေလည်း သန့်ရှင်းတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-bakari-de-naku-s1", my: "ဒီဆေးရုံမှာ ဂျပန်လူမျိုးသာမက နိုင်ငံခြားသားတွေလည်း အလုပ်လုပ်တယ်။", en: "Not only Japanese people but also foreigners work at this hospital.", answer: "この病院では、日本人ばかりでなく外国人も働いている。", highlight: "日本人ばかりでなく", alternatives: ["この病院では日本人ばかりでなく、外国人のスタッフも働いています。"], hints: [{ ja: "病院", reading: "びょういん" }, { ja: "外国人", reading: "がいこくじん" }] },
      { id: "n3-g-bakari-de-naku-s2", my: "သူမက လှရုံသာမက စိတ်ထားလည်း ကောင်းတယ်။", en: "She is not only pretty but also kind-hearted.", answer: "彼女はきれいなばかりでなく、性格も優しい。", highlight: "きれいなばかりでなく", alternatives: ["彼女は美しいばかりでなく、心も優しい。"], hints: [{ ja: "性格", reading: "せいかく" }, { ja: "優しい", reading: "やさしい" }] },
      { id: "n3-g-bakari-de-naku-s3", my: "ဒီအလုပ်က ပင်ပန်းရုံသာမက လစာလည်း နည်းတယ်။", en: "This job is not only hard but also low-paying.", answer: "この仕事は大変なばかりでなく、給料も安い。", highlight: "大変なばかりでなく", alternatives: ["この仕事は疲れるばかりでなく、給料も低い。"], hints: [{ ja: "給料", reading: "きゅうりょう" }] },
    ],
  },
  {
    id: "n3-g-sae", level: "N3", week: 2, day: 1,
    pattern: "〜さえ", formation: "N (+ particle) + さえ / N + でさえ",
    meaningEn: "even ~", meaningMy: "~တောင် / ~ပင်",
    explanationEn: "Picks an extreme example, implying 'so of course the rest too'. Often used in negative sentences (水さえ飲めない). For people as subjects, でさえ is common.",
    explanationMy: "အစွန်းရောက်တဲ့ ဥပမာတစ်ခုကို ထုတ်ပြပြီး 'ဒါတောင်မှ ဆိုတော့ ကျန်တာတွေလည်း ဒီလိုပဲ' ဆိုတဲ့ အဓိပ္ပာယ် ပေးပါတယ်။ အငြင်းဝါကျမှာ မကြာခဏ သုံးပါတယ် (水さえ飲めない = ရေတောင် မသောက်နိုင်ဘူး)။",
    questions: [
      { id: "n3-g-sae-q1", sentence: "忙しくて、昼ご飯を食べる時間（　）なかった。", options: ["ばかり", "ついで", "さえ", "ほど"], answer: 2, full: "忙しくて、昼ご飯を食べる時間さえなかった。", translationEn: "I was so busy I didn't even have time to eat lunch.", translationMy: "အလုပ်များလွန်းလို့ နေ့လည်စာ စားချိန်တောင် မရှိခဲ့ဘူး။" },
      { id: "n3-g-sae-q2", sentence: "こんな簡単な問題は、小学生（　）解ける。", options: ["でさえ", "のさえ", "をさえ", "さえで"], answer: 0, full: "こんな簡単な問題は、小学生でさえ解ける。", translationEn: "Even an elementary school student can solve such an easy problem.", translationMy: "ဒီလို လွယ်တဲ့ ပုစ္ဆာကို မူလတန်းကျောင်းသားတောင် ဖြေနိုင်တယ်။" },
      { id: "n3-g-sae-q3", sentence: "彼女はショックで、親友に（　）何も話さなかった。", options: ["ばかり", "おかげで", "たびに", "さえ"], answer: 3, full: "彼女はショックで、親友にさえ何も話さなかった。", translationEn: "She was so shocked that she didn't say anything, even to her best friend.", translationMy: "သူမ ထိတ်လန့်သွားလို့ အရင်းနှီးဆုံး သူငယ်ချင်းကိုတောင် ဘာမှ မပြောခဲ့ဘူး။" },
    ],
    sakubun: [
      { id: "n3-g-sae-s1", my: "နေမကောင်းလို့ ရေတောင် မသောက်နိုင်ဘူး။", en: "I feel so sick I can't even drink water.", answer: "具合が悪くて、水さえ飲めない。", highlight: "水さえ", alternatives: ["体調が悪くて、水さえ飲めません。"], hints: [{ ja: "具合", reading: "ぐあい" }, { ja: "体調", reading: "たいちょう" }] },
      { id: "n3-g-sae-s2", my: "ဒီခန်းဂျီးကို ဂျပန်လူမျိုးတောင် မဖတ်တတ်ဘူး။", en: "Even Japanese people can't read this kanji.", answer: "この漢字は、日本人でさえ読めない。", highlight: "日本人でさえ", alternatives: ["この漢字は日本人さえ読めない。"], hints: [{ ja: "漢字", reading: "かんじ" }] },
      { id: "n3-g-sae-s3", my: "သူက ကိုယ့်နာမည်ကိုတောင် မရေးတတ်ဘူး။", en: "He can't even write his own name.", answer: "彼は自分の名前さえ書けない。", highlight: "名前さえ", alternatives: ["あの子は自分の名前さえ書けない。"], hints: [{ ja: "自分", reading: "じぶん" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D2 ---
  {
    id: "n3-g-tabi-ni", level: "N3", week: 2, day: 2,
    pattern: "〜たびに", formation: "V-る / N の + たびに",
    meaningEn: "every time ~", meaningMy: "~တိုင်း",
    explanationEn: "Each time A happens, B also happens. Stronger and a little more formal than 〜とき、いつも.",
    explanationMy: "A ဖြစ်တိုင်း B လည်း အမြဲ ဖြစ်တယ်ဆိုတဲ့ အဓိပ္ပာယ်ပါ။ 〜とき、いつも ထက် ပိုအားကောင်းပြီး နည်းနည်း ပိုတရားဝင်ပါတယ်။",
    questions: [
      { id: "n3-g-tabi-ni-q1", sentence: "この歌を（　）たびに、高校時代を思い出す。", options: ["聞いた", "聞く", "聞いている", "聞いて"], answer: 1, full: "この歌を聞くたびに、高校時代を思い出す。", translationEn: "Every time I hear this song, I remember my high school days.", translationMy: "ဒီသီချင်း ကြားတိုင်း အထက်တန်းကျောင်းသားဘဝကို သတိရတယ်။" },
      { id: "n3-g-tabi-ni-q2", sentence: "旅行に行く（　）、お土産をたくさん買ってしまう。", options: ["ところに", "最中に", "たびに", "うちに"], answer: 2, full: "旅行に行くたびに、お土産をたくさん買ってしまう。", translationEn: "Every time I go on a trip, I end up buying lots of souvenirs.", translationMy: "ခရီးထွက်တိုင်း လက်ဆောင်ပစ္စည်းတွေ အများကြီး ဝယ်မိတယ်။" },
      { id: "n3-g-tabi-ni-q3", sentence: "祖母は会う（　）、「大きくなったね」と言う。", options: ["たびに", "うちに", "ついでに", "最中に"], answer: 0, full: "祖母は会うたびに、「大きくなったね」と言う。", translationEn: "Every time we meet, my grandmother says, \"You've grown so big.\"", translationMy: "အဘွားက တွေ့တိုင်း \"ကြီးလာပြီနော်\" လို့ ပြောတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-tabi-ni-s1", my: "ဒီဓာတ်ပုံကို ကြည့်တိုင်း မိသားစုကို သတိရတယ်။", en: "Every time I look at this photo, I think of my family.", answer: "この写真を見るたびに、家族を思い出す。", highlight: "見るたびに", alternatives: ["この写真を見るたびに、家族のことを思い出します。"], hints: [{ ja: "思い出す", reading: "おもいだす" }] },
      { id: "n3-g-tabi-ni-s2", my: "ဂျပန်ကို ရောက်တိုင်း ရာမန် စားတယ်။", en: "Every time I come to Japan, I eat ramen.", answer: "日本に来るたびに、ラーメンを食べる。", highlight: "来るたびに", alternatives: ["日本を訪れるたびに、ラーメンを食べます。"], hints: [{ ja: "訪れる", reading: "おとずれる" }] },
      { id: "n3-g-tabi-ni-s3", my: "စာမေးပွဲ ရှိတိုင်း စိတ်လှုပ်ရှားတယ်။", en: "I get nervous at every exam.", answer: "試験のたびに、緊張する。", highlight: "試験のたびに", alternatives: ["テストのたびに緊張してしまう。"], hints: [{ ja: "緊張", reading: "きんちょう" }] },
    ],
  },
  {
    id: "n3-g-tsuide-ni", level: "N3", week: 2, day: 2,
    pattern: "〜ついでに", formation: "V-る / V-た / N の + ついでに",
    meaningEn: "while doing ~, also ~; taking the opportunity", meaningMy: "~ရင်း တစ်ခါတည်း",
    explanationEn: "While doing the main action A, you take the chance to also do B. A is the real purpose; B is an extra.",
    explanationMy: "အဓိက လုပ်ရပ် A ကို လုပ်ရင်း အခွင့်အရေးယူပြီး B ကိုပါ တစ်ခါတည်း လုပ်တာကို ပြပါတယ်။ အဓိက ရည်ရွယ်ချက်က A ဖြစ်ပြီး B က အပိုပါ။",
    questions: [
      { id: "n3-g-tsuide-ni-q1", sentence: "駅へ行く（　）、この手紙を出してきてくれない？", options: ["たびに", "うちに", "最中に", "ついでに"], answer: 3, full: "駅へ行くついでに、この手紙を出してきてくれない？", translationEn: "Since you're going to the station, could you mail this letter on the way?", translationMy: "ဘူတာကို သွားရင်း ဒီစာကို တစ်ခါတည်း ထည့်ပေးခဲ့လို့ ရမလား။" },
      { id: "n3-g-tsuide-ni-q2", sentence: "今日は散歩の（　）、パンを買ってきた。", options: ["たびに", "ついでに", "うちに", "さえ"], answer: 1, full: "今日は散歩のついでに、パンを買ってきた。", translationEn: "Today I bought some bread while I was out for a walk.", translationMy: "ဒီနေ့ လမ်းလျှောက်ထွက်ရင်း ပေါင်မုန့် တစ်ခါတည်း ဝယ်ခဲ့တယ်။" },
      { id: "n3-g-tsuide-ni-q3", sentence: "東京へ出張した（　）、大学時代の友達に会った。", options: ["最中に", "たびに", "ついでに", "うちに"], answer: 2, full: "東京へ出張したついでに、大学時代の友達に会った。", translationEn: "When I went to Tokyo on business, I took the chance to meet a friend from university.", translationMy: "တိုကျိုကို အလုပ်ကိစ္စနဲ့ သွားရင်း တက္ကသိုလ်တုန်းက သူငယ်ချင်းနဲ့ တစ်ခါတည်း တွေ့ခဲ့တယ်။" },
    ],
    sakubun: [
      { id: "n3-g-tsuide-ni-s1", my: "ဈေးဝယ်ထွက်ရင်း ဘဏ်ကို တစ်ခါတည်း ဝင်ခဲ့တယ်။", en: "While I was out shopping, I also stopped by the bank.", answer: "買い物のついでに、銀行に寄った。", highlight: "買い物のついでに", alternatives: ["買い物に行ったついでに、銀行に寄りました。"], hints: [{ ja: "寄る", reading: "よる" }, { ja: "銀行", reading: "ぎんこう" }] },
      { id: "n3-g-tsuide-ni-s2", my: "ကော်ဖီဖျော်ရင်း ကျွန်တော့်အတွက်လည်း တစ်ခွက် ဖျော်ပေးပါ။", en: "Since you're making coffee, please make a cup for me too.", answer: "コーヒーを入れるついでに、私の分も入れてください。", highlight: "入れるついでに", alternatives: ["コーヒーを入れるついでに、僕にも一杯お願い。"], hints: [{ ja: "分", reading: "ぶん" }] },
      { id: "n3-g-tsuide-ni-s3", my: "အခန်းကို သန့်ရှင်းရေးလုပ်ရင်း ပြတင်းပေါက်ကိုပါ တစ်ခါတည်း သုတ်လိုက်တယ်။", en: "While cleaning my room, I also wiped the windows.", answer: "部屋を掃除したついでに、窓も拭いた。", highlight: "掃除したついでに", alternatives: ["掃除のついでに、窓も拭きました。"], hints: [{ ja: "掃除", reading: "そうじ" }, { ja: "拭く", reading: "ふく" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D3 ---
  {
    id: "n3-g-ppoi", level: "N3", week: 2, day: 3,
    pattern: "〜っぽい", formation: "N / い-adj stem / V-ます stem + っぽい",
    meaningEn: "-ish; looks like ~; tends to ~", meaningMy: "~ဆန်ဆန် / ~တတ်သော",
    explanationEn: "Means 'seems like / feels like ~' (子どもっぽい, 白っぽい), or with verb stems 'tends to ~' (忘れっぽい, 怒りっぽい). Casual, and often slightly negative.",
    explanationMy: "'~နဲ့ တူတယ်၊ ~ဆန်တယ်' (子どもっぽい = ကလေးဆန်တယ်) သို့မဟုတ် ကြိယာ stem နဲ့ 'ခဏခဏ ~တတ်တယ်' (忘れっぽい = မေ့တတ်တယ်) ဆိုတဲ့ အဓိပ္ပာယ်ပါ။ ပြောစကားဆန်ပြီး အများအားဖြင့် အနုတ်လက္ခဏာ အနည်းငယ် ပါပါတယ်။",
    questions: [
      { id: "n3-g-ppoi-q1", sentence: "祖父は最近、（　）っぽくなって、同じことを何度も聞く。", options: ["忘れ", "忘れる", "忘れて", "忘れた"], answer: 0, full: "祖父は最近、忘れっぽくなって、同じことを何度も聞く。", translationEn: "Lately my grandfather has become forgetful and asks the same thing again and again.", translationMy: "အဘိုးက အခုတလော မေ့တတ်လာပြီး တူညီတဲ့ မေးခွန်းကို ခဏခဏ မေးတယ်။" },
      { id: "n3-g-ppoi-q2", sentence: "彼はもう30歳なのに、考え方が（　）。", options: ["子どもらしい", "子どもそうだ", "子どもよう", "子どもっぽい"], answer: 3, full: "彼はもう30歳なのに、考え方が子どもっぽい。", translationEn: "He's already 30, but his way of thinking is childish.", translationMy: "သူ အသက် ၃၀ ရှိနေပြီ ဖြစ်ပေမဲ့ တွေးခေါ်ပုံက ကလေးဆန်တယ်။" },
      { id: "n3-g-ppoi-q3", sentence: "このシャツは白というより、（　）っぽい色だ。", options: ["灰色な", "灰色", "灰色の", "灰色だ"], answer: 1, full: "このシャツは白というより、灰色っぽい色だ。", translationEn: "This shirt is more of a grayish color than white.", translationMy: "ဒီရှပ်အင်္ကျီက အဖြူရောင်ထက် မီးခိုးရောင်ဆန်ဆန် အရောင်ပါ။" },
    ],
    sakubun: [
      { id: "n3-g-ppoi-s1", my: "ကျွန်တော့် အစ်ကိုက စိတ်တိုတတ်တယ်။", en: "My older brother gets angry easily.", answer: "兄は怒りっぽい。", highlight: "怒りっぽい", alternatives: ["私の兄は怒りっぽい性格です。"], hints: [{ ja: "怒る", reading: "おこる" }] },
      { id: "n3-g-ppoi-s2", my: "ဒီဟင်းက ဆီများတယ်။", en: "This dish is oily.", answer: "この料理は油っぽい。", highlight: "油っぽい", alternatives: ["この料理はちょっと油っぽいね。"], hints: [{ ja: "油", reading: "あぶら" }] },
      { id: "n3-g-ppoi-s3", my: "သူမရဲ့ ပြောဟန်က ယောက်ျားလေးဆန်တယ်။", en: "The way she talks is boyish.", answer: "彼女の話し方は男っぽい。", highlight: "男っぽい", alternatives: ["彼女は話し方が男の子っぽい。"], hints: [{ ja: "話し方", reading: "はなしかた" }] },
    ],
  },
  {
    id: "n3-g-rashii", level: "N3", week: 2, day: 3,
    pattern: "〜らしい（典型）", formation: "N + らしい",
    meaningEn: "typical of ~; truly like a ~ (as it should be)", meaningMy: "~ပီသသော / ~နှင့် လိုက်ဖက်သော",
    explanationEn: "N らしい means something has the ideal, expected qualities of N (男らしい, 春らしい) — usually positive. Compare っぽい: 'resembles ~ though it isn't really'.",
    explanationMy: "N らしい ဆိုတာ N မှာ ရှိသင့်တဲ့ စံ ဂုဏ်သတ္တိတွေ ပြည့်ပြည့်စုံစုံ ရှိတယ်ဆိုတဲ့ အဓိပ္ပာယ်ပါ (男らしい = ယောက်ျားပီသတယ်၊ 春らしい = နွေဦးရာသီနဲ့ လိုက်ဖက်တယ်)။ အကောင်းဘက် အဓိပ္ပာယ်များပါတယ်။ っぽい ကတော့ 'အဲဒါ မဟုတ်ပေမဲ့ တူတယ်' ဆိုတဲ့ အဓိပ္ပာယ်ပါ။",
    questions: [
      { id: "n3-g-rashii-q1", sentence: "学生なら学生（　）、もっとまじめに勉強しなさい。", options: ["らしく", "っぽく", "らしい", "ように"], answer: 0, full: "学生なら学生らしく、もっとまじめに勉強しなさい。", translationEn: "If you're a student, act like a proper student and study more seriously.", translationMy: "ကျောင်းသားဆိုရင် ကျောင်းသားပီသပီသ ပိုပြီး ကြိုးကြိုးစားစား စာကျက်ပါ။" },
      { id: "n3-g-rashii-q2", sentence: "文句を言わないで黙って働くなんて、いかにも彼（　）。", options: ["らしさ", "ようだ", "らしい", "らしく"], answer: 2, full: "文句を言わないで黙って働くなんて、いかにも彼らしい。", translationEn: "Working quietly without complaining — that's just like him.", translationMy: "ညည်းညူခြင်း မရှိဘဲ တိတ်တိတ်လေး အလုပ်လုပ်တာ သူ့ပုံစံအတိုင်းပဲ။" },
      { id: "n3-g-rashii-q3", sentence: "寒い日が続いて、やっと冬（　）なってきた。", options: ["らしい", "らしさ", "ように", "らしく"], answer: 3, full: "寒い日が続いて、やっと冬らしくなってきた。", translationEn: "Cold days have continued, and it's finally starting to feel like real winter.", translationMy: "အေးတဲ့နေ့တွေ ဆက်တိုက်ဖြစ်ပြီး နောက်ဆုံးတော့ ဆောင်းရာသီနဲ့ တူလာပြီ။" },
    ],
    sakubun: [
      { id: "n3-g-rashii-s1", my: "ဒီနေ့ နွေးနွေးထွေးထွေးနဲ့ နွေဦးရာသီနဲ့ လိုက်ဖက်တဲ့ ရာသီဥတုပါ။", en: "Today is warm — real spring weather.", answer: "今日は暖かくて、春らしい天気だ。", highlight: "春らしい", alternatives: ["今日は春らしい暖かい天気ですね。"], hints: [{ ja: "暖かい", reading: "あたたかい" }] },
      { id: "n3-g-rashii-s2", my: "မင်းပုံစံ မဟုတ်ဘူးနော်။ ဘာဖြစ်လို့လဲ။", en: "That's not like you. What's wrong?", answer: "あなたらしくないね。どうしたの？", highlight: "あなたらしくない", alternatives: ["君らしくないよ。何かあったの？"], hints: [{ ja: "君", reading: "きみ" }] },
      { id: "n3-g-rashii-s3", my: "သူက အရမ်း ယောက်ျားပီသတဲ့ လူပါ။", en: "He is a very manly person.", answer: "彼はとても男らしい人です。", highlight: "男らしい", alternatives: ["彼はすごく男らしい人だ。"], hints: [{ ja: "男らしい", reading: "おとこらしい" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D4 ---
  {
    id: "n3-g-okage-de", level: "N3", week: 2, day: 4,
    pattern: "〜おかげで", formation: "Plain form (な-adj な / N の) + おかげで",
    meaningEn: "thanks to ~", meaningMy: "~ကျေးဇူးကြောင့်",
    explanationEn: "Gives the reason for a good result, with a feeling of gratitude. For a bad result, use せいで.",
    explanationMy: "ကောင်းတဲ့ ရလဒ်ကို ဖြစ်စေတဲ့ အကြောင်းရင်းကို ကျေးဇူးတင်စိတ်နဲ့ ပြောတဲ့အခါ သုံးပါတယ်။ မကောင်းတဲ့ ရလဒ်ဆိုရင် せいで ကို သုံးပါ။",
    questions: [
      { id: "n3-g-okage-de-q1", sentence: "先生が丁寧に教えてくれた（　）、試験に合格できました。", options: ["せいで", "おかげで", "たびに", "ついでに"], answer: 1, full: "先生が丁寧に教えてくれたおかげで、試験に合格できました。", translationEn: "Thanks to my teacher teaching me carefully, I was able to pass the exam.", translationMy: "ဆရာက သေချာ သင်ပေးခဲ့တဲ့ ကျေးဇူးကြောင့် စာမေးပွဲ အောင်နိုင်ခဲ့တယ်။" },
      { id: "n3-g-okage-de-q2", sentence: "薬を飲んだ（　）、熱が下がった。", options: ["せいで", "くせに", "最中に", "おかげで"], answer: 3, full: "薬を飲んだおかげで、熱が下がった。", translationEn: "Thanks to taking the medicine, my fever went down.", translationMy: "ဆေးသောက်လိုက်တဲ့ ကျေးဇူးကြောင့် အဖျား ကျသွားတယ်။" },
      { id: "n3-g-okage-de-q3", sentence: "駅が近い（　）、通勤がとても楽だ。", options: ["のせいで", "なおかげで", "おかげで", "のおかげで"], answer: 2, full: "駅が近いおかげで、通勤がとても楽だ。", translationEn: "Thanks to the station being close, commuting is very easy.", translationMy: "ဘူတာ နီးတဲ့ ကျေးဇူးကြောင့် အလုပ်သွား အလုပ်ပြန် အရမ်း အဆင်ပြေတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-okage-de-s1", my: "မင်း ကူညီပေးတဲ့ ကျေးဇူးကြောင့် အလုပ်ကို အချိန်မီ ပြီးခဲ့တယ်။", en: "Thanks to your help, I finished the work on time.", answer: "あなたが手伝ってくれたおかげで、仕事が時間通りに終わった。", highlight: "手伝ってくれたおかげで", alternatives: ["あなたの手伝いのおかげで、仕事が間に合いました。"], hints: [{ ja: "手伝う", reading: "てつだう" }, { ja: "間に合う", reading: "まにあう" }] },
      { id: "n3-g-okage-de-s2", my: "ရာသီဥတု ကောင်းတဲ့ ကျေးဇူးကြောင့် ပျော်စရာကောင်းတဲ့ ခရီး ဖြစ်ခဲ့တယ်။", en: "Thanks to the good weather, it was a fun trip.", answer: "天気がよかったおかげで、楽しい旅行になった。", highlight: "よかったおかげで", alternatives: ["いい天気のおかげで、楽しい旅行になりました。"], hints: [{ ja: "旅行", reading: "りょこう" }] },
      { id: "n3-g-okage-de-s3", my: "နေ့တိုင်း လေ့ကျင့်ခဲ့တဲ့ ကျေးဇူးကြောင့် ဂျပန်စကား တိုးတက်လာတယ်။", en: "Thanks to practicing every day, my Japanese got better.", answer: "毎日練習したおかげで、日本語が上手になった。", highlight: "練習したおかげで", alternatives: ["毎日練習したおかげで、日本語が上達しました。"], hints: [{ ja: "練習", reading: "れんしゅう" }, { ja: "上達", reading: "じょうたつ" }] },
    ],
  },
  {
    id: "n3-g-sei-de", level: "N3", week: 2, day: 4,
    pattern: "〜せいで", formation: "Plain form (な-adj な / N の) + せいで",
    meaningEn: "because of ~ (bad result); due to ~", meaningMy: "~ကြောင့် (မကောင်းသော ရလဒ်)",
    explanationEn: "Gives the cause of a bad result, often with a feeling of blame. It is the opposite feeling of おかげで.",
    explanationMy: "မကောင်းတဲ့ ရလဒ်ရဲ့ အကြောင်းရင်းကို အပြစ်တင်တဲ့ သဘောနဲ့ ပြောတဲ့အခါ သုံးပါတယ်။ ကောင်းတဲ့ ရလဒ်အတွက် သုံးတဲ့ おかげで နဲ့ ဆန့်ကျင်ဘက်ပါ။",
    questions: [
      { id: "n3-g-sei-de-q1", sentence: "寝坊した（　）、大事な会議に遅れてしまった。", options: ["せいで", "おかげで", "ついでに", "たびに"], answer: 0, full: "寝坊したせいで、大事な会議に遅れてしまった。", translationEn: "Because I overslept, I was late for an important meeting.", translationMy: "အိပ်ရာထ နောက်ကျသွားလို့ အရေးကြီးတဲ့ အစည်းအဝေးကို နောက်ကျသွားတယ်။" },
      { id: "n3-g-sei-de-q2", sentence: "台風（　）、飛行機が全部欠航になった。", options: ["のおかげで", "にとって", "のせいで", "のついでに"], answer: 2, full: "台風のせいで、飛行機が全部欠航になった。", translationEn: "Because of the typhoon, all the flights were cancelled.", translationMy: "မုန်တိုင်းကြောင့် လေယာဉ်ခရီးစဉ်တွေ အားလုံး ဖျက်သိမ်းလိုက်ရတယ်။" },
      { id: "n3-g-sei-de-q3", sentence: "隣の部屋がうるさかった（　）、昨夜はよく眠れなかった。", options: ["おかげで", "たびに", "うちに", "せいで"], answer: 3, full: "隣の部屋がうるさかったせいで、昨夜はよく眠れなかった。", translationEn: "Because the room next door was noisy, I couldn't sleep well last night.", translationMy: "ဘေးခန်းက ဆူညံလို့ မနေ့ညက ကောင်းကောင်း မအိပ်နိုင်ခဲ့ဘူး။" },
    ],
    sakubun: [
      { id: "n3-g-sei-de-s1", my: "မိုးရွာလို့ ပွဲကို ဖျက်လိုက်ရတယ်။", en: "Because of the rain, the event was cancelled.", answer: "雨のせいで、イベントが中止になった。", highlight: "雨のせいで", alternatives: ["雨が降ったせいで、イベントは中止になりました。"], hints: [{ ja: "中止", reading: "ちゅうし" }] },
      { id: "n3-g-sei-de-s2", my: "မင်းကြောင့် ကျွန်တော် ဆရာ့ဆီက အဆူခံရတယ်။", en: "Because of you, I got scolded by the teacher.", answer: "あなたのせいで、先生に怒られた。", highlight: "あなたのせいで", alternatives: ["君のせいで、先生に叱られたよ。"], hints: [{ ja: "叱る", reading: "しかる" }] },
      { id: "n3-g-sei-de-s3", my: "အချိုတွေ အများကြီး စားခဲ့လို့ ဝလာတယ်။", en: "Because I ate too many sweets, I gained weight.", answer: "甘い物を食べすぎたせいで、太ってしまった。", highlight: "食べすぎたせいで", alternatives: ["お菓子を食べすぎたせいで、太った。"], hints: [{ ja: "太る", reading: "ふとる" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D5 ---
  {
    id: "n3-g-ni-totte", level: "N3", week: 2, day: 5,
    pattern: "〜にとって", formation: "N + にとって(は／も)",
    meaningEn: "for ~; from the standpoint of ~", meaningMy: "~အတွက်ဆိုရင် / ~ရဲ့ ရှုထောင့်ကနေ",
    explanationEn: "Shows whose point of view a judgment comes from; followed by evaluations like 大切だ or 難しい. Not used for actions directed at someone (that's に対して).",
    explanationMy: "အကဲဖြတ်ချက်တစ်ခုက ဘယ်သူ့ ရှုထောင့်က ဖြစ်တယ်ဆိုတာ ပြပါတယ်။ နောက်မှာ 大切だ、難しい လို အကဲဖြတ်စကား လိုက်ပါတယ်။ တစ်ယောက်ယောက်ဆီ ဦးတည်တဲ့ လုပ်ရပ်ဆိုရင် に対して ကို သုံးပါ။",
    questions: [
      { id: "n3-g-ni-totte-q1", sentence: "私（　）、家族は何よりも大切なものです。", options: ["に対して", "にとって", "について", "によって"], answer: 1, full: "私にとって、家族は何よりも大切なものです。", translationEn: "For me, family is more important than anything.", translationMy: "ကျွန်တော့်အတွက်ဆိုရင် မိသားစုက ဘာထက်မဆို အရေးကြီးတယ်။" },
      { id: "n3-g-ni-totte-q2", sentence: "この問題は、子ども（　）少し難しすぎる。", options: ["にとって", "に対して", "について", "のついでに"], answer: 0, full: "この問題は、子どもにとって少し難しすぎる。", translationEn: "This problem is a bit too difficult for children.", translationMy: "ဒီပုစ္ဆာက ကလေးတွေအတွက် နည်းနည်း ခက်လွန်းတယ်။" },
      { id: "n3-g-ni-totte-q3", sentence: "留学生（　）、一番大変なのは住む所を探すことだ。", options: ["に対しては", "のたびには", "にとっては", "さえ"], answer: 2, full: "留学生にとっては、一番大変なのは住む所を探すことだ。", translationEn: "For international students, the hardest thing is finding a place to live.", translationMy: "နိုင်ငံခြားကျောင်းသားတွေအတွက်ဆိုရင် အခက်ဆုံးက နေစရာ ရှာရတာပါ။" },
    ],
    sakubun: [
      { id: "n3-g-ni-totte-s1", my: "ကျွန်တော့်အတွက် ဒီဓာတ်ပုံက အရမ်း တန်ဖိုးရှိတယ်။", en: "For me, this photo is very precious.", answer: "私にとって、この写真はとても大切なものだ。", highlight: "私にとって", alternatives: ["この写真は、私にとって宝物です。"], hints: [{ ja: "大切", reading: "たいせつ" }, { ja: "宝物", reading: "たからもの" }] },
      { id: "n3-g-ni-totte-s2", my: "နိုင်ငံခြားသားတွေအတွက် ခန်းဂျီးက ခက်တယ်။", en: "For foreigners, kanji is difficult.", answer: "外国人にとって、漢字は難しい。", highlight: "外国人にとって", alternatives: ["外国人にとっては、日本の漢字は難しいです。"], hints: [{ ja: "外国人", reading: "がいこくじん" }] },
      { id: "n3-g-ni-totte-s3", my: "အဲဒီ ကုမ္ပဏီအတွက် ဒီစီမံကိန်းက အရမ်း အရေးကြီးတယ်။", en: "This project is very important for that company.", answer: "その会社にとって、このプロジェクトはとても重要だ。", highlight: "会社にとって", alternatives: ["このプロジェクトは、あの会社にとって非常に重要です。"], hints: [{ ja: "重要", reading: "じゅうよう" }, { ja: "非常に", reading: "ひじょうに" }] },
    ],
  },
  {
    id: "n3-g-ni-taishite", level: "N3", week: 2, day: 5,
    pattern: "〜に対して", formation: "N + に対して / N + に対する + N",
    meaningEn: "toward ~; against ~; in contrast to ~", meaningMy: "~ကို / ~အပေါ် / ~နှင့် ဆန့်ကျင်ဘက်အနေဖြင့်",
    explanationEn: "Marks the target of an action or attitude (客に対して丁寧だ, 質問に対して答える). It can also contrast two things. Use に対する before a noun.",
    explanationMy: "လုပ်ရပ် သို့မဟုတ် သဘောထားရဲ့ ဦးတည်ရာကို ပြပါတယ် (客に対して丁寧だ = ဧည့်သည်ကို ယဉ်ကျေးတယ်)။ အရာနှစ်ခုကို ဆန့်ကျင်ဘက် ယှဉ်ပြရာမှာလည်း သုံးပါတယ်။ နာမ်ရှေ့မှာ に対する ကို သုံးပါ။",
    questions: [
      { id: "n3-g-ni-taishite-q1", sentence: "目上の人（　）は、敬語を使ったほうがいい。", options: ["にとって", "について", "によって", "に対して"], answer: 3, full: "目上の人に対しては、敬語を使ったほうがいい。", translationEn: "You should use honorific language toward your superiors.", translationMy: "ကိုယ့်ထက် ကြီးသူတွေကို ယဉ်ကျေးတဲ့ စကား (敬語) သုံးတာ ပိုကောင်းတယ်။" },
      { id: "n3-g-ni-taishite-q2", sentence: "学生の質問（　）、先生は丁寧に答えた。", options: ["にとって", "に対して", "のせいで", "のおかげで"], answer: 1, full: "学生の質問に対して、先生は丁寧に答えた。", translationEn: "The teacher answered the students' questions carefully.", translationMy: "ကျောင်းသားတွေရဲ့ မေးခွန်းတွေကို ဆရာက သေချာ ဖြေပေးခဲ့တယ်။" },
      { id: "n3-g-ni-taishite-q3", sentence: "兄が外で遊ぶのが好きなの（　）、弟は家で本を読むのが好きだ。", options: ["に対して", "にとって", "によって", "について"], answer: 0, full: "兄が外で遊ぶのが好きなのに対して、弟は家で本を読むのが好きだ。", translationEn: "While the older brother likes playing outside, the younger brother likes reading at home.", translationMy: "အစ်ကိုက အပြင်မှာ ကစားရတာ ကြိုက်ပေမဲ့ ညီကတော့ အိမ်မှာ စာဖတ်ရတာ ကြိုက်တယ်။" },
    ],
    sakubun: [
      { id: "n3-g-ni-taishite-s1", my: "သူက ဘယ်သူ့ကိုမဆို ယဉ်ယဉ်ကျေးကျေး ဆက်ဆံတယ်။", en: "He is polite to everyone.", answer: "彼は誰に対しても丁寧だ。", highlight: "誰に対しても", alternatives: ["彼はどんな人に対しても礼儀正しい。"], hints: [{ ja: "丁寧", reading: "ていねい" }, { ja: "礼儀正しい", reading: "れいぎただしい" }] },
      { id: "n3-g-ni-taishite-s2", my: "အစိုးရရဲ့ ဆုံးဖြတ်ချက်ကို လူအများက ကန့်ကွက်ကြတယ်။", en: "Many people objected to the government's decision.", answer: "政府の決定に対して、多くの人が反対した。", highlight: "決定に対して", alternatives: ["多くの人が、政府の決定に対して反対しました。"], hints: [{ ja: "政府", reading: "せいふ" }, { ja: "決定", reading: "けってい" }, { ja: "反対", reading: "はんたい" }] },
      { id: "n3-g-ni-taishite-s3", my: "ဖောက်သည်တွေရဲ့ မေးခွန်းကို ချက်ချင်း ပြန်ဖြေပေးပါ။", en: "Please reply to customers' questions right away.", answer: "お客様の質問に対して、すぐに答えてください。", highlight: "質問に対して", alternatives: ["お客さんからの質問に対して、すぐ返事をしてください。"], hints: [{ ja: "返事", reading: "へんじ" }] },
    ],
  },
  // ------------------------------------------------------------ W2 D6 ---
  {
    id: "n3-g-te-mo-kamawanai", level: "N3", week: 2, day: 6,
    pattern: "〜ても構わない", formation: "V-て / い-adj くて / な-adj・N で + も構わない",
    meaningEn: "it's all right to ~; I don't mind if ~", meaningMy: "~လည်း ရပါတယ် / ~လည်း ကိစ္စမရှိပါဘူး",
    explanationEn: "Gives or asks for permission; a slightly more formal version of 〜てもいい. 〜なくても構わない means 'you don't have to'.",
    explanationMy: "ခွင့်ပြုချက် ပေးတဲ့အခါ သို့မဟုတ် တောင်းတဲ့အခါ သုံးပါတယ်။ 〜てもいい ထက် နည်းနည်း ပိုယဉ်ကျေးပါတယ်။ 〜なくても構わない = ~မလုပ်လည်း ရပါတယ်။",
    questions: [
      { id: "n3-g-te-mo-kamawanai-q1", sentence: "「この部屋で写真を撮っても（　）か。」「ええ、どうぞ。」", options: ["いけません", "なりません", "構いません", "はずがありません"], answer: 2, full: "「この部屋で写真を撮っても構いませんか。」「ええ、どうぞ。」", translationEn: "\"Is it all right if I take photos in this room?\" \"Yes, go ahead.\"", translationMy: "\"ဒီအခန်းထဲမှာ ဓာတ်ပုံ ရိုက်လို့ ရမလား။\" \"ရပါတယ်၊ ရိုက်ပါ။\"" },
      { id: "n3-g-te-mo-kamawanai-q2", sentence: "明日の会議は、忙しければ（　）構いませんよ。", options: ["出なくても", "出ないで", "出なくて", "出ても"], answer: 0, full: "明日の会議は、忙しければ出なくても構いませんよ。", translationEn: "If you're busy, you don't have to attend tomorrow's meeting.", translationMy: "အလုပ်များရင် မနက်ဖြန် အစည်းအဝေးကို မတက်လည်း ရပါတယ်။" },
      { id: "n3-g-te-mo-kamawanai-q3", sentence: "ボールペンがなければ、鉛筆（　）構いません。", options: ["では", "でさえ", "に", "でも"], answer: 3, full: "ボールペンがなければ、鉛筆でも構いません。", translationEn: "If you don't have a ballpoint pen, a pencil is fine.", translationMy: "ဘောပင် မရှိရင် ခဲတံနဲ့လည်း ရပါတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-te-mo-kamawanai-s1", my: "ဒီကွန်ပျူတာကို သုံးလို့ ရပါတယ်။", en: "You may use this computer.", answer: "このパソコンを使っても構いません。", highlight: "使っても構いません", alternatives: ["このパソコンは使っても構わないよ。"], hints: [{ ja: "構う", reading: "かまう" }] },
      { id: "n3-g-te-mo-kamawanai-s2", my: "အချိန်မရှိရင် အခု မဖြေလည်း ရပါတယ်။", en: "If you don't have time, you don't have to answer now.", answer: "時間がなければ、今答えなくても構いません。", highlight: "答えなくても構いません", alternatives: ["時間がないなら、今返事をしなくても構わないよ。"], hints: [{ ja: "返事", reading: "へんじ" }] },
      { id: "n3-g-te-mo-kamawanai-s3", my: "ဈေး နည်းနည်း ကြီးလည်း ကိစ္စမရှိပါဘူး။", en: "I don't mind if it's a little expensive.", answer: "少し高くても構いません。", highlight: "高くても構いません", alternatives: ["値段がちょっと高くても構わない。"], hints: [{ ja: "値段", reading: "ねだん" }] },
    ],
  },
  {
    id: "n3-g-hazu-ga-nai", level: "N3", week: 2, day: 6,
    pattern: "〜はずがない", formation: "Plain form (な-adj な / N の) + はずがない",
    meaningEn: "there's no way ~; it can't be that ~", meaningMy: "~စရာ အကြောင်းမရှိ / ~ဖို့ မဖြစ်နိုင်",
    explanationEn: "Strongly denies a possibility based on the speaker's knowledge or logic. Stronger than 〜ないはずだ; close to 〜わけがない.",
    explanationMy: "ကိုယ်သိထားတဲ့ အချက်တွေ သို့မဟုတ် ယုတ္တိအရ 'ဒီလို ဖြစ်ဖို့ လုံးဝ မဖြစ်နိုင်ဘူး' လို့ ပြင်းပြင်းထန်ထန် ငြင်းတဲ့အခါ သုံးပါတယ်။ 〜ないはずだ ထက် ပိုအားကောင်းပါတယ်။",
    questions: [
      { id: "n3-g-hazu-ga-nai-q1", sentence: "あんなに練習したんだから、負ける（　）。", options: ["はずだ", "はずがない", "わけだ", "ことにする"], answer: 1, full: "あんなに練習したんだから、負けるはずがない。", translationEn: "We practiced so hard, so there's no way we'll lose.", translationMy: "အဲဒီလောက် လေ့ကျင့်ခဲ့တာဆိုတော့ ရှုံးစရာ အကြောင်းမရှိဘူး။" },
      { id: "n3-g-hazu-ga-nai-q2", sentence: "彼女は昨日から海外旅行中だ。ここにいる（　）。", options: ["はずだ", "わけだ", "ところだ", "はずがない"], answer: 3, full: "彼女は昨日から海外旅行中だ。ここにいるはずがない。", translationEn: "She's been traveling abroad since yesterday. There's no way she's here.", translationMy: "သူမက မနေ့ကစပြီး နိုင်ငံခြား ခရီးထွက်နေတာ။ ဒီမှာ ရှိနေစရာ အကြောင်းမရှိဘူး။" },
      { id: "n3-g-hazu-ga-nai-q3", sentence: "あんなに静かな人が、そんなひどいことを（　）はずがない。", options: ["言いの", "言っての", "言う", "言うな"], answer: 2, full: "あんなに静かな人が、そんなひどいことを言うはずがない。", translationEn: "There's no way such a quiet person would say something so terrible.", translationMy: "အဲဒီလောက် အေးဆေးတဲ့ လူက အဲဒီလို ဆိုးတဲ့ စကားမျိုး ပြောစရာ အကြောင်းမရှိဘူး။" },
    ],
    sakubun: [
      { id: "n3-g-hazu-ga-nai-s1", my: "ဒီလောက် လွယ်တဲ့ စာမေးပွဲမှာ သူ ကျစရာ အကြောင်းမရှိဘူး။", en: "There's no way he'd fail such an easy exam.", answer: "こんなに簡単な試験に、彼が落ちるはずがない。", highlight: "落ちるはずがない", alternatives: ["こんな簡単な試験で、彼が落ちるはずがない。"], hints: [{ ja: "試験", reading: "しけん" }, { ja: "落ちる", reading: "おちる" }] },
      { id: "n3-g-hazu-ga-nai-s2", my: "ဒီလောက် ဈေးပေါတဲ့ စိန်က အစစ် ဖြစ်စရာ အကြောင်းမရှိဘူး။", en: "There's no way a diamond this cheap is real.", answer: "こんなに安いダイヤモンドが本物のはずがない。", highlight: "本物のはずがない", alternatives: ["こんなに安いダイヤが本物であるはずがない。"], hints: [{ ja: "本物", reading: "ほんもの" }] },
      { id: "n3-g-hazu-ga-nai-s3", my: "တံခါးကို သော့ခတ်ခဲ့တယ်။ ပွင့်နေစရာ အကြောင်းမရှိဘူး။", en: "I locked the door. There's no way it's open.", answer: "ドアに鍵をかけたから、開いているはずがない。", highlight: "開いているはずがない", alternatives: ["ちゃんと鍵をかけたので、ドアが開いているはずがない。"], hints: [{ ja: "鍵", reading: "かぎ" }] },
    ],
  },
  // ------------------------------------------------------------ W3 D1 ---
  {
    id: "n3-g-koto-wa-nai", level: "N3", week: 3, day: 1,
    pattern: "〜ことはない", formation: "V-る + ことはない",
    meaningEn: "there's no need to ~", meaningMy: "~ရန် မလိုအပ်ပါ",
    explanationEn: "Says an action is unnecessary, often to reassure someone (心配することはない).",
    explanationMy: "တစ်ခုခု လုပ်ဖို့ မလိုဘူးလို့ ပြောတဲ့အခါ သုံးပါတယ်။ အများအားဖြင့် တစ်ဖက်လူ စိတ်သက်သာအောင် နှစ်သိမ့်ရာမှာ သုံးပါတယ် (心配することはない = စိတ်ပူစရာ မလိုဘူး)။",
    questions: [
      { id: "n3-g-koto-wa-nai-q1", sentence: "まだ時間があるから、そんなに急ぐ（　）。", options: ["ことはない", "はずがない", "わけだ", "ところだ"], answer: 0, full: "まだ時間があるから、そんなに急ぐことはない。", translationEn: "There's still time, so there's no need to rush like that.", translationMy: "အချိန် ရှိသေးတယ်၊ အဲဒီလောက် လောစရာ မလိုပါဘူး။" },
      { id: "n3-g-koto-wa-nai-q2", sentence: "小さなミスだから、そんなに（　）ことはないよ。", options: ["落ち込んだ", "落ち込む", "落ち込んで", "落ち込み"], answer: 1, full: "小さなミスだから、そんなに落ち込むことはないよ。", translationEn: "It's only a small mistake, so there's no need to feel so down.", translationMy: "အမှား သေးသေးလေးပဲ၊ အဲဒီလောက် စိတ်ဓာတ်ကျစရာ မလိုပါဘူး။" },
      { id: "n3-g-koto-wa-nai-q3", sentence: "電話で聞けばわかるから、わざわざ窓口まで行く（　）。", options: ["わけにはいかない", "ことになる", "ことはない", "ようにする"], answer: 2, full: "電話で聞けばわかるから、わざわざ窓口まで行くことはない。", translationEn: "You can find out by phone, so there's no need to go all the way to the counter.", translationMy: "ဖုန်းနဲ့ မေးရင် သိနိုင်တယ်၊ ကောင်တာအထိ တကူးတက သွားစရာ မလိုဘူး။" },
    ],
    sakubun: [
      { id: "n3-g-koto-wa-nai-s1", my: "ငါ ကူညီပေးမှာပါ၊ စိတ်ပူစရာ မလိုပါဘူး။", en: "I'll help you, so there's no need to worry.", answer: "私が手伝うから、心配することはないよ。", highlight: "心配することはない", alternatives: ["手伝ってあげるから、心配することはない。"], hints: [{ ja: "心配", reading: "しんぱい" }] },
      { id: "n3-g-koto-wa-nai-s2", my: "သူ့အမှားပါ၊ မင်း တောင်းပန်စရာ မလိုဘူး။", en: "It's his fault. There's no need for you to apologize.", answer: "彼のミスなんだから、あなたが謝ることはない。", highlight: "謝ることはない", alternatives: ["悪いのは彼だから、君が謝ることはないよ。"], hints: [{ ja: "謝る", reading: "あやまる" }] },
      { id: "n3-g-koto-wa-nai-s3", my: "ဒီစာအုပ်ကို စာကြည့်တိုက်မှာ ငှားလို့ရတယ်၊ ဝယ်စရာ မလိုဘူး။", en: "You can borrow this book from the library. There's no need to buy it.", answer: "この本は図書館で借りられるから、買うことはない。", highlight: "買うことはない", alternatives: ["この本は図書館にあるので、わざわざ買うことはないよ。"], hints: [{ ja: "図書館", reading: "としょかん" }, { ja: "借りる", reading: "かりる" }] },
    ],
  },
  {
    id: "n3-g-wake-ni-wa-ikanai", level: "N3", week: 3, day: 1,
    pattern: "〜わけにはいかない／〜ないわけにはいかない", formation: "V-る + わけにはいかない / V-ない + わけにはいかない",
    meaningEn: "can't (afford to) ~ / have to ~", meaningMy: "~၍ မဖြစ်ပါ / မ~၍ မဖြစ်ပါ",
    explanationEn: "Two forms, both about what duty, common sense or the situation allows. V-る + わけにはいかない: you can't do it (休むわけにはいかない — I can't take the day off). V-ない + わけにはいかない: you can't NOT do it, so you have to (行かないわけにはいかない — I have to go).",
    explanationMy: "ပုံစံ နှစ်မျိုး ရှိပါတယ်။ နှစ်ခုလုံးက တာဝန်၊ လူမှုသဘော၊ အခြေအနေအရ ဖြစ်ပါတယ်။ V-る + わけにはいかない ဆိုရင် လုပ်လို့ မဖြစ်ဘူး (休むわけにはいかない = ပျက်ကွက်လို့ မဖြစ်ဘူး)။ V-ない + わけにはいかない ဆိုရင် မလုပ်လို့ မဖြစ်ဘူး၊ ဒါကြောင့် လုပ်ရမယ် (行かないわけにはいかない = မသွားလို့ မဖြစ်ဘူး၊ သွားရမယ်)။",
    questions: [
      { id: "n3-g-wake-ni-wa-ikanai-q1", sentence: "明日は大事な試験があるので、休む（　）。", options: ["ことはない", "わけにはいかない", "はずだ", "ばかりいる"], answer: 1, full: "明日は大事な試験があるので、休むわけにはいかない。", translationEn: "I have an important exam tomorrow, so I can't take the day off.", translationMy: "မနက်ဖြန် အရေးကြီးတဲ့ စာမေးပွဲ ရှိလို့ ပျက်ကွက်လို့ မဖြစ်ဘူး။" },
      { id: "n3-g-wake-ni-wa-ikanai-q2", sentence: "先輩に誘われたら、（　）わけにはいかない。", options: ["行く", "行った", "行かない", "行って"], answer: 2, full: "先輩に誘われたら、行かないわけにはいかない。", translationEn: "If a senior colleague invites me, I can't not go.", translationMy: "စီနီယာက ခေါ်ရင် မသွားလို့ မဖြစ်ဘူး။" },
      { id: "n3-g-wake-ni-wa-ikanai-q3", sentence: "車で来たので、お酒を飲む（　）。", options: ["わけにはいかない", "わけだ", "ことにする", "ようにする"], answer: 0, full: "車で来たので、お酒を飲むわけにはいかない。", translationEn: "I came by car, so I can't drink alcohol.", translationMy: "ကားနဲ့ လာခဲ့တာမို့ အရက် သောက်လို့ မဖြစ်ဘူး။" },
    ],
    sakubun: [
      { id: "n3-g-wake-ni-wa-ikanai-s1", my: "ဒါ ကုမ္ပဏီရဲ့ လျှို့ဝှက်ချက်မို့ ပြောပြလို့ မဖြစ်ဘူး။", en: "It's a company secret, so I can't tell you.", answer: "会社の秘密なので、話すわけにはいかない。", highlight: "話すわけにはいかない", alternatives: ["会社の秘密だから、教えるわけにはいかない。"], hints: [{ ja: "秘密", reading: "ひみつ" }] },
      { id: "n3-g-wake-ni-wa-ikanai-s2", my: "ကလေးတွေ စောင့်နေလို့ စောစော မပြန်လို့ မဖြစ်ဘူး။", en: "My children are waiting, so I have to go home early.", answer: "子どもが待っているので、早く帰らないわけにはいかない。", highlight: "帰らないわけにはいかない", alternatives: ["子どもたちが待っているから、早く帰らないわけにはいかない。"], hints: [{ ja: "待つ", reading: "まつ" }] },
      { id: "n3-g-wake-ni-wa-ikanai-s3", my: "ဆရာ ပေးထားတဲ့ အိမ်စာကို မလုပ်ဘဲ နေလို့ မဖြစ်ဘူး။", en: "I can't just not do the homework the teacher set.", answer: "先生に出された宿題を、やらないわけにはいかない。", highlight: "やらないわけにはいかない", alternatives: ["先生が出した宿題だから、しないわけにはいかない。"], hints: [{ ja: "宿題", reading: "しゅくだい" }] },
    ],
  },
  // ------------------------------------------------------------ W3 D2 ---
  {
    id: "n3-g-you-to-suru", level: "N3", week: 3, day: 2,
    pattern: "〜ようとする", formation: "V-(よ)う + とする",
    meaningEn: "try to ~; be about to ~", meaningMy: "~ရန် ကြိုးစားသည် / ~တော့မည့်ဆဲဆဲ ဖြစ်သည်",
    explanationEn: "Volitional form + とする: trying to do something (often without success), or being just about to do it when something happens (出かけようとしたとき).",
    explanationMy: "တစ်ခုခု လုပ်ဖို့ ကြိုးစားတာ (အများအားဖြင့် မအောင်မြင်ခဲ့)၊ ဒါမှမဟုတ် လုပ်တော့မယ့် အချိန်မှာ တခြားတစ်ခု ဖြစ်လာတာကို ပြပါတယ် (出かけようとしたとき = အပြင်ထွက်မလို့ လုပ်တုန်း)။",
    questions: [
      { id: "n3-g-you-to-suru-q1", sentence: "出かけ（　）としたとき、雨が降ってきた。", options: ["る", "よう", "ない", "て"], answer: 1, full: "出かけようとしたとき、雨が降ってきた。", translationEn: "Just as I was about to go out, it started to rain.", translationMy: "အပြင်ထွက်မလို့ လုပ်တုန်း မိုးရွာလာတယ်။" },
      { id: "n3-g-you-to-suru-q2", sentence: "赤ちゃんが一人で（　）としている。", options: ["立とう", "立つ", "立って", "立った"], answer: 0, full: "赤ちゃんが一人で立とうとしている。", translationEn: "The baby is trying to stand up on its own.", translationMy: "ကလေးလေးက တစ်ယောက်တည်း မတ်တတ်ရပ်ဖို့ ကြိုးစားနေတယ်။" },
      { id: "n3-g-you-to-suru-q3", sentence: "何度思い出そう（　）、彼の名前が出てこない。", options: ["ばかりで", "ことは", "ように", "としても"], answer: 3, full: "何度思い出そうとしても、彼の名前が出てこない。", translationEn: "However hard I try to remember, his name won't come to me.", translationMy: "ဘယ်နှခါ ပြန်စဉ်းစားကြည့်ကြည့် သူ့နာမည်ကို သတိမရဘူး။" },
    ],
    sakubun: [
      { id: "n3-g-you-to-suru-s1", my: "အိပ်မလို့ လုပ်တုန်း ဖုန်းမြည်လာတယ်။", en: "Just as I was about to go to sleep, the phone rang.", answer: "寝ようとしたとき、電話が鳴った。", highlight: "寝ようとした", alternatives: ["寝ようとしたところに、電話がかかってきた。"], hints: [{ ja: "鳴る", reading: "なる" }] },
      { id: "n3-g-you-to-suru-s2", my: "ပုလင်းအဖုံးကို ဖွင့်ဖို့ ကြိုးစားပေမဲ့ မပွင့်ဘူး။", en: "I tried to open the jar, but the lid wouldn't come off.", answer: "瓶のふたを開けようとしたが、開かなかった。", highlight: "開けようとした", alternatives: ["ふたを開けようとしたけど、全然開かなかった。"], hints: [{ ja: "瓶", reading: "びん" }] },
      { id: "n3-g-you-to-suru-s3", my: "အိမ်က ကြောင်က စားပွဲပေါ် ခုန်တက်ဖို့ ကြိုးစားနေတယ်။", en: "Our cat is trying to jump onto the table.", answer: "うちの猫がテーブルに飛び乗ろうとしている。", highlight: "飛び乗ろうとしている", alternatives: ["猫がテーブルの上に飛び乗ろうとしている。"], hints: [{ ja: "飛び乗る", reading: "とびのる" }] },
    ],
  },
  {
    id: "n3-g-ba-hodo", level: "N3", week: 3, day: 2,
    pattern: "〜ば〜ほど", formation: "V-ば + V-る + ほど / い-adj-ければ + い-adj + ほど",
    meaningEn: "the more ~, the more ~", meaningMy: "~လေ ~လေ",
    explanationEn: "As one thing increases, another changes with it. The same word is repeated: first the ば form, then the plain form + ほど (練習すればするほど).",
    explanationMy: "တစ်ခု များလာလေ နောက်တစ်ခု ပြောင်းလာလေ ဆိုတဲ့ အဓိပ္ပာယ်ပါ။ စကားလုံး တစ်ခုတည်းကို ば ပုံစံ၊ ပြီးတော့ ရိုးရိုးပုံစံ + ほど ဆိုပြီး ထပ်သုံးပါတယ် (練習すればするほど = လေ့ကျင့်လေ … လေ)။",
    questions: [
      { id: "n3-g-ba-hodo-q1", sentence: "日本語は勉強すれば（　）ほど、おもしろくなる。", options: ["した", "する", "して", "しよう"], answer: 1, full: "日本語は勉強すればするほど、おもしろくなる。", translationEn: "The more you study Japanese, the more interesting it gets.", translationMy: "ဂျပန်စာက လေ့လာလေ စိတ်ဝင်စားဖို့ ကောင်းလာလေပဲ။" },
      { id: "n3-g-ba-hodo-q2", sentence: "部屋は広ければ広い（　）いいというわけではない。", options: ["ほど", "ばかり", "だけ", "さえ"], answer: 0, full: "部屋は広ければ広いほどいいというわけではない。", translationEn: "It's not true that the bigger a room is, the better.", translationMy: "အခန်းက ကျယ်လေ ကောင်းလေလို့ မဆိုနိုင်ပါဘူး။" },
      { id: "n3-g-ba-hodo-q3", sentence: "考えれば考える（　）、わからなくなってきた。", options: ["うちに", "ついでに", "たびに", "ほど"], answer: 3, full: "考えれば考えるほど、わからなくなってきた。", translationEn: "The more I thought about it, the less I understood.", translationMy: "စဉ်းစားလေ နားမလည်လေ ဖြစ်လာတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-ba-hodo-s1", my: "ဘာသာစကားက သုံးလေ ကျွမ်းကျင်လေပဲ။", en: "The more you use a language, the better you get at it.", answer: "言葉は使えば使うほど上手になる。", highlight: "使えば使うほど", alternatives: ["言語は使えば使うほど上手になります。"], hints: [{ ja: "上手", reading: "じょうず" }] },
      { id: "n3-g-ba-hodo-s2", my: "ဈေးနှုန်းက သက်သာလေ ကောင်းလေပဲ။", en: "The cheaper, the better.", answer: "値段は安ければ安いほどいい。", highlight: "安ければ安いほど", alternatives: ["安ければ安いほどうれしい。"], hints: [{ ja: "値段", reading: "ねだん" }] },
      { id: "n3-g-ba-hodo-s3", my: "ဒီသီချင်းကို နားထောင်လေ ကြိုက်လာလေပဲ။", en: "The more I listen to this song, the more I like it.", answer: "この歌は聞けば聞くほど好きになる。", highlight: "聞けば聞くほど", alternatives: ["この曲は聞けば聞くほど好きになる。"], hints: [{ ja: "歌", reading: "うた" }] },
    ],
  },
  // ------------------------------------------------------------ W3 D3 ---
  {
    id: "n3-g-toori-ni", level: "N3", week: 3, day: 3,
    pattern: "〜とおり（に）", formation: "V-る / V-た + とおり（に） / N の + とおり（に） / N + どおり（に）",
    meaningEn: "as ~; exactly the way ~", meaningMy: "~အတိုင်း",
    explanationEn: "Something is done or happens exactly as said or shown (説明のとおりに, 思ったとおり). Straight after a noun it becomes どおり (予定どおり).",
    explanationMy: "ပြောထား၊ ပြထားတဲ့အတိုင်း တိတိကျကျ လုပ်တာ၊ ဖြစ်တာကို ပြပါတယ် (説明のとおりに = ရှင်းပြထားတဲ့အတိုင်း)။ နာမ်နောက် တိုက်ရိုက်ဆက်ရင် どおり ဖြစ်ပါတယ် (予定どおり = အစီအစဉ်အတိုင်း)။",
    questions: [
      { id: "n3-g-toori-ni-q1", sentence: "先生が言った（　）に、もう一度やってみてください。", options: ["とおり", "ほど", "ばかり", "うち"], answer: 0, full: "先生が言ったとおりに、もう一度やってみてください。", translationEn: "Please try once more, just as the teacher said.", translationMy: "ဆရာ ပြောခဲ့တဲ့အတိုင်း နောက်တစ်ခါ လုပ်ကြည့်ပါ။" },
      { id: "n3-g-toori-ni-q2", sentence: "電車は予定（　）、九時に東京駅に着いた。", options: ["ように", "どおり", "ほど", "まま"], answer: 1, full: "電車は予定どおり、九時に東京駅に着いた。", translationEn: "The train arrived at Tokyo Station at nine, right on schedule.", translationMy: "ရထားက အစီအစဉ်အတိုင်း ကိုးနာရီမှာ တိုကျိုဘူတာ ရောက်တယ်။" },
      { id: "n3-g-toori-ni-q3", sentence: "地図の（　）に歩いたのに、道に迷ってしまった。", options: ["ほど", "まま", "ため", "とおり"], answer: 3, full: "地図のとおりに歩いたのに、道に迷ってしまった。", translationEn: "I walked exactly as the map showed, but I still got lost.", translationMy: "မြေပုံအတိုင်း လမ်းလျှောက်ခဲ့ပေမဲ့ လမ်းပျောက်သွားတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-toori-ni-s1", my: "လမ်းညွှန်စာအုပ်ထဲက အတိုင်း စက်ကို တပ်ဆင်လိုက်တယ်။", en: "I put the machine together exactly as the manual said.", answer: "説明書のとおりに、機械を組み立てた。", highlight: "説明書のとおりに", alternatives: ["説明書どおりに機械を組み立てた。"], hints: [{ ja: "説明書", reading: "せつめいしょ" }, { ja: "組み立てる", reading: "くみたてる" }] },
      { id: "n3-g-toori-ni-s2", my: "ထင်ထားတဲ့အတိုင်းပဲ စာမေးပွဲက ခက်တယ်။", en: "Just as I thought, the exam was hard.", answer: "思ったとおり、試験は難しかった。", highlight: "思ったとおり", alternatives: ["思っていたとおり、試験は難しかった。"], hints: [{ ja: "試験", reading: "しけん" }] },
      { id: "n3-g-toori-ni-s3", my: "ငါ ပြောတဲ့အတိုင်း လိုက်ရေးပါ။", en: "Write it down exactly as I say it.", answer: "私が言うとおりに書いてください。", highlight: "言うとおりに", alternatives: ["私の言うとおりに書いてください。"], hints: [] },
    ],
  },
  {
    id: "n3-g-mama", level: "N3", week: 3, day: 3,
    pattern: "〜まま", formation: "V-た / V-ない + まま / N の + まま / い-adj / な-adj な + まま",
    meaningEn: "as it is; still ~ (unchanged)", meaningMy: "~ထားလျက်၊ ~အတိုင်း (မပြောင်းလဲဘဲ)",
    explanationEn: "A state stays unchanged while something else happens—often when it would normally change (電気をつけたまま寝た).",
    explanationMy: "အခြေအနေ တစ်ခု မပြောင်းလဲဘဲ ဆက်ရှိနေစဉ် တခြားတစ်ခု ဖြစ်တာကို ပြပါတယ်။ ပုံမှန်ဆို ပြောင်းသင့်တာ မပြောင်းခဲ့တဲ့အခါ အသုံးများပါတယ် (電気をつけたまま寝た = မီးဖွင့်ထားလျက် အိပ်ပျော်သွားတယ်)။",
    questions: [
      { id: "n3-g-mama-q1", sentence: "昨日はテレビをつけた（　）寝てしまった。", options: ["まま", "ほど", "とおり", "ところ"], answer: 0, full: "昨日はテレビをつけたまま寝てしまった。", translationEn: "Last night I fell asleep with the TV on.", translationMy: "မနေ့ညက တီဗီ ဖွင့်ထားလျက်နဲ့ အိပ်ပျော်သွားတယ်။" },
      { id: "n3-g-mama-q2", sentence: "靴を（　）まま、部屋に入らないでください。", options: ["はく", "はいた", "はかない", "はいて"], answer: 1, full: "靴をはいたまま、部屋に入らないでください。", translationEn: "Please don't come into the room with your shoes on.", translationMy: "ဖိနပ် စီးထားလျက်နဲ့ အခန်းထဲ မဝင်ပါနဲ့။" },
      { id: "n3-g-mama-q3", sentence: "このりんごは皮の（　）食べられます。", options: ["とおり", "ほど", "ため", "まま"], answer: 3, full: "このりんごは皮のまま食べられます。", translationEn: "You can eat this apple with the skin on.", translationMy: "ဒီပန်းသီးကို အခွံမနွှာဘဲ စားလို့ရတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-mama-s1", my: "ပြတင်းပေါက်ကို ဖွင့်ထားလျက်နဲ့ အပြင်ထွက်သွားမိတယ်။", en: "I went out and left the window open.", answer: "窓を開けたまま出かけてしまった。", highlight: "開けたまま", alternatives: ["窓を開けたまま、出かけてしまいました。"], hints: [{ ja: "窓", reading: "まど" }] },
      { id: "n3-g-mama-s2", my: "ဒီမြို့လေးက ဆယ်နှစ်ကြာတာတောင် အရင်အတိုင်းပဲ။", en: "Even after ten years, this town is just as it was.", answer: "この町は十年たっても昔のままだ。", highlight: "昔のまま", alternatives: ["十年たっても、この町は昔のままだ。"], hints: [{ ja: "昔", reading: "むかし" }] },
      { id: "n3-g-mama-s3", my: "ငှားထားတဲ့ စာအုပ်ကို ပြန်မပေးရသေးဘဲ ဒီအတိုင်း ကျန်နေတယ်။", en: "I still haven't returned the book I borrowed.", answer: "借りた本を返さないままになっている。", highlight: "返さないまま", alternatives: ["借りた本を、まだ返さないままだ。"], hints: [{ ja: "返す", reading: "かえす" }] },
    ],
  },
  // ------------------------------------------------------------ W3 D4 ---
  {
    id: "n3-g-kke", level: "N3", week: 3, day: 4,
    pattern: "〜っけ", formation: "Plain form (だ / た) + っけ",
    meaningEn: "was it ~? (checking something you've forgotten)", meaningMy: "~တုန်း / ~ခဲ့သလား (မေ့နေလို့ ပြန်မေး)",
    explanationEn: "Casual speech. Used to check something you once knew but can't recall, asking someone else or yourself (会議は何時だっけ？).",
    explanationMy: "ပြောဆိုစကားမှာ သုံးပါတယ်။ သိခဲ့ဖူးပေမဲ့ မေ့နေတဲ့ အရာကို တခြားသူကို ဖြစ်ဖြစ်၊ ကိုယ့်ကိုယ်ကို ဖြစ်ဖြစ် ပြန်မေးတဲ့အခါ သုံးပါတယ် (会議は何時だっけ？ = အစည်းအဝေးက ဘယ်နှနာရီတုန်း)။",
    questions: [
      { id: "n3-g-kke-q1", sentence: "あれ、明日の会議は何時から（　）？", options: ["だっけ", "っぽい", "らしい", "ことか"], answer: 0, full: "あれ、明日の会議は何時からだっけ？", translationEn: "Huh, what time does tomorrow's meeting start again?", translationMy: "ဟင်၊ မနက်ဖြန် အစည်းအဝေးက ဘယ်နှနာရီ စတာတုန်း။" },
      { id: "n3-g-kke-q2", sentence: "あの人、どこかで（　）っけ？", options: ["会う", "会った", "会おう", "会って"], answer: 1, full: "あの人、どこかで会ったっけ？", translationEn: "Have I met that person somewhere before?", translationMy: "အဲဒီလူကို တစ်နေရာရာမှာ တွေ့ဖူးသလားမသိဘူး။" },
      { id: "n3-g-kke-q3", sentence: "君の誕生日って、来週（　）っけ？", options: ["な", "の", "だ", "で"], answer: 2, full: "君の誕生日って、来週だっけ？", translationEn: "Your birthday's next week, isn't it?", translationMy: "မင်းမွေးနေ့က နောက်အပတ် မဟုတ်လား။" },
    ],
    sakubun: [
      { id: "n3-g-kke-s1", my: "အဲဒီ ရုပ်ရှင်နာမည်က ဘာတုန်း။", en: "What was the title of that movie again?", answer: "あの映画のタイトル、何だっけ？", highlight: "何だっけ", alternatives: ["あの映画、何という名前だっけ？"], hints: [{ ja: "映画", reading: "えいが" }] },
      { id: "n3-g-kke-s2", my: "ဒီအကြောင်း မင်းကို ပြောပြပြီးပြီလား။", en: "Did I already tell you about this?", answer: "この話、もう君に話したっけ？", highlight: "話したっけ", alternatives: ["この話って、前に話したっけ？"], hints: [] },
      { id: "n3-g-kke-s3", my: "ဒီနေ့ အဲဒီဆိုင် ပိတ်ရက်လား။", en: "Is that shop closed today? (I can't remember.)", answer: "今日って、あの店は休みだっけ？", highlight: "休みだっけ", alternatives: ["今日はあの店、休みだっけ？"], hints: [{ ja: "休み", reading: "やすみ" }] },
    ],
  },
  {
    id: "n3-g-zu-ni", level: "N3", week: 3, day: 4,
    pattern: "〜ずに", formation: "V-ない stem + ずに（する → せずに）",
    meaningEn: "without doing ~", meaningMy: "မ~ဘဲ",
    explanationEn: "A slightly written-style version of 〜ないで: doing something without doing ~. する becomes せずに.",
    explanationMy: "〜ないで နဲ့ အဓိပ္ပာယ်တူပြီး နည်းနည်း စာဆန်ပါတယ်။ ~ ကို မလုပ်ဘဲ တခြားတစ်ခု လုပ်တာကို ပြပါတယ်။ する ကတော့ せずに ဖြစ်ပါတယ်။",
    questions: [
      { id: "n3-g-zu-ni-q1", sentence: "今朝は朝ご飯を食べ（　）、家を出た。", options: ["ずに", "ないに", "なくて", "ぬに"], answer: 0, full: "今朝は朝ご飯を食べずに、家を出た。", translationEn: "This morning I left home without eating breakfast.", translationMy: "ဒီမနက် မနက်စာ မစားဘဲ အိမ်က ထွက်လာခဲ့တယ်။" },
      { id: "n3-g-zu-ni-q2", sentence: "辞書を（　）ずに、この本が読めるようになりたい。", options: ["使う", "使わ", "使い", "使え"], answer: 1, full: "辞書を使わずに、この本が読めるようになりたい。", translationEn: "I want to be able to read this book without a dictionary.", translationMy: "အဘိဓာန် မသုံးဘဲ ဒီစာအုပ်ကို ဖတ်နိုင်ချင်တယ်။" },
      { id: "n3-g-zu-ni-q3", sentence: "連絡も（　）ずに、彼は会社を休んだ。", options: ["しない", "し", "さ", "せ"], answer: 3, full: "連絡もせずに、彼は会社を休んだ。", translationEn: "He took the day off work without even letting anyone know.", translationMy: "သူက အကြောင်းတောင် မကြားဘဲ အလုပ်ပျက်ခဲ့တယ်။" },
    ],
    sakubun: [
      { id: "n3-g-zu-ni-s1", my: "ထီး မယူဘဲ အပြင်ထွက်လို့ မိုးမိသွားတယ်။", en: "I went out without an umbrella and got caught in the rain.", answer: "傘を持たずに出かけて、雨にぬれてしまった。", highlight: "持たずに", alternatives: ["傘を持たずに出かけたので、雨にぬれた。"], hints: [{ ja: "傘", reading: "かさ" }, { ja: "ぬれる", reading: "ぬれる" }] },
      { id: "n3-g-zu-ni-s2", my: "အဖြေကို မကြည့်ဘဲ ပုစ္ဆာကို ဖြေကြည့်ပါ။", en: "Try solving the problem without looking at the answer.", answer: "答えを見ずに、問題を解いてみてください。", highlight: "見ずに", alternatives: ["答えを見ずに問題を解いてください。"], hints: [{ ja: "解く", reading: "とく" }] },
      { id: "n3-g-zu-ni-s3", my: "တစ်ညလုံး မအိပ်ဘဲ စာကျက်ခဲ့တယ်။", en: "I studied all night without sleeping.", answer: "一晩中寝ずに勉強した。", highlight: "寝ずに", alternatives: ["一晩中、寝ないで勉強した。"], hints: [{ ja: "一晩中", reading: "ひとばんじゅう" }] },
    ],
  },
  // ------------------------------------------------------------ W3 D5 ---
  {
    id: "n3-g-kara-koso", level: "N3", week: 3, day: 5,
    pattern: "〜からこそ", formation: "Plain form + からこそ",
    meaningEn: "precisely because ~", meaningMy: "~သောကြောင့်ပင်",
    explanationEn: "Stresses that this—and nothing else—is the real reason, often a positive or unexpected one (好きだからこそ厳しく言う).",
    explanationMy: "တကယ့် အကြောင်းရင်းက ဒါပဲ ဆိုပြီး အလေးပေး ပြောတဲ့အခါ သုံးပါတယ်။ အများအားဖြင့် ကောင်းတဲ့ (သို့) မထင်မှတ်ထားတဲ့ အကြောင်းရင်း ဖြစ်ပါတယ် (好きだからこそ厳しく言う = ချစ်လို့ပဲ တင်းတင်းကျပ်ကျပ် ပြောတာ)။",
    questions: [
      { id: "n3-g-kara-koso-q1", sentence: "あなたのことを心配している（　）、厳しく言うんです。", options: ["からこそ", "おかげで", "せいで", "ばかりに"], answer: 0, full: "あなたのことを心配しているからこそ、厳しく言うんです。", translationEn: "It's precisely because I worry about you that I'm being strict.", translationMy: "မင်းအတွက် စိတ်ပူလို့ပဲ တင်းတင်းကျပ်ကျပ် ပြောနေတာ။" },
      { id: "n3-g-kara-koso-q2", sentence: "毎日練習した（　）、優勝できたのだと思う。", options: ["ついでに", "からこそ", "たびに", "うちに"], answer: 1, full: "毎日練習したからこそ、優勝できたのだと思う。", translationEn: "I think we won precisely because we practised every day.", translationMy: "နေ့တိုင်း လေ့ကျင့်ခဲ့လို့ပဲ ဗိုလ်စွဲနိုင်ခဲ့တာလို့ ထင်တယ်။" },
      { id: "n3-g-kara-koso-q3", sentence: "苦しい時を一緒に乗り越えた（　）、今の私たちがある。", options: ["だけ", "ほど", "さえ", "からこそ"], answer: 3, full: "苦しい時を一緒に乗り越えたからこそ、今の私たちがある。", translationEn: "We are who we are today precisely because we got through the hard times together.", translationMy: "ခက်ခဲတဲ့ အချိန်တွေကို အတူတူ ကျော်ဖြတ်ခဲ့လို့ပဲ ဒီနေ့ ငါတို့ ဒီလို ဖြစ်နေတာ။" },
    ],
    sakubun: [
      { id: "n3-g-kara-koso-s1", my: "ခက်လို့ပဲ စိတ်ဝင်စားဖို့ ကောင်းတာ။", en: "It's interesting precisely because it's difficult.", answer: "難しいからこそ、おもしろいんだ。", highlight: "難しいからこそ", alternatives: ["難しいからこそ面白い。"], hints: [] },
      { id: "n3-g-kara-koso-s2", my: "မင်းကို ယုံလို့ပဲ ဒီအလုပ်ကို အပ်တာ။", en: "I'm giving you this job precisely because I trust you.", answer: "君を信頼しているからこそ、この仕事を任せるんだ。", highlight: "信頼しているからこそ", alternatives: ["あなたを信じているからこそ、この仕事を頼むのです。"], hints: [{ ja: "信頼", reading: "しんらい" }, { ja: "任せる", reading: "まかせる" }] },
      { id: "n3-g-kara-koso-s3", my: "အလုပ်များတဲ့ အချိန်မှာပဲ အနားယူဖို့ ပိုအရေးကြီးတယ်။", en: "It's precisely when you're busy that rest matters most.", answer: "忙しい時だからこそ、休むことが大切だ。", highlight: "だからこそ", alternatives: ["忙しいからこそ、休みが大切だ。"], hints: [{ ja: "大切", reading: "たいせつ" }] },
    ],
  },
  {
    id: "n3-g-ni-kurabete", level: "N3", week: 3, day: 5,
    pattern: "〜に比べて", formation: "N + に比べて / に比べると",
    meaningEn: "compared with ~", meaningMy: "~နှင့် နှိုင်းယှဉ်လျှင်",
    explanationEn: "Compares two things or two points in time (去年に比べて). に比べると is just as common.",
    explanationMy: "အရာ နှစ်ခု (သို့) အချိန် နှစ်ခုကို နှိုင်းယှဉ်တဲ့အခါ သုံးပါတယ် (去年に比べて = မနှစ်ကနဲ့ ယှဉ်ရင်)။ に比べると လည်း အသုံးများပါတယ်။",
    questions: [
      { id: "n3-g-ni-kurabete-q1", sentence: "今年の夏は、去年（　）ずっと暑い。", options: ["に比べて", "について", "によって", "に対して"], answer: 0, full: "今年の夏は、去年に比べてずっと暑い。", translationEn: "This summer is much hotter than last year.", translationMy: "ဒီနှစ် နွေက မနှစ်ကနဲ့ ယှဉ်ရင် အများကြီး ပိုပူတယ်။" },
      { id: "n3-g-ni-kurabete-q2", sentence: "東京（　）、この町は物価が安い。", options: ["にとって", "に比べると", "のたびに", "のおかげで"], answer: 1, full: "東京に比べると、この町は物価が安い。", translationEn: "Compared with Tokyo, prices in this town are low.", translationMy: "တိုကျိုနဲ့ ယှဉ်ရင် ဒီမြို့က ကုန်ဈေးနှုန်း သက်သာတယ်။" },
      { id: "n3-g-ni-kurabete-q3", sentence: "兄に（　）、私は背が低い。", options: ["比べる", "比べた", "比べ", "比べて"], answer: 3, full: "兄に比べて、私は背が低い。", translationEn: "Compared with my older brother, I'm short.", translationMy: "အစ်ကိုနဲ့ ယှဉ်ရင် ကျွန်တော်က အရပ်ပုတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-ni-kurabete-s1", my: "အရင်နဲ့ ယှဉ်ရင် ဂျပန်စကား ပြောတာ ပိုကျွမ်းလာပြီ။", en: "Compared with before, I've got better at speaking Japanese.", answer: "前に比べて、日本語を話すのが上手になった。", highlight: "前に比べて", alternatives: ["以前に比べると、日本語が上手に話せるようになった。"], hints: [{ ja: "上手", reading: "じょうず" }] },
      { id: "n3-g-ni-kurabete-s2", my: "ရန်ကုန်နဲ့ ယှဉ်ရင် တိုကျိုရဲ့ ဆောင်းက အရမ်းအေးတယ်။", en: "Compared with Yangon, winter in Tokyo is very cold.", answer: "ヤンゴンに比べて、東京の冬はとても寒い。", highlight: "ヤンゴンに比べて", alternatives: ["ヤンゴンに比べると、東京の冬はずっと寒い。"], hints: [{ ja: "冬", reading: "ふゆ" }] },
      { id: "n3-g-ni-kurabete-s3", my: "မနှစ်ကနဲ့ ယှဉ်ရင် ခရီးသွားတွေ နှစ်ဆ များလာတယ်။", en: "Compared with last year, the number of tourists has doubled.", answer: "去年に比べて、観光客が二倍に増えた。", highlight: "去年に比べて", alternatives: ["去年と比べると、観光客が倍になった。"], hints: [{ ja: "観光客", reading: "かんこうきゃく" }, { ja: "二倍", reading: "にばい" }] },
    ],
  },
  // ------------------------------------------------------------ W3 D6 ---
  {
    id: "n3-g-furi-o-suru", level: "N3", week: 3, day: 6,
    pattern: "〜ふりをする", formation: "Plain form / な-adj な / N の + ふりをする",
    meaningEn: "pretend to ~", meaningMy: "~ချင်ယောင်ဆောင်သည်",
    explanationEn: "Acting as if something were true when it isn't (寝ているふり, 知らないふり).",
    explanationMy: "တကယ် မဟုတ်ဘဲ ဟုတ်သလိုလို ဟန်ဆောင်တာကို ပြပါတယ် (寝ているふり = အိပ်ချင်ယောင်ဆောင်တာ၊ 知らないふり = မသိချင်ယောင်ဆောင်တာ)။",
    questions: [
      { id: "n3-g-furi-o-suru-q1", sentence: "母に呼ばれたが、寝ている（　）をした。", options: ["ふり", "まま", "ほど", "わけ"], answer: 0, full: "母に呼ばれたが、寝ているふりをした。", translationEn: "My mother called me, but I pretended to be asleep.", translationMy: "အမေက ခေါ်ပေမဲ့ အိပ်နေချင်ယောင် ဆောင်နေလိုက်တယ်။" },
      { id: "n3-g-furi-o-suru-q2", sentence: "本当は知っているのに、彼は（　）ふりをしている。", options: ["知る", "知らない", "知って", "知らなく"], answer: 1, full: "本当は知っているのに、彼は知らないふりをしている。", translationEn: "He actually knows, but he's pretending not to.", translationMy: "တကယ်တော့ သိရဲ့သားနဲ့ သူက မသိချင်ယောင် ဆောင်နေတယ်။" },
      { id: "n3-g-furi-o-suru-q3", sentence: "子どもが元気な（　）をしていても、親にはわかる。", options: ["わけ", "まま", "とおり", "ふり"], answer: 3, full: "子どもが元気なふりをしていても、親にはわかる。", translationEn: "Even if a child pretends to be fine, parents can tell.", translationMy: "ကလေးက နေကောင်းချင်ယောင် ဆောင်နေပေမဲ့ မိဘတွေက သိတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-furi-o-suru-s1", my: "သူက ငါ့ကို မမြင်ချင်ယောင် ဆောင်ပြီး ဖြတ်လျှောက်သွားတယ်။", en: "He walked past, pretending not to see me.", answer: "彼は私を見ないふりをして、通り過ぎた。", highlight: "見ないふりをして", alternatives: ["彼は私に気づかないふりをして通り過ぎた。"], hints: [{ ja: "通り過ぎる", reading: "とおりすぎる" }] },
      { id: "n3-g-furi-o-suru-s2", my: "နားလည်ချင်ယောင် ဆောင်ရင် နောက်မှ ဒုက္ခရောက်လိမ့်မယ်။", en: "If you pretend to understand, you'll be in trouble later.", answer: "わかったふりをすると、あとで困るよ。", highlight: "わかったふりをする", alternatives: ["わかるふりをしたら、後で困りますよ。"], hints: [{ ja: "困る", reading: "こまる" }] },
      { id: "n3-g-furi-o-suru-s3", my: "ညီမလေးက ဝမ်းနည်းချင်ယောင် ဆောင်ပြီး မုန့်ပူဆာတယ်။", en: "My little sister pretended to be sad and begged for sweets.", answer: "妹は悲しいふりをして、お菓子をねだった。", highlight: "悲しいふりをして", alternatives: ["妹は泣いているふりをして、お菓子をほしがった。"], hints: [{ ja: "お菓子", reading: "おかし" }, { ja: "ねだる", reading: "ねだる" }] },
    ],
  },
  {
    id: "n3-g-gachi", level: "N3", week: 3, day: 6,
    pattern: "〜がち", formation: "V-ます stem / N + がち",
    meaningEn: "tend to ~; prone to ~", meaningMy: "~တတ်သည် (မကောင်းတဲ့ဘက်)",
    explanationEn: "Something tends to happen, usually something undesirable (忘れがち, 病気がち).",
    explanationMy: "မလိုလားတဲ့ အရာ ဖြစ်တတ်တာ၊ လုပ်မိတတ်တာကို ပြပါတယ် (忘れがち = မေ့တတ်တယ်၊ 病気がち = ဖျားနာတတ်တယ်)။",
    questions: [
      { id: "n3-g-gachi-q1", sentence: "冬は運動不足になり（　）だ。", options: ["っぽい", "らしい", "がち", "ふり"], answer: 2, full: "冬は運動不足になりがちだ。", translationEn: "In winter we tend not to get enough exercise.", translationMy: "ဆောင်းရာသီမှာ လေ့ကျင့်ခန်း မလုံလောက်ဖြစ်တတ်တယ်။" },
      { id: "n3-g-gachi-q2", sentence: "祖母は最近、病気（　）で、あまり外に出ない。", options: ["ふり", "がち", "まま", "ほど"], answer: 1, full: "祖母は最近、病気がちで、あまり外に出ない。", translationEn: "My grandmother has been sickly lately and rarely goes out.", translationMy: "အဖွားက အခုတလော ဖျားနာတတ်လို့ အပြင် သိပ်မထွက်ဘူး။" },
      { id: "n3-g-gachi-q3", sentence: "忙しいと、つい食事を（　）がちになる。", options: ["抜く", "抜いて", "抜か", "抜き"], answer: 3, full: "忙しいと、つい食事を抜きがちになる。", translationEn: "When I'm busy, I tend to skip meals.", translationMy: "အလုပ်များရင် ထမင်း မစားဘဲ နေမိတတ်တယ်။" },
    ],
    sakubun: [
      { id: "n3-g-gachi-s1", my: "ငါက လူတွေရဲ့ နာမည်ကို မေ့တတ်တယ်။", en: "I tend to forget people's names.", answer: "私は人の名前を忘れがちだ。", highlight: "忘れがち", alternatives: ["私は人の名前をつい忘れがちです。"], hints: [{ ja: "忘れる", reading: "わすれる" }] },
      { id: "n3-g-gachi-s2", my: "မိုးရာသီမှာ ရထားတွေ နောက်ကျတတ်တယ်။", en: "Trains tend to run late in the rainy season.", answer: "梅雨の時期は、電車が遅れがちだ。", highlight: "遅れがち", alternatives: ["雨の季節は電車が遅れがちです。"], hints: [{ ja: "梅雨", reading: "つゆ" }, { ja: "遅れる", reading: "おくれる" }] },
      { id: "n3-g-gachi-s3", my: "တစ်ယောက်တည်း နေရင် အပြင်မထွက်ဘဲ အိမ်ထဲမှာပဲ အောင်းနေတတ်တယ်။", en: "When you live alone, you tend to stay shut up indoors.", answer: "一人暮らしだと、家にこもりがちになる。", highlight: "こもりがち", alternatives: ["一人で住んでいると、家に閉じこもりがちだ。"], hints: [{ ja: "一人暮らし", reading: "ひとりぐらし" }, { ja: "こもる", reading: "こもる" }] },
    ],
  },
];
