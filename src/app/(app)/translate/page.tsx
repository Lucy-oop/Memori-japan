import { ComingSoon } from "@/components/shell/ComingSoon";
import { getT } from "@/lib/i18n/server";

// TEMPORARY until the Translate screen is designed.
export default async function TranslatePage() {
  const t = await getT();
  return <ComingSoon title={t("nav.translate")} />;
}
