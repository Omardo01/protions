/**
 * Instancia server-side de Neon Auth.
 * Solo importar en: Server Components, Route Handlers, src/proxy.ts.
 * NUNCA en archivos con "use client".
 */
import { createNeonAuth } from "@neondatabase/auth/next/server";

export const auth = createNeonAuth({
  baseUrl: process.env.DATABASE_NEON_AUTH_BASE_URL!,
  cookies: {
    secret: process.env.NEON_AUTH_COOKIE_SECRET!,
    // Cachea los datos de sesión en una cookie firmada por 5 min
    // para evitar llamar a Neon Auth en cada request
    sessionDataTtl: 300,
  },
});
