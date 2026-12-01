import { C } from "../kanjiTable";
import type { KanjiCard } from "../types";

// N4 Kanji: Memori's own plan (docs/n4-syllabus-map.md), 4 per study day:
// everyday N4 words, mostly compounds plus key verbs and adjectives. Burmese
// is a draft pending native review.

export const N4_KANJI: KanjiCard[] = [
  // ---- Week 1 「ふつうの話し方」, Day 1 · 家族と自分
  {
    id: "n4-k-jibun", level: "N4", week: 1, day: 1,
    compound: "自分", reading: "じぶん",
    meaningEn: "oneself", meaningMy: "မိမိကိုယ်တိုင်",
    parts: [C.自, C.分],
  },
  {
    id: "n4-k-kazoku", level: "N4", week: 1, day: 1,
    compound: "家族", reading: "かぞく",
    meaningEn: "family", meaningMy: "မိသားစု",
    parts: [C.家, C.族],
  },
  {
    id: "n4-k-oya", level: "N4", week: 1, day: 1,
    compound: "親", reading: "おや",
    meaningEn: "parent", meaningMy: "မိဘ",
    parts: [C.親],
  },
  {
    id: "n4-k-shujin", level: "N4", week: 1, day: 1,
    compound: "主人", reading: "しゅじん",
    meaningEn: "husband; master (of a house or shop)", meaningMy: "ခင်ပွန်း၊ အိမ်ရှင်",
    parts: [C.主, C.人],
  },
  // ---- Week 1 「ふつうの話し方」, Day 2 · できること
  {
    id: "n4-k-shiru", level: "N4", week: 1, day: 2,
    compound: "知る", reading: "しる",
    meaningEn: "to know; to find out", meaningMy: "သိသည်",
    parts: [C.知],
  },
  {
    id: "n4-k-omou", level: "N4", week: 1, day: 2,
    compound: "思う", reading: "おもう",
    meaningEn: "to think; to feel", meaningMy: "ထင်သည်",
    parts: [C.思],
  },
  {
    id: "n4-k-kangaeru", level: "N4", week: 1, day: 2,
    compound: "考える", reading: "かんがえる",
    meaningEn: "to think about; to consider", meaningMy: "စဉ်းစားသည်",
    parts: [C.考],
  },
  {
    id: "n4-k-kotaeru", level: "N4", week: 1, day: 2,
    compound: "答える", reading: "こたえる",
    meaningEn: "to answer", meaningMy: "ဖြေသည်",
    parts: [C.答],
  },
  // ---- Week 1 「ふつうの話し方」, Day 3 · これからの予定
  {
    id: "n4-k-yoshuu", level: "N4", week: 1, day: 3,
    compound: "予習", reading: "よしゅう",
    meaningEn: "preparing for a lesson", meaningMy: "ကြိုတင်လေ့လာခြင်း",
    parts: [C.予, C.習],
  },
  {
    id: "n4-k-keikaku", level: "N4", week: 1, day: 3,
    compound: "計画", reading: "けいかく",
    meaningEn: "plan; project", meaningMy: "စီမံကိန်း",
    parts: [C.計, C.画],
  },
  {
    id: "n4-k-iken", level: "N4", week: 1, day: 3,
    compound: "意見", reading: "いけん",
    meaningEn: "opinion", meaningMy: "ထင်မြင်ချက်",
    parts: [C.意, C.見],
  },
  {
    id: "n4-k-riyuu", level: "N4", week: 1, day: 3,
    compound: "理由", reading: "りゆう",
    meaningEn: "reason", meaningMy: "အကြောင်းပြချက်",
    parts: [C.理, C.由],
  },
  // ---- Week 1 「ふつうの話し方」, Day 4 · ときどき
  {
    id: "n4-k-sekai", level: "N4", week: 1, day: 4,
    compound: "世界", reading: "せかい",
    meaningEn: "world", meaningMy: "ကမ္ဘာ",
    parts: [C.世, C.界],
  },
  {
    id: "n4-k-shakai", level: "N4", week: 1, day: 4,
    compound: "社会", reading: "しゃかい",
    meaningEn: "society", meaningMy: "လူ့အဖွဲ့အစည်း",
    parts: [C.社, C.会],
  },
  {
    id: "n4-k-bunka", level: "N4", week: 1, day: 4,
    compound: "文化", reading: "ぶんか",
    meaningEn: "culture", meaningMy: "ယဉ်ကျေးမှု",
    parts: [C.文, C.化],
  },
  {
    id: "n4-k-shuukan", level: "N4", week: 1, day: 4,
    compound: "習慣", reading: "しゅうかん",
    meaningEn: "custom; habit", meaningMy: "ဓလေ့၊ အလေ့အထ",
    parts: [C.習, C.慣],
  },
  // ---- Week 1 「ふつうの話し方」, Day 5 · 理由を言う①
  {
    id: "n4-k-isogu", level: "N4", week: 1, day: 5,
    compound: "急ぐ", reading: "いそぐ",
    meaningEn: "to hurry", meaningMy: "အလျင်လိုသည်",
    parts: [C.急],
  },
  {
    id: "n4-k-hajimeru", level: "N4", week: 1, day: 5,
    compound: "始める", reading: "はじめる",
    meaningEn: "to begin (something)", meaningMy: "စတင်သည်",
    parts: [C.始],
  },
  {
    id: "n4-k-owaru", level: "N4", week: 1, day: 5,
    compound: "終わる", reading: "おわる",
    meaningEn: "to end; to finish", meaningMy: "ပြီးဆုံးသည်",
    parts: [C.終],
  },
  {
    id: "n4-k-hayai", level: "N4", week: 1, day: 5,
    compound: "早い", reading: "はやい",
    meaningEn: "early", meaningMy: "စောသော",
    parts: [C.早],
  },
  // ---- Week 1 「ふつうの話し方」, Day 6 · 理由を言う②
  {
    id: "n4-k-fuben", level: "N4", week: 1, day: 6,
    compound: "不便", reading: "ふべん",
    meaningEn: "inconvenient", meaningMy: "အဆင်မပြေသော",
    parts: [C.不, C.便],
  },
  {
    id: "n4-k-tokubetsu", level: "N4", week: 1, day: 6,
    compound: "特別", reading: "とくべつ",
    meaningEn: "special", meaningMy: "အထူး",
    parts: [C.特, C.別],
  },
  {
    id: "n4-k-taisetsu", level: "N4", week: 1, day: 6,
    compound: "大切", reading: "たいせつ",
    meaningEn: "important; precious", meaningMy: "အရေးကြီးသော၊ တန်ဖိုးထားရသော",
    parts: [C.大, C.切],
  },
  {
    id: "n4-k-muri", level: "N4", week: 1, day: 6,
    compound: "無理", reading: "むり",
    meaningEn: "impossible; unreasonable", meaningMy: "မဖြစ်နိုင်သော၊ အလွန်အကျွံဖြစ်သော",
    parts: [C.無, C.理],
  },
  // ---- Week 2 「あげる・もらう」, Day 1 · 貸し借り
  {
    id: "n4-k-okuru", level: "N4", week: 2, day: 1,
    compound: "送る", reading: "おくる",
    meaningEn: "to send; to see (someone) off", meaningMy: "ပို့သည်",
    parts: [C.送],
  },
  {
    id: "n4-k-kariru", level: "N4", week: 2, day: 1,
    compound: "借りる", reading: "かりる",
    meaningEn: "to borrow", meaningMy: "ငှားယူသည်",
    parts: [C.借],
  },
  {
    id: "n4-k-kasu", level: "N4", week: 2, day: 1,
    compound: "貸す", reading: "かす",
    meaningEn: "to lend", meaningMy: "ငှားပေးသည်",
    parts: [C.貸],
  },
  {
    id: "n4-k-kaesu", level: "N4", week: 2, day: 1,
    compound: "返す", reading: "かえす",
    meaningEn: "to give back; to return", meaningMy: "ပြန်ပေးသည်",
    parts: [C.返],
  },
  // ---- Week 2 「あげる・もらう」, Day 2 · プレゼント
  {
    id: "n4-k-shinamono", level: "N4", week: 2, day: 2,
    compound: "品物", reading: "しなもの",
    meaningEn: "goods; article", meaningMy: "ကုန်ပစ္စည်း",
    parts: [C.品, C.物],
  },
  {
    id: "n4-k-shashin", level: "N4", week: 2, day: 2,
    compound: "写真", reading: "しゃしん",
    meaningEn: "photograph", meaningMy: "ဓာတ်ပုံ",
    parts: [C.写, C.真],
  },
  {
    id: "n4-k-eiga", level: "N4", week: 2, day: 2,
    compound: "映画", reading: "えいが",
    meaningEn: "film; movie", meaningMy: "ရုပ်ရှင်",
    parts: [C.映, C.画],
  },
  {
    id: "n4-k-ongaku", level: "N4", week: 2, day: 2,
    compound: "音楽", reading: "おんがく",
    meaningEn: "music", meaningMy: "ဂီတ",
    parts: [C.音, C.楽],
  },
  // ---- Week 2 「あげる・もらう」, Day 3 · 会社の人
  {
    id: "n4-k-senpai", level: "N4", week: 2, day: 3,
    compound: "先輩", reading: "せんぱい",
    meaningEn: "senior (at school or work)", meaningMy: "(ကျောင်း၊ အလုပ်) အကြီး",
    parts: [C.先, C.輩],
  },
  {
    id: "n4-k-buchou", level: "N4", week: 2, day: 3,
    compound: "部長", reading: "ぶちょう",
    meaningEn: "department manager", meaningMy: "ဌာနမှူး",
    parts: [C.部, C.長],
  },
  {
    id: "n4-k-shain", level: "N4", week: 2, day: 3,
    compound: "社員", reading: "しゃいん",
    meaningEn: "company employee", meaningMy: "ကုမ္ပဏီဝန်ထမ်း",
    parts: [C.社, C.員],
  },
  {
    id: "n4-k-tenin", level: "N4", week: 2, day: 3,
    compound: "店員", reading: "てんいん",
    meaningEn: "shop assistant", meaningMy: "အရောင်းဝန်ထမ်း",
    parts: [C.店, C.員],
  },
  // ---- Week 2 「あげる・もらう」, Day 4 · 習いごと
  {
    id: "n4-k-oshieru", level: "N4", week: 2, day: 4,
    compound: "教える", reading: "おしえる",
    meaningEn: "to teach; to tell", meaningMy: "သင်ပေးသည်၊ ပြောပြသည်",
    parts: [C.教],
  },
  {
    id: "n4-k-narau", level: "N4", week: 2, day: 4,
    compound: "習う", reading: "ならう",
    meaningEn: "to learn (from someone)", meaningMy: "(တစ်ဦးထံမှ) သင်ယူသည်",
    parts: [C.習],
  },
  {
    id: "n4-k-benkyou", level: "N4", week: 2, day: 4,
    compound: "勉強", reading: "べんきょう",
    meaningEn: "study", meaningMy: "စာလေ့လာခြင်း",
    parts: [C.勉, C.強],
  },
  {
    id: "n4-k-kenkyuu", level: "N4", week: 2, day: 4,
    compound: "研究", reading: "けんきゅう",
    meaningEn: "research", meaningMy: "သုတေသန",
    parts: [C.研, C.究],
  },
  // ---- Week 2 「あげる・もらう」, Day 5 · お客さん
  {
    id: "n4-k-kyaku", level: "N4", week: 2, day: 5,
    compound: "客", reading: "きゃく",
    meaningEn: "customer; guest", meaningMy: "ဖောက်သည်၊ ဧည့်သည်",
    parts: [C.客],
  },
  {
    id: "n4-k-shoutai", level: "N4", week: 2, day: 5,
    compound: "招待", reading: "しょうたい",
    meaningEn: "invitation", meaningMy: "ဖိတ်ကြားခြင်း",
    parts: [C.招, C.待],
  },
  {
    id: "n4-k-setsumei", level: "N4", week: 2, day: 5,
    compound: "説明", reading: "せつめい",
    meaningEn: "explanation", meaningMy: "ရှင်းပြခြင်း",
    parts: [C.説, C.明],
  },
  {
    id: "n4-k-shoukai", level: "N4", week: 2, day: 5,
    compound: "紹介", reading: "しょうかい",
    meaningEn: "introduction", meaningMy: "မိတ်ဆက်ခြင်း",
    parts: [C.紹, C.介],
  },
  // ---- Week 2 「あげる・もらう」, Day 6 · ていねいに
  {
    id: "n4-k-shinsetsu", level: "N4", week: 2, day: 6,
    compound: "親切", reading: "しんせつ",
    meaningEn: "kind", meaningMy: "ကြင်နာသော",
    parts: [C.親, C.切],
  },
  {
    id: "n4-k-teinei", level: "N4", week: 2, day: 6,
    compound: "丁寧", reading: "ていねい",
    meaningEn: "polite; careful", meaningMy: "ယဉ်ကျေးသော၊ သေချာသေသပ်သော",
    parts: [C.丁, C.寧],
  },
  {
    id: "n4-k-tadashii", level: "N4", week: 2, day: 6,
    compound: "正しい", reading: "ただしい",
    meaningEn: "correct; right", meaningMy: "မှန်ကန်သော",
    parts: [C.正],
  },
  {
    id: "n4-k-chuui", level: "N4", week: 2, day: 6,
    compound: "注意", reading: "ちゅうい",
    meaningEn: "attention; caution", meaningMy: "သတိထားခြင်း",
    parts: [C.注, C.意],
  },
  // ---- Week 3 「もしも」, Day 1 · 季節
  {
    id: "n4-k-taifuu", level: "N4", week: 3, day: 1,
    compound: "台風", reading: "たいふう",
    meaningEn: "typhoon", meaningMy: "တိုင်ဖွန်း မုန်တိုင်း",
    parts: [C.台, C.風],
  },
  {
    id: "n4-k-kisetsu", level: "N4", week: 3, day: 1,
    compound: "季節", reading: "きせつ",
    meaningEn: "season", meaningMy: "ရာသီ",
    parts: [C.季, C.節],
  },
  {
    id: "n4-k-atsui", level: "N4", week: 3, day: 1,
    compound: "暑い", reading: "あつい",
    meaningEn: "hot (weather)", meaningMy: "(ရာသီဥတု) ပူသော",
    parts: [C.暑],
  },
  {
    id: "n4-k-samui", level: "N4", week: 3, day: 1,
    compound: "寒い", reading: "さむい",
    meaningEn: "cold (weather)", meaningMy: "(ရာသီဥတု) အေးသော",
    parts: [C.寒],
  },
  // ---- Week 3 「もしも」, Day 2 · 旅行の計画
  {
    id: "n4-k-ryokou", level: "N4", week: 3, day: 2,
    compound: "旅行", reading: "りょこう",
    meaningEn: "travel; trip", meaningMy: "ခရီးသွားခြင်း",
    parts: [C.旅, C.行],
  },
  {
    id: "n4-k-shuppatsu", level: "N4", week: 3, day: 2,
    compound: "出発", reading: "しゅっぱつ",
    meaningEn: "departure", meaningMy: "ထွက်ခွာခြင်း",
    parts: [C.出, C.発],
  },
  {
    id: "n4-k-chizu", level: "N4", week: 3, day: 2,
    compound: "地図", reading: "ちず",
    meaningEn: "map", meaningMy: "မြေပုံ",
    parts: [C.地, C.図],
  },
  {
    id: "n4-k-kenbutsu", level: "N4", week: 3, day: 2,
    compound: "見物", reading: "けんぶつ",
    meaningEn: "sightseeing", meaningMy: "လှည့်လည်ကြည့်ရှုခြင်း",
    parts: [C.見, C.物],
  },
  // ---- Week 3 「もしも」, Day 3 · 交通
  {
    id: "n4-k-unten", level: "N4", week: 3, day: 3,
    compound: "運転", reading: "うんてん",
    meaningEn: "driving", meaningMy: "(ယာဉ်) မောင်းနှင်ခြင်း",
    parts: [C.運, C.転],
  },
  {
    id: "n4-k-douro", level: "N4", week: 3, day: 3,
    compound: "道路", reading: "どうろ",
    meaningEn: "road", meaningMy: "လမ်းမ",
    parts: [C.道, C.路],
  },
  {
    id: "n4-k-koutsuu", level: "N4", week: 3, day: 3,
    compound: "交通", reading: "こうつう",
    meaningEn: "traffic; transport", meaningMy: "ယာဉ်သွားလာမှု၊ သယ်ယူပို့ဆောင်ရေး",
    parts: [C.交, C.通],
  },
  {
    id: "n4-k-jitensha", level: "N4", week: 3, day: 3,
    compound: "自転車", reading: "じてんしゃ",
    meaningEn: "bicycle", meaningMy: "စက်ဘီး",
    parts: [C.自, C.転, C.車],
  },
  // ---- Week 3 「もしも」, Day 4 · 病気
  {
    id: "n4-k-byouki", level: "N4", week: 3, day: 4,
    compound: "病気", reading: "びょうき",
    meaningEn: "illness", meaningMy: "ရောဂါ",
    parts: [C.病, C.気],
  },
  {
    id: "n4-k-isha", level: "N4", week: 3, day: 4,
    compound: "医者", reading: "いしゃ",
    meaningEn: "doctor", meaningMy: "ဆရာဝန်",
    parts: [C.医, C.者],
  },
  {
    id: "n4-k-kusuri", level: "N4", week: 3, day: 4,
    compound: "薬", reading: "くすり",
    meaningEn: "medicine", meaningMy: "ဆေး",
    parts: [C.薬],
  },
  {
    id: "n4-k-guai", level: "N4", week: 3, day: 4,
    compound: "具合", reading: "ぐあい",
    meaningEn: "condition (of health or things)", meaningMy: "(ကျန်းမာရေး) အခြေအနေ",
    parts: [C.具, C.合],
  },
  // ---- Week 3 「もしも」, Day 5 · 気持ち
  {
    id: "n4-k-anshin", level: "N4", week: 3, day: 5,
    compound: "安心", reading: "あんしん",
    meaningEn: "relief; peace of mind", meaningMy: "စိတ်အေးခြင်း",
    parts: [C.安, C.心],
  },
  {
    id: "n4-k-shinpai", level: "N4", week: 3, day: 5,
    compound: "心配", reading: "しんぱい",
    meaningEn: "worry", meaningMy: "စိုးရိမ်ခြင်း",
    parts: [C.心, C.配],
  },
  {
    id: "n4-k-fuan", level: "N4", week: 3, day: 5,
    compound: "不安", reading: "ふあん",
    meaningEn: "anxiety; unease", meaningMy: "စိတ်မလုံခြုံခြင်း",
    parts: [C.不, C.安],
  },
  {
    id: "n4-k-daijoubu", level: "N4", week: 3, day: 5,
    compound: "大丈夫", reading: "だいじょうぶ",
    meaningEn: "all right; OK", meaningMy: "အဆင်ပြေသော",
    parts: [C.大, C.丈, C.夫],
  },
  // ---- Week 3 「もしも」, Day 6 · 決める
  {
    id: "n4-k-kimeru", level: "N4", week: 3, day: 6,
    compound: "決める", reading: "きめる",
    meaningEn: "to decide", meaningMy: "ဆုံးဖြတ်သည်",
    parts: [C.決],
  },
  {
    id: "n4-k-tomeru", level: "N4", week: 3, day: 6,
    compound: "止める", reading: "とめる",
    meaningEn: "to stop (something)", meaningMy: "ရပ်တန့်စေသည်",
    parts: [C.止],
  },
  {
    id: "n4-k-tsuzukeru", level: "N4", week: 3, day: 6,
    compound: "続ける", reading: "つづける",
    meaningEn: "to continue (something)", meaningMy: "ဆက်လုပ်သည်",
    parts: [C.続],
  },
  {
    id: "n4-k-kaeru", level: "N4", week: 3, day: 6,
    compound: "変える", reading: "かえる",
    meaningEn: "to change (something)", meaningMy: "ပြောင်းလဲသည်",
    parts: [C.変],
  },
  // ---- Week 4 「準備」, Day 1 · 家事
  {
    id: "n4-k-kaji", level: "N4", week: 4, day: 1,
    compound: "家事", reading: "かじ",
    meaningEn: "housework", meaningMy: "အိမ်အလုပ်",
    parts: [C.家, C.事],
  },
  {
    id: "n4-k-youi", level: "N4", week: 4, day: 1,
    compound: "用意", reading: "ようい",
    meaningEn: "preparation", meaningMy: "ပြင်ဆင်ခြင်း",
    parts: [C.用, C.意],
  },
  {
    id: "n4-k-souji", level: "N4", week: 4, day: 1,
    compound: "掃除", reading: "そうじ",
    meaningEn: "cleaning", meaningMy: "သန့်ရှင်းရေးလုပ်ခြင်း",
    parts: [C.掃, C.除],
  },
  {
    id: "n4-k-sentaku", level: "N4", week: 4, day: 1,
    compound: "洗濯", reading: "せんたく",
    meaningEn: "laundry; washing", meaningMy: "အဝတ်လျှော်ခြင်း",
    parts: [C.洗, C.濯],
  },
  // ---- Week 4 「準備」, Day 2 · 開ける・閉める
  {
    id: "n4-k-aku", level: "N4", week: 4, day: 2,
    compound: "開く", reading: "あく",
    meaningEn: "to open (by itself)", meaningMy: "ပွင့်သည်",
    parts: [C.開],
  },
  {
    id: "n4-k-shimeru", level: "N4", week: 4, day: 2,
    compound: "閉める", reading: "しめる",
    meaningEn: "to close; to shut (something)", meaningMy: "ပိတ်သည်",
    parts: [C.閉],
  },
  {
    id: "n4-k-ireru", level: "N4", week: 4, day: 2,
    compound: "入れる", reading: "いれる",
    meaningEn: "to put in", meaningMy: "ထည့်သည်",
    parts: [C.入],
  },
  {
    id: "n4-k-kesu", level: "N4", week: 4, day: 2,
    compound: "消す", reading: "けす",
    meaningEn: "to turn off; to erase", meaningMy: "(မီး) ပိတ်သည်၊ ဖျက်သည်",
    parts: [C.消],
  },
  // ---- Week 4 「準備」, Day 3 · 家の中
  {
    id: "n4-k-tatemono", level: "N4", week: 4, day: 3,
    compound: "建物", reading: "たてもの",
    meaningEn: "building", meaningMy: "အဆောက်အအုံ",
    parts: [C.建, C.物],
  },
  {
    id: "n4-k-daidokoro", level: "N4", week: 4, day: 3,
    compound: "台所", reading: "だいどころ",
    meaningEn: "kitchen", meaningMy: "မီးဖိုချောင်",
    parts: [C.台, C.所],
  },
  {
    id: "n4-k-genkan", level: "N4", week: 4, day: 3,
    compound: "玄関", reading: "げんかん",
    meaningEn: "entrance hall (of a house)", meaningMy: "အိမ်ဝင်ပေါက်",
    parts: [C.玄, C.関],
  },
  {
    id: "n4-k-nikai", level: "N4", week: 4, day: 3,
    compound: "二階", reading: "にかい",
    meaningEn: "second floor; upstairs", meaningMy: "ဒုတိယထပ်၊ အပေါ်ထပ်",
    parts: [C.二, C.階],
  },
  // ---- Week 4 「準備」, Day 4 · 動かす
  {
    id: "n4-k-hakobu", level: "N4", week: 4, day: 4,
    compound: "運ぶ", reading: "はこぶ",
    meaningEn: "to carry", meaningMy: "သယ်ဆောင်သည်",
    parts: [C.運],
  },
  {
    id: "n4-k-ugoku", level: "N4", week: 4, day: 4,
    compound: "動く", reading: "うごく",
    meaningEn: "to move; to work (of a machine)", meaningMy: "လှုပ်ရှားသည်၊ (စက်) အလုပ်လုပ်သည်",
    parts: [C.動],
  },
  {
    id: "n4-k-tomaru", level: "N4", week: 4, day: 4,
    compound: "止まる", reading: "とまる",
    meaningEn: "to stop (by itself)", meaningMy: "ရပ်သည်",
    parts: [C.止],
  },
  {
    id: "n4-k-atsumeru", level: "N4", week: 4, day: 4,
    compound: "集める", reading: "あつめる",
    meaningEn: "to collect; to gather", meaningMy: "စုဆောင်းသည်",
    parts: [C.集],
  },
  // ---- Week 4 「準備」, Day 5 · 服
  {
    id: "n4-k-youfuku", level: "N4", week: 4, day: 5,
    compound: "洋服", reading: "ようふく",
    meaningEn: "(Western) clothes", meaningMy: "အနောက်တိုင်း အဝတ်အစား",
    parts: [C.洋, C.服],
  },
  {
    id: "n4-k-kimono", level: "N4", week: 4, day: 5,
    compound: "着物", reading: "きもの",
    meaningEn: "kimono", meaningMy: "ဂျပန် ရိုးရာ ဝတ်စုံ",
    parts: [C.着, C.物],
  },
  {
    id: "n4-k-kiru", level: "N4", week: 4, day: 5,
    compound: "着る", reading: "きる",
    meaningEn: "to put on; to wear (on the body)", meaningMy: "(အင်္ကျီ) ဝတ်သည်",
    parts: [C.着],
  },
  {
    id: "n4-k-iro", level: "N4", week: 4, day: 5,
    compound: "色", reading: "いろ",
    meaningEn: "colour", meaningMy: "အရောင်",
    parts: [C.色],
  },
  // ---- Week 4 「準備」, Day 6 · 色
  {
    id: "n4-k-kuroi", level: "N4", week: 4, day: 6,
    compound: "黒い", reading: "くろい",
    meaningEn: "black", meaningMy: "မည်းသော",
    parts: [C.黒],
  },
  {
    id: "n4-k-akai", level: "N4", week: 4, day: 6,
    compound: "赤い", reading: "あかい",
    meaningEn: "red", meaningMy: "နီသော",
    parts: [C.赤],
  },
  {
    id: "n4-k-aoi", level: "N4", week: 4, day: 6,
    compound: "青い", reading: "あおい",
    meaningEn: "blue", meaningMy: "ပြာသော",
    parts: [C.青],
  },
  {
    id: "n4-k-chairo", level: "N4", week: 4, day: 6,
    compound: "茶色", reading: "ちゃいろ",
    meaningEn: "brown", meaningMy: "အညိုရောင်",
    parts: [C.茶, C.色],
  },
  // ---- Week 5 「ようす・うわさ」, Day 1 · ようす
  {
    id: "n4-k-kibun", level: "N4", week: 5, day: 1,
    compound: "気分", reading: "きぶん",
    meaningEn: "mood; how one feels", meaningMy: "စိတ်အခြေအနေ",
    parts: [C.気, C.分],
  },
  {
    id: "n4-k-koe", level: "N4", week: 5, day: 1,
    compound: "声", reading: "こえ",
    meaningEn: "voice", meaningMy: "(လူ၊ တိရစ္ဆာန်) အသံ",
    parts: [C.声],
  },
  {
    id: "n4-k-oto", level: "N4", week: 5, day: 1,
    compound: "音", reading: "おと",
    meaningEn: "sound; noise", meaningMy: "(ပစ္စည်း) အသံ",
    parts: [C.音],
  },
  {
    id: "n4-k-kimochi", level: "N4", week: 5, day: 1,
    compound: "気持ち", reading: "きもち",
    meaningEn: "feeling", meaningMy: "ခံစားချက်",
    parts: [C.気, C.持],
  },
  // ---- Week 5 「ようす・うわさ」, Day 2 · 読む・書く
  {
    id: "n4-k-shinbun", level: "N4", week: 5, day: 2,
    compound: "新聞", reading: "しんぶん",
    meaningEn: "newspaper", meaningMy: "သတင်းစာ",
    parts: [C.新, C.聞],
  },
  {
    id: "n4-k-moji", level: "N4", week: 5, day: 2,
    compound: "文字", reading: "もじ",
    meaningEn: "letter; written character", meaningMy: "စာလုံး",
    parts: [C.文, C.字],
  },
  {
    id: "n4-k-kanji", level: "N4", week: 5, day: 2,
    compound: "漢字", reading: "かんじ",
    meaningEn: "kanji (Chinese characters)", meaningMy: "ခန်းဂျီး (တရုတ်အက္ခရာ)",
    parts: [C.漢, C.字],
  },
  {
    id: "n4-k-sakubun", level: "N4", week: 5, day: 2,
    compound: "作文", reading: "さくぶん",
    meaningEn: "composition; essay", meaningMy: "စာစီစာကုံး",
    parts: [C.作, C.文],
  },
  // ---- Week 5 「ようす・うわさ」, Day 3 · くらし
  {
    id: "n4-k-seikatsu", level: "N4", week: 5, day: 3,
    compound: "生活", reading: "せいかつ",
    meaningEn: "daily life; living", meaningMy: "နေထိုင်မှုဘဝ",
    parts: [C.生, C.活],
  },
  {
    id: "n4-k-sewa", level: "N4", week: 5, day: 3,
    compound: "世話", reading: "せわ",
    meaningEn: "care; looking after", meaningMy: "ပြုစုစောင့်ရှောက်ခြင်း",
    parts: [C.世, C.話],
  },
  {
    id: "n4-k-shourai", level: "N4", week: 5, day: 3,
    compound: "将来", reading: "しょうらい",
    meaningEn: "the future", meaningMy: "အနာဂတ်",
    parts: [C.将, C.来],
  },
  {
    id: "n4-k-yume", level: "N4", week: 5, day: 3,
    compound: "夢", reading: "ゆめ",
    meaningEn: "dream", meaningMy: "အိပ်မက်၊ ရည်မှန်းချက်",
    parts: [C.夢],
  },
  // ---- Week 5 「ようす・うわさ」, Day 4 · 動物
  {
    id: "n4-k-doubutsu", level: "N4", week: 5, day: 4,
    compound: "動物", reading: "どうぶつ",
    meaningEn: "animal", meaningMy: "တိရစ္ဆာန်",
    parts: [C.動, C.物],
  },
  {
    id: "n4-k-tori", level: "N4", week: 5, day: 4,
    compound: "鳥", reading: "とり",
    meaningEn: "bird", meaningMy: "ငှက်",
    parts: [C.鳥],
  },
  {
    id: "n4-k-inu", level: "N4", week: 5, day: 4,
    compound: "犬", reading: "いぬ",
    meaningEn: "dog", meaningMy: "ခွေး",
    parts: [C.犬],
  },
  {
    id: "n4-k-hanami", level: "N4", week: 5, day: 4,
    compound: "花見", reading: "はなみ",
    meaningEn: "cherry-blossom viewing", meaningMy: "ချယ်ရီပန်း ကြည့်ပွဲ",
    parts: [C.花, C.見],
  },
  // ---- Week 5 「ようす・うわさ」, Day 5 · 自然
  {
    id: "n4-k-umi", level: "N4", week: 5, day: 5,
    compound: "海", reading: "うみ",
    meaningEn: "sea", meaningMy: "ပင်လယ်",
    parts: [C.海],
  },
  {
    id: "n4-k-mori", level: "N4", week: 5, day: 5,
    compound: "森", reading: "もり",
    meaningEn: "forest", meaningMy: "သစ်တော",
    parts: [C.森],
  },
  {
    id: "n4-k-hayashi", level: "N4", week: 5, day: 5,
    compound: "林", reading: "はやし",
    meaningEn: "woods; grove", meaningMy: "တောအုပ်",
    parts: [C.林],
  },
  {
    id: "n4-k-ike", level: "N4", week: 5, day: 5,
    compound: "池", reading: "いけ",
    meaningEn: "pond", meaningMy: "ရေကန်",
    parts: [C.池],
  },
  // ---- Week 5 「ようす・うわさ」, Day 6 · ようすを言う
  {
    id: "n4-k-futoi", level: "N4", week: 5, day: 6,
    compound: "太い", reading: "ふとい",
    meaningEn: "thick; fat", meaningMy: "တုတ်သော",
    parts: [C.太],
  },
  {
    id: "n4-k-mijikai", level: "N4", week: 5, day: 6,
    compound: "短い", reading: "みじかい",
    meaningEn: "short", meaningMy: "တိုသော",
    parts: [C.短],
  },
  {
    id: "n4-k-kurai", level: "N4", week: 5, day: 6,
    compound: "暗い", reading: "くらい",
    meaningEn: "dark", meaningMy: "မှောင်သော",
    parts: [C.暗],
  },
  {
    id: "n4-k-akarui", level: "N4", week: 5, day: 6,
    compound: "明るい", reading: "あかるい",
    meaningEn: "bright; cheerful", meaningMy: "လင်းသော၊ ရွှင်ပျသော",
    parts: [C.明],
  },
  // ---- Week 6 「される・させる」, Day 1 · 仕事
  {
    id: "n4-k-shigoto", level: "N4", week: 6, day: 1,
    compound: "仕事", reading: "しごと",
    meaningEn: "work; job", meaningMy: "အလုပ်",
    parts: [C.仕, C.事],
  },
  {
    id: "n4-k-koujou", level: "N4", week: 6, day: 1,
    compound: "工場", reading: "こうじょう",
    meaningEn: "factory", meaningMy: "စက်ရုံ",
    parts: [C.工, C.場],
  },
  {
    id: "n4-k-sangyou", level: "N4", week: 6, day: 1,
    compound: "産業", reading: "さんぎょう",
    meaningEn: "industry", meaningMy: "စက်မှုလုပ်ငန်း",
    parts: [C.産, C.業],
  },
  {
    id: "n4-k-shachou", level: "N4", week: 6, day: 1,
    compound: "社長", reading: "しゃちょう",
    meaningEn: "company president", meaningMy: "ကုမ္ပဏီ ဥက္ကဋ္ဌ",
    parts: [C.社, C.長],
  },
  // ---- Week 6 「される・させる」, Day 2 · 運動
  {
    id: "n4-k-shiai", level: "N4", week: 6, day: 2,
    compound: "試合", reading: "しあい",
    meaningEn: "match; game", meaningMy: "ပြိုင်ပွဲ",
    parts: [C.試, C.合],
  },
  {
    id: "n4-k-undou", level: "N4", week: 6, day: 2,
    compound: "運動", reading: "うんどう",
    meaningEn: "exercise; sport", meaningMy: "လေ့ကျင့်ခန်း၊ အားကစား",
    parts: [C.運, C.動],
  },
  {
    id: "n4-k-hashiru", level: "N4", week: 6, day: 2,
    compound: "走る", reading: "はしる",
    meaningEn: "to run", meaningMy: "ပြေးသည်",
    parts: [C.走],
  },
  {
    id: "n4-k-aruku", level: "N4", week: 6, day: 2,
    compound: "歩く", reading: "あるく",
    meaningEn: "to walk", meaningMy: "လမ်းလျှောက်သည်",
    parts: [C.歩],
  },
  // ---- Week 6 「される・させる」, Day 3 · 学校
  {
    id: "n4-k-kyoushitsu", level: "N4", week: 6, day: 3,
    compound: "教室", reading: "きょうしつ",
    meaningEn: "classroom", meaningMy: "စာသင်ခန်း",
    parts: [C.教, C.室],
  },
  {
    id: "n4-k-kyoukasho", level: "N4", week: 6, day: 3,
    compound: "教科書", reading: "きょうかしょ",
    meaningEn: "textbook", meaningMy: "ပြဋ္ဌာန်းစာအုပ်",
    parts: [C.教, C.科, C.書],
  },
  {
    id: "n4-k-shitsumon", level: "N4", week: 6, day: 3,
    compound: "質問", reading: "しつもん",
    meaningEn: "question", meaningMy: "မေးခွန်း",
    parts: [C.質, C.問],
  },
  {
    id: "n4-k-toshokan", level: "N4", week: 6, day: 3,
    compound: "図書館", reading: "としょかん",
    meaningEn: "library", meaningMy: "စာကြည့်တိုက်",
    parts: [C.図, C.書, C.館],
  },
  // ---- Week 6 「される・させる」, Day 4 · 町の施設
  {
    id: "n4-k-ginkou", level: "N4", week: 6, day: 4,
    compound: "銀行", reading: "ぎんこう",
    meaningEn: "bank", meaningMy: "ဘဏ်",
    parts: [C.銀, C.行],
  },
  {
    id: "n4-k-byouin", level: "N4", week: 6, day: 4,
    compound: "病院", reading: "びょういん",
    meaningEn: "hospital", meaningMy: "ဆေးရုံ",
    parts: [C.病, C.院],
  },
  {
    id: "n4-k-yuubinkyoku", level: "N4", week: 6, day: 4,
    compound: "郵便局", reading: "ゆうびんきょく",
    meaningEn: "post office", meaningMy: "စာတိုက်",
    parts: [C.郵, C.便, C.局],
  },
  {
    id: "n4-k-bijutsukan", level: "N4", week: 6, day: 4,
    compound: "美術館", reading: "びじゅつかん",
    meaningEn: "art museum", meaningMy: "အနုပညာ ပြတိုက်",
    parts: [C.美, C.術, C.館],
  },
  // ---- Week 6 「される・させる」, Day 5 · 売り買い
  {
    id: "n4-k-uru", level: "N4", week: 6, day: 5,
    compound: "売る", reading: "うる",
    meaningEn: "to sell", meaningMy: "ရောင်းသည်",
    parts: [C.売],
  },
  {
    id: "n4-k-kaimono", level: "N4", week: 6, day: 5,
    compound: "買い物", reading: "かいもの",
    meaningEn: "shopping", meaningMy: "ဈေးဝယ်ခြင်း",
    parts: [C.買, C.物],
  },
  {
    id: "n4-k-yuumei", level: "N4", week: 6, day: 5,
    compound: "有名", reading: "ゆうめい",
    meaningEn: "famous", meaningMy: "နာမည်ကြီးသော",
    parts: [C.有, C.名],
  },
  {
    id: "n4-k-omoi", level: "N4", week: 6, day: 5,
    compound: "重い", reading: "おもい",
    meaningEn: "heavy", meaningMy: "လေးသော",
    parts: [C.重],
  },
  // ---- Week 6 「される・させる」, Day 6 · 人生
  {
    id: "n4-k-shinu", level: "N4", week: 6, day: 6,
    compound: "死ぬ", reading: "しぬ",
    meaningEn: "to die", meaningMy: "သေဆုံးသည်",
    parts: [C.死],
  },
  {
    id: "n4-k-umareru", level: "N4", week: 6, day: 6,
    compound: "生まれる", reading: "うまれる",
    meaningEn: "to be born", meaningMy: "မွေးဖွားသည်",
    parts: [C.生],
  },
  {
    id: "n4-k-sumu", level: "N4", week: 6, day: 6,
    compound: "住む", reading: "すむ",
    meaningEn: "to live (somewhere)", meaningMy: "နေထိုင်သည်",
    parts: [C.住],
  },
  {
    id: "n4-k-okiru", level: "N4", week: 6, day: 6,
    compound: "起きる", reading: "おきる",
    meaningEn: "to get up; to wake up", meaningMy: "အိပ်ရာထသည်",
    parts: [C.起],
  },
];
