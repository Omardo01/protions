"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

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

const sampleUser: User = {
  id: "user-1",
  name: "María Castillo",
  email: "maria.castillo@universidad.edu",
  avatarUrl: null,
  initials: "MC",
  bio: "Estudiante de Ingeniería en Sistemas. Apasionada por la productividad y el desarrollo de software.",
  institution: "Universidad Tecnológica Nacional",
  timezone: "America/Mexico_City",
  language: "es",
  plan: "gratuito",
  notifications: {
    email: true,
    push: true,
    taskReminders: true,
    weeklyDigest: false,
  },
  createdAt: "2026-01-15",
};

interface UserContextValue {
  user: User | null;
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
  updateUser: (partial: Partial<User>) => void;
}

const UserContext = createContext<UserContextValue>({
  user: sampleUser,
  isLoggedIn: true,
  login: () => {},
  logout: () => {},
  updateUser: () => {},
});

export function useUser() {
  return useContext(UserContext);
}

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(sampleUser);

  const login = useCallback(() => setUser(sampleUser), []);
  const logout = useCallback(() => setUser(null), []);
  const updateUser = useCallback(
    (partial: Partial<User>) =>
      setUser((prev) => (prev ? { ...prev, ...partial } : prev)),
    []
  );

  return (
    <UserContext.Provider
      value={{
        user,
        isLoggedIn: user !== null,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
