"use client";

import { useMemo } from "react";
import {
  Users,
  FolderKanban,
  ListChecks,
  HardDrive,
  Shield,
  Pencil,
  Eye,
  UserPlus,
  TrendingUp,
  BarChart3,
  Activity,
  ChevronRight,
  LogIn,
  Trash2,
  PlusCircle,
  RefreshCw,
} from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/components/theme/theme-provider";
import {
  adminUsers,
  activityLogs,
  adminMetrics,
  type AdminUser,
  type ActivityLog,
} from "@/lib/admin-data";

/* ── Role config ── */
const roleConfig: Record<
  AdminUser["role"],
  { label: string; color: string; bg: string; icon: typeof Shield }
> = {
  admin: { label: "Admin", color: "#dc2626", bg: "#fef2f2", icon: Shield },
  editor: { label: "Editor", color: "#7c3aed", bg: "#f5f3ff", icon: Pencil },
  viewer: { label: "Viewer", color: "#0891b2", bg: "#ecfeff", icon: Eye },
  guest: { label: "Invitado", color: "#6b7280", bg: "#f9fafb", icon: UserPlus },
};

const statusConfig: Record<
  AdminUser["status"],
  { label: string; color: string; bg: string }
> = {
  active: { label: "Activo", color: "#16a34a", bg: "#f0fdf4" },
  inactive: { label: "Inactivo", color: "#9ca3af", bg: "#f3f4f6" },
};

const actionTypeConfig: Record<
  ActivityLog["type"],
  { color: string; bg: string; icon: typeof PlusCircle }
> = {
  create: { color: "#16a34a", bg: "#f0fdf4", icon: PlusCircle },
  update: { color: "#2563eb", bg: "#eff6ff", icon: RefreshCw },
  delete: { color: "#dc2626", bg: "#fef2f2", icon: Trash2 },
  login: { color: "#7c3aed", bg: "#f5f3ff", icon: LogIn },
};

/* ── Main component ── */

export function AdminDashboardView() {
  const t = useTheme();

  const roleCounts = useMemo(() => {
    const counts = { admin: 0, editor: 0, viewer: 0, guest: 0 };
    for (const user of adminUsers) {
      counts[user.role]++;
    }
    return counts;
  }, []);

  const activeUsers = adminUsers.filter((u) => u.status === "active").length;
  const storagePercent = Math.round(
    (adminMetrics.storageUsedGB / adminMetrics.storageTotalGB) * 100
  );

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl px-4 py-6 md:px-6 md:py-8">
        {/* ── Greeting ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg"
              style={{
                backgroundColor: t.primary,
                boxShadow: `0 4px 14px -3px ${t.primary}50`,
              }}
            >
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Panel de Administración
              </h1>
              <p className="text-sm text-gray-500">
                Gestiona usuarios, monitorea actividad y revisa métricas.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── Stat Cards ── */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={Users} title="Usuarios" delay={0.05}>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900">
                  {adminMetrics.totalUsers}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {activeUsers} activos
                </p>
              </div>
              <MiniSparkline data={adminMetrics.userGrowth} color={t.primary} />
            </div>
          </StatCard>

          <StatCard icon={FolderKanban} title="Proyectos" delay={0.1}>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900">
                  {adminMetrics.activeProjects}
                </p>
                <p className="mt-1 text-xs text-gray-500">Activos</p>
              </div>
              <MiniBarChart
                data={[3, 5, 2]}
                colors={["#818cf8", "#c084fc", "#7ba8de"]}
              />
            </div>
          </StatCard>

          <StatCard icon={ListChecks} title="Tareas / semana" delay={0.15}>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900">
                  {adminMetrics.tasksThisWeek}
                </p>
                <p className="mt-1 text-xs text-gray-500">Esta semana</p>
              </div>
              <MiniSparkline
                data={[4, 7, 5, 9, 8, 11, 12]}
                color="#16a34a"
              />
            </div>
          </StatCard>

          <StatCard icon={HardDrive} title="Almacenamiento" delay={0.2}>
            <div>
              <p className="text-3xl font-bold text-gray-900">
                {adminMetrics.storageUsedGB}
                <span className="text-sm font-normal text-gray-400">
                  /{adminMetrics.storageTotalGB} GB
                </span>
              </p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${storagePercent}%`,
                    backgroundColor: t.primary,
                  }}
                />
              </div>
            </div>
          </StatCard>
        </div>

        {/* ── Role Distribution Cards ── */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {(
            Object.entries(roleConfig) as [
              AdminUser["role"],
              (typeof roleConfig)[AdminUser["role"]],
            ][]
          ).map(([role, config], i) => (
            <RoleCard
              key={role}
              icon={config.icon}
              label={config.label}
              count={roleCounts[role]}
              total={adminMetrics.totalUsers}
              color={config.color}
              delay={0.25 + i * 0.05}
            />
          ))}
        </div>

        {/* ── Users Table ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-6 clean-card rounded-2xl p-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">Usuarios</h3>
            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-500">
              {adminUsers.length} total
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs font-medium uppercase tracking-wider text-gray-400">
                  <th className="pb-3 pr-4">Usuario</th>
                  <th className="hidden pb-3 pr-4 sm:table-cell">Rol</th>
                  <th className="hidden pb-3 pr-4 md:table-cell">Estado</th>
                  <th className="pb-3 text-right">Último acceso</th>
                </tr>
              </thead>
              <tbody>
                {adminUsers.map((user) => {
                  const role = roleConfig[user.role];
                  const status = statusConfig[user.status];
                  return (
                    <tr
                      key={user.id}
                      className="border-b border-gray-50 last:border-0"
                    >
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                            style={{ backgroundColor: role.color }}
                          >
                            {user.avatar}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {user.name}
                            </p>
                            <p className="text-xs text-gray-400">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="hidden py-3 pr-4 sm:table-cell">
                        <span
                          className="rounded-full px-2 py-0.5 text-[11px] font-medium"
                          style={{
                            backgroundColor: role.bg,
                            color: role.color,
                          }}
                        >
                          {role.label}
                        </span>
                      </td>
                      <td className="hidden py-3 pr-4 md:table-cell">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: status.color }}
                          />
                          <span className="text-xs text-gray-500">
                            {status.label}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 text-right text-xs text-gray-500">
                        {user.lastAccess}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* ── Activity Logs ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-6 mb-8 clean-card rounded-2xl p-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">
              Actividad reciente
            </h3>
            <Activity className="h-4 w-4 text-gray-400" />
          </div>
          <div className="space-y-3">
            {activityLogs.map((log) => {
              const actionCfg = actionTypeConfig[log.type];
              const ActionIcon = actionCfg.icon;
              return (
                <div
                  key={log.id}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-gray-50"
                >
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: actionCfg.bg }}
                  >
                    <ActionIcon
                      className="h-3.5 w-3.5"
                      style={{ color: actionCfg.color }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-gray-700">
                      <span className="font-medium text-gray-900">
                        {log.userName}
                      </span>{" "}
                      {log.action}{" "}
                      {log.target && (
                        <span className="font-medium text-gray-700">
                          {log.target}
                        </span>
                      )}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] text-gray-400">
                    {log.timestamp}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ── Sub-components ── */

function StatCard({
  icon: Icon,
  title,
  children,
  delay,
}: {
  icon: typeof TrendingUp;
  title: string;
  children: React.ReactNode;
  delay: number;
}) {
  const t = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="clean-card rounded-2xl p-5"
    >
      <div className="mb-3 flex items-center gap-2">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${t.primary}15` }}
        >
          <Icon className="h-4 w-4" style={{ color: t.primary }} />
        </div>
        <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
          {title}
        </span>
      </div>
      {children}
    </motion.div>
  );
}

function RoleCard({
  icon: Icon,
  label,
  count,
  total,
  color,
  delay,
}: {
  icon: typeof Shield;
  label: string;
  count: number;
  total: number;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="clean-card flex items-center gap-3 rounded-2xl p-4"
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${color}20` }}
      >
        <Icon className="h-5 w-5" style={{ color }} />
      </div>
      <div className="min-w-0">
        <p className="text-lg font-bold text-gray-900">
          {count}
          <span className="text-sm font-normal text-gray-400">/{total}</span>
        </p>
        <p className="truncate text-xs text-gray-500">{label}</p>
      </div>
      <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-gray-300" />
    </motion.div>
  );
}

/* ── Mini SVG Charts ── */

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const h = 40;
  const w = 100;
  const gradId = `spark-grad-admin-${color.replace("#", "")}`;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * (h - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={w} height={h} className="shrink-0">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${h} ${points} ${w},${h}`}
        fill={`url(#${gradId})`}
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MiniBarChart({
  data,
  colors,
}: {
  data: number[];
  colors: string[];
}) {
  const max = Math.max(...data, 1);
  const barW = 14;
  const gap = 6;
  const h = 40;
  const totalW = data.length * barW + (data.length - 1) * gap;

  return (
    <svg width={totalW} height={h} className="shrink-0">
      {data.map((v, i) => {
        const barH = Math.max((v / max) * (h - 4), 4);
        return (
          <rect
            key={i}
            x={i * (barW + gap)}
            y={h - barH}
            width={barW}
            height={barH}
            rx={4}
            fill={colors[i]}
            opacity={0.8}
          />
        );
      })}
    </svg>
  );
}
