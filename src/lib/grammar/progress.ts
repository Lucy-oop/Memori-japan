// Grammar progress: no FSRS. Each MC question and each 作文 sentence keeps a
// small state; whether it sits in /mistakes follows the shared rule in
// src/lib/mistakes.ts (Close only exists for 作文).

import { applyMistake, NO_MISTAKE, type MistakeResult, type MistakeState } from "@/lib/mistakes";

export type GrammarKind = "mc" | "sakubun";
export type GrammarResult = MistakeResult;

export type GrammarItemState = MistakeState & {
  /** A GrammarQuestion id (mc) or SakubunItem id (sakubun). */
  itemId: string;
  kind: GrammarKind;
  attempts: number;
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
  const mistake = applyMistake(prev ? normalize(prev) : NO_MISTAKE, result, at);
  return { ...mistake, itemId, kind, attempts: (prev?.attempts ?? 0) + 1, lastResult: result, lastAt: at.toISOString() };
}

/** States saved before misses / lastStepOn existed get sensible defaults. */
export function normalize(s: GrammarItemState): GrammarItemState {
  return { ...s, misses: s.misses ?? (s.inMistakes ? 1 : 0), lastStepOn: s.lastStepOn ?? null };
}

export function countMistakes(states: Record<string, { inMistakes: boolean }>): number {
  return Object.values(states).filter((s) => s.inMistakes).length;
}
