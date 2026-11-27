"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_COOKIE, DEMO_PROFILE_COOKIE } from "@/lib/seed-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function signOut() {
  const store = await cookies();
  if (store.get(DEMO_COOKIE)) {
    store.delete(DEMO_COOKIE);
    store.delete(DEMO_PROFILE_COOKIE);
  } else if (isSupabaseConfigured) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }
  redirect("/login");
}
