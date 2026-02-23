"use client";

import { useState } from "react";
import {
  Shield,
  Database,
  Eye,
  HardDrive,
  Lock,
  Scale,
  Cookie,
  UserX,
  RefreshCw,
  Mail,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme, MarketingThemeProvider } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { AuthModal } from "@/components/auth/auth-modal";
import { MarketingHeader } from "@/components/shared/marketing-header";

/* ─── Secciones de la política ─── */

const sections = [
  {
    icon: Shield,
    title: "Responsable del tratamiento",
    content:
      "La plataforma Protions es operada por Protions by Tecnolutions. Para cualquier consulta relacionada con la privacidad de tus datos, puedes contactarnos en hola@protions.app.",
  },
  {
    icon: Database,
    title: "Información que recopilamos",
    content:
      "Cuando utilizas Protions, la información que generas incluye: datos de tu cuenta (nombre, correo electrónico), contenido que creas dentro de la app (proyectos, tareas, apuntes, eventos, bloques de horario) y datos de uso general como preferencias de tema y configuración de la interfaz.",
  },
  {
    icon: Eye,
    title: "Cómo usamos tu información",
    content:
      "Utilizamos tu información exclusivamente para operar y mejorar el servicio: permitir que accedas a tus proyectos y datos, personalizar tu experiencia (tema, modo oscuro, configuración), mejorar la funcionalidad de la plataforma y, si lo autorizas, enviarte comunicaciones sobre actualizaciones o nuevas funciones.",
  },
  {
    icon: HardDrive,
    title: "Almacenamiento de datos",
    content:
      "Actualmente, Protions almacena tus datos de forma local en tu navegador (localStorage). Esto significa que tu información no se transmite a servidores externos y permanece en tu dispositivo. Cuando implementemos sincronización en la nube, actualizaremos esta política para reflejar dónde y cómo se almacenarán tus datos de forma remota.",
  },
  {
    icon: Lock,
    title: "Seguridad",
    content:
      "Nos comprometemos a proteger tu información. La conexión a Protions se realiza mediante HTTPS para garantizar que los datos en tránsito estén cifrados. Al almacenarse localmente, tus datos están sujetos a las medidas de seguridad de tu propio dispositivo y navegador. A medida que el servicio evolucione, implementaremos medidas adicionales como cifrado en reposo y autenticación segura.",
  },
  {
    icon: Scale,
    title: "Tus derechos",
    content:
      "De acuerdo con la normativa vigente de protección de datos, tienes derecho a: acceder a tus datos personales, rectificar información incorrecta, solicitar la eliminación de tus datos, limitar el tratamiento de tu información, solicitar la portabilidad de tus datos y oponerte al tratamiento en determinadas circunstancias. Para ejercer cualquiera de estos derechos, escríbenos a hola@protions.app.",
  },
  {
    icon: Cookie,
    title: "Cookies y tecnologías similares",
    content:
      "Protions utiliza únicamente cookies técnicas necesarias para el funcionamiento de la app, como el almacenamiento de tu preferencia de modo oscuro y la configuración de tema. No utilizamos cookies de seguimiento, publicidad ni analytics de terceros. No compartimos datos con redes publicitarias.",
  },
  {
    icon: UserX,
    title: "Menores de edad",
    content:
      "Protions no está dirigida a menores de 16 años. No recopilamos intencionalmente información personal de menores de esta edad. Si eres padre o tutor y crees que tu hijo nos ha proporcionado información personal, contacta con nosotros en hola@protions.app para que podamos tomar las medidas necesarias.",
  },
  {
    icon: RefreshCw,
    title: "Cambios en esta política",
    content:
      "Podemos actualizar esta política de privacidad periódicamente para reflejar cambios en nuestras prácticas o en la legislación aplicable. Cuando realicemos cambios significativos, te notificaremos a través de la plataforma o por correo electrónico. Te recomendamos revisar esta página de forma regular.",
  },
  {
    icon: Mail,
    title: "Contacto",
    content:
      "Si tienes preguntas sobre esta política de privacidad, sobre cómo tratamos tus datos o deseas ejercer alguno de tus derechos, puedes escribirnos a hola@protions.app. Responderemos a tu solicitud en un plazo máximo de 30 días.",
  },
];

/* ─── Page ─── */

export default function PrivacidadPage() {
  const { dark } = useDarkMode();
  const t = useTheme();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const openAuth = () => setAuthModalOpen(true);

  return (
    <MarketingThemeProvider>
    <main
      className={cn(
        "min-h-screen",
        dark ? "bg-[#0e0f13] text-white" : "bg-white text-gray-900"
      )}
    >
      <MarketingHeader
        onOpenAuth={openAuth}
        pageTitle="Privacidad"
        ctaLabel="Abrir app"
      />

      {/* Hero */}
      <section
        className={cn(
          "relative px-6 py-16 md:py-20",
          dark ? "bg-[#0e0f13]" : "bg-white"
        )}
      >
        {dark && (
          <div
            className="pointer-events-none absolute inset-0 opacity-10"
            style={{
              background: `radial-gradient(ellipse 60% 35% at 50% 0%, ${t.primary}50, transparent)`,
            }}
          />
        )}
        <div className="relative mx-auto max-w-3xl text-center">
          <div
            className={cn(
              "mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest",
              dark
                ? "border-white/10 bg-white/5 text-white/50"
                : "border-gray-200 bg-gray-50 text-gray-500"
            )}
          >
            <Shield className="h-3 w-3" />
            Privacidad
          </div>
          <h1
            className={cn(
              "text-4xl font-bold tracking-tight md:text-5xl",
              dark ? "text-white" : "text-gray-900"
            )}
          >
            Política de Privacidad
          </h1>
          <p
            className={cn(
              "mx-auto mt-5 max-w-xl text-base leading-relaxed md:text-lg",
              dark ? "text-white/50" : "text-gray-500"
            )}
          >
            Tu privacidad es importante para nosotros. Aquí te explicamos de
            forma clara y transparente cómo tratamos tu información.
          </p>
          <p
            className={cn(
              "mt-4 text-sm",
              dark ? "text-white/25" : "text-gray-400"
            )}
          >
            Última actualización: 23 de febrero de 2026
          </p>
        </div>
      </section>

      {/* Secciones */}
      <section
        className={cn(
          "px-6 py-12 md:py-16",
          dark ? "bg-[#0e0f13]" : "bg-[#fafafa]"
        )}
      >
        <div className="mx-auto max-w-3xl space-y-5">
          {sections.map((section, i) => {
            const Icon = section.icon;
            return (
              <div
                key={i}
                className={cn(
                  "rounded-2xl border p-6 transition-all md:p-8",
                  dark
                    ? "border-white/8 bg-[#161820]"
                    : "border-gray-200/70 bg-white"
                )}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: `${t.primary}15`,
                    }}
                  >
                    <Icon
                      className="h-4 w-4"
                      style={{ color: t.primary }}
                    />
                  </div>
                  <h2
                    className={cn(
                      "text-lg font-bold",
                      dark ? "text-white" : "text-gray-900"
                    )}
                  >
                    {section.title}
                  </h2>
                </div>
                <p
                  className={cn(
                    "text-[15px] leading-relaxed",
                    dark ? "text-white/55" : "text-gray-600"
                  )}
                >
                  {section.content}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer de contacto */}
      <section
        className={cn("px-6 py-14 md:py-18", dark ? "bg-[#0a0b0f]" : "bg-white")}
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className={cn(
              "text-2xl font-bold tracking-tight md:text-3xl",
              dark ? "text-white" : "text-gray-900"
            )}
          >
            ¿Tienes alguna duda?
          </h2>
          <p
            className={cn(
              "mt-3 text-base",
              dark ? "text-white/50" : "text-gray-500"
            )}
          >
            Si tienes preguntas sobre nuestra política de privacidad o sobre
            cómo tratamos tus datos, no dudes en escribirnos.
          </p>
          <a
            href="mailto:hola@protions.app"
            className="mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all hover:opacity-90"
            style={{
              backgroundColor: t.primary,
              boxShadow: `0 8px 24px -4px ${t.primary}40`,
            }}
          >
            <Mail className="h-4 w-4" />
            hola@protions.app
          </a>
        </div>
      </section>

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />
    </main>
    </MarketingThemeProvider>
  );
}
