// /progress maths. Pure (no storage, no React) so it's unit-tested.
// Days are local YYYY-MM-DD strings (see localDay).

import type { LevelContent } from "@/content/types";
import type { GrammarItemState } from "@/lib/grammar/progress";
import { localDay } from "@/lib/mistakes";
import type { GymTrack } from "@/lib/profile";
import type { StoredCard } from "@/lib/srs/scheduler";

export type StatTrack = GymTrack | "test";

/** One row of activity_by_day (or its demo equivalent). */
export type ActivityRow = { day: string; track: StatTrack; answers: number; correct: number; newItems: number; seconds: number };

export type DayTotals = { answers: number; seconds: number; byTrack: Record<StatTrack, number> };

const EMPTY_TRACKS = (): Record<StatTrack, number> => ({ kanji: 0, goi: 0, grammar: 0, test: 0 });

export function byDay(rows: ActivityRow[]): Map<string, DayTotals> {
  const out = new Map<string, DayTotals>();
  for (const r of rows) {
    const d = out.get(r.day) ?? { answers: 0, seconds: 0, byTrack: EMPTY_TRACKS() };
    d.answers += r.answers;
    d.seconds += r.seconds;
    d.byTrack[r.track] += r.answers;
    out.set(r.day, d);
  }
  return out;
}

const addDays = (now: Date, n: number) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + n);

// ---------------------------------------------------------------- exam ---

/** JLPT sittings are on the first Sunday of July and December. */
export function examDate(session: string): Date | null {
  const m = /^(\d{4})-(07|12)$/.exec(session);
  if (!m) return null;
  const first = new Date(Number(m[1]), Number(m[2]) - 1, 1);
  return addDays(first, (7 - first.getDay()) % 7);
}

/** The next `count` sittings from today (today's counts until it's over). */
export function upcomingSessions(now: Date, count = 3): string[] {
  const out: string[] = [];
  for (let y = now.getFullYear(); out.length < count; y++)
    for (const m of ["07", "12"]) {
      const s = `${y}-${m}`;
      if (out.length < count && localDay(examDate(s)!) >= localDay(now)) out.push(s);
    }
  return out;
}

/** Days from today to the exam (0 on the day). */
export function daysUntil(date: Date, now: Date): number {
  const a = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((date.getTime() - a.getTime()) / 86_400_000);
}

/** No choice saved → the next sitting at least 30 days away. */
export function resolveExam(saved: string | null, now: Date): string | null {
  if (saved === "none") return null;
  if (saved && examDate(saved)) return saved;
  return upcomingSessions(now, 3).find((s) => daysUntil(examDate(s)!, now) >= 30) ?? null;
}

// -------------------------------------------------------------- streak ---

export function streaks(days: Map<string, DayTotals>, now: Date) {
  const active = (d: Date) => (days.get(localDay(d))?.answers ?? 0) > 0;
  let current = 0;
  const start = active(now) ? 0 : active(addDays(now, -1)) ? 1 : -1;
  if (start >= 0) while (active(addDays(now, -(start + current)))) current++;
  const sorted = [...days.entries()].filter(([, v]) => v.answers > 0).map(([d]) => d).sort();
  let longest = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of sorted) {
    const [y, m, dd] = d.split("-").map(Number);
    run = prev && localDay(addDays(new Date(y, m - 1, dd), -1)) === prev ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = d;
  }
  return { current, longest: Math.max(longest, current), total: sorted.length };
}

// ------------------------------------------------------------- heatmap ---

export type HeatCell = { day: string; answers: number; level: 0 | 1 | 2 | 3 | 4; future: boolean };

/** `weeks` Monday-first columns ending with this week; level = quartile of the busiest day. */
export function heatmap(days: Map<string, DayTotals>, now: Date, weeks: number): HeatCell[][] {
  const mondayOffset = (now.getDay() + 6) % 7;
  const firstMonday = addDays(now, -mondayOffset - (weeks - 1) * 7);
  const today = localDay(now);
  const max = Math.max(1, ...[...days.values()].map((d) => d.answers));
  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, i) => {
      const day = localDay(addDays(firstMonday, w * 7 + i));
      const answers = days.get(day)?.answers ?? 0;
      const level = answers === 0 ? 0 : (Math.min(4, Math.ceil((answers / max) * 4)) as 1 | 2 | 3 | 4);
      return { day, answers, level, future: day > today };
    }),
  );
}

/** Monday-first bars for the current week. */
export function weekBars(days: Map<string, DayTotals>, now: Date) {
  const mondayOffset = (now.getDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, i) => {
    const day = localDay(addDays(now, i - mondayOffset));
    const d = days.get(day);
    return { day, byTrack: d?.byTrack ?? EMPTY_TRACKS(), answers: d?.answers ?? 0, seconds: d?.seconds ?? 0, future: day > localDay(now) };
  });
}

// ---------------------------------------------------------------- pace ---

export const PACE_WINDOW = 14;
export const PACE_MIN_DAYS = 3;

/**
 * New items per day over the last 14 days → when the level's remaining unseen
 * items would all be introduced. Null when there isn't enough to go on
 * (fewer than 3 study days, or no new items).
 */
export function pace(rows: ActivityRow[], now: Date, remaining: number): { perDay: number; finish: Date } | null {
  const since = localDay(addDays(now, -(PACE_WINDOW - 1)));
  const recent = rows.filter((r) => r.day >= since && r.day <= localDay(now));
  const studyDays = new Set(recent.filter((r) => r.answers > 0).map((r) => r.day)).size;
  const fresh = recent.reduce((n, r) => n + r.newItems, 0);
  if (studyDays < PACE_MIN_DAYS || fresh === 0) return null;
  const perDay = fresh / PACE_WINDOW;
  return { perDay, finish: addDays(now, Math.ceil(remaining / perDay)) };
}

// ----------------------------------------------------------- readiness ---

/** Retained about three weeks or more. */
export const MASTERY_STABILITY_DAYS = 21;

export type TrackReadiness = { total: number; seen: number; mastered: number; accuracy: number | null };

export function cardMastered(c: StoredCard | undefined): boolean {
  return !!c && c.state === 2 && c.stability >= MASTERY_STABILITY_DAYS;
}

export function grammarMastered(s: GrammarItemState | undefined): boolean {
  return !!s && s.attempts > 0 && s.lastResult === "right" && !s.inMistakes;
}

/** Mastery per track for one level, plus 30-day accuracy from the activity rows. */
export function readiness(o: {
  content: LevelContent;
  kanji: Record<string, StoredCard>;
  goi: Record<string, StoredCard>;
  grammar: Record<string, GrammarItemState>;
  rows: ActivityRow[];
  now: Date;
}): Record<GymTrack, TrackReadiness> {
  const since = localDay(addDays(o.now, -29));
  const acc = (track: GymTrack) => {
    const r = o.rows.filter((x) => x.track === track && x.day >= since);
    const n = r.reduce((a, x) => a + x.answers, 0);
    return n ? r.reduce((a, x) => a + x.correct, 0) / n : null;
  };
  const cards = (items: { id: string }[], states: Record<string, StoredCard>) => ({
    total: items.length,
    seen: items.filter((i) => states[i.id]?.state !== undefined && states[i.id].reps > 0).length,
    mastered: items.filter((i) => cardMastered(states[i.id])).length,
  });
  const questions = o.content.grammar.flatMap((p) => p.questions);
  return {
    kanji: { ...cards(o.content.kanji, o.kanji), accuracy: acc("kanji") },
    goi: { ...cards(o.content.goi.filter((g) => g.week > 0), o.goi), accuracy: acc("goi") },
    grammar: {
      total: questions.length,
      seen: questions.filter((q) => (o.grammar[q.id]?.attempts ?? 0) > 0).length,
      mastered: questions.filter((q) => grammarMastered(o.grammar[q.id])).length,
      accuracy: acc("grammar"),
    },
  };
}

/** Unseen Kanji + Goi in the level: what "pace" still has to introduce. */
export function remainingNew(content: LevelContent, kanji: Record<string, StoredCard>, goi: Record<string, StoredCard>): number {
  return content.kanji.filter((k) => !kanji[k.id]).length + content.goi.filter((g) => g.week > 0 && !goi[g.id]).length;
}
