"use client";

import { useEffect } from "react";
import { setSyncUser, startSync } from "@/lib/progress/sync";

/** Mounted once in the app layout: sends queued writes now, on reconnect and on return to the app. */
export function SyncAgent({ userId }: { userId: string | null }) {
  useEffect(() => {
    setSyncUser(userId);
    startSync();
  }, [userId]);
  return null;
}
