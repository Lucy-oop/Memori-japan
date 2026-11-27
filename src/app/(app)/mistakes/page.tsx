import { ComingSoon } from "@/components/shell/ComingSoon";
import { getT } from "@/lib/i18n/server";

export default async function MistakesPage() {
  const t = await getT();
  return <ComingSoon title={t("nav.mistakes")} />;
}
