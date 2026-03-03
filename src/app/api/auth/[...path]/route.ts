/**
 * Proxy de Neon Auth — maneja TODOS los requests de autenticación.
 *
 * El cliente (navegador) llama a /api/auth/sign-in/email, etc.
 * Este handler:
 *   1. Reenvía el request a Neon Auth (el servidor hosted de Better Auth)
 *   2. Recibe la respuesta con los tokens de sesión
 *   3. Setea las cookies de sesión en NUESTRO dominio (localhost / producción)
 *
 * Esto es lo que permite que el proxy en src/proxy.ts pueda leer las cookies.
 */
import { auth } from "@/lib/auth-server";

export const { GET, POST, PUT, DELETE, PATCH } = auth.handler();
