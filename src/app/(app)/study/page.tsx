import { ComingSoon } from "@/components/shell/ComingSoon";
import { getT } from "@/lib/i18n/server";

export default async function StudyPage() {
  const t = await getT();
  return <ComingSoon title={t("nav.study")} />;
}
