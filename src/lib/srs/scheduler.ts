// FSRS scheduling via ts-fsrs v6 (FSRS-7 model). Cards are stored as plain
// JSON (ISO date strings) and converted back to Date objects here, because
// the scheduler rejects string dates.

import { DefaultScheduler, Rating } from "ts-fsrs";
import type { MistakeState } from "@/lib/mistakes";

export type Grade = 1 | 2 | 3 | 4;
export const GRADES: Grade[] = [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy] as Grade[];

type Scheduler = Awaited<ReturnType<typeof DefaultScheduler>>;
/**
 * The FSRS-7 card fields we use. ts-fsrs types its cards as a union over every
 * model version, so we keep one plain shape and cast at the scheduler calls.
 */
type FsrsCard = {
  cardId: string | number;
  state: number;
  scheduleStatus: string;
  dueAt: Date;
  lastReviewAt: Date | null;
  stability: number;
  stabilityFast?: number;
  difficulty: number;
  scheduledDays: number;
  learningStep?: number;
  reps: number;
  lapses: number;
};

/** What we persist per (user, track, card). Mirrors the `card_states` table. */
export type StoredCard = {
  cardId: string;
  state: 0 | 1 | 2 | 3;
  scheduleStatus: string;
  dueAt: string;
  lastReviewAt: string | null;
  stability: number;
  stabilityFast: number;
  difficulty: number;
  scheduledDays: number;
  learningStep: number;
  reps: number;
  lapses: number;
  /** Mistakes-list state (not FSRS). Absent until the card is first missed. */
  mistake?: MistakeState;
  /** Most recent rating (1 Again · 2 Hard · 3 Good · 4 Easy). Absent for cards never rated since it was added. */
  lastRating?: 1 | 2 | 3 | 4;
};

let scheduler: Promise<Scheduler> | null = null;

export function getScheduler(): Promise<Scheduler> {
  scheduler ??= DefaultScheduler({ enableFuzz: false });
  return scheduler;
}

export function toStored(card: FsrsCard): StoredCard {
  return {
    cardId: String(card.cardId),
    state: card.state as StoredCard["state"],
    scheduleStatus: String(card.scheduleStatus),
    dueAt: card.dueAt.toISOString(),
    lastReviewAt: card.lastReviewAt ? card.lastReviewAt.toISOString() : null,
    stability: card.stability,
    stabilityFast: card.stabilityFast ?? 0,
    difficulty: card.difficulty,
    scheduledDays: card.scheduledDays,
    learningStep: card.learningStep ?? 0,
    reps: card.reps,
    lapses: card.lapses,
  };
}

export function fromStored(stored: StoredCard): FsrsCard {
  // The mistakes state isn't an FSRS field; keep it out of the scheduler.
  const { mistake, ...s } = stored;
  void mistake;
  return {
    ...s,
    dueAt: new Date(s.dueAt),
    lastReviewAt: s.lastReviewAt ? new Date(s.lastReviewAt) : null,
  };
}

export type ReviewOutcome = {
  card: StoredCard;
  /** State the card was in before this review (0 = New). */
  stateBefore: StoredCard["state"];
  dueBefore: string;
};

/** Next due date for each grade, without changing anything. */
export async function previewDue(stored: StoredCard | null, cardId: string, now: Date): Promise<Record<Grade, Date>> {
  const s = await getScheduler();
  const card: FsrsCard = stored ? fromStored(stored) : (s.newCard({ now, cardId }) as unknown as FsrsCard);
  const out = {} as Record<Grade, Date>;
  for (const item of s.preview({ card: card as never, now })) out[item.grade as Grade] = item.card.dueAt;
  return out;
}

export async function reviewCard(stored: StoredCard | null, cardId: string, grade: Grade, now: Date): Promise<ReviewOutcome> {
  const s = await getScheduler();
  const card: FsrsCard = stored ? fromStored(stored) : (s.newCard({ now, cardId }) as unknown as FsrsCard);
  const result = s.review({ card: card as never, grade, now });
  return {
    card: toStored(result.card as unknown as FsrsCard),
    stateBefore: card.state as StoredCard["state"],
    dueBefore: card.dueAt.toISOString(),
  };
}

/**
 * A never-reviewed card (FSRS state New, due now). The Day 7 test uses it to
 * put a card the learner hasn't studied yet into Mistakes.
 */
export async function blankCard(cardId: string, now: Date): Promise<StoredCard> {
  const s = await getScheduler();
  return toStored(s.newCard({ now, cardId }) as unknown as FsrsCard);
}
