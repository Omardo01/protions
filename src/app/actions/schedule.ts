"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { neon } from "@neondatabase/serverless";
import type { ScheduleBlock } from "@/lib/sample-data";
import { syncUser } from "@/lib/db/queries";

function db() {
  return neon(process.env.DATABASE_URL!);
}
async function getUserId(): Promise<string> {
  return (await headers()).get("x-user-id") ?? "";
}

export async function createScheduleBlock(
  data: Omit<ScheduleBlock, "id">
): Promise<ScheduleBlock> {
  const userId = await getUserId();
  await syncUser(userId);

  const sql = db();

  const [block] = await sql`
    INSERT INTO schedule_blocks
      (user_id, subject, professor, classroom, day, start_time, end_time, color)
    VALUES
      (${userId}, ${data.subject}, ${data.professor}, ${data.classroom},
       ${data.day}, ${data.startTime}, ${data.endTime}, ${data.color})
    RETURNING
      id, subject, professor, classroom, day,
      start_time AS "startTime",
      end_time   AS "endTime",
      color
  `;

  revalidatePath("/app");
  return block as unknown as ScheduleBlock;
}

export async function updateScheduleBlock(
  id: string,
  data: Partial<Omit<ScheduleBlock, "id">>
): Promise<void> {
  const sql = db();
  await sql`
    UPDATE schedule_blocks
    SET
      subject    = COALESCE(${data.subject    ?? null}, subject),
      professor  = COALESCE(${data.professor  ?? null}, professor),
      classroom  = COALESCE(${data.classroom  ?? null}, classroom),
      day        = COALESCE(${data.day        ?? null}, day),
      start_time = COALESCE(${data.startTime  ?? null}, start_time),
      end_time   = COALESCE(${data.endTime    ?? null}, end_time),
      color      = COALESCE(${data.color      ?? null}, color)
    WHERE id = ${id}
  `;
  revalidatePath("/app");
}

export async function deleteScheduleBlock(id: string): Promise<void> {
  const sql = db();
  await sql`DELETE FROM schedule_blocks WHERE id = ${id}`;
  revalidatePath("/app");
}
