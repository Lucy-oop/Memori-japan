// Practice gym: what a session contains. Pure (unit-tested), shared by the
// flashcard tracks and the grammar quiz.
//
// The learner's checkpoint (e.g. N3 · W2D6) unlocks every easier level plus
// the current level up to that lesson. Four scopes pick from that pool:
//   today  — the checkpoint lesson (a Day 7 checkpoint = the week's review)
//   week   — Day 1 of the checkpoint week up to the checkpoint
//   mix    — weighted sample: ~55% recent, ~30% due & weak, ~15% rust checks
//   sprint — a short weighted sample with no new items (unseen fill if needed)

import type { LevelContent } from "@/content/types";
import { PLAN_DAYS, lessonIndex, type GymTrack, type JlptLevel, type Lesson } from "./profile";

export const SCOPES = ["today", "week", "mix", "sprint"] as const;
export type Scope = (typeof SCOPES)[number];

export function isScope(v: unknown): v is Scope {
  return (SCOPES as readonly unknown[]).includes(v);
}

/** Easier levels rank lower. */
export const LEVEL_RANK: Record<JlptLevel, number> = { N5: 0, N4: 1, N3: 2, N2: 3 };

export const MIX_WEIGHTS = { recent: 0.55, dueWeak: 0.3, rust: 0.15 } as const;

export type ScopeSizes = { week: number; mix: number; sprint: number };
export const FLASHCARD_SIZES: ScopeSizes = { week: 40, mix: 20, sprint: 10 };
export const GRAMMAR_SIZES: ScopeSizes = { week: 12, mix: 10, sprint: 5 };

/** Something to practise. week/day 0 = a personal word (no lesson; counts as recent). */
export type GymItem = { id: string; level: JlptLevel; week: number; day: number };

export type Signals = {
  /** Studied at least once. */
  seen: boolean;
  /** FSRS review is due now. */
  due: boolean;
  /** In mistakes, a leech, or otherwise shaky. */
  weak: boolean;
  /** ISO time it was last practised. */
  lastSeen: string | null;
};

const isPersonal = (i: GymItem) => i.week === 0;

export function isUnlocked(item: GymItem, level: JlptLevel, cp: Lesson): boolean {
  if (isPersonal(item)) return true;
  const r = LEVEL_RANK[item.level];
  const a = LEVEL_RANK[level];
  if (r !== a) return r < a;
  return lessonIndex(item) <= lessonIndex(cp);
}

/** The checkpoint lesson's items. Day 7 is a review day: the whole week. */
export function lessonItems<T extends GymItem>(items: T[], level: JlptLevel, cp: Lesson): T[] {
  if (cp.day === PLAN_DAYS) return weekItems(items, level, cp);
  return items.filter((i) => i.level === level && i.week === cp.week && i.day === cp.day);
}

/** Day 1 of the checkpoint week up to the checkpoint. */
export function weekItems<T extends GymItem>(items: T[], level: JlptLevel, cp: Lesson): T[] {
  return items.filter((i) => i.level === level && i.week === cp.week && i.day <= cp.day);
}

// --------------------------------------------------------------- random ---

function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Small deterministic PRNG (mulberry32): same seed, same session. */
export function rng(seed: string) {
  let a = hashSeed(seed);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(list: T[], rand: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// ------------------------------------------------------------- picking ---

export type PickOptions = {
  scope: Scope;
  /** Every practisable item (archived ones already removed). */
  items: GymItem[];
  signals: (id: string) => Signals;
  level: JlptLevel;
  checkpoint: Lesson;
  /** New (unseen) items allowed. Ignored by "today"; "sprint" uses none unless it must fill. */
  newAllowance: number;
  sizes: ScopeSizes;
  /** Seeds the shuffle, e.g. the date: the same day gives the same order. */
  seed: string;
};

const byLastSeen = (sig: PickOptions["signals"]) => (a: GymItem, b: GymItem) =>
  (sig(a.id).lastSeen ?? "").localeCompare(sig(b.id).lastSeen ?? "");

/** Item ids for a session, in the order to show them. */
export function pickScope(o: PickOptions): string[] {
  const { items, signals: sig, level, checkpoint: cp } = o;

  if (o.scope === "today" || o.scope === "week") {
    const pool = o.scope === "today" ? lessonItems(items, level, cp) : weekItems(items, level, cp);
    const due = pool.filter((i) => sig(i.id).seen && sig(i.id).due).sort(byLastSeen(sig));
    let fresh = pool.filter((i) => !sig(i.id).seen);
    if (o.scope === "week") fresh = fresh.slice(0, Math.max(0, o.newAllowance));
    const rest = pool.filter((i) => sig(i.id).seen && !sig(i.id).due).sort(byLastSeen(sig));
    const ordered = [...due, ...fresh, ...rest].map((i) => i.id);
    return o.scope === "week" ? ordered.slice(0, o.sizes.week) : ordered;
  }

  const size = o.scope === "mix" ? o.sizes.mix : o.sizes.sprint;
  const allowance = o.scope === "mix" ? o.newAllowance : 0;
  const picked = weightedSample({ ...o, size, newAllowance: allowance });
  if (o.scope === "sprint" && picked.length < size) {
    // Day 1: not enough studied yet, so fill with unseen unlocked items.
    const have = new Set(picked);
    const cpIdx = lessonIndex(cp);
    const fill = items
      .filter((i) => isUnlocked(i, level, cp) && !sig(i.id).seen && !have.has(i.id))
      .sort((a, b) => Math.abs(cpIdx - lessonIndex(a)) - Math.abs(cpIdx - lessonIndex(b)))
      .slice(0, size - picked.length)
      .map((i) => i.id);
    return [...picked, ...fill];
  }
  return picked;
}

/**
 * The ~55 / 30 / 15 mix. Buckets that run short hand their slots on, so the
 * session is only smaller than `size` when the whole unlocked pool is.
 */
export function weightedSample(o: PickOptions & { size: number }): string[] {
  const { signals: sig, level, checkpoint: cp, size } = o;
  const rand = rng(`${o.seed}|${o.scope}`);
  const cpIdx = lessonIndex(cp);
  const unlocked = o.items.filter((i) => isUnlocked(i, level, cp));
  const idx = (i: GymItem) => (isPersonal(i) ? cpIdx : lessonIndex(i));
  const sameLevel = (i: GymItem) => i.level === level;
  const lower = (i: GymItem) => LEVEL_RANK[i.level] < LEVEL_RANK[level];
  const recent = (i: GymItem) => isPersonal(i) || (sameLevel(i) && idx(i) > cpIdx - 7);
  const old = (i: GymItem) => lower(i) || (sameLevel(i) && !isPersonal(i) && idx(i) <= cpIdx - 14);
  const seen = (i: GymItem) => sig(i.id).seen;
  const oldestFirst = byLastSeen(sig);

  // Recent: alternate new and review so a session isn't all new cards.
  const recentNew = unlocked.filter((i) => recent(i) && !seen(i)).sort((a, b) => idx(b) - idx(a));
  const recentSeen = unlocked.filter((i) => recent(i) && seen(i)).sort(oldestFirst);
  const recentMixed: GymItem[] = [];
  for (let k = 0; k < Math.max(recentNew.length, recentSeen.length); k++) {
    if (recentNew[k]) recentMixed.push(recentNew[k]);
    if (recentSeen[k]) recentMixed.push(recentSeen[k]);
  }
  const dueWeak = unlocked
    .filter((i) => seen(i) && (sig(i.id).due || sig(i.id).weak))
    .sort((a, b) => Number(sig(b.id).due) - Number(sig(a.id).due) || oldestFirst(a, b));
  const rust = [
    ...unlocked.filter((i) => old(i) && seen(i)).sort(oldestFirst),
    // Easier levels never studied in Memori: rust checks, not new lessons
    // (mix only — a sprint stays review-only).
    ...(o.scope === "mix" ? shuffle(unlocked.filter((i) => lower(i) && !seen(i)), rand) : []),
  ];

  const chosen: GymItem[] = [];
  const taken = new Set<string>();
  let newLeft = Math.max(0, o.newAllowance);
  const take = (list: GymItem[], n: number) => {
    let got = 0;
    for (const i of list) {
      if (got >= n || chosen.length >= size) break;
      if (taken.has(i.id)) continue;
      const counts = !seen(i) && !lower(i);
      if (counts && newLeft <= 0) continue;
      if (counts) newLeft--;
      chosen.push(i);
      taken.add(i.id);
      got++;
    }
  };

  const nRecent = Math.round(size * MIX_WEIGHTS.recent);
  const nDue = Math.round(size * MIX_WEIGHTS.dueWeak);
  take(recentMixed, nRecent);
  take(dueWeak, nDue);
  take(rust, size - nRecent - nDue);

  // Hand on unfilled slots: due/weak, recent, rust, any studied item, then new.
  const anySeen = unlocked.filter(seen).sort(oldestFirst);
  const anyNew = unlocked
    .filter((i) => !seen(i) && (o.scope === "mix" || !lower(i)))
    .sort((a, b) => Math.abs(cpIdx - idx(a)) - Math.abs(cpIdx - idx(b)));
  for (const list of [dueWeak, recentMixed, rust, anySeen, anyNew]) take(list, size);

  return shuffle(chosen, rand).map((i) => i.id);
}

// -------------------------------------------------------------- status ---

export type TrackStatus = { checkpoint: Lesson; total: number; done: number; due: number };

/**
 * Home's view of the checkpoint lesson: per track, how many lesson items have
 * been studied at least once (`done` of `total`) and how many unlocked items
 * are due. Grammar has no FSRS, so its `due` is 0.
 */
export function lessonStatus<T extends string>(o: {
  level: JlptLevel;
  checkpoints: Record<T, Lesson>;
  pools: Record<T, GymItem[]>;
  signals: Record<T, (id: string) => Signals>;
}): Record<T, TrackStatus> {
  const out = {} as Record<T, TrackStatus>;
  for (const track of Object.keys(o.pools) as T[]) {
    const cp = o.checkpoints[track];
    const sig = o.signals[track];
    const lesson = lessonItems(o.pools[track], o.level, cp);
    out[track] = {
      checkpoint: cp,
      total: lesson.length,
      done: lesson.filter((i) => sig(i.id).seen).length,
      due: o.pools[track].filter((i) => isUnlocked(i, o.level, cp) && sig(i.id).seen && sig(i.id).due).length,
    };
  }
  return out;
}

/** Gym pools from content: flashcards per track, grammar as one item per quiz question. */
export function gymPools(contents: LevelContent[]): Record<GymTrack, GymItem[]> {
  return {
    kanji: contents.flatMap((c) => c.kanji),
    goi: contents.flatMap((c) => c.goi),
    grammar: contents.flatMap((c) =>
      c.grammar.flatMap((p) => p.questions.map((q) => ({ id: q.id, level: p.level, week: p.week, day: p.day }))),
    ),
  };
}
