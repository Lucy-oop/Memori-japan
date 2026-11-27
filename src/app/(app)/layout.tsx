import { redirect } from "next/navigation";
import { BottomNav } from "@/components/shell/BottomNav";
import { getSession } from "@/lib/session";

/** Everything inside (app) needs a signed-in learner who has finished onboarding. */
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");
  if (!session.profile.onboarded) redirect("/onboarding");
  return (
    <>
      {children}
      <BottomNav />
    </>
  );
}
