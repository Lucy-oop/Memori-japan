import { redirect } from "next/navigation";
import { AppFrame } from "@/components/shell/AppFrame";
import { SyncAgent } from "@/components/shell/SyncAgent";
import { getSession } from "@/lib/session";

/** Everything inside (app) needs a signed-in learner who has finished onboarding. */
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");
  if (!session.profile.onboarded) redirect("/onboarding");
  return (
    <>
      <AppFrame level={session.profile.targetLevel ?? "N3"}>{children}</AppFrame>
      <SyncAgent userId={session.mode === "supabase" ? session.userId : null} />
    </>
  );
}
