import type { Metadata } from "next";
import { MistakesView } from "@/components/mistakes/MistakesView";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Mistakes" };

export default async function MistakesPage() {
  const session = await getSession();
  if (!session) return null;
  return <MistakesView mode={session.mode} />;
}
