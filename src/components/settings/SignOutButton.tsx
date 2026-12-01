"use client";

import { LogOut } from "lucide-react";
import { signOut } from "@/app/actions";
import { clearLocalUserData } from "@/lib/localData";

/** Clears this learner's offline copies and cached pages, then signs out. */
export function SignOutButton({ label }: { label: string }) {
  return (
    <form
      action={async () => {
        await clearLocalUserData();
        await signOut();
      }}
    >
      <button type="submit" className="flex min-h-12 items-center gap-2 rounded-full bg-sand px-5 font-semibold text-ink">
        <LogOut size={18} aria-hidden />
        {label}
      </button>
    </form>
  );
}
