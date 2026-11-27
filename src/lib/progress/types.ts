import type { StoredCard } from "@/lib/srs/scheduler";

export type Track = "kanji" | "goi";

export type ProgressSnapshot = {
  states: Record<string, StoredCard>;
  /** Distinct cards first studied today (local day). */
  introducedToday: string[];
  /** Distinct cards reviewed today, new or not. */
  reviewedToday: string[];
};

export const EMPTY_SNAPSHOT: ProgressSnapshot = { states: {}, introducedToday: [], reviewedToday: [] };
