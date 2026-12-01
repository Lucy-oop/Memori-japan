"use client";

import { useEffect, useState } from "react";
import { CloudOff, RefreshCw } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { subscribeSync, type SyncStatus } from "@/lib/progress/sync";

/**
 * Quiet sync status for Home's header: "Offline · 12 to sync" while offline,
 * "Syncing…" while queued work goes out, nothing at all otherwise.
 */
export function SyncBadge() {
  const { t } = useLocale();
  const [s, setS] = useState<SyncStatus | null>(null);
  useEffect(() => subscribeSync(setS), []);

  if (!s) return null;
  const offline = !s.online;
  if (!offline && !(s.syncing && s.pending > 0)) return null;

  // Phones: icon (+ count) only, so the header never overflows; the full text
  // shows from sm up and is always there for screen readers.
  const full = offline ? (s.pending > 0 ? `${t("sync.offline")} · ${t("sync.pending", { n: s.pending })}` : t("sync.offline")) : t("sync.syncing");
  return (
    <span
      role="status"
      title={full}
      className="flex items-center gap-1 rounded-full bg-sand px-2 py-1 text-xs font-semibold whitespace-nowrap text-ink-muted sm:px-2.5"
    >
      {offline ? <CloudOff size={14} aria-hidden /> : <RefreshCw size={14} aria-hidden className="motion-safe:animate-spin" />}
      <span className="sr-only sm:not-sr-only">{full}</span>
      {offline && s.pending > 0 && (
        <span aria-hidden className="tabular sm:hidden">
          {s.pending}
        </span>
      )}
    </span>
  );
}
