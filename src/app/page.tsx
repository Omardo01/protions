"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Columns3,
  BookOpen,
  CheckSquare,
  FolderOpen,
  Globe,
  Users,
  LayoutDashboard,
  Headphones,
  TrendingUp,
  Moon,
  Sun,
  Check,
  ChevronDown,
  Zap,
  Shield,
  Clock,
  Star,
  Sparkles,
  FileText,
  HelpCircle,
  ArrowRight,
  Terminal,
  Rocket,
  Lock,
} from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";

/* ─── Nav items ─── */

const NAV_ITEMS = [
  { label: "Funcionalidades", href: "/funcionalidades" },
  { label: "Documentación",   href: "/documentacion" },
];

/* ─── Features data ─── */

const featuresMeta = [
  {
    icon: Headphones,
    num: 1,
    title: "Asistencia Global",
    description:
      "Accede a un equipo de expertos dedicados a mantener tus proyectos funcionando 24/7 sin interrupciones.",
  },
  {
    icon: LayoutDashboard,
    num: 2,
    title: "Operaciones Simplificadas",
    description:
      "Simplificamos la complejidad de la gestión para que tu equipo pueda enfocarse en la innovación de alto impacto.",
  },
  {
    icon: TrendingUp,
    num: 3,
    title: "Escalabilidad Ilimitada",
    description:
      "Nuestra infraestructura se adapta a tu volumen en tiempo real, asegurando rendimiento en cada etapa de tu crecimiento.",
  },
];

const moreFeatures = [
  {
    icon: Columns3,
    title: "Vistas Kanban",
    description:
      "Organiza tus tareas en tableros visuales con drag & drop intuitivo.",
  },
  {
    icon: BookOpen,
    title: "Planes de estudio",
    description:
      "Estructura tu aprendizaje con planes personalizados y seguimiento de progreso.",
  },
  {
    icon: CheckSquare,
    title: "Gestión de tareas",
    description:
      "Crea, asigna y da seguimiento a tareas con prioridades y fechas límite.",
  },
  {
    icon: FolderOpen,
    title: "Recursos y materiales",
    description:
      "Sube y organiza documentos, enlaces y materiales en un solo lugar.",
  },
  {
    icon: Globe,
    title: "Multi-ámbito",
    description:
      "Cambia entre contextos académico, profesional y personal sin fricción.",
  },
  {
    icon: Users,
    title: "Colaboración en equipo",
    description:
      "Invita a tu equipo, comparte proyectos y trabaja en tiempo real.",
  },
];

/* ─── Pricing data ─── */

const pricingPlans = [
  {
    name: "Gratis",
    price: "$0",
    period: "para siempre",
    description: "Ideal para estudiantes y proyectos personales.",
    badge: null,
    features: [
      "Hasta 3 proyectos activos",
      "Tablero Kanban básico",
      "Apuntes ilimitados",
      "Modo oscuro",
      "Exportar notas en PNG",
      "Pomodoro integrado",
    ],
    cta: "Empezar gratis",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "por mes",
    description: "Para profesionales que quieren máxima productividad.",
    badge: "Más popular",
    features: [
      "Proyectos ilimitados",
      "Colaboración en tiempo real",
      "Dashboard con analytics",
      "Exportar PDF de alta calidad",
      "Calendarios y horarios avanzados",
      "Soporte prioritario 24/7",
      "Integraciones (Notion, GitHub)",
    ],
    cta: "Empezar prueba gratis",
    highlighted: true,
  },
  {
    name: "Equipo",
    price: "$24",
    period: "por mes · hasta 10 usuarios",
    description: "Para equipos que necesitan coordinación sin caos.",
    badge: null,
    features: [
      "Todo lo de Pro",
      "Panel de administración",
      "Roles y permisos",
      "Auditoría de actividad",
      "SSO / SAML",
      "SLA de disponibilidad 99.9%",
      "Onboarding personalizado",
    ],
    cta: "Hablar con ventas",
    highlighted: false,
  },
];

/* ─── Docs data ─── */

const docCategories = [
  {
    icon: Rocket,
    title: "Inicio rápido",
    description: "Crea tu primer proyecto en menos de 2 minutos.",
    tags: ["Nuevo", "Esencial"],
    time: "2 min",
  },
  {
    icon: Columns3,
    title: "Tableros Kanban",
    description: "Aprende a gestionar columnas, tarjetas y drag & drop.",
    tags: ["Kanban", "Tareas"],
    time: "5 min",
  },
  {
    icon: BookOpen,
    title: "Apuntes y exportación",
    description: "Crea, organiza y exporta notas en PNG o PDF con 4 temas visuales.",
    tags: ["Notas", "PDF"],
    time: "4 min",
  },
  {
    icon: Clock,
    title: "Modo Pomodoro",
    description: "Usa el temporizador inteligente con presets de 25, 45 y 90 min.",
    tags: ["Productividad"],
    time: "3 min",
  },
  {
    icon: Terminal,
    title: "API & Webhooks",
    description: "Conecta Protions con tus herramientas mediante nuestra REST API.",
    tags: ["API", "Dev"],
    time: "10 min",
  },
  {
    icon: Lock,
    title: "Seguridad y privacidad",
    description: "Cifrado en reposo, autenticación segura y control de acceso.",
    tags: ["Seguridad"],
    time: "6 min",
  },
];

/* ─── FAQ data ─── */

const faqs = [
  {
    q: "¿Protions es realmente gratis?",
    a: "Sí. El plan Gratis no tiene límite de tiempo y no requiere tarjeta de crédito. Incluye hasta 3 proyectos, tableros Kanban, apuntes ilimitados y el temporizador Pomodoro. Cuando necesites más, puedes actualizar a Pro.",
  },
  {
    q: "¿Puedo usar Protions para estudiar y para el trabajo al mismo tiempo?",
    a: "Exactamente para eso fue diseñado. Puedes tener proyectos académicos (con horarios, apuntes y Pomodoro) y proyectos profesionales (con Kanban, colaboración y analytics) en el mismo espacio, cambiando de contexto sin fricción.",
  },
  {
    q: "¿Mis datos están seguros?",
    a: "Todos los datos se almacenan cifrados en reposo (AES-256) y en tránsito (TLS 1.3). Nunca compartimos tu información con terceros. En el plan Equipo incluimos auditoría completa de actividad y control de roles.",
  },
  {
    q: "¿Funciona sin internet?",
    a: "La aplicación web requiere conexión. Estamos desarrollando modo offline para la app móvil (próximamente), que sincronizará automáticamente cuando recuperes señal.",
  },
  {
    q: "¿Qué pasa con mis datos si cancelo el plan Pro?",
    a: "Tus datos no desaparecen. Sigues teniendo acceso a todo en modo lectura y puedes exportarlos en cualquier momento. Solo se limitan las funciones Pro (más de 3 proyectos activos, colaboración en tiempo real, etc.).",
  },
  {
    q: "¿Tienen app móvil?",
    a: "La versión web es completamente responsiva y funciona muy bien en móvil. La app nativa para iOS y Android está en desarrollo activo y llegará en los próximos meses.",
  },
];

/* ─── Header ─── */

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const t = useTheme();
  const { dark, toggle } = useDarkMode();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 backdrop-blur-md transition-all duration-300",
        dark ? "bg-[#0e0f13]/90" : "bg-white/85",
        scrolled
          ? dark
            ? "border-b border-white/8 shadow-[0_1px_20px_rgba(0,0,0,0.4)]"
            : "border-b border-gray-100 shadow-sm"
          : ""
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ backgroundColor: t.logoBg }}
          >
            <LayoutDashboard className="h-4 w-4 text-white" />
          </div>
          <span className={cn("text-xl font-bold tracking-tight", dark ? "text-white" : "text-gray-900")}>
            Protions
          </span>
        </div>

        {/* Center nav */}
        <nav className={cn(
          "hidden items-center gap-1 rounded-full border px-2 py-1.5 md:flex",
          dark ? "border-white/10 bg-white/5" : "border-gray-200 bg-white"
        )}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                dark
                  ? "text-white/60 hover:bg-white/8 hover:text-white"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Dark mode toggle */}
          <button
            onClick={toggle}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-xl transition-all",
              dark
                ? "bg-white/8 text-white/60 hover:bg-white/15 hover:text-white"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700"
            )}
            title={dark ? "Modo claro" : "Modo oscuro"}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="/app"
            className="rounded-xl px-5 py-2.5 text-sm font-medium text-white transition-all duration-300"
            style={{ backgroundColor: t.primary }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = t.primaryHover)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = t.primary)}
          >
            Entrar
          </a>
        </div>
      </div>
    </header>
  );
}

/* ─── Hero ─── */

function Hero() {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <section className="relative px-6 pb-4 pt-4 md:pt-8 md:pb-6">
      {dark && (
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(ellipse 80% 50% at 50% -10%, ${t.primary}40, transparent)`,
          }}
        />
      )}
      <div className="relative mx-auto max-w-4xl text-center">
        <BlurFade inView delay={0}>
          <h1 className={cn("text-5xl font-bold leading-[1.1] tracking-tight md:text-7xl", dark ? "text-white" : "text-gray-900")}>
            Organiza{" "}
            <span className="relative inline-flex items-baseline">
              <span
                className="mr-2 inline-flex h-12 w-12 items-center justify-center rounded-xl shadow-lg md:h-16 md:w-16 md:rounded-2xl"
                style={{
                  backgroundColor: t.heroIconBg,
                  boxShadow: dark ? `0 8px 24px -4px ${t.primary}50` : undefined,
                }}
              >
                <LayoutDashboard className="h-6 w-6 text-white md:h-8 md:w-8" />
              </span>
            </span>
            Tus Proyectos
            <br />
            <span className={dark ? "text-white/30" : "text-gray-400"}>con Precisión Experta</span>
          </h1>
        </BlurFade>

        <BlurFade inView delay={0.1}>
          <p className={cn("mx-auto mt-8 max-w-xl text-base leading-relaxed md:text-lg", dark ? "text-white/55" : "text-gray-500")}>
            Manejamos la complejidad operativa para que puedas enfocarte en lo
            que importa: hacer crecer tus proyectos
          </p>
        </BlurFade>

        <BlurFade inView delay={0.2}>
          <div className="mt-10">
            <a
              href="/app"
              className="inline-block rounded-xl px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-xl"
              style={{
                backgroundColor: t.primary,
                boxShadow: dark
                  ? `0 10px 30px -5px ${t.primary}60`
                  : `0 10px 25px -5px ${t.primaryShadow}`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = t.primaryHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = t.primary)}
            >
              Empezar Ahora
            </a>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

/* ─── FeatureCard ─── */

function FeatureCard({ index }: { index: number }) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const meta = featuresMeta[index];
  const Icon = meta.icon;
  const accent = t.featureAccents[index];
  const gradient = t.featureGradients[index];

  return (
    <BlurFade inView delay={0.1 + index * 0.1}>
      <motion.div
        className={cn(
          "group flex h-full flex-col overflow-hidden rounded-2xl border transition-all",
          dark
            ? "border-white/8 bg-[#161820]"
            : "border-gray-200/80 bg-white"
        )}
        whileHover={{
          y: -4,
          boxShadow: dark
            ? `0 20px 40px -12px rgba(0,0,0,0.5), 0 0 0 1px ${accent}20`
            : "0 20px 40px -12px rgba(0,0,0,0.08)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {dark ? (
          <div
            className="relative flex h-56 items-center justify-center overflow-hidden"
            style={{
              background: `radial-gradient(ellipse 120% 80% at 50% 120%, ${accent}20 0%, transparent 70%), linear-gradient(to bottom, ${accent}12 0%, #161820 100%)`,
            }}
          >
            <div
              className="absolute -bottom-10 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full blur-3xl"
              style={{ backgroundColor: `${accent}30` }}
            />
            <div
              className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: `${accent}18`,
                border: `1.5px solid ${accent}30`,
                boxShadow: `0 8px 24px -4px ${accent}30`,
              }}
            >
              <Icon className="h-10 w-10" style={{ color: accent }} />
            </div>
            {index === 1 && (
              <div className="absolute bottom-6 left-6 rounded-xl border border-white/10 bg-[#1c1e28]/80 px-3 py-2 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full" style={{ backgroundColor: accent }}>
                    <span className="text-[10px] text-white">:)</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/85">Protions Labs</p>
                    <p className="text-[10px] text-white/40">Productividad +65%</p>
                  </div>
                </div>
              </div>
            )}
            {index === 2 && (
              <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-[#1c1e28]/80 px-3 py-1.5 backdrop-blur-sm">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-3 w-3 text-emerald-400" />
                  <span className="text-xs font-medium text-white/75">Desbloquea tu potencial</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div
            className={cn(
              "relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-b transition-all duration-500",
              gradient
            )}
          >
            <div className="absolute h-32 w-32 rounded-full opacity-20 blur-2xl" style={{ backgroundColor: accent }} />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white/80 shadow-lg backdrop-blur-sm">
              <Icon className="h-10 w-10 transition-colors duration-500" style={{ color: accent }} />
            </div>
            {index === 1 && (
              <div className="absolute bottom-6 left-6 rounded-lg border border-gray-200/50 bg-white/90 px-3 py-2 shadow-sm backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full" style={{ backgroundColor: accent }}>
                    <span className="text-[10px] text-white">:)</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800">Protions Labs</p>
                    <p className="text-[10px] text-gray-400">Productividad +65%</p>
                  </div>
                </div>
              </div>
            )}
            {index === 2 && (
              <div className="absolute right-4 top-4 rounded-full border border-gray-200/50 bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur-sm">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-3 w-3 text-emerald-500" />
                  <span className="text-xs font-medium text-gray-700">Desbloquea tu potencial</span>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex items-center gap-2">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              {meta.num}
            </span>
            <h3 className={cn("text-lg font-bold", dark ? "text-white" : "text-gray-900")}>{meta.title}</h3>
          </div>
          <p className={cn("text-sm leading-relaxed", dark ? "text-white/55" : "text-gray-500")}>
            {meta.description}
          </p>
        </div>
      </motion.div>
    </BlurFade>
  );
}

/* ─── FeaturesSection ─── */

function FeaturesSection() {
  const { dark } = useDarkMode();
  return (
    <section
      id="funcionalidades"
      className={cn("px-6 pt-8 pb-16 md:pt-10 md:pb-24", dark ? "bg-[#0e0f13]" : "bg-white")}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-3">
          {featuresMeta.map((_, i) => (
            <FeatureCard key={i} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── MoreFeatureCard ─── */

function MoreFeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Columns3;
  title: string;
  description: string;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className={cn(
        "group rounded-2xl border p-6 transition-all",
        dark ? "border-white/8 bg-[#1c1e28]" : "border-gray-200/80 bg-white"
      )}
      whileHover={{
        y: -2,
        boxShadow: dark
          ? "0 10px 25px -5px rgba(0,0,0,0.4)"
          : "0 10px 25px -5px rgba(0,0,0,0.06)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300"
        style={{
          backgroundColor: hovered
            ? t.primary
            : dark ? "rgba(255,255,255,0.08)" : "#f3f4f6",
          color: hovered
            ? "#fff"
            : dark ? "rgba(255,255,255,0.55)" : "#374151",
          boxShadow: hovered ? `0 4px 14px -3px ${t.primary}50` : undefined,
        }}
      >
        <Icon className="h-5 w-5" />
      </div>
      <h3 className={cn("mb-2 text-base font-semibold", dark ? "text-white" : "text-gray-900")}>{title}</h3>
      <p className={cn("text-sm leading-relaxed", dark ? "text-white/50" : "text-gray-500")}>{description}</p>
    </motion.div>
  );
}

/* ─── MoreFeatures ─── */

function MoreFeatures() {
  const { dark } = useDarkMode();

  return (
    <section className={cn("px-6 py-16 md:py-24", dark ? "bg-[#0a0b0f]" : "bg-[#fafafa]")}>
      <div className="mx-auto max-w-6xl">
        <BlurFade inView>
          <div className="mb-16 text-center">
            <h2 className={cn("text-3xl font-bold tracking-tight md:text-4xl", dark ? "text-white" : "text-gray-900")}>
              Todo lo que necesitas para organizarte
            </h2>
            <p className={cn("mx-auto mt-4 max-w-2xl", dark ? "text-white/50" : "text-gray-500")}>
              Herramientas diseñadas para que te enfoques en lo que importa.
            </p>
          </div>
        </BlurFade>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {moreFeatures.map((feature, i) => (
            <BlurFade key={feature.title} inView delay={i * 0.06}>
              <MoreFeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Pricing ─── */

function PricingSection() {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <section
      id="precios"
      className={cn("px-6 py-16 md:py-24", dark ? "bg-[#0e0f13]" : "bg-white")}
    >
      <div className="mx-auto max-w-6xl">
        <BlurFade inView>
          <div className="mb-14 text-center">
            <div className={cn(
              "mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest",
              dark ? "border-white/10 bg-white/5 text-white/50" : "border-gray-200 bg-gray-50 text-gray-500"
            )}>
              <Sparkles className="h-3 w-3" />
              Precios
            </div>
            <h2 className={cn("text-3xl font-bold tracking-tight md:text-5xl", dark ? "text-white" : "text-gray-900")}>
              Simple y transparente
            </h2>
            <p className={cn("mx-auto mt-4 max-w-xl text-base", dark ? "text-white/50" : "text-gray-500")}>
              Sin sorpresas. Sin letra pequeña. Cambia o cancela cuando quieras.
            </p>
          </div>
        </BlurFade>

        <div className="grid gap-6 md:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <BlurFade key={plan.name} inView delay={0.08 + i * 0.08}>
              <motion.div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-8 transition-all",
                  plan.highlighted
                    ? dark
                      ? "border-white/15 bg-[#161820]"
                      : "border-gray-300 bg-white"
                    : dark
                    ? "border-white/8 bg-[#1c1e28]"
                    : "border-gray-200/80 bg-[#fafafa]"
                )}
                style={
                  plan.highlighted
                    ? { boxShadow: dark ? `0 0 0 1px ${t.primary}40, 0 20px 50px -10px ${t.primary}30` : `0 0 0 2px ${t.primary}, 0 20px 50px -10px ${t.primaryShadow}` }
                    : undefined
                }
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
              >
                {plan.badge && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold text-white shadow-lg"
                    style={{ backgroundColor: t.primary, boxShadow: `0 4px 14px -3px ${t.primary}60` }}
                  >
                    {plan.badge}
                  </div>
                )}

                <div>
                  <p className={cn("text-sm font-semibold uppercase tracking-widest", dark ? "text-white/40" : "text-gray-400")}>
                    {plan.name}
                  </p>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className={cn("text-5xl font-bold tracking-tight", dark ? "text-white" : "text-gray-900")}>
                      {plan.price}
                    </span>
                    <span className={cn("text-sm", dark ? "text-white/40" : "text-gray-400")}>
                      {plan.period}
                    </span>
                  </div>
                  <p className={cn("mt-2 text-sm", dark ? "text-white/45" : "text-gray-500")}>
                    {plan.description}
                  </p>
                </div>

                <div className={cn("my-6 border-t", dark ? "border-white/8" : "border-gray-100")} />

                <ul className="flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span
                        className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                        style={{ backgroundColor: `${t.primary}20` }}
                      >
                        <Check className="h-2.5 w-2.5" style={{ color: t.primary }} />
                      </span>
                      <span className={cn("text-sm", dark ? "text-white/65" : "text-gray-600")}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="/app"
                  className={cn(
                    "mt-8 block rounded-xl py-3.5 text-center text-sm font-semibold transition-all duration-300",
                    plan.highlighted
                      ? "text-white"
                      : dark
                      ? "border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                      : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                  )}
                  style={plan.highlighted ? { backgroundColor: t.primary } : undefined}
                  onMouseEnter={(e) => {
                    if (plan.highlighted) e.currentTarget.style.backgroundColor = t.primaryHover;
                  }}
                  onMouseLeave={(e) => {
                    if (plan.highlighted) e.currentTarget.style.backgroundColor = t.primary;
                  }}
                >
                  {plan.cta}
                </a>
              </motion.div>
            </BlurFade>
          ))}
        </div>

        <BlurFade inView delay={0.3}>
          <div className={cn(
            "mt-10 flex flex-wrap items-center justify-center gap-6 text-sm",
            dark ? "text-white/35" : "text-gray-400"
          )}>
            {[
              { icon: Shield, label: "Pago seguro con Stripe" },
              { icon: Zap,    label: "Activa en segundos" },
              { icon: Star,   label: "Cancela cuando quieras" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <Icon className="h-4 w-4" />
                {label}
              </div>
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

/* ─── Documentación ─── */

function DocCard({
  icon: Icon,
  title,
  description,
  tags,
  time,
  index,
}: {
  icon: typeof Rocket;
  title: string;
  description: string;
  tags: string[];
  time: string;
  index: number;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <BlurFade inView delay={0.06 + index * 0.07}>
      <motion.a
        href="#"
        className={cn(
          "group flex h-full flex-col rounded-2xl border p-6 transition-all",
          dark ? "border-white/8 bg-[#161820]" : "border-gray-200/80 bg-white"
        )}
        whileHover={{
          y: -3,
          boxShadow: dark
            ? `0 12px 30px -8px rgba(0,0,0,0.5), 0 0 0 1px ${t.primary}20`
            : "0 12px 30px -8px rgba(0,0,0,0.07)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        <div className="mb-4 flex items-start justify-between">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300"
            style={{ backgroundColor: dark ? "rgba(255,255,255,0.07)" : "#f3f4f6" }}
          >
            <Icon className={cn("h-5 w-5", dark ? "text-white/55" : "text-gray-500")} />
          </div>
          <div className={cn(
            "flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium",
            dark ? "bg-white/5 text-white/35" : "bg-gray-50 text-gray-400"
          )}>
            <Clock className="h-3 w-3" />
            {time}
          </div>
        </div>

        <h3 className={cn("mb-1.5 text-base font-semibold", dark ? "text-white" : "text-gray-900")}>
          {title}
        </h3>
        <p className={cn("mb-4 flex-1 text-sm leading-relaxed", dark ? "text-white/50" : "text-gray-500")}>
          {description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                style={{ backgroundColor: `${t.primary}15`, color: t.primary }}
              >
                {tag}
              </span>
            ))}
          </div>
          <ArrowRight className={cn(
            "h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1",
            dark ? "text-white/25" : "text-gray-300"
          )} />
        </div>
      </motion.a>
    </BlurFade>
  );
}

function DocsSection() {
  const { dark } = useDarkMode();
  const t = useTheme();

  return (
    <section
      id="documentacion"
      className={cn("px-6 py-16 md:py-24", dark ? "bg-[#0a0b0f]" : "bg-[#fafafa]")}
    >
      <div className="mx-auto max-w-6xl">
        <BlurFade inView>
          <div className="mb-14 text-center">
            <div className={cn(
              "mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest",
              dark ? "border-white/10 bg-white/5 text-white/50" : "border-gray-200 bg-gray-50 text-gray-500"
            )}>
              <FileText className="h-3 w-3" />
              Documentación
            </div>
            <h2 className={cn("text-3xl font-bold tracking-tight md:text-5xl", dark ? "text-white" : "text-gray-900")}>
              Aprende en minutos
            </h2>
            <p className={cn("mx-auto mt-4 max-w-xl text-base", dark ? "text-white/50" : "text-gray-500")}>
              Guías claras y concisas para sacarle el máximo partido a Protions desde el primer día.
            </p>
          </div>
        </BlurFade>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {docCategories.map((doc, i) => (
            <DocCard key={doc.title} {...doc} index={i} />
          ))}
        </div>

        <BlurFade inView delay={0.35}>
          <div className="mt-10 text-center">
            <a
              href="#"
              className={cn(
                "inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition-all",
                dark
                  ? "border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              )}
            >
              Ver toda la documentación
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

/* ─── FAQ ─── */

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const { dark } = useDarkMode();
  const t = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <BlurFade inView delay={0.05 + index * 0.06}>
      <motion.div
        className={cn(
          "overflow-hidden rounded-2xl border transition-all",
          dark ? "border-white/8 bg-[#161820]" : "border-gray-200/80 bg-white"
        )}
        animate={{
          boxShadow: open
            ? dark
              ? `0 8px 24px -6px rgba(0,0,0,0.4), 0 0 0 1px ${t.primary}20`
              : `0 8px 24px -6px rgba(0,0,0,0.07), 0 0 0 1px ${t.primary}20`
            : "none",
        }}
      >
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between px-6 py-5 text-left"
        >
          <span className={cn("pr-4 text-sm font-semibold", dark ? "text-white/85" : "text-gray-800")}>
            {q}
          </span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="shrink-0"
          >
            <ChevronDown className={cn("h-4 w-4", dark ? "text-white/35" : "text-gray-400")} />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className={cn(
                "border-t px-6 pb-5 pt-4 text-sm leading-relaxed",
                dark ? "border-white/8 text-white/55" : "border-gray-100 text-gray-500"
              )}>
                {a}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </BlurFade>
  );
}

function FAQSection() {
  const { dark } = useDarkMode();

  return (
    <section
      id="faq"
      className={cn("px-6 py-16 md:py-24", dark ? "bg-[#0e0f13]" : "bg-white")}
    >
      <div className="mx-auto max-w-3xl">
        <BlurFade inView>
          <div className="mb-14 text-center">
            <div className={cn(
              "mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest",
              dark ? "border-white/10 bg-white/5 text-white/50" : "border-gray-200 bg-gray-50 text-gray-500"
            )}>
              <HelpCircle className="h-3 w-3" />
              Preguntas frecuentes
            </div>
            <h2 className={cn("text-3xl font-bold tracking-tight md:text-5xl", dark ? "text-white" : "text-gray-900")}>
              Tenemos tus respuestas
            </h2>
            <p className={cn("mx-auto mt-4 max-w-xl text-base", dark ? "text-white/50" : "text-gray-500")}>
              Lo que más nos preguntan, respondido con honestidad.
            </p>
          </div>
        </BlurFade>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} {...faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA ─── */

function CTASection() {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <section className={cn("px-6 py-16 md:py-24", dark ? "bg-[#0a0b0f]" : "bg-[#fafafa]")}>
      <BlurFade inView>
        <div
          className={cn(
            "mx-auto max-w-3xl rounded-3xl border px-8 py-14 text-center",
            dark
              ? "border-white/8 bg-[#161820]"
              : "border-gray-100 bg-white"
          )}
        >
          <h2 className={cn("text-3xl font-bold tracking-tight md:text-5xl", dark ? "text-white" : "text-gray-900")}>
            Empieza a organizarte hoy
          </h2>
          <p className={cn("mt-5 text-lg", dark ? "text-white/50" : "text-gray-500")}>
            Únete a quienes ya transformaron su productividad con Protions.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="/app"
              className="w-full rounded-xl px-8 py-4 text-center text-base font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-xl sm:w-auto"
              style={{
                backgroundColor: t.primary,
                boxShadow: dark
                  ? `0 10px 30px -5px ${t.primary}55`
                  : `0 10px 25px -5px ${t.primaryShadow}`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = t.primaryHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = t.primary)}
            >
              Empezar gratis
            </a>
            <a
              href="/app"
              className={cn(
                "w-full rounded-xl border px-8 py-4 text-center text-base font-semibold transition-all sm:w-auto",
                dark
                  ? "border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              )}
            >
              Ver demo
            </a>
          </div>
          <p className={cn("mt-5 text-sm", dark ? "text-white/30" : "text-gray-400")}>
            Sin tarjeta de crédito · Gratis para empezar · Cancela cuando quieras
          </p>
        </div>
      </BlurFade>
    </section>
  );
}

/* ─── Footer ─── */

function Footer() {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <footer className={cn("border-t px-6 py-8", dark ? "border-white/8 bg-[#0e0f13]" : "border-gray-100 bg-white")}>
      <div className={cn(
        "mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm md:flex-row",
        dark ? "text-white/30" : "text-gray-400"
      )}>
        <div className="flex items-center gap-2">
          <div
            className="flex h-6 w-6 items-center justify-center rounded-md"
            style={{ backgroundColor: t.logoBg }}
          >
            <LayoutDashboard className="h-3 w-3 text-white" />
          </div>
          <span className={cn("font-medium", dark ? "text-white/55" : "text-gray-500")}>Protions</span>
          <span className={cn(dark ? "text-white/15" : "text-gray-300")}>|</span>
          <span>
            Powered by{" "}
            <a
              href="/"
              className="transition-colors duration-300 hover:opacity-80"
              style={{ color: t.primary }}
            >
              Tecnolutions
            </a>
          </span>
        </div>
        <div className="flex gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={cn("transition-colors", dark ? "hover:text-white/60" : "hover:text-gray-600")}
            >
              {item.label}
            </a>
          ))}
          <a href="#" className={cn("transition-colors", dark ? "hover:text-white/60" : "hover:text-gray-600")}>
            Privacidad
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ─── Page ─── */

export default function ProtionsPage() {
  const { dark } = useDarkMode();

  return (
    <main className={cn("min-h-screen overflow-x-clip", dark ? "bg-[#0e0f13] text-white" : "bg-white text-gray-900")}>
      <Header />
      <Hero />
      <FeaturesSection />
      <MoreFeatures />
      <CTASection />
      <Footer />
    </main>
  );
}
