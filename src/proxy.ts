import createMiddleware from "next-intl/middleware";
import { createServerClient } from "@supabase/ssr";
import type { NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default async function proxy(request: NextRequest) {
  // First let next-intl resolve locale + build the response.
  const response = intlMiddleware(request);

  // Only touch Supabase when there's actually a session to refresh — anonymous
  // visitors (landing, login) shouldn't pay a network round trip.
  const hasAuthCookie = request.cookies
    .getAll()
    .some((c) => c.name.startsWith("sb-") && c.name.includes("auth-token"));

  if (hasAuthCookie) {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              response.cookies.set(name, value, options),
            );
          },
        },
      },
    );
    // A network hiccup must not crash page rendering; just skip the refresh.
    try {
      await supabase.auth.getUser();
    } catch {
      /* transient connectivity — session refresh skipped this request */
    }
  }

  return response;
}

export const config = {
  // Run on app paths; skip API, auth routes, Next internals, and static files.
  matcher: ["/((?!api|auth|_next|_vercel|.*\\..*).*)"],
};
