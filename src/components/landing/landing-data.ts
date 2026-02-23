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
  Rocket,
  Clock,
  Terminal,
  Lock,
} from "lucide-react";

/* ─── Nav items ─── */

export const NAV_ITEMS = [
  { label: "Funcionalidades", href: "/funcionalidades" },
  { label: "Documentación",   href: "/documentacion" },
];

/* ─── Features data ─── */

export const featuresMeta = [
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

export const moreFeatures = [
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

export const pricingPlans = [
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

export const docCategories = [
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

export const faqs = [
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
