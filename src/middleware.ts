import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { DEMO_COOKIE } from "@/lib/seed-data";
import { SUPABASE_KEY, SUPABASE_URL, isSupabaseConfigured } from "@/lib/supabase/config";

const PUBLIC_PREFIXES = ["/login", "/auth/", "/styleguide", "/~offline"];

/**
 * Refreshes the Supabase session cookie on every request and gates the app:
 * signed-out visitors go to /login, signed-in ones skip it.
 * Onboarding completeness is checked in the (app) layout, not here.
 */
export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });
  const { pathname } = request.nextUrl;

  let signedIn = request.cookies.get(DEMO_COOKIE)?.value === "1";

  if (!signedIn && isSupabaseConfigured) {
    const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(list, headers) {
          list.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value));
        },
      },
    });
    // getClaims verifies the JWT locally against the project's cached ES256
    // keys (no Auth round trip); it only hits the network to refresh an
    // expired session. getUser() would cost a Tokyo round trip per request.
    const { data } = await supabase.auth.getClaims();
    signedIn = Boolean(data?.claims.sub);
  }

  const isPublic = PUBLIC_PREFIXES.some((p) => pathname === p || pathname.startsWith(p));

  // API callers get a JSON 401, not an HTML redirect.
  if (!signedIn && pathname.startsWith("/api/")) return NextResponse.json({ error: "auth" }, { status: 401 });
  if (!signedIn && !isPublic) return redirectKeepingCookies(request, response, "/login");
  if (signedIn && pathname === "/login") return redirectKeepingCookies(request, response, "/");
  return response;
}

function redirectKeepingCookies(request: NextRequest, from: NextResponse, path: string) {
  const redirect = NextResponse.redirect(new URL(path, request.url));
  from.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
  return redirect;
}

export const config = {
  matcher: [
    // Static files skip auth: content packs, the service worker and its helper.
    "/((?!_next/static|_next/image|icons/|packs/|sw\\.js|swe-worker-|manifest\\.webmanifest|icon\\.svg|apple-icon\\.png|.*\\.(?:png|jpg|jpeg|svg|webp|ico)$).*)",
  ],
};
