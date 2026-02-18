export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer" | "guest";
  status: "active" | "inactive";
  lastAccess: string;
  avatar: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  target: string;
  timestamp: string;
  type: "create" | "update" | "delete" | "login";
}

export interface AdminMetrics {
  totalUsers: number;
  activeProjects: number;
  tasksThisWeek: number;
  storageUsedGB: number;
  storageTotalGB: number;
  monthlyRevenue: number[];
  userGrowth: number[];
}

export const adminUsers: AdminUser[] = [
  {
    id: "u1",
    name: "Ana García",
    email: "ana@protions.io",
    role: "admin",
    status: "active",
    lastAccess: "2026-02-16",
    avatar: "AG",
  },
  {
    id: "u2",
    name: "Carlos Méndez",
    email: "carlos@protions.io",
    role: "editor",
    status: "active",
    lastAccess: "2026-02-16",
    avatar: "CM",
  },
  {
    id: "u3",
    name: "María López",
    email: "maria@protions.io",
    role: "editor",
    status: "active",
    lastAccess: "2026-02-15",
    avatar: "ML",
  },
  {
    id: "u4",
    name: "Luis Hernández",
    email: "luis@protions.io",
    role: "viewer",
    status: "active",
    lastAccess: "2026-02-14",
    avatar: "LH",
  },
  {
    id: "u5",
    name: "Sofía Ramírez",
    email: "sofia@protions.io",
    role: "viewer",
    status: "inactive",
    lastAccess: "2026-02-01",
    avatar: "SR",
  },
  {
    id: "u6",
    name: "Diego Torres",
    email: "diego@protions.io",
    role: "guest",
    status: "active",
    lastAccess: "2026-02-13",
    avatar: "DT",
  },
  {
    id: "u7",
    name: "Valentina Cruz",
    email: "val@protions.io",
    role: "editor",
    status: "active",
    lastAccess: "2026-02-16",
    avatar: "VC",
  },
  {
    id: "u8",
    name: "Andrés Vega",
    email: "andres@protions.io",
    role: "viewer",
    status: "inactive",
    lastAccess: "2026-01-28",
    avatar: "AV",
  },
];

export const activityLogs: ActivityLog[] = [
  {
    id: "log1",
    userId: "u1",
    userName: "Ana García",
    action: "Creó proyecto",
    target: "App Móvil v2",
    timestamp: "Hace 5 min",
    type: "create",
  },
  {
    id: "log2",
    userId: "u2",
    userName: "Carlos Méndez",
    action: "Completó tarea",
    target: "Rate limiting",
    timestamp: "Hace 12 min",
    type: "update",
  },
  {
    id: "log3",
    userId: "u3",
    userName: "María López",
    action: "Inició sesión",
    target: "",
    timestamp: "Hace 30 min",
    type: "login",
  },
  {
    id: "log4",
    userId: "u7",
    userName: "Valentina Cruz",
    action: "Editó tarea",
    target: "SEO optimización",
    timestamp: "Hace 1 hora",
    type: "update",
  },
  {
    id: "log5",
    userId: "u4",
    userName: "Luis Hernández",
    action: "Comentó en",
    target: "Tests de integración",
    timestamp: "Hace 2 horas",
    type: "update",
  },
  {
    id: "log6",
    userId: "u1",
    userName: "Ana García",
    action: "Eliminó tarea",
    target: "Tarea obsoleta",
    timestamp: "Hace 3 horas",
    type: "delete",
  },
  {
    id: "log7",
    userId: "u6",
    userName: "Diego Torres",
    action: "Inició sesión",
    target: "",
    timestamp: "Hace 5 horas",
    type: "login",
  },
  {
    id: "log8",
    userId: "u2",
    userName: "Carlos Méndez",
    action: "Creó tarea",
    target: "Nuevo endpoint API",
    timestamp: "Ayer",
    type: "create",
  },
];

export const adminMetrics: AdminMetrics = {
  totalUsers: 8,
  activeProjects: 3,
  tasksThisWeek: 12,
  storageUsedGB: 2.4,
  storageTotalGB: 10,
  monthlyRevenue: [1200, 1800, 2100, 1900, 2400, 2800, 3200],
  userGrowth: [2, 3, 4, 5, 5, 6, 8],
};
