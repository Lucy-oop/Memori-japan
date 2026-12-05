// Practice gym: what a session contains. Pure (unit-tested), shared by the
// flashcard tracks and the grammar quiz.
//
// The learner's checkpoint (e.g. N3 · W2D6) unlocks every easier level plus
// the current level up to that lesson. Five scopes pick from that pool:
//   today  — the checkpoint lesson (a Day 7 checkpoint = the week's review)
//   week   — Day 1 of the checkpoint week up to the checkpoint
//   mix    — weighted sample: 30% recent, 30% due & weak, 40% older levels
//            (N3: ~25% N4 + ~15% N5; N5 has no older level, so recent/due share it)
//   sprint — a short weighted sample with no new items (unseen fill if needed)
//   random — an equal random draw from every unlocked level

import type { LevelContent } from "@/content/types";
import { PLAN_DAYS, lessonIndex, type GymTrack, type JlptLevel, type Lesson } from "./profile";

export const SCOPES = ["today", "week", "mix", "sprint", "random"] as const;
export type Scope = (typeof SCOPES)[number];

export function isScope(v: unknown): v is Scope {
  return (SCOPES as readonly unknown[]).includes(v);
}

/** Easier levels rank lower. */
export const LEVEL_RANK: Record<JlptLevel, number> = { N5: 0, N4: 1, N3: 2, N2: 3 };

export const MIX_WEIGHTS = { recent: 0.3, dueWeak: 0.3, older: 0.4 } as const;
/** How the older share splits when there are two easier levels: the nearer one gets more. */
export const OLDER_SPLIT = { nearer: 0.25, further: 0.15 } as const;

/** `today` (optional) caps the checkpoint lesson; flashcards always show the whole lesson. */
export type ScopeSizes = { week: number; mix: number; sprint: number; today?: number };
export const FLASHCARD_SIZES: ScopeSizes = { week: 40, mix: 20, sprint: 10 };
export const GRAMMAR_SIZES: ScopeSizes = { week: 12, mix: 10, sprint: 5, today: 12 };
/** Practised this recently (and not due) = waits while others are available: Kanji, Goi and Grammar. */
export const REST_DAYS = 14;
export const GRAMMAR_REST_DAYS = REST_DAYS;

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
  /** Items practised within `days` (and not due or weak) sit out while enough other items remain: no repeats. */
  avoidRecent?: { days: number; now: Date };
  /** Groups to interleave when `sizes.today` cuts a lesson short (grammar: the pattern), so every group shows. */
  groupOf?: (id: string) => string;
};

const byLastSeen = (sig: PickOptions["signals"]) => (a: GymItem, b: GymItem) =>
  (sig(a.id).lastSeen ?? "").localeCompare(sig(b.id).lastSeen ?? "");

/** Item ids for a session, in the order to show them. */
export function pickScope(o: PickOptions): string[] {
  if (!o.avoidRecent) return pickCore(o);
  const cutoff = o.avoidRecent.now.getTime() - o.avoidRecent.days * 86_400_000;
  // Due reviews (Again / Hard / Good on their date) and weak items may always come back.
  const recent = (id: string) => {
    const s = o.signals(id);
    return s.lastSeen !== null && !s.due && !s.weak && new Date(s.lastSeen).getTime() > cutoff;
  };
  const full = pickCore(o);
  const rested = pickCore({ ...o, items: o.items.filter((i) => !recent(i.id)) });
  if (rested.length >= full.length) return rested;
  // Not enough rested items: top up with recent ones, the least recent first.
  const have = new Set(rested);
  const topUp = full.filter((id) => !have.has(id)).sort((a, b) => (o.signals(a).lastSeen ?? "").localeCompare(o.signals(b).lastSeen ?? ""));
  return [...rested, ...topUp].slice(0, full.length);
}

/** Round-robin across groups, keeping each group's order. */
function interleave(ids: string[], groupOf: (id: string) => string): string[] {
  const groups = new Map<string, string[]>();
  for (const id of ids) {
    const g = groupOf(id);
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g)!.push(id);
  }
  const lists = [...groups.values()];
  const out: string[] = [];
  for (let k = 0; out.length < ids.length; k++) for (const l of lists) if (l[k]) out.push(l[k]);
  return out;
}

function pickCore(o: PickOptions): string[] {
  const { items, signals: sig, level, checkpoint: cp } = o;

  if (o.scope === "today" || o.scope === "week") {
    const pool = o.scope === "today" ? lessonItems(items, level, cp) : weekItems(items, level, cp);
    const due = pool.filter((i) => sig(i.id).seen && sig(i.id).due).sort(byLastSeen(sig));
    let fresh = pool.filter((i) => !sig(i.id).seen);
    if (o.scope === "week") fresh = fresh.slice(0, Math.max(0, o.newAllowance));
    const rest = pool.filter((i) => sig(i.id).seen && !sig(i.id).due).sort(byLastSeen(sig));
    const ordered = [...due, ...fresh, ...rest].map((i) => i.id);
    if (o.scope === "week") return ordered.slice(0, o.sizes.week);
    const cap = o.sizes.today;
    if (cap === undefined || ordered.length <= cap) return ordered;
    return (o.groupOf ? interleave(ordered, o.groupOf) : ordered).slice(0, cap);
  }

  if (o.scope === "random") return randomSample({ ...o, size: o.sizes.mix });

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
 * The 30 / 30 / 40 mix. The older 40% comes from easier levels: all of it from
 * one easier level, or ~25% nearer + ~15% further when there are two or more.
 * With no easier level (N5) it goes to recent and due. Buckets that run short
 * hand their slots on, so the session is only smaller than `size` when the
 * whole unlocked pool is.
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
  const sameOld = (i: GymItem) => sameLevel(i) && !isPersonal(i) && idx(i) <= cpIdx - 14;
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
  // Easier levels, nearest first. Each: studied cards oldest first, then (mix
  // only — a sprint stays review-only) cards never studied in Memori, as
  // shuffled rust checks rather than new lessons.
  const lowerLevels = [...new Set(unlocked.filter(lower).map((i) => i.level))].sort((a, b) => LEVEL_RANK[b] - LEVEL_RANK[a]);
  const olderOf = (l: JlptLevel) => {
    const mine = unlocked.filter((i) => i.level === l);
    return [...mine.filter(seen).sort(oldestFirst), ...(o.scope === "mix" ? shuffle(mine.filter((i) => !seen(i)), rand) : [])];
  };
  const older = lowerLevels.map(olderOf);
  const sameRust = unlocked.filter((i) => sameOld(i) && seen(i)).sort(oldestFirst);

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

  const olderShare = older.length > 0 ? MIX_WEIGHTS.older : 0;
  const nRecent = Math.round(size * (MIX_WEIGHTS.recent + (MIX_WEIGHTS.older - olderShare) / 2));
  const nDue = Math.round(size * (MIX_WEIGHTS.dueWeak + (MIX_WEIGHTS.older - olderShare) / 2));
  const nOlder = Math.max(0, size - nRecent - nDue);
  take(recentMixed, nRecent);
  take(dueWeak, nDue);
  if (older.length === 1) take(older[0], nOlder);
  else if (older.length > 1) {
    const nNearer = Math.round(size * OLDER_SPLIT.nearer);
    take(older[0], nNearer);
    // The further levels share the rest, round-robin.
    const further = older.slice(1);
    const want = nOlder - nNearer;
    for (let k = 0, got = 0; got < want && further.some((l) => l.some((i) => !taken.has(i.id))); k++) {
      const before = chosen.length;
      take(further[k % further.length], 1);
      if (chosen.length > before) got++;
      if (k > size * further.length * 4) break;
    }
  }

  // Hand on unfilled slots: due/weak, recent, older levels, same-level rust, any studied item, then new.
  const anySeen = unlocked.filter(seen).sort(oldestFirst);
  const anyNew = unlocked
    .filter((i) => !seen(i) && (o.scope === "mix" || !lower(i)))
    .sort((a, b) => Math.abs(cpIdx - idx(a)) - Math.abs(cpIdx - idx(b)));
  for (const list of [dueWeak, recentMixed, ...older, sameRust, anySeen, anyNew]) take(list, size);

  return shuffle(chosen, rand).map((i) => i.id);
}

/**
 * Random mix · all levels: an equal share from each unlocked level (personal
 * words count with the learner's level), drawn at random. New cards at the
 * learner's own level still respect the new-card allowance; easier levels'
 * unseen cards are rust checks. Short levels hand their slots on.
 */
export function randomSample(o: PickOptions & { size: number }): string[] {
  const { signals: sig, level, checkpoint: cp, size } = o;
  const rand = rng(`${o.seed}|random`);
  const unlocked = o.items.filter((i) => isUnlocked(i, level, cp));
  const lower = (i: GymItem) => LEVEL_RANK[i.level] < LEVEL_RANK[level];
  const levels = [...new Set(unlocked.map((i) => i.level))].sort((a, b) => LEVEL_RANK[a] - LEVEL_RANK[b]);
  // Coverage first: never-practised items, then the longest-ago ones (random among equals),
  // so over time every unlocked item gets its turn before anything repeats.
  const byAge = (list: GymItem[]) =>
    shuffle(list, rand).sort((a, b) => (sig(a.id).lastSeen ?? "").localeCompare(sig(b.id).lastSeen ?? ""));
  const pools = levels.map((l) => byAge(unlocked.filter((i) => i.level === l)));

  const chosen: GymItem[] = [];
  const taken = new Set<string>();
  let newLeft = Math.max(0, o.newAllowance);
  const take = (list: GymItem[], n: number) => {
    let got = 0;
    for (const i of list) {
      if (got >= n || chosen.length >= size) break;
      if (taken.has(i.id)) continue;
      const counts = !sig(i.id).seen && !lower(i);
      if (counts && newLeft <= 0) continue;
      if (counts) newLeft--;
      chosen.push(i);
      taken.add(i.id);
      got++;
    }
  };
  // Equal shares; the remainder goes to the learner's own level and the nearest below it.
  const base = levels.length ? Math.floor(size / levels.length) : 0;
  let extra = size - base * levels.length;
  for (let k = pools.length - 1; k >= 0; k--) {
    take(pools[k], base + (extra > 0 ? 1 : 0));
    if (extra > 0) extra--;
  }
  for (const p of [...pools].reverse()) take(p, size);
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
