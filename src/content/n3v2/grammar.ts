// N3 grammar v2: follows 総まとめ N3 文法 day by day (docs/n3-grammar-map.md).
// Written week by week; not shipped until all six weeks are done, then it
// replaces src/content/n3/grammar.ts. Kept patterns reuse their ids.
// 8 questions per pattern: q1–q5 問題1 (文法形式の判断), q6–q8 問題2 (文の組み立て).
// Original sentences. Burmese text is a draft until reviewed by a native speaker.

import type { GrammarPattern } from "../types";

export const N3_GRAMMAR_V2: GrammarPattern[] = [
  // ------------------------------------------------------------ W1 D1 ---
  {
    id: "n3-g-sasete-moraemasenka", level: "N3", week: 1, day: 1,
    pattern: "〜(さ)せてもらえませんか", formation: "V-使役て形 + もらえますか／もらえませんか（休む→休ませてもらえませんか）",
    meaningEn: "could you let me ~? (asking permission)", meaningMy: "~ခွင့် ပေးနိုင်မလား (ခွင့်တောင်းခြင်း)",
    explanationEn: "The causative て-form + もらえますか／もらえませんか asks the listener to let you do something. The negative もらえませんか sounds softer than もらえますか, and both are softer than 〜させてください: 明日、休ませてもらえませんか (Could you let me take tomorrow off?).",
    explanationMy: "使役 て-ပုံစံ + もらえますか／もらえませんか က ကိုယ်တိုင် တစ်ခုခု လုပ်ခွင့် ပေးဖို့ တစ်ဖက်လူကို တောင်းတာပါ။ အငြင်းပုံစံ もらえませんか က もらえますか ထက် ပိုနူးညံ့ပြီး နှစ်ခုလုံးက 〜させてください ထက် ပိုယဉ်ကျေးပါတယ်: 明日、休ませてもらえませんか (မနက်ဖြန် ခွင့်ယူခွင့် ပေးနိုင်မလား)။",
    questions: [
      { id: "n3-g-sasete-moraemasenka-q1", sentence: "すみません、気分が悪いので、少し（　）もらえませんか。", options: ["休んで", "休ませて", "休まれて", "休めて"], answer: 1, full: "すみません、気分が悪いので、少し休ませてもらえませんか。", translationEn: "Excuse me, I feel unwell. Could you let me rest a little?", translationMy: "တစ်ဆိတ်လောက်၊ နေမကောင်းလို့ ခဏ နားခွင့် ပေးနိုင်မလား။" },
      { id: "n3-g-sasete-moraemasenka-q2", sentence: "その仕事、私に（　）もらえませんか。ぜひやってみたいんです。", options: ["やって", "やらせて", "やられて", "やりて"], answer: 1, full: "その仕事、私にやらせてもらえませんか。ぜひやってみたいんです。", translationEn: "Could you let me do that job? I'd really like to try.", translationMy: "အဲဒီ အလုပ်ကို ကျွန်တော့်ကို လုပ်ခွင့် ပေးနိုင်မလား။ မဖြစ်မနေ လုပ်ကြည့်ချင်လို့ပါ။" },
      { id: "n3-g-sasete-moraemasenka-q3", sentence: "今日は用事があるので、早めに（　）。", options: ["帰らせてもらえませんか", "帰りてもらえませんか", "帰られてもらえませんか", "帰りさせてもらえませんか"], answer: 0, full: "今日は用事があるので、早めに帰らせてもらえませんか。", translationEn: "I have something on today. Could you let me leave early?", translationMy: "ဒီနေ့ ကိစ္စ ရှိလို့ စောစော ပြန်ခွင့် ပေးနိုင်မလား။" },
      { id: "n3-g-sasete-moraemasenka-q4", sentence: "店員さん、このシャツ、ちょっと（　）もらえませんか。サイズを確かめたいんです。", options: ["着させて", "着られさせて", "着させられ", "着りさせて"], answer: 0, full: "店員さん、このシャツ、ちょっと着させてもらえませんか。サイズを確かめたいんです。", translationEn: "Excuse me, could you let me try this shirt on? I want to check the size.", translationMy: "ဝန်ထမ်းရေ၊ ဒီ ရှပ်အင်္ကျီကို ခဏ ဝတ်ကြည့်ခွင့် ပေးနိုင်မလား။ အရွယ်အစား စစ်ချင်လို့ပါ။" },
      { id: "n3-g-sasete-moraemasenka-q5", sentence: "部長、その会議で私にも意見を（　）もらえませんか。", options: ["言わせて", "言いさせて", "言わさせて", "言わせれて"], answer: 0, full: "部長、その会議で私にも意見を言わせてもらえませんか。", translationEn: "Sir, could you let me give my opinion at that meeting too?", translationMy: "ဌာနမှူး၊ အဲဒီ အစည်းအဝေးမှာ ကျွန်တော့်ကိုလည်း အမြင် ပြောခွင့် ပေးနိုင်မလား။" },
      { id: "n3-g-sasete-moraemasenka-q6", sentence: "すみません、＿＿＿＿★＿＿＿＿＿＿＿か。", options: ["この電話を", "ません", "使わせて", "もらえ"], answer: 2, full: "すみません、この電話を使わせてもらえませんか。", translationEn: "Excuse me, could you let me use this phone?", translationMy: "တစ်ဆိတ်လောက်၊ ဒီ ဖုန်းကို သုံးခွင့် ပေးနိုင်မလား။", order: [0, 2, 3, 1] },
      { id: "n3-g-sasete-moraemasenka-q7", sentence: "店長、＿＿＿＿＿＿＿★＿＿＿＿か。", options: ["土曜日は", "休ませて", "もらえません", "来週の"], answer: 1, full: "店長、来週の土曜日は休ませてもらえませんか。", translationEn: "Manager, could you let me have next Saturday off?", translationMy: "ဆိုင်မှူး၊ နောက်အပတ် စနေနေ့ ခွင့်ယူခွင့် ပေးနိုင်မလား။", order: [3, 0, 1, 2] },
      { id: "n3-g-sasete-moraemasenka-q8", sentence: "すみません、＿＿＿＿★＿＿＿＿＿＿＿。", options: ["早退させて", "もらえませんか", "痛いので", "頭が"], answer: 2, full: "すみません、頭が痛いので早退させてもらえませんか。", translationEn: "Excuse me, I have a headache. Could you let me leave early?", translationMy: "တစ်ဆိတ်လောက်၊ ခေါင်းကိုက်လို့ စောစော ပြန်ခွင့် ပေးနိုင်မလား။", order: [3, 2, 0, 1] },
    ],
    sakubun: [
      { id: "n3-g-sasete-moraemasenka-s1", my: "ဒီ ဖုန်းကို ခဏ သုံးခွင့် ပေးနိုင်မလား။ (もらえませんか နဲ့)", en: "Could you let me use this phone for a moment?", answer: "この電話をちょっと使わせてもらえませんか。", highlight: "使わせてもらえませんか", alternatives: ["この電話を少し使わせてもらえませんか。", "この電話を使わせてもらえませんか。"], hints: [] },
      { id: "n3-g-sasete-moraemasenka-s2", my: "ဒီနေ့ စောစော ပြန်ခွင့် ပေးနိုင်မလား။ (もらえませんか နဲ့)", en: "Could you let me go home early today?", answer: "今日は早く帰らせてもらえませんか。", highlight: "帰らせてもらえませんか", alternatives: ["今日、早く帰らせてもらえませんか。"], hints: [] },
      { id: "n3-g-sasete-moraemasenka-s3", my: "ဒီ အလုပ်ကို ကျွန်တော့်ကို လုပ်ခွင့် ပေးနိုင်မလား။ (もらえませんか နဲ့)", en: "Could you let me do this job?", answer: "この仕事を私にやらせてもらえませんか。", highlight: "やらせてもらえませんか", alternatives: ["この仕事、私にやらせてもらえませんか。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W1 D1 ---
  {
    id: "n3-g-sasete-itadakemasenka", level: "N3", week: 1, day: 1,
    pattern: "〜(さ)せていただけませんか", formation: "V-使役て形 + いただけますか／いただけませんか",
    meaningEn: "would you kindly let me ~? (very polite)", meaningMy: "~ခွင့် ပြုပေးနိုင်ပါမလား (အလွန်ယဉ်ကျေးသော ခွင့်တောင်းခြင်း)",
    explanationEn: "With いただく, the humble form of もらう, the same request becomes very polite: use it with teachers, customers or your boss. この資料をコピーさせていただけませんか (Would you kindly let me copy this document?).",
    explanationMy: "もらう ရဲ့ နှိမ့်ချပုံစံ いただく ကို သုံးရင် ဒီ ခွင့်တောင်းချက်က အရမ်း ယဉ်ကျေးသွားပါတယ်။ ဆရာ၊ ဖောက်သည်၊ အထက်လူကြီးတွေကို ပြောတဲ့အခါ သုံးပါ: この資料をコピーさせていただけませんか (ဒီ စာရွက်ကို မိတ္တူကူးခွင့် ပြုပေးနိုင်ပါမလား)။",
    questions: [
      { id: "n3-g-sasete-itadakemasenka-q1", sentence: "先生、この写真を発表で（　）いただけませんか。", options: ["使わせて", "使わさせて", "使いさせて", "使わせれて"], answer: 0, full: "先生、この写真を発表で使わせていただけませんか。", translationEn: "Sensei, would you kindly let me use this photo in my presentation?", translationMy: "ဆရာ၊ ဒီ ဓာတ်ပုံကို တင်ပြချက်မှာ သုံးခွင့် ပြုပေးနိုင်ပါမလား။" },
      { id: "n3-g-sasete-itadakemasenka-q2", sentence: "部長、その件について少し（　）いただけませんか。", options: ["考えさせて", "考えられて", "考えさられて", "考えらせて"], answer: 0, full: "部長、その件について少し考えさせていただけませんか。", translationEn: "Sir, would you kindly let me think about that matter a little?", translationMy: "ဌာနမှူး၊ အဲဒီ ကိစ္စကို နည်းနည်း စဉ်းစားခွင့် ပြုပေးနိုင်ပါမလား။" },
      { id: "n3-g-sasete-itadakemasenka-q3", sentence: "申し訳ありませんが、明日の会議は（　）。", options: ["欠席させていただけませんか", "欠席しさせていただけませんか", "欠席させていただかれませんか", "欠席させていただけれませんか"], answer: 0, full: "申し訳ありませんが、明日の会議は欠席させていただけませんか。", translationEn: "I'm very sorry, but would you kindly let me miss tomorrow's meeting?", translationMy: "တောင်းပန်ပါတယ်၊ မနက်ဖြန် အစည်းအဝေးကို မတက်ခွင့် ပြုပေးနိုင်ပါမလား။" },
      { id: "n3-g-sasete-itadakemasenka-q4", sentence: "お客様、こちらでお荷物を（　）いただけますか。", options: ["預からせて", "預かさせて", "預かられて", "預かりさせて"], answer: 0, full: "お客様、こちらでお荷物を預からせていただけますか。", translationEn: "Sir/Madam, may we look after your luggage here?", translationMy: "ဧည့်သည်တော်၊ ဒီမှာ ပစ္စည်းတွေကို ထိန်းသိမ်းပေးခွင့် ပြုပါမလား။" },
      { id: "n3-g-sasete-itadakemasenka-q5", sentence: "社長、ぜひ私にこのプロジェクトを（　）いただけませんか。", options: ["担当させて", "担当しさせて", "担当させれて", "担当させられ"], answer: 0, full: "社長、ぜひ私にこのプロジェクトを担当させていただけませんか。", translationEn: "Would you kindly let me take charge of this project?", translationMy: "ဥက္ကဋ္ဌ၊ ဒီ ပရောဂျက်ကို ကျွန်တော့်ကို တာဝန်ယူခွင့် ပြုပေးနိုင်ပါမလား။" },
      { id: "n3-g-sasete-itadakemasenka-q6", sentence: "先生、＿＿＿＿＿＿＿★＿＿＿＿か。", options: ["いただけません", "コピーさせて", "資料を", "その"], answer: 1, full: "先生、その資料をコピーさせていただけませんか。", translationEn: "Sensei, would you kindly let me copy that document?", translationMy: "ဆရာ၊ အဲဒီ စာရွက်ကို မိတ္တူကူးခွင့် ပြုပေးနိုင်ပါမလား။", order: [3, 2, 1, 0] },
      { id: "n3-g-sasete-itadakemasenka-q7", sentence: "お客様、＿＿＿＿★＿＿＿＿＿＿＿か。", options: ["させて", "いただけます", "お名前を", "確認"], answer: 3, full: "お客様、お名前を確認させていただけますか。", translationEn: "Sir/Madam, may I confirm your name?", translationMy: "ဧည့်သည်တော်၊ အမည်ကို စစ်ဆေးခွင့် ပြုပါမလား။", order: [2, 3, 0, 1] },
      { id: "n3-g-sasete-itadakemasenka-q8", sentence: "すみません、＿＿＿＿＿＿＿★＿＿＿＿。", options: ["体調が", "悪いので", "帰らせていただけませんか", "早く"], answer: 3, full: "すみません、体調が悪いので早く帰らせていただけませんか。", translationEn: "I'm sorry, I'm not feeling well. Would you kindly let me go home early?", translationMy: "တောင်းပန်ပါတယ်၊ နေမကောင်းလို့ စောစော ပြန်ခွင့် ပြုပေးနိုင်ပါမလား။", order: [0, 1, 3, 2] },
    ],
    sakubun: [
      { id: "n3-g-sasete-itadakemasenka-s1", my: "ဆရာ၊ ဒီ စာအုပ်ကို မိတ္တူကူးခွင့် ပြုပေးနိုင်ပါမလား။ (いただけませんか နဲ့)", en: "Sensei, would you kindly let me copy this book?", answer: "先生、この本をコピーさせていただけませんか。", highlight: "コピーさせていただけませんか", alternatives: ["先生、この本をコピーさせていただけないでしょうか。"], hints: [] },
      { id: "n3-g-sasete-itadakemasenka-s2", my: "မနက်ဖြန် ခွင့်ယူခွင့် ပြုပေးနိုင်ပါမလား။ (いただけませんか နဲ့)", en: "Would you kindly let me take tomorrow off?", answer: "明日、休ませていただけませんか。", highlight: "休ませていただけませんか", alternatives: ["明日は休ませていただけませんか。", "明日、お休みさせていただけませんか。"], hints: [] },
      { id: "n3-g-sasete-itadakemasenka-s3", my: "ဒီ အခန်းကို သုံးခွင့် ပြုပေးနိုင်ပါမလား။ (いただけませんか နဲ့)", en: "Would you kindly let me use this room?", answer: "この部屋を使わせていただけませんか。", highlight: "使わせていただけませんか", alternatives: ["この部屋を使わせていただけないでしょうか。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W1 D2 ---
  {
    id: "n3-g-chau-toku", level: "N3", week: 1, day: 2,
    pattern: "〜ちゃう／〜とく", formation: "V-て + しまう → 〜ちゃう（〜でしまう → 〜じゃう）／ V-て + おく → 〜とく（〜でおく → 〜どく）",
    meaningEn: "casual 〜てしまう (finish; oops) and 〜ておく (do in advance)", meaningMy: "〜てしまう ／ 〜ておく ၏ အပြောပုံစံ",
    explanationEn: "In conversation 〜てしまう becomes 〜ちゃう (〜でしまう → 〜じゃう) and 〜ておく becomes 〜とく (〜でおく → 〜どく). The meaning stays the same: 財布を忘れちゃった (I went and forgot my wallet), 飲み物を買っとくね (I'll buy the drinks in advance). Use them with friends and family, not in formal writing.",
    explanationMy: "စကားပြောတဲ့အခါ 〜てしまう က 〜ちゃう (〜でしまう → 〜じゃう) ဖြစ်ပြီး 〜ておく က 〜とく (〜でおく → 〜どく) ဖြစ်ပါတယ်။ အဓိပ္ပာယ် မပြောင်းပါဘူး: 財布を忘れちゃった (ပိုက်ဆံအိတ် မေ့ခဲ့မိတယ်)၊ 飲み物を買っとくね (သောက်စရာ ကြိုဝယ်ထားမယ်နော်)။ သူငယ်ချင်း၊ မိသားစုနဲ့ ပြောတဲ့အခါ သုံးပြီး တရားဝင် စာမှာ မသုံးပါဘူး။",
    questions: [
      { id: "n3-g-chau-toku-q1", sentence: "あ、ケーキ、全部（　）。ごめん！", options: ["食べちゃった", "食べちゃいた", "食べじゃった", "食べちゃっと"], answer: 0, full: "あ、ケーキ、全部食べちゃった。ごめん！", translationEn: "Oh, I ate all the cake. Sorry!", translationMy: "အို၊ ကိတ်မုန့် အကုန် စားပစ်လိုက်မိပြီ။ တောင်းပန်ပါတယ်။" },
      { id: "n3-g-chau-toku-q2", sentence: "明日のパーティーの飲み物、私が（　）よ。", options: ["買っとく", "買っちく", "買っどく", "買いとく"], answer: 0, full: "明日のパーティーの飲み物、私が買っとくよ。", translationEn: "I'll buy the drinks for tomorrow's party in advance.", translationMy: "မနက်ဖြန် ပါတီအတွက် သောက်စရာ ကျွန်မ ကြိုဝယ်ထားမယ်။" },
      { id: "n3-g-chau-toku-q3", sentence: "本を読み始めたら、一晩で（　）。", options: ["読んじゃった", "読んちゃった", "読んじゃいた", "読みちゃった"], answer: 0, full: "本を読み始めたら、一晩で読んじゃった。", translationEn: "Once I started the book, I read it all in one night.", translationMy: "စာအုပ် စဖတ်လိုက်တာ တစ်ညတည်းနဲ့ ဖတ်ပြီးသွားတယ်။" },
      { id: "n3-g-chau-toku-q4", sentence: "会議の前に、資料をよく（　）ね。", options: ["読んどいて", "読んといて", "読みといて", "読んじゃいて"], answer: 0, full: "会議の前に、資料をよく読んどいてね。", translationEn: "Read the documents carefully before the meeting, OK?", translationMy: "အစည်းအဝေး မတိုင်ခင် စာရွက်တွေကို သေချာ ဖတ်ထားနော်။" },
      { id: "n3-g-chau-toku-q5", sentence: "ビール、冷蔵庫に（　）から、あとで飲んでね。", options: ["入れといた", "入れどいた", "入れといった", "入れてといた"], answer: 0, full: "ビール、冷蔵庫に入れといたから、あとで飲んでね。", translationEn: "I put the beer in the fridge, so have some later.", translationMy: "ဘီယာကို ရေခဲသေတ္တာထဲ ထည့်ထားတယ်၊ နောက်မှ သောက်နော်။" },
      { id: "n3-g-chau-toku-q6", sentence: "どうしよう、財布を＿＿＿＿＿＿＿★＿＿＿＿。", options: ["忘れ", "みたい", "家に", "ちゃった"], answer: 3, full: "どうしよう、財布を家に忘れちゃったみたい。", translationEn: "Oh no, I seem to have left my wallet at home.", translationMy: "ဘာလုပ်ရမလဲ၊ ပိုက်ဆံအိတ်ကို အိမ်မှာ မေ့ခဲ့ပုံရတယ်။", order: [2, 0, 3, 1] },
      { id: "n3-g-chau-toku-q7", sentence: "明日は朝が早いから、＿＿＿＿＿＿＿★＿＿＿＿。", options: ["しとこう", "うちに", "今日の", "準備"], answer: 3, full: "明日は朝が早いから、今日のうちに準備しとこう。", translationEn: "I have an early start tomorrow, so let's get ready while it's still today.", translationMy: "မနက်ဖြန် မနက်စောလို့ ဒီနေ့အတွင်း ကြိုပြင်ဆင်ထားလိုက်မယ်။", order: [2, 1, 3, 0] },
      { id: "n3-g-chau-toku-q8", sentence: "このアイス、＿＿＿＿★＿＿＿＿＿＿＿よ。", options: ["冷凍庫に", "ないと", "溶けちゃう", "入れとか"], answer: 3, full: "このアイス、冷凍庫に入れとかないと溶けちゃうよ。", translationEn: "If you don't put this ice cream in the freezer, it'll melt.", translationMy: "ဒီ ရေခဲမုန့်ကို ရေခဲခန်းထဲ မထည့်ထားရင် အရည်ပျော်သွားလိမ့်မယ်။", order: [0, 3, 1, 2] },
    ],
    sakubun: [
      { id: "n3-g-chau-toku-s1", my: "ကိတ်မုန့်ကို အကုန် စားပစ်လိုက်မိပြီ။ (ရင်းရင်းနှီးနှီး)", en: "I went and ate all the cake. (casual)", answer: "ケーキを全部食べちゃった。", highlight: "食べちゃった", alternatives: ["ケーキ、全部食べちゃった。"], hints: [] },
      { id: "n3-g-chau-toku-s2", my: "ထမင်း ကြိုချက်ထားမယ်နော်။ (ရင်းရင်းနှီးနှီး)", en: "I'll cook the rice in advance. (casual)", answer: "ご飯を炊いとくね。", highlight: "炊いとく", alternatives: ["ご飯、炊いとくね。", "ご飯を炊いとくよ。"], hints: [{ ja: "炊く", reading: "たく" }] },
      { id: "n3-g-chau-toku-s3", my: "ဒီ စာအုပ်ကို တစ်ညတည်းနဲ့ ဖတ်ပြီးသွားတယ်။ (ရင်းရင်းနှီးနှီး)", en: "I finished this book in one night. (casual)", answer: "この本、一晩で読んじゃった。", highlight: "読んじゃった", alternatives: ["この本を一晩で読んじゃった。"], hints: [{ ja: "一晩", reading: "ひとばん" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D2 ---
  {
    id: "n3-g-nakucha", level: "N3", week: 1, day: 2,
    pattern: "〜なくちゃ／〜なきゃ／〜ないと", formation: "V-ない（〜な）+ くちゃ／きゃ（いけない）／ V-ない + と（いけない）",
    meaningEn: "have to ~ (casual 〜なくてはいけない / 〜なければならない / 〜ないといけない)", meaningMy: "~ရမည် (〜なければならない ၏ အပြောပုံစံ)",
    explanationEn: "In conversation the 'must' ending is shortened or dropped: 〜なくては → 〜なくちゃ, 〜なければ → 〜なきゃ, and 〜ないといけない → just 〜ないと. もう帰らなくちゃ (I have to go home now), 早く寝なきゃ, 明日までに出さないと. In writing use 〜なければならない.",
    explanationMy: "စကားပြောတဲ့အခါ 'ရမယ်' ဆိုတဲ့ အဆုံးကို အတိုချုံ့ ဒါမှမဟုတ် ဖြုတ်ပြောပါတယ်: 〜なくては → 〜なくちゃ၊ 〜なければ → 〜なきゃ၊ 〜ないといけない → 〜ないと ပဲ။ もう帰らなくちゃ (အခု ပြန်ရတော့မယ်)၊ 早く寝なきゃ၊ 明日までに出さないと။ စာရေးတဲ့အခါ 〜なければならない ကို သုံးပါ။",
    questions: [
      { id: "n3-g-nakucha-q1", sentence: "あ、もうこんな時間。早く（　）。", options: ["帰らなくちゃ", "帰るなくちゃ", "帰りなくちゃ", "帰らないちゃ"], answer: 0, full: "あ、もうこんな時間。早く帰らなくちゃ。", translationEn: "Oh, look at the time. I have to get home.", translationMy: "အို၊ အချိန်တွေ ဒီလောက် ရောက်နေပြီ။ မြန်မြန် ပြန်ရမယ်။" },
      { id: "n3-g-nakucha-q2", sentence: "明日テストだから、今夜は（　）。", options: ["勉強しなきゃ", "勉強するなきゃ", "勉強しないきゃ", "勉強しなけゃ"], answer: 0, full: "明日テストだから、今夜は勉強しなきゃ。", translationEn: "There's a test tomorrow, so I have to study tonight.", translationMy: "မနက်ဖြန် စာမေးပွဲ ရှိလို့ ဒီည စာကျက်ရမယ်။" },
      { id: "n3-g-nakucha-q3", sentence: "レポートは金曜日までに出さ（　）。", options: ["ないと", "なくちゃう", "ないきゃ", "なけと"], answer: 0, full: "レポートは金曜日までに出さないと。", translationEn: "I have to hand in the report by Friday.", translationMy: "အစီရင်ခံစာကို သောကြာနေ့ မတိုင်ခင် တင်ရမယ်။" },
      { id: "n3-g-nakucha-q4", sentence: "牛乳がない。帰りにスーパーで（　）。", options: ["買わなきゃ", "買わなちゃ", "買いなきゃ", "買わなけゃ"], answer: 0, full: "牛乳がない。帰りにスーパーで買わなきゃ。", translationEn: "We're out of milk. I have to buy some at the supermarket on the way home.", translationMy: "နွားနို့ ကုန်နေပြီ။ အပြန်မှာ စူပါမားကက်က ဝယ်ရမယ်။" },
      { id: "n3-g-nakucha-q5", sentence: "雨が降りそうだから、洗濯物を（　）。", options: ["入れなくちゃ", "入れなくちゃう", "入れないくちゃ", "入れなくっちゃう"], answer: 0, full: "雨が降りそうだから、洗濯物を入れなくちゃ。", translationEn: "It looks like rain, so I have to bring the washing in.", translationMy: "မိုးရွာမယ့်ပုံ ပေါ်လို့ လျှော်ထားတဲ့ အဝတ်တွေ ရုပ်သိမ်းရမယ်။" },
      { id: "n3-g-nakucha-q6", sentence: "もう11時だ。明日は＿＿＿＿＿＿＿★＿＿＿＿。", options: ["早い", "から", "なきゃ", "寝"], answer: 3, full: "もう11時だ。明日は早いから寝なきゃ。", translationEn: "It's already eleven. I start early tomorrow, so I have to sleep.", translationMy: "၁၁ နာရီ ရှိပြီ။ မနက်ဖြန် စောလို့ အိပ်ရမယ်။", order: [0, 1, 3, 2] },
      { id: "n3-g-nakucha-q7", sentence: "このレポート、＿＿＿＿＿＿＿★＿＿＿＿いけないんだ。", options: ["出さ", "金曜日", "までに", "ないと"], answer: 0, full: "このレポート、金曜日までに出さないといけないんだ。", translationEn: "I have to hand in this report by Friday.", translationMy: "ဒီ အစီရင်ခံစာကို သောကြာနေ့ မတိုင်ခင် တင်ရမှာ။", order: [1, 2, 0, 3] },
      { id: "n3-g-nakucha-q8", sentence: "お母さんの誕生日だから、＿＿＿＿＿＿＿★＿＿＿＿。", options: ["行か", "なくちゃ", "買いに", "プレゼントを"], answer: 0, full: "お母さんの誕生日だから、プレゼントを買いに行かなくちゃ。", translationEn: "It's Mum's birthday, so I have to go and buy a present.", translationMy: "အမေ့ မွေးနေ့ ဖြစ်လို့ လက်ဆောင် သွားဝယ်ရမယ်။", order: [3, 2, 0, 1] },
    ],
    sakubun: [
      { id: "n3-g-nakucha-s1", my: "အခု ပြန်ရတော့မယ်။ (ရင်းရင်းနှီးနှီး၊ なくちゃ နဲ့)", en: "I have to go home now. (casual)", answer: "もう帰らなくちゃ。", highlight: "帰らなくちゃ", alternatives: ["そろそろ帰らなくちゃ。"], hints: [] },
      { id: "n3-g-nakucha-s2", my: "မနက်ဖြန် စောစော ထရမယ်။ (ရင်းရင်းနှီးနှီး၊ なきゃ နဲ့)", en: "I have to get up early tomorrow. (casual)", answer: "明日は早く起きなきゃ。", highlight: "起きなきゃ", alternatives: ["明日、早く起きなきゃ。"], hints: [] },
      { id: "n3-g-nakucha-s3", my: "ဆေးသောက်ရမယ်။ (ရင်းရင်းနှီးနှီး၊ ないと နဲ့)", en: "I have to take my medicine. (casual)", answer: "薬を飲まないと。", highlight: "飲まないと", alternatives: ["薬、飲まないと。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W1 D3 ---
  {
    id: "n3-g-rashii", level: "N3", week: 1, day: 3,
    pattern: "〜らしい（典型）", formation: "N + らしい",
    meaningEn: "typical of ~; truly like a ~ (as it should be)", meaningMy: "~ပီသသော / ~နှင့် လိုက်ဖက်သော",
    explanationEn: "N らしい means something has the ideal, expected qualities of N (男らしい, 春らしい) — usually positive. Compare っぽい: 'resembles ~ though it isn't really'.",
    explanationMy: "N らしい ဆိုတာ N မှာ ရှိသင့်တဲ့ စံ ဂုဏ်သတ္တိတွေ ပြည့်ပြည့်စုံစုံ ရှိတယ်ဆိုတဲ့ အဓိပ္ပာယ်ပါ (男らしい = ယောက်ျားပီသတယ်၊ 春らしい = နွေဦးရာသီနဲ့ လိုက်ဖက်တယ်)။ အကောင်းဘက် အဓိပ္ပာယ်များပါတယ်။ っぽい ကတော့ 'အဲဒါ မဟုတ်ပေမဲ့ တူတယ်' ဆိုတဲ့ အဓိပ္ပာယ်ပါ။",
    questions: [
      { id: "n3-g-rashii-q1", sentence: "学生なら学生（　）、もっとまじめに勉強しなさい。", options: ["らしく", "っぽく", "らしい", "ように"], answer: 0, full: "学生なら学生らしく、もっとまじめに勉強しなさい。", translationEn: "If you're a student, act like a proper student and study more seriously.", translationMy: "ကျောင်းသားဆိုရင် ကျောင်းသားပီသပီသ ပိုပြီး ကြိုးကြိုးစားစား စာကျက်ပါ။" },
      { id: "n3-g-rashii-q2", sentence: "文句を言わないで黙って働くなんて、いかにも彼（　）。", options: ["らしさ", "ようだ", "らしい", "らしく"], answer: 2, full: "文句を言わないで黙って働くなんて、いかにも彼らしい。", translationEn: "Working quietly without complaining — that's just like him.", translationMy: "ညည်းညူခြင်း မရှိဘဲ တိတ်တိတ်လေး အလုပ်လုပ်တာ သူ့ပုံစံအတိုင်းပဲ။" },
      { id: "n3-g-rashii-q3", sentence: "寒い日が続いて、やっと冬（　）なってきた。", options: ["らしい", "らしさ", "ように", "らしく"], answer: 3, full: "寒い日が続いて、やっと冬らしくなってきた。", translationEn: "Cold days have continued, and it's finally starting to feel like real winter.", translationMy: "အေးတဲ့နေ့တွေ ဆက်တိုက်ဖြစ်ပြီး နောက်ဆုံးတော့ ဆောင်းရာသီနဲ့ တူလာပြီ။" },
      { id: "n3-g-rashii-q4", sentence: "あの子はいつも元気で、子ども（　）子どもだ。", options: ["らしい", "らしく", "らしさ", "らし"], answer: 0, full: "あの子はいつも元気で、子どもらしい子どもだ。", translationEn: "That child is always full of energy — a real child.", translationMy: "အဲဒီ ကလေးက အမြဲ တက်ကြွနေတယ်၊ ကလေးပီသတဲ့ ကလေးပဲ။" },
      { id: "n3-g-rashii-q5", sentence: "最近は（　）天気が続いて、毎日気持ちがいい。", options: ["秋らしい", "秋らしく", "秋らしさ", "秋らし"], answer: 0, full: "最近は秋らしい天気が続いて、毎日気持ちがいい。", translationEn: "We've had real autumn weather lately, and every day feels nice.", translationMy: "အခုတလော ဆောင်းဦးနဲ့ လိုက်ဖက်တဲ့ ရာသီဥတု ဆက်ဖြစ်နေလို့ နေ့တိုင်း စိတ်ကြည်တယ်။" },
      { id: "n3-g-rashii-q6", sentence: "これからも、＿＿＿＿★＿＿＿＿＿＿＿と思う。", options: ["自分", "生きて", "らしく", "いきたい"], answer: 2, full: "これからも、自分らしく生きていきたいと思う。", translationEn: "I want to keep living true to myself.", translationMy: "နောက်လည်း ကိုယ့်ပုံစံအတိုင်း နေထိုင်သွားချင်တယ်။", order: [0, 2, 1, 3] },
      { id: "n3-g-rashii-q7", sentence: "今日は＿＿＿＿＿＿＿★＿＿＿＿。", options: ["ない", "天気だ", "梅雨", "らしく"], answer: 0, full: "今日は梅雨らしくない天気だ。", translationEn: "Today's weather isn't like the rainy season at all.", translationMy: "ဒီနေ့ ရာသီဥတုက မိုးရာသီနဲ့ မတူဘူး။", order: [2, 3, 0, 1] },
      { id: "n3-g-rashii-q8", sentence: "そんなの、あなた＿＿＿＿＿＿＿★＿＿＿＿ね。", options: ["ない", "ことを", "言う", "らしく"], answer: 1, full: "そんなの、あなたらしくないことを言うね。", translationEn: "That's not like you to say something like that.", translationMy: "အဲလိုမျိုးက မင်းနဲ့ မလိုက်တဲ့ စကားပဲ ပြောတာပဲ။", order: [3, 0, 1, 2] },
    ],
    sakubun: [
      { id: "n3-g-rashii-s1", my: "ဒီနေ့ နွေးနွေးထွေးထွေးနဲ့ နွေဦးရာသီနဲ့ လိုက်ဖက်တဲ့ ရာသီဥတုပါ။", en: "Today is warm — real spring weather.", answer: "今日は暖かくて、春らしい天気だ。", highlight: "春らしい", alternatives: ["今日は春らしい暖かい天気ですね。"], hints: [{ ja: "暖かい", reading: "あたたかい" }] },
      { id: "n3-g-rashii-s2", my: "မင်းပုံစံ မဟုတ်ဘူးနော်။ ဘာဖြစ်လို့လဲ။", en: "That's not like you. What's wrong?", answer: "あなたらしくないね。どうしたの？", highlight: "あなたらしくない", alternatives: ["君らしくないよ。何かあったの？"], hints: [{ ja: "君", reading: "きみ" }] },
      { id: "n3-g-rashii-s3", my: "သူက အရမ်း ယောက်ျားပီသတဲ့ လူပါ။", en: "He is a very manly person.", answer: "彼はとても男らしい人です。", highlight: "男らしい", alternatives: ["彼はすごく男らしい人だ。"], hints: [{ ja: "男らしい", reading: "おとこらしい" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D3 ---
  {
    id: "n3-g-ppoi", level: "N3", week: 1, day: 3,
    pattern: "〜っぽい", formation: "N / い-adj stem / V-ます stem + っぽい",
    meaningEn: "-ish; looks like ~; tends to ~", meaningMy: "~ဆန်ဆန် / ~တတ်သော",
    explanationEn: "Means 'seems like / feels like ~' (子どもっぽい, 白っぽい), or with verb stems 'tends to ~' (忘れっぽい, 怒りっぽい). Casual, and often slightly negative.",
    explanationMy: "'~နဲ့ တူတယ်၊ ~ဆန်တယ်' (子どもっぽい = ကလေးဆန်တယ်) သို့မဟုတ် ကြိယာ stem နဲ့ 'ခဏခဏ ~တတ်တယ်' (忘れっぽい = မေ့တတ်တယ်) ဆိုတဲ့ အဓိပ္ပာယ်ပါ။ ပြောစကားဆန်ပြီး အများအားဖြင့် အနုတ်လက္ခဏာ အနည်းငယ် ပါပါတယ်။",
    questions: [
      { id: "n3-g-ppoi-q1", sentence: "祖父は最近、（　）っぽくなって、同じことを何度も聞く。", options: ["忘れ", "忘れる", "忘れて", "忘れた"], answer: 0, full: "祖父は最近、忘れっぽくなって、同じことを何度も聞く。", translationEn: "Lately my grandfather has become forgetful and asks the same thing again and again.", translationMy: "အဘိုးက အခုတလော မေ့တတ်လာပြီး တူညီတဲ့ မေးခွန်းကို ခဏခဏ မေးတယ်။" },
      { id: "n3-g-ppoi-q2", sentence: "彼はもう30歳なのに、考え方が（　）。", options: ["子どもらしい", "子どもそうだ", "子どもよう", "子どもっぽい"], answer: 3, full: "彼はもう30歳なのに、考え方が子どもっぽい。", translationEn: "He's already 30, but his way of thinking is childish.", translationMy: "သူ အသက် ၃၀ ရှိနေပြီ ဖြစ်ပေမဲ့ တွေးခေါ်ပုံက ကလေးဆန်တယ်။" },
      { id: "n3-g-ppoi-q3", sentence: "このシャツは白というより、（　）っぽい色だ。", options: ["灰色な", "灰色", "灰色の", "灰色だ"], answer: 1, full: "このシャツは白というより、灰色っぽい色だ。", translationEn: "This shirt is more of a grayish color than white.", translationMy: "ဒီရှပ်အင်္ကျီက အဖြူရောင်ထက် မီးခိုးရောင်ဆန်ဆန် အရောင်ပါ။" },
      { id: "n3-g-ppoi-q4", sentence: "このスープ、ちょっと水（　）ね。", options: ["っぽい", "っぽく", "っぽさ", "っぽ"], answer: 0, full: "このスープ、ちょっと水っぽいね。", translationEn: "This soup is a bit watery, isn't it?", translationMy: "ဒီ ဟင်းချို နည်းနည်း ရေဆန်ဆန် ဖြစ်နေတယ်နော်။" },
      { id: "n3-g-ppoi-q5", sentence: "この服は安（　）見えるから、買うのをやめた。", options: ["っぽく", "っぽい", "っぽさ", "っぽ"], answer: 0, full: "この服は安っぽく見えるから、買うのをやめた。", translationEn: "These clothes look cheap, so I decided not to buy them.", translationMy: "ဒီ အဝတ်က ဈေးပေါပုံ ပေါက်လို့ မဝယ်တော့ဘူး။" },
      { id: "n3-g-ppoi-q6", sentence: "最近、＿＿＿＿＿＿＿★＿＿＿＿困っている。", options: ["きて", "なって", "っぽく", "忘れ"], answer: 1, full: "最近、忘れっぽくなってきて困っている。", translationEn: "Lately I've become forgetful and it's a problem.", translationMy: "အခုတလော မေ့တတ်လာလို့ ဒုက္ခရောက်နေတယ်။", order: [3, 2, 1, 0] },
      { id: "n3-g-ppoi-q7", sentence: "あの人は＿＿＿＿＿＿＿★＿＿＿＿。", options: ["大人", "子どもっぽい", "なのに", "話し方が"], answer: 3, full: "あの人は大人なのに話し方が子どもっぽい。", translationEn: "He's an adult, but the way he talks is childish.", translationMy: "အဲဒီလူက လူကြီး ဖြစ်ပေမဲ့ ပြောပုံက ကလေးဆန်တယ်။", order: [0, 2, 3, 1] },
      { id: "n3-g-ppoi-q8", sentence: "この＿＿＿＿★＿＿＿＿＿＿＿。", options: ["油", "っぽくて", "料理は", "あまり食べられない"], answer: 0, full: "この料理は油っぽくてあまり食べられない。", translationEn: "This dish is so oily I can't eat much of it.", translationMy: "ဒီ ဟင်းက ဆီများလို့ သိပ် မစားနိုင်ဘူး။", order: [2, 0, 1, 3] },
    ],
    sakubun: [
      { id: "n3-g-ppoi-s1", my: "ကျွန်တော့် အစ်ကိုက စိတ်တိုတတ်တယ်။", en: "My older brother gets angry easily.", answer: "兄は怒りっぽい。", highlight: "怒りっぽい", alternatives: ["私の兄は怒りっぽい性格です。"], hints: [{ ja: "怒る", reading: "おこる" }] },
      { id: "n3-g-ppoi-s2", my: "ဒီဟင်းက ဆီများတယ်။", en: "This dish is oily.", answer: "この料理は油っぽい。", highlight: "油っぽい", alternatives: ["この料理はちょっと油っぽいね。"], hints: [{ ja: "油", reading: "あぶら" }] },
      { id: "n3-g-ppoi-s3", my: "သူမရဲ့ ပြောဟန်က ယောက်ျားလေးဆန်တယ်။", en: "The way she talks is boyish.", answer: "彼女の話し方は男っぽい。", highlight: "男っぽい", alternatives: ["彼女は話し方が男の子っぽい。"], hints: [{ ja: "話し方", reading: "はなしかた" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D3 ---
  {
    id: "n3-g-mitaina", level: "N3", week: 1, day: 3,
    pattern: "〜みたいな N／〜みたいに（例示）", formation: "N + みたいな + N ／ N + みたいに + V・adj（話し言葉）",
    meaningEn: "~ like (giving an example); like ~ (casual)", meaningMy: "~လိုမျိုး (ဥပမာ ပြခြင်း)",
    explanationEn: "In conversation N みたいな N gives an example: 東京みたいな大きい町 (a big city like Tokyo), and N みたいに says 'in the same way as N': 姉みたいに料理が上手になりたい. It's the spoken form of 〜のような／〜のように. (N4's 〜みたいだ 'it seems' is a different use.)",
    explanationMy: "စကားပြောတဲ့အခါ N みたいな N က ဥပမာ ပြတာပါ: 東京みたいな大きい町 (တိုကျိုလို မြို့ကြီး)။ N みたいに က 'N လိုမျိုး' ပါ: 姉みたいに料理が上手になりたい (အစ်မလို ဟင်းချက် တော်ချင်တယ်)။ 〜のような／〜のように ရဲ့ အပြောပုံစံ ဖြစ်ပါတယ်။ (N4 က 〜みたいだ 'ပုံရတယ်' နဲ့ အသုံး မတူပါဘူး။)",
    questions: [
      { id: "n3-g-mitaina-q1", sentence: "東京（　）大きい町に住んでみたい。", options: ["みたいな", "みたいに", "みたい", "みたいだ"], answer: 0, full: "東京みたいな大きい町に住んでみたい。", translationEn: "I'd like to try living in a big city like Tokyo.", translationMy: "တိုကျိုလို မြို့ကြီးမှာ နေကြည့်ချင်တယ်။" },
      { id: "n3-g-mitaina-q2", sentence: "私も姉（　）上手に料理ができるようになりたい。", options: ["みたいに", "みたいな", "みたい", "みたいの"], answer: 0, full: "私も姉みたいに上手に料理ができるようになりたい。", translationEn: "I want to become able to cook as well as my older sister.", translationMy: "ကျွန်မလည်း အစ်မလို ဟင်းချက် တော်လာချင်တယ်။" },
      { id: "n3-g-mitaina-q3", sentence: "ラーメン（　）温かい物が食べたいな。", options: ["みたいな", "みたいに", "みたいで", "みたいだ"], answer: 0, full: "ラーメンみたいな温かい物が食べたいな。", translationEn: "I feel like eating something hot, like ramen.", translationMy: "ရာမင်လို ပူပူနွေးနွေး စားစရာ စားချင်တယ်။" },
      { id: "n3-g-mitaina-q4", sentence: "赤ちゃんが、まるで子犬（　）泣いている。", options: ["みたいに", "みたいな", "みたいだ", "みたいの"], answer: 0, full: "赤ちゃんが、まるで子犬みたいに泣いている。", translationEn: "The baby is crying just like a puppy.", translationMy: "ကလေးငယ်က ခွေးကလေးလို ငိုနေတယ်။" },
      { id: "n3-g-mitaina-q5", sentence: "いつか、田中先生（　）人になりたい。", options: ["みたいな", "みたいに", "みたいで", "みたいだ"], answer: 0, full: "いつか、田中先生みたいな人になりたい。", translationEn: "Someday I want to be a person like Tanaka-sensei.", translationMy: "တစ်နေ့ တာနာကာ ဆရာလို လူမျိုး ဖြစ်ချင်တယ်။" },
      { id: "n3-g-mitaina-q6", sentence: "私は＿＿＿＿＿＿＿★＿＿＿＿のが夢だ。", options: ["京都", "住む", "みたいな", "古い町に"], answer: 3, full: "私は京都みたいな古い町に住むのが夢だ。", translationEn: "My dream is to live in an old town like Kyoto.", translationMy: "ကျိုတိုလို မြို့ဟောင်းမှာ နေဖို့က ကျွန်တော့် အိပ်မက်ပါ။", order: [0, 2, 3, 1] },
      { id: "n3-g-mitaina-q7", sentence: "父＿＿＿＿＿＿＿★＿＿＿＿たい。", options: ["みたいな", "やさしい", "なり", "人に"], answer: 3, full: "父みたいなやさしい人になりたい。", translationEn: "I want to become a kind person like my father.", translationMy: "အဖေလို သဘောကောင်းတဲ့ လူ ဖြစ်ချင်တယ်။", order: [0, 1, 3, 2] },
      { id: "n3-g-mitaina-q8", sentence: "寒い日は、＿＿＿＿＿＿＿★＿＿＿＿が食べたくなる。", options: ["鍋", "もの", "みたいな", "温かい"], answer: 3, full: "寒い日は、鍋みたいな温かいものが食べたくなる。", translationEn: "On cold days I want to eat something hot, like hotpot.", translationMy: "အေးတဲ့နေ့တွေမှာ ဟော့ပေါ့လို ပူပူနွေးနွေး စားစရာ စားချင်လာတယ်။", order: [0, 2, 3, 1] },
    ],
    sakubun: [
      { id: "n3-g-mitaina-s1", my: "တိုကျိုလို မြို့ကြီးမှာ နေချင်တယ်။ (ရင်းရင်းနှီးနှီး)", en: "I want to live in a big city like Tokyo. (casual)", answer: "東京みたいな大きい町に住みたい。", highlight: "東京みたいな", alternatives: ["東京みたいな大きな町に住みたい。", "東京みたいな大都市に住みたい。"], hints: [] },
      { id: "n3-g-mitaina-s2", my: "အမေ့လို ဟင်းချက် တော်ချင်တယ်။ (ရင်းရင်းနှီးနှီး)", en: "I want to be good at cooking like my mum. (casual)", answer: "母みたいに料理が上手になりたい。", highlight: "母みたいに", alternatives: ["お母さんみたいに料理が上手になりたい。"], hints: [] },
      { id: "n3-g-mitaina-s3", my: "ရာမင်လို ပူပူနွေးနွေး စားစရာ စားချင်တယ်။ (ရင်းရင်းနှီးနှီး)", en: "I want to eat something hot, like ramen. (casual)", answer: "ラーメンみたいな温かい物が食べたい。", highlight: "ラーメンみたいな", alternatives: ["ラーメンみたいな温かいものが食べたい。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W1 D4 ---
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
      { id: "n3-g-you-ni-suru-q4", sentence: "これからは、毎日30分歩く（　）と思います。", options: ["ようにしよう", "ようにさせよう", "ようにしられ", "ようにしれ"], answer: 0, full: "これからは、毎日30分歩くようにしようと思います。", translationEn: "From now on, I think I'll make sure to walk thirty minutes every day.", translationMy: "အခုကစပြီး နေ့တိုင်း မိနစ် ၃၀ လမ်းလျှောက်ဖို့ ဂရုစိုက်မယ်လို့ စဉ်းစားတယ်။" },
      { id: "n3-g-you-ni-suru-q5", sentence: "甘い物は、なるべく（　）ようにしている。", options: ["食べない", "食べず", "食べなく", "食べないで"], answer: 0, full: "甘い物は、なるべく食べないようにしている。", translationEn: "I try not to eat sweet things as much as possible.", translationMy: "အချိုတွေကို တတ်နိုင်သမျှ မစားအောင် ဂရုစိုက်နေတယ်။" },
      { id: "n3-g-you-ni-suru-q6", sentence: "健康のために、＿＿＿＿＿＿＿★＿＿＿＿います。", options: ["歩く", "ように", "毎朝", "して"], answer: 1, full: "健康のために、毎朝歩くようにしています。", translationEn: "For my health, I make sure to walk every morning.", translationMy: "ကျန်းမာရေးအတွက် မနက်တိုင်း လမ်းလျှောက်ဖို့ ဂရုစိုက်နေတယ်။", order: [2, 0, 1, 3] },
      { id: "n3-g-you-ni-suru-q7", sentence: "夜は＿＿＿＿★＿＿＿＿＿＿＿。", options: ["コーヒーを", "ように", "飲まない", "しています"], answer: 2, full: "夜はコーヒーを飲まないようにしています。", translationEn: "At night, I make sure not to drink coffee.", translationMy: "ညဘက်မှာ ကော်ဖီ မသောက်အောင် ဂရုစိုက်နေတယ်။", order: [0, 2, 1, 3] },
      { id: "n3-g-you-ni-suru-q8", sentence: "約束の時間には、＿＿＿＿＿＿＿★＿＿＿＿ください。", options: ["遅れ", "して", "ない", "ように"], answer: 3, full: "約束の時間には、遅れないようにしてください。", translationEn: "Please make sure not to be late for the appointed time.", translationMy: "ချိန်းထားတဲ့ အချိန်ကို နောက်မကျအောင် ဂရုစိုက်ပါ။", order: [0, 2, 3, 1] },
    ],
    sakubun: [
      { id: "n3-g-you-ni-suru-s1", my: "နေ့တိုင်း ဂျပန် ဝေါဟာရ ၁၀ လုံး မှတ်ဖို့ ကြိုးစားနေတယ်။", en: "I make a point of memorizing ten Japanese words every day.", answer: "毎日、日本語の単語を10個覚えるようにしています。", highlight: "覚えるようにしています", alternatives: ["毎日、単語を十個ずつ覚えるようにしている。"], hints: [{ ja: "単語", reading: "たんご" }, { ja: "覚える", reading: "おぼえる" }] },
      { id: "n3-g-you-ni-suru-s2", my: "အိပ်ခါနီးမှာ ဖုန်း မကြည့်ဖို့ ကြိုးစားနေတယ်။", en: "I try not to look at my phone before bed.", answer: "寝る前は、スマホを見ないようにしています。", highlight: "見ないようにしています", alternatives: ["寝る前には携帯を見ないようにしている。"], hints: [{ ja: "携帯", reading: "けいたい" }] },
      { id: "n3-g-you-ni-suru-s3", my: "နောက်ဆိုရင် အချိန်မီ ရောက်အောင် ဂရုစိုက်ပါ့မယ်။", en: "From now on, I'll make sure to arrive on time.", answer: "これからは、時間通りに来るようにします。", highlight: "来るようにします", alternatives: ["今後は、遅れないようにします。"], hints: [{ ja: "時間通り", reading: "じかんどおり" }, { ja: "今後", reading: "こんご" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D4 ---
  {
    id: "n3-g-you-ni-naru", level: "N3", week: 1, day: 4,
    pattern: "〜ようになる", formation: "V-る (potential) + ようになる",
    meaningEn: "come to ~; become able to ~", meaningMy: "~လာသည် / ~နိုင်လာသည်",
    explanationEn: "Describes a change in ability or habit over time. With the potential form it means you can now do something (泳げるようになった); with a plain verb, a new habit (早く起きるようになった).",
    explanationMy: "အချိန်ကြာလာတာနဲ့ စွမ်းရည် (သို့) အလေ့အထ ပြောင်းလဲလာတာကို ပြပါတယ်။ ဖြစ်နိုင်ခြေပုံစံနဲ့ဆိုရင် အခု လုပ်နိုင်လာပြီ (泳げるようになった = ရေကူးတတ်လာပြီ)၊ ရိုးရိုးကြိယာနဲ့ဆိုရင် အလေ့အထသစ် (早く起きるようになった = စောစော ထလာတယ်) ဖြစ်ပါတယ်။",
    questions: [
      { id: "n3-g-you-ni-naru-q1", sentence: "練習して、やっと自転車に（　）ようになった。", options: ["乗る", "乗れる", "乗れ", "乗った"], answer: 1, full: "練習して、やっと自転車に乗れるようになった。", translationEn: "After practising, I can finally ride a bike.", translationMy: "လေ့ကျင့်ပြီးတော့ နောက်ဆုံးမှာ စက်ဘီး စီးတတ်လာတယ်။" },
      { id: "n3-g-you-ni-naru-q2", sentence: "日本に来てから、毎朝ご飯を作る（　）。", options: ["ようになった", "ようでなった", "ようにになった", "ようなった"], answer: 0, full: "日本に来てから、毎朝ご飯を作るようになった。", translationEn: "Since coming to Japan, I've started cooking breakfast every morning.", translationMy: "ဂျပန်ကို ရောက်ပြီးကတည်းက မနက်တိုင်း ထမင်း ချက်လာတယ်။" },
      { id: "n3-g-you-ni-naru-q3", sentence: "眼鏡をかけたら、黒板の字がよく見える（　）。", options: ["ことにした", "ことはない", "はずがない", "ようになった"], answer: 3, full: "眼鏡をかけたら、黒板の字がよく見えるようになった。", translationEn: "Once I started wearing glasses, I could see the board clearly.", translationMy: "မျက်မှန် တပ်လိုက်တော့ ကျောက်သင်ပုန်းပေါ်က စာကို ကောင်းကောင်း မြင်လာတယ်။" },
      { id: "n3-g-you-ni-naru-q4", sentence: "日本に来て、少しずつ漢字が（　）ようになった。", options: ["読める", "読めた", "読めて", "読めれ"], answer: 0, full: "日本に来て、少しずつ漢字が読めるようになった。", translationEn: "Since coming to Japan, I've gradually become able to read kanji.", translationMy: "ဂျပန်ကို ရောက်ပြီး တဖြည်းဖြည်း ခန်းဂျီး ဖတ်နိုင်လာတယ်။" },
      { id: "n3-g-you-ni-naru-q5", sentence: "前は野菜が嫌いだったが、最近は（　）ようになった。", options: ["食べる", "食べた", "食べて", "食べれ"], answer: 0, full: "前は野菜が嫌いだったが、最近は食べるようになった。", translationEn: "I used to hate vegetables, but lately I've started eating them.", translationMy: "အရင်က ဟင်းသီးဟင်းရွက် မကြိုက်ခဲ့ပေမဲ့ အခုတလော စားလာတယ်။" },
      { id: "n3-g-you-ni-naru-q6", sentence: "毎日練習して、＿＿＿＿＿＿＿★＿＿＿＿。", options: ["泳げる", "やっと", "なった", "ように"], answer: 3, full: "毎日練習して、やっと泳げるようになった。", translationEn: "I practised every day and at last became able to swim.", translationMy: "နေ့တိုင်း လေ့ကျင့်ပြီး နောက်ဆုံးမှာ ရေကူးတတ်လာတယ်။", order: [1, 0, 3, 2] },
      { id: "n3-g-you-ni-naru-q7", sentence: "赤ちゃんが＿＿＿＿★＿＿＿＿＿＿＿。", options: ["なりました", "ように", "歩ける", "一人で"], answer: 2, full: "赤ちゃんが一人で歩けるようになりました。", translationEn: "The baby has learned to walk on its own.", translationMy: "ကလေးငယ်က တစ်ယောက်တည်း လမ်းလျှောက်နိုင်လာပြီ။", order: [3, 2, 1, 0] },
      { id: "n3-g-you-ni-naru-q8", sentence: "勉強を続けて、＿＿＿＿＿＿＿★＿＿＿＿なった。", options: ["日本の", "ように", "ニュースが", "わかる"], answer: 3, full: "勉強を続けて、日本のニュースがわかるようになった。", translationEn: "I kept studying and became able to understand the Japanese news.", translationMy: "ဆက်ပြီး စာလေ့လာတာ ဂျပန် သတင်းတွေကို နားလည်လာတယ်။", order: [0, 2, 3, 1] },
    ],
    sakubun: [
      { id: "n3-g-you-ni-naru-s1", my: "ဂျပန်သတင်းကို နားလည်လာပြီ။", en: "I can understand the Japanese news now.", answer: "日本語のニュースがわかるようになった。", highlight: "わかるようになった", alternatives: ["日本のニュースが理解できるようになった。"], hints: [] },
      { id: "n3-g-you-ni-naru-s2", my: "ကလေးက တစ်ယောက်တည်း အဝတ် ဝတ်တတ်လာပြီ။", en: "My child can now get dressed by herself.", answer: "子どもが一人で服を着られるようになった。", highlight: "着られるようになった", alternatives: ["子どもは一人で服が着られるようになった。"], hints: [{ ja: "着る", reading: "きる" }] },
      { id: "n3-g-you-ni-naru-s3", my: "အလုပ်ပြောင်းပြီးကတည်းက စောစော အိပ်ရာထလာတယ်။", en: "Since changing jobs, I've started getting up early.", answer: "仕事を変えてから、早く起きるようになった。", highlight: "起きるようになった", alternatives: ["転職してから、朝早く起きるようになった。"], hints: [{ ja: "起きる", reading: "おきる" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D5 ---
  {
    id: "n3-g-you-ni", level: "N3", week: 1, day: 5,
    pattern: "〜ように", formation: "V-る / V-ない / V-potential + ように",
    meaningEn: "so that ~; in order that ~", meaningMy: "~အောင် / ~နိုင်အောင်",
    explanationEn: "States a goal you can't directly control: used with potential verbs, the ない-form, or non-volitional verbs (見える, なる). For a direct, intentional purpose use ために.",
    explanationMy: "ရည်ရွယ်ချက်ကို ပြပေမယ့် ကိုယ်တိုင် တိုက်ရိုက် ထိန်းချုပ်လို့ မရတဲ့ ရလဒ်အတွက် သုံးပါတယ် (ဖြစ်နိုင်ခြေကြိယာ၊ ない ပုံစံ၊ 見える/なる စတာတွေနဲ့)။ ကိုယ့်ဆန္ဒနဲ့ တိုက်ရိုက်လုပ်တဲ့ ရည်ရွယ်ချက်ဆိုရင် ために ကို သုံးပါ။",
    questions: [
      { id: "n3-g-you-ni-q1", sentence: "後ろの人にも（　）ように、大きい字で書いてください。", options: ["見る", "見せる", "見た", "見える"], answer: 3, full: "後ろの人にも見えるように、大きい字で書いてください。", translationEn: "Please write in large letters so that people at the back can see too.", translationMy: "နောက်ဘက်က လူတွေလည်း မြင်ရအောင် စာလုံးကြီးကြီး ရေးပါ။" },
      { id: "n3-g-you-ni-q2", sentence: "風邪を（　）ように、毎日うがいをしています。", options: ["ひく", "ひかない", "ひいた", "ひかなくて"], answer: 1, full: "風邪をひかないように、毎日うがいをしています。", translationEn: "I gargle every day so that I don't catch a cold.", translationMy: "အအေးမမိအောင် နေ့တိုင်း ပလုတ်ကျင်းပါတယ်။" },
      { id: "n3-g-you-ni-q3", sentence: "日本語が上手に話せる（　）、毎日練習しています。", options: ["ために", "ことに", "ように", "ところに"], answer: 2, full: "日本語が上手に話せるように、毎日練習しています。", translationEn: "I practice every day so that I can speak Japanese well.", translationMy: "ဂျပန်စကား ကောင်းကောင်း ပြောနိုင်အောင် နေ့တိုင်း လေ့ကျင့်နေတယ်။" },
      { id: "n3-g-you-ni-q4", sentence: "みんなに聞こえる（　）、マイクを使ってください。", options: ["ように", "ために", "ことに", "ところに"], answer: 0, full: "みんなに聞こえるように、マイクを使ってください。", translationEn: "Please use the microphone so that everyone can hear.", translationMy: "လူတိုင်း ကြားရအောင် မိုက်ကရိုဖုန်း သုံးပါ။" },
      { id: "n3-g-you-ni-q5", sentence: "子どもが（　）ように、薬は高い所に置いてください。", options: ["触らない", "触る", "触って", "触った"], answer: 0, full: "子どもが触らないように、薬は高い所に置いてください。", translationEn: "Please put medicine somewhere high so that children don't touch it.", translationMy: "ကလေးတွေ မကိုင်မိအောင် ဆေးကို မြင့်တဲ့နေရာမှာ ထားပါ။" },
      { id: "n3-g-you-ni-q6", sentence: "後ろの席の人にも＿＿＿＿＿＿＿★＿＿＿＿ください。", options: ["ように", "字を", "大きく書いて", "見える"], answer: 1, full: "後ろの席の人にも見えるように字を大きく書いてください。", translationEn: "Please write the letters big so the people at the back can see too.", translationMy: "နောက်ဆုံးတန်းက လူတွေလည်း မြင်ရအောင် စာလုံးကို ကြီးကြီး ရေးပါ။", order: [3, 0, 1, 2] },
      { id: "n3-g-you-ni-q7", sentence: "＿＿＿＿＿＿＿＿＿＿★＿話してください。", options: ["起きない", "赤ちゃんが", "静かに", "ように"], answer: 2, full: "赤ちゃんが起きないように静かに話してください。", translationEn: "Please talk quietly so the baby doesn't wake up.", translationMy: "ကလေးငယ် မနိုးအောင် တိုးတိုး ပြောပါ။", order: [1, 0, 3, 2] },
      { id: "n3-g-you-ni-q8", sentence: "試験に＿＿＿＿＿＿＿★＿＿＿＿います。", options: ["毎晩", "勉強して", "ように", "合格できる"], answer: 0, full: "試験に合格できるように毎晩勉強しています。", translationEn: "I'm studying every night so that I can pass the exam.", translationMy: "စာမေးပွဲ အောင်နိုင်အောင် ညတိုင်း စာကျက်နေတယ်။", order: [3, 2, 0, 1] },
    ],
    sakubun: [
      { id: "n3-g-you-ni-s1", my: "နောက်မကျအောင် စောစော အိမ်က ထွက်ခဲ့တယ်။", en: "I left home early so that I wouldn't be late.", answer: "遅れないように、早く家を出た。", highlight: "遅れないように", alternatives: ["遅刻しないように、早めに家を出ました。"], hints: [{ ja: "遅れる", reading: "おくれる" }, { ja: "遅刻", reading: "ちこく" }] },
      { id: "n3-g-you-ni-s2", my: "ကလေးတွေလည်း နားလည်အောင် လွယ်လွယ်ကူကူ ရှင်းပြပါ။", en: "Please explain simply so that children can understand too.", answer: "子どもにも分かるように、簡単に説明してください。", highlight: "分かるように", alternatives: ["子どもでも理解できるように、やさしく説明してください。"], hints: [{ ja: "簡単", reading: "かんたん" }, { ja: "説明", reading: "せつめい" }, { ja: "理解", reading: "りかい" }] },
      { id: "n3-g-you-ni-s3", my: "ကလေးငယ် နိုးမလာအောင် တိုးတိုး ပြောပါ။", en: "Speak quietly so the baby doesn't wake up.", answer: "赤ちゃんが起きないように、小さい声で話してください。", highlight: "起きないように", alternatives: ["赤ちゃんが目を覚まさないように、静かに話してください。"], hints: [{ ja: "赤ちゃん", reading: "あかちゃん" }, { ja: "目を覚ます", reading: "めをさます" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D5 ---
  {
    id: "n3-g-masu-you-ni", level: "N3", week: 1, day: 5,
    pattern: "〜ますように／〜ませんように", formation: "V-ます + ように（。）／ V-ません + ように（。）",
    meaningEn: "I hope ~; may ~ (a wish or prayer)", meaningMy: "~ပါစေ (ဆုတောင်းခြင်း)",
    explanationEn: "Ending a sentence with 〜ますように。 makes a wish or prayer, as at a shrine or on a card: 合格できますように。(May I pass.) The negative is 〜ませんように: 雨が降りませんように。(I hope it doesn't rain.)",
    explanationMy: "ဝါကျကို 〜ますように။ နဲ့ အဆုံးသတ်ရင် ဆုတောင်းချက် ဖြစ်ပါတယ်။ ဘုရားကျောင်း (神社) မှာ ဆုတောင်းတဲ့အခါ၊ ကတ်ပေါ်မှာ ရေးတဲ့အခါ သုံးတယ်: 合格できますように。(စာမေးပွဲ အောင်ပါစေ)။ အငြင်းက 〜ませんように ပါ: 雨が降りませんように。(မိုးမရွာပါစေနဲ့)။",
    questions: [
      { id: "n3-g-masu-you-ni-q1", sentence: "（神社で）明日の試験に合格（　）。", options: ["できますように", "できるますように", "できませように", "できますようで"], answer: 0, full: "（神社で）明日の試験に合格できますように。", translationEn: "(At a shrine) May I pass tomorrow's exam.", translationMy: "(ဘုရားကျောင်းမှာ) မနက်ဖြန် စာမေးပွဲ အောင်ပါစေ။" },
      { id: "n3-g-masu-you-ni-q2", sentence: "（たなばたの短冊に）家族がみんな元気で（　）。", options: ["いられますように", "いられるますように", "いられませように", "いられますようで"], answer: 0, full: "（たなばたの短冊に）家族がみんな元気でいられますように。", translationEn: "(On a Tanabata wish card) May my whole family stay healthy.", translationMy: "(တာနဘာတ ဆုတောင်းကတ်ပေါ်မှာ) မိသားစု အားလုံး ကျန်းမာနေပါစေ။" },
      { id: "n3-g-masu-you-ni-q3", sentence: "明日の運動会、雨が（　）ように。", options: ["降りません", "降らません", "降りまない", "降りませ"], answer: 0, full: "明日の運動会、雨が降りませんように。", translationEn: "I hope it doesn't rain on tomorrow's sports day.", translationMy: "မနက်ဖြန် အားကစားပွဲမှာ မိုးမရွာပါစေနဲ့။" },
      { id: "n3-g-masu-you-ni-q4", sentence: "おばあちゃんの病気が早く（　）ように。", options: ["よくなります", "よくなりす", "いくなります", "よくなりまし"], answer: 0, full: "おばあちゃんの病気が早くよくなりますように。", translationEn: "I hope Grandma gets better soon.", translationMy: "အဘွားရဲ့ ရောဂါ မြန်မြန် သက်သာပါစေ။" },
      { id: "n3-g-masu-you-ni-q5", sentence: "旅行中、事故に（　）ように。", options: ["遭いません", "遭わません", "遭いまない", "遭いませ"], answer: 0, full: "旅行中、事故に遭いませんように。", translationEn: "I hope we don't have an accident during the trip.", translationMy: "ခရီးသွားနေတုန်း မတော်တဆ မဖြစ်ပါစေနဲ့။" },
      { id: "n3-g-masu-you-ni-q6", sentence: "（神社で）今年も＿＿＿＿＿＿＿★＿＿＿＿ように。", options: ["みんなが", "元気で", "過ごせます", "家族"], answer: 1, full: "（神社で）今年も家族みんなが元気で過ごせますように。", translationEn: "(At a shrine) May my whole family spend this year in good health too.", translationMy: "(ဘုရားကျောင်းမှာ) ဒီနှစ်လည်း မိသားစု အားလုံး ကျန်းမာစွာ နေနိုင်ပါစေ။", order: [3, 0, 1, 2] },
      { id: "n3-g-masu-you-ni-q7", sentence: "明日の試合で、＿＿＿＿★＿＿＿＿＿＿＿ように。", options: ["する人が", "出", "けがを", "ません"], answer: 0, full: "明日の試合で、けがをする人が出ませんように。", translationEn: "I hope nobody gets hurt in tomorrow's match.", translationMy: "မနက်ဖြန် ပွဲမှာ ဒဏ်ရာရတဲ့သူ မရှိပါစေနဲ့။", order: [2, 0, 1, 3] },
      { id: "n3-g-masu-you-ni-q8", sentence: "（カードに）新しい＿＿＿＿＿＿＿★＿＿＿＿ように。", options: ["ます", "でき", "いい友達が", "学校で"], answer: 1, full: "（カードに）新しい学校でいい友達ができますように。", translationEn: "(On a card) I hope I make good friends at my new school.", translationMy: "(ကတ်ပေါ်မှာ) ကျောင်းသစ်မှာ သူငယ်ချင်းကောင်းတွေ ရပါစေ။", order: [3, 2, 1, 0] },
    ],
    sakubun: [
      { id: "n3-g-masu-you-ni-s1", my: "စာမေးပွဲ အောင်ပါစေ။", en: "May I pass the exam.", answer: "試験に合格できますように。", highlight: "合格できますように", alternatives: ["試験に合格しますように。", "試験に受かりますように。"], hints: [{ ja: "合格", reading: "ごうかく" }] },
      { id: "n3-g-masu-you-ni-s2", my: "မနက်ဖြန် မိုးမရွာပါစေနဲ့။", en: "I hope it doesn't rain tomorrow.", answer: "明日、雨が降りませんように。", highlight: "降りませんように", alternatives: ["明日は雨が降りませんように。"], hints: [] },
      { id: "n3-g-masu-you-ni-s3", my: "မိသားစု အားလုံး ကျန်းမာနေပါစေ။", en: "May my whole family stay healthy.", answer: "家族みんなが元気でいられますように。", highlight: "いられますように", alternatives: ["家族がみんな元気でいられますように。", "家族みんなが健康でいられますように。"], hints: [] },
    ],
  },
  // ------------------------------------------------------------ W1 D6 ---
  {
    id: "n3-g-you-to-suru", level: "N3", week: 1, day: 6,
    pattern: "〜ようとする", formation: "V-(よ)う + とする",
    meaningEn: "try to ~; be about to ~", meaningMy: "~ရန် ကြိုးစားသည် / ~တော့မည့်ဆဲဆဲ ဖြစ်သည်",
    explanationEn: "Volitional form + とする: trying to do something (often without success), or being just about to do it when something happens (出かけようとしたとき).",
    explanationMy: "တစ်ခုခု လုပ်ဖို့ ကြိုးစားတာ (အများအားဖြင့် မအောင်မြင်ခဲ့)၊ ဒါမှမဟုတ် လုပ်တော့မယ့် အချိန်မှာ တခြားတစ်ခု ဖြစ်လာတာကို ပြပါတယ် (出かけようとしたとき = အပြင်ထွက်မလို့ လုပ်တုန်း)။",
    questions: [
      { id: "n3-g-you-to-suru-q1", sentence: "出かけ（　）としたとき、雨が降ってきた。", options: ["る", "よう", "ない", "て"], answer: 1, full: "出かけようとしたとき、雨が降ってきた。", translationEn: "Just as I was about to go out, it started to rain.", translationMy: "အပြင်ထွက်မလို့ လုပ်တုန်း မိုးရွာလာတယ်။" },
      { id: "n3-g-you-to-suru-q2", sentence: "赤ちゃんが一人で（　）としている。", options: ["立とう", "立つ", "立って", "立った"], answer: 0, full: "赤ちゃんが一人で立とうとしている。", translationEn: "The baby is trying to stand up on its own.", translationMy: "ကလေးလေးက တစ်ယောက်တည်း မတ်တတ်ရပ်ဖို့ ကြိုးစားနေတယ်။" },
      { id: "n3-g-you-to-suru-q3", sentence: "何度思い出そう（　）、彼の名前が出てこない。", options: ["ばかりで", "ことは", "ように", "としても"], answer: 3, full: "何度思い出そうとしても、彼の名前が出てこない。", translationEn: "However hard I try to remember, his name won't come to me.", translationMy: "ဘယ်နှခါ ပြန်စဉ်းစားကြည့်ကြည့် သူ့နာမည်ကို သတိမရဘူး။" },
      { id: "n3-g-you-to-suru-q4", sentence: "電車に（　）としたとき、ドアが閉まってしまった。", options: ["乗ろう", "乗る", "乗って", "乗れ"], answer: 0, full: "電車に乗ろうとしたとき、ドアが閉まってしまった。", translationEn: "Just as I was about to get on the train, the doors closed.", translationMy: "ရထားပေါ် တက်မလို့ လုပ်တုန်း တံခါး ပိတ်သွားတယ်။" },
      { id: "n3-g-you-to-suru-q5", sentence: "ボールを（　）とした瞬間、足がすべった。", options: ["蹴ろう", "蹴る", "蹴って", "蹴れ"], answer: 0, full: "ボールを蹴ろうとした瞬間、足がすべった。", translationEn: "The moment I tried to kick the ball, my foot slipped.", translationMy: "ဘောလုံးကို ကန်မလို့ လုပ်လိုက်တဲ့ ချက်ချင်းမှာ ခြေထောက် ချော်သွားတယ်။" },
      { id: "n3-g-you-to-suru-q6", sentence: "家を＿＿＿＿＿＿＿★＿＿＿＿電話がかかってきた。", options: ["ようと", "とき", "出", "した"], answer: 3, full: "家を出ようとしたとき電話がかかってきた。", translationEn: "Just as I was about to leave home, the phone rang.", translationMy: "အိမ်က ထွက်မလို့ လုပ်တုန်း ဖုန်းလာတယ်။", order: [2, 0, 3, 1] },
      { id: "n3-g-you-to-suru-q7", sentence: "赤ちゃんがテーブルにつかまって、＿＿＿＿★＿＿＿＿＿＿＿。", options: ["と", "立ち", "している", "上がろう"], answer: 3, full: "赤ちゃんがテーブルにつかまって、立ち上がろうとしている。", translationEn: "The baby is holding on to the table, trying to stand up.", translationMy: "ကလေးငယ်က စားပွဲကို ကိုင်ပြီး မတ်တပ်ထဖို့ ကြိုးစားနေတယ်။", order: [1, 3, 0, 2] },
      { id: "n3-g-you-to-suru-q8", sentence: "思い出そう＿＿＿＿★＿＿＿＿＿＿＿出てこない。", options: ["名前が", "あの人の", "しても", "と"], answer: 2, full: "思い出そうとしてもあの人の名前が出てこない。", translationEn: "However hard I try to remember, that person's name won't come to me.", translationMy: "ပြန်သတိရအောင် ကြိုးစားပေမဲ့ အဲဒီလူ့ နာမည်က ထွက်မလာဘူး။", order: [3, 2, 1, 0] },
    ],
    sakubun: [
      { id: "n3-g-you-to-suru-s1", my: "အိပ်မလို့ လုပ်တုန်း ဖုန်းမြည်လာတယ်။", en: "Just as I was about to go to sleep, the phone rang.", answer: "寝ようとしたとき、電話が鳴った。", highlight: "寝ようとした", alternatives: ["寝ようとしたところに、電話がかかってきた。"], hints: [{ ja: "鳴る", reading: "なる" }] },
      { id: "n3-g-you-to-suru-s2", my: "ပုလင်းအဖုံးကို ဖွင့်ဖို့ ကြိုးစားပေမဲ့ မပွင့်ဘူး။", en: "I tried to open the jar, but the lid wouldn't come off.", answer: "瓶のふたを開けようとしたが、開かなかった。", highlight: "開けようとした", alternatives: ["ふたを開けようとしたけど、全然開かなかった。"], hints: [{ ja: "瓶", reading: "びん" }] },
      { id: "n3-g-you-to-suru-s3", my: "အိမ်က ကြောင်က စားပွဲပေါ် ခုန်တက်ဖို့ ကြိုးစားနေတယ်။", en: "Our cat is trying to jump onto the table.", answer: "うちの猫がテーブルに飛び乗ろうとしている。", highlight: "飛び乗ろうとしている", alternatives: ["猫がテーブルの上に飛び乗ろうとしている。"], hints: [{ ja: "飛び乗る", reading: "とびのる" }] },
    ],
  },
  // ------------------------------------------------------------ W1 D6 ---
  {
    id: "n3-g-you-to-shinai", level: "N3", week: 1, day: 6,
    pattern: "〜ようとしない", formation: "V-(よ)う + としない",
    meaningEn: "won't (even try to) ~; refuses to ~ (about others)", meaningMy: "~ရန် မကြိုးစားသည်၊ ~ရန် ငြင်းဆန်သည် (အခြားသူအကြောင်း)",
    explanationEn: "〜ようとしない says someone shows no will to do something: they refuse or don't even try. It's used about other people, often as a complaint: 弟は野菜を食べようとしない (My brother won't even try vegetables). About yourself, use 〜つもりはない or 〜たくない.",
    explanationMy: "〜ようとしない က တစ်ယောက်ယောက်က တစ်ခုခု လုပ်ဖို့ စိတ်မရှိတာ၊ ငြင်းဆန်တာ ဒါမှမဟုတ် ကြိုးစားတောင် မကြိုးစားတာကို ပြောတာပါ။ တခြားသူအကြောင်း ပြောတဲ့အခါ သုံးပြီး မကျေနပ်တဲ့ လေသံ ပါလေ့ရှိတယ်: 弟は野菜を食べようとしない (ညီလေးက ဟင်းသီးဟင်းရွက် စားဖို့ မကြိုးစားဘူး)။ ကိုယ့်အကြောင်းဆိုရင် 〜つもりはない ဒါမှမဟုတ် 〜たくない ကို သုံးပါ။",
    questions: [
      { id: "n3-g-you-to-shinai-q1", sentence: "息子は何度言っても、部屋を（　）としない。", options: ["片付けよう", "片付ける", "片付けて", "片付け"], answer: 0, full: "息子は何度言っても、部屋を片付けようとしない。", translationEn: "However many times I tell him, my son won't tidy his room.", translationMy: "ဘယ်နှစ်ခါ ပြောပြော သားက အခန်း မရှင်းဘူး။" },
      { id: "n3-g-you-to-shinai-q2", sentence: "彼は、みんなに注意されても、自分の間違いを認め（　）。", options: ["ようとしない", "ようとしなく", "ようとせない", "ようとしず"], answer: 0, full: "彼は、みんなに注意されても、自分の間違いを認めようとしない。", translationEn: "Even when everyone points it out, he won't admit his mistake.", translationMy: "လူတိုင်းက သတိပေးတာတောင် သူက ကိုယ့်အမှားကို ဝန်မခံဘူး။" },
      { id: "n3-g-you-to-shinai-q3", sentence: "うちの猫は、病院に行くとき、かごに（　）。", options: ["入ろうとしない", "入るとしない", "入ってとしない", "入りとしない"], answer: 0, full: "うちの猫は、病院に行くとき、かごに入ろうとしない。", translationEn: "When we go to the vet, our cat refuses to get in the basket.", translationMy: "ဆေးခန်း သွားတဲ့အခါ ကျွန်တော်တို့ ကြောင်က ခြင်းထဲ မဝင်ချင်ဘူး။" },
      { id: "n3-g-you-to-shinai-q4", sentence: "子どもが泣いて、母親から（　）としない。", options: ["離れよう", "離れる", "離れて", "離れた"], answer: 0, full: "子どもが泣いて、母親から離れようとしない。", translationEn: "The child is crying and won't leave its mother.", translationMy: "ကလေးက ငိုပြီး အမေ့ဆီက မခွာချင်ဘူး။" },
      { id: "n3-g-you-to-shinai-q5", sentence: "あの店の人は、客が来ても（　）としない。", options: ["立とう", "立つ", "立って", "立ち"], answer: 0, full: "あの店の人は、客が来ても立とうとしない。", translationEn: "The staff at that shop don't even try to stand up when customers come.", translationMy: "အဲဒီ ဆိုင်က ဝန်ထမ်းက ဧည့်သည် လာတာတောင် ထမရပ်ဘူး။" },
      { id: "n3-g-you-to-shinai-q6", sentence: "妹は＿＿＿＿＿＿＿★＿＿＿＿。", options: ["聞こう", "私の", "話を", "としない"], answer: 0, full: "妹は私の話を聞こうとしない。", translationEn: "My little sister won't listen to what I say.", translationMy: "ညီမက ကျွန်တော့် စကားကို နားမထောင်ချင်ဘူး။", order: [1, 2, 0, 3] },
      { id: "n3-g-you-to-shinai-q7", sentence: "彼は＿＿＿＿★＿＿＿＿＿＿＿しない。", options: ["決して", "疲れていても", "と", "休もう"], answer: 0, full: "彼は疲れていても決して休もうとしない。", translationEn: "Even when he's tired, he never tries to rest.", translationMy: "သူက ပင်ပန်းနေတာတောင် လုံးဝ မနားချင်ဘူး။", order: [1, 0, 3, 2] },
      { id: "n3-g-you-to-shinai-q8", sentence: "祖父は体の具合が悪いのに、＿＿＿＿＿＿＿★＿＿＿＿。", options: ["病院に", "行こう", "しない", "と"], answer: 3, full: "祖父は体の具合が悪いのに、病院に行こうとしない。", translationEn: "My grandfather feels unwell, yet he won't go to the hospital.", translationMy: "အဘိုးက နေမကောင်းပေမဲ့ ဆေးရုံ မသွားချင်ဘူး။", order: [0, 1, 3, 2] },
    ],
    sakubun: [
      { id: "n3-g-you-to-shinai-s1", my: "ညီလေးက ဟင်းသီးဟင်းရွက်ကို စားဖို့ မကြိုးစားဘူး။", en: "My little brother won't even try vegetables.", answer: "弟は野菜を食べようとしない。", highlight: "食べようとしない", alternatives: ["弟は野菜を食べようとしません。"], hints: [] },
      { id: "n3-g-you-to-shinai-s2", my: "သူက ကိုယ့်အမှားကို ဝန်ခံဖို့ မကြိုးစားဘူး။", en: "He won't admit his mistake.", answer: "彼は自分の間違いを認めようとしない。", highlight: "認めようとしない", alternatives: ["彼は自分のミスを認めようとしない。"], hints: [{ ja: "認める", reading: "みとめる" }] },
      { id: "n3-g-you-to-shinai-s3", my: "ကလေးက အိပ်ဖို့ မကြိုးစားဘူး။", en: "The child won't go to sleep.", answer: "子どもが寝ようとしない。", highlight: "寝ようとしない", alternatives: ["子どもがなかなか寝ようとしない。"], hints: [] },
    ],
  },
];
