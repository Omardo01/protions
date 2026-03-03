"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { neon } from "@neondatabase/serverless";
import type { CalendarEvent } from "@/lib/sample-data";
import { syncUser } from "@/lib/db/queries";

function db() {
  return neon(process.env.DATABASE_URL!);
}
async function getUserId(): Promise<string> {
  return (await headers()).get("x-user-id") ?? "";
}

export async function createEvent(
  data: Omit<CalendarEvent, "id">
): Promise<CalendarEvent> {
  const userId = await getUserId();
  await syncUser(userId);

  const sql = db();

  const [event] = await sql`
    INSERT INTO calendar_events
      (user_id, title, description, date, time, category, color)
    VALUES
      (${userId}, ${data.title}, ${data.description}, ${data.date},
       ${data.time ?? null}, ${data.category}, ${data.color})
    RETURNING
      id, title, description,
      to_char(date, 'YYYY-MM-DD') AS date,
      time, category, color
  `;

  revalidatePath("/app");
  return event as unknown as CalendarEvent;
}

export async function updateEvent(
  id: string,
  data: Partial<Omit<CalendarEvent, "id">>
): Promise<void> {
  const sql = db();
  await sql`
    UPDATE calendar_events
    SET
      title       = COALESCE(${data.title       ?? null}, title),
      description = COALESCE(${data.description ?? null}, description),
      date        = COALESCE(${data.date        ?? null}::date, date),
      time        = COALESCE(${data.time        ?? null}, time),
      category    = COALESCE(${data.category    ?? null}, category),
      color       = COALESCE(${data.color       ?? null}, color)
    WHERE id = ${id}
  `;
  revalidatePath("/app");
}

export async function deleteEvent(id: string): Promise<void> {
  const sql = db();
  await sql`DELETE FROM calendar_events WHERE id = ${id}`;
  revalidatePath("/app");
}
