"use client";
/**
 * Cliente de autenticación para el lado del cliente (browser).
 *
 * Usa createAuthClient de @neondatabase/auth/next, que automáticamente
 * apunta a /api/auth (nuestro proxy server-side).
 *
 * Flujo correcto:
 *   Browser → /api/auth/sign-in/email (nuestro proxy)
 *           → Neon Auth hosted server
 *           → Neon Auth devuelve token
 *           → Proxy setea cookie en NUESTRO dominio ✅
 *           → Proxy retorna al browser
 */
import { createAuthClient } from "@neondatabase/auth/next";

export const authClient = createAuthClient();
