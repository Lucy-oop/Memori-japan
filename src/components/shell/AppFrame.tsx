"use client";

import { usePathname } from "next/navigation";
import { BottomNav } from "./BottomNav";
import { SideNav } from "./SideNav";
import { isFocusRoute } from "./navRoutes";

/**
 * Phones: content + the floating pill at the bottom. Tablets and desktops
 * (md+): a left rail, with content offset beside it. Full-screen study
 * sessions get neither, so they own the whole screen at every size.
 */
export function AppFrame({ children }: { children: React.ReactNode }) {
  const focus = isFocusRoute(usePathname());
  return (
    <>
      <div className={focus ? undefined : "md:pl-24 lg:pl-64"}>{children}</div>
      {!focus && (
        <>
          <BottomNav />
          <SideNav />
        </>
      )}
    </>
  );
}
