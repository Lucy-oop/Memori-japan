"use client";

import { useSyncExternalStore } from "react";

/** Keep in step with --breakpoint-md / lg in globals.css. */
export const TABLET_QUERY = "(min-width: 700px)";
export const WIDE_QUERY = "(min-width: 1024px)";

function subscribe(query: string) {
  return (cb: () => void) => {
    const m = window.matchMedia(query);
    m.addEventListener("change", cb);
    return () => m.removeEventListener("change", cb);
  };
}

/** True while the media query matches (false during server render). */
export function useMedia(query: string): boolean {
  return useSyncExternalStore(subscribe(query), () => window.matchMedia(query).matches, () => false);
}
