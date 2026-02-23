"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { useUser } from "@/components/theme/user-provider";
import { cn } from "@/lib/utils";

export function AuthModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const { login } = useUser();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    login();
    handleClose();
    router.push("/app");
  }

  function handleClose() {
    setEmail("");
    setPassword("");
    setName("");
    setShowPassword(false);
    setRememberMe(false);
    setAcceptTerms(false);
    onClose();
  }

  function switchTab(tab: "login" | "register") {
    setActiveTab(tab);
    setEmail("");
    setPassword("");
    setName("");
    setShowPassword(false);
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "absolute inset-0 backdrop-blur-md",
              dark ? "bg-black/60" : "bg-black/30"
            )}
            onClick={handleClose}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className={cn(
              "relative z-10 w-full max-w-[420px] overflow-hidden rounded-3xl border",
              dark
                ? "border-white/10 bg-[#161820]"
                : "border-gray-200/80 bg-white"
            )}
            style={{
              boxShadow: dark
                ? `0 25px 60px -12px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05), 0 0 80px -20px ${t.primary}15`
                : `0 25px 60px -12px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.03)`,
            }}
          >
            {/* ── Top accent gradient ── */}
            <div
              className="h-1.5 w-full"
              style={{
                background: `linear-gradient(90deg, ${t.primary}, ${t.primary}99, ${t.primary}55)`,
              }}
            />

            {/* ── Logo + title area ── */}
            <div className="flex flex-col items-center px-8 pt-7 pb-1">
              {/* Logo icon */}
              <div
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg"
                style={{
                  backgroundColor: t.primary,
                  boxShadow: `0 8px 24px -6px ${t.primary}50`,
                }}
              >
                <LayoutDashboard className="h-6 w-6 text-white" />
              </div>

              <h2
                className={cn(
                  "text-xl font-bold tracking-tight",
                  dark ? "text-white" : "text-gray-900"
                )}
              >
                {activeTab === "login"
                  ? "Bienvenido de vuelta"
                  : "Crea tu cuenta"}
              </h2>
              <p
                className={cn(
                  "mt-1.5 text-sm",
                  dark ? "text-white/40" : "text-gray-500"
                )}
              >
                {activeTab === "login"
                  ? "Inicia sesión para continuar en Protions"
                  : "Regístrate gratis y empieza a organizar"}
              </p>
            </div>

            {/* Close button (absolute) */}
            <button
              onClick={handleClose}
              className={cn(
                "absolute right-4 top-6 flex h-8 w-8 items-center justify-center rounded-full transition-all",
                dark
                  ? "text-white/30 hover:bg-white/8 hover:text-white/60"
                  : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              )}
            >
              <X className="h-4 w-4" />
            </button>

            {/* ── Tab switcher ── */}
            <div className="mx-8 mt-5">
              <div
                className={cn(
                  "relative flex rounded-xl p-1",
                  dark ? "bg-white/5" : "bg-gray-100/80"
                )}
              >
                {/* Sliding pill background */}
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-lg shadow-sm"
                  style={{
                    backgroundColor: t.primary,
                    left: activeTab === "login" ? 4 : "calc(50% + 0px)",
                    boxShadow: `0 4px 14px -3px ${t.primary}50`,
                  }}
                />
                <button
                  type="button"
                  onClick={() => switchTab("login")}
                  className={cn(
                    "relative z-10 flex-1 rounded-lg py-2 text-[13px] font-semibold transition-colors",
                    activeTab === "login"
                      ? "text-white"
                      : dark
                        ? "text-white/45 hover:text-white/65"
                        : "text-gray-500 hover:text-gray-700"
                  )}
                >
                  Iniciar sesión
                </button>
                <button
                  type="button"
                  onClick={() => switchTab("register")}
                  className={cn(
                    "relative z-10 flex-1 rounded-lg py-2 text-[13px] font-semibold transition-colors",
                    activeTab === "register"
                      ? "text-white"
                      : dark
                        ? "text-white/45 hover:text-white/65"
                        : "text-gray-500 hover:text-gray-700"
                  )}
                >
                  Crear cuenta
                </button>
              </div>
            </div>

            {/* ── Social buttons (top) ── */}
            <div className="mx-8 mt-5 flex gap-3">
              <button
                type="button"
                className={cn(
                  "flex flex-1 items-center justify-center gap-2.5 rounded-xl border py-2.5 text-[13px] font-medium transition-all",
                  dark
                    ? "border-white/8 bg-white/4 text-white/70 hover:bg-white/8 hover:border-white/15"
                    : "border-gray-200 bg-gray-50/50 text-gray-700 hover:bg-gray-100 hover:border-gray-300"
                )}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Google
              </button>
              <button
                type="button"
                className={cn(
                  "flex flex-1 items-center justify-center gap-2.5 rounded-xl border py-2.5 text-[13px] font-medium transition-all",
                  dark
                    ? "border-white/8 bg-white/4 text-white/70 hover:bg-white/8 hover:border-white/15"
                    : "border-gray-200 bg-gray-50/50 text-gray-700 hover:bg-gray-100 hover:border-gray-300"
                )}
              >
                <svg
                  className={cn(
                    "h-4 w-4",
                    dark ? "fill-white/70" : "fill-gray-800"
                  )}
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </button>
            </div>

            {/* ── Divider ── */}
            <div className="mx-8 my-4 flex items-center gap-3">
              <div
                className={cn(
                  "h-px flex-1",
                  dark ? "bg-white/8" : "bg-gray-200"
                )}
              />
              <span
                className={cn(
                  "text-[11px] font-medium",
                  dark ? "text-white/25" : "text-gray-400"
                )}
              >
                o con tu correo
              </span>
              <div
                className={cn(
                  "h-px flex-1",
                  dark ? "bg-white/8" : "bg-gray-200"
                )}
              />
            </div>

            {/* ── Form ── */}
            <form onSubmit={handleSubmit} className="px-8 pb-8">
              {/* Name (register only) */}
              <AnimatePresence mode="wait">
                {activeTab === "register" && (
                  <motion.div
                    key="name-field"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.15 }}
                    className="mb-3 overflow-hidden"
                  >
                    <label
                      className={cn(
                        "mb-1.5 block text-[13px] font-medium",
                        dark ? "text-white/60" : "text-gray-700"
                      )}
                    >
                      Nombre completo
                    </label>
                    <div
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl border px-3.5 py-3 transition-all focus-within:ring-2",
                        dark
                          ? "border-white/10 bg-white/4 focus-within:border-white/20 focus-within:ring-white/5"
                          : "border-gray-200 bg-gray-50/50 focus-within:border-gray-300 focus-within:ring-gray-100 focus-within:bg-white"
                      )}
                    >
                      <User
                        className={cn(
                          "h-[18px] w-[18px] shrink-0",
                          dark ? "text-white/25" : "text-gray-400"
                        )}
                      />
                      <input
                        type="text"
                        placeholder="María Castillo"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={cn(
                          "flex-1 bg-transparent text-sm outline-none",
                          dark
                            ? "text-white/90 placeholder:text-white/20"
                            : "text-gray-900 placeholder:text-gray-400"
                        )}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email */}
              <div className="mb-3">
                <label
                  className={cn(
                    "mb-1.5 block text-[13px] font-medium",
                    dark ? "text-white/60" : "text-gray-700"
                  )}
                >
                  Correo electrónico
                </label>
                <div
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl border px-3.5 py-3 transition-all focus-within:ring-2",
                    dark
                      ? "border-white/10 bg-white/4 focus-within:border-white/20 focus-within:ring-white/5"
                      : "border-gray-200 bg-gray-50/50 focus-within:border-gray-300 focus-within:ring-gray-100 focus-within:bg-white"
                  )}
                >
                  <Mail
                    className={cn(
                      "h-[18px] w-[18px] shrink-0",
                      dark ? "text-white/25" : "text-gray-400"
                    )}
                  />
                  <input
                    type="email"
                    placeholder="tu@correo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={cn(
                      "flex-1 bg-transparent text-sm outline-none",
                      dark
                        ? "text-white/90 placeholder:text-white/20"
                        : "text-gray-900 placeholder:text-gray-400"
                    )}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="mb-4">
                <label
                  className={cn(
                    "mb-1.5 block text-[13px] font-medium",
                    dark ? "text-white/60" : "text-gray-700"
                  )}
                >
                  Contraseña
                </label>
                <div
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl border px-3.5 py-3 transition-all focus-within:ring-2",
                    dark
                      ? "border-white/10 bg-white/4 focus-within:border-white/20 focus-within:ring-white/5"
                      : "border-gray-200 bg-gray-50/50 focus-within:border-gray-300 focus-within:ring-gray-100 focus-within:bg-white"
                  )}
                >
                  <Lock
                    className={cn(
                      "h-[18px] w-[18px] shrink-0",
                      dark ? "text-white/25" : "text-gray-400"
                    )}
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={cn(
                      "flex-1 bg-transparent text-sm outline-none",
                      dark
                        ? "text-white/90 placeholder:text-white/20"
                        : "text-gray-900 placeholder:text-gray-400"
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={cn(
                      "shrink-0 rounded-md p-0.5 transition-colors",
                      dark
                        ? "text-white/25 hover:text-white/50"
                        : "text-gray-400 hover:text-gray-600"
                    )}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Extras */}
              {activeTab === "login" ? (
                <div className="mb-5 flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-3.5 w-3.5 rounded"
                      style={{ accentColor: t.primary }}
                    />
                    <span
                      className={cn(
                        "text-[13px]",
                        dark ? "text-white/50" : "text-gray-500"
                      )}
                    >
                      Recordarme
                    </span>
                  </label>
                  <button
                    type="button"
                    className="text-[13px] font-medium transition-colors hover:underline"
                    style={{ color: t.primary }}
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>
              ) : (
                <div className="mb-5">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="mt-0.5 h-3.5 w-3.5 rounded"
                      style={{ accentColor: t.primary }}
                    />
                    <span
                      className={cn(
                        "text-[13px] leading-relaxed",
                        dark ? "text-white/50" : "text-gray-500"
                      )}
                    >
                      Acepto los{" "}
                      <Link
                        href="/privacidad"
                        className="font-medium hover:underline"
                        style={{ color: t.primary }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        términos de servicio
                      </Link>{" "}
                      y la{" "}
                      <Link
                        href="/privacidad"
                        className="font-medium hover:underline"
                        style={{ color: t.primary }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        política de privacidad
                      </Link>
                    </span>
                  </label>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl"
                style={{
                  backgroundColor: t.primary,
                  boxShadow: `0 8px 24px -6px ${t.primary}50`,
                }}
              >
                {activeTab === "login" ? "Iniciar sesión" : "Crear cuenta"}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              {/* Bottom text */}
              <p
                className={cn(
                  "mt-4 text-center text-[12px]",
                  dark ? "text-white/25" : "text-gray-400"
                )}
              >
                {activeTab === "login" ? (
                  <>
                    ¿No tienes cuenta?{" "}
                    <button
                      type="button"
                      onClick={() => switchTab("register")}
                      className="font-semibold hover:underline"
                      style={{ color: t.primary }}
                    >
                      Regístrate gratis
                    </button>
                  </>
                ) : (
                  <>
                    ¿Ya tienes cuenta?{" "}
                    <button
                      type="button"
                      onClick={() => switchTab("login")}
                      className="font-semibold hover:underline"
                      style={{ color: t.primary }}
                    >
                      Inicia sesión
                    </button>
                  </>
                )}
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
