# N5 syllabus map (Memori's own plan)

There is no 総まとめ book for N5, so this plan is Memori's own: 6 weeks × 6 study days, Day 7 = review + weekly test.
Per study day: **3 Kanji cards · 8 Goi words · 1 grammar pattern** → 108 Kanji · 288 Goi · 36 grammar for the level.

- **Kanji:** a mix of core single-kanji words (山, 父, 水) and essential N5 compounds (日本, 学生, 毎日). Character data comes from the shared table (`src/content/kanjiTable.ts`), so a kanji reads the same at every level.
- **No repeats across levels:** a Kanji compound already in another level's Kanji deck (友達, 昨日, 忙しい…) isn't repeated, and neither is a Goi word in another level's Goi deck. A test enforces both. (Kanji and Goi decks may share a word, as N3's already do.)
- **Ids:** `n5-k-*`, `n5-v-*`, `n5-g-*`. Locked once N5 ships (D5).
- All six weeks are written. Changes from the first plan: 国→空 (W3), 月/火/金/年→weekday compounds and 週/分→一週間/時間 (W4), 大学→高校 (W5), because those words were already Goi words or cards.

| Week · Day | Theme | Kanji | Grammar |
|---|---|---|---|
| **W1** | **はじめまして** | | |
| D1 | あいさつ・自己紹介 | 人 日本 名前 | N は N です |
| D2 | これ・それ・あれ | 学生 先生 本 | これ／それ／あれ・この N |
| D3 | 数字と時間 | 百 千 円 | 〜から〜まで |
| D4 | 毎日の生活 | 毎日 今 午前 | 〜ます／〜ません／〜ました |
| D5 | どこへ行きますか | 行く 来る 学校 | (場所)へ 行きます |
| D6 | だれと・なにで | 父 母 男 | N で (means) |
| **W2** | **食べ物と買い物** | | |
| D1 | 食べる・飲む | 食べる 飲む 水 | N を V |
| D2 | レストランで | 肉 魚 お茶 | 〜ませんか／〜ましょう |
| D3 | い形容詞 | 高い 安い 新しい | い-adjectives |
| D4 | な形容詞 | 古い 白い 小さい | な-adjectives |
| D5 | 店で | 店 買う 半分 | あります／います |
| D6 | ほしいもの | 車 お金 電話 | 〜が ほしい |
| **W3** | **町と場所** | | |
| D1 | 自然 | 山 川 天気 | 〜に〜が あります |
| D2 | どこにありますか | 上 下 中 | N の 上／下／中 |
| D3 | 道をきく | 右 左 外 | 〜て ください |
| D4 | 方角 | 東 西 北 | 〜ている (in progress) |
| D5 | 旅行 | 南 空 雨 | 〜ても いいです |
| D6 | 会社・電車 | 会社 電車 電気 | 〜ては いけません |
| **W4** | **一週間の予定** | | |
| D1 | 曜日① | 月曜日 火曜日 水曜日 | 〜て、〜 (sequence) |
| D2 | 曜日② | 木曜日 金曜日 土曜日 | 〜てから |
| D3 | 時間 | 一週間 何 時間 | 〜たい |
| D4 | 前と後 | 午後 前 後で | 〜ないで ください |
| D5 | 休み | 休む 入る 出る | 〜なければ なりません |
| D6 | 家で | 帰る 読む 書く | 〜なくても いいです |
| **W5** | **経験と比べること** | | |
| D1 | 見る・聞く | 見る 聞く 話す | 〜たことが あります |
| D2 | 人に会う | 言う 会う 立つ | 〜たり〜たり します |
| D3 | 多い・少ない | 多い 少ない 高校 | A は B より〜 |
| D4 | 家族 | 女 子ども 一人 | 〜の中で〜が いちばん |
| D5 | 体① | 目 耳 口 | 〜が 好き／上手です |
| D6 | 体② | 手 足 先週 | 〜とき |
| **W6** | **気持ちと予定** | | |
| D1 | 数える① | 一つ 二つ 三つ | 〜でしょう |
| D2 | 数える② | 四つ 五つ 六つ | 〜と 思います |
| D3 | 数える③ | 七つ 八つ 九つ | 〜つもりです |
| D4 | 来年 | 十 万 来年 | 〜前に／〜た後で |
| D5 | 毎週 | 今週 来週 毎週 | 〜ながら |
| D6 | 外国語 | 日本語 外国 大人 | 〜から (reason)／〜が (but) |

**Goi:** 8 words per day on the day's theme (W1 written: self-introduction, things, time, daily life, places, family and transport). Goi words don't repeat Kanji cards of the same level.

**Status (2026-12-01):** N5 complete: 108 Kanji · 288 Goi · 36 grammar (each with 3 quiz questions, a Day 7 test question, 3 作文 items and furigana). Reviews: docs/review/n5-w1.md…n5-w6.md (W1: no fixes sent). N5 ships with D5 (AVAILABLE_LEVELS), when its ids lock.
