"use client";

import { usePathname } from "next/navigation";
import { BottomNav } from "./BottomNav";
import { SideNav } from "./SideNav";
import type { JlptLevel } from "@/lib/profile";
import { isFocusRoute } from "./navRoutes";

/**
 * Phones (<700px): content + the floating pill at the bottom. Tablets in
 * portrait (md, 700px+): an 80px rail. Landscape and desktop (lg, 1024px+): a
 * 220px sidebar with the wordmark and level. Full-screen study
 * sessions get neither, so they own the whole screen at every size.
 */
export function AppFrame({ children, level }: { children: React.ReactNode; level: JlptLevel }) {
  const focus = isFocusRoute(usePathname());
  return (
    <>
      <div className={focus ? undefined : "md:pl-20 lg:pl-[220px]"}>{children}</div>
      {!focus && (
        <>
          <BottomNav />
          <SideNav level={level} />
        </>
      )}
    </>
  );
}
