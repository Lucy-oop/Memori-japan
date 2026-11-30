// Ties content, the learner's plan and their progress together. Pure: used by
// Home (server first render, then client) and by study sessions.

import { inPlanOrder } from "@/content/levels";
import type { LessonRef, LevelContent } from "@/content/types";
import type { LevelPlan } from "./profile";
import type { ProgressSnapshot } from "./progress/types";
import { deckCounts } from "./srs/queue";
import { summarizeToday, type TodaySummary, type TrackToday } from "./today";

export type Lesson = { week: number; day: number };

function trackToday(orderedIds: string[], snap: ProgressSnapshot, now: Date): TrackToday {
  // Due counts every reviewed card in the track (all levels); new cards come
  // only from `orderedIds` (the level being planned).
  const due = Object.values(snap.states).filter(
    (s) => s.scheduleStatus !== "suspended" && new Date(s.dueAt) <= now,
  ).length;
  return {
    due,
    newAvailable: deckCounts(orderedIds, snap.states, now).unseen,
    introducedToday: snap.introducedToday.length,
    reviewedToday: snap.reviewedToday.length,
  };
}

/** The lesson of the first item not studied yet (Kanji and Goi, plan order). */
export function currentLesson(
  content: LevelContent,
  plan: LevelPlan,
  kanji: ProgressSnapshot,
  goi: ProgressSnapshot,
): Lesson {
  const items: (LessonRef & { id: string; seen: boolean })[] = [
    ...content.kanji.map((k) => ({ ...k, seen: Boolean(kanji.states[k.id]) })),
    ...content.goi.map((g) => ({ ...g, seen: Boolean(goi.states[g.id]) })),
  ];
  const ordered = inPlanOrder(items, plan.startWeek, plan.startDay);
  const next = ordered.find((i) => !i.seen);
  if (next) return { week: next.week, day: next.day };
  // Everything studied: stay on the last lesson that has content.
  const last = ordered[ordered.length - 1];
  return last ? { week: last.week, day: last.day } : { week: plan.startWeek, day: plan.startDay };
}

export type TodayView = {
  lesson: Lesson;
  summary: TodaySummary;
  /** Plan-ordered card ids of the active level, per track. */
  kanjiIds: string[];
  goiIds: string[];
};

export function computeToday({
  content,
  plan,
  dailyNewLimit,
  kanji,
  goi,
  now,
  mistakes = 0,
}: {
  content: LevelContent;
  plan: LevelPlan;
  dailyNewLimit: number;
  kanji: ProgressSnapshot;
  goi: ProgressSnapshot;
  now: Date;
  /** Items waiting in /mistakes (grammar MC + 作文). */
  mistakes?: number;
}): TodayView {
  const kanjiIds = inPlanOrder(content.kanji, plan.startWeek, plan.startDay).map((k) => k.id);
  const goiIds = inPlanOrder(content.goi, plan.startWeek, plan.startDay).map((g) => g.id);
  const lesson = currentLesson(content, plan, kanji, goi);
  const grammarQuestions = content.grammar
    .filter((g) => g.week === lesson.week && g.day === lesson.day)
    .reduce((n, g) => n + g.questions.length, 0);

  const summary = summarizeToday({
    dailyNewLimit,
    kanji: trackToday(kanjiIds, kanji, now),
    goi: trackToday(goiIds, goi, now),
    grammarQuestions,
    mistakes,
  });
  return { lesson, summary, kanjiIds, goiIds };
}

/** Compact duration ("10m", "4d") as dictionary key + number. */
export function durationParts(ms: number): { key: "time.m" | "time.h" | "time.d" | "time.mo" | "time.y"; n: number } {
  // Thresholds compare the *rounded* value so 23.9 h shows as "1d", not "24h".
  const min = ms / 60_000;
  if (Math.round(min) < 60) return { key: "time.m", n: Math.max(1, Math.round(min)) };
  const h = min / 60;
  if (Math.round(h) < 24) return { key: "time.h", n: Math.round(h) };
  const d = h / 24;
  if (Math.round(d) < 30) return { key: "time.d", n: Math.round(d) };
  if (Math.round(d / 30) < 12) return { key: "time.mo", n: Math.round(d / 30) };
  return { key: "time.y", n: Math.round((d / 365) * 10) / 10 };
}
