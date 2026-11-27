// Learner profile: the onboarding choices plus one plan per level. Pure module
// (no server/client APIs) so it can be unit-tested and shared by demo and
// Supabase modes.

export const JLPT_LEVELS = ["N5", "N4", "N3", "N2"] as const;
export type JlptLevel = (typeof JLPT_LEVELS)[number];

export const PLAN_WEEKS = 6;
export const PLAN_DAYS = 7;

export const DAILY_LIMITS = [10, 20, 30] as const;
export type DailyLimit = (typeof DAILY_LIMITS)[number];
export const DEFAULT_DAILY_LIMIT: DailyLimit = 20;

export type OnboardingInput = {
  targetLevel: JlptLevel;
  startWeek: number;
  startDay: number;
  dailyNewLimit: DailyLimit;
};

export type LevelPlan = { startWeek: number; startDay: number };
export type LevelPlans = Partial<Record<JlptLevel, LevelPlan>>;

export type Profile = {
  displayName: string | null;
  /** The active level (Home's plan). */
  targetLevel: JlptLevel | null;
  /** Start point of the active level's plan. */
  startWeek: number;
  startDay: number;
  dailyNewLimit: number;
  onboarded: boolean;
  /** Every level the learner has opened. */
  plans: LevelPlans;
};

export const EMPTY_PROFILE: Profile = {
  displayName: null,
  targetLevel: null,
  startWeek: 1,
  startDay: 1,
  dailyNewLimit: DEFAULT_DAILY_LIMIT,
  onboarded: false,
  plans: {},
};

export function isLevel(value: unknown): value is JlptLevel {
  return (JLPT_LEVELS as readonly unknown[]).includes(value);
}

function isIntInRange(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
}

export function parsePlan(raw: unknown): LevelPlan | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (!isIntInRange(r.startWeek, 1, PLAN_WEEKS) || !isIntInRange(r.startDay, 1, PLAN_DAYS)) return null;
  return { startWeek: r.startWeek, startDay: r.startDay };
}

/** Validates untrusted onboarding input (from a server action). */
export function parseOnboarding(raw: unknown): OnboardingInput | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (!isLevel(r.targetLevel)) return null;
  const plan = parsePlan(r);
  if (!plan) return null;
  if (!(DAILY_LIMITS as readonly unknown[]).includes(r.dailyNewLimit)) return null;
  return { targetLevel: r.targetLevel, ...plan, dailyNewLimit: r.dailyNewLimit as DailyLimit };
}

/** Builds a profile from its parts, filling startWeek/startDay from the active level's plan. */
export function makeProfile(parts: {
  displayName: string | null;
  targetLevel: JlptLevel | null;
  dailyNewLimit: number;
  onboarded: boolean;
  plans: LevelPlans;
}): Profile {
  const active = parts.targetLevel ? parts.plans[parts.targetLevel] : undefined;
  return { ...parts, startWeek: active?.startWeek ?? 1, startDay: active?.startDay ?? 1 };
}

// ------------------------------------------------------------------ Demo ---
// Demo mode keeps the profile in a cookie so server and client both see it.

export type DemoState = { targetLevel: JlptLevel; dailyNewLimit: DailyLimit; plans: LevelPlans };

export function demoStateFromOnboarding(input: OnboardingInput): DemoState {
  return {
    targetLevel: input.targetLevel,
    dailyNewLimit: input.dailyNewLimit,
    plans: { [input.targetLevel]: { startWeek: input.startWeek, startDay: input.startDay } },
  };
}

export function parseDemoState(raw: unknown): DemoState | null {
  // Cookies written before per-level plans existed hold plain onboarding input.
  const legacy = parseOnboarding(raw);
  if (legacy) return demoStateFromOnboarding(legacy);

  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (!isLevel(r.targetLevel)) return null;
  if (!(DAILY_LIMITS as readonly unknown[]).includes(r.dailyNewLimit)) return null;
  if (typeof r.plans !== "object" || r.plans === null) return null;
  const plans: LevelPlans = {};
  for (const [level, plan] of Object.entries(r.plans as Record<string, unknown>)) {
    const parsed = parsePlan(plan);
    if (isLevel(level) && parsed) plans[level] = parsed;
  }
  if (!plans[r.targetLevel]) return null;
  return { targetLevel: r.targetLevel, dailyNewLimit: r.dailyNewLimit as DailyLimit, plans };
}

export function encodeDemoState(state: DemoState): string {
  return JSON.stringify(state);
}

export function decodeDemoProfile(value: string | undefined, displayName: string): Profile {
  const empty = { ...EMPTY_PROFILE, displayName };
  if (!value) return empty;
  try {
    const state = parseDemoState(JSON.parse(value));
    return state ? makeProfile({ displayName, onboarded: true, ...state }) : empty;
  } catch {
    return empty;
  }
}
