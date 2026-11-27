import { ComingSoon } from "@/components/shell/ComingSoon";
import { getT } from "@/lib/i18n/server";

// TEMPORARY until the Stats screen is designed.
export default async function StatsPage() {
  const t = await getT();
  return <ComingSoon title={t("nav.stats")} />;
}
