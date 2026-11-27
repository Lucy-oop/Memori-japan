"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import type { MessageKey } from "@/lib/i18n/dictionary";
import { DEMO_COOKIE } from "@/lib/seed-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type EmailAuthState = { error?: MessageKey; notice?: MessageKey } | null;

const YEAR = 60 * 60 * 24 * 365;

async function enterDemo(): Promise<never> {
  (await cookies()).set(DEMO_COOKIE, "1", { path: "/", maxAge: YEAR, sameSite: "lax" });
  redirect("/");
}

async function siteOrigin() {
  const h = await headers();
  const origin = h.get("origin");
  if (origin) return origin;
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "https";
  return `${proto}://${host}`;
}

function authErrorKey(code: string | undefined): MessageKey {
  switch (code) {
    case "invalid_credentials":
      return "error.invalidCredentials";
    case "email_not_confirmed":
      return "error.emailNotConfirmed";
    case "user_already_exists":
    case "email_exists":
      return "error.userExists";
    case "weak_password":
      return "error.weakPassword";
    case "email_address_invalid":
      return "error.invalidEmail";
    case "over_request_rate_limit":
    case "over_email_send_rate_limit":
      return "error.rateLimit";
    default:
      return "error.generic";
  }
}

export async function startDemo() {
  await enterDemo();
}

export async function signInWithGoogle() {
  if (!isSupabaseConfigured) await enterDemo();

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${await siteOrigin()}/auth/callback` },
  });
  if (error || !data.url) redirect("/login?error=auth");
  redirect(data.url);
}

export async function emailAuth(_prev: EmailAuthState, form: FormData): Promise<EmailAuthState> {
  const mode = form.get("mode") === "signup" ? "signup" : "signin";
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "error.invalidEmail" };
  if (mode === "signup" && password.length < 8) return { error: "error.weakPassword" };
  if (!password) return { error: "error.invalidCredentials" };

  if (!isSupabaseConfigured) await enterDemo();

  const supabase = await createSupabaseServerClient();

  if (mode === "signin") {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: authErrorKey(error.code) };
    redirect("/");
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${await siteOrigin()}/auth/callback` },
  });
  if (error) return { error: authErrorKey(error.code) };
  // With "Confirm email" on, there's no session until the link is clicked.
  if (!data.session) return { notice: "login.checkEmail" };
  redirect("/");
}
