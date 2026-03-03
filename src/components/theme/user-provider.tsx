"use client";

import {
  createContext,
  useCallback,
  useContext,
  type ReactNode,
} from "react";
import { authClient } from "@/lib/auth";

export interface UserNotificationPreferences {
  email: boolean;
  push: boolean;
  taskReminders: boolean;
  weeklyDigest: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  initials: string;
  bio: string;
  institution: string;
  timezone: string;
  language: string;
  plan: "gratuito" | "pro" | "equipo";
  notifications: UserNotificationPreferences;
  createdAt: string;
}

interface UserContextValue {
  user: User | null;
  isLoggedIn: boolean;
  isPending: boolean;
  login: () => void;
  logout: () => void;
  updateUser: (partial: Partial<User>) => void;
}

const UserContext = createContext<UserContextValue>({
  user: null,
  isLoggedIn: false,
  isPending: true,
  login: () => {},
  logout: () => {},
  updateUser: () => {},
});

export function useUser() {
  return useContext(UserContext);
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function mapNeonUser(neonUser: { id: string; name: string; email: string; image?: string | null }): User {
  return {
    id: neonUser.id,
    name: neonUser.name ?? "Usuario",
    email: neonUser.email,
    avatarUrl: neonUser.image ?? null,
    initials: getInitials(neonUser.name ?? neonUser.email),
    bio: "",
    institution: "",
    timezone: "America/Mexico_City",
    language: "es",
    plan: "gratuito",
    notifications: {
      email: true,
      push: true,
      taskReminders: true,
      weeklyDigest: false,
    },
    createdAt: new Date().toISOString().split("T")[0],
  };
}

export function UserProvider({ children }: { children: ReactNode }) {
  const { data: session, isPending } = authClient.useSession();

  const neonUser = session?.user;
  const user: User | null = neonUser ? mapNeonUser(neonUser) : null;

  // login() ya no se usa directamente — el auth-modal llama a authClient.signIn
  const login = useCallback(() => {}, []);

  const logout = useCallback(async () => {
    // 1. Invalida la sesión en Neon Auth (best-effort)
    try { await authClient.signOut(); } catch {}
    // 2. Navega a la ruta server-side que borra las cookies del navegador
    //    y redirige a la landing — garantiza que la cookie quede limpia.
    window.location.replace("/api/signout");
  }, []);

  // TODO: conectar a la tabla users de Neon para campos extra (bio, institution, etc.)
  const updateUser = useCallback((_partial: Partial<User>) => {}, []);

  return (
    <UserContext.Provider
      value={{
        user,
        isLoggedIn: !!neonUser && !isPending,
        isPending,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
