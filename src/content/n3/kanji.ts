import type { KanjiCard, KanjiPart } from "../types";

// N3 Kanji compounds, weeks 1–6. Original selection organised by daily theme.
// Burmese is a draft pending native-speaker review.

const P = (char: string, meaningEn: string, meaningMy: string, on: string[], kun: string[] = []): KanjiPart => ({
  char,
  meaningEn,
  meaningMy,
  on,
  kun,
});

// Shared character entries (same data wherever the character appears).
const K = {
  車: P("車", "car, vehicle", "ကား၊ ယာဉ်", ["シャ"], ["くるま"]),
  場: P("場", "place", "နေရာ", ["ジョウ"], ["ば"]),
  禁: P("禁", "prohibit", "တားမြစ်သည်", ["キン"]),
  口: P("口", "mouth, opening", "ပါးစပ်၊ အပေါက်", ["コウ", "ク"], ["くち"]),
  中: P("中", "middle, during", "အလယ်၊ အတွင်း", ["チュウ"], ["なか"]),
  入: P("入", "enter", "ဝင်သည်", ["ニュウ"], ["い・る", "はい・る"]),
  込: P("込", "go into, include", "ထည့်သွင်းသည်", [], ["こ・む", "こ・める"]),
  注: P("注", "pour, pay attention", "လောင်းထည့်သည်၊ အာရုံစိုက်သည်", ["チュウ"], ["そそ・ぐ"]),
  定: P("定", "fix, decide", "သတ်မှတ်သည်", ["テイ", "ジョウ"], ["さだ・める"]),
  席: P("席", "seat", "ထိုင်ခုံ", ["セキ"]),
  予: P("予", "in advance", "ကြိုတင်", ["ヨ"]),
  会: P("会", "meet", "တွေ့ဆုံသည်", ["カイ", "エ"], ["あ・う"]),
  料: P("料", "fee, material", "အခကြေးငွေ၊ ပစ္စည်း", ["リョウ"]),
  業: P("業", "business, work", "လုပ်ငန်း", ["ギョウ", "ゴウ"], ["わざ"]),
};

export const N3_KANJI: KanjiCard[] = [
  // Week 1 · Day 1 — street signs & rules
  {
    id: "n3-k-chuushajou", level: "N3", week: 1, day: 1,
    compound: "駐車場", reading: "ちゅうしゃじょう",
    meaningEn: "parking lot", meaningMy: "ကားရပ်နားရန်နေရာ",
    parts: [P("駐", "stay, stop", "ရပ်နားသည်", ["チュウ"]), K.車, K.場],
  },
  {
    id: "n3-k-kin-en", level: "N3", week: 1, day: 1,
    compound: "禁煙", reading: "きんえん",
    meaningEn: "no smoking", meaningMy: "ဆေးလိပ်မသောက်ရ",
    parts: [K.禁, P("煙", "smoke", "မီးခိုး", ["エン"], ["けむり", "けむ・い"])],
  },
  {
    id: "n3-k-hodou", level: "N3", week: 1, day: 1,
    compound: "歩道", reading: "ほどう",
    meaningEn: "sidewalk", meaningMy: "လူသွားလမ်း",
    parts: [
      P("歩", "walk", "လမ်းလျှောက်သည်", ["ホ", "ブ"], ["ある・く", "あゆ・む"]),
      P("道", "road, way", "လမ်း", ["ドウ"], ["みち"]),
    ],
  },
  {
    id: "n3-k-oudan", level: "N3", week: 1, day: 1,
    compound: "横断", reading: "おうだん",
    meaningEn: "crossing (a road)", meaningMy: "လမ်းဖြတ်ကူးခြင်း",
    parts: [
      P("横", "side, across", "ဘေး၊ ကန့်လန့်", ["オウ"], ["よこ"]),
      P("断", "cut off, refuse", "ဖြတ်သည်၊ ငြင်းသည်", ["ダン"], ["ことわ・る", "た・つ"]),
    ],
  },

  // Week 1 · Day 2 — shops & business hours
  {
    id: "n3-k-hijouguchi", level: "N3", week: 1, day: 2,
    compound: "非常口", reading: "ひじょうぐち",
    meaningEn: "emergency exit", meaningMy: "အရေးပေါ်ထွက်ပေါက်",
    parts: [
      P("非", "not, un-", "မဟုတ်", ["ヒ"]),
      P("常", "usual, normal", "ပုံမှန်", ["ジョウ"], ["つね"]),
      K.口,
    ],
  },
  {
    id: "n3-k-eigyouchuu", level: "N3", week: 1, day: 2,
    compound: "営業中", reading: "えいぎょうちゅう",
    meaningEn: "open for business", meaningMy: "ဆိုင်ဖွင့်ထားသည်",
    parts: [P("営", "run, manage", "လုပ်ကိုင်သည်", ["エイ"], ["いとな・む"]), K.業, K.中],
  },
  {
    id: "n3-k-heiten", level: "N3", week: 1, day: 2,
    compound: "閉店", reading: "へいてん",
    meaningEn: "closing (a shop)", meaningMy: "ဆိုင်ပိတ်ခြင်း",
    parts: [
      P("閉", "close", "ပိတ်သည်", ["ヘイ"], ["し・める", "と・じる"]),
      P("店", "shop", "ဆိုင်", ["テン"], ["みせ"]),
    ],
  },
  {
    id: "n3-k-teikyuubi", level: "N3", week: 1, day: 2,
    compound: "定休日", reading: "ていきゅうび",
    meaningEn: "regular closing day", meaningMy: "ပုံမှန်ပိတ်ရက်",
    parts: [
      K.定,
      P("休", "rest", "အနားယူသည်", ["キュウ"], ["やす・む"]),
      P("日", "day, sun", "နေ့၊ နေ", ["ニチ", "ジツ"], ["ひ", "か"]),
    ],
  },

  // Week 1 · Day 3 — reception, guidance & procedures
  {
    id: "n3-k-uketsuke", level: "N3", week: 1, day: 3,
    compound: "受付", reading: "うけつけ",
    meaningEn: "reception (desk)", meaningMy: "ဧည့်ကြိုကောင်တာ",
    parts: [
      P("受", "receive", "လက်ခံသည်", ["ジュ"], ["う・ける"]),
      P("付", "attach", "တွဲသည်", ["フ"], ["つ・ける"]),
    ],
  },
  {
    id: "n3-k-annai", level: "N3", week: 1, day: 3,
    compound: "案内", reading: "あんない",
    meaningEn: "guidance, information", meaningMy: "လမ်းညွှန်ခြင်း",
    parts: [
      P("案", "plan, idea", "အစီအစဉ်", ["アン"]),
      P("内", "inside", "အတွင်း", ["ナイ"], ["うち"]),
    ],
  },
  {
    id: "n3-k-moushikomisho", level: "N3", week: 1, day: 3,
    compound: "申込書", reading: "もうしこみしょ",
    meaningEn: "application form", meaningMy: "လျှောက်လွှာ",
    parts: [
      P("申", "say humbly, apply", "လျှောက်ထားသည်", ["シン"], ["もう・す"]),
      K.込,
      P("書", "write", "ရေးသည်", ["ショ"], ["か・く"]),
    ],
  },
  {
    id: "n3-k-kinyuu", level: "N3", week: 1, day: 3,
    compound: "記入", reading: "きにゅう",
    meaningEn: "filling in (a form)", meaningMy: "ဖောင်ဖြည့်ခြင်း",
    parts: [P("記", "record, write down", "မှတ်တမ်းတင်သည်", ["キ"], ["しる・す"]), K.入],
  },

  // Week 1 · Day 4 — warnings, safety & accidents
  {
    id: "n3-k-tachiirikinshi", level: "N3", week: 1, day: 4,
    compound: "立入禁止", reading: "たちいりきんし",
    meaningEn: "no entry", meaningMy: "ဝင်ခွင့်မပြု",
    parts: [
      P("立", "stand", "ရပ်သည်", ["リツ"], ["た・つ"]),
      K.入,
      K.禁,
      P("止", "stop", "ရပ်တန့်သည်", ["シ"], ["と・まる", "と・める"]),
    ],
  },
  {
    id: "n3-k-kiken", level: "N3", week: 1, day: 4,
    compound: "危険", reading: "きけん",
    meaningEn: "danger", meaningMy: "အန္တရာယ်",
    parts: [
      P("危", "dangerous", "အန္တရာယ်ရှိသော", ["キ"], ["あぶ・ない"]),
      P("険", "steep, risky", "ကြမ်းတမ်းသော", ["ケン"], ["けわ・しい"]),
    ],
  },
  {
    id: "n3-k-chuui", level: "N3", week: 1, day: 4,
    compound: "注意", reading: "ちゅうい",
    meaningEn: "caution, attention", meaningMy: "သတိပြုခြင်း",
    parts: [K.注, P("意", "mind, meaning", "စိတ်၊ အဓိပ္ပာယ်", ["イ"])],
  },
  {
    id: "n3-k-shoukaki", level: "N3", week: 1, day: 4,
    compound: "消火器", reading: "しょうかき",
    meaningEn: "fire extinguisher", meaningMy: "မီးသတ်ဆေးဘူး",
    parts: [
      P("消", "extinguish, erase", "ငြိမ်းသည်၊ ဖျက်သည်", ["ショウ"], ["け・す", "き・える"]),
      P("火", "fire", "မီး", ["カ"], ["ひ"]),
      P("器", "container, tool", "ကိရိယာ", ["キ"], ["うつわ"]),
    ],
  },

  // Week 1 · Day 5 — shopping, prices & money
  {
    id: "n3-k-waribiki", level: "N3", week: 1, day: 5,
    compound: "割引", reading: "わりびき",
    meaningEn: "discount", meaningMy: "လျှော့စျေး",
    parts: [
      P("割", "divide, split", "ခွဲသည်", ["カツ"], ["わ・る"]),
      P("引", "pull", "ဆွဲသည်", ["イン"], ["ひ・く"]),
    ],
  },
  {
    id: "n3-k-ryougae", level: "N3", week: 1, day: 5,
    compound: "両替", reading: "りょうがえ",
    meaningEn: "money exchange", meaningMy: "ငွေလဲလှယ်ခြင်း",
    parts: [
      P("両", "both", "နှစ်ဖက်စလုံး", ["リョウ"]),
      P("替", "exchange, replace", "လဲလှယ်သည်", ["タイ"], ["か・える"]),
    ],
  },
  {
    id: "n3-k-zeikomi", level: "N3", week: 1, day: 5,
    compound: "税込", reading: "ぜいこみ",
    meaningEn: "tax included", meaningMy: "အခွန်အပါအဝင်",
    parts: [P("税", "tax", "အခွန်", ["ゼイ"]), K.込],
  },
  {
    id: "n3-k-genkin", level: "N3", week: 1, day: 5,
    compound: "現金", reading: "げんきん",
    meaningEn: "cash", meaningMy: "ငွေသား",
    parts: [
      P("現", "appear, present", "ပေါ်လာသည်၊ လက်ရှိ", ["ゲン"], ["あらわ・れる"]),
      P("金", "money, gold", "ငွေ၊ ရွှေ", ["キン", "コン"], ["かね"]),
    ],
  },

  // Week 1 · Day 6 — stations, trains & tickets
  {
    id: "n3-k-kaisatsuguchi", level: "N3", week: 1, day: 6,
    compound: "改札口", reading: "かいさつぐち",
    meaningEn: "ticket gate", meaningMy: "လက်မှတ်စစ်ဂိတ်",
    parts: [
      P("改", "reform, check", "ပြင်ဆင်သည်", ["カイ"], ["あらた・める"]),
      P("札", "tag, note", "လက်မှတ်၊ ငွေစက္ကူ", ["サツ"], ["ふだ"]),
      K.口,
    ],
  },
  {
    id: "n3-k-joushaken", level: "N3", week: 1, day: 6,
    compound: "乗車券", reading: "じょうしゃけん",
    meaningEn: "passenger ticket", meaningMy: "ခရီးသည်လက်မှတ်",
    parts: [
      P("乗", "ride", "စီးသည်", ["ジョウ"], ["の・る"]),
      K.車,
      P("券", "ticket", "လက်မှတ်", ["ケン"]),
    ],
  },
  {
    id: "n3-k-shiteiseki", level: "N3", week: 1, day: 6,
    compound: "指定席", reading: "していせき",
    meaningEn: "reserved seat", meaningMy: "သတ်မှတ်ထားသောထိုင်ခုံ",
    parts: [P("指", "finger, point to", "လက်ချောင်း၊ ညွှန်ပြသည်", ["シ"], ["ゆび", "さ・す"]), K.定, K.席],
  },
  {
    id: "n3-k-shuuden", level: "N3", week: 1, day: 6,
    compound: "終電", reading: "しゅうでん",
    meaningEn: "last train", meaningMy: "နောက်ဆုံးရထား",
    parts: [
      P("終", "end", "ပြီးဆုံးသည်", ["シュウ"], ["お・わる"]),
      P("電", "electricity", "လျှပ်စစ်", ["デン"]),
    ],
  },

  // Week 2 · Day 1 — restaurants & eating out
  {
    id: "n3-k-yoyaku", level: "N3", week: 2, day: 1,
    compound: "予約", reading: "よやく",
    meaningEn: "reservation", meaningMy: "ကြိုတင်မှာယူခြင်း",
    parts: [K.予, P("約", "promise, approximately", "ကတိ၊ ခန့်", ["ヤク"])],
  },
  {
    id: "n3-k-chuumon", level: "N3", week: 2, day: 1,
    compound: "注文", reading: "ちゅうもん",
    meaningEn: "order (food, goods)", meaningMy: "မှာယူခြင်း",
    parts: [K.注, P("文", "writing, sentence", "စာ၊ ဝါကျ", ["ブン", "モン"], ["ふみ"])],
  },
  {
    id: "n3-k-kaikei", level: "N3", week: 2, day: 1,
    compound: "会計", reading: "かいけい",
    meaningEn: "paying the bill", meaningMy: "ငွေရှင်းခြင်း",
    parts: [K.会, P("計", "measure, calculate", "တွက်ချက်သည်", ["ケイ"], ["はか・る"])],
  },
  {
    id: "n3-k-manseki", level: "N3", week: 2, day: 1,
    compound: "満席", reading: "まんせき",
    meaningEn: "all seats taken", meaningMy: "ထိုင်ခုံပြည့်နေသည်",
    parts: [P("満", "full", "ပြည့်သည်", ["マン"], ["み・ちる"]), K.席],
  },

  // Week 2 · Day 2 — cooking & ingredients
  {
    id: "n3-k-zairyou", level: "N3", week: 2, day: 2,
    compound: "材料", reading: "ざいりょう",
    meaningEn: "ingredients, materials", meaningMy: "ပါဝင်ပစ္စည်း",
    parts: [P("材", "material, timber", "ပစ္စည်း၊ သစ်", ["ザイ"]), K.料],
  },
  {
    id: "n3-k-yasai", level: "N3", week: 2, day: 2,
    compound: "野菜", reading: "やさい",
    meaningEn: "vegetables", meaningMy: "ဟင်းသီးဟင်းရွက်",
    parts: [
      P("野", "field", "လယ်ကွင်း", ["ヤ"], ["の"]),
      P("菜", "greens", "ဟင်းရွက်", ["サイ"], ["な"]),
    ],
  },
  {
    id: "n3-k-choumiryou", level: "N3", week: 2, day: 2,
    compound: "調味料", reading: "ちょうみりょう",
    meaningEn: "seasoning", meaningMy: "ဟင်းခတ်အမွှေးအကြိုင်",
    parts: [
      P("調", "adjust, investigate", "ချိန်ညှိသည်", ["チョウ"], ["しら・べる"]),
      P("味", "taste", "အရသာ", ["ミ"], ["あじ"]),
      K.料,
    ],
  },
  {
    id: "n3-k-reitou", level: "N3", week: 2, day: 2,
    compound: "冷凍", reading: "れいとう",
    meaningEn: "freezing (food)", meaningMy: "အေးခဲခြင်း",
    parts: [
      P("冷", "cold", "အေးသည်", ["レイ"], ["つめ・たい", "ひ・える"]),
      P("凍", "freeze", "ခဲသည်", ["トウ"], ["こお・る"]),
    ],
  },

  // Week 2 · Day 3 — home, housing & moving
  {
    id: "n3-k-yachin", level: "N3", week: 2, day: 3,
    compound: "家賃", reading: "やちん",
    meaningEn: "rent", meaningMy: "အိမ်လခ",
    parts: [
      P("家", "house", "အိမ်", ["カ", "ケ"], ["いえ", "や"]),
      P("賃", "fee, wages", "အခ၊ လုပ်ခ", ["チン"]),
    ],
  },
  {
    id: "n3-k-juusho", level: "N3", week: 2, day: 3,
    compound: "住所", reading: "じゅうしょ",
    meaningEn: "address", meaningMy: "နေရပ်လိပ်စာ",
    parts: [
      P("住", "live, reside", "နေထိုင်သည်", ["ジュウ"], ["す・む"]),
      P("所", "place", "နေရာ", ["ショ"], ["ところ"]),
    ],
  },
  {
    id: "n3-k-genkan", level: "N3", week: 2, day: 3,
    compound: "玄関", reading: "げんかん",
    meaningEn: "entrance hall", meaningMy: "အိမ်ဝင်ပေါက်",
    parts: [
      P("玄", "dark, profound", "နက်နဲသော", ["ゲン"]),
      P("関", "barrier, related", "ဂိတ်၊ ဆက်စပ်သည်", ["カン"], ["せき"]),
    ],
  },
  {
    id: "n3-k-sentaku", level: "N3", week: 2, day: 3,
    compound: "洗濯", reading: "せんたく",
    meaningEn: "laundry", meaningMy: "အဝတ်လျှော်ခြင်း",
    parts: [
      P("洗", "wash", "ဆေးကြောသည်", ["セン"], ["あら・う"]),
      P("濯", "rinse, wash clothes", "လျှော်သည်", ["タク"]),
    ],
  },

  // Week 2 · Day 4 — health, illness & hospital
  {
    id: "n3-k-shoujou", level: "N3", week: 2, day: 4,
    compound: "症状", reading: "しょうじょう",
    meaningEn: "symptom", meaningMy: "ရောဂါလက္ခဏာ",
    parts: [
      P("症", "illness", "ရောဂါ", ["ショウ"]),
      P("状", "condition, form", "အခြေအနေ", ["ジョウ"]),
    ],
  },
  {
    id: "n3-k-shinsatsu", level: "N3", week: 2, day: 4,
    compound: "診察", reading: "しんさつ",
    meaningEn: "medical examination", meaningMy: "ဆရာဝန်ပြခြင်း",
    parts: [
      P("診", "examine (a patient)", "လူနာကိုစမ်းသပ်သည်", ["シン"], ["み・る"]),
      P("察", "observe", "စစ်ဆေးကြည့်ရှုသည်", ["サツ"]),
    ],
  },
  {
    id: "n3-k-yakkyoku", level: "N3", week: 2, day: 4,
    compound: "薬局", reading: "やっきょく",
    meaningEn: "pharmacy", meaningMy: "ဆေးဆိုင်",
    parts: [
      P("薬", "medicine", "ဆေး", ["ヤク"], ["くすり"]),
      P("局", "office, bureau", "ရုံး၊ ဌာန", ["キョク"]),
    ],
  },
  {
    id: "n3-k-nyuuin", level: "N3", week: 2, day: 4,
    compound: "入院", reading: "にゅういん",
    meaningEn: "being hospitalised", meaningMy: "ဆေးရုံတက်ခြင်း",
    parts: [K.入, P("院", "institution, hospital", "ဆေးရုံ၊ အဆောက်အအုံ", ["イン"])],
  },

  // Week 2 · Day 5 — weather & seasons
  {
    id: "n3-k-yohou", level: "N3", week: 2, day: 5,
    compound: "予報", reading: "よほう",
    meaningEn: "forecast", meaningMy: "ကြိုတင်ခန့်မှန်းချက်",
    parts: [K.予, P("報", "report", "သတင်းပို့သည်", ["ホウ"], ["むく・いる"])],
  },
  {
    id: "n3-k-shitsudo", level: "N3", week: 2, day: 5,
    compound: "湿度", reading: "しつど",
    meaningEn: "humidity", meaningMy: "စိုထိုင်းဆ",
    parts: [
      P("湿", "damp", "စိုစွတ်သည်", ["シツ"], ["しめ・る"]),
      P("度", "degree, times", "ဒီဂရီ၊ အကြိမ်", ["ド"], ["たび"]),
    ],
  },
  {
    id: "n3-k-kion", level: "N3", week: 2, day: 5,
    compound: "気温", reading: "きおん",
    meaningEn: "air temperature", meaningMy: "လေထုအပူချိန်",
    parts: [
      P("気", "air, spirit", "လေ၊ စိတ်", ["キ", "ケ"]),
      P("温", "warm", "နွေးသည်", ["オン"], ["あたた・かい"]),
    ],
  },
  {
    id: "n3-k-taifuu", level: "N3", week: 2, day: 5,
    compound: "台風", reading: "たいふう",
    meaningEn: "typhoon", meaningMy: "တိုင်ဖွန်းမုန်တိုင်း",
    parts: [
      P("台", "stand, platform", "စင်၊ ပလက်ဖောင်း", ["ダイ", "タイ"]),
      P("風", "wind", "လေ", ["フウ", "フ"], ["かぜ"]),
    ],
  },

  // Week 2 · Day 6 — work & the workplace
  {
    id: "n3-k-kaigi", level: "N3", week: 2, day: 6,
    compound: "会議", reading: "かいぎ",
    meaningEn: "meeting", meaningMy: "အစည်းအဝေး",
    parts: [K.会, P("議", "discuss", "ဆွေးနွေးသည်", ["ギ"])],
  },
  {
    id: "n3-k-zangyou", level: "N3", week: 2, day: 6,
    compound: "残業", reading: "ざんぎょう",
    meaningEn: "overtime work", meaningMy: "အချိန်ပိုအလုပ်",
    parts: [P("残", "remain", "ကျန်သည်", ["ザン"], ["のこ・る"]), K.業],
  },
  {
    id: "n3-k-kyuuryou", level: "N3", week: 2, day: 6,
    compound: "給料", reading: "きゅうりょう",
    meaningEn: "salary", meaningMy: "လစာ",
    parts: [P("給", "supply, pay", "ပေးသည်", ["キュウ"]), K.料],
  },
  {
    id: "n3-k-tantou", level: "N3", week: 2, day: 6,
    compound: "担当", reading: "たんとう",
    meaningEn: "being in charge", meaningMy: "တာဝန်ယူခြင်း",
    parts: [
      P("担", "carry, bear", "ထမ်းသည်", ["タン"], ["かつ・ぐ", "にな・う"]),
      P("当", "hit, appropriate", "ထိမှန်သည်၊ သင့်တော်သည်", ["トウ"], ["あ・たる"]),
    ],
  },
  // Week 3 · Day 1 — bank & post office
  {
    id: "n3-k-ginkou", level: "N3", week: 3, day: 1,
    compound: "銀行", reading: "ぎんこう",
    meaningEn: "bank", meaningMy: "ဘဏ်",
    parts: [
      P("銀", "silver", "ငွေ (သတ္တု)", ["ギン"]),
      P("行", "go, carry out", "သွားသည်၊ ဆောင်ရွက်သည်", ["コウ", "ギョウ"], ["い・く", "おこな・う"]),
    ],
  },
  {
    id: "n3-k-yuubin", level: "N3", week: 3, day: 1,
    compound: "郵便", reading: "ゆうびん",
    meaningEn: "mail, post", meaningMy: "စာတိုက်၊ စာပို့",
    parts: [
      P("郵", "mail", "စာပို့", ["ユウ"]),
      P("便", "convenience, mail", "အဆင်ပြေခြင်း၊ စာပို့", ["ビン", "ベン"], ["たよ・り"]),
    ],
  },
  {
    id: "n3-k-souryou", level: "N3", week: 3, day: 1,
    compound: "送料", reading: "そうりょう",
    meaningEn: "shipping fee", meaningMy: "ပို့ခ",
    parts: [P("送", "send", "ပို့သည်", ["ソウ"], ["おく・る"]), K.料],
  },
  {
    id: "n3-k-furikomi", level: "N3", week: 3, day: 1,
    compound: "振込", reading: "ふりこみ",
    meaningEn: "bank transfer", meaningMy: "ငွေလွှဲခြင်း",
    parts: [P("振", "shake, swing", "ယမ်းသည်၊ လွှဲသည်", ["シン"], ["ふ・る"]), K.込],
  },
  // Week 3 · Day 2 — school & exams
  {
    id: "n3-k-jugyou", level: "N3", week: 3, day: 2,
    compound: "授業", reading: "じゅぎょう",
    meaningEn: "class, lesson", meaningMy: "စာသင်ချိန်",
    parts: [P("授", "grant, teach", "ပေးအပ်သည်၊ သင်ပေးသည်", ["ジュ"], ["さず・ける"]), K.業],
  },
  {
    id: "n3-k-shukudai", level: "N3", week: 3, day: 2,
    compound: "宿題", reading: "しゅくだい",
    meaningEn: "homework", meaningMy: "အိမ်စာ",
    parts: [
      P("宿", "lodging", "တည်းခိုရာ", ["シュク"], ["やど"]),
      P("題", "topic, title", "ခေါင်းစဉ်", ["ダイ"]),
    ],
  },
  {
    id: "n3-k-shiken", level: "N3", week: 3, day: 2,
    compound: "試験", reading: "しけん",
    meaningEn: "exam", meaningMy: "စာမေးပွဲ",
    parts: [
      P("試", "try, test", "စမ်းသပ်သည်", ["シ"], ["こころ・みる", "ため・す"]),
      P("験", "test, effect", "စစ်ဆေးသည်", ["ケン", "ゲン"]),
    ],
  },
  {
    id: "n3-k-kesseki", level: "N3", week: 3, day: 2,
    compound: "欠席", reading: "けっせき",
    meaningEn: "absence", meaningMy: "ပျက်ကွက်ခြင်း",
    parts: [P("欠", "lack", "ချို့တဲ့သည်", ["ケツ"], ["か・ける"]), K.席],
  },
  // Week 3 · Day 3 — travel & hotels
  {
    id: "n3-k-ryokan", level: "N3", week: 3, day: 3,
    compound: "旅館", reading: "りょかん",
    meaningEn: "Japanese inn", meaningMy: "ဂျပန်ရိုးရာ တည်းခိုခန်း",
    parts: [
      P("旅", "travel", "ခရီး", ["リョ"], ["たび"]),
      P("館", "building, hall", "အဆောက်အအုံ၊ ခန်းမ", ["カン"], ["やかた"]),
    ],
  },
  {
    id: "n3-k-kankou", level: "N3", week: 3, day: 3,
    compound: "観光", reading: "かんこう",
    meaningEn: "sightseeing", meaningMy: "လည်ပတ်ကြည့်ရှုခြင်း",
    parts: [P("観", "view", "ကြည့်ရှုသည်", ["カン"]), P("光", "light", "အလင်း", ["コウ"], ["ひかり", "ひか・る"])],
  },
  {
    id: "n3-k-kuukou", level: "N3", week: 3, day: 3,
    compound: "空港", reading: "くうこう",
    meaningEn: "airport", meaningMy: "လေဆိပ်",
    parts: [
      P("空", "sky, empty", "ကောင်းကင်၊ လွတ်သည်", ["クウ"], ["そら", "あ・く", "から"]),
      P("港", "port", "ဆိပ်ကမ်း", ["コウ"], ["みなと"]),
    ],
  },
  {
    id: "n3-k-shukuhaku", level: "N3", week: 3, day: 3,
    compound: "宿泊", reading: "しゅくはく",
    meaningEn: "staying (at a hotel)", meaningMy: "တည်းခိုခြင်း",
    parts: [
      P("宿", "lodging", "တည်းခိုရာ", ["シュク"], ["やど"]),
      P("泊", "stay overnight", "ညအိပ်တည်းသည်", ["ハク"], ["と・まる", "と・める"]),
    ],
  },
  // Week 3 · Day 4 — phones & the internet
  {
    id: "n3-k-gamen", level: "N3", week: 3, day: 4,
    compound: "画面", reading: "がめん",
    meaningEn: "screen", meaningMy: "မျက်နှာပြင်",
    parts: [
      P("画", "picture", "ပုံ", ["ガ", "カク"]),
      P("面", "face, surface", "မျက်နှာ၊ မျက်နှာပြင်", ["メン"], ["おもて", "つら"]),
    ],
  },
  {
    id: "n3-k-juuden", level: "N3", week: 3, day: 4,
    compound: "充電", reading: "じゅうでん",
    meaningEn: "charging (a battery)", meaningMy: "အားသွင်းခြင်း",
    parts: [P("充", "fill", "ဖြည့်သည်", ["ジュウ"], ["あ・てる"]), P("電", "electricity", "လျှပ်စစ်", ["デン"])],
  },
  {
    id: "n3-k-kensaku", level: "N3", week: 3, day: 4,
    compound: "検索", reading: "けんさく",
    meaningEn: "search (online)", meaningMy: "ရှာဖွေခြင်း",
    parts: [P("検", "examine", "စစ်ဆေးသည်", ["ケン"]), P("索", "search, rope", "ရှာသည်", ["サク"])],
  },
  {
    id: "n3-k-hozon", level: "N3", week: 3, day: 4,
    compound: "保存", reading: "ほぞん",
    meaningEn: "saving, storing", meaningMy: "သိမ်းဆည်းခြင်း",
    parts: [
      P("保", "keep", "ထိန်းသိမ်းသည်", ["ホ"], ["たも・つ"]),
      P("存", "exist, keep", "တည်ရှိသည်", ["ソン", "ゾン"]),
    ],
  },
  // Week 3 · Day 5 — hobbies, sports & events
  {
    id: "n3-k-shumi", level: "N3", week: 3, day: 5,
    compound: "趣味", reading: "しゅみ",
    meaningEn: "hobby", meaningMy: "ဝါသနာ",
    parts: [
      P("趣", "taste, charm", "အရသာ၊ စိတ်ဝင်စားမှု", ["シュ"], ["おもむき"]),
      P("味", "taste", "အရသာ", ["ミ"], ["あじ"]),
    ],
  },
  {
    id: "n3-k-shiai", level: "N3", week: 3, day: 5,
    compound: "試合", reading: "しあい",
    meaningEn: "match, game", meaningMy: "ပြိုင်ပွဲ",
    parts: [
      P("試", "try, test", "စမ်းသပ်သည်", ["シ"], ["こころ・みる", "ため・す"]),
      P("合", "fit, match", "ကိုက်ညီသည်", ["ゴウ", "ガッ"], ["あ・う"]),
    ],
  },
  {
    id: "n3-k-renshuu", level: "N3", week: 3, day: 5,
    compound: "練習", reading: "れんしゅう",
    meaningEn: "practice", meaningMy: "လေ့ကျင့်ခြင်း",
    parts: [
      P("練", "practise, knead", "လေ့ကျင့်သည်", ["レン"], ["ね・る"]),
      P("習", "learn", "သင်ယူသည်", ["シュウ"], ["なら・う"]),
    ],
  },
  {
    id: "n3-k-yuushou", level: "N3", week: 3, day: 5,
    compound: "優勝", reading: "ゆうしょう",
    meaningEn: "winning the championship", meaningMy: "ဗိုလ်စွဲခြင်း",
    parts: [
      P("優", "excellent, gentle", "ထူးချွန်သည်၊ နူးညံ့သည်", ["ユウ"], ["やさ・しい", "すぐ・れる"]),
      P("勝", "win", "နိုင်သည်", ["ショウ"], ["か・つ"]),
    ],
  },
  // Week 3 · Day 6 — people & feelings
  {
    id: "n3-k-koibito", level: "N3", week: 3, day: 6,
    compound: "恋人", reading: "こいびと",
    meaningEn: "boyfriend / girlfriend", meaningMy: "ချစ်သူ",
    parts: [
      P("恋", "love", "ချစ်ခြင်း", ["レン"], ["こい", "こい・しい"]),
      P("人", "person", "လူ", ["ジン", "ニン"], ["ひと"]),
    ],
  },
  {
    id: "n3-k-kekkon", level: "N3", week: 3, day: 6,
    compound: "結婚", reading: "けっこん",
    meaningEn: "marriage", meaningMy: "လက်ထပ်ခြင်း",
    parts: [P("結", "tie", "ချည်နှောင်သည်", ["ケツ"], ["むす・ぶ"]), P("婚", "marriage", "အိမ်ထောင်", ["コン"])],
  },
  {
    id: "n3-k-kansha", level: "N3", week: 3, day: 6,
    compound: "感謝", reading: "かんしゃ",
    meaningEn: "gratitude", meaningMy: "ကျေးဇူးတင်ခြင်း",
    parts: [
      P("感", "feel", "ခံစားသည်", ["カン"]),
      P("謝", "thank, apologise", "ကျေးဇူးတင်သည်၊ တောင်းပန်သည်", ["シャ"], ["あやま・る"]),
    ],
  },
  {
    id: "n3-k-seikaku", level: "N3", week: 3, day: 6,
    compound: "性格", reading: "せいかく",
    meaningEn: "personality", meaningMy: "စရိုက်",
    parts: [P("性", "nature", "သဘာဝ", ["セイ", "ショウ"]), P("格", "status, rule", "အဆင့်အတန်း", ["カク"])],
  },
  // Week 4 · Day 1 — job hunting
  {
    id: "n3-k-mensetsu", level: "N3", week: 4, day: 1,
    compound: "面接", reading: "めんせつ",
    meaningEn: "job interview", meaningMy: "အလုပ်အင်တာဗျူး၊ လူတွေ့စစ်ဆေးခြင်း",
    parts: [
      P("面", "face, surface", "မျက်နှာ၊ မျက်နှာပြင်", ["メン"], ["おもて", "つら"]),
      P("接", "touch, connect", "ထိသည်၊ ဆက်သွယ်သည်", ["セツ"], ["つ・ぐ"]),
    ],
  },
  {
    id: "n3-k-rirekisho", level: "N3", week: 4, day: 1,
    compound: "履歴書", reading: "りれきしょ",
    meaningEn: "résumé, CV", meaningMy: "ကိုယ်ရေးရာဇဝင်",
    parts: [
      P("履", "put on (shoes), carry out", "(ဖိနပ်) စီးသည်", ["リ"], ["は・く"]),
      P("歴", "history, career", "သမိုင်း၊ ဖြတ်သန်းမှု", ["レキ"]),
      P("書", "write", "ရေးသည်", ["ショ"], ["か・く"]),
    ],
  },
  {
    id: "n3-k-oubo", level: "N3", week: 4, day: 1,
    compound: "応募", reading: "おうぼ",
    meaningEn: "application (for a job)", meaningMy: "လျှောက်ထားခြင်း",
    parts: [
      P("応", "respond", "တုံ့ပြန်သည်", ["オウ"], ["こた・える"]),
      P("募", "recruit, gather", "ခေါ်ယူသည်၊ စုဆောင်းသည်", ["ボ"], ["つの・る"]),
    ],
  },
  {
    id: "n3-k-saiyou", level: "N3", week: 4, day: 1,
    compound: "採用", reading: "さいよう",
    meaningEn: "hiring", meaningMy: "အလုပ်ခန့်ခြင်း",
    parts: [
      P("採", "pick, adopt", "ရွေးယူသည်", ["サイ"], ["と・る"]),
      P("用", "use, business", "သုံးသည်", ["ヨウ"], ["もち・いる"]),
    ],
  },
  // Week 4 · Day 2 — neighbours & community
  {
    id: "n3-k-kinjo", level: "N3", week: 4, day: 2,
    compound: "近所", reading: "きんじょ",
    meaningEn: "neighbourhood", meaningMy: "အိမ်နီးချင်း ပတ်ဝန်းကျင်",
    parts: [P("近", "near", "နီးသော", ["キン"], ["ちか・い"]), P("所", "place", "နေရာ", ["ショ"], ["ところ"])],
  },
  {
    id: "n3-k-jichikai", level: "N3", week: 4, day: 2,
    compound: "自治会", reading: "じちかい",
    meaningEn: "residents' association", meaningMy: "ရပ်ကွက်အသင်း",
    parts: [
      P("自", "self", "ကိုယ်တိုင်", ["ジ", "シ"], ["みずか・ら"]),
      P("治", "govern, cure", "အုပ်ချုပ်သည်၊ ပျောက်ကင်းသည်", ["ジ", "チ"], ["おさ・める", "なお・る"]),
      K.会,
    ],
  },
  {
    id: "n3-k-kairanban", level: "N3", week: 4, day: 2,
    compound: "回覧板", reading: "かいらんばん",
    meaningEn: "neighbourhood notice board (passed around)", meaningMy: "ရပ်ကွက် အကြောင်းကြားစာ ဖိုင်",
    parts: [
      P("回", "turn, times", "လှည့်သည်၊ အကြိမ်", ["カイ"], ["まわ・る"]),
      P("覧", "look at", "ကြည့်သည်", ["ラン"]),
      P("板", "board", "ပျဉ်ပြား", ["バン", "ハン"], ["いた"]),
    ],
  },
  {
    id: "n3-k-souon", level: "N3", week: 4, day: 2,
    compound: "騒音", reading: "そうおん",
    meaningEn: "noise", meaningMy: "ဆူညံသံ",
    parts: [P("騒", "make noise", "ဆူညံသည်", ["ソウ"], ["さわ・ぐ"]), P("音", "sound", "အသံ", ["オン"], ["おと"])],
  },
  // Week 4 · Day 3 — news & society
  {
    id: "n3-k-jiken", level: "N3", week: 4, day: 3,
    compound: "事件", reading: "じけん",
    meaningEn: "incident, case", meaningMy: "ဖြစ်ရပ်၊ အမှု",
    parts: [
      P("事", "matter, thing", "ကိစ္စ", ["ジ"], ["こと"]),
      P("件", "case, matter", "ကိစ္စရပ်", ["ケン"]),
    ],
  },
  {
    id: "n3-k-jiko", level: "N3", week: 4, day: 3,
    compound: "事故", reading: "じこ",
    meaningEn: "accident", meaningMy: "မတော်တဆမှု",
    parts: [
      P("事", "matter, thing", "ကိစ္စ", ["ジ"], ["こと"]),
      P("故", "reason, accident", "အကြောင်း၊ မတော်တဆ", ["コ"], ["ゆえ"]),
    ],
  },
  {
    id: "n3-k-seiji", level: "N3", week: 4, day: 3,
    compound: "政治", reading: "せいじ",
    meaningEn: "politics", meaningMy: "နိုင်ငံရေး",
    parts: [
      P("政", "politics, government", "အုပ်ချုပ်ရေး", ["セイ"], ["まつりごと"]),
      P("治", "govern, cure", "အုပ်ချုပ်သည်၊ ပျောက်ကင်းသည်", ["ジ", "チ"], ["おさ・める", "なお・る"]),
    ],
  },
  {
    id: "n3-k-keizai", level: "N3", week: 4, day: 3,
    compound: "経済", reading: "けいざい",
    meaningEn: "economy", meaningMy: "စီးပွားရေး",
    parts: [
      P("経", "pass through, manage", "ဖြတ်သန်းသည်၊ စီမံသည်", ["ケイ"], ["へ・る"]),
      P("済", "finish, settle", "ပြီးဆုံးသည်", ["サイ"], ["す・む"]),
    ],
  },
  // Week 4 · Day 4 — nature & environment
  {
    id: "n3-k-shizen", level: "N3", week: 4, day: 4,
    compound: "自然", reading: "しぜん",
    meaningEn: "nature", meaningMy: "သဘာဝ",
    parts: [
      P("自", "self", "ကိုယ်တိုင်", ["ジ", "シ"], ["みずか・ら"]),
      P("然", "so, nature", "ထိုသို့၊ သဘာဝ", ["ゼン", "ネン"]),
    ],
  },
  {
    id: "n3-k-kankyou", level: "N3", week: 4, day: 4,
    compound: "環境", reading: "かんきょう",
    meaningEn: "environment", meaningMy: "ပတ်ဝန်းကျင်",
    parts: [
      P("環", "ring, surround", "ကွင်း၊ ဝိုင်းရံသည်", ["カン"]),
      P("境", "boundary", "နယ်နိမိတ်", ["キョウ"], ["さかい"]),
    ],
  },
  {
    id: "n3-k-shinrin", level: "N3", week: 4, day: 4,
    compound: "森林", reading: "しんりん",
    meaningEn: "forest", meaningMy: "သစ်တော",
    parts: [P("森", "forest", "သစ်တော", ["シン"], ["もり"]), P("林", "woods", "တောအုပ်", ["リン"], ["はやし"])],
  },
  {
    id: "n3-k-shigen", level: "N3", week: 4, day: 4,
    compound: "資源", reading: "しげん",
    meaningEn: "resources", meaningMy: "သယံဇာတ",
    parts: [
      P("資", "resources, capital", "အရင်းအမြစ်", ["シ"]),
      P("源", "source", "မူလ၊ ရင်းမြစ်", ["ゲン"], ["みなもと"]),
    ],
  },
  // Week 4 · Day 5 — body & fitness
  {
    id: "n3-k-taijuu", level: "N3", week: 4, day: 5,
    compound: "体重", reading: "たいじゅう",
    meaningEn: "body weight", meaningMy: "ကိုယ်အလေးချိန်",
    parts: [
      P("体", "body", "ခန္ဓာကိုယ်", ["タイ"], ["からだ"]),
      P("重", "heavy", "လေးသော", ["ジュウ"], ["おも・い", "かさ・ねる"]),
    ],
  },
  {
    id: "n3-k-kenkou", level: "N3", week: 4, day: 5,
    compound: "健康", reading: "けんこう",
    meaningEn: "health", meaningMy: "ကျန်းမာရေး",
    parts: [
      P("健", "healthy", "ကျန်းမာသော", ["ケン"], ["すこ・やか"]),
      P("康", "peace, health", "ကျန်းမာခြင်း", ["コウ"]),
    ],
  },
  {
    id: "n3-k-kinniku", level: "N3", week: 4, day: 5,
    compound: "筋肉", reading: "きんにく",
    meaningEn: "muscle", meaningMy: "ကြွက်သား",
    parts: [
      P("筋", "muscle, line", "ကြွက်သား၊ အကြော", ["キン"], ["すじ"]),
      P("肉", "meat, flesh", "အသား", ["ニク"]),
    ],
  },
  {
    id: "n3-k-kossetsu", level: "N3", week: 4, day: 5,
    compound: "骨折", reading: "こっせつ",
    meaningEn: "broken bone", meaningMy: "အရိုးကျိုးခြင်း",
    parts: [
      P("骨", "bone", "အရိုး", ["コツ"], ["ほね"]),
      P("折", "fold, break", "ခေါက်သည်၊ ချိုးသည်", ["セツ"], ["お・る", "お・れる"]),
    ],
  },
  // Week 4 · Day 6 — clothes & fashion
  {
    id: "n3-k-youfuku", level: "N3", week: 4, day: 6,
    compound: "洋服", reading: "ようふく",
    meaningEn: "(Western) clothes", meaningMy: "အဝတ်အစား",
    parts: [
      P("洋", "ocean, Western", "သမုဒ္ဒရာ၊ အနောက်တိုင်း", ["ヨウ"]),
      P("服", "clothes", "အဝတ်အစား", ["フク"]),
    ],
  },
  {
    id: "n3-k-kimono", level: "N3", week: 4, day: 6,
    compound: "着物", reading: "きもの",
    meaningEn: "kimono", meaningMy: "ဂျပန် ရိုးရာဝတ်စုံ",
    parts: [
      P("着", "wear, arrive", "ဝတ်သည်၊ ရောက်သည်", ["チャク"], ["き・る", "つ・く"]),
      P("物", "thing", "ပစ္စည်း", ["ブツ", "モツ"], ["もの"]),
    ],
  },
  {
    id: "n3-k-shichaku", level: "N3", week: 4, day: 6,
    compound: "試着", reading: "しちゃく",
    meaningEn: "trying on (clothes)", meaningMy: "အဝတ် စမ်းဝတ်ခြင်း",
    parts: [
      P("試", "try, test", "စမ်းသပ်သည်", ["シ"], ["こころ・みる", "ため・す"]),
      P("着", "wear, arrive", "ဝတ်သည်၊ ရောက်သည်", ["チャク"], ["き・る", "つ・く"]),
    ],
  },
  {
    id: "n3-k-ryuukou", level: "N3", week: 4, day: 6,
    compound: "流行", reading: "りゅうこう",
    meaningEn: "fashion, trend", meaningMy: "ခေတ်စားခြင်း",
    parts: [
      P("流", "flow", "စီးဆင်းသည်", ["リュウ"], ["なが・れる"]),
      P("行", "go, carry out", "သွားသည်၊ ဆောင်ရွက်သည်", ["コウ", "ギョウ"], ["い・く", "おこな・う"]),
    ],
  },
  // Week 5 · Day 1 — family & life events
  {
    id: "n3-k-tanjou", level: "N3", week: 5, day: 1,
    compound: "誕生", reading: "たんじょう",
    meaningEn: "birth", meaningMy: "မွေးဖွားခြင်း",
    parts: [
      P("誕", "birth", "မွေးဖွားသည်", ["タン"]),
      P("生", "life, birth, raw", "အသက်၊ မွေးသည်", ["セイ", "ショウ"], ["い・きる", "う・まれる", "なま"]),
    ],
  },
  {
    id: "n3-k-soushiki", level: "N3", week: 5, day: 1,
    compound: "葬式", reading: "そうしき",
    meaningEn: "funeral", meaningMy: "ဈာပန",
    parts: [
      P("葬", "bury", "သင်္ဂြိုဟ်သည်", ["ソウ"], ["ほうむ・る"]),
      P("式", "ceremony, formula", "အခမ်းအနား", ["シキ"]),
    ],
  },
  {
    id: "n3-k-fuufu", level: "N3", week: 5, day: 1,
    compound: "夫婦", reading: "ふうふ",
    meaningEn: "married couple", meaningMy: "လင်မယား",
    parts: [
      P("夫", "husband", "ခင်ပွန်း", ["フ", "フウ"], ["おっと"]),
      P("婦", "woman, wife", "အမျိုးသမီး၊ ဇနီး", ["フ"]),
    ],
  },
  {
    id: "n3-k-shinseki", level: "N3", week: 5, day: 1,
    compound: "親戚", reading: "しんせき",
    meaningEn: "relatives", meaningMy: "ဆွေမျိုး",
    parts: [
      P("親", "parent, intimate", "မိဘ၊ ရင်းနှီးသော", ["シン"], ["おや", "した・しい"]),
      P("戚", "relatives", "ဆွေမျိုး", ["セキ"]),
    ],
  },
  // Week 5 · Day 2 — cars & driving
  {
    id: "n3-k-unten", level: "N3", week: 5, day: 2,
    compound: "運転", reading: "うんてん",
    meaningEn: "driving", meaningMy: "ကားမောင်းခြင်း",
    parts: [
      P("運", "carry, luck", "သယ်သည်၊ ကံ", ["ウン"], ["はこ・ぶ"]),
      P("転", "roll, turn", "လှိမ့်သည်၊ လှည့်သည်", ["テン"], ["ころ・ぶ"]),
    ],
  },
  {
    id: "n3-k-menkyo", level: "N3", week: 5, day: 2,
    compound: "免許", reading: "めんきょ",
    meaningEn: "licence", meaningMy: "လိုင်စင်",
    parts: [
      P("免", "excuse, permit", "ကင်းလွတ်ခွင့်", ["メン"], ["まぬか・れる"]),
      P("許", "permit", "ခွင့်ပြုသည်", ["キョ"], ["ゆる・す"]),
    ],
  },
  {
    id: "n3-k-juutai", level: "N3", week: 5, day: 2,
    compound: "渋滞", reading: "じゅうたい",
    meaningEn: "traffic jam", meaningMy: "ယာဉ်ကြောပိတ်ဆို့ခြင်း",
    parts: [
      P("渋", "astringent, sluggish", "ဖန်သော၊ ပိတ်ဆို့သော", ["ジュウ"], ["しぶ・い"]),
      P("滞", "stagnate", "တန့်နေသည်", ["タイ"], ["とどこお・る"]),
    ],
  },
  {
    id: "n3-k-shingou", level: "N3", week: 5, day: 2,
    compound: "信号", reading: "しんごう",
    meaningEn: "traffic light", meaningMy: "မီးပွိုင့်",
    parts: [
      P("信", "believe, signal", "ယုံကြည်သည်", ["シン"]),
      P("号", "number, sign", "နံပါတ်၊ အမှတ်အသား", ["ゴウ"]),
    ],
  },
  // Week 5 · Day 3 — culture & traditions
  {
    id: "n3-k-dentou", level: "N3", week: 5, day: 3,
    compound: "伝統", reading: "でんとう",
    meaningEn: "tradition", meaningMy: "ရိုးရာ",
    parts: [
      P("伝", "convey", "လက်ဆင့်ကမ်းသည်", ["デン"], ["つた・える"]),
      P("統", "unite, lineage", "ပေါင်းစည်းသည်", ["トウ"], ["す・べる"]),
    ],
  },
  {
    id: "n3-k-jinja", level: "N3", week: 5, day: 3,
    compound: "神社", reading: "じんじゃ",
    meaningEn: "(Shinto) shrine", meaningMy: "ရှင်တို နတ်ကွန်း",
    parts: [
      P("神", "god", "နတ်ဘုရား", ["シン", "ジン"], ["かみ"]),
      P("社", "shrine, company", "နတ်ကွန်း၊ ကုမ္ပဏီ", ["シャ"], ["やしろ"]),
    ],
  },
  {
    id: "n3-k-jiin", level: "N3", week: 5, day: 3,
    compound: "寺院", reading: "じいん",
    meaningEn: "(Buddhist) temple", meaningMy: "ဘုရားကျောင်း",
    parts: [
      P("寺", "temple", "ဘုရားကျောင်း", ["ジ"], ["てら"]),
      P("院", "institution, hospital", "ဆေးရုံ၊ အဆောက်အအုံ", ["イン"]),
    ],
  },
  {
    id: "n3-k-gyouji", level: "N3", week: 5, day: 3,
    compound: "行事", reading: "ぎょうじ",
    meaningEn: "event, ceremony", meaningMy: "အခမ်းအနား၊ ပွဲ",
    parts: [
      P("行", "go, carry out", "သွားသည်၊ ဆောင်ရွက်သည်", ["コウ", "ギョウ"], ["い・く", "おこな・う"]),
      P("事", "matter, thing", "ကိစ္စ", ["ジ"], ["こと"]),
    ],
  },
  // Week 5 · Day 4 — crime & police
  {
    id: "n3-k-keisatsu", level: "N3", week: 5, day: 4,
    compound: "警察", reading: "けいさつ",
    meaningEn: "police", meaningMy: "ရဲ",
    parts: [
      P("警", "warn, guard", "သတိပေးသည်", ["ケイ"]),
      P("察", "observe", "စစ်ဆေးကြည့်ရှုသည်", ["サツ"]),
    ],
  },
  {
    id: "n3-k-hannin", level: "N3", week: 5, day: 4,
    compound: "犯人", reading: "はんにん",
    meaningEn: "culprit, criminal", meaningMy: "တရားခံ",
    parts: [
      P("犯", "crime, commit", "ပြစ်မှုကျူးလွန်သည်", ["ハン"], ["おか・す"]),
      P("人", "person", "လူ", ["ジン", "ニン"], ["ひと"]),
    ],
  },
  {
    id: "n3-k-dorobou", level: "N3", week: 5, day: 4,
    compound: "泥棒", reading: "どろぼう",
    meaningEn: "thief", meaningMy: "သူခိုး",
    parts: [P("泥", "mud", "ရွှံ့", ["デイ"], ["どろ"]), P("棒", "stick", "တုတ်", ["ボウ"])],
  },
  {
    id: "n3-k-tounan", level: "N3", week: 5, day: 4,
    compound: "盗難", reading: "とうなん",
    meaningEn: "theft", meaningMy: "ခိုးယူခံရခြင်း",
    parts: [
      P("盗", "steal", "ခိုးသည်", ["トウ"], ["ぬす・む"]),
      P("難", "difficult, disaster", "ခက်ခဲသော၊ ဘေးဒုက္ခ", ["ナン"], ["むずか・しい"]),
    ],
  },
  // Week 5 · Day 5 — business manners
  {
    id: "n3-k-keigo", level: "N3", week: 5, day: 5,
    compound: "敬語", reading: "けいご",
    meaningEn: "polite language (keigo)", meaningMy: "ယဉ်ကျေးသော စကား",
    parts: [
      P("敬", "respect", "လေးစားသည်", ["ケイ"], ["うやま・う"]),
      P("語", "word, language", "စကား", ["ゴ"], ["かた・る"]),
    ],
  },
  {
    id: "n3-k-meishi", level: "N3", week: 5, day: 5,
    compound: "名刺", reading: "めいし",
    meaningEn: "business card", meaningMy: "လိပ်စာကတ်",
    parts: [
      P("名", "name", "နာမည်", ["メイ", "ミョウ"], ["な"]),
      P("刺", "stab, card", "ထိုးသည်", ["シ"], ["さ・す"]),
    ],
  },
  {
    id: "n3-k-torihiki", level: "N3", week: 5, day: 5,
    compound: "取引", reading: "とりひき",
    meaningEn: "business deal, trade", meaningMy: "ကုန်သွယ်ရောင်းဝယ်ခြင်း",
    parts: [P("取", "take", "ယူသည်", ["シュ"], ["と・る"]), P("引", "pull", "ဆွဲသည်", ["イン"], ["ひ・く"])],
  },
  {
    id: "n3-k-houkoku", level: "N3", week: 5, day: 5,
    compound: "報告", reading: "ほうこく",
    meaningEn: "report", meaningMy: "အစီရင်ခံခြင်း",
    parts: [
      P("報", "report", "သတင်းပို့သည်", ["ホウ"], ["むく・いる"]),
      P("告", "announce", "ကြေညာသည်", ["コク"], ["つ・げる"]),
    ],
  },
  // Week 5 · Day 6 — numbers & measurement
  {
    id: "n3-k-keisan", level: "N3", week: 5, day: 6,
    compound: "計算", reading: "けいさん",
    meaningEn: "calculation", meaningMy: "တွက်ချက်ခြင်း",
    parts: [
      P("計", "measure, calculate", "တွက်ချက်သည်", ["ケイ"], ["はか・る"]),
      P("算", "calculate", "တွက်ချက်သည်", ["サン"]),
    ],
  },
  {
    id: "n3-k-menseki", level: "N3", week: 5, day: 6,
    compound: "面積", reading: "めんせき",
    meaningEn: "area (size)", meaningMy: "ဧရိယာ",
    parts: [
      P("面", "face, surface", "မျက်နှာ၊ မျက်နှာပြင်", ["メン"], ["おもて", "つら"]),
      P("積", "pile up, area", "စုပုံသည်", ["セキ"], ["つ・む"]),
    ],
  },
  {
    id: "n3-k-kyori", level: "N3", week: 5, day: 6,
    compound: "距離", reading: "きょり",
    meaningEn: "distance", meaningMy: "အကွာအဝေး",
    parts: [P("距", "distance", "အကွာအဝေး", ["キョ"]), P("離", "separate", "ခွဲခွာသည်", ["リ"], ["はな・れる"])],
  },
  {
    id: "n3-k-jikken", level: "N3", week: 5, day: 6,
    compound: "実験", reading: "じっけん",
    meaningEn: "experiment", meaningMy: "စမ်းသပ်ချက်",
    parts: [
      P("実", "truth, fruit", "အမှန်၊ အသီး", ["ジツ"], ["み", "みの・る"]),
      P("験", "test, effect", "စစ်ဆေးသည်", ["ケン", "ゲン"]),
    ],
  },
  // Week 6 · Day 1 — media & entertainment
  {
    id: "n3-k-bangumi", level: "N3", week: 6, day: 1,
    compound: "番組", reading: "ばんぐみ",
    meaningEn: "(TV / radio) programme", meaningMy: "အစီအစဉ် (တီဗီ၊ ရေဒီယို)",
    parts: [
      P("番", "number, turn", "အလှည့်၊ နံပါတ်", ["バン"]),
      P("組", "group, assemble", "အဖွဲ့၊ တပ်ဆင်သည်", ["ソ"], ["く・む", "くみ"]),
    ],
  },
  {
    id: "n3-k-eiga", level: "N3", week: 6, day: 1,
    compound: "映画", reading: "えいが",
    meaningEn: "film, movie", meaningMy: "ရုပ်ရှင်",
    parts: [
      P("映", "reflect, project", "ထင်ဟပ်သည်၊ ပြသသည်", ["エイ"], ["うつ・る"]),
      P("画", "picture", "ပုံ", ["ガ", "カク"]),
    ],
  },
  {
    id: "n3-k-housou", level: "N3", week: 6, day: 1,
    compound: "放送", reading: "ほうそう",
    meaningEn: "broadcast", meaningMy: "ထုတ်လွှင့်ခြင်း",
    parts: [
      P("放", "release", "လွှတ်သည်", ["ホウ"], ["はな・す"]),
      P("送", "send", "ပို့သည်", ["ソウ"], ["おく・る"]),
    ],
  },
  {
    id: "n3-k-shinbun", level: "N3", week: 6, day: 1,
    compound: "新聞", reading: "しんぶん",
    meaningEn: "newspaper", meaningMy: "သတင်းစာ",
    parts: [
      P("新", "new", "အသစ်", ["シン"], ["あたら・しい"]),
      P("聞", "hear", "ကြားသည်", ["ブン", "モン"], ["き・く"]),
    ],
  },
  // Week 6 · Day 2 — childcare & home
  {
    id: "n3-k-ikuji", level: "N3", week: 6, day: 2,
    compound: "育児", reading: "いくじ",
    meaningEn: "childcare", meaningMy: "ကလေး ပြုစုပျိုးထောင်ခြင်း",
    parts: [
      P("育", "raise", "ပျိုးထောင်သည်", ["イク"], ["そだ・つ", "そだ・てる"]),
      P("児", "child", "ကလေး", ["ジ", "ニ"]),
    ],
  },
  {
    id: "n3-k-hoikuen", level: "N3", week: 6, day: 2,
    compound: "保育園", reading: "ほいくえん",
    meaningEn: "nursery, daycare", meaningMy: "မူကြိုကျောင်း",
    parts: [
      P("保", "keep", "ထိန်းသိမ်းသည်", ["ホ"], ["たも・つ"]),
      P("育", "raise", "ပျိုးထောင်သည်", ["イク"], ["そだ・つ", "そだ・てる"]),
      P("園", "garden", "ဥယျာဉ်", ["エン"], ["その"]),
    ],
  },
  {
    id: "n3-k-kaji", level: "N3", week: 6, day: 2,
    compound: "家事", reading: "かじ",
    meaningEn: "housework", meaningMy: "အိမ်အလုပ်",
    parts: [
      P("家", "house", "အိမ်", ["カ", "ケ"], ["いえ", "や"]),
      P("事", "matter, thing", "ကိစ္စ", ["ジ"], ["こと"]),
    ],
  },
  {
    id: "n3-k-souji", level: "N3", week: 6, day: 2,
    compound: "掃除", reading: "そうじ",
    meaningEn: "cleaning", meaningMy: "သန့်ရှင်းရေး",
    parts: [
      P("掃", "sweep", "တံမြက်လှည်းသည်", ["ソウ"], ["は・く"]),
      P("除", "remove", "ဖယ်ရှားသည်", ["ジョ"], ["のぞ・く"]),
    ],
  },
  // Week 6 · Day 3 — disasters
  {
    id: "n3-k-jishin", level: "N3", week: 6, day: 3,
    compound: "地震", reading: "じしん",
    meaningEn: "earthquake", meaningMy: "ငလျင်",
    parts: [
      P("地", "ground, land", "မြေ", ["チ", "ジ"]),
      P("震", "shake", "တုန်ခါသည်", ["シン"], ["ふる・える"]),
    ],
  },
  {
    id: "n3-k-tsunami", level: "N3", week: 6, day: 3,
    compound: "津波", reading: "つなみ",
    meaningEn: "tsunami", meaningMy: "ဆူနာမီ",
    parts: [P("津", "harbour", "ဆိပ်ကမ်း", ["シン"], ["つ"]), P("波", "wave", "လှိုင်း", ["ハ"], ["なみ"])],
  },
  {
    id: "n3-k-teiden", level: "N3", week: 6, day: 3,
    compound: "停電", reading: "ていでん",
    meaningEn: "power cut", meaningMy: "မီးပြတ်ခြင်း",
    parts: [P("停", "stop", "ရပ်တန့်သည်", ["テイ"]), P("電", "electricity", "လျှပ်စစ်", ["デン"])],
  },
  {
    id: "n3-k-bousai", level: "N3", week: 6, day: 3,
    compound: "防災", reading: "ぼうさい",
    meaningEn: "disaster prevention", meaningMy: "ဘေးအန္တရာယ် ကာကွယ်ရေး",
    parts: [
      P("防", "prevent", "ကာကွယ်သည်", ["ボウ"], ["ふせ・ぐ"]),
      P("災", "disaster", "ဘေးအန္တရာယ်", ["サイ"], ["わざわ・い"]),
    ],
  },
  // Week 6 · Day 4 — art, music & books
  {
    id: "n3-k-bijutsu", level: "N3", week: 6, day: 4,
    compound: "美術", reading: "びじゅつ",
    meaningEn: "fine art", meaningMy: "အနုပညာ",
    parts: [
      P("美", "beauty", "လှပသော", ["ビ"], ["うつく・しい"]),
      P("術", "art, technique", "အတတ်ပညာ", ["ジュツ"]),
    ],
  },
  {
    id: "n3-k-ongaku", level: "N3", week: 6, day: 4,
    compound: "音楽", reading: "おんがく",
    meaningEn: "music", meaningMy: "ဂီတ",
    parts: [
      P("音", "sound", "အသံ", ["オン"], ["おと"]),
      P("楽", "music, comfort", "ဂီတ၊ ပျော်ရွှင်သော", ["ガク", "ラク"], ["たの・しい"]),
    ],
  },
  {
    id: "n3-k-sakuhin", level: "N3", week: 6, day: 4,
    compound: "作品", reading: "さくひん",
    meaningEn: "work (of art)", meaningMy: "လက်ရာ",
    parts: [
      P("作", "make", "ပြုလုပ်သည်", ["サク", "サ"], ["つく・る"]),
      P("品", "goods, quality", "ပစ္စည်း", ["ヒン"], ["しな"]),
    ],
  },
  {
    id: "n3-k-shousetsu", level: "N3", week: 6, day: 4,
    compound: "小説", reading: "しょうせつ",
    meaningEn: "novel", meaningMy: "ဝတ္ထု",
    parts: [
      P("小", "small", "သေးငယ်သော", ["ショウ"], ["ちい・さい", "こ"]),
      P("説", "explain, theory", "ရှင်းပြသည်", ["セツ"], ["と・く"]),
    ],
  },
  // Week 6 · Day 5 — character & behaviour
  {
    id: "n3-k-shinsetsu", level: "N3", week: 6, day: 5,
    compound: "親切", reading: "しんせつ",
    meaningEn: "kindness", meaningMy: "ကြင်နာခြင်း",
    parts: [
      P("親", "parent, intimate", "မိဘ၊ ရင်းနှီးသော", ["シン"], ["おや", "した・しい"]),
      P("切", "cut, earnest", "ဖြတ်သည်", ["セツ"], ["き・る"]),
    ],
  },
  {
    id: "n3-k-shoujiki", level: "N3", week: 6, day: 5,
    compound: "正直", reading: "しょうじき",
    meaningEn: "honesty", meaningMy: "ရိုးသားခြင်း",
    parts: [
      P("正", "correct", "မှန်ကန်သော", ["セイ", "ショウ"], ["ただ・しい"]),
      P("直", "straight, fix", "ဖြောင့်သော၊ ပြင်သည်", ["チョク", "ジキ"], ["なお・す", "す・ぐ"]),
    ],
  },
  {
    id: "n3-k-gaman", level: "N3", week: 6, day: 5,
    compound: "我慢", reading: "がまん",
    meaningEn: "patience, putting up with", meaningMy: "သည်းခံခြင်း",
    parts: [P("我", "self", "ကိုယ်", ["ガ"], ["われ"]), P("慢", "lazy, endure", "ပေါ့ဆသော", ["マン"])],
  },
  {
    id: "n3-k-sunao", level: "N3", week: 6, day: 5,
    compound: "素直", reading: "すなお",
    meaningEn: "obedient, open-minded", meaningMy: "ရိုးရိုးဖြောင့်ဖြောင့် ရှိခြင်း",
    parts: [
      P("素", "element, plain", "မူလ၊ ရိုးရှင်းသော", ["ソ", "ス"], ["もと"]),
      P("直", "straight, fix", "ဖြောင့်သော၊ ပြင်သည်", ["チョク", "ジキ"], ["なお・す", "す・ぐ"]),
    ],
  },
  // Week 6 · Day 6 — adverbs & connectors
  {
    id: "n3-k-hitsuyou", level: "N3", week: 6, day: 6,
    compound: "必要", reading: "ひつよう",
    meaningEn: "necessity", meaningMy: "လိုအပ်ခြင်း",
    parts: [
      P("必", "certain", "မလွဲမသွေ", ["ヒツ"], ["かなら・ず"]),
      P("要", "need, main point", "လိုအပ်သည်", ["ヨウ"], ["い・る"]),
    ],
  },
  {
    id: "n3-k-kankei", level: "N3", week: 6, day: 6,
    compound: "関係", reading: "かんけい",
    meaningEn: "relationship, connection", meaningMy: "ဆက်စပ်မှု",
    parts: [
      P("関", "barrier, related", "ဂိတ်၊ ဆက်စပ်သည်", ["カン"], ["せき"]),
      P("係", "relate, in charge", "ဆက်စပ်သည်", ["ケイ"], ["かか・る", "かかり"]),
    ],
  },
  {
    id: "n3-k-kekkyoku", level: "N3", week: 6, day: 6,
    compound: "結局", reading: "けっきょく",
    meaningEn: "in the end", meaningMy: "နောက်ဆုံးတွင်",
    parts: [
      P("結", "tie", "ချည်နှောင်သည်", ["ケツ"], ["むす・ぶ"]),
      P("局", "office, bureau", "ရုံး၊ ဌာန", ["キョク"]),
    ],
  },
  {
    id: "n3-k-tokubetsu", level: "N3", week: 6, day: 6,
    compound: "特別", reading: "とくべつ",
    meaningEn: "special", meaningMy: "အထူး",
    parts: [
      P("特", "special", "အထူး", ["トク"]),
      P("別", "separate, another", "ခွဲခွာသည်၊ တခြား", ["ベツ"], ["わか・れる"]),
    ],
  },
];
