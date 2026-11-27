// Grammar progress: no FSRS. Each MC question and each 作文 sentence keeps a
// small state that decides whether it sits in /mistakes. Pure, so it's unit-tested.
//
// Rules
// - wrong (MC) / missed (作文): goes to mistakes, streak back to 0.
// - right (MC) / got it (作文): streak + 1. An item in mistakes leaves after
//   CLEAR_STREAK right answers in a row.
// - close (作文 only): never adds to mistakes, but breaks the streak of an
//   item that's already there (it hasn't been got right yet).

export type GrammarKind = "mc" | "sakubun";
export type GrammarResult = "right" | "close" | "wrong";

export const CLEAR_STREAK = 2;

export type GrammarItemState = {
  /** A GrammarQuestion id (mc) or SakubunItem id (sakubun). */
  itemId: string;
  kind: GrammarKind;
  attempts: number;
  /** Right answers in a row. */
  streak: number;
  inMistakes: boolean;
  lastResult: GrammarResult;
  lastAt: string;
};

export function applyResult(
  prev: GrammarItemState | null | undefined,
  itemId: string,
  kind: GrammarKind,
  result: GrammarResult,
  at: Date,
): GrammarItemState {
  const base = prev ?? { itemId, kind, attempts: 0, streak: 0, inMistakes: false };
  let { streak, inMistakes } = base;
  if (result === "wrong") {
    streak = 0;
    inMistakes = true;
  } else if (result === "close") {
    streak = 0;
  } else {
    streak += 1;
    if (inMistakes && streak >= CLEAR_STREAK) inMistakes = false;
  }
  return { itemId, kind, attempts: base.attempts + 1, streak, inMistakes, lastResult: result, lastAt: at.toISOString() };
}

export function countMistakes(states: Record<string, GrammarItemState>): number {
  return Object.values(states).filter((s) => s.inMistakes).length;
}
