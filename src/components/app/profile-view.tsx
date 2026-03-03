"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Building2,
  Globe2,
  Languages,
  Bell,
  BellOff,
  Camera,
  LogOut,
  Calendar,
  Save,
  Check,
  Palette,
  Clock,
  FileText,
  Shield,
  BookOpen,
  PlayCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { useUser } from "@/components/theme/user-provider";
import type { UserNotificationPreferences } from "@/components/theme/user-provider";
import { cn } from "@/lib/utils";
import { TutorialModal } from "@/components/app/tutorial-modal";

const TIMEZONES = [
  { value: "America/Mexico_City", label: "Ciudad de México (GMT-6)" },
  { value: "America/Bogota", label: "Bogotá (GMT-5)" },
  { value: "America/Lima", label: "Lima (GMT-5)" },
  { value: "America/Buenos_Aires", label: "Buenos Aires (GMT-3)" },
  { value: "America/Santiago", label: "Santiago (GMT-4)" },
  { value: "Europe/Madrid", label: "Madrid (GMT+1)" },
  { value: "America/New_York", label: "Nueva York (GMT-5)" },
  { value: "America/Los_Angeles", label: "Los Ángeles (GMT-8)" },
];

const LANGUAGES = [
  { value: "es", label: "Español" },
  { value: "en", label: "English" },
];

const PLAN_LABELS: Record<string, { label: string; color: string }> = {
  gratuito: { label: "Gratuito", color: "#94a3b8" },
  pro: { label: "Pro", color: "#8b5cf6" },
  equipo: { label: "Equipo", color: "#f59e0b" },
};

function formatMemberSince(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
}

/* ── Toggle switch ── */
function Toggle({
  checked,
  onChange,
  accentColor,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  accentColor: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors",
        checked ? "" : "bg-gray-300"
      )}
      style={checked ? { backgroundColor: accentColor } : undefined}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={cn(
          "inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm",
          checked ? "ml-[18px]" : "ml-[3px]"
        )}
      />
    </button>
  );
}

/* ── Section wrapper ── */
function Section({
  title,
  icon: Icon,
  children,
  dark,
}: {
  title: string;
  icon: typeof User;
  children: React.ReactNode;
  dark: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-5",
        dark ? "border-white/8 bg-[#1c1e28]" : "border-gray-100 bg-white"
      )}
    >
      <div className="mb-4 flex items-center gap-2">
        <Icon
          className={cn(
            "h-4 w-4",
            dark ? "text-white/40" : "text-gray-400"
          )}
        />
        <h3
          className={cn(
            "text-xs font-semibold uppercase tracking-widest",
            dark ? "text-white/40" : "text-gray-400"
          )}
        >
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════
   ProfileView — main component
══════════════════════════════════════════ */
export function ProfileView() {
  const t = useTheme();
  const { dark } = useDarkMode();
  const { user, updateUser, logout } = useUser();
  const router = useRouter();

  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const [institution, setInstitution] = useState(user?.institution ?? "");
  const [timezone, setTimezone] = useState(user?.timezone ?? "America/Mexico_City");
  const [language, setLanguage] = useState(user?.language ?? "es");
  const [notifications, setNotifications] = useState<UserNotificationPreferences>(
    user?.notifications ?? {
      email: true,
      push: true,
      taskReminders: true,
      weeklyDigest: false,
    }
  );
  const [saved, setSaved] = useState(false);
  const [tutorialOpen, setTutorialOpen] = useState(false);

  function handleSave() {
    const initials = name
      .split(" ")
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

    updateUser({
      name,
      email,
      bio,
      institution,
      timezone,
      language,
      notifications,
      initials: initials || "US",
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleNotificationChange(
    key: keyof UserNotificationPreferences,
    value: boolean
  ) {
    setNotifications((prev) => ({ ...prev, [key]: value }));
  }

  if (!user) return null;

  const plan = PLAN_LABELS[user.plan] ?? PLAN_LABELS.gratuito;

  const inputWrapperClass = cn(
    "flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-colors focus-within:ring-2",
    dark
      ? "border-white/10 focus-within:border-white/20 focus-within:ring-white/5"
      : "border-gray-200 focus-within:border-gray-300 focus-within:ring-gray-100"
  );

  const inputClass = cn(
    "flex-1 bg-transparent text-sm outline-none",
    dark
      ? "text-white/90 placeholder:text-white/25"
      : "text-gray-700 placeholder:text-gray-400"
  );

  const iconClass = cn(
    "h-4 w-4 shrink-0",
    dark ? "text-white/30" : "text-gray-400"
  );

  const selectClass = cn(
    "flex-1 cursor-pointer rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none transition-colors focus:ring-2",
    dark
      ? "border-white/10 text-white/90 focus:border-white/20 focus:ring-white/5 [&>option]:bg-[#1c1e28]"
      : "border-gray-200 text-gray-700 focus:border-gray-300 focus:ring-gray-100"
  );

  return (
    <div className="h-full overflow-y-auto px-4 py-6 md:px-8 lg:px-12">
      <div className="mx-auto max-w-2xl space-y-6">
        {/* ── Profile header ── */}
        <div
          className={cn(
            "flex flex-col items-center gap-4 rounded-2xl border p-6 sm:flex-row sm:items-start sm:gap-6",
            dark ? "border-white/8 bg-[#1c1e28]" : "border-gray-100 bg-white"
          )}
        >
          {/* Avatar */}
          <div className="relative">
            <div
              className="flex h-20 w-20 items-center justify-center rounded-2xl text-2xl font-bold text-white shadow-lg"
              style={{
                backgroundColor: t.primary,
                boxShadow: `0 8px 24px -6px ${t.primary}50`,
              }}
            >
              {user.initials}
            </div>
            <button
              type="button"
              className={cn(
                "absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 shadow-sm transition-colors",
                dark
                  ? "border-[#1c1e28] bg-white/10 text-white/60 hover:bg-white/20"
                  : "border-white bg-gray-100 text-gray-500 hover:bg-gray-200"
              )}
            >
              <Camera className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Info */}
          <div className="flex-1 text-center sm:text-left">
            <h1
              className={cn(
                "text-xl font-bold",
                dark ? "text-white" : "text-gray-900"
              )}
            >
              {user.name}
            </h1>
            <p
              className={cn(
                "mt-0.5 text-sm",
                dark ? "text-white/50" : "text-gray-500"
              )}
            >
              {user.email}
            </p>
            <div className="mt-2 flex items-center justify-center gap-2 sm:justify-start">
              <span
                className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
                style={{ backgroundColor: plan.color }}
              >
                {plan.label}
              </span>
              <span
                className={cn(
                  "flex items-center gap-1 text-xs",
                  dark ? "text-white/35" : "text-gray-400"
                )}
              >
                <Calendar className="h-3 w-3" />
                Miembro desde {formatMemberSince(user.createdAt)}
              </span>
            </div>
          </div>
        </div>

        {/* ── Información Personal ── */}
        <Section title="Información Personal" icon={User} dark={dark}>
          <div className="space-y-3">
            <div>
              <label
                className={cn(
                  "mb-1.5 block text-xs font-medium",
                  dark ? "text-white/50" : "text-gray-500"
                )}
              >
                Nombre
              </label>
              <div className={inputWrapperClass}>
                <User className={iconClass} />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre completo"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                className={cn(
                  "mb-1.5 block text-xs font-medium",
                  dark ? "text-white/50" : "text-gray-500"
                )}
              >
                Correo electrónico
              </label>
              <div className={inputWrapperClass}>
                <Mail className={iconClass} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                className={cn(
                  "mb-1.5 block text-xs font-medium",
                  dark ? "text-white/50" : "text-gray-500"
                )}
              >
                Bio
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                placeholder="Cuéntanos sobre ti..."
                className={cn(
                  "w-full resize-none rounded-xl border px-3 py-2.5 text-sm outline-none transition-colors focus:ring-2",
                  dark
                    ? "border-white/10 bg-transparent text-white/90 placeholder:text-white/25 focus:border-white/20 focus:ring-white/5"
                    : "border-gray-200 bg-transparent text-gray-700 placeholder:text-gray-400 focus:border-gray-300 focus:ring-gray-100"
                )}
              />
            </div>

            <div>
              <label
                className={cn(
                  "mb-1.5 block text-xs font-medium",
                  dark ? "text-white/50" : "text-gray-500"
                )}
              >
                Institución / Empresa
              </label>
              <div className={inputWrapperClass}>
                <Building2 className={iconClass} />
                <input
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="Universidad, empresa..."
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </Section>

        {/* ── Preferencias ── */}
        <Section title="Preferencias" icon={Globe2} dark={dark}>
          <div className="space-y-3">
            <div>
              <label
                className={cn(
                  "mb-1.5 flex items-center gap-1.5 text-xs font-medium",
                  dark ? "text-white/50" : "text-gray-500"
                )}
              >
                <Clock className="h-3 w-3" />
                Zona horaria
              </label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className={selectClass}
              >
                {TIMEZONES.map((tz) => (
                  <option key={tz.value} value={tz.value}>
                    {tz.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                className={cn(
                  "mb-1.5 flex items-center gap-1.5 text-xs font-medium",
                  dark ? "text-white/50" : "text-gray-500"
                )}
              >
                <Languages className="h-3 w-3" />
                Idioma
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className={selectClass}
              >
                {LANGUAGES.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                className={cn(
                  "mb-1.5 flex items-center gap-1.5 text-xs font-medium",
                  dark ? "text-white/50" : "text-gray-500"
                )}
              >
                <Palette className="h-3 w-3" />
                Tema de color
              </label>
              <div
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-3 py-2.5",
                  dark ? "border-white/10" : "border-gray-200"
                )}
              >
                <div
                  className="h-5 w-5 rounded-full shadow-sm"
                  style={{ backgroundColor: t.primary }}
                />
                <span
                  className={cn(
                    "text-sm",
                    dark ? "text-white/70" : "text-gray-600"
                  )}
                >
                  Ocean
                </span>
                <span
                  className={cn(
                    "ml-auto text-xs",
                    dark ? "text-white/25" : "text-gray-400"
                  )}
                >
                  Único tema disponible
                </span>
              </div>
            </div>
          </div>
        </Section>

        {/* ── Notificaciones ── */}
        <Section title="Notificaciones" icon={Bell} dark={dark}>
          <div className="space-y-4">
            {(
              [
                {
                  key: "email" as const,
                  label: "Notificaciones por correo",
                  desc: "Recibe actualizaciones de tus proyectos por email",
                  icon: Mail,
                },
                {
                  key: "push" as const,
                  label: "Notificaciones push",
                  desc: "Notificaciones en tiempo real en tu navegador",
                  icon: Bell,
                },
                {
                  key: "taskReminders" as const,
                  label: "Recordatorios de tareas",
                  desc: "Avisos cuando una tarea está por vencer",
                  icon: Clock,
                },
                {
                  key: "weeklyDigest" as const,
                  label: "Resumen semanal",
                  desc: "Recibe un resumen de tu actividad cada lunes",
                  icon: FileText,
                },
              ] as const
            ).map(({ key, label, desc, icon: NIcon }) => (
              <div key={key} className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <NIcon
                    className={cn(
                      "mt-0.5 h-4 w-4 shrink-0",
                      dark ? "text-white/30" : "text-gray-400"
                    )}
                  />
                  <div>
                    <p
                      className={cn(
                        "text-sm font-medium",
                        dark ? "text-white/80" : "text-gray-700"
                      )}
                    >
                      {label}
                    </p>
                    <p
                      className={cn(
                        "text-xs",
                        dark ? "text-white/35" : "text-gray-400"
                      )}
                    >
                      {desc}
                    </p>
                  </div>
                </div>
                <Toggle
                  checked={notifications[key]}
                  onChange={(v) => handleNotificationChange(key, v)}
                  accentColor={t.primary}
                />
              </div>
            ))}
          </div>
        </Section>

        {/* ── Ayuda ── */}
        <Section title="Ayuda" icon={BookOpen} dark={dark}>
          <div className="flex items-center justify-between">
            <div>
              <p className={cn("text-sm font-medium", dark ? "text-white/80" : "text-gray-700")}>
                Tutorial de la app
              </p>
              <p className={cn("text-xs", dark ? "text-white/35" : "text-gray-400")}>
                Recorrido animado por todas las funcionalidades
              </p>
            </div>
            <button
              type="button"
              onClick={() => setTutorialOpen(true)}
              className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-white transition-all hover:opacity-90"
              style={{
                backgroundColor: t.primary,
                boxShadow: `0 2px 10px -2px ${t.primary}50`,
              }}
            >
              <PlayCircle className="h-3.5 w-3.5" />
              Tutorial
            </button>
          </div>
        </Section>

        {/* ── Cuenta ── */}
        <Section title="Cuenta" icon={Shield} dark={dark}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p
                  className={cn(
                    "text-sm font-medium",
                    dark ? "text-white/80" : "text-gray-700"
                  )}
                >
                  Plan actual
                </p>
                <p
                  className={cn(
                    "text-xs",
                    dark ? "text-white/35" : "text-gray-400"
                  )}
                >
                  Cambia tu plan en la sección de precios
                </p>
              </div>
              <span
                className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold text-white"
                style={{ backgroundColor: plan.color }}
              >
                {plan.label}
              </span>
            </div>

            <div
              className={cn(
                "h-px",
                dark ? "bg-white/8" : "bg-gray-100"
              )}
            />

            <div className="flex items-center justify-between">
              <div>
                <p
                  className={cn(
                    "text-sm font-medium",
                    dark ? "text-white/80" : "text-gray-700"
                  )}
                >
                  Miembro desde
                </p>
                <p
                  className={cn(
                    "text-xs capitalize",
                    dark ? "text-white/35" : "text-gray-400"
                  )}
                >
                  {formatMemberSince(user.createdAt)}
                </p>
              </div>
              <Calendar
                className={cn(
                  "h-4 w-4",
                  dark ? "text-white/20" : "text-gray-300"
                )}
              />
            </div>

            <div
              className={cn(
                "h-px",
                dark ? "bg-white/8" : "bg-gray-100"
              )}
            />

            <button
              type="button"
              onClick={logout}
              className={cn(
                "flex w-full items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-medium transition-colors",
                dark
                  ? "border-white/10 text-red-400 hover:bg-red-500/10"
                  : "border-gray-200 text-red-500 hover:bg-red-50"
              )}
            >
              <LogOut className="h-4 w-4" />
              Cerrar sesión
            </button>
          </div>
        </Section>

        {/* ── Tutorial modal ── */}
        <AnimatePresence>
          {tutorialOpen && (
            <TutorialModal onClose={() => setTutorialOpen(false)} />
          )}
        </AnimatePresence>

        {/* ── Save button ── */}
        <div className="pb-8">
          <button
            type="button"
            onClick={handleSave}
            className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium text-white shadow-md transition-all hover:shadow-lg"
            style={{
              backgroundColor: t.primary,
              boxShadow: `0 4px 14px -3px ${t.primary}50`,
            }}
          >
            <AnimatePresence mode="wait">
              {saved ? (
                <motion.span
                  key="saved"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-2"
                >
                  <Check className="h-4 w-4" />
                  Guardado
                </motion.span>
              ) : (
                <motion.span
                  key="save"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-2"
                >
                  <Save className="h-4 w-4" />
                  Guardar cambios
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </div>
  );
}
