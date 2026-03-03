/**
 * /admin — Server Component con doble verificación de rol.
 *
 * La primera línea de defensa es el middleware (src/middleware.ts) que
 * verifica la sesión y el rol admin antes de que el request llegue aquí.
 *
 * Esta página agrega una segunda verificación server-side (defense in depth)
 * por si alguien logra saltarse el middleware de alguna forma.
 */
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { neon } from "@neondatabase/serverless";
import { AdminShell } from "@/components/admin/admin-shell";

export default async function AdminPage() {
  // El middleware inyecta x-user-id en el request header
  const headersList = await headers();
  const userId = headersList.get("x-user-id");

  if (!userId) {
    redirect("/");
  }

  // Segunda verificación: consultar rol directamente en DB
  try {
    const sql = neon(process.env.DATABASE_URL!);
    const rows = await sql`
      SELECT role FROM users WHERE id = ${userId} LIMIT 1
    `;
    if (!rows.length || rows[0].role !== "admin") {
      redirect("/app");
    }
  } catch {
    redirect("/");
  }

  return <AdminShell />;
}
