// Builds a study session: due reviews first (oldest due first), then new
// cards in plan order up to today's allowance. Pure, so it's unit-tested.

import type { StoredCard } from "./scheduler";

export type QueueItem = { cardId: string; isNew: boolean };

/** Learning cards that come back within this window are re-shown in the same session. */
export const REQUEUE_WINDOW_MS = 20 * 60 * 1000;

export function buildQueue({
  orderedIds,
  states,
  now,
  newAllowance,
}: {
  /** All card ids of the deck, in plan order. */
  orderedIds: string[];
  states: Record<string, StoredCard>;
  now: Date;
  newAllowance: number;
}): QueueItem[] {
  const deck = new Set(orderedIds);
  const due = Object.values(states)
    .filter((s) => deck.has(s.cardId) && s.scheduleStatus !== "suspended" && new Date(s.dueAt) <= now)
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt))
    .map((s) => ({ cardId: s.cardId, isNew: false }));

  const fresh = orderedIds
    .filter((id) => !states[id])
    .slice(0, Math.max(0, newAllowance))
    .map((cardId) => ({ cardId, isNew: true }));

  return [...due, ...fresh];
}

/** After a review: should the card come back later in this same session? */
export function shouldRequeue(nextDue: string, now: Date): boolean {
  return new Date(nextDue).getTime() - now.getTime() <= REQUEUE_WINDOW_MS;
}

/** Count of a deck's cards due now and still unseen. */
export function deckCounts(orderedIds: string[], states: Record<string, StoredCard>, now: Date) {
  let due = 0;
  let unseen = 0;
  for (const id of orderedIds) {
    const s = states[id];
    if (!s) unseen++;
    else if (s.scheduleStatus !== "suspended" && new Date(s.dueAt) <= now) due++;
  }
  return { due, unseen };
}
