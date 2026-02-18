"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useAnimationControls } from "framer-motion";
import {
  Brain, Play, Pause, RotateCcw, X, Coffee,
  ChevronUp, Timer, Pencil, Check, Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ══════════════════════════════════════════
   Helpers
══════════════════════════════════════════ */
type Phase = "work" | "break";

function clampMinutes(v: number) {
  return Math.max(1, Math.min(180, v));
}

/** Play a short beep via AudioContext (no external file needed) */
function playBeep(phase: Phase) {
  try {
    const ctx = new AudioContext();
    const freqs = phase === "work"
      ? [523, 659, 784]   // C5-E5-G5 ascending → ¡tiempo de descanso!
      : [784, 659, 523];  // G5-E5-C5 descending → ¡a estudiar!

    let time = ctx.currentTime;
    freqs.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.25, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.3);
      time += 0.25;
    });
  } catch {
    // AudioContext not available (SSR / blocked)
  }
}

/** Request browser notification permission and fire a notification */
async function fireNotification(phase: Phase) {
  if (typeof Notification === "undefined") return;
  if (Notification.permission === "denied") return;

  if (Notification.permission !== "granted") {
    const result = await Notification.requestPermission();
    if (result !== "granted") return;
  }

  const isWork = phase === "work";
  new Notification(isWork ? "¡Sesión completada! 🎉" : "¡Descanso terminado! 🚀", {
    body: isWork
      ? "Tomaste un buen tiempo de enfoque. ¡A descansar un poco!"
      : "Listo para otra ronda de estudio. ¡Tú puedes!",
    icon: "/favicon.ico",
    badge: "/favicon.ico",
    tag: "protions-timer",
    requireInteraction: false,
    silent: false,
  });
}

/* ══════════════════════════════════════════
   Sub-components
══════════════════════════════════════════ */

/** SVG ring progress */
function RingProgress({
  progress, phase, size = 140, stroke = 9,
}: { progress: number; phase: Phase; size?: number; stroke?: number }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const dash = circ * (1 - progress);
  const [c1, c2] = phase === "work" ? ["#60a5fa", "#818cf8"] : ["#34d399", "#6ee7b7"];

  return (
    <svg width={size} height={size} className="-rotate-90">
      <defs>
        <linearGradient id="sm-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
        <filter id="sm-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} />
      <circle
        cx={size/2} cy={size/2} r={r}
        fill="none" stroke="url(#sm-ring-grad)" strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circ} strokeDashoffset={dash}
        filter="url(#sm-glow)"
        style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.4,0,0.2,1)" }}
      />
    </svg>
  );
}

/** Bottom progress bar with animated spark */
function ProgressBar({ progress, phase }: { progress: number; phase: Phase }) {
  const [c1, c2] = phase === "work" ? ["#60a5fa", "#818cf8"] : ["#34d399", "#6ee7b7"];
  return (
    <div className="relative h-1 w-full overflow-hidden bg-white/10">
      <motion.div
        className="absolute inset-0"
        style={{ background: `linear-gradient(90deg, ${c1}, ${c2})`, scaleX: progress, transformOrigin: "left center" }}
        animate={{ scaleX: progress }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      />
      <motion.div
        className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full blur-sm"
        style={{ background: phase === "work" ? "#818cf8" : "#6ee7b7", left: `calc(${progress * 100}% - 6px)` }}
        animate={{ left: `calc(${progress * 100}% - 6px)` }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      />
    </div>
  );
}

/** Minimized floating pill */
function MiniPill({
  secondsLeft, phase, running, onExpand, onToggle, totalSeconds,
}: {
  secondsLeft: number; phase: Phase; running: boolean;
  onExpand: () => void; onToggle: () => void; totalSeconds: number;
}) {
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  const progress = 1 - secondsLeft / totalSeconds;
  const pillColor = phase === "work"
    ? "from-blue-500 via-indigo-500 to-violet-500"
    : "from-emerald-400 via-teal-400 to-green-500";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 10 }}
      transition={{ type: "spring", stiffness: 350, damping: 28 }}
      className={cn("flex items-center gap-2 rounded-full px-3 py-1.5 shadow-2xl backdrop-blur-md cursor-pointer", `bg-gradient-to-r ${pillColor}`)}
      style={{ boxShadow: "0 8px 32px -8px rgba(0,0,0,0.4)" }}
      onClick={onExpand}
    >
      {/* Mini ring */}
      <div className="relative flex h-6 w-6 items-center justify-center">
        <svg width="24" height="24" className="-rotate-90">
          <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2.5" />
          <circle cx="12" cy="12" r="9" fill="none" stroke="white" strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 9}
            strokeDashoffset={2 * Math.PI * 9 * (1 - progress)}
            style={{ transition: "stroke-dashoffset 0.8s ease" }}
          />
        </svg>
        {phase === "work"
          ? <Brain className="absolute h-2.5 w-2.5 text-white" />
          : <Coffee className="absolute h-2.5 w-2.5 text-white" />}
      </div>
      <span className="font-mono text-[13px] font-bold text-white tabular-nums">{mm}:{ss}</span>
      <button
        onClick={(e) => { e.stopPropagation(); onToggle(); }}
        className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30"
      >
        {running ? <Pause className="h-2.5 w-2.5" /> : <Play className="h-2.5 w-2.5 translate-x-px" />}
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onExpand(); }}
        className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30"
      >
        <ChevronUp className="h-2.5 w-2.5" />
      </button>
    </motion.div>
  );
}

/** Global toast alert (shown even when widget is minimized/closed) */
function AlertToast({
  phase, onDismiss,
}: { phase: Phase; onDismiss: () => void }) {
  const isWork = phase === "work";

  useEffect(() => {
    const t = setTimeout(onDismiss, 6000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className={cn(
        "fixed bottom-20 right-5 z-[100] flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl md:bottom-24 md:right-6",
        isWork
          ? "bg-gradient-to-r from-indigo-600 to-violet-600"
          : "bg-gradient-to-r from-emerald-500 to-teal-500"
      )}
      style={{ boxShadow: isWork ? "0 16px 40px -8px rgba(99,102,241,0.5)" : "0 16px 40px -8px rgba(16,185,129,0.5)" }}
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 text-lg">
        {isWork ? "✨" : "🚀"}
      </div>
      <div className="flex flex-col">
        <span className="text-[13px] font-bold text-white">
          {isWork ? "¡Sesión completada!" : "¡Descanso terminado!"}
        </span>
        <span className="text-[11px] text-white/70">
          {isWork ? "Es hora de descansar un poco" : "¡Vamos por otra ronda!"}
        </span>
      </div>
      <button
        onClick={onDismiss}
        className="ml-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
      >
        <X className="h-3 w-3" />
      </button>
    </motion.div>
  );
}

/** Inline minute editor (click pencil to edit, enter/blur to confirm) */
function MinuteInput({
  label, value, onChange, disabled,
}: { label: string; value: number; onChange: (v: number) => void; disabled?: boolean }) {
  const [editing, setEditing] = useState(false);
  const [raw, setRaw] = useState(String(value));
  const inputRef = useRef<HTMLInputElement>(null);

  function commit() {
    const parsed = parseInt(raw, 10);
    onChange(isNaN(parsed) ? value : clampMinutes(parsed));
    setEditing(false);
  }

  function startEdit() {
    if (disabled) return;
    setRaw(String(value));
    setEditing(true);
    setTimeout(() => { inputRef.current?.select(); }, 10);
  }

  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="text-[9px] font-semibold uppercase tracking-widest text-white/30">{label}</span>
      <div className="flex items-center gap-1">
        {editing ? (
          <input
            ref={inputRef}
            type="number"
            min={1}
            max={180}
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") setEditing(false); }}
            className="w-12 rounded-lg bg-white/15 px-1.5 py-0.5 text-center font-mono text-[15px] font-bold text-white outline-none ring-1 ring-white/30"
            autoFocus
          />
        ) : (
          <span className="font-mono text-[15px] font-bold text-white/80 tabular-nums w-12 text-center">
            {value}m
          </span>
        )}
        {!disabled && (
          editing ? (
            <button onClick={commit} className="text-emerald-400 hover:text-emerald-300">
              <Check className="h-3 w-3" />
            </button>
          ) : (
            <button onClick={startEdit} className="text-white/25 hover:text-white/60">
              <Pencil className="h-2.5 w-2.5" />
            </button>
          )
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   Main StudyMode
══════════════════════════════════════════ */
export function StudyMode() {
  const [open, setOpen] = useState(false);
  const [mini, setMini] = useState(false);

  // Custom durations (minutes)
  const [workMin, setWorkMin] = useState(25);
  const [breakMin, setBreakMin] = useState(5);

  const [phase, setPhase] = useState<Phase>("work");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);
  const [justFinished, setJustFinished] = useState(false);

  // Alert toast (global, visible even minimized)
  const [toast, setToast] = useState<Phase | null>(null);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const bellRef = useRef<boolean>(false);
  const controls = useAnimationControls();

  const totalSeconds = phase === "work" ? workMin * 60 : breakMin * 60;
  const progress = totalSeconds > 0 ? 1 - secondsLeft / totalSeconds : 0;
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  /* ── Tick ── */
  const tick = useCallback(() => {
    setSecondsLeft((s) => {
      if (s <= 1) { bellRef.current = true; return 0; }
      return s - 1;
    });
  }, []);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(tick, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, tick]);

  /* ── On finish ── */
  useEffect(() => {
    if (!bellRef.current || secondsLeft !== 0) return;
    bellRef.current = false;

    setRunning(false);
    setJustFinished(true);

    // Sound
    playBeep(phase);

    // Browser notification (works in any tab/view)
    fireNotification(phase);

    // In-app toast
    setToast(phase);

    // Pulse animation
    controls.start({ scale: [1, 1.06, 1], transition: { duration: 0.5, ease: "easeInOut" } });

    // Auto-switch phase after 2s
    const nextPhase: Phase = phase === "work" ? "break" : "work";
    if (phase === "work") setSessionCount((c) => c + 1);

    const t = setTimeout(() => {
      setPhase(nextPhase);
      setSecondsLeft(nextPhase === "work" ? workMin * 60 : breakMin * 60);
      setJustFinished(false);
    }, 2000);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  /* ── Handlers ── */
  function handleToggle() {
    if (justFinished) return;
    // Request notification permission on first play
    if (!running && typeof Notification !== "undefined" && Notification.permission === "default") {
      Notification.requestPermission();
    }
    setRunning((r) => !r);
  }

  function handleReset() {
    setRunning(false);
    setPhase("work");
    setSecondsLeft(workMin * 60);
    setJustFinished(false);
  }

  function handleSetWorkMin(v: number) {
    const clamped = clampMinutes(v);
    setWorkMin(clamped);
    if (phase === "work" && !running) setSecondsLeft(clamped * 60);
  }

  function handleSetBreakMin(v: number) {
    const clamped = clampMinutes(v);
    setBreakMin(clamped);
    if (phase === "break" && !running) setSecondsLeft(clamped * 60);
  }

  function handleSwitchPhase() {
    const next: Phase = phase === "work" ? "break" : "work";
    setRunning(false);
    setPhase(next);
    setSecondsLeft(next === "work" ? workMin * 60 : breakMin * 60);
  }

  function handleOpen() { setOpen(true); setMini(false); }
  function handleMinimize() { setOpen(false); setMini(true); }
  function handleClose() {
    setOpen(false); setMini(false);
    setRunning(false);
    setPhase("work"); setSecondsLeft(workMin * 60); setJustFinished(false);
  }

  const phaseLabel = phase === "work" ? "Modo estudio" : "Descanso";
  const phaseEmoji = phase === "work" ? "🧠" : "☕";
  const bgGradient = phase === "work"
    ? "from-[#0f172a] via-[#1e1b4b] to-[#1a1a3e]"
    : "from-[#0f2017] via-[#064e3b] to-[#0a1a12]";
  const accentGlow = phase === "work" ? "rgba(99,102,241,0.3)" : "rgba(52,211,153,0.3)";

  return (
    <>
      {/* ── Global toast alert (always visible) ── */}
      <AnimatePresence>
        {toast !== null && (
          <AlertToast phase={toast} onDismiss={() => setToast(null)} />
        )}
      </AnimatePresence>

      {/* ── Trigger button ── */}
      <AnimatePresence>
        {!open && !mini && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={handleOpen}
            className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2.5 text-[13px] font-semibold text-white shadow-2xl transition-all hover:scale-105 md:bottom-6 md:right-6"
            style={{ boxShadow: "0 8px 32px -8px rgba(0,0,0,0.4)" }}
          >
            <Timer className="h-4 w-4 text-blue-400" />
            Modo estudio
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Mini pill ── */}
      <AnimatePresence>
        {mini && (
          <div className="fixed bottom-5 right-5 z-40 md:bottom-6 md:right-6">
            <MiniPill
              secondsLeft={secondsLeft} phase={phase} running={running}
              onExpand={handleOpen} onToggle={handleToggle} totalSeconds={totalSeconds}
            />
          </div>
        )}
      </AnimatePresence>

      {/* ── Full widget ── */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/10 backdrop-blur-[2px]"
              onClick={handleMinimize}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 24 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className={cn(
                "fixed bottom-5 right-5 z-50 w-[308px] overflow-hidden rounded-3xl shadow-2xl md:bottom-6 md:right-6",
                `bg-gradient-to-br ${bgGradient}`
              )}
              style={{ boxShadow: `0 24px 60px -12px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.1)` }}
            >
              {/* Glow orbs */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl transition-colors duration-1000" style={{ backgroundColor: accentGlow }} />
              <div className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full blur-3xl transition-colors duration-1000" style={{ backgroundColor: accentGlow, opacity: 0.6 }} />

              {/* ── Header ── */}
              <div className="relative flex items-center justify-between px-5 pt-4 pb-0">
                <div className="flex items-center gap-2">
                  <span className="text-base">{phaseEmoji}</span>
                  <span className="text-[13px] font-semibold text-white/80">{phaseLabel}</span>
                  {sessionCount > 0 && (
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-white/60">×{sessionCount}</span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={handleMinimize} className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white/60 hover:bg-white/20 hover:text-white" title="Minimizar">
                    <ChevronUp className="h-3 w-3 rotate-180" />
                  </button>
                  <button onClick={handleClose} className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white/60 hover:bg-white/20 hover:text-white" title="Cerrar">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {/* ── Ring + timer ── */}
              <div className="relative flex flex-col items-center pt-4 pb-3">
                <motion.div animate={controls} className="relative">
                  <RingProgress progress={progress} phase={phase} size={140} stroke={9} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <AnimatePresence mode="wait">
                      {justFinished ? (
                        <motion.span
                          key="done"
                          initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}
                          className="text-3xl"
                        >
                          {phase === "work" ? "✨" : "🚀"}
                        </motion.span>
                      ) : (
                        <motion.div key="timer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
                          <span className="font-mono text-[32px] font-bold tabular-nums leading-none text-white">{mm}:{ss}</span>
                          <span className="mt-0.5 text-[10px] font-medium text-white/40">{phase === "work" ? "enfoque" : "descanso"}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>

              {/* ── Custom time editor ── */}
              <div className="relative mx-4 mb-3 flex items-center justify-center gap-4 rounded-2xl bg-white/6 px-4 py-2.5">
                <MinuteInput
                  label="Estudio"
                  value={workMin}
                  onChange={handleSetWorkMin}
                  disabled={running}
                />
                <div className="h-8 w-px bg-white/10" />
                <MinuteInput
                  label="Descanso"
                  value={breakMin}
                  onChange={handleSetBreakMin}
                  disabled={running}
                />
                {running && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-2xl">
                    <span className="text-[10px] text-white/20">Pausa para editar</span>
                  </div>
                )}
              </div>

              {/* ── Controls ── */}
              <div className="relative flex items-center justify-center gap-3 pb-4">
                <button
                  onClick={handleReset}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/60 hover:bg-white/20 hover:text-white"
                  title="Reiniciar"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                <motion.button
                  whileTap={{ scale: 0.92 }}
                  onClick={handleToggle}
                  disabled={justFinished}
                  className={cn(
                    "flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition-all disabled:opacity-50",
                    phase === "work"
                      ? "bg-gradient-to-br from-blue-400 to-indigo-500 hover:from-blue-300 hover:to-indigo-400"
                      : "bg-gradient-to-br from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400"
                  )}
                  style={{ boxShadow: phase === "work" ? "0 6px 24px -4px rgba(99,102,241,0.5)" : "0 6px 24px -4px rgba(52,211,153,0.5)" }}
                >
                  {running ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 translate-x-0.5" />}
                </motion.button>

                <button
                  onClick={handleSwitchPhase}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/60 hover:bg-white/20 hover:text-white"
                  title={phase === "work" ? "Ir a descanso" : "Volver a estudio"}
                >
                  {phase === "work" ? <Coffee className="h-4 w-4" /> : <Brain className="h-4 w-4" />}
                </button>
              </div>

              {/* ── Notification hint ── */}
              <div className="relative flex items-center justify-center gap-1.5 pb-3">
                <Bell className="h-2.5 w-2.5 text-white/20" />
                <span className="text-[10px] text-white/20">
                  Recibirás una alerta al terminar
                </span>
              </div>

              {/* ── Progress bar ── */}
              <ProgressBar progress={progress} phase={phase} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
