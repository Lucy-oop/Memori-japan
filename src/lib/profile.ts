// Learner profile: the onboarding choices. Pure module (no server/client APIs)
// so it can be unit-tested and shared by demo and Supabase modes.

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

export type Profile = {
  displayName: string | null;
  targetLevel: JlptLevel | null;
  startWeek: number;
  startDay: number;
  dailyNewLimit: number;
  onboarded: boolean;
};

export const EMPTY_PROFILE: Profile = {
  displayName: null,
  targetLevel: null,
  startWeek: 1,
  startDay: 1,
  dailyNewLimit: DEFAULT_DAILY_LIMIT,
  onboarded: false,
};

function isIntInRange(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
}

/** Validates untrusted onboarding input (from a server action). */
export function parseOnboarding(raw: unknown): OnboardingInput | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (!(JLPT_LEVELS as readonly unknown[]).includes(r.targetLevel)) return null;
  if (!isIntInRange(r.startWeek, 1, PLAN_WEEKS)) return null;
  if (!isIntInRange(r.startDay, 1, PLAN_DAYS)) return null;
  if (!(DAILY_LIMITS as readonly unknown[]).includes(r.dailyNewLimit)) return null;
  return {
    targetLevel: r.targetLevel as JlptLevel,
    startWeek: r.startWeek,
    startDay: r.startDay,
    dailyNewLimit: r.dailyNewLimit as DailyLimit,
  };
}

/** Demo mode keeps the profile in a cookie so server and client both see it. */
export function encodeDemoProfile(input: OnboardingInput): string {
  return JSON.stringify(input);
}

export function decodeDemoProfile(value: string | undefined, displayName: string): Profile {
  if (!value) return { ...EMPTY_PROFILE, displayName };
  try {
    const input = parseOnboarding(JSON.parse(value));
    return input ? { ...input, displayName, onboarded: true } : { ...EMPTY_PROFILE, displayName };
  } catch {
    return { ...EMPTY_PROFILE, displayName };
  }
}
