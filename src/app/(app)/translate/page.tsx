import type { Metadata } from "next";
import { StudyLens } from "@/components/translate/StudyLens";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Study Lens" };

export default async function TranslatePage() {
  const session = await getSession();
  if (!session) return null;
  return <StudyLens mode={session.mode} level={session.profile.targetLevel ?? "N3"} />;
}
