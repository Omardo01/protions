"use client";

import { motion } from "framer-motion";
import {
  CreditCard, TrendingUp, Users, Zap, Star, Building2,
  CheckCircle2, Clock, AlertCircle, ArrowUpRight, Lock,
} from "lucide-react";
import { useTheme } from "@/components/theme/theme-provider";

/* ── Mock data (UI placeholder — pagos no implementados aún) ── */

const PLANS = [
  {
    name: "Free",
    price: "$0",
    color: "#6b7280",
    bg: "#f9fafb",
    users: 0,
    icon: Users,
    features: ["5 proyectos", "Kanban básico", "10 apuntes"],
  },
  {
    name: "Pro",
    price: "$9/mes",
    color: "#427EC7",
    bg: "#eff6ff",
    users: 0,
    icon: Zap,
    features: ["Proyectos ilimitados", "Exportación PDF/PNG", "Pomodoro avanzado", "Soporte prioritario"],
  },
  {
    name: "Enterprise",
    price: "Personalizado",
    color: "#7c3aed",
    bg: "#f5f3ff",
    users: 0,
    icon: Building2,
    features: ["Todo de Pro", "SSO / SAML", "SLA 99.9%", "Onboarding dedicado"],
  },
];

const MOCK_PAYMENTS = [
  { user: "Ana García", email: "ana@protions.io", plan: "Pro", amount: "$9.00", date: "01 mar 2026", status: "pagado" },
  { user: "Carlos Méndez", email: "carlos@protions.io", plan: "Pro", amount: "$9.00", date: "01 mar 2026", status: "pagado" },
  { user: "María López", email: "maria@protions.io", plan: "Enterprise", amount: "$49.00", date: "28 feb 2026", status: "pagado" },
  { user: "Sofía Ramírez", email: "sofia@protions.io", plan: "Pro", amount: "$9.00", date: "01 feb 2026", status: "fallido" },
  { user: "Diego Torres", email: "diego@protions.io", plan: "Pro", amount: "$9.00", date: "15 ene 2026", status: "pendiente" },
];

const statusConfig = {
  pagado:   { label: "Pagado",   color: "#16a34a", bg: "#f0fdf4", icon: CheckCircle2 },
  fallido:  { label: "Fallido",  color: "#dc2626", bg: "#fef2f2", icon: AlertCircle },
  pendiente:{ label: "Pendiente",color: "#f59e0b", bg: "#fffbeb", icon: Clock },
};

export function AdminPaymentsView() {
  const t = useTheme();

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl px-4 py-6 md:px-6 md:py-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex items-center gap-3"
        >
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-white"
            style={{ backgroundColor: t.primary, boxShadow: `0 4px 14px -3px ${t.primary}50` }}
          >
            <CreditCard className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Pagos y Suscripciones</h2>
            <p className="text-xs text-gray-400">Gestión de planes y facturación</p>
          </div>
        </motion.div>

        {/* Not-configured banner */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100">
            <Lock className="h-4 w-4 text-amber-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-amber-800">Módulo de pagos pendiente de integración</p>
            <p className="mt-0.5 text-xs text-amber-700">
              Esta sección muestra una previsualización de la UI. Los datos de pagos y suscripciones reales estarán disponibles
              una vez se configure el proveedor de pagos (Stripe / Lemon Squeezy).
            </p>
          </div>
        </motion.div>

        {/* Revenue KPIs */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {[
            { label: "MRR", value: "$—", sub: "Ingresos mensuales", icon: TrendingUp, color: t.primary },
            { label: "Suscriptores activos", value: "—", sub: "Cuentas de pago", icon: Users, color: "#16a34a" },
            { label: "Churn rate", value: "—%", sub: "Cancelaciones / mes", icon: AlertCircle, color: "#f59e0b" },
            { label: "Ticket promedio", value: "$—", sub: "Por suscriptor", icon: Star, color: "#7c3aed" },
          ].map(({ label, value, sub, icon: Icon, color }, i) => (
            <div key={label} className="clean-card rounded-2xl p-4 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.03]">
                <Lock className="h-24 w-24" />
              </div>
              <div className="relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">{label}</span>
                  <div className="flex h-6 w-6 items-center justify-center rounded-lg" style={{ background: `${color}15` }}>
                    <Icon className="h-3.5 w-3.5" style={{ color }} />
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-300">{value}</p>
                <p className="mt-0.5 text-[10px] text-gray-400">{sub}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Plans */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-6"
        >
          <h3 className="mb-3 text-sm font-semibold text-gray-700">Planes disponibles</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {PLANS.map(({ name, price, color, bg, users: userCount, icon: Icon, features }) => (
              <div key={name} className="clean-card rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: bg }}>
                      <Icon className="h-4.5 w-4.5" style={{ color }} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{name}</p>
                      <p className="text-[11px]" style={{ color }}>{price}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-gray-300">—</p>
                    <p className="text-[10px] text-gray-400">usuarios</p>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                      <CheckCircle2 className="h-3 w-3 shrink-0" style={{ color }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent payments table */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-6 mb-8 clean-card rounded-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900">Historial de pagos</h3>
            <span className="flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-[10px] font-medium text-gray-400">
              <Lock className="h-2.5 w-2.5" />
              Datos de muestra
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-gray-50/60">
                  <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Usuario</th>
                  <th className="hidden px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400 sm:table-cell">Plan</th>
                  <th className="hidden px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400 md:table-cell">Monto</th>
                  <th className="hidden px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400 lg:table-cell">Fecha</th>
                  <th className="px-5 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-gray-400">Estado</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_PAYMENTS.map((payment, i) => {
                  const status = statusConfig[payment.status as keyof typeof statusConfig];
                  const StatusIcon = status.icon;
                  return (
                    <tr key={i} className="border-b border-gray-50 last:border-0 opacity-60">
                      <td className="px-5 py-3">
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{payment.user}</p>
                          <p className="text-xs text-gray-400 sm:hidden">{payment.plan} · {payment.amount}</p>
                        </div>
                      </td>
                      <td className="hidden px-5 py-3 sm:table-cell">
                        <span className="text-xs text-gray-600">{payment.plan}</span>
                      </td>
                      <td className="hidden px-5 py-3 md:table-cell">
                        <span className="text-xs font-semibold text-gray-700">{payment.amount}</span>
                      </td>
                      <td className="hidden px-5 py-3 lg:table-cell">
                        <span className="text-xs text-gray-500">{payment.date}</span>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                          style={{ backgroundColor: status.bg, color: status.color }}
                        >
                          <StatusIcon className="h-2.5 w-2.5" />
                          {status.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-center gap-2 border-t border-gray-100 px-5 py-3">
            <ArrowUpRight className="h-3.5 w-3.5 text-gray-300" />
            <span className="text-xs text-gray-400">Los datos reales aparecerán aquí cuando se integre el proveedor de pagos</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
