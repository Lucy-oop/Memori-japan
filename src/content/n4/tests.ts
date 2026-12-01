// N4 Day 7 test questions: one exam-style question per pattern, kept out of
// the daily quizzes. Original sentences; Burmese is a draft pending review.
// Merged into each pattern as `test`.

import type { GrammarQuestion } from "../types";

export const N4_TESTS: Record<string, GrammarQuestion> = {
  "n4-g-futsuukei": { id: "n4-g-futsuukei-t1", sentence: "「昨日のテスト、どうだった？」「全然（　）よ。」", options: ["できません", "できない", "できなかった", "できました"], answer: 2, full: "「昨日のテスト、どうだった？」「全然できなかったよ。」", translationEn: "\"How was yesterday's test?\" \"I couldn't do it at all.\"", translationMy: "\"မနေ့က စာမေးပွဲ ဘယ်လိုလဲ။\" \"လုံးဝ မဖြေနိုင်ခဲ့ဘူး။\"" },
  "n4-g-ndesu": { id: "n4-g-ndesu-t1", sentence: "すみません、駅へ行きたい（　）が、道を教えてください。", options: ["なんです", "ます", "んです", "んだです"], answer: 2, full: "すみません、駅へ行きたいんですが、道を教えてください。", translationEn: "Excuse me, I'd like to get to the station. Could you tell me the way?", translationMy: "တစ်ဆိတ်လောက်၊ ဘူတာကို သွားချင်လို့ပါ၊ လမ်း ပြောပြပေးပါ။" },
  "n4-g-koto-ga-dekiru": { id: "n4-g-koto-ga-dekiru-t1", sentence: "ここでは、たばこを（　）ことができません。", options: ["吸って", "吸った", "吸う", "吸い"], answer: 2, full: "ここでは、たばこを吸うことができません。", translationEn: "You can't smoke here.", translationMy: "ဒီမှာ ဆေးလိပ် သောက်လို့ မရဘူး။" },
  "n4-g-kanoukei": { id: "n4-g-kanoukei-t1", sentence: "「何か外国語が（　）か。」「英語とタイ語が話せます。」", options: ["話します", "話せれます", "話せます", "話させます"], answer: 2, full: "「何か外国語が話せますか。」「英語とタイ語が話せます。」", translationEn: "\"Can you speak any foreign languages?\" \"I can speak English and Thai.\"", translationMy: "\"နိုင်ငံခြား ဘာသာစကား ပြောနိုင်လား။\" \"အင်္ဂလိပ်နဲ့ ထိုင်း ပြောနိုင်တယ်။\"" },
  "n4-g-ikoukei": { id: "n4-g-ikoukei-t1", sentence: "雨が止んだから、散歩（　）。", options: ["すよう", "しろう", "しよう", "さよう"], answer: 2, full: "雨が止んだから、散歩しよう。", translationEn: "The rain has stopped, so let's go for a walk.", translationMy: "မိုးတိတ်သွားပြီမို့ လမ်းလျှောက်ကြစို့။" },
  "n4-g-you-to-omou": { id: "n4-g-you-to-omou-t1", sentence: "今日はちょっと疲れたから、早く（　）と思います。", options: ["寝ろう", "寝よう", "寝おう", "寝るよう"], answer: 1, full: "今日はちょっと疲れたから、早く寝ようと思います。", translationEn: "I'm a bit tired today, so I think I'll go to bed early.", translationMy: "ဒီနေ့ နည်းနည်း ပင်ပန်းလို့ စောစော အိပ်မယ်လို့ စဉ်းစားထားတယ်။" },
  "n4-g-yotei": { id: "n4-g-yotei-t1", sentence: "新しい駅は来年の春に（　）予定です。", options: ["できて", "できた", "できる", "でき"], answer: 2, full: "新しい駅は来年の春にできる予定です。", translationEn: "The new station is scheduled to open next spring.", translationMy: "ဘူတာအသစ်က နောက်နှစ် နွေဦးမှာ ပြီးမယ်လို့ စီစဉ်ထားတယ်။" },
  "n4-g-koto-ga-aru": { id: "n4-g-koto-ga-aru-t1", sentence: "母は夜遅くまで（　）ことがあります。", options: ["働いて", "働く", "働き", "働こう"], answer: 1, full: "母は夜遅くまで働くことがあります。", translationEn: "My mother sometimes works until late at night.", translationMy: "အမေက တစ်ခါတစ်ရံ ညနက်တဲ့အထိ အလုပ်လုပ်တတ်တယ်။" },
  "n4-g-shi": { id: "n4-g-shi-t1", sentence: "頭も痛い（　）、熱もあるし、今日は会社を休みます。", options: ["から", "て", "し", "が"], answer: 2, full: "頭も痛いし、熱もあるし、今日は会社を休みます。", translationEn: "I've got a headache and a fever too, so I'm taking the day off work.", translationMy: "ခေါင်းလည်း ကိုက်တယ်၊ ဖျားလည်း ဖျားတယ်၊ ဒါကြောင့် ဒီနေ့ အလုပ် နားမယ်။" },
  "n4-g-node": { id: "n4-g-node-t1", sentence: "すみません、この漢字が読めない（　）、教えてくれませんか。", options: ["のに", "ても", "ので", "まで"], answer: 2, full: "すみません、この漢字が読めないので、教えてくれませんか。", translationEn: "Excuse me, I can't read this kanji. Could you tell me how?", translationMy: "တစ်ဆိတ်လောက်၊ ဒီ ခန်းဂျီးကို မဖတ်တတ်လို့ သင်ပေးလို့ ရမလား။" },
};
