// N3 grammar, weeks 1–6 (days 1–6; day 7 is review). Original sentences.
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
  // ------------------------------------------------------------ W4 D1 ---
  {
    id: "n3-g-you-ni-naru", level: "N3", week: 4, day: 1,
    pattern: "〜ようになる", formation: "V-る (potential) + ようになる",
    meaningEn: "come to ~; become able to ~", meaningMy: "~လာသည် / ~နိုင်လာသည်",
    explanationEn: "Describes a change in ability or habit over time. With the potential form it means you can now do something (泳げるようになった); with a plain verb, a new habit (早く起きるようになった).",
    explanationMy: "အချိန်ကြာလာတာနဲ့ စွမ်းရည် (သို့) အလေ့အထ ပြောင်းလဲလာတာကို ပြပါတယ်။ ဖြစ်နိုင်ခြေပုံစံနဲ့ဆိုရင် အခု လုပ်နိုင်လာပြီ (泳げるようになった = ရေကူးတတ်လာပြီ)၊ ရိုးရိုးကြိယာနဲ့ဆိုရင် အလေ့အထသစ် (早く起きるようになった = စောစော ထလာတယ်) ဖြစ်ပါတယ်။",
    questions: [
      { id: "n3-g-you-ni-naru-q1", sentence: "練習して、やっと自転車に（　）ようになった。", options: ["乗る", "乗れる", "乗れ", "乗った"], answer: 1, full: "練習して、やっと自転車に乗れるようになった。", translationEn: "After practising, I can finally ride a bike.", translationMy: "လေ့ကျင့်ပြီးတော့ နောက်ဆုံးမှာ စက်ဘီး စီးတတ်လာတယ်။" },
      { id: "n3-g-you-ni-naru-q2", sentence: "日本に来てから、毎朝ご飯を作る（　）。", options: ["ようになった", "ことになった", "ようにした", "わけだ"], answer: 0, full: "日本に来てから、毎朝ご飯を作るようになった。", translationEn: "Since coming to Japan, I've started cooking every morning.", translationMy: "ဂျပန်ရောက်ပြီးကတည်းက မနက်တိုင်း ထမင်းချက်လာတယ်။" },
      { id: "n3-g-you-ni-naru-q3", sentence: "眼鏡をかけたら、黒板の字がよく見える（　）。", options: ["ことにした", "ことはない", "はずがない", "ようになった"], answer: 3, full: "眼鏡をかけたら、黒板の字がよく見えるようになった。", translationEn: "Once I started wearing glasses, I could see the board clearly.", translationMy: "မျက်မှန် တပ်လိုက်တော့ ကျောက်သင်ပုန်းပေါ်က စာကို ကောင်းကောင်း မြင်လာတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-you-ni-naru-s1", my: "ဂျပန်သတင်းကို နားလည်လာပြီ။", en: "I can understand the Japanese news now.", answer: "日本語のニュースがわかるようになった。", highlight: "わかるようになった", alternatives: ["日本のニュースが理解できるようになった。"], hints: [] },
      { id: "n3-g-you-ni-naru-s2", my: "ကလေးက တစ်ယောက်တည်း အဝတ် ဝတ်တတ်လာပြီ။", en: "My child can now get dressed by herself.", answer: "子どもが一人で服を着られるようになった。", highlight: "着られるようになった", alternatives: ["子どもは一人で服が着られるようになった。"], hints: [{ ja: "着る", reading: "きる" }] },
      { id: "n3-g-you-ni-naru-s3", my: "အလုပ်ပြောင်းပြီးကတည်းက စောစော အိပ်ရာထလာတယ်။", en: "Since changing jobs, I've started getting up early.", answer: "仕事を変えてから、早く起きるようになった。", highlight: "起きるようになった", alternatives: ["転職してから、朝早く起きるようになった。"], hints: [{ ja: "起きる", reading: "おきる" }] },
    ],
  },
  {
    id: "n3-g-koto-ni-shite-iru", level: "N3", week: 4, day: 1,
    pattern: "〜ことにしている／〜ないことにしている", formation: "V-る + ことにしている / V-ない + ことにしている",
    meaningEn: "make it a rule to ~ / not to ~", meaningMy: "~ရန် စည်းကမ်းထားသည် / မ~ရန် စည်းကမ်းထားသည်",
    explanationEn: "A personal rule or habit you decided on yourself and keep. V-る: a rule to do something (毎朝走ることにしている). V-ない: a rule not to (夜は食べないことにしている).",
    explanationMy: "ကိုယ်တိုင် ဆုံးဖြတ်ပြီး လိုက်နာနေတဲ့ ကိုယ်ပိုင်စည်းကမ်း၊ အလေ့အထကို ပြပါတယ်။ V-る ဆိုရင် လုပ်ဖို့ (毎朝走ることにしている = မနက်တိုင်း ပြေးဖို့ စည်းကမ်းထားတယ်)၊ V-ない ဆိုရင် မလုပ်ဖို့ (夜は食べないことにしている = ညဘက် မစားဖို့ စည်းကမ်းထားတယ်) ဖြစ်ပါတယ်။",
    questions: [
      { id: "n3-g-koto-ni-shite-iru-q1", sentence: "健康のために、毎日一時間歩く（　）。", options: ["ことにしている", "ようになる", "はずだ", "ばかりだ"], answer: 0, full: "健康のために、毎日一時間歩くことにしている。", translationEn: "For my health, I make a point of walking for an hour every day.", translationMy: "ကျန်းမာရေးအတွက် နေ့တိုင်း တစ်နာရီ လမ်းလျှောက်ဖို့ စည်းကမ်းထားတယ်။" },
      { id: "n3-g-koto-ni-shite-iru-q2", sentence: "寝る前は、スマホを（　）ことにしている。", options: ["見る", "見ない", "見た", "見て"], answer: 1, full: "寝る前は、スマホを見ないことにしている。", translationEn: "I make a rule of not looking at my phone before bed.", translationMy: "အိပ်ရာမဝင်ခင် ဖုန်း မကြည့်ဖို့ စည်းကမ်းထားတယ်။" },
      { id: "n3-g-koto-ni-shite-iru-q3", sentence: "給料をもらったら、半分は貯金する（　）している。", options: ["ところに", "ばかり", "ことに", "わけに"], answer: 2, full: "給料をもらったら、半分は貯金することにしている。", translationEn: "When I get paid, I always put half into savings.", translationMy: "လစာ ရရင် တစ်ဝက်ကို စုထားဖို့ စည်းကမ်းထားတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-koto-ni-shite-iru-s1", my: "ညနေ ခြောက်နာရီနောက်ပိုင်း ကော်ဖီ မသောက်ဖို့ စည်းကမ်းထားတယ်။", en: "I make it a rule not to drink coffee after 6 p.m.", answer: "夕方六時以降は、コーヒーを飲まないことにしている。", highlight: "飲まないことにしている", alternatives: ["夕方六時を過ぎたら、コーヒーは飲まないことにしている。"], hints: [{ ja: "以降", reading: "いこう" }] },
      { id: "n3-g-koto-ni-shite-iru-s2", my: "တနင်္ဂနွေနေ့တိုင်း မိဘတွေဆီ ဖုန်းဆက်ဖို့ စည်းကမ်းထားတယ်။", en: "I make a point of calling my parents every Sunday.", answer: "毎週日曜日に、両親に電話することにしている。", highlight: "電話することにしている", alternatives: ["日曜日には必ず両親に電話をすることにしている。"], hints: [{ ja: "両親", reading: "りょうしん" }] },
      { id: "n3-g-koto-ni-shite-iru-s3", my: "အစည်းအဝေးကို ငါးမိနစ် စောရောက်ဖို့ စည်းကမ်းထားတယ်။", en: "I make a rule of arriving at meetings five minutes early.", answer: "会議には五分前に着くことにしている。", highlight: "着くことにしている", alternatives: ["会議には必ず五分前に行くことにしている。"], hints: [{ ja: "会議", reading: "かいぎ" }] },
    ],
  },
  // ------------------------------------------------------------ W4 D2 ---
  {
    id: "n3-g-beki-da", level: "N3", week: 4, day: 2,
    pattern: "〜べきだ／〜べきではない", formation: "V-る + べきだ / べきではない（する → すべき）",
    meaningEn: "should ~ / should not ~", meaningMy: "~သင့်သည် / မ~သင့်ပါ",
    explanationEn: "A strong opinion about what is right. べきだ: you should (約束は守るべきだ). べきではない: you shouldn't (嘘をつくべきではない). する often becomes すべき.",
    explanationMy: "မှန်ကန်တာ ဘာလဲဆိုတဲ့ ပြင်းပြင်းထန်ထန် အမြင်ကို ပြပါတယ်။ べきだ ဆိုရင် လုပ်သင့်တယ် (約束は守るべきだ = ကတိကို တည်သင့်တယ်)၊ べきではない ဆိုရင် မလုပ်သင့်ဘူး (嘘をつくべきではない = လိမ်မပြောသင့်ဘူး)။ する က すべき ဖြစ်လေ့ရှိပါတယ်။",
    questions: [
      { id: "n3-g-beki-da-q1", sentence: "約束は、守る（　）だ。", options: ["べき", "はず", "わけ", "ため"], answer: 0, full: "約束は、守るべきだ。", translationEn: "You should keep your promises.", translationMy: "ကတိကို တည်သင့်တယ်။" },
      { id: "n3-g-beki-da-q2", sentence: "人の悪口は、言う（　）ではない。", options: ["ほど", "べき", "はず", "ため"], answer: 1, full: "人の悪口は、言うべきではない。", translationEn: "You shouldn't speak ill of others.", translationMy: "သူများကို အတင်း မပြောသင့်ဘူး။" },
      { id: "n3-g-beki-da-q3", sentence: "わからないことは、先生に質問（　）だ。", options: ["しべき", "さべき", "せべき", "すべき"], answer: 3, full: "わからないことは、先生に質問すべきだ。", translationEn: "If there's something you don't understand, you should ask the teacher.", translationMy: "နားမလည်တာရှိရင် ဆရာ့ကို မေးသင့်တယ်။" },
    ],
    sakubun: [
      { id: "n3-g-beki-da-s1", my: "အရေးကြီးတဲ့ ကိစ္စကို စောစော ပြောသင့်တယ်။", en: "You should say important things early.", answer: "大事なことは、早めに言うべきだ。", highlight: "言うべきだ", alternatives: ["大切なことは早く伝えるべきだ。"], hints: [{ ja: "早めに", reading: "はやめに" }] },
      { id: "n3-g-beki-da-s2", my: "ကလေးတွေရှေ့မှာ ဆေးလိပ် မသောက်သင့်ဘူး။", en: "You shouldn't smoke in front of children.", answer: "子どもの前で、たばこを吸うべきではない。", highlight: "吸うべきではない", alternatives: ["子どもの前では、たばこを吸うべきじゃない。"], hints: [{ ja: "吸う", reading: "すう" }] },
      { id: "n3-g-beki-da-s3", my: "အမှားလုပ်မိရင် ချက်ချင်း တောင်းပန်သင့်တယ်။", en: "If you make a mistake, you should apologize right away.", answer: "間違えたら、すぐに謝るべきだ。", highlight: "謝るべきだ", alternatives: ["ミスをしたら、すぐ謝るべきだ。"], hints: [{ ja: "謝る", reading: "あやまる" }] },
    ],
  },
  {
    id: "n3-g-nai-koto-wa-nai", level: "N3", week: 4, day: 2,
    pattern: "〜ないことはない", formation: "V-ない / い-adj-くない + ことはない",
    meaningEn: "it's not that ~ not (it's possible, but…)", meaningMy: "မ~သည်တော့ မဟုတ်ပါ",
    explanationEn: "A double negative that means 'it is possible, but…'—a cautious, half-hearted yes (食べられないことはないが…). Don't confuse it with 〜ことはない (no need to).",
    explanationMy: "အငြင်းနှစ်ထပ်ဖြစ်လို့ 'ဖြစ်တော့ ဖြစ်နိုင်ပါတယ်၊ ဒါပေမဲ့…' ဆိုတဲ့ သိပ်မပြတ်သားတဲ့ ဝန်ခံချက်ပါ (食べられないことはないが… = မစားနိုင်တာတော့ မဟုတ်ပေမဲ့…)။ 〜ことはない (လုပ်စရာ မလိုဘူး) နဲ့ မရောပါနဲ့။",
    questions: [
      { id: "n3-g-nai-koto-wa-nai-q1", sentence: "納豆は食べられない（　）が、あまり好きではない。", options: ["ことはない", "わけだ", "はずだ", "ようになる"], answer: 0, full: "納豆は食べられないことはないが、あまり好きではない。", translationEn: "It's not that I can't eat natto, but I don't really like it.", translationMy: "နတ်တိုကို မစားနိုင်တာတော့ မဟုတ်ပေမဲ့ သိပ်မကြိုက်ဘူး။" },
      { id: "n3-g-nai-koto-wa-nai-q2", sentence: "急げば、間に合わない（　）。", options: ["ことにする", "ことはない", "ばかりだ", "ところだ"], answer: 1, full: "急げば、間に合わないことはない。", translationEn: "If we hurry, it's not impossible to make it in time.", translationMy: "အမြန်သွားရင် မမီမှာတော့ မဟုတ်ဘူး။" },
      { id: "n3-g-nai-koto-wa-nai-q3", sentence: "この料理、（　）ことはないけど、ちょっと辛すぎる。", options: ["おいしい", "おいしくて", "おいしかった", "おいしくない"], answer: 3, full: "この料理、おいしくないことはないけど、ちょっと辛すぎる。", translationEn: "It's not that this dish isn't tasty, but it's a bit too spicy.", translationMy: "ဒီဟင်း မကောင်းတာတော့ မဟုတ်ပေမဲ့ နည်းနည်း စပ်လွန်းတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-nai-koto-wa-nai-s1", my: "ဂျပန်စာ မဖတ်နိုင်တာတော့ မဟုတ်ဘူး၊ ဒါပေမဲ့ အချိန်ကြာတယ်။", en: "It's not that I can't read Japanese, but it takes me a while.", answer: "日本語が読めないことはないが、時間がかかる。", highlight: "読めないことはない", alternatives: ["日本語は読めないことはないけど、時間がかかる。"], hints: [{ ja: "時間", reading: "じかん" }] },
      { id: "n3-g-nai-koto-wa-nai-s2", my: "ပြေးရင် ရထား မမီမှာတော့ မဟုတ်ဘူး။", en: "If you run, it's not that you can't catch the train.", answer: "走れば、電車に間に合わないことはない。", highlight: "間に合わないことはない", alternatives: ["走れば電車に間に合わないこともない。"], hints: [{ ja: "間に合う", reading: "まにあう" }] },
      { id: "n3-g-nai-koto-wa-nai-s3", my: "ဒီဖိနပ် မလိုက်ဖက်တာတော့ မဟုတ်ဘူး၊ နည်းနည်း ကျပ်တယ်။", en: "It's not that these shoes don't suit you; they're just a bit tight.", answer: "この靴は似合わないことはないけど、少しきつい。", highlight: "似合わないことはない", alternatives: ["この靴、似合わないことはないが、ちょっときつい。"], hints: [{ ja: "似合う", reading: "にあう" }] },
    ],
  },
  // ------------------------------------------------------------ W4 D3 ---
  {
    id: "n3-g-to-shite", level: "N3", week: 4, day: 3,
    pattern: "〜として", formation: "N + として",
    meaningEn: "as ~ (in the role of)", meaningMy: "~အနေဖြင့်",
    explanationEn: "Gives the role, position or purpose something has (通訳として, 学校として使われる).",
    explanationMy: "တစ်ခုခုရဲ့ အခန်းကဏ္ဍ၊ ရာထူး၊ ရည်ရွယ်ချက်ကို ပြပါတယ် (通訳として = စကားပြန်အနေနဲ့)။",
    questions: [
      { id: "n3-g-to-shite-q1", sentence: "彼は通訳（　）、会議に参加した。", options: ["として", "にとって", "について", "によって"], answer: 0, full: "彼は通訳として、会議に参加した。", translationEn: "He took part in the meeting as an interpreter.", translationMy: "သူက စကားပြန်အနေနဲ့ အစည်းအဝေးမှာ ပါဝင်ခဲ့တယ်။" },
      { id: "n3-g-to-shite-q2", sentence: "この建物は、昔は学校（　）使われていた。", options: ["にとって", "として", "に対して", "について"], answer: 1, full: "この建物は、昔は学校として使われていた。", translationEn: "This building used to be used as a school.", translationMy: "ဒီအဆောက်အအုံကို အရင်က ကျောင်းအနေနဲ့ သုံးခဲ့တယ်။" },
      { id: "n3-g-to-shite-q3", sentence: "留学生（　）、自分の国の文化を紹介したい。", options: ["に比べて", "によって", "のたびに", "として"], answer: 3, full: "留学生として、自分の国の文化を紹介したい。", translationEn: "As an international student, I want to introduce my own country's culture.", translationMy: "နိုင်ငံခြားကျောင်းသား တစ်ယောက်အနေနဲ့ ကိုယ့်နိုင်ငံရဲ့ ယဉ်ကျေးမှုကို မိတ်ဆက်ပေးချင်တယ်။" },
    ],
    sakubun: [
      { id: "n3-g-to-shite-s1", my: "အစ်ကိုက ဆရာဝန်အနေနဲ့ ဆေးရုံမှာ အလုပ်လုပ်တယ်။", en: "My older brother works at a hospital as a doctor.", answer: "兄は医者として病院で働いている。", highlight: "医者として", alternatives: ["兄は医師として病院に勤めている。"], hints: [{ ja: "医者", reading: "いしゃ" }] },
      { id: "n3-g-to-shite-s2", my: "ဒါကို လက်ဆောင်အနေနဲ့ ထုပ်ပေးပါ။", en: "Please wrap this as a gift.", answer: "これをプレゼントとして包んでください。", highlight: "プレゼントとして", alternatives: ["これを贈り物として包んでください。"], hints: [{ ja: "包む", reading: "つつむ" }] },
      { id: "n3-g-to-shite-s3", my: "မိဘတစ်ယောက်အနေနဲ့ ကလေးရဲ့ ကျန်းမာရေးကို စိတ်ပူတယ်။", en: "As a parent, I worry about my child's health.", answer: "親として、子どもの健康が心配だ。", highlight: "親として", alternatives: ["親として、子どもの健康を心配している。"], hints: [{ ja: "健康", reading: "けんこう" }] },
    ],
  },
  {
    id: "n3-g-to-tomo-ni", level: "N3", week: 4, day: 3,
    pattern: "〜とともに", formation: "N / V-る + とともに",
    meaningEn: "together with ~; as ~ (changes along with)", meaningMy: "~နှင့်အတူ / ~နှင့်အမျှ",
    explanationEn: "Two uses: together with someone or something (家族とともに), and one change happening along with another (時代とともに変わる). A little formal.",
    explanationMy: "အသုံး နှစ်မျိုး ရှိပါတယ်။ တစ်ယောက်ယောက် (သို့) တစ်ခုခုနဲ့ အတူ (家族とともに = မိသားစုနဲ့အတူ)၊ တစ်ခု ပြောင်းလာတာနဲ့အမျှ နောက်တစ်ခုလည်း ပြောင်းတာ (時代とともに = ခေတ်နဲ့အတူ) ဖြစ်ပါတယ်။ နည်းနည်း တရားဝင်ဆန်ပါတယ်။",
    questions: [
      { id: "n3-g-to-tomo-ni-q1", sentence: "家族（　）、新しい年を迎えた。", options: ["とともに", "として", "に対して", "について"], answer: 0, full: "家族とともに、新しい年を迎えた。", translationEn: "I welcomed the new year with my family.", translationMy: "မိသားစုနဲ့အတူ နှစ်သစ်ကို ကြိုဆိုခဲ့တယ်။" },
      { id: "n3-g-to-tomo-ni-q2", sentence: "時代（　）、人々の生活も変わってきた。", options: ["にとって", "とともに", "のおかげで", "について"], answer: 1, full: "時代とともに、人々の生活も変わってきた。", translationEn: "People's lives have changed along with the times.", translationMy: "ခေတ်နဲ့အတူ လူတွေရဲ့ နေထိုင်ပုံလည်း ပြောင်းလာတယ်။" },
      { id: "n3-g-to-tomo-ni-q3", sentence: "年を取る（　）、体力が落ちてきた。", options: ["として", "ために", "ついでに", "とともに"], answer: 3, full: "年を取るとともに、体力が落ちてきた。", translationEn: "As I've got older, my stamina has dropped.", translationMy: "အသက်ကြီးလာတာနဲ့အမျှ ခွန်အား ကျလာတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-to-tomo-ni-s1", my: "သူငယ်ချင်းတွေနဲ့အတူ ဒီကုမ္ပဏီကို တည်ထောင်ခဲ့တယ်။", en: "I started this company together with friends.", answer: "友人とともに、この会社を作った。", highlight: "友人とともに", alternatives: ["友達とともにこの会社を始めた。"], hints: [{ ja: "友人", reading: "ゆうじん" }] },
      { id: "n3-g-to-tomo-ni-s2", my: "စက်မှုလုပ်ငန်း ဖွံ့ဖြိုးလာတာနဲ့အတူ ပတ်ဝန်းကျင် ပြဿနာတွေ များလာတယ်။", en: "Along with industrial development, environmental problems have grown.", answer: "産業の発展とともに、環境問題が増えた。", highlight: "発展とともに", alternatives: ["産業が発展するとともに、環境の問題も増えた。"], hints: [{ ja: "産業", reading: "さんぎょう" }, { ja: "発展", reading: "はってん" }] },
      { id: "n3-g-to-tomo-ni-s3", my: "ဆောင်းရာသီ နီးလာတာနဲ့အမျှ ညတွေ ရှည်လာတယ်။", en: "As winter approaches, the nights get longer.", answer: "冬が近づくとともに、夜が長くなる。", highlight: "近づくとともに", alternatives: ["冬が近づくとともに、夜が長くなってきた。"], hints: [{ ja: "近づく", reading: "ちかづく" }] },
    ],
  },
  // ------------------------------------------------------------ W4 D4 ---
  {
    id: "n3-g-ippou-da", level: "N3", week: 4, day: 4,
    pattern: "〜一方だ", formation: "V-る + 一方だ",
    meaningEn: "keep ~ing (more and more)", meaningMy: "~သထက် ~လာသည်",
    explanationEn: "A change keeps going in one direction and doesn't stop—usually a bad one (増える一方だ, 悪くなる一方だ).",
    explanationMy: "ပြောင်းလဲမှုတစ်ခုက တစ်ဖက်တည်းကို ဆက်တိုက် ဖြစ်နေတာကို ပြပါတယ်။ များသောအားဖြင့် မကောင်းတဲ့ဘက် ဖြစ်ပါတယ် (増える一方だ = များသထက် များလာတယ်)။",
    questions: [
      { id: "n3-g-ippou-da-q1", sentence: "ごみの量は、増える（　）だ。", options: ["一方", "まま", "ふり", "とおり"], answer: 0, full: "ごみの量は、増える一方だ。", translationEn: "The amount of garbage just keeps increasing.", translationMy: "အမှိုက်ပမာဏက များသထက် များလာနေတယ်။" },
      { id: "n3-g-ippou-da-q2", sentence: "彼の病気は、悪く（　）一方だ。", options: ["なった", "なる", "なって", "なり"], answer: 1, full: "彼の病気は、悪くなる一方だ。", translationEn: "His illness just keeps getting worse.", translationMy: "သူ့ရောဂါက ဆိုးသထက် ဆိုးလာနေတယ်။" },
      { id: "n3-g-ippou-da-q3", sentence: "若者が都会へ出ていくので、この町の人口は減る（　）。", options: ["ことにする", "ようにする", "ふりをする", "一方だ"], answer: 3, full: "若者が都会へ出ていくので、この町の人口は減る一方だ。", translationEn: "Young people keep leaving for the cities, so this town's population keeps shrinking.", translationMy: "လူငယ်တွေ မြို့ကြီးတွေကို ထွက်သွားကြလို့ ဒီမြို့ရဲ့ လူဦးရေ လျော့သထက် လျော့လာနေတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-ippou-da-s1", my: "အခုတလော ကုန်ဈေးနှုန်းတွေ တက်သထက် တက်လာနေတယ်။", en: "Lately, prices just keep going up.", answer: "最近、物価は上がる一方だ。", highlight: "上がる一方だ", alternatives: ["このごろ、物価が上がる一方だ。"], hints: [{ ja: "物価", reading: "ぶっか" }] },
      { id: "n3-g-ippou-da-s2", my: "အလုပ်တွေ များသထက် များလာနေတယ်။", en: "My work just keeps piling up.", answer: "仕事は増える一方だ。", highlight: "増える一方だ", alternatives: ["仕事が増える一方で、困っている。"], hints: [] },
      { id: "n3-g-ippou-da-s3", my: "မိုးမရွာလို့ မြစ်ရေက ကျသထက် ကျလာနေတယ်။", en: "With no rain, the river keeps getting lower.", answer: "雨が降らないので、川の水は減る一方だ。", highlight: "減る一方だ", alternatives: ["雨が降らなくて、川の水が減る一方だ。"], hints: [{ ja: "減る", reading: "へる" }] },
    ],
  },
  {
    id: "n3-g-ni-tsurete", level: "N3", week: 4, day: 4,
    pattern: "〜につれて", formation: "V-る / N + につれて",
    meaningEn: "as ~ (one change brings another)", meaningMy: "~လာသည်နှင့်အမျှ",
    explanationEn: "As one thing changes gradually, another changes with it (山を登るにつれて寒くなる).",
    explanationMy: "တစ်ခုခု တဖြည်းဖြည်း ပြောင်းလာတာနဲ့အမျှ နောက်တစ်ခုလည်း လိုက်ပြောင်းတာကို ပြပါတယ် (山を登るにつれて = တောင်တက်လာတာနဲ့အမျှ)။",
    questions: [
      { id: "n3-g-ni-tsurete-q1", sentence: "山を登るに（　）、気温が下がってきた。", options: ["つれて", "ついて", "とって", "よって"], answer: 0, full: "山を登るにつれて、気温が下がってきた。", translationEn: "As we climbed the mountain, the temperature dropped.", translationMy: "တောင်တက်လာတာနဲ့အမျှ အပူချိန် ကျလာတယ်။" },
      { id: "n3-g-ni-tsurete-q2", sentence: "日本の生活に慣れる（　）、友達も増えた。", options: ["たびに", "につれて", "ついでに", "最中に"], answer: 1, full: "日本の生活に慣れるにつれて、友達も増えた。", translationEn: "As I got used to life in Japan, I made more friends.", translationMy: "ဂျပန်ဘဝနဲ့ ယဉ်ပါးလာတာနဲ့အမျှ သူငယ်ချင်းတွေလည်း များလာတယ်။" },
      { id: "n3-g-ni-tsurete-q3", sentence: "時間がたつ（　）、悲しみも少しずつ消えていった。", options: ["ばかりに", "からこそ", "ように", "につれて"], answer: 3, full: "時間がたつにつれて、悲しみも少しずつ消えていった。", translationEn: "As time passed, the sadness slowly faded.", translationMy: "အချိန်ကြာလာတာနဲ့အမျှ ဝမ်းနည်းမှုလည်း တဖြည်းဖြည်း ပျောက်သွားတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-ni-tsurete-s1", my: "အသက်ကြီးလာတာနဲ့အမျှ အိပ်ချိန် တိုလာတယ်။", en: "As you get older, you sleep less.", answer: "年を取るにつれて、睡眠時間が短くなる。", highlight: "年を取るにつれて", alternatives: ["年をとるにつれて、寝る時間が短くなった。"], hints: [{ ja: "睡眠", reading: "すいみん" }] },
      { id: "n3-g-ni-tsurete-s2", my: "ပွဲတော် နီးလာတာနဲ့အမျှ မြို့က စည်ကားလာတယ်။", en: "As the festival approaches, the town gets livelier.", answer: "祭りが近づくにつれて、町がにぎやかになる。", highlight: "近づくにつれて", alternatives: ["お祭りが近づくにつれて、町がにぎやかになってきた。"], hints: [{ ja: "祭り", reading: "まつり" }] },
      { id: "n3-g-ni-tsurete-s3", my: "ဂျပန်စာ တိုးတက်လာတာနဲ့အမျှ အလုပ်က ပိုပျော်စရာ ကောင်းလာတယ်။", en: "As my Japanese improved, work became more fun.", answer: "日本語が上達するにつれて、仕事が楽しくなった。", highlight: "上達するにつれて", alternatives: ["日本語が上手になるにつれて、仕事がもっと楽しくなった。"], hints: [{ ja: "上達", reading: "じょうたつ" }] },
    ],
  },
  // ------------------------------------------------------------ W4 D5 ---
  {
    id: "n3-g-ta-bakari", level: "N3", week: 4, day: 5,
    pattern: "〜たばかり", formation: "V-た + ばかり",
    meaningEn: "have just ~", meaningMy: "~ခဲ့သည်မှာ မကြာသေး",
    explanationEn: "Something happened only a short time ago—in the speaker's feeling, so it can be days or weeks (先月入社したばかり). 〜たところ (Week 1) is the exact moment right after.",
    explanationMy: "ဖြစ်ခဲ့တာ မကြာသေးဘူးလို့ ပြောသူက ခံစားရတာကို ပြပါတယ်။ ရက်တွေ၊ အပတ်တွေ ကြာနေပြီးတောင် သုံးနိုင်ပါတယ် (先月入社したばかり = ပြီးခဲ့တဲ့လကမှ အလုပ်ဝင်တာ)။ 〜たところ (Week 1) ကတော့ ပြီးပြီးချင်း အချိန်ကို ပြပါတယ်။",
    questions: [
      { id: "n3-g-ta-bakari-q1", sentence: "さっき昼ご飯を食べた（　）なのに、もうおなかがすいた。", options: ["ばかり", "まま", "ほど", "うち"], answer: 0, full: "さっき昼ご飯を食べたばかりなのに、もうおなかがすいた。", translationEn: "I only just had lunch, but I'm already hungry.", translationMy: "ခုနကမှ နေ့လယ်စာ စားထားတာ၊ ဗိုက်ဆာနေပြီ။" },
      { id: "n3-g-ta-bakari-q2", sentence: "この携帯は先週（　）ばかりなのに、もう壊れた。", options: ["買う", "買った", "買って", "買おう"], answer: 1, full: "この携帯は先週買ったばかりなのに、もう壊れた。", translationEn: "I only bought this phone last week, and it's already broken.", translationMy: "ဒီဖုန်းကို ပြီးခဲ့တဲ့ အပတ်ကမှ ဝယ်ထားတာ၊ ပျက်သွားပြီ။" },
      { id: "n3-g-ta-bakari-q3", sentence: "日本に来た（　）のころは、何もわからなかった。", options: ["まま", "とおり", "ほど", "ばかり"], answer: 3, full: "日本に来たばかりのころは、何もわからなかった。", translationEn: "When I had just arrived in Japan, I didn't understand anything.", translationMy: "ဂျပန်ကို ရောက်ခါစက ဘာမှ နားမလည်ခဲ့ဘူး။" },
    ],
    sakubun: [
      { id: "n3-g-ta-bakari-s1", my: "အလုပ်ဝင်တာ မကြာသေးလို့ မသိတာတွေ များတယ်။", en: "I've only just joined the company, so there's a lot I don't know.", answer: "入社したばかりなので、わからないことが多い。", highlight: "入社したばかり", alternatives: ["会社に入ったばかりで、知らないことが多い。"], hints: [{ ja: "入社", reading: "にゅうしゃ" }] },
      { id: "n3-g-ta-bakari-s2", my: "ခုနကမှ ရေချိုးထားတာ၊ ချွေးထွက်နေပြီ။", en: "I only just took a shower, and I'm already sweating.", answer: "シャワーを浴びたばかりなのに、もう汗をかいている。", highlight: "浴びたばかり", alternatives: ["さっきシャワーを浴びたばかりなのに、また汗をかいた。"], hints: [{ ja: "浴びる", reading: "あびる" }, { ja: "汗", reading: "あせ" }] },
      { id: "n3-g-ta-bakari-s3", my: "ဒီဟိုတယ်က ဖွင့်တာ မကြာသေးဘူး။", en: "This hotel has only just opened.", answer: "このホテルはオープンしたばかりだ。", highlight: "オープンしたばかり", alternatives: ["このホテルは開業したばかりです。"], hints: [] },
    ],
  },
  {
    id: "n3-g-ppanashi", level: "N3", week: 4, day: 5,
    pattern: "〜っぱなし", formation: "V-ます stem + っぱなし",
    meaningEn: "leave ~ (as it is) / keep ~ing", meaningMy: "~ထားလျက် (ပစ်ထား၍)",
    explanationEn: "Something is left in a state that should have been finished, often with criticism (開けっぱなし), or a state continues for a long time (立ちっぱなし).",
    explanationMy: "ပြီးအောင် လုပ်သင့်တာကို ဒီအတိုင်း ပစ်ထားတာ (開けっぱなし = ဖွင့်ပြီး ပစ်ထားတာ)၊ ဒါမှမဟုတ် အခြေအနေ တစ်ခု ကြာကြာ ဆက်ဖြစ်နေတာ (立ちっぱなし = မတ်တတ် ရပ်နေရတာ) ကို ပြပါတယ်။ အပြစ်တင်တဲ့ သဘော ပါလေ့ရှိပါတယ်။",
    questions: [
      { id: "n3-g-ppanashi-q1", sentence: "水を出し（　）にしないでください。", options: ["っぱなし", "がち", "ばかり", "っぽい"], answer: 0, full: "水を出しっぱなしにしないでください。", translationEn: "Please don't leave the water running.", translationMy: "ရေကို ဖွင့်ပြီး ပစ်မထားပါနဲ့။" },
      { id: "n3-g-ppanashi-q2", sentence: "今日は一日中、立ち（　）で、足が痛い。", options: ["がち", "っぱなし", "っぽい", "ふり"], answer: 1, full: "今日は一日中、立ちっぱなしで、足が痛い。", translationEn: "I was on my feet all day today, so my legs hurt.", translationMy: "ဒီနေ့ တစ်နေ့လုံး မတ်တတ်ရပ်နေရလို့ ခြေထောက် နာတယ်။" },
      { id: "n3-g-ppanashi-q3", sentence: "弟は、いつも服を（　）っぱなしにする。", options: ["脱ぐ", "脱いだ", "脱いで", "脱ぎ"], answer: 3, full: "弟は、いつも服を脱ぎっぱなしにする。", translationEn: "My little brother always leaves his clothes lying wherever he takes them off.", translationMy: "ညီလေးက အဝတ်ကို ချွတ်ပြီး အမြဲ ပစ်ထားတတ်တယ်။" },
    ],
    sakubun: [
      { id: "n3-g-ppanashi-s1", my: "မနေ့ညက မီးကို ဖွင့်ထားလျက်နဲ့ အိပ်ပျော်သွားတယ်။", en: "Last night I fell asleep and left the light on.", answer: "昨日の夜、電気をつけっぱなしで寝てしまった。", highlight: "つけっぱなし", alternatives: ["電気をつけっぱなしにして寝てしまった。"], hints: [{ ja: "電気", reading: "でんき" }] },
      { id: "n3-g-ppanashi-s2", my: "ကားတံခါးကို ဖွင့်ပြီး ပစ်မထားနဲ့။", en: "Don't leave the car door open.", answer: "車のドアを開けっぱなしにしないで。", highlight: "開けっぱなし", alternatives: ["車のドアを開けっぱなしにしないでください。"], hints: [] },
      { id: "n3-g-ppanashi-s3", my: "ဒီနေ့ တစ်နေ့လုံး ထိုင်ပြီး အလုပ်လုပ်နေရလို့ ခါးနာတယ်။", en: "I sat working all day, so my back hurts.", answer: "今日は一日中座りっぱなしで、腰が痛い。", highlight: "座りっぱなし", alternatives: ["一日中座りっぱなしで仕事をしたので、腰が痛い。"], hints: [{ ja: "腰", reading: "こし" }] },
    ],
  },
  // ------------------------------------------------------------ W4 D6 ---
  {
    id: "n3-g-ni-shite-wa", level: "N3", week: 4, day: 6,
    pattern: "〜にしては", formation: "N / Plain form + にしては",
    meaningEn: "for ~ (considering ~, it's unexpected)", meaningMy: "~အဖို့ မမျှော်လင့်လောက်အောင်",
    explanationEn: "Compared with what you'd expect from ~, the result is surprising—better or worse (初めてにしては上手だ).",
    explanationMy: "~ ဆိုရင် မျှော်လင့်ထားတာနဲ့ မတူဘဲ အံ့ဩစရာ ရလဒ် (ကောင်းတာ သို့ ဆိုးတာ) ဖြစ်နေတာကို ပြပါတယ် (初めてにしては上手だ = ပထမဆုံးအကြိမ်ဆိုရင် တော်တယ်)။",
    questions: [
      { id: "n3-g-ni-shite-wa-q1", sentence: "初めて作った（　）、とてもおいしいね。", options: ["にしては", "として", "とともに", "に比べて"], answer: 0, full: "初めて作ったにしては、とてもおいしいね。", translationEn: "For your first time making it, it's really good.", translationMy: "ပထမဆုံး ချက်တာဆိုရင် အရမ်း စားကောင်းတယ်နော်။" },
      { id: "n3-g-ni-shite-wa-q2", sentence: "彼は日本に十年住んでいる（　）、日本語が下手だ。", options: ["として", "にしては", "とともに", "につれて"], answer: 1, full: "彼は日本に十年住んでいるにしては、日本語が下手だ。", translationEn: "For someone who's lived in Japan for ten years, his Japanese is poor.", translationMy: "ဂျပန်မှာ ဆယ်နှစ် နေခဲ့တဲ့သူ ဆိုရင် သူ့ဂျပန်စကားက ညံ့တယ်။" },
      { id: "n3-g-ni-shite-wa-q3", sentence: "十二月（　）、今日は暖かい。", options: ["として", "について", "に対して", "にしては"], answer: 3, full: "十二月にしては、今日は暖かい。", translationEn: "It's warm today for December.", translationMy: "ဒီဇင်ဘာလ ဆိုရင် ဒီနေ့ နွေးတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-ni-shite-wa-s1", my: "ဒီဆိုင်က ဈေးပေါတာ ဆိုရင် အရသာ ကောင်းတယ်။", en: "For such a cheap place, the food tastes good.", answer: "この店は安いにしては、味がいい。", highlight: "安いにしては", alternatives: ["この店は値段が安いにしては、おいしい。"], hints: [{ ja: "味", reading: "あじ" }] },
      { id: "n3-g-ni-shite-wa-s2", my: "ကလေးတစ်ယောက် ဆိုရင် သူက အရမ်း ရင့်ကျက်တယ်။", en: "For a child, he's very mature.", answer: "子どもにしては、彼はとてもしっかりしている。", highlight: "子どもにしては", alternatives: ["子どもにしては、とても大人っぽい。"], hints: [] },
      { id: "n3-g-ni-shite-wa-s3", my: "ပထမဆုံးအကြိမ် ဆိုရင် ကောင်းကောင်း လုပ်နိုင်ခဲ့တယ်။", en: "For a first attempt, you did well.", answer: "初めてにしては、よくできた。", highlight: "初めてにしては", alternatives: ["初めてにしては上手にできましたね。"], hints: [{ ja: "初めて", reading: "はじめて" }] },
    ],
  },
  {
    id: "n3-g-hodo-degree", level: "N3", week: 4, day: 6,
    pattern: "〜ほど（程度）", formation: "V-る / V-ない / い-adj / N + ほど",
    meaningEn: "so ~ that; to the extent of ~", meaningMy: "~လောက်အောင်",
    explanationEn: "Shows how strong a state is by comparing it to an extreme (泣きたいほど悲しい). Different from 〜ば〜ほど (Week 3).",
    explanationMy: "အခြေအနေ တစ်ခု ဘယ်လောက် ပြင်းထန်လဲဆိုတာကို ဥပမာ တစ်ခုနဲ့ ယှဉ်ပြီး ပြပါတယ် (泣きたいほど悲しい = ငိုချင်လောက်အောင် ဝမ်းနည်းတယ်)။ 〜ば〜ほど (Week 3) နဲ့ မတူပါဘူး။",
    questions: [
      { id: "n3-g-hodo-degree-q1", sentence: "泣きたい（　）悲しかった。", options: ["ほど", "ばかり", "がち", "まま"], answer: 0, full: "泣きたいほど悲しかった。", translationEn: "I was so sad I wanted to cry.", translationMy: "ငိုချင်လောက်အောင် ဝမ်းနည်းခဲ့တယ်။" },
      { id: "n3-g-hodo-degree-q2", sentence: "今日は、死ぬ（　）疲れた。", options: ["まま", "ほど", "うちに", "とおり"], answer: 1, full: "今日は、死ぬほど疲れた。", translationEn: "I'm dead tired today.", translationMy: "ဒီနေ့ သေလုမတတ် ပင်ပန်းတယ်။" },
      { id: "n3-g-hodo-degree-q3", sentence: "信じられない（　）、彼は日本語が上手になった。", options: ["ばかり", "さえ", "ついでに", "ほど"], answer: 3, full: "信じられないほど、彼は日本語が上手になった。", translationEn: "His Japanese has improved unbelievably.", translationMy: "မယုံနိုင်လောက်အောင် သူ့ဂျပန်စကား တိုးတက်လာတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-hodo-degree-s1", my: "မလှုပ်နိုင်လောက်အောင် ဗိုက်ပြည့်နေတယ်။", en: "I'm so full I can't move.", answer: "動けないほど、おなかがいっぱいだ。", highlight: "動けないほど", alternatives: ["もう動けないほど、おなかがいっぱいだ。"], hints: [{ ja: "動く", reading: "うごく" }] },
      { id: "n3-g-hodo-degree-s2", my: "ကြောက်စရာ ကောင်းလောက်အောင် လေပြင်းတိုက်ခဲ့တယ်။", en: "The wind was frighteningly strong.", answer: "怖いほど、風が強かった。", highlight: "怖いほど", alternatives: ["怖くなるほど強い風が吹いた。"], hints: [{ ja: "怖い", reading: "こわい" }] },
      { id: "n3-g-hodo-degree-s3", my: "ဒီရှုခင်းက ဓာတ်ပုံ ရိုက်ချင်လောက်အောင် လှတယ်။", en: "This view is so beautiful it makes you want to take a photo.", answer: "この景色は、写真を撮りたくなるほどきれいだ。", highlight: "撮りたくなるほど", alternatives: ["写真を撮りたいほど、この景色はきれいだ。"], hints: [{ ja: "撮る", reading: "とる" }] },
    ],
  },
  // ------------------------------------------------------------ W5 D1 ---
  {
    id: "n3-g-te-tamaranai", level: "N3", week: 5, day: 1,
    pattern: "〜てたまらない", formation: "V-て / い-adj-くて / な-adj で + たまらない",
    meaningEn: "unbearably ~; dying to ~", meaningMy: "~၍ မနေနိုင်လောက်အောင် ဖြစ်သည်",
    explanationEn: "A strong feeling or bodily sensation you can't hold back (うれしくてたまらない, 会いたくてたまらない). Usually about the speaker's own feelings.",
    explanationMy: "ထိန်းမရလောက်အောင် ပြင်းထန်တဲ့ ခံစားချက် (သို့) ကိုယ်ခန္ဓာ ခံစားမှုကို ပြပါတယ် (うれしくてたまらない = ဝမ်းသာလိုက်တာ မနေနိုင်ဘူး)။ အများအားဖြင့် ပြောသူ ကိုယ်တိုင်ရဲ့ ခံစားချက်ပါ။",
    questions: [
      { id: "n3-g-te-tamaranai-q1", sentence: "合格の知らせを聞いて、うれしくて（　）。", options: ["たまらない", "ほしい", "みたい", "すぎない"], answer: 0, full: "合格の知らせを聞いて、うれしくてたまらない。", translationEn: "I heard I'd passed, and I'm overjoyed.", translationMy: "အောင်တယ်ဆိုတဲ့ သတင်း ကြားရလို့ ဝမ်းသာလိုက်တာ မနေနိုင်ဘူး။" },
      { id: "n3-g-te-tamaranai-q2", sentence: "国の家族に、（　）たまらない。", options: ["会う", "会いたくて", "会いたい", "会って"], answer: 1, full: "国の家族に、会いたくてたまらない。", translationEn: "I'm desperate to see my family back home.", translationMy: "အိမ်က မိသားစုကို တွေ့ချင်လိုက်တာ မနေနိုင်တော့ဘူး။" },
      { id: "n3-g-te-tamaranai-q3", sentence: "昨日から、歯が痛くて（　）。", options: ["ことにする", "わけがない", "はずだ", "たまらない"], answer: 3, full: "昨日から、歯が痛くてたまらない。", translationEn: "My tooth has been hurting unbearably since yesterday.", translationMy: "မနေ့ကစပြီး သွားကိုက်တာ မခံနိုင်လောက်အောင်ပဲ။" },
    ],
    sakubun: [
      { id: "n3-g-te-tamaranai-s1", my: "ဒီနေ့ ပူလိုက်တာ မခံနိုင်ဘူး။", en: "It's unbearably hot today.", answer: "今日は暑くてたまらない。", highlight: "暑くてたまらない", alternatives: ["今日は暑くて暑くてたまらない。"], hints: [] },
      { id: "n3-g-te-tamaranai-s2", my: "ခရီးထွက်မယ့်နေ့ကို မျှော်လိုက်တာ မနေနိုင်တော့ဘူး။", en: "I can hardly wait for the day of the trip.", answer: "旅行の日が待ち遠しくてたまらない。", highlight: "待ち遠しくてたまらない", alternatives: ["旅行に行く日が楽しみでたまらない。"], hints: [{ ja: "待ち遠しい", reading: "まちどおしい" }] },
      { id: "n3-g-te-tamaranai-s3", my: "ညစာ မစားခဲ့လို့ ဗိုက်ဆာလိုက်တာ မခံနိုင်ဘူး။", en: "I skipped dinner, so I'm starving.", answer: "晩ご飯を食べなかったので、おなかがすいてたまらない。", highlight: "すいてたまらない", alternatives: ["夕食を抜いたので、おなかがすいてたまらない。"], hints: [{ ja: "晩ご飯", reading: "ばんごはん" }] },
    ],
  },
  {
    id: "n3-g-wari-ni", level: "N3", week: 5, day: 1,
    pattern: "〜わりに", formation: "Plain form / な-adj な / N の + わりに",
    meaningEn: "considering ~; for ~ (not as you'd expect)", meaningMy: "~သလောက် (မမျှော်လင့်ဘဲ)",
    explanationEn: "The result doesn't match what ~ would lead you to expect (安いわりにおいしい, 年のわりに元気だ). Similar to 〜にしては (Week 4), but わりに compares degrees.",
    explanationMy: "~ ကို ကြည့်ပြီး မျှော်လင့်ထားတာနဲ့ ရလဒ်က မကိုက်ညီတာကို ပြပါတယ် (安いわりにおいしい = ဈေးပေါသလောက် စားကောင်းတယ်)။ 〜にしては (Week 4) နဲ့ ဆင်တူပေမဲ့ わりに က ပမာဏ၊ အတိုင်းအတာကို နှိုင်းယှဉ်ပါတယ်။",
    questions: [
      { id: "n3-g-wari-ni-q1", sentence: "この店は、値段が安い（　）おいしい。", options: ["わりに", "として", "ために", "ばかりに"], answer: 0, full: "この店は、値段が安いわりにおいしい。", translationEn: "This restaurant is tasty for how cheap it is.", translationMy: "ဒီဆိုင်က ဈေးပေါသလောက် စားကောင်းတယ်။" },
      { id: "n3-g-wari-ni-q2", sentence: "彼は、よく食べる（　）太らない。", options: ["ばかりに", "わりに", "ために", "とおりに"], answer: 1, full: "彼は、よく食べるわりに太らない。", translationEn: "He doesn't put on weight, considering how much he eats.", translationMy: "သူက အများကြီး စားသလောက် မဝဘူး။" },
      { id: "n3-g-wari-ni-q3", sentence: "この仕事は大変な（　）、給料が安い。", options: ["ほど", "まま", "ため", "わりに"], answer: 3, full: "この仕事は大変なわりに、給料が安い。", translationEn: "For how hard this job is, the pay is low.", translationMy: "ဒီအလုပ်က ပင်ပန်းသလောက် လစာ နည်းတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-wari-ni-s1", my: "သူက အသက်အရွယ်နဲ့ မလိုက်အောင် အရမ်း သွက်လက်တယ်။", en: "For his age, he's very lively.", answer: "彼は年のわりに、とても元気だ。", highlight: "年のわりに", alternatives: ["彼は年齢のわりに元気だ。"], hints: [{ ja: "元気", reading: "げんき" }] },
      { id: "n3-g-wari-ni-s2", my: "စာများများ ကျက်ခဲ့သလောက် အမှတ် မကောင်းဘူး။", en: "Considering how much I studied, my score was bad.", answer: "たくさん勉強したわりに、点数が悪かった。", highlight: "勉強したわりに", alternatives: ["よく勉強したわりには、点が低かった。"], hints: [{ ja: "点数", reading: "てんすう" }] },
      { id: "n3-g-wari-ni-s3", my: "ဒီအိမ်က မြို့လယ်မှာ ရှိသလောက် အိမ်လခ သက်သာတယ်။", en: "For a house in the town centre, the rent is cheap.", answer: "この家は町の中心にあるわりに、家賃が安い。", highlight: "あるわりに", alternatives: ["この部屋は都心のわりに家賃が安い。"], hints: [{ ja: "中心", reading: "ちゅうしん" }, { ja: "家賃", reading: "やちん" }] },
    ],
  },
  // ------------------------------------------------------------ W5 D2 ---
  {
    id: "n3-g-kuse-ni", level: "N3", week: 5, day: 2,
    pattern: "〜くせに", formation: "Plain form / な-adj な / N の + くせに",
    meaningEn: "even though ~ (with criticism)", meaningMy: "~ပါလျက်နှင့် (အပြစ်တင်၍)",
    explanationEn: "Like のに, but with strong criticism or contempt for someone else (知っているくせに教えてくれない). Casual; don't use it about yourself.",
    explanationMy: "のに နဲ့ ဆင်တူပေမဲ့ တခြားသူကို ပြင်းပြင်းထန်ထန် အပြစ်တင်၊ အထင်သေးတဲ့ သဘော ပါပါတယ် (知っているくせに = သိရဲ့သားနဲ့)။ ပြောဆိုစကားမှာ သုံးပြီး ကိုယ့်အကြောင်း မသုံးပါဘူး။",
    questions: [
      { id: "n3-g-kuse-ni-q1", sentence: "自分では何もしない（　）、文句ばかり言う。", options: ["くせに", "わりに", "として", "ために"], answer: 0, full: "自分では何もしないくせに、文句ばかり言う。", translationEn: "He doesn't do anything himself, yet all he does is complain.", translationMy: "ကိုယ်တိုင် ဘာမှ မလုပ်ပါလျက်နဲ့ ညည်းညူနေတာချည်းပဲ။" },
      { id: "n3-g-kuse-ni-q2", sentence: "知っている（　）、教えてくれなかった。", options: ["わりに", "くせに", "ために", "とおり"], answer: 1, full: "知っているくせに、教えてくれなかった。", translationEn: "He knew, yet he didn't tell me.", translationMy: "သိရဲ့သားနဲ့ ပြောမပြခဲ့ဘူး။" },
      { id: "n3-g-kuse-ni-q3", sentence: "子どもの（　）、生意気なことを言うな。", options: ["ように", "ために", "わりに", "くせに"], answer: 3, full: "子どものくせに、生意気なことを言うな。", translationEn: "Don't talk back—you're just a kid!", translationMy: "ကလေးဖြစ်ပါလျက်နဲ့ ရိုင်းရိုင်းပျပျ မပြောနဲ့။" },
    ],
    sakubun: [
      { id: "n3-g-kuse-ni-s1", my: "ပိုက်ဆံ မရှိပါလျက်နဲ့ ဈေးကြီးတဲ့ အဝတ်တွေချည်း ဝယ်တယ်။", en: "He has no money, yet he keeps buying expensive clothes.", answer: "お金がないくせに、高い服ばかり買う。", highlight: "ないくせに", alternatives: ["お金もないくせに、高い服を買っている。"], hints: [] },
      { id: "n3-g-kuse-ni-s2", my: "ဟင်းမချက်တတ်ပါလျက်နဲ့ ငါ့ဟင်းကို အပြစ်ပြောတယ်။", en: "He can't cook, yet he criticizes my cooking.", answer: "料理ができないくせに、私の料理に文句を言う。", highlight: "できないくせに", alternatives: ["自分は料理できないくせに、私の料理の文句を言う。"], hints: [{ ja: "文句", reading: "もんく" }] },
      { id: "n3-g-kuse-ni-s3", my: "ငါ့ထက် ငယ်ပါလျက်နဲ့ အမိန့်ပေးနေတာချည်းပဲ။", en: "He's younger than me, yet he keeps ordering me around.", answer: "私より年下のくせに、命令ばかりする。", highlight: "年下のくせに", alternatives: ["年下のくせに、偉そうに命令する。"], hints: [{ ja: "年下", reading: "としした" }, { ja: "命令", reading: "めいれい" }] },
    ],
  },
  {
    id: "n3-g-hazu-da", level: "N3", week: 5, day: 2,
    pattern: "〜はずだ", formation: "Plain form / な-adj な / N の + はずだ",
    meaningEn: "should be ~ (logical expectation)", meaningMy: "~မည် ဖြစ်သည် (ယုတ္တိအရ မျှော်လင့်၍)",
    explanationEn: "Based on facts or reasoning, the speaker is fairly sure something is so (九時に出たから、もう着いたはずだ). The opposite is 〜はずがない (Week 2).",
    explanationMy: "အချက်အလက်၊ ယုတ္တိကို အခြေခံပြီး ပြောသူက တော်တော် သေချာနေတာကို ပြပါတယ် (九時に出たから、もう着いたはずだ = ကိုးနာရီ ထွက်သွားတာဆိုတော့ ရောက်လောက်ပြီ)။ ဆန့်ကျင်ဘက်က 〜はずがない (Week 2) ပါ။",
    questions: [
      { id: "n3-g-hazu-da-q1", sentence: "九時に出発したから、もう着いている（　）。", options: ["はずだ", "はずがない", "ことはない", "わけにはいかない"], answer: 0, full: "九時に出発したから、もう着いているはずだ。", translationEn: "He left at nine, so he should have arrived by now.", translationMy: "ကိုးနာရီမှာ ထွက်သွားတာဆိုတော့ အခုလောက်ဆို ရောက်နေလောက်ပြီ။" },
      { id: "n3-g-hazu-da-q2", sentence: "鍵はかばんに入れた（　）なのに、見つからない。", options: ["わけ", "はず", "ため", "ほど"], answer: 1, full: "鍵はかばんに入れたはずなのに、見つからない。", translationEn: "I'm sure I put the key in my bag, but I can't find it.", translationMy: "သော့ကို အိတ်ထဲ ထည့်ခဲ့တာ သေချာပေမဲ့ ရှာမတွေ့ဘူး။" },
      { id: "n3-g-hazu-da-q3", sentence: "彼は三年も日本に住んでいたから、日本語が話せる（　）。", options: ["ばかりだ", "ことにする", "ようにする", "はずだ"], answer: 3, full: "彼は三年も日本に住んでいたから、日本語が話せるはずだ。", translationEn: "He lived in Japan for three years, so he should be able to speak Japanese.", translationMy: "သူက ဂျပန်မှာ သုံးနှစ်တောင် နေခဲ့တာဆိုတော့ ဂျပန်စကား ပြောတတ်မှာပဲ။" },
    ],
    sakubun: [
      { id: "n3-g-hazu-da-s1", my: "ဒီနေ့ တနင်္ဂနွေနေ့ဆိုတော့ ဘဏ် ပိတ်ထားမှာပဲ။", en: "It's Sunday, so the bank should be closed.", answer: "今日は日曜日だから、銀行は休みのはずだ。", highlight: "休みのはずだ", alternatives: ["日曜日なので、銀行は閉まっているはずだ。"], hints: [{ ja: "銀行", reading: "ぎんこう" }] },
      { id: "n3-g-hazu-da-s2", my: "ပါဆယ်က မနက်ဖြန် ရောက်မှာပဲ။", en: "The parcel should arrive tomorrow.", answer: "荷物は明日届くはずだ。", highlight: "届くはずだ", alternatives: ["小包は明日には届くはずです。"], hints: [{ ja: "届く", reading: "とどく" }] },
      { id: "n3-g-hazu-da-s3", my: "သူမက အဲဒီ သတင်းကို သိပြီးသား ဖြစ်မှာပဲ။", en: "She should already know that news.", answer: "彼女はそのニュースをもう知っているはずだ。", highlight: "知っているはずだ", alternatives: ["彼女ならそのニュースはもう知っているはずだ。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W5 D3 ---
  {
    id: "n3-g-mono-da", level: "N3", week: 5, day: 3,
    pattern: "〜ものだ", formation: "V-る + ものだ / V-た + ものだ / い-adj + ものだ",
    meaningEn: "one should ~ / it's natural that ~ / used to ~ (nostalgia)", meaningMy: "~သင့်သည် (သဘာဝအရ) / ~ခဲ့ဖူးသည် (လွမ်းဆွတ်၍)",
    explanationEn: "Three uses, all affirmative here: what is natural or proper (人の話は最後まで聞くものだ); a feeling about how things are (時間がたつのは早いものだ); and, with V-た, fond memories of past habits (昔はよく遊んだものだ).",
    explanationMy: "ဒီမှာ အဓိပ္ပာယ် သုံးမျိုး သင်ပါမယ်။ သဘာဝအရ၊ ကျင့်ဝတ်အရ လုပ်သင့်တာ (人の話は最後まで聞くものだ = သူများစကားကို အဆုံးထိ နားထောင်သင့်တယ်)၊ ဘဝအကြောင်း ခံစားချက် (時間がたつのは早いものだ = အချိန်က မြန်မြန် ကုန်တတ်တာပဲ)၊ V-た နဲ့ဆိုရင် အတိတ်က အလေ့အထကို လွမ်းဆွတ်တာ (昔はよく遊んだものだ = အရင်က ခဏခဏ ကစားခဲ့ဖူးတယ်) ဖြစ်ပါတယ်။",
    questions: [
      { id: "n3-g-mono-da-q1", sentence: "子どものころは、よくこの川で泳いだ（　）だ。", options: ["もの", "ほど", "まま", "ため"], answer: 0, full: "子どものころは、よくこの川で泳いだものだ。", translationEn: "When I was a kid, I often used to swim in this river.", translationMy: "ငယ်ငယ်တုန်းက ဒီမြစ်မှာ ခဏခဏ ရေကူးခဲ့ဖူးတယ်။" },
      { id: "n3-g-mono-da-q2", sentence: "人の話は、最後まで聞く（　）だ。", options: ["ため", "もの", "ほど", "まま"], answer: 1, full: "人の話は、最後まで聞くものだ。", translationEn: "You should listen to people until they've finished.", translationMy: "သူများ စကားကို အဆုံးထိ နားထောင်သင့်တယ်။" },
      { id: "n3-g-mono-da-q3", sentence: "学生時代は、毎晩遅くまで友達と（　）ものだ。", options: ["話す", "話そう", "話して", "話した"], answer: 3, full: "学生時代は、毎晩遅くまで友達と話したものだ。", translationEn: "In my student days, I used to talk with friends late into the night.", translationMy: "ကျောင်းသားဘဝတုန်းက ညတိုင်း နောက်ကျတဲ့အထိ သူငယ်ချင်းတွေနဲ့ စကားပြောခဲ့ဖူးတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-mono-da-s1", my: "ငယ်ငယ်တုန်းက ဒီပန်းခြံမှာ ခဏခဏ ကစားခဲ့ဖူးတယ်။", en: "When I was little, I used to play in this park a lot.", answer: "子どものころ、この公園でよく遊んだものだ。", highlight: "遊んだものだ", alternatives: ["小さいころは、よくこの公園で遊んだものだ。"], hints: [{ ja: "公園", reading: "こうえん" }] },
      { id: "n3-g-mono-da-s2", my: "အသက်ကြီးသူကို ရိုသေသင့်တယ်။", en: "You should respect your elders.", answer: "年上の人は、敬うものだ。", highlight: "敬うものだ", alternatives: ["目上の人は大切にするものだ。"], hints: [{ ja: "年上", reading: "としうえ" }, { ja: "敬う", reading: "うやまう" }] },
      { id: "n3-g-mono-da-s3", my: "အချိန်ဆိုတာ မြန်မြန် ကုန်တတ်တာပဲ။", en: "Time really flies.", answer: "時間がたつのは早いものだ。", highlight: "早いものだ", alternatives: ["時が過ぎるのは早いものですね。"], hints: [] },
    ],
  },
  {
    id: "n3-g-koto-da", level: "N3", week: 5, day: 3,
    pattern: "〜ことだ／〜ないことだ", formation: "V-る + ことだ / V-ない + ことだ",
    meaningEn: "the best thing is to ~ / not to ~ (advice)", meaningMy: "~ခြင်းသည် အကောင်းဆုံး ဖြစ်သည် / မ~ခြင်းသည် အကောင်းဆုံး ဖြစ်သည်",
    explanationEn: "Direct advice: if you want X, the thing to do is ~ (毎日話すことだ). With V-ない: the thing is not to ~ (無理をしないことだ). Used to people of equal or lower status.",
    explanationMy: "တိုက်ရိုက် အကြံပေးတာပါ။ X လိုချင်ရင် ~ လုပ်တာ အကောင်းဆုံးပဲ (毎日話すことだ = နေ့တိုင်း ပြောတာ အကောင်းဆုံးပဲ)။ V-ない နဲ့ဆိုရင် မလုပ်တာ အကောင်းဆုံးပဲ (無理をしないことだ = အားမစိုက်တာ အကောင်းဆုံးပဲ)။ ကိုယ့်ထက် ငယ်သူ၊ တန်းတူသူကို ပြောတဲ့အခါ သုံးပါတယ်။",
    questions: [
      { id: "n3-g-koto-da-q1", sentence: "日本語が上手になりたいなら、毎日話す（　）だ。", options: ["こと", "ほど", "はず", "まま"], answer: 0, full: "日本語が上手になりたいなら、毎日話すことだ。", translationEn: "If you want to get good at Japanese, the best thing is to speak it every day.", translationMy: "ဂျပန်စာ တော်ချင်ရင် နေ့တိုင်း ပြောတာ အကောင်းဆုံးပဲ။" },
      { id: "n3-g-koto-da-q2", sentence: "風邪を早く治したいなら、無理を（　）ことだ。", options: ["する", "しない", "した", "して"], answer: 1, full: "風邪を早く治したいなら、無理をしないことだ。", translationEn: "If you want to get over your cold quickly, don't push yourself.", translationMy: "အအေးမိတာ မြန်မြန် ပျောက်ချင်ရင် အားမစိုက်တာ အကောင်းဆုံးပဲ။" },
      { id: "n3-g-koto-da-q3", sentence: "試験に合格したければ、まず基礎をしっかり勉強する（　）。", options: ["ばかりだ", "ことにする", "わけだ", "ことだ"], answer: 3, full: "試験に合格したければ、まず基礎をしっかり勉強することだ。", translationEn: "If you want to pass the exam, the first thing is to study the basics properly.", translationMy: "စာမေးပွဲ အောင်ချင်ရင် အခြေခံကို အရင် သေချာ လေ့လာတာ အကောင်းဆုံးပဲ။" },
    ],
    sakubun: [
      { id: "n3-g-koto-da-s1", my: "ပိုက်ဆံ စုချင်ရင် မလိုတာတွေ မဝယ်တာ အကောင်းဆုံးပဲ။", en: "If you want to save money, the best thing is not to buy things you don't need.", answer: "お金をためたいなら、いらない物は買わないことだ。", highlight: "買わないことだ", alternatives: ["貯金したいなら、無駄な物を買わないことだ。"], hints: [{ ja: "ためる", reading: "ためる" }] },
      { id: "n3-g-koto-da-s2", my: "ကျန်းမာချင်ရင် စောစော အိပ်တာ အကောင်းဆုံးပဲ။", en: "If you want to stay healthy, the best thing is to go to bed early.", answer: "健康でいたいなら、早く寝ることだ。", highlight: "寝ることだ", alternatives: ["元気でいたければ、早く寝ることだ。"], hints: [{ ja: "健康", reading: "けんこう" }] },
      { id: "n3-g-koto-da-s3", my: "စိတ်ညစ်နေရင် တစ်ယောက်တည်း မစဉ်းစားဘဲ တစ်ယောက်ယောက်နဲ့ တိုင်ပင်တာ အကောင်းဆုံးပဲ။", en: "If something's troubling you, the best thing is to talk to someone instead of thinking alone.", answer: "悩んでいるなら、一人で考えずに誰かに相談することだ。", highlight: "相談することだ", alternatives: ["悩みがあるなら、誰かに相談することだ。"], hints: [{ ja: "相談", reading: "そうだん" }] },
    ],
  },
  // ------------------------------------------------------------ W5 D4 ---
  {
    id: "n3-g-kara-to-itte", level: "N3", week: 5, day: 4,
    pattern: "〜からといって", formation: "Plain form + からといって（〜わけではない / 〜とは限らない）",
    meaningEn: "just because ~ (doesn't mean ~)", meaningMy: "~ရုံဖြင့် (~သည်ဟု မဆိုနိုင်ပါ)",
    explanationEn: "Rejects a hasty conclusion: X is true, but that alone doesn't make Y true. Usually followed by 〜わけではない or 〜とは限らない.",
    explanationMy: "လောတိုက် ကောက်ချက်ချတာကို ငြင်းပါတယ်။ X မှန်ပေမဲ့ အဲဒါ တစ်ခုတည်းနဲ့ Y မှန်တယ်လို့ မဆိုနိုင်ဘူး ဆိုတဲ့ အဓိပ္ပာယ်ပါ။ နောက်မှာ 〜わけではない (သို့) 〜とは限らない လိုက်လေ့ရှိပါတယ်။",
    questions: [
      { id: "n3-g-kara-to-itte-q1", sentence: "日本人だ（　）、敬語が上手だとは限らない。", options: ["からといって", "からこそ", "おかげで", "ために"], answer: 0, full: "日本人だからといって、敬語が上手だとは限らない。", translationEn: "Just because someone is Japanese doesn't mean they're good at keigo.", translationMy: "ဂျပန်လူမျိုး ဖြစ်ရုံနဲ့ ကေးဂို ကျွမ်းကျင်မယ်လို့ မဆိုနိုင်ဘူး။" },
      { id: "n3-g-kara-to-itte-q2", sentence: "高い（　）、いい物だとは限らない。", options: ["からこそ", "からといって", "ばかりに", "せいで"], answer: 1, full: "高いからといって、いい物だとは限らない。", translationEn: "Just because something is expensive doesn't mean it's good.", translationMy: "ဈေးကြီးရုံနဲ့ ကောင်းတဲ့ ပစ္စည်းလို့ မဆိုနိုင်ဘူး။" },
      { id: "n3-g-kara-to-itte-q3", sentence: "一度失敗した（　）、あきらめる必要はない。", options: ["ばかりに", "たびに", "ついでに", "からといって"], answer: 3, full: "一度失敗したからといって、あきらめる必要はない。", translationEn: "Just because you failed once doesn't mean you have to give up.", translationMy: "တစ်ခါ ကျရှုံးခဲ့ရုံနဲ့ လက်လျှော့စရာ မလိုဘူး။" },
    ],
    sakubun: [
      { id: "n3-g-kara-to-itte-s1", my: "ပိုက်ဆံ ရှိရုံနဲ့ ပျော်ရွှင်မယ်လို့ မဆိုနိုင်ဘူး။", en: "Just because you have money doesn't mean you'll be happy.", answer: "お金があるからといって、幸せだとは限らない。", highlight: "あるからといって", alternatives: ["お金があるからといって、幸せになれるわけではない。"], hints: [{ ja: "幸せ", reading: "しあわせ" }] },
      { id: "n3-g-kara-to-itte-s2", my: "ကလေး ဖြစ်ရုံနဲ့ ဘာလုပ်လုပ် ရတယ်လို့ မဟုတ်ဘူး။", en: "Just because you're a child doesn't mean you can do whatever you like.", answer: "子どもだからといって、何をしてもいいわけではない。", highlight: "子どもだからといって", alternatives: ["子どもだからといって、何でも許されるわけではない。"], hints: [] },
      { id: "n3-g-kara-to-itte-s3", my: "ဆရာ ပြောရုံနဲ့ အမြဲ မှန်တယ်လို့ မဆိုနိုင်ဘူး။", en: "Just because the teacher said it doesn't mean it's always right.", answer: "先生が言ったからといって、いつも正しいとは限らない。", highlight: "言ったからといって", alternatives: ["先生の言うことだからといって、必ず正しいわけではない。"], hints: [{ ja: "正しい", reading: "ただしい" }] },
    ],
  },
  {
    id: "n3-g-ni-chigainai", level: "N3", week: 5, day: 4,
    pattern: "〜に違いない", formation: "Plain form / な-adj / N + に違いない",
    meaningEn: "must be ~ (strong conviction)", meaningMy: "~မည်မှာ သေချာသည်",
    explanationEn: "The speaker is convinced, often from evidence or intuition (電気がついている。家にいるに違いない). Stronger and more personal than 〜はずだ.",
    explanationMy: "သက်သေ (သို့) ခံစားမိချက်ကို အခြေခံပြီး ပြောသူက ယုံကြည်ချက် အပြည့်ရှိတာကို ပြပါတယ် (家にいるに違いない = အိမ်မှာ ရှိနေတာ သေချာတယ်)။ 〜はずだ ထက် ပိုပြင်းပြီး ကိုယ်ပိုင်ခံစားချက် ပိုပါပါတယ်။",
    questions: [
      { id: "n3-g-ni-chigainai-q1", sentence: "部屋の電気がついている。彼は家にいる（　）。", options: ["に違いない", "わけがない", "ことはない", "ようになる"], answer: 0, full: "部屋の電気がついている。彼は家にいるに違いない。", translationEn: "The light's on in his room. He must be home.", translationMy: "အခန်းထဲမှာ မီးလင်းနေတယ်။ သူ အိမ်မှာ ရှိနေတာ သေချာတယ်။" },
      { id: "n3-g-ni-chigainai-q2", sentence: "あんなに練習したのだから、優勝する（　）。", options: ["ことにする", "に違いない", "ばかりだ", "わけにはいかない"], answer: 1, full: "あんなに練習したのだから、優勝するに違いない。", translationEn: "We practised so hard—we're sure to win.", translationMy: "အဲဒီလောက် လေ့ကျင့်ခဲ့တာဆိုတော့ ဗိုလ်စွဲမှာ သေချာတယ်။" },
      { id: "n3-g-ni-chigainai-q3", sentence: "この足跡は、犯人の（　）に違いない。", options: ["の", "な", "で", "もの"], answer: 3, full: "この足跡は、犯人のものに違いない。", translationEn: "These footprints must be the culprit's.", translationMy: "ဒီခြေရာတွေက တရားခံရဲ့ ခြေရာ ဖြစ်မှာ သေချာတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-ni-chigainai-s1", my: "သူ ဒီနေ့ မလာဘူး။ ဖျားနေတာ ဖြစ်ရမယ်။", en: "He didn't come today. He must be sick.", answer: "彼は今日来なかった。病気に違いない。", highlight: "病気に違いない", alternatives: ["今日来ていないから、きっと病気に違いない。"], hints: [{ ja: "病気", reading: "びょうき" }] },
      { id: "n3-g-ni-chigainai-s2", my: "ဒီဆိုင်ရှေ့မှာ လူတန်းရှည်နေတယ်။ စားကောင်းတာ သေချာတယ်။", en: "There's a long queue outside this shop. It must be delicious.", answer: "この店の前に長い行列ができている。おいしいに違いない。", highlight: "おいしいに違いない", alternatives: ["こんなに並んでいるのだから、おいしいに違いない。"], hints: [{ ja: "行列", reading: "ぎょうれつ" }] },
      { id: "n3-g-ni-chigainai-s3", my: "အဲဒါ ငါ့ပိုက်ဆံအိတ်ပဲ ဖြစ်ရမယ်။", en: "That must be my wallet.", answer: "あれは私の財布に違いない。", highlight: "財布に違いない", alternatives: ["それはきっと私の財布に違いない。"], hints: [{ ja: "財布", reading: "さいふ" }] },
    ],
  },
  // ------------------------------------------------------------ W5 D5 ---
  {
    id: "n3-g-ni-kanshite", level: "N3", week: 5, day: 5,
    pattern: "〜に関して", formation: "N + に関して / N + に関する + N",
    meaningEn: "regarding ~; about ~ (formal)", meaningMy: "~နှင့် ပတ်သက်၍",
    explanationEn: "A formal 〜について, common in work and writing. Before a noun it becomes に関する (環境に関するレポート).",
    explanationMy: "〜について ရဲ့ တရားဝင်ပုံစံပါ။ အလုပ်ခွင်နဲ့ စာရေးရာမှာ အသုံးများပါတယ်။ နာမ်ရှေ့မှာဆိုရင် に関する ဖြစ်ပါတယ် (環境に関するレポート = ပတ်ဝန်းကျင်နဲ့ ပတ်သက်တဲ့ အစီရင်ခံစာ)။",
    questions: [
      { id: "n3-g-ni-kanshite-q1", sentence: "この件（　）、何か質問はありますか。", options: ["に関して", "に比べて", "にしては", "として"], answer: 0, full: "この件に関して、何か質問はありますか。", translationEn: "Are there any questions regarding this matter?", translationMy: "ဒီကိစ္စနဲ့ ပတ်သက်ပြီး မေးစရာ ရှိပါသလား။" },
      { id: "n3-g-ni-kanshite-q2", sentence: "これは、環境問題（　）レポートです。", options: ["に関して", "に関する", "にしては", "とともに"], answer: 1, full: "これは、環境問題に関するレポートです。", translationEn: "This is a report on environmental issues.", translationMy: "ဒါက ပတ်ဝန်းကျင် ပြဿနာနဲ့ ပတ်သက်တဲ့ အစီရင်ခံစာပါ။" },
      { id: "n3-g-ni-kanshite-q3", sentence: "日本の歴史（　）、詳しく調べている。", options: ["にしては", "として", "とともに", "に関して"], answer: 3, full: "日本の歴史に関して、詳しく調べている。", translationEn: "I'm researching Japanese history in detail.", translationMy: "ဂျပန်သမိုင်းနဲ့ ပတ်သက်ပြီး အသေးစိတ် လေ့လာနေတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-ni-kanshite-s1", my: "ဒီပြဿနာနဲ့ ပတ်သက်ပြီး ဌာနမှူးကို တိုင်ပင်ပါမယ်။", en: "I'll consult the section chief about this problem.", answer: "この問題に関して、課長に相談します。", highlight: "問題に関して", alternatives: ["この件に関して、課長と相談します。"], hints: [{ ja: "課長", reading: "かちょう" }, { ja: "相談", reading: "そうだん" }] },
      { id: "n3-g-ni-kanshite-s2", my: "ပွဲနဲ့ ပတ်သက်တဲ့ အချက်အလက်တွေကို ဝက်ဘ်ဆိုက်မှာ ကြည့်ပါ။", en: "Please see the website for information about the event.", answer: "イベントに関する情報は、ホームページを見てください。", highlight: "イベントに関する", alternatives: ["イベントに関しては、ホームページをご覧ください。"], hints: [{ ja: "情報", reading: "じょうほう" }] },
      { id: "n3-g-ni-kanshite-s3", my: "ကုန်ပစ္စည်းနဲ့ ပတ်သက်ပြီး မေးမြန်းတာတွေ များလာတယ်။", en: "We've been getting more inquiries about the product.", answer: "商品に関して、問い合わせが増えている。", highlight: "商品に関して", alternatives: ["商品に関する問い合わせが増えている。"], hints: [{ ja: "問い合わせ", reading: "といあわせ" }] },
    ],
  },
  {
    id: "n3-g-o-hajime", level: "N3", week: 5, day: 5,
    pattern: "〜をはじめ", formation: "N + をはじめ（として）",
    meaningEn: "starting with ~; ~ and others", meaningMy: "~အစရှိသော",
    explanationEn: "Names the main or most typical example first, then everything else in the group (社長をはじめ、社員みんな).",
    explanationMy: "အုပ်စုတစ်ခုထဲက အဓိက (သို့) အထင်ရှားဆုံး ဥပမာကို အရင်ပြောပြီး ကျန်တာတွေကို ဆက်ပြောတာပါ (社長をはじめ、社員みんな = ဥက္ကဋ္ဌ အစရှိတဲ့ ဝန်ထမ်းအားလုံး)။",
    questions: [
      { id: "n3-g-o-hajime-q1", sentence: "社長（　）、社員みんなが喜んだ。", options: ["をはじめ", "として", "に関して", "にしては"], answer: 0, full: "社長をはじめ、社員みんなが喜んだ。", translationEn: "Everyone was delighted, from the company president down.", translationMy: "ကုမ္ပဏီဥက္ကဋ္ဌ အစရှိတဲ့ ဝန်ထမ်းအားလုံး ဝမ်းသာကြတယ်။" },
      { id: "n3-g-o-hajime-q2", sentence: "京都（　）、日本には古いお寺がたくさんある。", options: ["にしては", "をはじめ", "に比べて", "によって"], answer: 1, full: "京都をはじめ、日本には古いお寺がたくさんある。", translationEn: "Japan has many old temples, Kyoto's above all.", translationMy: "ကျိုတို အစရှိတဲ့ ဂျပန်ရဲ့ နေရာတွေမှာ ဘုရားကျောင်းဟောင်းတွေ အများကြီး ရှိတယ်။" },
      { id: "n3-g-o-hajime-q3", sentence: "この店では、すし（　）、いろいろな日本料理が食べられる。", options: ["にとって", "として", "に対して", "をはじめ"], answer: 3, full: "この店では、すしをはじめ、いろいろな日本料理が食べられる。", translationEn: "At this restaurant you can eat all kinds of Japanese food, starting with sushi.", translationMy: "ဒီဆိုင်မှာ ဆူရှီ အစရှိတဲ့ ဂျပန်အစားအစာ အမျိုးမျိုး စားလို့ရတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-o-hajime-s1", my: "မိဘတွေ အစရှိတဲ့ လူအများကြီးက ကူညီခဲ့ကြတယ်။", en: "Many people helped me, my parents first of all.", answer: "両親をはじめ、多くの人が助けてくれた。", highlight: "両親をはじめ", alternatives: ["両親をはじめとして、たくさんの人に助けてもらった。"], hints: [{ ja: "両親", reading: "りょうしん" }] },
      { id: "n3-g-o-hajime-s2", my: "ဒီမြို့မှာ ရဲတိုက် အစရှိတဲ့ နာမည်ကြီးနေရာတွေ အများကြီး ရှိတယ်။", en: "This town has many famous places, starting with the castle.", answer: "この町には、お城をはじめ、有名な場所がたくさんある。", highlight: "お城をはじめ", alternatives: ["この町には城をはじめとする名所が多い。"], hints: [{ ja: "城", reading: "しろ" }] },
      { id: "n3-g-o-hajime-s3", my: "မြန်မာ အစရှိတဲ့ အာရှနိုင်ငံတွေက ကျောင်းသားတွေ လာကြတယ်။", en: "Students come from Myanmar and other Asian countries.", answer: "ミャンマーをはじめ、アジアの国々から学生が来ている。", highlight: "ミャンマーをはじめ", alternatives: ["ミャンマーをはじめとするアジアの国から学生が来ている。"], hints: [{ ja: "国々", reading: "くにぐに" }] },
    ],
  },
  // ------------------------------------------------------------ W5 D6 ---
  {
    id: "n3-g-ni-shite-mo", level: "N3", week: 5, day: 6,
    pattern: "〜にしても", formation: "Plain form / N + にしても",
    meaningEn: "even if ~; even granting ~", meaningMy: "~သည်ဆိုလျှင်တောင်",
    explanationEn: "Accepts a situation, then says something still applies (忙しいにしても電話くらいできる). Often carries mild criticism.",
    explanationMy: "အခြေအနေတစ်ခုကို လက်ခံပေမဲ့ တခြားတစ်ခုကတော့ ဆက်မှန်နေတယ် ဆိုတာကို ပြပါတယ် (忙しいにしても = အလုပ်များရင်တောင်)။ အပြစ်တင်တဲ့ သဘော နည်းနည်း ပါလေ့ရှိပါတယ်။",
    questions: [
      { id: "n3-g-ni-shite-mo-q1", sentence: "忙しい（　）、電話くらいはできるはずだ。", options: ["にしても", "にしては", "として", "とともに"], answer: 0, full: "忙しいにしても、電話くらいはできるはずだ。", translationEn: "Even if you're busy, you could at least call.", translationMy: "အလုပ်များရင်တောင် ဖုန်းလောက်တော့ ဆက်နိုင်မှာပဲ။" },
      { id: "n3-g-ni-shite-mo-q2", sentence: "冗談（　）、言っていいことと悪いことがある。", options: ["として", "にしても", "をはじめ", "に関して"], answer: 1, full: "冗談にしても、言っていいことと悪いことがある。", translationEn: "Even as a joke, there are things you shouldn't say.", translationMy: "နောက်ပြောင်တာ ဆိုရင်တောင် ပြောသင့်တာနဲ့ မပြောသင့်တာ ရှိတယ်။" },
      { id: "n3-g-ni-shite-mo-q3", sentence: "旅行に行かない（　）、早めに連絡してください。", options: ["ばかりに", "からこそ", "おかげで", "にしても"], answer: 3, full: "旅行に行かないにしても、早めに連絡してください。", translationEn: "Even if you're not coming on the trip, please let us know early.", translationMy: "ခရီး မလိုက်ဘူး ဆိုရင်တောင် စောစော အကြောင်းကြားပေးပါ။" },
    ],
    sakubun: [
      { id: "n3-g-ni-shite-mo-s1", my: "နောက်ကျမယ် ဆိုရင်တောင် ဖုန်းဆက်သင့်တယ်။", en: "Even if you're going to be late, you should call.", answer: "遅れるにしても、電話するべきだ。", highlight: "遅れるにしても", alternatives: ["遅れるにしても、連絡ぐらいはしてほしい。"], hints: [{ ja: "遅れる", reading: "おくれる" }] },
      { id: "n3-g-ni-shite-mo-s2", my: "ဝယ်မယ် ဆိုရင်တောင် ဈေးနှုန်းကို အရင် နှိုင်းယှဉ်ကြည့်ပါ။", en: "Even if you're going to buy it, compare prices first.", answer: "買うにしても、まず値段を比べてみてください。", highlight: "買うにしても", alternatives: ["買うにしても、先に値段を比べたほうがいい。"], hints: [{ ja: "比べる", reading: "くらべる" }] },
      { id: "n3-g-ni-shite-mo-s3", my: "ပင်ပန်းနေရင်တောင် အိမ်စာကိုတော့ လုပ်ရမယ်။", en: "Even if you're tired, you have to do your homework.", answer: "疲れているにしても、宿題はしなければならない。", highlight: "疲れているにしても", alternatives: ["疲れているにしても、宿題だけはやりなさい。"], hints: [{ ja: "宿題", reading: "しゅくだい" }] },
    ],
  },
  {
    id: "n3-g-osore-ga-aru", level: "N3", week: 5, day: 6,
    pattern: "〜おそれがある", formation: "V-る / N の + おそれがある",
    meaningEn: "there's a risk that ~ (formal)", meaningMy: "~နိုင်သည့် အန္တရာယ် ရှိသည်",
    explanationEn: "A formal warning that something bad might happen—common in news, forecasts and labels (大雨になるおそれがある).",
    explanationMy: "မကောင်းတာ ဖြစ်လာနိုင်တယ်လို့ တရားဝင် သတိပေးတာပါ။ သတင်း၊ မိုးလေဝသ ခန့်မှန်းချက်၊ ပစ္စည်း တံဆိပ်တွေမှာ အသုံးများပါတယ် (大雨になるおそれがある = မိုးသည်းထန်စွာ ရွာနိုင်တယ်)။",
    questions: [
      { id: "n3-g-osore-ga-aru-q1", sentence: "明日は、大雨になる（　）。", options: ["おそれがある", "ことにしている", "ようになる", "ばかりだ"], answer: 0, full: "明日は、大雨になるおそれがある。", translationEn: "There's a risk of heavy rain tomorrow.", translationMy: "မနက်ဖြန် မိုးသည်းထန်စွာ ရွာနိုင်တဲ့ အန္တရာယ် ရှိတယ်။" },
      { id: "n3-g-osore-ga-aru-q2", sentence: "この薬は、眠くなる（　）があるので、運転しないでください。", options: ["ため", "おそれ", "わけ", "はず"], answer: 1, full: "この薬は、眠くなるおそれがあるので、運転しないでください。", translationEn: "This medicine may make you drowsy, so don't drive.", translationMy: "ဒီဆေးက အိပ်ငိုက်စေနိုင်လို့ ကားမမောင်းပါနဲ့။" },
      { id: "n3-g-osore-ga-aru-q3", sentence: "台風が（　）おそれがあるため、試合は中止になった。", options: ["来た", "来て", "来よう", "来る"], answer: 3, full: "台風が来るおそれがあるため、試合は中止になった。", translationEn: "The match was cancelled because a typhoon may be coming.", translationMy: "မုန်တိုင်း ဝင်လာနိုင်လို့ ပွဲကို ဖျက်လိုက်တယ်။" },
    ],
    sakubun: [
      { id: "n3-g-osore-ga-aru-s1", my: "ဒီအတိုင်းဆို လေယာဉ် နောက်ကျနိုင်တယ်။", en: "At this rate, there's a risk the flight will be delayed.", answer: "このままでは、飛行機が遅れるおそれがある。", highlight: "遅れるおそれがある", alternatives: ["このままだと、飛行機に遅れが出るおそれがある。"], hints: [{ ja: "飛行機", reading: "ひこうき" }] },
      { id: "n3-g-osore-ga-aru-s2", my: "ဒီပစ္စည်းက မီးလောင်စေနိုင်တဲ့ အန္တရာယ် ရှိတယ်။", en: "This product carries a risk of fire.", answer: "この製品は、火事になるおそれがある。", highlight: "火事になるおそれがある", alternatives: ["この製品は火事の原因になるおそれがある。"], hints: [{ ja: "製品", reading: "せいひん" }, { ja: "火事", reading: "かじ" }] },
      { id: "n3-g-osore-ga-aru-s3", my: "ဒီကိစ္စကို ဖုံးထားရင် ပြဿနာ ကြီးလာနိုင်တယ်။", en: "If this is kept hidden, the problem may get bigger.", answer: "このことを隠すと、問題が大きくなるおそれがある。", highlight: "大きくなるおそれがある", alternatives: ["隠していると、問題が大きくなるおそれがある。"], hints: [{ ja: "隠す", reading: "かくす" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D1 ---
  {
    id: "n3-g-shika-nai", level: "N3", week: 6, day: 1,
    pattern: "〜しかない", formation: "V-る + しかない",
    meaningEn: "have no choice but to ~", meaningMy: "~ရုံသာ ရှိသည်",
    explanationEn: "Every other option is gone; this is the only thing left to do (歩いて帰るしかない).",
    explanationMy: "တခြား ရွေးစရာ မရှိတော့ဘဲ ဒါ တစ်ခုပဲ လုပ်စရာ ကျန်တော့တယ် ဆိုတာကို ပြပါတယ် (歩いて帰るしかない = လမ်းလျှောက်ပြီး ပြန်ရုံပဲ ရှိတယ်)။",
    questions: [
      { id: "n3-g-shika-nai-q1", sentence: "電車が止まっているので、歩いて帰る（　）。", options: ["しかない", "ことはない", "はずがない", "ばかりだ"], answer: 0, full: "電車が止まっているので、歩いて帰るしかない。", translationEn: "The trains have stopped, so I have no choice but to walk home.", translationMy: "ရထားတွေ ရပ်နေလို့ လမ်းလျှောက်ပြီး ပြန်ရုံပဲ ရှိတော့တယ်။" },
      { id: "n3-g-shika-nai-q2", sentence: "自分で決めたことだから、最後まで（　）しかない。", options: ["やった", "やる", "やって", "やろう"], answer: 1, full: "自分で決めたことだから、最後までやるしかない。", translationEn: "I decided this myself, so I just have to see it through.", translationMy: "ကိုယ်တိုင် ဆုံးဖြတ်ခဲ့တာမို့ အဆုံးထိ လုပ်ရုံပဲ ရှိတယ်။" },
      { id: "n3-g-shika-nai-q3", sentence: "お金がないから、旅行はあきらめる（　）。", options: ["ことにしている", "ようになる", "ふりをする", "しかない"], answer: 3, full: "お金がないから、旅行はあきらめるしかない。", translationEn: "I have no money, so I'll just have to give up on the trip.", translationMy: "ပိုက်ဆံ မရှိလို့ ခရီးကို လက်လျှော့ရုံပဲ ရှိတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-shika-nai-s1", my: "နောက်ဆုံးရထား လွတ်သွားလို့ တက္ကစီနဲ့ ပြန်ရုံပဲ ရှိတော့တယ်။", en: "I missed the last train, so I have no choice but to take a taxi home.", answer: "終電に乗り遅れたので、タクシーで帰るしかない。", highlight: "帰るしかない", alternatives: ["終電を逃したから、タクシーで帰るしかない。"], hints: [{ ja: "乗り遅れる", reading: "のりおくれる" }] },
      { id: "n3-g-shika-nai-s2", my: "ဘယ်သူမှ မကူညီနိုင်ရင် ကိုယ့်ဘာသာ လုပ်ရုံပဲ ရှိတယ်။", en: "If nobody can help, I'll just have to do it myself.", answer: "誰も手伝えないなら、自分でやるしかない。", highlight: "やるしかない", alternatives: ["誰も手伝ってくれないなら、一人でやるしかない。"], hints: [{ ja: "手伝う", reading: "てつだう" }] },
      { id: "n3-g-shika-nai-s3", my: "ပြင်လို့ မရတော့ရင် အသစ် ဝယ်ရုံပဲ ရှိတယ်။", en: "If it can't be fixed, I'll just have to buy a new one.", answer: "直せないなら、新しいのを買うしかない。", highlight: "買うしかない", alternatives: ["修理できないなら、新しいものを買うしかない。"], hints: [{ ja: "直す", reading: "なおす" }] },
    ],
  },
  {
    id: "n3-g-ni-kagiru", level: "N3", week: 6, day: 1,
    pattern: "〜に限る", formation: "N / V-る + に限る",
    meaningEn: "nothing beats ~; ~ is best", meaningMy: "~သည်သာ အကောင်းဆုံး ဖြစ်သည်",
    explanationEn: "The speaker's own strong opinion that ~ is the best choice in that situation (暑い日は冷たいビールに限る).",
    explanationMy: "အဲဒီ အခြေအနေမှာ ~ က အကောင်းဆုံးပဲလို့ ပြောသူ ကိုယ်တိုင် ပြင်းပြင်းထန်ထန် ယူဆတာကို ပြပါတယ် (暑い日は冷たいビールに限る = ပူတဲ့နေ့မှာ ဘီယာအေးအေးက အကောင်းဆုံးပဲ)။",
    questions: [
      { id: "n3-g-ni-kagiru-q1", sentence: "暑い日は、冷たいビールに（　）。", options: ["限る", "比べる", "対する", "関する"], answer: 0, full: "暑い日は、冷たいビールに限る。", translationEn: "On a hot day, nothing beats a cold beer.", translationMy: "ပူတဲ့နေ့တွေမှာ ဘီယာအေးအေးက အကောင်းဆုံးပဲ။" },
      { id: "n3-g-ni-kagiru-q2", sentence: "疲れた時は、早く寝る（　）。", options: ["一方だ", "に限る", "ふりをする", "わけがない"], answer: 1, full: "疲れた時は、早く寝るに限る。", translationEn: "When you're tired, the best thing is to go to bed early.", translationMy: "ပင်ပန်းတဲ့အခါ စောစော အိပ်တာ အကောင်းဆုံးပဲ။" },
      { id: "n3-g-ni-kagiru-q3", sentence: "旅行の荷物は、少ない（　）。", options: ["にしては", "として", "とともに", "に限る"], answer: 3, full: "旅行の荷物は、少ないに限る。", translationEn: "When you travel, the less luggage the better.", translationMy: "ခရီးသွားရင် ပစ္စည်းနည်းတာ အကောင်းဆုံးပဲ။" },
    ],
    sakubun: [
      { id: "n3-g-ni-kagiru-s1", my: "ဆောင်းရာသီမှာ ရေပူစမ်းက အကောင်းဆုံးပဲ။", en: "In winter, nothing beats a hot spring.", answer: "冬は温泉に限る。", highlight: "温泉に限る", alternatives: ["寒い季節は温泉に限るね。"], hints: [{ ja: "温泉", reading: "おんせん" }] },
      { id: "n3-g-ni-kagiru-s2", my: "ဆုံးဖြတ်ရ ခက်တဲ့အခါ ကျွမ်းကျင်သူကို မေးတာ အကောင်းဆုံးပဲ။", en: "When you can't decide, it's best to ask an expert.", answer: "迷ったときは、専門家に聞くに限る。", highlight: "聞くに限る", alternatives: ["迷った時は専門家に相談するに限る。"], hints: [{ ja: "迷う", reading: "まよう" }, { ja: "専門家", reading: "せんもんか" }] },
      { id: "n3-g-ni-kagiru-s3", my: "ညစာကတော့ အမေ ချက်တဲ့ ဟင်းက အကောင်းဆုံးပဲ။", en: "For dinner, nothing beats Mum's home cooking.", answer: "晩ご飯は、母の手料理に限る。", highlight: "手料理に限る", alternatives: ["夕食はやっぱり母の料理に限る。"], hints: [{ ja: "手料理", reading: "てりょうり" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D2 ---
  {
    id: "n3-g-ue-ni", level: "N3", week: 6, day: 2,
    pattern: "〜うえに", formation: "Plain form / な-adj な / N である + うえに",
    meaningEn: "not only ~ but also; on top of ~", meaningMy: "~သည့်အပြင်",
    explanationEn: "Adds a second point in the same direction—good + good or bad + bad (狭いうえに日当たりも悪い).",
    explanationMy: "ဦးတည်ချက် တူတဲ့ နောက်ထပ် အချက်တစ်ခုကို ထပ်ပေါင်းပြောတာပါ။ ကောင်း + ကောင်း (သို့) ဆိုး + ဆိုး ဖြစ်ရပါတယ် (狭いうえに日当たりも悪い = ကျဉ်းတဲ့အပြင် နေရောင်လည်း မဝင်ဘူး)။",
    questions: [
      { id: "n3-g-ue-ni-q1", sentence: "この部屋は狭い（　）、日当たりも悪い。", options: ["うえに", "わりに", "くせに", "からといって"], answer: 0, full: "この部屋は狭いうえに、日当たりも悪い。", translationEn: "This room is small, and on top of that it gets little sun.", translationMy: "ဒီအခန်းက ကျဉ်းတဲ့အပြင် နေရောင်လည်း မဝင်ဘူး။" },
      { id: "n3-g-ue-ni-q2", sentence: "彼女は頭がいい（　）、性格も優しい。", options: ["くせに", "うえに", "ばかりに", "わりに"], answer: 1, full: "彼女は頭がいいうえに、性格も優しい。", translationEn: "She's smart, and kind as well.", translationMy: "သူမက ဉာဏ်ကောင်းတဲ့အပြင် စိတ်သဘောထားလည်း ကောင်းတယ်။" },
      { id: "n3-g-ue-ni-q3", sentence: "昨日は雨が降った（　）、風も強かった。", options: ["わりに", "とおりに", "ついでに", "うえに"], answer: 3, full: "昨日は雨が降ったうえに、風も強かった。", translationEn: "Yesterday it rained, and the wind was strong too.", translationMy: "မနေ့က မိုးရွာတဲ့အပြင် လေလည်း ပြင်းတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-ue-ni-s1", my: "ဒီဆိုင်က ဈေးပေါတဲ့အပြင် ဝန်ဆောင်မှုလည်း ကောင်းတယ်။", en: "This shop is cheap, and the service is good too.", answer: "この店は安いうえに、サービスもいい。", highlight: "安いうえに", alternatives: ["この店は値段が安いうえに、サービスもいい。"], hints: [] },
      { id: "n3-g-ue-ni-s2", my: "လမ်းပျောက်တဲ့အပြင် ဖုန်းဘက်ထရီလည်း ကုန်သွားတယ်။", en: "I got lost, and on top of that my phone battery died.", answer: "道に迷ったうえに、携帯の電池も切れてしまった。", highlight: "迷ったうえに", alternatives: ["道に迷ったうえに、スマホの電池もなくなった。"], hints: [{ ja: "迷う", reading: "まよう" }, { ja: "電池", reading: "でんち" }] },
      { id: "n3-g-ue-ni-s3", my: "သူက အလုပ်ကြိုးစားတဲ့အပြင် ကြင်နာတတ်တယ်။", en: "He's hardworking, and kind as well.", answer: "彼はまじめなうえに、親切だ。", highlight: "まじめなうえに", alternatives: ["彼は真面目なうえに、とても親切です。"], hints: [{ ja: "親切", reading: "しんせつ" }] },
    ],
  },
  {
    id: "n3-g-koto-kara", level: "N3", week: 6, day: 2,
    pattern: "〜ことから", formation: "Plain form (な-adj な / N である) + ことから",
    meaningEn: "from the fact that ~ (evidence, or the origin of a name)", meaningMy: "~သည့်အတွက်ကြောင့် (အထောက်အထား၊ အမည်ရင်းမြစ်)",
    explanationEn: "Gives the fact that leads to a judgment (道がぬれていることから…とわかった) or explains how something got its name (〜ことから、〜と呼ばれている).",
    explanationMy: "ကောက်ချက်ချနိုင်တဲ့ အချက်အလက်ကို ပြတာ (道がぬれていることから = လမ်းတွေ စိုနေတာကို ကြည့်ပြီး)၊ ဒါမှမဟုတ် နာမည် ဘယ်လို ရလာလဲဆိုတာ ရှင်းပြတာ (〜ことから、〜と呼ばれている) ဖြစ်ပါတယ်။",
    questions: [
      { id: "n3-g-koto-kara-q1", sentence: "道がぬれている（　）、夜中に雨が降ったとわかった。", options: ["ことから", "わりに", "うえに", "くせに"], answer: 0, full: "道がぬれていることから、夜中に雨が降ったとわかった。", translationEn: "From the wet road, I could tell it had rained in the night.", translationMy: "လမ်းတွေ စိုနေတာကို ကြည့်ပြီး ညက မိုးရွာခဲ့တယ်ဆိုတာ သိလိုက်တယ်။" },
      { id: "n3-g-koto-kara-q2", sentence: "富士山が見える（　）、この坂は富士見坂と呼ばれている。", options: ["わりに", "ことから", "くせに", "うえに"], answer: 1, full: "富士山が見えることから、この坂は富士見坂と呼ばれている。", translationEn: "This slope is called Fujimi-zaka because you can see Mt Fuji from it.", translationMy: "ဖူဂျီတောင်ကို မြင်ရတဲ့အတွက် ဒီအတက်လမ်းကို ဖူဂျီမိဇာကာလို့ ခေါ်ကြတယ်။" },
      { id: "n3-g-koto-kara-q3", sentence: "指紋が一致した（　）、彼が犯人だとわかった。", options: ["うえに", "わりに", "くせに", "ことから"], answer: 3, full: "指紋が一致したことから、彼が犯人だとわかった。", translationEn: "Because the fingerprints matched, they knew he was the culprit.", translationMy: "လက်ဗွေ ကိုက်ညီတဲ့အတွက် သူ တရားခံဆိုတာ သိလိုက်ရတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-koto-kara-s1", my: "သူ ဂျပန်စကား ကောင်းတာကြောင့် ဂျပန်မှာ နေခဲ့ဖူးတယ်ဆိုတာ သိလိုက်တယ်။", en: "From how good his Japanese was, I could tell he had lived in Japan.", answer: "日本語が上手なことから、彼が日本に住んでいたとわかった。", highlight: "上手なことから", alternatives: ["日本語がうまいことから、日本に住んでいたとわかった。"], hints: [{ ja: "上手", reading: "じょうず" }] },
      { id: "n3-g-koto-kara-s2", my: "ပုံစံက ငါးနဲ့ တူတဲ့အတွက် ဒီကျွန်းကို ငါးကျွန်းလို့ ခေါ်ကြတယ်။", en: "Because it's shaped like a fish, this island is called Fish Island.", answer: "形が魚に似ていることから、この島は魚島と呼ばれている。", highlight: "似ていることから", alternatives: ["魚のような形をしていることから、魚島と呼ばれている。"], hints: [{ ja: "似る", reading: "にる" }, { ja: "島", reading: "しま" }] },
      { id: "n3-g-koto-kara-s3", my: "ဘယ်သူမှ ဖုန်းမကိုင်တဲ့အတွက် ရုံးပိတ်တယ်လို့ ထင်လိုက်တယ်။", en: "Since nobody answered the phone, I assumed the office was closed.", answer: "誰も電話に出ないことから、事務所は休みだと思った。", highlight: "出ないことから", alternatives: ["電話に誰も出なかったことから、休みだと判断した。"], hints: [{ ja: "事務所", reading: "じむしょ" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D3 ---
  {
    id: "n3-g-ni-shitagatte", level: "N3", week: 6, day: 3,
    pattern: "〜に従って", formation: "N / V-る + に従って",
    meaningEn: "following ~ / as ~ (changes)", meaningMy: "~အတိုင်း လိုက်နာ၍ / ~လာသည်နှင့်အမျှ",
    explanationEn: "Two uses: acting according to rules or instructions (指示に従って), and one change bringing another, like 〜につれて (北へ行くに従って寒くなる).",
    explanationMy: "အသုံး နှစ်မျိုး ရှိပါတယ်။ စည်းကမ်း၊ ညွှန်ကြားချက်အတိုင်း လိုက်လုပ်တာ (指示に従って = ညွှန်ကြားချက်အတိုင်း)၊ နောက်တစ်မျိုးက 〜につれて လိုပဲ တစ်ခု ပြောင်းလာတာနဲ့အမျှ နောက်တစ်ခု ပြောင်းတာ (北へ行くに従って寒くなる = မြောက်ဘက် သွားလေ အေးလေ) ဖြစ်ပါတယ်။",
    questions: [
      { id: "n3-g-ni-shitagatte-q1", sentence: "係員の指示（　）、避難してください。", options: ["に従って", "に比べて", "にしては", "をはじめ"], answer: 0, full: "係員の指示に従って、避難してください。", translationEn: "Please evacuate, following the staff's instructions.", translationMy: "တာဝန်ရှိသူရဲ့ ညွှန်ကြားချက်အတိုင်း ဘေးလွတ်ရာကို ရွှေ့ပါ။" },
      { id: "n3-g-ni-shitagatte-q2", sentence: "北へ行く（　）、気温が下がる。", options: ["くせに", "に従って", "うえに", "わりに"], answer: 1, full: "北へ行くに従って、気温が下がる。", translationEn: "The further north you go, the lower the temperature.", translationMy: "မြောက်ဘက်ကို သွားလေ အပူချိန် ကျလေပဲ။" },
      { id: "n3-g-ni-shitagatte-q3", sentence: "地図（　）歩いたら、すぐ駅に着いた。", options: ["にしても", "にしては", "をはじめ", "に従って"], answer: 3, full: "地図に従って歩いたら、すぐ駅に着いた。", translationEn: "I followed the map and soon reached the station.", translationMy: "မြေပုံအတိုင်း လမ်းလျှောက်လိုက်တော့ ဘူတာကို မကြာခင် ရောက်တယ်။" },
    ],
    sakubun: [
      { id: "n3-g-ni-shitagatte-s1", my: "ဆေးရုံရဲ့ စည်းကမ်းကို လိုက်နာပါ။", en: "Please follow the hospital's rules.", answer: "病院の規則に従ってください。", highlight: "規則に従って", alternatives: ["病院のルールに従ってください。"], hints: [{ ja: "規則", reading: "きそく" }] },
      { id: "n3-g-ni-shitagatte-s2", my: "အသက်ကြီးလာတာနဲ့အမျှ မျက်စိ မှုန်လာတယ်။", en: "As I get older, my eyesight is getting worse.", answer: "年を取るに従って、目が悪くなってきた。", highlight: "年を取るに従って", alternatives: ["年をとるに従って、視力が落ちてきた。"], hints: [{ ja: "視力", reading: "しりょく" }] },
      { id: "n3-g-ni-shitagatte-s3", my: "ဆရာဝန်ရဲ့ အကြံပေးချက်အတိုင်း အရက် ဖြတ်လိုက်တယ်။", en: "Following the doctor's advice, I gave up alcohol.", answer: "医者のアドバイスに従って、お酒をやめた。", highlight: "アドバイスに従って", alternatives: ["医者の助言に従って、お酒をやめました。"], hints: [{ ja: "医者", reading: "いしゃ" }] },
    ],
  },
  {
    id: "n3-g-ta-totan", level: "N3", week: 6, day: 3,
    pattern: "〜たとたん", formation: "V-た + とたん（に）",
    meaningEn: "the moment ~; just as ~ (something sudden)", meaningMy: "~လိုက်သည်နှင့် ချက်ချင်း",
    explanationEn: "Right after one action, something unexpected happens immediately (家を出たとたん、雨が降り出した). Not used for your own planned next action.",
    explanationMy: "လုပ်ရပ်တစ်ခု ပြီးပြီးချင်း မထင်မှတ်တာ ချက်ချင်း ဖြစ်လာတာကို ပြပါတယ် (家を出たとたん = အိမ်က ထွက်လိုက်တာနဲ့)။ ကိုယ်တိုင် စီစဉ်ထားတဲ့ နောက်လုပ်ရပ်အတွက် မသုံးပါဘူး။",
    questions: [
      { id: "n3-g-ta-totan-q1", sentence: "家を出た（　）、雨が降り出した。", options: ["とたん", "うえに", "わりに", "くせに"], answer: 0, full: "家を出たとたん、雨が降り出した。", translationEn: "The moment I left the house, it started to rain.", translationMy: "အိမ်က ထွက်လိုက်တာနဲ့ မိုးရွာလာတယ်။" },
      { id: "n3-g-ta-totan-q2", sentence: "電気を（　）とたん、部屋が真っ暗になった。", options: ["消す", "消した", "消して", "消そう"], answer: 1, full: "電気を消したとたん、部屋が真っ暗になった。", translationEn: "The moment I switched off the light, the room went pitch black.", translationMy: "မီးပိတ်လိုက်တာနဲ့ အခန်းထဲ မှောင်မည်းသွားတယ်။" },
      { id: "n3-g-ta-totan-q3", sentence: "ベルが鳴った（　）、学生たちは教室を飛び出した。", options: ["ついでに", "うちに", "ばかりに", "とたんに"], answer: 3, full: "ベルが鳴ったとたんに、学生たちは教室を飛び出した。", translationEn: "The moment the bell rang, the students rushed out of the classroom.", translationMy: "ခေါင်းလောင်း မြည်တာနဲ့ ကျောင်းသားတွေ စာသင်ခန်းထဲက ပြေးထွက်သွားကြတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-ta-totan-s1", my: "ထိုင်ခုံပေါ် ထိုင်လိုက်တာနဲ့ အိပ်ပျော်သွားတယ်။", en: "The moment I sat down, I fell asleep.", answer: "いすに座ったとたん、寝てしまった。", highlight: "座ったとたん", alternatives: ["座ったとたんに眠ってしまった。"], hints: [{ ja: "座る", reading: "すわる" }] },
      { id: "n3-g-ta-totan-s2", my: "တံခါးဖွင့်လိုက်တာနဲ့ ကြောင်က ပြေးထွက်သွားတယ်။", en: "The moment I opened the door, the cat ran out.", answer: "ドアを開けたとたん、猫が飛び出した。", highlight: "開けたとたん", alternatives: ["ドアを開けたとたんに、猫が外へ走って行った。"], hints: [] },
      { id: "n3-g-ta-totan-s3", my: "သူ့နာမည် ကြားလိုက်တာနဲ့ သူမ မျက်နှာ နီသွားတယ်။", en: "The moment she heard his name, she blushed.", answer: "彼の名前を聞いたとたん、彼女は顔が赤くなった。", highlight: "聞いたとたん", alternatives: ["彼の名前を聞いたとたんに、彼女の顔が赤くなった。"], hints: [{ ja: "顔", reading: "かお" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D4 ---
  {
    id: "n3-g-muke", level: "N3", week: 6, day: 4,
    pattern: "〜向け", formation: "N + 向け（の N / に）",
    meaningEn: "aimed at ~; made for ~", meaningMy: "~အတွက် ရည်ရွယ်၍",
    explanationEn: "Says who something was made or designed for (子ども向けの本, 外国人向けに).",
    explanationMy: "တစ်ခုခုကို ဘယ်သူ့အတွက် ရည်ရွယ်ပြီး ပြုလုပ်ထားလဲ ဆိုတာကို ပြပါတယ် (子ども向けの本 = ကလေးတွေအတွက် ရည်ရွယ်တဲ့ စာအုပ်)။",
    questions: [
      { id: "n3-g-muke-q1", sentence: "これは、子ども（　）の本です。", options: ["向け", "だらけ", "気味", "っぽい"], answer: 0, full: "これは、子ども向けの本です。", translationEn: "This is a book for children.", translationMy: "ဒါက ကလေးတွေအတွက် ရည်ရွယ်တဲ့ စာအုပ်ပါ။" },
      { id: "n3-g-muke-q2", sentence: "外国人（　）に、やさしい日本語のニュースがある。", options: ["だらけ", "向け", "気味", "がち"], answer: 1, full: "外国人向けに、やさしい日本語のニュースがある。", translationEn: "There's news in easy Japanese aimed at foreigners.", translationMy: "နိုင်ငံခြားသားတွေအတွက် ရည်ရွယ်တဲ့ လွယ်ကူတဲ့ ဂျပန်ဘာသာ သတင်းတွေ ရှိတယ်။" },
      { id: "n3-g-muke-q3", sentence: "この会社は、若い女性（　）の服を作っている。", options: ["だらけ", "がち", "っぽい", "向け"], answer: 3, full: "この会社は、若い女性向けの服を作っている。", translationEn: "This company makes clothes for young women.", translationMy: "ဒီကုမ္ပဏီက အမျိုးသမီးငယ်တွေအတွက် အဝတ်အစား ချုပ်တယ်။" },
    ],
    sakubun: [
      { id: "n3-g-muke-s1", my: "ဒါက စတင်လေ့လာသူတွေအတွက် ရည်ရွယ်တဲ့ သင်တန်းပါ။", en: "This is a course aimed at beginners.", answer: "これは初心者向けの講座です。", highlight: "初心者向け", alternatives: ["これは初心者向けのクラスです。"], hints: [{ ja: "初心者", reading: "しょしんしゃ" }, { ja: "講座", reading: "こうざ" }] },
      { id: "n3-g-muke-s2", my: "သက်ကြီးရွယ်အိုတွေအတွက် ဖုန်းတွေက ခလုတ် ကြီးတယ်။", en: "Phones made for elderly people have big buttons.", answer: "高齢者向けの携帯は、ボタンが大きい。", highlight: "高齢者向け", alternatives: ["お年寄り向けのスマホはボタンが大きい。"], hints: [{ ja: "高齢者", reading: "こうれいしゃ" }] },
      { id: "n3-g-muke-s3", my: "ဒီဟိုတယ်က မိသားစုတွေအတွက် ရည်ရွယ်ထားတာပါ။", en: "This hotel is designed for families.", answer: "このホテルは家族向けだ。", highlight: "家族向け", alternatives: ["このホテルは家族向けに作られている。"], hints: [] },
    ],
  },
  {
    id: "n3-g-darake", level: "N3", week: 6, day: 4,
    pattern: "〜だらけ", formation: "N + だらけ",
    meaningEn: "full of ~; covered in ~ (negative)", meaningMy: "~များဖြင့် ပြည့်နေသော (မကောင်းသောဘက်)",
    explanationEn: "Something is covered with or full of something unpleasant (泥だらけ, 間違いだらけ).",
    explanationMy: "မနှစ်မြို့စရာ အရာတွေနဲ့ ပြည့်နေတာ၊ ပေကျံနေတာကို ပြပါတယ် (泥だらけ = ရွှံ့တွေ ပေနေတယ်၊ 間違いだらけ = အမှားတွေ ပြည့်နေတယ်)။",
    questions: [
      { id: "n3-g-darake-q1", sentence: "雨の中で遊んで、服が泥（　）になった。", options: ["だらけ", "向け", "気味", "がち"], answer: 0, full: "雨の中で遊んで、服が泥だらけになった。", translationEn: "I played in the rain and my clothes got covered in mud.", translationMy: "မိုးထဲ ကစားလို့ အဝတ်တွေ ရွှံ့တွေ ပေကုန်တယ်။" },
      { id: "n3-g-darake-q2", sentence: "この作文は、間違い（　）だ。", options: ["向け", "だらけ", "っぽい", "気味"], answer: 1, full: "この作文は、間違いだらけだ。", translationEn: "This essay is full of mistakes.", translationMy: "ဒီစာစီစာကုံးက အမှားတွေ ပြည့်နေတယ်။" },
      { id: "n3-g-darake-q3", sentence: "弟の部屋は、ごみ（　）で、足の踏み場もない。", options: ["向け", "気味", "がち", "だらけ"], answer: 3, full: "弟の部屋は、ごみだらけで、足の踏み場もない。", translationEn: "My little brother's room is so full of rubbish there's nowhere to step.", translationMy: "ညီလေးရဲ့ အခန်းက အမှိုက်တွေ ပြည့်နေလို့ ခြေချစရာ နေရာတောင် မရှိဘူး။" },
    ],
    sakubun: [
      { id: "n3-g-darake-s1", my: "ကားက အစင်းကြောင်းတွေ ပြည့်သွားတယ်။", en: "The car ended up covered in scratches.", answer: "車が傷だらけになってしまった。", highlight: "傷だらけ", alternatives: ["車は傷だらけだ。"], hints: [{ ja: "傷", reading: "きず" }] },
      { id: "n3-g-darake-s2", my: "ဒီနှစ်က ပြဿနာတွေ ပြည့်နေတဲ့ နှစ်ပဲ။", en: "This year has been full of problems.", answer: "今年は問題だらけの一年だった。", highlight: "問題だらけ", alternatives: ["今年は問題だらけだった。"], hints: [] },
      { id: "n3-g-darake-s3", my: "ချွေးတွေ ရွှဲနေလို့ ရေချိုးချင်တယ်။", en: "I'm covered in sweat, so I want a shower.", answer: "汗だらけなので、シャワーを浴びたい。", highlight: "汗だらけ", alternatives: ["汗だらけになったから、シャワーを浴びたい。"], hints: [{ ja: "汗", reading: "あせ" }, { ja: "浴びる", reading: "あびる" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D5 ---
  {
    id: "n3-g-gimi", level: "N3", week: 6, day: 5,
    pattern: "〜気味", formation: "V-ます stem / N + 気味",
    meaningEn: "a touch of ~; slightly ~ (bad)", meaningMy: "~ချင်ချင် ဖြစ်နေသော",
    explanationEn: "A slight tendency or sign of something, usually unwelcome (風邪気味, 疲れ気味).",
    explanationMy: "မကောင်းတဲ့ အရာတစ်ခုရဲ့ လက္ခဏာ နည်းနည်း ပေါ်နေတာကို ပြပါတယ် (風邪気味 = အအေးမိချင်ချင်၊ 疲れ気味 = ပင်ပန်းချင်ချင်)။",
    questions: [
      { id: "n3-g-gimi-q1", sentence: "今日は少し風邪（　）なので、早く帰ります。", options: ["気味", "だらけ", "向け", "とおり"], answer: 0, full: "今日は少し風邪気味なので、早く帰ります。", translationEn: "I have a bit of a cold today, so I'll go home early.", translationMy: "ဒီနေ့ နည်းနည်း အအေးမိချင်ချင် ဖြစ်နေလို့ စောစော ပြန်မယ်။" },
      { id: "n3-g-gimi-q2", sentence: "最近、太り（　）なので、ダイエットを始めた。", options: ["だらけ", "気味", "向け", "ほど"], answer: 1, full: "最近、太り気味なので、ダイエットを始めた。", translationEn: "I've been putting on a bit of weight lately, so I started a diet.", translationMy: "အခုတလော နည်းနည်း ဝလာချင်ချင် ဖြစ်နေလို့ ဝိတ်ချ စလုပ်တယ်။" },
      { id: "n3-g-gimi-q3", sentence: "忙しくて、最近は寝不足（　）だ。", options: ["だらけ", "向け", "とおり", "気味"], answer: 3, full: "忙しくて、最近は寝不足気味だ。", translationEn: "I've been busy and a little short of sleep lately.", translationMy: "အလုပ်များလို့ အခုတလော အိပ်ရေး မဝချင်ချင် ဖြစ်နေတယ်။" },
    ],
    sakubun: [
      { id: "n3-g-gimi-s1", my: "အခုတလော နည်းနည်း ပင်ပန်းချင်ချင် ဖြစ်နေတယ်။", en: "I've been feeling a bit tired lately.", answer: "最近、少し疲れ気味だ。", highlight: "疲れ気味", alternatives: ["このごろ、ちょっと疲れ気味です。"], hints: [] },
      { id: "n3-g-gimi-s2", my: "ရထားက နည်းနည်း နောက်ကျချင်ချင် ဖြစ်နေတယ်။", en: "The train is running a little late.", answer: "電車が少し遅れ気味だ。", highlight: "遅れ気味", alternatives: ["電車がやや遅れ気味です。"], hints: [{ ja: "遅れる", reading: "おくれる" }] },
      { id: "n3-g-gimi-s3", my: "အလုပ်အသစ်မှာ နည်းနည်း စိတ်ဖိစီးချင်ချင် ဖြစ်နေတယ်။", en: "I'm feeling a bit stressed at my new job.", answer: "新しい仕事で、少しストレス気味だ。", highlight: "ストレス気味", alternatives: ["新しい職場で、ちょっとストレス気味です。"], hints: [] },
    ],
  },
  {
    id: "n3-g-kawari-ni", level: "N3", week: 6, day: 5,
    pattern: "〜かわりに", formation: "Plain form / N の + かわりに",
    meaningEn: "instead of ~ / in exchange for ~", meaningMy: "~အစား / ~အတွက် အပြန်အလှန်အဖြစ်",
    explanationEn: "Two uses: doing one thing in place of another or of someone (母のかわりに), and giving something in return (教えてもらうかわりに料理を作る).",
    explanationMy: "အသုံး နှစ်မျိုး ရှိပါတယ်။ တစ်ခု (သို့) တစ်ယောက်ရဲ့ နေရာမှာ အစားထိုး လုပ်တာ (母のかわりに = အမေ့အစား)၊ နောက်တစ်မျိုးက အပြန်အလှန် ပေးတာ (教えてもらうかわりに = သင်ပေးတဲ့အတွက် အပြန်အလှန်အဖြစ်) ဖြစ်ပါတယ်။",
    questions: [
      { id: "n3-g-kawari-ni-q1", sentence: "今日は、母の（　）私が料理を作った。", options: ["かわりに", "ついでに", "わりに", "うえに"], answer: 0, full: "今日は、母のかわりに私が料理を作った。", translationEn: "Today I cooked instead of my mother.", translationMy: "ဒီနေ့ အမေ့အစား ကျွန်တော် ချက်ခဲ့တယ်။" },
      { id: "n3-g-kawari-ni-q2", sentence: "日本語を教えてもらう（　）、英語を教えている。", options: ["わりに", "かわりに", "うえに", "くせに"], answer: 1, full: "日本語を教えてもらうかわりに、英語を教えている。", translationEn: "In exchange for Japanese lessons, I teach English.", translationMy: "ဂျပန်စာ သင်ပေးတဲ့အတွက် အပြန်အလှန်အဖြစ် အင်္ဂလိပ်စာ သင်ပေးတယ်။" },
      { id: "n3-g-kawari-ni-q3", sentence: "外食する（　）、家で弁当を作ることにした。", options: ["うえに", "わりに", "ついでに", "かわりに"], answer: 3, full: "外食するかわりに、家で弁当を作ることにした。", translationEn: "Instead of eating out, I decided to make a packed lunch at home.", translationMy: "အပြင်မှာ စားမယ့်အစား အိမ်မှာ ထမင်းဘူး ထည့်ဖို့ ဆုံးဖြတ်လိုက်တယ်။" },
    ],
    sakubun: [
      { id: "n3-g-kawari-ni-s1", my: "ဌာနမှူးအစား ကျွန်တော် အစည်းအဝေး တက်ခဲ့တယ်။", en: "I attended the meeting instead of the section chief.", answer: "課長のかわりに、私が会議に出た。", highlight: "課長のかわりに", alternatives: ["課長のかわりに会議に出席した。"], hints: [{ ja: "課長", reading: "かちょう" }] },
      { id: "n3-g-kawari-ni-s2", my: "ကားနဲ့ သွားမယ့်အစား စက်ဘီးနဲ့ သွားခဲ့တယ်။", en: "Instead of going by car, I went by bike.", answer: "車で行くかわりに、自転車で行った。", highlight: "行くかわりに", alternatives: ["車のかわりに、自転車で行った。"], hints: [{ ja: "自転車", reading: "じてんしゃ" }] },
      { id: "n3-g-kawari-ni-s3", my: "ငါ ညစာ ချက်ပေးမယ်၊ အပြန်အလှန်အဖြစ် မင်း ပန်းကန် ဆေးပေး။", en: "I'll cook dinner—in return, you wash the dishes.", answer: "私が晩ご飯を作るかわりに、あなたは皿を洗って。", highlight: "作るかわりに", alternatives: ["夕食を作るかわりに、皿洗いをお願い。"], hints: [{ ja: "皿", reading: "さら" }] },
    ],
  },
  // ------------------------------------------------------------ W6 D6 ---
  {
    id: "n3-g-ba-yokatta", level: "N3", week: 6, day: 6,
    pattern: "〜ばよかった／〜なければよかった", formation: "V-ば + よかった / V-なければ + よかった",
    meaningEn: "I should have ~ / I shouldn't have ~ (regret)", meaningMy: "~ခဲ့လျှင် ကောင်းမည် / မ~ခဲ့လျှင် ကောင်းမည် (နောင်တ)",
    explanationEn: "Regret about the past. V-ば + よかった: I wish I had done it (早く出ればよかった). V-なければ + よかった: I wish I hadn't (言わなければよかった).",
    explanationMy: "အတိတ်က ကိစ္စကို နောင်တရတာပါ။ V-ば + よかった ဆိုရင် လုပ်ခဲ့ရင် ကောင်းမှာ (早く出ればよかった = စောစော ထွက်ခဲ့ရင် ကောင်းမှာ)၊ V-なければ + よかった ဆိုရင် မလုပ်ခဲ့ရင် ကောင်းမှာ (言わなければよかった = မပြောခဲ့ရင် ကောင်းမှာ) ဖြစ်ပါတယ်။",
    questions: [
      { id: "n3-g-ba-yokatta-q1", sentence: "もっと早く家を（　）よかった。", options: ["出れば", "出る", "出よう", "出ず"], answer: 0, full: "もっと早く家を出ればよかった。", translationEn: "I should have left home earlier.", translationMy: "အိမ်က စောစော ထွက်ခဲ့ရင် ကောင်းမှာ။" },
      { id: "n3-g-ba-yokatta-q2", sentence: "あんなことを言って、彼女を怒らせてしまった。（　）よかった。", options: ["言えば", "言わなければ", "言おう", "言う"], answer: 1, full: "あんなことを言って、彼女を怒らせてしまった。言わなければよかった。", translationEn: "I said that and made her angry. I shouldn't have said it.", translationMy: "အဲဒီလို ပြောမိလို့ သူမ စိတ်ဆိုးသွားတယ်။ မပြောခဲ့ရင် ကောင်းမှာ။" },
      { id: "n3-g-ba-yokatta-q3", sentence: "傘を（　）よかった。雨が降ってきた。", options: ["持ってくる", "持ってこよう", "持ってきて", "持ってくれば"], answer: 3, full: "傘を持ってくればよかった。雨が降ってきた。", translationEn: "I should have brought an umbrella. It's started to rain.", translationMy: "ထီး ယူလာခဲ့ရင် ကောင်းမှာ။ မိုးရွာလာပြီ။" },
    ],
    sakubun: [
      { id: "n3-g-ba-yokatta-s1", my: "စာများများ ကျက်ခဲ့ရင် ကောင်းမှာ။", en: "I should have studied more.", answer: "もっと勉強すればよかった。", highlight: "勉強すればよかった", alternatives: ["もっとしっかり勉強しておけばよかった。"], hints: [] },
      { id: "n3-g-ba-yokatta-s2", my: "ဒီလောက် အများကြီး မစားခဲ့ရင် ကောင်းမှာ။", en: "I shouldn't have eaten so much.", answer: "あんなにたくさん食べなければよかった。", highlight: "食べなければよかった", alternatives: ["こんなに食べなければよかった。"], hints: [] },
      { id: "n3-g-ba-yokatta-s3", my: "ဈေးပေါတုန်းက ဝယ်ခဲ့ရင် ကောင်းမှာ။", en: "I should have bought it when it was cheap.", answer: "安い時に買えばよかった。", highlight: "買えばよかった", alternatives: ["安かった時に買っておけばよかった。"], hints: [] },
    ],
  },
  {
    id: "n3-g-you-ga-nai", level: "N3", week: 6, day: 6,
    pattern: "〜ようがない", formation: "V-ます stem + ようがない",
    meaningEn: "there's no way to ~", meaningMy: "~ရန် နည်းလမ်း မရှိပါ",
    explanationEn: "You want to do something, but there is no method or means at all (連絡のしようがない, 直しようがない).",
    explanationMy: "လုပ်ချင်ပေမဲ့ လုပ်ဖို့ နည်းလမ်း လုံးဝ မရှိတာကို ပြပါတယ် (直しようがない = ပြင်ဖို့ နည်းလမ်း မရှိဘူး)။",
    questions: [
      { id: "n3-g-you-ga-nai-q1", sentence: "連絡先がわからないので、連絡のし（　）。", options: ["ようがない", "ことはない", "はずがない", "わけがない"], answer: 0, full: "連絡先がわからないので、連絡のしようがない。", translationEn: "I don't have her contact details, so there's no way to get in touch.", translationMy: "ဆက်သွယ်ရမယ့် လိပ်စာ မသိလို့ ဆက်သွယ်ဖို့ နည်းလမ်း မရှိဘူး။" },
      { id: "n3-g-you-ga-nai-q2", sentence: "こんなに壊れていたら、（　）ようがない。", options: ["直す", "直し", "直して", "直さ"], answer: 1, full: "こんなに壊れていたら、直しようがない。", translationEn: "If it's this badly broken, there's no way to fix it.", translationMy: "ဒီလောက် ပျက်နေရင် ပြင်ဖို့ နည်းလမ်း မရှိဘူး။" },
      { id: "n3-g-you-ga-nai-q3", sentence: "あまりに美しくて、言葉では表現し（　）。", options: ["しかない", "に限る", "ばかりだ", "ようがない"], answer: 3, full: "あまりに美しくて、言葉では表現しようがない。", translationEn: "It's so beautiful there's no way to describe it in words.", translationMy: "အရမ်း လှလွန်းလို့ စကားနဲ့ ဖော်ပြဖို့ နည်းလမ်း မရှိဘူး။" },
    ],
    sakubun: [
      { id: "n3-g-you-ga-nai-s1", my: "အဖြေကို မသိလို့ ဖြေဖို့ နည်းလမ်း မရှိဘူး။", en: "I don't know the answer, so there's no way for me to reply.", answer: "答えを知らないので、答えようがない。", highlight: "答えようがない", alternatives: ["答えがわからないから、答えようがない。"], hints: [] },
      { id: "n3-g-you-ga-nai-s2", my: "လမ်းပိတ်နေလို့ ရှေ့ဆက်သွားဖို့ နည်းလမ်း မရှိဘူး။", en: "The road is blocked, so there's no way to go on.", answer: "道がふさがっていて、先に進みようがない。", highlight: "進みようがない", alternatives: ["道が通れないので、進みようがない。"], hints: [{ ja: "ふさがる", reading: "ふさがる" }, { ja: "進む", reading: "すすむ" }] },
      { id: "n3-g-you-ga-nai-s3", my: "ပါဝင်ပစ္စည်း မရှိရင် ချက်ဖို့ နည်းလမ်း မရှိဘူး။", en: "Without ingredients, there's no way to cook it.", answer: "材料がなければ、作りようがない。", highlight: "作りようがない", alternatives: ["材料がないから、料理の作りようがない。"], hints: [{ ja: "材料", reading: "ざいりょう" }] },
    ],
  },
];
