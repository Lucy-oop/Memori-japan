// N3 "Don't confuse with…" notes (မရောထွေးပါစေနဲ့). Selective: only pairs
// learners really mix up. Each note shows on every deck item it names.
// Burmese is spoken style and a draft pending native-speaker review.

import type { Confusable } from "../types";

const g = (id: string) => ({ kind: "grammar" as const, id: `n3-g-${id}` });
const v = (id: string) => ({ kind: "goi" as const, id: `n3-v-${id}` });
const k = (id: string) => ({ kind: "kanji" as const, id: `n3-k-${id}` });

export const N3_CONFUSABLES: Confusable[] = [
  // ------------------------------------------------------------ Grammar ---
  {
    id: "n3-c-uchini-saichuu-aida",
    items: [g("uchi-ni"), g("saichuu-ni"), { text: "〜間に", reading: "あいだに", meaningMy: "~အတောအတွင်း", meaningEn: "at some point during ~" }],
    noteEn: "うちに: do it before the situation changes (若いうちに). 最中に: something interrupts right in the middle of an action (会議の最中に電話が鳴った). 間に: something happens at some point within a time span (留守の間に泥棒が入った).",
    noteMy: "うちに — အခြေအနေ မပြောင်းခင် လုပ်ထားတာ (若いうちに = ငယ်တုန်း)။ 最中に — တစ်ခုခု လုပ်နေတုန်း အလယ်မှာ ရုတ်တရက် ဝင်ဖြစ်တာ (会議の最中に電話が鳴った)။ 間に — အချိန်ကာလ တစ်ခုအတွင်း တစ်ချိန်ချိန်မှာ ဖြစ်တာ (留守の間に泥棒が入った)။",
  },
  {
    id: "n3-c-youni-tameni",
    items: [g("you-ni"), { text: "〜ために", reading: "ために", meaningMy: "~ဖို့အတွက်", meaningEn: "in order to ~ (a deliberate goal)" }],
    noteEn: "ように goes with results you can't directly control — potential forms, ない-forms, なる (聞こえるように). ために goes with a deliberate action you choose (留学するために貯金する).",
    noteMy: "ように ကို ကိုယ်တိုင် တိုက်ရိုက် မထိန်းနိုင်တဲ့ ရလဒ်နဲ့ သုံးတယ် — ～られる၊ ～ない၊ なる ပုံစံတွေ (聞こえるように)။ ために ကိုတော့ ကိုယ်တိုင် ရည်ရွယ်ပြီး လုပ်တဲ့ အလုပ်နဲ့ သုံးတယ် (留学するために貯金する)။",
  },
  {
    id: "n3-c-kotonisuru-kotoninaru",
    items: [g("koto-ni-suru"), g("koto-ni-naru")],
    noteEn: "ことにする: I decided it myself. ことになる: it was decided for me — by the company, the rules, or how things turned out.",
    noteMy: "ことにする — ကိုယ်တိုင် ဆုံးဖြတ်တာ။ ことになる — ကုမ္ပဏီ၊ စည်းကမ်း ဒါမှမဟုတ် အခြေအနေကြောင့် ဆုံးဖြတ်ပြီးသား ဖြစ်သွားတာ (ကိုယ့်ဆန္ဒ မဟုတ်ဘူး)။",
  },
  {
    id: "n3-c-younisuru-youninaru",
    items: [g("you-ni-suru"), g("you-ni-naru")],
    noteEn: "ようにする: you make an effort to do it (毎朝歩くようにしている). ようになる: a change happens — you come to be able to, or start doing it (泳げるようになった).",
    noteMy: "ようにする — ကိုယ်တိုင် ကြိုးစားပြီး လုပ်တာ (毎朝歩くようにしている)။ ようになる — ပြောင်းလဲမှု ဖြစ်လာတာ၊ လုပ်နိုင်လာတာ ဒါမှမဟုတ် လုပ်လာတာ (泳げるようになった)။",
  },
  {
    id: "n3-c-wake-trio",
    items: [g("wake-da"), g("wake-dewa-nai"), g("wake-ni-wa-ikanai")],
    noteEn: "わけだ: 'no wonder / that means' — a conclusion. わけではない: 'it's not that…' — softens a statement. わけにはいかない: you could, but duty or circumstances say you can't.",
    noteMy: "わけだ — 'ဒါကြောင့်ကိုး' ဆိုပြီး ကောက်ချက်ချတာ။ わけではない — 'အဲဒီလိုတော့ မဟုတ်ပါဘူး' ဆိုပြီး လျှော့ပြောတာ။ わけにはいかない — လုပ်လို့ရပေမဲ့ တာဝန် ဒါမှမဟုတ် အခြေအနေကြောင့် လုပ်လို့ မဖြစ်ဘူး။",
  },
  {
    id: "n3-c-kotowanai-naikotowanai",
    items: [g("koto-wa-nai"), g("nai-koto-wa-nai")],
    noteEn: "ことはない: there's no need to (急ぐことはない). ないことはない: a double negative — 'it's not that I can't', so it's possible, if a little reluctant (食べられないことはない).",
    noteMy: "ことはない — ~ဖို့ မလိုပါဘူး (急ぐことはない = လောဖို့ မလိုဘူး)။ ないことはない — အငြင်း နှစ်ထပ်၊ 'မလုပ်နိုင်တာတော့ မဟုတ်ဘူး' — လုပ်နိုင်ပေမဲ့ သိပ် စိတ်မပါဘူး (食べられないことはない)။",
  },
  {
    id: "n3-c-tabakari-tatokoro",
    items: [g("ta-bakari"), g("tokoro-da")],
    noteEn: "たところ: literally just now, a moment ago. たばかり: it feels recent to the speaker — it can be weeks ago (先月買ったばかり).",
    noteMy: "たところ — ခုလေးတင်၊ အခုပဲ ပြီးသွားတာ။ たばかり — ပြောသူအတွက် မကြာသေးဘူးလို့ ခံစားရတာ၊ တစ်လလောက် ကြာပြီလည်း သုံးလို့ရတယ် (先月買ったばかり)။",
  },
  {
    id: "n3-c-okage-sei",
    items: [g("okage-de"), g("sei-de")],
    noteEn: "おかげで: the result is good — thanks to. せいで: the result is bad — blame. Same grammar, opposite feeling.",
    noteMy: "おかげで — ရလဒ် ကောင်းတယ်၊ ကျေးဇူးတင်တဲ့ သဘော။ せいで — ရလဒ် ဆိုးတယ်၊ အပြစ်တင်တဲ့ သဘော။ ပုံစံ တူပေမဲ့ ခံစားချက် ဆန့်ကျင်ဘက်ပါ။",
  },
  {
    id: "n3-c-nitotte-nitaishite",
    items: [g("ni-totte"), g("ni-taishite")],
    noteEn: "にとって: from someone's point of view, usually followed by a judgement (私にとって大切だ). に対して: an action or attitude aimed at someone or something (先生に対して失礼だ).",
    noteMy: "にとって — တစ်ယောက်ယောက်ရဲ့ ရှုထောင့်ကနေ ကြည့်ရင် (私にとって大切だ = ကျွန်တော့်အတွက် အရေးကြီးတယ်)။ に対して — တစ်ယောက်ယောက် ဒါမှမဟုတ် တစ်ခုခုကို ဦးတည်တဲ့ အပြုအမူ၊ သဘောထား (先生に対して失礼だ = ဆရာ့အပေါ် ရိုင်းတယ်)။",
  },
  {
    id: "n3-c-hazu-wake",
    items: [g("hazu-da"), g("hazu-ga-nai"), { text: "〜わけがない", reading: "わけがない", meaningMy: "~စရာ လုံးဝ အကြောင်းမရှိ", meaningEn: "no way ~; it makes no sense that ~" }],
    noteEn: "はずだ: 'should be' — expected from the facts. はずがない: 'can't be' — a calm, logical conclusion that the facts rule it out. わけがない: 'no way!' — stronger and more emotional; to the speaker it makes zero sense.",
    noteMy: "はずだ — အချက်အလက်အရ ~ဖြစ်သင့်တယ်။ はずがない — အချက်အလက်ကို ကြည့်ပြီး 'ဖြစ်နိုင်စရာ မရှိဘူး' လို့ ယုတ္တိနဲ့ တည်တည်ငြိမ်ငြိမ် ကောက်ချက်ချတာ။ わけがない — 'ဘယ်လိုမှ မဖြစ်နိုင်ဘူး' — ပိုပြင်းပြီး ခံစားချက် ပါတယ်၊ ပြောသူအတွက် လုံးဝ အဓိပ္ပာယ်မရှိတဲ့ သဘော။",
  },
  {
    id: "n3-c-ppoi-rashii",
    items: [g("ppoi"), g("rashii")],
    noteEn: "っぽい: looks like it, but isn't really (子どもっぽい大人 — a childish adult). らしい: a true, typical example (子どもらしい子ども — a child being a child).",
    noteMy: "っぽい — ~နဲ့ တူတယ်၊ ဒါပေမဲ့ တကယ် မဟုတ်ဘူး (子どもっぽい大人 = ကလေးဆန်တဲ့ လူကြီး)။ らしい — တကယ့် ~ပီပီ (子どもらしい子ども = ကလေးပီသတဲ့ ကလေး)။",
  },
  {
    id: "n3-c-gachi-gimi",
    items: [g("gachi"), g("gimi")],
    noteEn: "がち: it tends to happen often — a habit (忘れがち). 気味: you feel slightly that way right now (風邪気味 — a touch of a cold).",
    noteMy: "がち — မကြာခဏ ဖြစ်တတ်တယ်၊ အကျင့်လို (忘れがち = မေ့တတ်တယ်)။ 気味 — အခု နည်းနည်း ~သလို ခံစားရတယ် (風邪気味 = အအေးမိချင်သလို)။",
  },
  {
    id: "n3-c-change-trio",
    items: [g("ni-tsurete"), g("to-tomo-ni"), g("ni-shitagatte")],
    noteEn: "All three can mean 'as X changes, Y changes'. につれて is the everyday one, only for gradual change. とともに is more formal and can also mean 'together with'. に従って can also mean 'following (rules, instructions)'.",
    noteMy: "သုံးခုလုံး 'X ပြောင်းလာတာနဲ့အမျှ Y ပြောင်းတယ်' လို့ သုံးနိုင်တယ်။ につれて က နေ့စဉ်သုံး၊ တဖြည်းဖြည်း ပြောင်းတာအတွက်ပဲ။ とともに က ပိုတရားဝင်ပြီး '~နဲ့အတူ' အဓိပ္ပာယ်လည်း ရှိတယ်။ に従って က '(စည်းကမ်း၊ ညွှန်ကြားချက်) အတိုင်း' အဓိပ္ပာယ်လည်း ရှိတယ်။",
  },
  {
    id: "n3-c-warini-nishitewa",
    items: [g("wari-ni"), g("ni-shite-wa")],
    noteEn: "わりに: compared with a quality or amount (値段のわりに — for the price). にしては: compared with what someone or something is (初めてにしては — for a first try), usually about one specific case.",
    noteMy: "わりに — အရည်အသွေး၊ ပမာဏနဲ့ နှိုင်းယှဉ်တာ (値段のわりに = ဈေးနှုန်းနဲ့စာရင်)။ にしては — အဲဒီလူ၊ အရာ ဖြစ်တာနဲ့ နှိုင်းယှဉ်တာ (初めてにしては = ပထမဆုံးအကြိမ်ဆိုတာနဲ့စာရင်)၊ များသောအားဖြင့် ကိစ္စ တစ်ခုတည်းအတွက်။",
  },
  {
    id: "n3-c-mama-ppanashi",
    items: [g("mama"), g("ppanashi")],
    noteEn: "まま: a state stays unchanged (靴を履いたまま — with shoes on). っぱなし: something is left that way when it shouldn't be, often carelessly (水を出しっぱなし — leaving the tap running).",
    noteMy: "まま — အခြေအနေ မပြောင်းဘဲ ဒီအတိုင်း ရှိနေတာ (靴を履いたまま = ဖိနပ်စီးလျက်နဲ့)။ っぱなし — မလုပ်သင့်ဘဲ ဒီအတိုင်း ပစ်ထားတာ၊ များသောအားဖြင့် ပေါ့ဆတဲ့ သဘော (水を出しっぱなし = ရေကို ဖွင့်ထားခဲ့တာ)။",
  },
  {
    id: "n3-c-karakoso-karatoitte",
    items: [g("kara-koso"), g("kara-to-itte")],
    noteEn: "からこそ: 'precisely because' — the reason really counts (心配だからこそ言う). からといって: 'just because… doesn't mean' — the reason isn't enough, and a negative ending follows.",
    noteMy: "からこそ — '~လို့ပဲ' — အကြောင်းပြချက်ကို အလေးပေးတာ (心配だからこそ言う = စိုးရိမ်လို့ပဲ ပြောတာ)။ からといって — '~လို့ ~ဆိုတာ မဟုတ်ဘူး' — အကြောင်းပြချက် မလုံလောက်ဘူး၊ နောက်မှာ အငြင်းပုံစံ လိုက်တယ်။",
  },

  // ------------------------------------------------------- Kanji / Goi ---
  {
    id: "n3-c-kansou",
    items: [v("kansou"), v("kansou-impression")],
    noteEn: "Same sound, かんそう. 乾燥 (乾 = dry) is dryness; 感想 (感 = feel, 想 = think) is your impressions — 'What did you think?' = 感想は？",
    noteMy: "အသံ တူတယ် — かんそう။ 乾燥 (乾 = ခြောက်) က ခြောက်သွေ့ခြင်း၊ 感想 (感 = ခံစား၊ 想 = တွေး) က ခံစားချက်၊ အမြင်။ 'ဘယ်လိုထင်လဲ' = 感想は？",
  },
  {
    id: "n3-c-ken-trio",
    items: [k("kiken"), k("shiken"), v("keiken"), { text: "検索", reading: "けんさく", meaningMy: "ရှာဖွေခြင်း", meaningEn: "search" }],
    noteEn: "険・験・検 share the same right side. 険 (阝, a hill) = steep, danger: 危険. 験 (馬, a horse) = test, experience: 試験・経験. 検 (木, wood) = examine, search: 検索.",
    noteMy: "険・験・検 ညာဘက်ခြမ်း တူတယ်။ 険 (阝 = တောင်ကုန်း) = မတ်စောက်၊ အန္တရာယ် — 危険။ 験 (馬 = မြင်း) = စမ်းသပ်၊ အတွေ့အကြုံ — 試験・経験။ 検 (木 = သစ်ပင်) = စစ်ဆေး၊ ရှာဖွေ — 検索။",
  },
  {
    id: "n3-c-chuu-trio",
    items: [v("chuusha"), k("chuushajou"), { text: "注意", reading: "ちゅうい", meaningMy: "သတိပြုခြင်း", meaningEn: "caution" }, { text: "住所", reading: "じゅうしょ", meaningMy: "နေရပ်လိပ်စာ", meaningEn: "address" }],
    noteEn: "駐・注・住 all contain 主. 駐 (馬) = stop and stay: 駐車. 注 (氵, water) = pour, pay attention: 注意・注文. 住 (亻, person) = live: 住所.",
    noteMy: "駐・注・住 မှာ 主 ပါတယ်။ 駐 (馬) = ရပ်နားထားတာ — 駐車။ 注 (氵 = ရေ) = လောင်းထည့်၊ အာရုံစိုက် — 注意・注文။ 住 (亻 = လူ) = နေထိုင် — 住所။",
  },
  {
    id: "n3-c-seki",
    items: [v("seiseki"), { text: "面積", reading: "めんせき", meaningMy: "အကျယ်အဝန်း", meaningEn: "area (size)" }],
    noteEn: "績 has 糸 (thread) — results you've built up: 成績. 積 has 禾 (grain) — piling up, size: 面積・積もる.",
    noteMy: "績 မှာ 糸 (ချည်) ပါတယ် — စုဆောင်းရလာတဲ့ ရလဒ် — 成績။ 積 မှာ 禾 (ကောက်ပဲ) ပါတယ် — ပုံလာတာ၊ အကျယ်အဝန်း — 面積・積もる။",
  },
  {
    id: "n3-c-ryou",
    items: [v("chiryou"), v("douryou")],
    noteEn: "Same sound, りょう. 療 has 疒 (sickness) — treatment: 治療. 僚 has 亻 (person) — a colleague: 同僚.",
    noteMy: "အသံ りょう တူတယ်။ 療 မှာ 疒 (ရောဂါ) ပါတယ် — ကုသမှု — 治療။ 僚 မှာ 亻 (လူ) ပါတယ် — လုပ်ဖော်ကိုင်ဖက် — 同僚။",
  },
  {
    id: "n3-c-motsu-matsu",
    items: [v("mochikaeri"), v("omatase-shimashita")],
    noteEn: "持 has 扌 (hand) — hold, carry: 持ち帰り. 待 has 彳 (going) — wait: お待たせしました.",
    noteMy: "持 မှာ 扌 (လက်) ပါတယ် — ကိုင်၊ ယူ — 持ち帰り။ 待 မှာ 彳 (သွားလာ) ပါတယ် — စောင့် — お待たせしました။",
  },
  {
    id: "n3-c-man",
    items: [v("manseki"), k("manseki"), v("man-in"), v("manshitsu")],
    noteEn: "All mean 'full', but count different things. 満席: every seat is taken (restaurant, theatre). 満員: packed with people (train, lift). 満室: every room is booked (hotel).",
    noteMy: "သုံးခုလုံး 'ပြည့်' ပါ၊ ဒါပေမဲ့ ရေတွက်တာ မတူဘူး။ 満席 — ထိုင်ခုံ အားလုံး ပြည့် (စားသောက်ဆိုင်၊ ပြဇာတ်ရုံ)။ 満員 — လူ ကျပ်ညပ် (ရထား၊ ဓာတ်လှေကား)။ 満室 — အခန်း အားလုံး ပြည့် (ဟိုတယ်)။",
  },
  {
    id: "n3-c-address",
    items: [{ text: "住所", reading: "じゅうしょ", meaningMy: "နေရပ်လိပ်စာ", meaningEn: "address (where someone lives)" }, v("atesaki")],
    noteEn: "Both are 'address'. 住所 is where someone lives (forms, ID cards). 宛先 is who and where a letter, parcel or email is going to.",
    noteMy: "နှစ်ခုလုံး 'လိပ်စာ' ပါ။ 住所 — တစ်ယောက်ယောက် နေထိုင်တဲ့နေရာ (ဖောင်၊ မှတ်ပုံတင်)။ 宛先 — စာ၊ ပါဆယ်၊ အီးမေးလ် ပို့မယ့် လက်ခံသူနဲ့ နေရာ။",
  },
  {
    id: "n3-c-chuushi-enki",
    items: [v("chuushi"), v("enki")],
    noteEn: "中止: called off — it won't happen. 延期: put off — it will happen later.",
    noteMy: "中止 — ဖျက်သိမ်းလိုက်ပြီ၊ မလုပ်တော့ဘူး။ 延期 — ရွှေ့ဆိုင်းလိုက်တာ၊ နောက်မှ လုပ်မယ်။",
  },
  {
    id: "n3-c-arrive",
    items: [v("touchaku"), v("todoku")],
    noteEn: "到着 is for people and vehicles arriving (飛行機が到着する). 届く is for things being delivered or reaching someone (荷物が届く).",
    noteMy: "到着 — လူ၊ ယာဉ် ရောက်ရှိတာ (飛行機が到着する)။ 届く — ပစ္စည်း၊ စာ ရောက်လာတာ (荷物が届く)။",
  },
];
