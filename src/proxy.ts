import { NextRequest, NextResponse } from "next/server";

// ─── Constantes ──────────────────────────────────────────────────────────────

/** Cookie de sesión que Neon Auth (Better Auth) setea en el navegador */
const SESSION_COOKIE = "__Secure-neon-auth.session_token";

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Obtiene la sesión activa llamando a nuestro proxy local /api/auth/get-session.
 */
async function fetchSession(
  request: NextRequest
): Promise<{ userId: string } | null> {
  try {
    const origin = request.nextUrl.origin;
    const res = await fetch(`${origin}/api/auth/get-session`, {
      headers: { cookie: request.headers.get("cookie") ?? "" },
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = (await res.json()) as {
      session?: { userId?: string };
      user?: { id?: string };
    } | null;

    const userId = data?.user?.id ?? data?.session?.userId ?? null;
    return userId ? { userId } : null;
  } catch {
    return null;
  }
}

// ─── Proxy (Next.js 16+ rename de middleware) ─────────────────────────────────

export async function proxy(request: NextRequest) {
  const cookieHeader = request.headers.get("cookie") ?? "";

  // Redirección rápida: si no hay cookie de sesión, no está autenticado
  if (!cookieHeader.includes(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Validar sesión
  const session = await fetchSession(request);

  if (!session) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Inyectar x-user-id para que los Server Components lo puedan leer
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-user-id", session.userId);

  return NextResponse.next({ request: { headers: requestHeaders } });
}

// ─── Matcher ─────────────────────────────────────────────────────────────────

export const config = {
  matcher: ["/app/:path*", "/admin/:path*", "/api/me", "/api/admin/:path*"],
};
