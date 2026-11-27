// What Home and the study sessions treat as "today". Pure, so it's unit-tested.

export type TrackToday = {
  /** Cards due for review right now. */
  due: number;
  /** Cards of the active level never studied yet. */
  newAvailable: number;
  /** Distinct cards first studied today. */
  introducedToday: number;
  /** Distinct cards reviewed today (new or not). */
  reviewedToday: number;
};

export type TodayInput = {
  dailyNewLimit: number;
  kanji: TrackToday;
  goi: TrackToday;
  grammarQuestions: number;
  mistakes: number;
};

export type TrackCounts = { due: number; new: number };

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

/**
 * Splits the daily new-card limit (Kanji + Goi together) into a share per
 * track. Shares are computed on the whole day's limit and availability, so
 * studying some Kanji doesn't re-split what is left.
 */
export function newCardShares(dailyNewLimit: number, kanjiPool: number, goiPool: number) {
  const half = Math.ceil(dailyNewLimit / 2);
  let kanji = Math.min(kanjiPool, half);
  const goi = Math.min(goiPool, dailyNewLimit - kanji);
  kanji = Math.min(kanjiPool, dailyNewLimit - goi);
  return { kanji, goi };
}

function remainingNew(share: number, t: TrackToday) {
  return Math.max(0, Math.min(share - t.introducedToday, t.newAvailable));
}

export function summarizeToday(input: TodayInput): TodaySummary {
  // Pools as they were at the start of the day.
  const shares = newCardShares(
    input.dailyNewLimit,
    input.kanji.newAvailable + input.kanji.introducedToday,
    input.goi.newAvailable + input.goi.introducedToday,
  );
  const kanjiNew = remainingNew(shares.kanji, input.kanji);
  const goiNew = remainingNew(shares.goi, input.goi);

  const cardsLeft = input.kanji.due + kanjiNew + input.goi.due + goiNew;
  const done = input.kanji.reviewedToday + input.goi.reviewedToday;
  const remaining = cardsLeft + input.grammarQuestions;
  const seconds = cardsLeft * SECONDS_PER_CARD + input.grammarQuestions * SECONDS_PER_QUESTION;

  return {
    kanji: { due: input.kanji.due, new: kanjiNew },
    goi: { due: input.goi.due, new: goiNew },
    grammarQuestions: input.grammarQuestions,
    mistakes: input.mistakes,
    done,
    total: done + remaining,
    minutes: remaining === 0 ? 0 : Math.max(1, Math.round(seconds / 60)),
  };
}

export const EMPTY_TRACK: TrackToday = { due: 0, newAvailable: 0, introducedToday: 0, reviewedToday: 0 };
