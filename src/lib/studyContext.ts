import { isScope, type Scope } from "@/lib/gym";
import { isLevel } from "@/lib/profile";
import { getSession } from "@/lib/session";

/**
 * What a study page needs: ?level=N5 opens that level's deck, otherwise the
 * active level. Null when signed out (the (app) layout redirects).
 */
export async function getStudyContext(searchParams: Promise<{ level?: string; scope?: string }>) {
  const session = await getSession();
  if (!session) return null;
  const { profile } = session;
  const params = await searchParams;
  const requested = params.level?.toUpperCase();
  const scope: Scope = isScope(params.scope) ? params.scope : "today";
  const level = isLevel(requested) ? requested : (profile.targetLevel ?? "N3");
  const plan = profile.plans[level] ?? { startWeek: 1, startDay: 1 };
  return { mode: session.mode, level, plan, dailyNewLimit: profile.dailyNewLimit, scope };
}
