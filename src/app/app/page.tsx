/**
 * Server Component — carga los datos iniciales del usuario y los pasa a AppShell.
 *
 * El userId viene del header "x-user-id" que inyecta el proxy (src/proxy.ts)
 * después de validar la sesión con Neon Auth.
 *
 * Cuando USE_MOCK = true en queries.ts, devuelve sample-data (sin BD).
 * Cuando USE_MOCK = false, hace queries reales a Neon.
 */
import { headers } from "next/headers";
import { syncUser, getProjects, getEvents, getSchedule, getNotes } from "@/lib/db/queries";
import { AppShell } from "@/components/app/app-shell";

export default async function AppPage() {
  const userId = (await headers()).get("x-user-id") ?? "";

  // Asegura que el usuario exista en nuestra tabla (sincroniza desde Neon Auth).
  // Debe ejecutarse ANTES de las queries que dependen de la FK users.id.
  await syncUser(userId);

  const [initialProjects, initialEvents, initialSchedule, initialNotes] =
    await Promise.all([
      getProjects(userId),
      getEvents(userId),
      getSchedule(userId),
      getNotes(userId),
    ]);

  return (
    <AppShell
      initialProjects={initialProjects}
      initialEvents={initialEvents}
      initialSchedule={initialSchedule}
      initialNotes={initialNotes}
    />
  );
}
