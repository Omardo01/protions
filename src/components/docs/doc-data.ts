import {
  Rocket,
  Columns3,
  BookOpen,
  Clock,
  Lock,
  Sparkles,
} from "lucide-react";

/* ─── Sidebar sections ─── */

export const sidebarSections = [
  {
    title: "Primeros pasos",
    icon: Rocket,
    items: [
      { id: "intro",      label: "¿Qué es Protions?" },
      { id: "quickstart", label: "Inicio rápido" },
      { id: "navegacion", label: "Cómo moverse por la app" },
    ],
  },
  {
    title: "Proyectos y tareas",
    icon: Columns3,
    items: [
      { id: "proyectos",  label: "Crear un proyecto" },
      { id: "kanban",     label: "Tablero Kanban" },
      { id: "tareas",     label: "Crear y editar tareas" },
      { id: "tabla",      label: "Vista de tabla" },
    ],
  },
  {
    title: "Apuntes",
    icon: BookOpen,
    items: [
      { id: "notas",      label: "Crear apuntes" },
      { id: "categorias", label: "Categorías y etiquetas" },
      { id: "exportar",   label: "Exportar notas" },
    ],
  },
  {
    title: "Productividad",
    icon: Clock,
    items: [
      { id: "pomodoro",   label: "Temporizador Pomodoro" },
      { id: "calendario", label: "Calendario de eventos" },
      { id: "horario",    label: "Horario semanal" },
    ],
  },
  {
    title: "Tu cuenta",
    icon: Lock,
    items: [
      { id: "darkmode",   label: "Modo oscuro" },
      { id: "cuenta",     label: "Gestionar tu cuenta" },
    ],
  },
  {
    title: "Próximamente",
    icon: Sparkles,
    items: [
      { id: "ia",         label: "Inteligencia Artificial" },
      { id: "chatbots",   label: "WhatsApp y Telegram" },
    ],
  },
];

/* ─── Tipos de bloque ─── */

export type DocBlock =
  | { type: "text";    content: string }
  | { type: "heading"; content: string }
  | { type: "steps";   items: string[] }
  | { type: "tip";     content: string }
  | { type: "warning"; content: string }
  | { type: "grid";    items: { icon: string; title: string; desc: string }[] };

/* ─── Contenido de artículos ─── */

export const docBlocks: Record<string, DocBlock[]> = {

  /* ── Primeros pasos ── */

  intro: [
    { type: "text", content: "Protions es tu espacio personal para tener proyectos, tareas, apuntes, calendario y horario en un solo lugar. Sin apps dispersas, sin perder tiempo buscando." },
    { type: "grid", items: [
      { icon: "🗂️", title: "Proyectos",   desc: "Tableros visuales para organizar tu trabajo" },
      { icon: "📚", title: "Apuntes",      desc: "Notas con categorías, colores y exportación" },
      { icon: "⏱️", title: "Pomodoro",     desc: "Temporizador flotante siempre a mano" },
      { icon: "📅", title: "Calendario",   desc: "Eventos y tareas en una vista unificada" },
    ]},
    { type: "heading", content: "¿Para quién es?" },
    { type: "text", content: "Protions está pensado para estudiantes universitarios, freelancers y cualquier persona que quiera dejar de perder tiempo buscando dónde están sus cosas. No necesitas experiencia técnica — si sabes usar el móvil, sabes usar Protions." },
    { type: "tip", content: "Puedes empezar a usarlo de inmediato sin crear cuenta. Entra en /app y empieza a explorar con los datos de ejemplo que ya vienen cargados." },
  ],

  quickstart: [
    { type: "text", content: "En dos minutos puedes tener tu primer proyecto listo. Sigue estos pasos:" },
    { type: "steps", items: [
      "Abre la app desde el botón 'Entrar' del menú superior",
      "En el sidebar izquierdo verás proyectos de ejemplo — puedes usarlos o crear el tuyo",
      "Para crear uno nuevo, pulsa el ícono '+' al final del sidebar",
      "Elige un emoji y escribe el nombre de tu proyecto",
      "Una vez creado, pulsa '+' dentro de cualquier columna para añadir tu primera tarea",
      "Rellena el título, elige la prioridad y listo — ya tienes tu primer tablero activo",
    ]},
    { type: "tip", content: "Si solo quieres tomar notas rápidas, ve directamente a la vista 'Apuntes' desde el sidebar, sin necesidad de crear un proyecto." },
  ],

  navegacion: [
    { type: "text", content: "La app tiene tres zonas: el sidebar izquierdo, la barra superior y el área de contenido central. Aquí te explicamos cada una." },
    { type: "heading", content: "Sidebar" },
    { type: "text", content: "Es el panel izquierdo donde encuentras todos tus proyectos y las vistas globales como Calendario, Horario y Apuntes. Puedes colapsarlo para ganar espacio — quedará solo con íconos. En móvil se abre como un panel deslizable desde el botón de menú." },
    { type: "heading", content: "Barra superior" },
    { type: "text", content: "Muestra en qué proyecto y vista estás. También tiene la búsqueda global — escribe ahí para encontrar tareas de cualquier proyecto al instante. En desktop también puedes cambiar entre vista Kanban y Tabla desde ahí." },
    { type: "heading", content: "Vistas disponibles" },
    { type: "grid", items: [
      { icon: "🗃️", title: "Kanban",     desc: "Tablero por columnas con drag & drop" },
      { icon: "📊", title: "Dashboard",  desc: "Resumen de estadísticas del proyecto" },
      { icon: "🔢", title: "Tabla",      desc: "Todas las tareas en filas ordenables" },
      { icon: "📅", title: "Calendario", desc: "Eventos y tareas agrupados por semana" },
      { icon: "🕐", title: "Horario",    desc: "Bloques de clases o actividades fijas" },
      { icon: "📝", title: "Apuntes",    desc: "Grid de notas con búsqueda y filtros" },
    ]},
    { type: "warning", content: "En móvil el sidebar se oculta por defecto. Usa el botón ≡ en la barra superior para abrirlo." },
  ],

  proyectos: [
    { type: "text", content: "Un proyecto es un espacio de trabajo propio con sus columnas, tareas y configuración. Puedes tener tantos como necesites — uno para cada área de tu vida." },
    { type: "steps", items: [
      "En el sidebar, busca la sección de proyectos y pulsa el botón '+'",
      "Se abrirá un panel — elige un emoji que represente el proyecto",
      "Escribe el nombre del proyecto",
      "Pulsa 'Crear' y el proyecto aparecerá en el sidebar listo para usar",
    ]},
    { type: "text", content: "Todos los proyectos nuevos vienen con cuatro columnas por defecto: Backlog, Por hacer, En progreso y Hecho. Puedes añadir más o renombrarlas." },
    { type: "tip", content: "Usa emojis descriptivos para identificar proyectos de un vistazo en el sidebar: 📱 para apps, 📖 para estudios, 💼 para trabajo, etc." },
  ],

  kanban: [
    { type: "text", content: "El tablero Kanban es la vista principal de cada proyecto. Muestra tus tareas en columnas que representan etapas, y puedes moverlas arrastrando." },
    { type: "heading", content: "Las columnas por defecto" },
    { type: "grid", items: [
      { icon: "📋", title: "Backlog",      desc: "Ideas y tareas para el futuro que no son urgentes aún" },
      { icon: "✅", title: "Por hacer",    desc: "Tareas priorizadas que tienes que hacer pronto" },
      { icon: "🔄", title: "En progreso",  desc: "En lo que estás trabajando ahora mismo" },
      { icon: "🏁", title: "Hecho",        desc: "Completadas — quédate con esa sensación" },
    ]},
    { type: "heading", content: "Mover tareas" },
    { type: "text", content: "Arrastra cualquier tarjeta y suéltala en otra columna para cambiar su estado. También puedes abrir la tarea y cambiar la columna desde el formulario de edición." },
    { type: "tip", content: "Si tienes muchas tareas, cambia a la Vista de tabla desde la barra superior para ver todo en una sola lista ordenada." },
  ],

  tareas: [
    { type: "text", content: "Las tareas son el núcleo de Protions. Cada una tiene un título, descripción, prioridad, persona asignada y fecha límite." },
    { type: "steps", items: [
      "Pulsa el botón '+' en cualquier columna del tablero Kanban",
      "Escribe el título de la tarea — sé concreto: 'Preparar presentación del martes' es mejor que 'Presentación'",
      "Añade una descripción si la tarea necesita más contexto",
      "Elige la prioridad: Urgente (rojo), Alta (naranja), Media (amarillo) o Baja (verde)",
      "Si trabajas en equipo, asigna la tarea a alguien",
      "Añade una fecha límite para no olvidarte",
      "Pulsa 'Crear tarea'",
    ]},
    { type: "warning", content: "Las tareas con prioridad 'Urgente' aparecen en rojo destacado. Úsala solo para lo que de verdad no puede esperar." },
  ],

  tabla: [
    { type: "text", content: "La vista de tabla muestra todas las tareas del proyecto en formato de lista, con columnas que puedes ordenar. Es perfecta para revisar el estado global de un proyecto." },
    { type: "grid", items: [
      { icon: "↕️", title: "Ordenar",          desc: "Haz clic en el encabezado de cualquier columna para ordenar" },
      { icon: "🏷️", title: "Filtrar prioridad", desc: "Muestra solo las tareas de una prioridad concreta" },
      { icon: "📊", title: "Filtrar estado",    desc: "Ver solo las tareas de una columna determinada" },
      { icon: "🔄", title: "Cambiar vista",     desc: "Alterna entre Kanban y Tabla desde la barra superior" },
    ]},
    { type: "tip", content: "La vista de tabla es ideal para reuniones de equipo: puedes ver de un vistazo qué está en progreso, qué está bloqueado y qué ya se completó." },
  ],

  notas: [
    { type: "text", content: "Los apuntes de Protions son más que un bloc de notas. Tienen categoría, materia, color, etiquetas y opciones de exportación." },
    { type: "steps", items: [
      "Ve a 'Apuntes' en el sidebar",
      "Pulsa el botón 'Nueva nota'",
      "Elige la categoría que mejor describe la nota (Clase, Idea, Resumen...)",
      "Escribe el título y, si aplica, la materia a la que pertenece",
      "Escribe el contenido de la nota en el área de texto",
      "Añade etiquetas escribiendo y pulsando Enter o coma",
      "Elige un color de fondo para reconocerla visualmente",
      "Si es importante, activa el pin para que aparezca siempre arriba",
    ]},
    { type: "tip", content: "Las notas fijadas aparecen en su propia sección 'Fijados' en la parte superior del grid, sin importar cuántas notas tengas." },
  ],

  categorias: [
    { type: "text", content: "Cada apunte pertenece a una categoría que le da contexto rápido. Además puedes añadir etiquetas propias para organizarlos todavía mejor." },
    { type: "grid", items: [
      { icon: "📖", title: "Clase",    desc: "Apuntes tomados en clase o durante una conferencia" },
      { icon: "🙋", title: "Personal", desc: "Reflexiones, metas o pensamientos personales" },
      { icon: "💡", title: "Idea",     desc: "Ideas que no quieres que se te escapen" },
      { icon: "📝", title: "Resumen",  desc: "Síntesis de un tema que estás estudiando" },
      { icon: "✔️", title: "Tarea",    desc: "Entregas, actividades o pendientes con texto" },
      { icon: "📌", title: "Otro",     desc: "Cualquier cosa que no encaje en las anteriores" },
    ]},
    { type: "heading", content: "Etiquetas" },
    { type: "text", content: "Las etiquetas son palabras clave libres que tú defines. Por ejemplo: 'examen', 'urgente', 'segundo parcial'. Escribe la etiqueta y pulsa Enter o coma para añadirla. Puedes añadir tantas como quieras a cada nota." },
    { type: "tip", content: "Usa las mismas etiquetas en notas relacionadas para encontrarlas rápidamente con la búsqueda." },
  ],

  exportar: [
    { type: "text", content: "Puedes exportar cualquier apunte como imagen o documento para compartirlo, imprimirlo o guardarlo fuera de la app." },
    { type: "steps", items: [
      "Busca la nota que quieres exportar en el grid de Apuntes",
      "Pulsa el menú '⋯' que aparece en la esquina superior derecha de la tarjeta",
      "Selecciona 'Exportar'",
      "Se abrirá un panel con una vista previa de la nota",
      "Elige el tema visual: Claro, Oscuro, Papel u Océano",
      "Pulsa 'Descargar PNG' para obtenerla como imagen, o 'Descargar PDF' para un documento A4",
    ]},
    { type: "grid", items: [
      { icon: "☀️", title: "Claro",  desc: "Fondo blanco, ideal para imprimir" },
      { icon: "🌙", title: "Oscuro", desc: "Fondo oscuro, perfecto para compartir en redes" },
      { icon: "📄", title: "Papel",  desc: "Aspecto de hoja de cuaderno con textura" },
      { icon: "🌊", title: "Océano", desc: "Gradiente azul con estilo de marca Protions" },
    ]},
    { type: "tip", content: "El PNG tiene alta resolución — se ve nítido tanto en pantalla como impreso. El PDF viene en formato A4 listo para entregar." },
  ],

  pomodoro: [
    { type: "text", content: "El temporizador Pomodoro de Protions está siempre visible en la esquina inferior derecha de la app, sin importar en qué vista estés. No necesitas salir de lo que estás haciendo para usarlo." },
    { type: "heading", content: "¿Cómo funciona el método Pomodoro?" },
    { type: "text", content: "La idea es simple: trabajas con foco total durante un bloque de tiempo, luego tomas un descanso corto. Repetir esto varias veces al día aumenta tu concentración y evita el agotamiento." },
    { type: "grid", items: [
      { icon: "🍅", title: "25 minutos", desc: "Sesión clásica para tareas cotidianas" },
      { icon: "⚡", title: "45 minutos", desc: "Para trabajo profundo o estudio de temas complejos" },
      { icon: "🔥", title: "90 minutos", desc: "Bloque de máxima concentración para proyectos exigentes" },
    ]},
    { type: "steps", items: [
      "Pulsa el ícono del temporizador en la esquina inferior derecha",
      "Elige el preset que mejor se adapte a tu tarea (25, 45 o 90 min)",
      "Pulsa el botón de play para arrancar",
      "Trabaja sin interrupciones hasta que suene",
      "Cuando acabe, el temporizador cambia automáticamente al tiempo de descanso",
      "Puedes minimizarlo a una pequeña barra para no distraerte mientras trabajas",
    ]},
    { type: "tip", content: "Minimiza el widget con el botón de flecha — se convierte en una pequeña píldora en la esquina que muestra el tiempo restante sin estorbar." },
  ],

  calendario: [
    { type: "text", content: "El calendario de Protions te permite ver tus eventos y tareas en una vista temporal, para que sepas qué te espera cada semana." },
    { type: "heading", content: "¿Qué ves en el calendario?" },
    { type: "text", content: "A la izquierda verás tus tareas de proyectos agrupadas por semana. A la derecha hay un mini-calendario mensual y la lista de próximos eventos que hayas creado." },
    { type: "steps", items: [
      "Ve a 'Calendario' en el sidebar",
      "Para crear un evento, pulsa el botón '+' de la sección de eventos",
      "Escribe el título del evento",
      "Elige la fecha, la hora y un color identificativo",
      "Añade una descripción si quieres recordar más detalles",
      "Pulsa 'Guardar' y el evento aparecerá en la semana correspondiente",
    ]},
    { type: "warning", content: "Los eventos del calendario son independientes de las tareas de proyectos. Los eventos son para compromisos con fecha y hora fija (reuniones, entregas, exámenes)." },
  ],

  horario: [
    { type: "text", content: "El horario semanal es para actividades que se repiten siempre en el mismo horario, como las clases de la semana o bloques de trabajo fijos." },
    { type: "steps", items: [
      "Ve a 'Horario' en el sidebar",
      "Pulsa '+' para añadir un nuevo bloque",
      "Escribe el nombre de la materia o actividad",
      "Selecciona el día de la semana",
      "Elige la hora de inicio y de fin",
      "Opcionalmente añade el aula o lugar y el nombre del profesor o responsable",
      "Elige un color para identificar esa materia de un vistazo",
    ]},
    { type: "tip", content: "Asigna el mismo color a todos los bloques de una misma materia. Así reconoces tu semana al instante sin tener que leer cada bloque." },
  ],

  darkmode: [
    { type: "text", content: "Protions tiene modo oscuro completo — no es solo un fondo negro, toda la interfaz cambia: sidebar, tarjetas, modales, calendario, apuntes y el propio landing." },
    { type: "steps", items: [
      "En el sidebar, baja hasta el icono de ajustes ⚙️ (junto a tu avatar)",
      "Se abrirá el panel de Configuración",
      "En la sección 'Apariencia' elige entre Claro, Oscuro o Sistema",
      "Sistema detecta automáticamente la preferencia de tu dispositivo",
    ]},
    { type: "heading", content: "Toggle rápido" },
    { type: "text", content: "También puedes cambiar de modo oscuro a claro (y viceversa) directamente desde el botón de sol/luna que aparece en la barra superior del landing y en las páginas de Funcionalidades y Documentación." },
    { type: "tip", content: "Si eliges 'Sistema', la app cambiará automáticamente al oscurecer o aclarar la pantalla de tu dispositivo, sin que tengas que hacer nada." },
  ],

  cuenta: [
    { type: "text", content: "Desde el panel de ajustes puedes personalizar tu experiencia en Protions y gestionar tus preferencias." },
    { type: "heading", content: "Acceder a los ajustes" },
    { type: "text", content: "Pulsa el ícono ⚙️ que aparece junto a tu avatar en la parte inferior del sidebar. Si el sidebar está colapsado, el ícono de ajustes sigue visible en el menú de íconos." },
    { type: "heading", content: "¿Qué puedes hacer?" },
    { type: "grid", items: [
      { icon: "🎨", title: "Apariencia",   desc: "Cambia entre modo claro, oscuro o sistema" },
      { icon: "🌊", title: "Tema de color", desc: "El color de acento Ocean personaliza botones y elementos destacados" },
      { icon: "👤", title: "Tu perfil",    desc: "Tu nombre y avatar aparecen en las tareas que se te asignan" },
      { icon: "🔔", title: "Notificaciones", desc: "Próximamente: avisos de fechas límite y menciones" },
    ]},
    { type: "warning", content: "Actualmente Protions funciona con datos locales. Próximamente podrás crear una cuenta para sincronizar todo entre dispositivos." },
  ],

  /* ── Próximamente ── */

  ia: [
    { type: "tip", content: "Esta función está en desarrollo. Aquí te contamos qué podrás hacer cuando esté lista." },
    { type: "text", content: "Protions integrará inteligencia artificial directamente en la app para ayudarte a ser más productivo sin esfuerzo extra. La IA trabajará con tus proyectos, tareas y apuntes para ahorrarte tiempo en las tareas repetitivas." },
    { type: "heading", content: "Generación de tareas" },
    { type: "text", content: "Describe lo que necesitas hacer en lenguaje natural y la IA creará las tareas por ti, con título, descripción y prioridad sugerida. Por ejemplo: escribe 'Preparar la entrega del viernes' y obtendrás varias subtareas listas para organizar en tu tablero." },
    { type: "heading", content: "Resúmenes automáticos" },
    { type: "text", content: "¿Tienes un apunte largo de clase? La IA puede generar un resumen conciso destacando los puntos clave. Ideal para repasar antes de un examen sin releer todo desde cero." },
    { type: "heading", content: "Borradores de notas" },
    { type: "text", content: "Crea borradores de apuntes a partir de un tema o una idea. La IA te dará una estructura inicial que puedes editar y personalizar como quieras." },
    { type: "grid", items: [
      { icon: "✨", title: "Generar tareas", desc: "Describe tu objetivo y obtén tareas listas" },
      { icon: "📋", title: "Resumir apuntes", desc: "Convierte notas largas en resúmenes claros" },
      { icon: "📝", title: "Borradores IA", desc: "Crea notas iniciales a partir de un tema" },
      { icon: "🎯", title: "Sugerir prioridad", desc: "La IA recomienda la urgencia de cada tarea" },
    ]},
    { type: "warning", content: "Las funciones de IA estarán disponibles próximamente. Te avisaremos cuando puedas empezar a usarlas." },
  ],

  chatbots: [
    { type: "tip", content: "Esta función está en desarrollo. Aquí te contamos cómo funcionará." },
    { type: "text", content: "Podrás controlar Protions directamente desde WhatsApp o Telegram, sin necesidad de abrir la app. Un asistente de IA leerá tus mensajes, entenderá lo que necesitas y ejecutará las acciones por ti." },
    { type: "heading", content: "¿Qué podrás hacer?" },
    { type: "text", content: "Envía mensajes como si hablaras con un asistente personal. Puedes consultar tus tareas pendientes, crear nuevas, modificar eventos del calendario o eliminar bloques de horario — todo desde tu chat favorito." },
    { type: "heading", content: "Ejemplos de uso" },
    { type: "grid", items: [
      { icon: "💬", title: "Consultar", desc: "'¿Qué tareas tengo pendientes para hoy?'" },
      { icon: "➕", title: "Crear", desc: "'Agrega una tarea urgente: entregar informe'" },
      { icon: "✏️", title: "Modificar", desc: "'Cambia la reunión del martes a las 4pm'" },
      { icon: "🗑️", title: "Eliminar", desc: "'Elimina el bloque de química del viernes'" },
    ]},
    { type: "heading", content: "Plataformas soportadas" },
    { type: "text", content: "El asistente estará disponible en WhatsApp y Telegram. Solo tendrás que vincular tu cuenta de Protions una vez y ya podrás interactuar desde cualquiera de las dos plataformas." },
    { type: "warning", content: "La integración con WhatsApp y Telegram está en desarrollo. Te notificaremos cuando esté lista para usar." },
  ],
};
