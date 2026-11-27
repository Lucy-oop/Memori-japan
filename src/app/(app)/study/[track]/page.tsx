import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/shell/ComingSoon";
import { getT } from "@/lib/i18n/server";

const TITLES = { today: "home.start" } as const;

// TEMPORARY: /study/today (the mixed Kanji → Goi → Grammar session) isn't built yet.
export default async function StudyTrackPage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  if (!(track in TITLES)) notFound();
  const t = await getT();
  return <ComingSoon title={t(TITLES[track as keyof typeof TITLES])} />;
}
