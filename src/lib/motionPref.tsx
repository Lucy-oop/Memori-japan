"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { MotionConfig, useReducedMotionConfig } from "framer-motion";

/** "system" follows the OS Reduce Motion setting; "on" always animates; "reduced" never moves things. */
export type MotionPref = "system" | "on" | "reduced";

const KEY = "memori-motion-v1";
const TO_CONFIG = { system: "user", on: "never", reduced: "always" } as const;

const Ctx = createContext<{ pref: MotionPref; setPref: (p: MotionPref) => void }>({ pref: "system", setPref: () => {} });

function isPref(v: unknown): v is MotionPref {
  return v === "system" || v === "on" || v === "reduced";
}

/** App-wide motion setting (Settings → Animations), stored per device. */
export function MotionPrefProvider({ children }: { children: React.ReactNode }) {
  const [pref, setState] = useState<MotionPref>("system");
  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      if (isPref(v)) setState(v);
    } catch {
      // Storage blocked: keep following the system.
    }
  }, []);
  const setPref = useCallback((p: MotionPref) => {
    setState(p);
    try {
      localStorage.setItem(KEY, p);
    } catch {
      // Not remembered; fine.
    }
  }, []);
  return (
    <Ctx.Provider value={{ pref, setPref }}>
      <MotionConfig reducedMotion={TO_CONFIG[pref]}>{children}</MotionConfig>
    </Ctx.Provider>
  );
}

export const useMotionPref = () => useContext(Ctx);

/**
 * True when motion should stay still (Settings → Animations, or the OS switch
 * under "System"). Always false on the server and the first client render, so
 * hydration matches; the real value applies right after mount.
 */
export function useStill(): boolean {
  const reduced = useReducedMotionConfig();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && Boolean(reduced);
}
