/**
 * Ruta de cierre de sesión server-side.
 *
 * Flujo:
 *   1. El cliente llama a authClient.signOut() → invalida la sesión en Neon Auth
 *   2. El cliente navega a /api/signout → esta ruta borra todas las cookies
 *      de Neon Auth del navegador y redirige a la landing
 *
 * Necesario porque authClient.signOut() invalida la sesión en el servidor
 * pero a veces no borra la cookie del navegador de forma fiable.
 */
import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/", request.url));

  // Borrar todas las cookies de Neon Auth que encuentre en la request.
  // Cubre tanto el prefijo __Secure- (HTTPS/localhost) como variantes sin él.
  const authCookies = request.cookies
    .getAll()
    .filter(
      (c) =>
        c.name.startsWith("__Secure-neon-auth") ||
        c.name.startsWith("neon-auth") ||
        c.name.startsWith("__Host-neon-auth")
    );

  for (const cookie of authCookies) {
    const isSecure = cookie.name.startsWith("__Secure-") || cookie.name.startsWith("__Host-");
    response.cookies.set({
      name: cookie.name,
      value: "",
      expires: new Date(0),
      path: "/",
      httpOnly: true,
      secure: isSecure,
      sameSite: "lax",
    });
  }

  return response;
}
