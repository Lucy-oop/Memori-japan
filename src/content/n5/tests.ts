// N5 Day 7 test questions: one exam-style question per pattern, kept out of
// the daily quizzes. Original sentences; Burmese is a draft pending review.
// Merged into each pattern as `test`.

import type { GrammarQuestion } from "../types";

export const N5_TESTS: Record<string, GrammarQuestion> = {
  "n5-g-wa-desu": { id: "n5-g-wa-desu-t1", sentence: "「すみません、山田さんですか。」「いいえ、山田（　）。木村です。」", options: ["です", "じゃありません", "ですか", "は"], answer: 1, full: "「すみません、山田さんですか。」「いいえ、山田じゃありません。木村です。」", translationEn: "\"Excuse me, are you Mr Yamada?\" \"No, I'm not Yamada. I'm Kimura.\"", translationMy: "\"တစ်ဆိတ်လောက်၊ ယာမာဒါစံလား။\" \"ဟင့်အင်း၊ ယာမာဒါ မဟုတ်ပါဘူး။ ကိမူရ ပါ။\"" },
  "n5-g-kore-sore-are": { id: "n5-g-kore-sore-are-t1", sentence: "「すみません、（　）靴はいくらですか。」「三千円です。」", options: ["あれ", "あの", "あそこ", "あちら"], answer: 1, full: "「すみません、あの靴はいくらですか。」「三千円です。」", translationEn: "\"Excuse me, how much are those shoes over there?\" \"3,000 yen.\"", translationMy: "\"တစ်ဆိတ်လောက်၊ ဟိုက ဖိနပ် ဘယ်လောက်လဲ။\" \"သုံးထောင် ယန်းပါ။\"" },
  "n5-g-kara-made": { id: "n5-g-kara-made-t1", sentence: "「テストは何時（　）ですか。」「十一時までです。」", options: ["から", "まで", "に", "で"], answer: 1, full: "「テストは何時までですか。」「十一時までです。」", translationEn: "\"Until what time is the test?\" \"Until eleven.\"", translationMy: "\"စာမေးပွဲက ဘယ်နှနာရီအထိလဲ။\" \"ဆယ့်တစ်နာရီအထိပါ။\"" },
  "n5-g-masu": { id: "n5-g-masu-t1", sentence: "明日は朝七時に（　）。", options: ["起きます", "起きました", "起きませんでした", "起きて"], answer: 0, full: "明日は朝七時に起きます。", translationEn: "Tomorrow I'll get up at seven.", translationMy: "မနက်ဖြန် မနက် ခုနစ်နာရီမှာ အိပ်ရာထမယ်။" },
  "n5-g-e-iku": { id: "n5-g-e-iku-t1", sentence: "冬休みに国（　）帰ります。", options: ["へ", "を", "で", "と"], answer: 0, full: "冬休みに国へ帰ります。", translationEn: "I'm going back to my country for the winter holidays.", translationMy: "ဆောင်းရာသီ ပိတ်ရက်မှာ ကိုယ့်နိုင်ငံကို ပြန်မယ်။" },
  "n5-g-de-shudan": { id: "n5-g-de-shudan-t1", sentence: "レポートは日本語（　）書いてください。", options: ["で", "に", "へ", "が"], answer: 0, full: "レポートは日本語で書いてください。", translationEn: "Please write the report in Japanese.", translationMy: "အစီရင်ခံစာကို ဂျပန်လိုနဲ့ ရေးပါ။" },
  "n5-g-o-v": { id: "n5-g-o-v-t1", sentence: "毎晩、日本語の新聞（　）読みます。", options: ["を", "が", "に", "へ"], answer: 0, full: "毎晩、日本語の新聞を読みます。", translationEn: "Every evening I read a Japanese newspaper.", translationMy: "ညတိုင်း ဂျပန် သတင်းစာ ဖတ်တယ်။" },
  "n5-g-masenka": { id: "n5-g-masenka-t1", sentence: "「明日、一緒に図書館へ（　）。」「すみません、明日はちょっと…。」", options: ["行きません", "行きませんか", "行きました", "行きませんでした"], answer: 1, full: "「明日、一緒に図書館へ行きませんか。」「すみません、明日はちょっと…。」", translationEn: "\"Would you like to go to the library together tomorrow?\" \"Sorry, tomorrow's a bit…\"", translationMy: "\"မနက်ဖြန် အတူတူ စာကြည့်တိုက် သွားကြမလား။\" \"တောင်းပန်ပါတယ်၊ မနက်ဖြန်တော့ နည်းနည်း…။\"" },
  "n5-g-i-adj": { id: "n5-g-i-adj-t1", sentence: "先週のテストはあまり（　）です。", options: ["難しいでした", "難しくないでした", "難しくなかった", "難しかったじゃない"], answer: 2, full: "先週のテストはあまり難しくなかったです。", translationEn: "Last week's test wasn't very difficult.", translationMy: "ပြီးခဲ့တဲ့ အပတ်က စာမေးပွဲက သိပ် မခက်ခဲ့ဘူး။" },
  "n5-g-na-adj": { id: "n5-g-na-adj-t1", sentence: "富士山は（　）山です。", options: ["有名", "有名の", "有名い", "有名な"], answer: 3, full: "富士山は有名な山です。", translationEn: "Mount Fuji is a famous mountain.", translationMy: "ဖူဂျီတောင်က နာမည်ကြီးတဲ့ တောင်ပါ။" },
  "n5-g-arimasu-imasu": { id: "n5-g-arimasu-imasu-t1", sentence: "駅の前に大きいスーパーが（　）。", options: ["います", "あります", "でした", "がいます"], answer: 1, full: "駅の前に大きいスーパーがあります。", translationEn: "There's a big supermarket in front of the station.", translationMy: "ဘူတာရှေ့မှာ စူပါမားကက် အကြီးကြီး ရှိတယ်။" },
  "n5-g-ga-hoshii": { id: "n5-g-ga-hoshii-t1", sentence: "去年はカメラがとても（　）です。でも、今はほしくないです。", options: ["ほしい", "ほしかった", "ほしくない", "ほしいでした"], answer: 1, full: "去年はカメラがとてもほしかったです。でも、今はほしくないです。", translationEn: "Last year I really wanted a camera. But now I don't.", translationMy: "မနှစ်က ကင်မရာ အရမ်း လိုချင်ခဲ့တယ်။ ဒါပေမဲ့ အခုတော့ မလိုချင်တော့ဘူး။" },
};
