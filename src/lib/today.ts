// What Home shows for "today". Pure, so it can be unit-tested.
//
// Until the study tracks exist, the card pools come from the sample seed
// content sizes (12 Kanji, 12 Goi, 10 Grammar questions) and nothing is due
// or done yet. When Kanji/Goi/Grammar are built, the caller passes real
// FSRS due counts, remaining new cards and today's finished items instead.

export type TrackCounts = { due: number; new: number };

export type TodayInput = {
  dailyNewLimit: number;
  kanji: { due: number; newAvailable: number };
  goi: { due: number; newAvailable: number };
  grammarQuestions: number;
  mistakes: number;
  done: number;
};

export type TodaySummary = {
  kanji: TrackCounts;
  goi: TrackCounts;
  grammarQuestions: number;
  mistakes: number;
  done: number;
  total: number;
  minutes: number;
};

// Rough pace: a flashcard ~15 s, a grammar question with its explanation ~40 s.
const SECONDS_PER_CARD = 15;
const SECONDS_PER_QUESTION = 40;

export function summarizeToday(input: TodayInput): TodaySummary {
  // The daily new-card limit covers Kanji + Goi together; split it, and give
  // any share one track can't use to the other.
  const half = Math.ceil(input.dailyNewLimit / 2);
  let kanjiNew = Math.min(input.kanji.newAvailable, half);
  const goiNew =Math.min(input.goi.newAvailable, input.dailyNewLimit - kanjiNew);
  kanjiNew = Math.min(input.kanji.newAvailable, input.dailyNewLimit - goiNew);

  const cards = input.kanji.due + kanjiNew + input.goi.due + goiNew;
  const total = cards + input.grammarQuestions;
  const done = Math.min(input.done, total);
  const remainingSeconds =
    Math.max(cards - done, 0) * SECONDS_PER_CARD + input.grammarQuestions * SECONDS_PER_QUESTION;

  return {
    kanji: { due: input.kanji.due, new: kanjiNew },
    goi: { due: input.goi.due, new: goiNew },
    grammarQuestions: input.grammarQuestions,
    mistakes: input.mistakes,
    done,
    total,
    minutes: done >= total ? 0 : Math.max(1, Math.round(remainingSeconds / 60)),
  };
}
