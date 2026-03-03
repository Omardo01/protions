import { NextRequest, NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

// ─── Constantes ──────────────────────────────────────────────────────────────

/** Cookie de sesión que Neon Auth (Better Auth) setea en el navegador */
const SESSION_COOKIE = "__Secure-neon-auth.session_token";
/** Prefijo de todas las cookies de Neon Auth */
const COOKIE_PREFIX = "__Secure-neon-auth";

const NEON_AUTH_BASE_URL = process.env.DATABASE_NEON_AUTH_BASE_URL!;

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Extrae solo las cookies de Neon Auth del header Cookie completo.
 * Neon Auth necesita sus propias cookies para validar la sesión.
 */
function extractAuthCookies(cookieHeader: string): string {
  return cookieHeader
    .split(";")
    .map((c) => c.trim())
    .filter((c) => c.startsWith(COOKIE_PREFIX))
    .join("; ");
}

/**
 * Llama al endpoint /get-session de Neon Auth.
 * Neon Auth valida la cookie de sesión y devuelve { session, user } o null.
 */
async function fetchSession(
  cookieHeader: string
): Promise<{ userId: string } | null> {
  const authCookies = extractAuthCookies(cookieHeader);
  if (!authCookies) return null;

  try {
    const res = await fetch(`${NEON_AUTH_BASE_URL}/get-session`, {
      headers: { cookie: authCookies },
      // No cachear — siempre validar en tiempo real
      cache: "no-store",
    });

    if (!res.ok) return null;

    // Neon Auth devuelve: { session: {...}, user: { id, email, name, ... } }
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

/**
 * Verifica si el usuario tiene rol 'admin' en nuestra tabla users.
 * Usamos @neondatabase/serverless que funciona en Edge Runtime.
 */
async function isAdmin(userId: string): Promise<boolean> {
  try {
    const sql = neon(process.env.DATABASE_URL!);
    const rows = await sql`
      SELECT role FROM users WHERE id = ${userId} LIMIT 1
    `;
    return rows.length > 0 && rows[0].role === "admin";
  } catch {
    return false;
  }
}

// ─── Proxy (Next.js 16+ rename de middleware) ─────────────────────────────────

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const cookieHeader = request.headers.get("cookie") ?? "";

  // Redirección rápida: si ni siquiera existe la cookie, no hay sesión
  if (!cookieHeader.includes(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Validar sesión contra Neon Auth
  const session = await fetchSession(cookieHeader);

  if (!session) {
    // Sesión inválida o expirada → redirigir a landing
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Verificación adicional para rutas de administración
  if (pathname.startsWith("/admin")) {
    const adminOk = await isAdmin(session.userId);
    if (!adminOk) {
      // Usuario autenticado pero sin privilegios admin
      return NextResponse.redirect(new URL("/app", request.url));
    }
  }

  // Pasar el userId como header para que los Server Components lo lean
  // sin necesidad de llamar getSession nuevamente
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-user-id", session.userId);

  return NextResponse.next({ request: { headers: requestHeaders } });
}

// ─── Matcher ─────────────────────────────────────────────────────────────────

export const config = {
  matcher: [
    // Proteger /app y todas sus subrutas
    "/app/:path*",
    // Proteger /admin y todas sus subrutas
    "/admin/:path*",
  ],
};
