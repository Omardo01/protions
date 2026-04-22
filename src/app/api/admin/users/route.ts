import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { neon } from "@neondatabase/serverless";

export async function GET() {
  // Solo admins (middleware ya verifica, pero doble check)
  const headersList = await headers();
  const userId = headersList.get("x-user-id");
  if (!userId) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  try {
    const sql = neon(process.env.DATABASE_URL!);

    // Verificar que el caller es admin
    const [caller] = await sql`SELECT role FROM users WHERE id = ${userId} LIMIT 1`;
    if (!caller || caller.role !== "admin") {
      return NextResponse.json({ error: "Acceso denegado" }, { status: 403 });
    }

    // Traer todos los usuarios de nuestra tabla
    const rows = await sql`
      SELECT
        id,
        name,
        email,
        avatar_url,
        role,
        created_at,
        'email' AS provider
      FROM users
      ORDER BY created_at DESC
    `;

    return NextResponse.json({ users: rows });
  } catch (err) {
    console.error("[admin/users]", err);
    return NextResponse.json({ error: "Error al consultar usuarios" }, { status: 500 });
  }
}
