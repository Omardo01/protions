"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Users, Search, RefreshCw, Shield, Mail, Calendar,
  CircleCheck, CircleDashed, ChevronDown,
} from "lucide-react";
import { useTheme } from "@/components/theme/theme-provider";
import { cn } from "@/lib/utils";

interface DbUser {
  id: string;
  name: string | null;
  email: string | null;
  avatar_url: string | null;
  role: string | null;
  created_at: string | null;
  provider: string | null;
}

const roleConfig: Record<string, { label: string; color: string; bg: string }> = {
  admin:  { label: "Admin",    color: "#dc2626", bg: "#fef2f2" },
  editor: { label: "Editor",   color: "#7c3aed", bg: "#f5f3ff" },
  viewer: { label: "Viewer",   color: "#0891b2", bg: "#ecfeff" },
  user:   { label: "Usuario",  color: "#16a34a", bg: "#f0fdf4" },
  guest:  { label: "Invitado", color: "#6b7280", bg: "#f9fafb" },
};

function getInitials(name: string | null, email: string | null): string {
  const src = name || email || "?";
  return src
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("es-MX", { day: "2-digit", month: "short", year: "numeric" });
}

export function AdminUsersView() {
  const t = useTheme();
  const [users, setUsers] = useState<DbUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/users");
      if (!res.ok) throw new Error(`${res.status}`);
      const data = await res.json();
      setUsers(data.users ?? []);
    } catch (e) {
      setError("No se pudieron cargar los usuarios.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  const filtered = users.filter((u) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      (u.name ?? "").toLowerCase().includes(q) ||
      (u.email ?? "").toLowerCase().includes(q);
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const totalAdmins = users.filter((u) => u.role === "admin").length;

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl px-4 py-6 md:px-6 md:py-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-white"
              style={{ backgroundColor: t.primary, boxShadow: `0 4px 14px -3px ${t.primary}50` }}
            >
              <Users className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Usuarios registrados</h2>
              <p className="text-xs text-gray-400">
                {loading ? "Cargando…" : `${users.length} cuenta${users.length !== 1 ? "s" : ""} · ${totalAdmins} admin${totalAdmins !== 1 ? "s" : ""}`}
              </p>
            </div>
          </div>
          <button
            onClick={load}
            disabled={loading}
            className="flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600 shadow-sm transition hover:shadow-md disabled:opacity-50"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} />
            Actualizar
          </button>
        </motion.div>

        {/* Stat cards */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {[
            { label: "Total cuentas", value: users.length, icon: Users, color: t.primary },
            { label: "Admins", value: totalAdmins, icon: Shield, color: "#dc2626" },
            { label: "Con nombre", value: users.filter(u => u.name).length, icon: CircleCheck, color: "#16a34a" },
            { label: "Sin completar", value: users.filter(u => !u.name).length, icon: CircleDashed, color: "#f59e0b" },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="clean-card rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400">{label}</span>
                <div className="flex h-6 w-6 items-center justify-center rounded-lg" style={{ background: `${color}15` }}>
                  <Icon className="h-3.5 w-3.5" style={{ color }} />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{loading ? "—" : value}</p>
            </div>
          ))}
        </motion.div>

        {/* Search + Filter */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="mt-5 flex flex-col gap-2 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nombre o email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-8.5 pr-3 text-sm text-gray-700 placeholder-gray-400 shadow-sm outline-none focus:border-gray-300 focus:ring-2 focus:ring-gray-100"
            />
          </div>
          <div className="relative">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="appearance-none rounded-xl border border-gray-200 bg-white py-2 pl-3 pr-8 text-sm text-gray-700 shadow-sm outline-none focus:border-gray-300"
            >
              <option value="all">Todos los roles</option>
              <option value="admin">Admin</option>
              <option value="user">Usuario</option>
              <option value="editor">Editor</option>
              <option value="viewer">Viewer</option>
              <option value="guest">Invitado</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
          </div>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-4 mb-8 clean-card rounded-2xl overflow-hidden"
        >
          {error ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50">
                <CircleDashed className="h-5 w-5 text-red-400" />
              </div>
              <p className="text-sm font-medium text-gray-700">{error}</p>
              <button onClick={load} className="mt-3 text-xs text-blue-500 hover:underline">Reintentar</button>
            </div>
          ) : loading ? (
            <div className="p-5">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0 animate-pulse">
                  <div className="h-8 w-8 rounded-full bg-gray-100 shrink-0" />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-3 w-32 rounded bg-gray-100" />
                    <div className="h-2.5 w-48 rounded bg-gray-100" />
                  </div>
                  <div className="h-5 w-16 rounded-full bg-gray-100" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Users className="mb-3 h-8 w-8 text-gray-300" />
              <p className="text-sm text-gray-400">No se encontraron usuarios</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/60">
                    <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Usuario</th>
                    <th className="hidden px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400 sm:table-cell">Email</th>
                    <th className="hidden px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400 md:table-cell">Rol</th>
                    <th className="hidden px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400 lg:table-cell">Proveedor</th>
                    <th className="px-5 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-gray-400">Registrado</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((user, i) => {
                    const initials = getInitials(user.name, user.email);
                    const role = roleConfig[user.role ?? "user"] ?? roleConfig.user;
                    const seed = user.id.charCodeAt(0) % 5;
                    const avatarColors = [t.primary, "#8b5cf6", "#0891b2", "#16a34a", "#f59e0b"];
                    const avatarColor = avatarColors[seed];
                    return (
                      <tr
                        key={user.id}
                        className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60 transition-colors"
                      >
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            {user.avatar_url ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={user.avatar_url}
                                alt={user.name ?? ""}
                                className="h-8 w-8 shrink-0 rounded-full object-cover"
                              />
                            ) : (
                              <div
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                                style={{ backgroundColor: avatarColor }}
                              >
                                {initials}
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="font-medium text-gray-900 truncate max-w-[140px]">
                                {user.name ?? <span className="italic text-gray-400">Sin nombre</span>}
                              </p>
                              <p className="sm:hidden text-xs text-gray-400 truncate max-w-[140px]">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="hidden px-5 py-3 sm:table-cell">
                          <div className="flex items-center gap-1.5 text-xs text-gray-500">
                            <Mail className="h-3 w-3 shrink-0 text-gray-300" />
                            <span className="truncate max-w-[180px]">{user.email ?? "—"}</span>
                          </div>
                        </td>
                        <td className="hidden px-5 py-3 md:table-cell">
                          <span
                            className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                            style={{ backgroundColor: role.bg, color: role.color }}
                          >
                            {role.label}
                          </span>
                        </td>
                        <td className="hidden px-5 py-3 lg:table-cell">
                          <span className="text-xs capitalize text-gray-500">
                            {user.provider ?? "email"}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-right">
                          <div className="flex items-center justify-end gap-1 text-xs text-gray-400">
                            <Calendar className="h-3 w-3 text-gray-300" />
                            {formatDate(user.created_at)}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
