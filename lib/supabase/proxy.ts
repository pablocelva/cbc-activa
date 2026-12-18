import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseEnv } from "@/lib/env";

const PROTECTED_PREFIXES = ["/admin", "/personas-mayores", "/diagnostico"];

function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

function redirectWithCookies(
  request: NextRequest,
  destination: string,
  sourceResponse: NextResponse
): NextResponse {
  const url = request.nextUrl.clone();
  url.pathname = destination;
  url.search = "";

  const redirectResponse = NextResponse.redirect(url);
  sourceResponse.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie);
  });

  return redirectResponse;
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const { url, publishableKey } = getSupabaseEnv();

  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );

        supabaseResponse = NextResponse.next({
          request,
        });

        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );

        Object.entries(headers).forEach(([key, value]) =>
          supabaseResponse.headers.set(key, value)
        );
      },
    },
  });

  // Verificación local vía JWKS para refrescar sesión sin latencia extra.
  // La autorización estricta SIEMPRE debe verificarse en el servidor (RSC / DAL / RLS).
  const { data, error } = await supabase.auth.getClaims();
  const isAuthenticated = !error && Boolean(data?.claims);
  const { pathname } = request.nextUrl;

  if (isProtectedRoute(pathname) && !isAuthenticated) {
    return redirectWithCookies(request, "/login", supabaseResponse);
  }

  if (pathname === "/login" && isAuthenticated) {
    return redirectWithCookies(request, "/admin", supabaseResponse);
  }

  return supabaseResponse;
}
