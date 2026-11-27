// The one mistakes rule, shared by every track (Kanji, Goi, Grammar MC, 作文).
// Pure, so it's unit-tested.
//
// - wrong (Again / wrong answer / Missed): into Mistakes, run back to 0.
// - close (Hard / Close): adds nothing; resets the run of an item already in Mistakes.
// - right (Good / Easy / right answer / Got it): one step toward clearing,
//   at most once per calendar day. The day of a miss counts as that day's
//   step, so clearing always means remembering it on two later days.
// - CLEAR_STREAK steps clear the item.

export type MistakeResult = "right" | "close" | "wrong";

export const CLEAR_STREAK = 2;
/** Goi/Kanji cards missed this many times get the Leech badge. */
export const LEECH_MISSES = 4;

export type MistakeState = {
  inMistakes: boolean;
  /** Steps toward clearing (0 … CLEAR_STREAK-1 while in Mistakes). */
  streak: number;
  /** Times answered wrong, ever. */
  misses: number;
  /** Local calendar day (YYYY-MM-DD) of the last miss or step; null if never. */
  lastStepOn: string | null;
};

export const NO_MISTAKE: MistakeState = { inMistakes: false, streak: 0, misses: 0, lastStepOn: null };

/** Local calendar day as YYYY-MM-DD. */
export function localDay(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function applyMistake(prev: MistakeState | null | undefined, result: MistakeResult, now: Date): MistakeState {
  const s = prev ?? NO_MISTAKE;
  const today = localDay(now);
  if (result === "wrong") {
    return { inMistakes: true, streak: 0, misses: s.misses + 1, lastStepOn: today };
  }
  if (!s.inMistakes) return s;
  if (result === "close") return { ...s, streak: 0 };
  if (s.lastStepOn === today) return s; // already moved (or missed) today
  const streak = s.streak + 1;
  return streak >= CLEAR_STREAK
    ? { ...s, inMistakes: false, streak: 0, lastStepOn: today }
    : { ...s, streak, lastStepOn: today };
}

/** Can practising this item today move it toward clearing? */
export function canStepToday(s: MistakeState, now: Date): boolean {
  return s.inMistakes && s.lastStepOn !== localDay(now);
}

/** Flashcard grade → mistake result. */
export function gradeResult(grade: 1 | 2 | 3 | 4): MistakeResult {
  return grade === 1 ? "wrong" : grade === 2 ? "close" : "right";
}
