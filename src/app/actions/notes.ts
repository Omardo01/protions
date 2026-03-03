"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { neon } from "@neondatabase/serverless";
import type { Note } from "@/lib/sample-data";
import { syncUser } from "@/lib/db/queries";

function db() {
  return neon(process.env.DATABASE_URL!);
}
async function getUserId(): Promise<string> {
  return (await headers()).get("x-user-id") ?? "";
}

export async function createNote(
  data: Omit<Note, "id" | "createdAt" | "updatedAt">
): Promise<Note> {
  const userId = await getUserId();
  await syncUser(userId);

  const sql = db();

  const [note] = await sql`
    INSERT INTO notes
      (user_id, title, content, category, subject, tags, color, pinned, images, links)
    VALUES
      (${userId}, ${data.title}, ${data.content}, ${data.category},
       ${data.subject ?? null}, ${data.tags}, ${data.color}, ${data.pinned},
       ${JSON.stringify(data.images ?? [])}::jsonb,
       ${JSON.stringify(data.links  ?? [])}::jsonb)
    RETURNING
      id, title, content, category, subject, tags, color, pinned, images, links,
      to_char(created_at, 'YYYY-MM-DD') AS "createdAt",
      to_char(updated_at, 'YYYY-MM-DD') AS "updatedAt"
  `;

  revalidatePath("/app");
  return note as unknown as Note;
}

export async function updateNote(
  id: string,
  data: Partial<Omit<Note, "id" | "createdAt">>
): Promise<void> {
  const sql = db();
  await sql`
    UPDATE notes
    SET
      title      = COALESCE(${data.title      ?? null}, title),
      content    = COALESCE(${data.content    ?? null}, content),
      category   = COALESCE(${data.category   ?? null}, category),
      subject    = COALESCE(${data.subject    ?? null}, subject),
      tags       = COALESCE(${data.tags       ?? null}, tags),
      color      = COALESCE(${data.color      ?? null}, color),
      pinned     = COALESCE(${data.pinned     ?? null}, pinned),
      images     = COALESCE(${data.images ? JSON.stringify(data.images) : null}::jsonb, images),
      links      = COALESCE(${data.links  ? JSON.stringify(data.links)  : null}::jsonb, links),
      updated_at = NOW()
    WHERE id = ${id}
  `;
  revalidatePath("/app");
}

export async function deleteNote(id: string): Promise<void> {
  const sql = db();
  await sql`DELETE FROM notes WHERE id = ${id}`;
  revalidatePath("/app");
}

export async function togglePinNote(
  id: string,
  pinned: boolean
): Promise<void> {
  const sql = db();
  await sql`
    UPDATE notes
    SET pinned = ${pinned}, updated_at = NOW()
    WHERE id = ${id}
  `;
  revalidatePath("/app");
}
