import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { neon } from "@neondatabase/serverless";

export async function GET() {
  const headersList = await headers();
  const userId = headersList.get("x-user-id");

  if (!userId) {
    return NextResponse.json({ error: "x-user-id no inyectado por el proxy", userId: null });
  }

  try {
    const sql = neon(process.env.DATABASE_URL!);
    const [row] = await sql`SELECT id, email, name, role FROM users WHERE id = ${userId} LIMIT 1`;
    return NextResponse.json({ userId, dbRow: row ?? null });
  } catch (err) {
    return NextResponse.json({ userId, dbError: String(err) });
  }
}
