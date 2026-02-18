"use client";

import { useRef, useState } from "react";
import { X, Download, Image, FileText, Check, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Note, NoteCategory } from "@/lib/sample-data";
import { NOTE_CATEGORIES } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

/* ── Palette: 4 aesthetic themes for the export card ── */
const EXPORT_THEMES = [
  {
    id: "light",
    label: "Claro",
    bg: "linear-gradient(135deg, #ffffff 0%, #f8f7ff 100%)",
    cardBg: "#ffffff",
    accent: "#8b5cf6",
    text: "#1a1a2e",
    subtext: "#6b7280",
    tag: "#f3f0ff",
    tagText: "#7c3aed",
    border: "rgba(139,92,246,0.15)",
    dot: "#8b5cf6",
  },
  {
    id: "dark",
    label: "Oscuro",
    bg: "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)",
    cardBg: "#16162a",
    accent: "#a78bfa",
    text: "#f1f0ff",
    subtext: "#9ca3af",
    tag: "rgba(167,139,250,0.15)",
    tagText: "#c4b5fd",
    border: "rgba(167,139,250,0.2)",
    dot: "#a78bfa",
  },
  {
    id: "paper",
    label: "Papel",
    bg: "linear-gradient(135deg, #fdf6e3 0%, #fae8c8 100%)",
    cardBg: "#fffef7",
    accent: "#b45309",
    text: "#1c1917",
    subtext: "#78716c",
    tag: "#fef3c7",
    tagText: "#92400e",
    border: "rgba(180,83,9,0.15)",
    dot: "#d97706",
  },
  {
    id: "ocean",
    label: "Océano",
    bg: "linear-gradient(135deg, #0c1a2e 0%, #0f2d4a 100%)",
    cardBg: "#0d2137",
    accent: "#38bdf8",
    text: "#e0f2fe",
    subtext: "#94a3b8",
    tag: "rgba(56,189,248,0.12)",
    tagText: "#7dd3fc",
    border: "rgba(56,189,248,0.2)",
    dot: "#38bdf8",
  },
];

/* ── Render markdown-lite: **bold** and newlines ── */
function renderContent(content: string, color: string) {
  const lines = content.split("\n");
  return lines.map((line, li) => {
    const parts = line.split(/\*\*(.*?)\*\*/g);
    return (
      <span key={li} style={{ display: "block", marginBottom: li < lines.length - 1 ? "2px" : 0 }}>
        {parts.map((part, pi) =>
          pi % 2 === 1 ? (
            <strong key={pi} style={{ color, fontWeight: 700 }}>
              {part}
            </strong>
          ) : (
            part
          )
        )}
        {li < lines.length - 1 && !line && <br />}
      </span>
    );
  });
}

/* ── The actual export card (rendered offscreen, then captured) ── */
function ExportCard({
  note,
  theme,
  cardRef,
}: {
  note: Note;
  theme: (typeof EXPORT_THEMES)[0];
  cardRef: React.RefObject<HTMLDivElement | null>;
}) {
  const catConfig = NOTE_CATEGORIES[note.category];
  const dateStr = new Date(note.updatedAt + "T00:00:00").toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      ref={cardRef}
      style={{
        width: "640px",
        background: theme.bg,
        padding: "48px",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
        boxSizing: "border-box",
      }}
    >
      {/* Card */}
      <div
        style={{
          background: theme.cardBg,
          borderRadius: "24px",
          border: `1.5px solid ${theme.border}`,
          overflow: "hidden",
          boxShadow: `0 20px 60px -10px rgba(0,0,0,0.25)`,
        }}
      >
        {/* Top accent bar */}
        <div
          style={{
            height: "4px",
            background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent}88)`,
          }}
        />

        <div style={{ padding: "32px" }}>
          {/* Header row */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              marginBottom: "20px",
              gap: "12px",
            }}
          >
            {/* Category + subject */}
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: theme.tag,
                  color: theme.tagText,
                  borderRadius: "999px",
                  padding: "4px 12px",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                  marginBottom: "10px",
                }}
              >
                <span>{catConfig.emoji}</span>
                <span>{catConfig.label}</span>
              </div>
              {note.subject && (
                <div
                  style={{
                    fontSize: "11px",
                    color: theme.subtext,
                    fontWeight: 500,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  {note.subject}
                </div>
              )}
            </div>

            {/* Dots decoration */}
            <div style={{ display: "flex", gap: "6px", paddingTop: "4px" }}>
              {[0.9, 0.55, 0.3].map((op, i) => (
                <div
                  key={i}
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: theme.dot,
                    opacity: op,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Title */}
          <h1
            style={{
              fontSize: "22px",
              fontWeight: 800,
              color: theme.text,
              lineHeight: 1.25,
              letterSpacing: "-0.02em",
              marginBottom: "16px",
              margin: "0 0 16px 0",
            }}
          >
            {note.title}
          </h1>

          {/* Divider */}
          <div
            style={{
              height: "1px",
              background: theme.border,
              marginBottom: "20px",
            }}
          />

          {/* Content */}
          <div
            style={{
              fontSize: "13.5px",
              color: theme.subtext,
              lineHeight: 1.75,
              whiteSpace: "pre-wrap",
            }}
          >
            {renderContent(note.content, theme.accent)}
          </div>

          {/* Tags */}
          {note.tags.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "6px",
                marginTop: "24px",
              }}
            >
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: theme.tag,
                    color: theme.tagText,
                    borderRadius: "999px",
                    padding: "3px 10px",
                    fontSize: "11px",
                    fontWeight: 500,
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Footer */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "28px",
              paddingTop: "16px",
              borderTop: `1px solid ${theme.border}`,
            }}
          >
            <span style={{ fontSize: "11px", color: theme.subtext }}>
              Actualizado · {dateStr}
            </span>
            {/* Branding */}
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                color: theme.accent,
                letterSpacing: "0.04em",
                opacity: 0.7,
              }}
            >
              Protions
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   NoteExportModal
══════════════════════════════════════════ */
export function NoteExportModal({
  note,
  onClose,
}: {
  note: Note;
  onClose: () => void;
}) {
  const [selectedTheme, setSelectedTheme] = useState(EXPORT_THEMES[0]);
  const [loading, setLoading] = useState<"png" | "pdf" | null>(null);
  const [done, setDone] = useState<"png" | "pdf" | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  async function exportPNG() {
    if (!cardRef.current || loading) return;
    setLoading("png");
    setDone(null);
    try {
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        backgroundColor: undefined,
      });
      const link = document.createElement("a");
      link.download = `apunte-${note.title.toLowerCase().replace(/\s+/g, "-").slice(0, 40)}.png`;
      link.href = dataUrl;
      link.click();
      setDone("png");
      setTimeout(() => setDone(null), 2000);
    } finally {
      setLoading(null);
    }
  }

  async function exportPDF() {
    if (!cardRef.current || loading) return;
    setLoading("pdf");
    setDone(null);
    try {
      const { toPng } = await import("html-to-image");
      const { jsPDF } = await import("jspdf");

      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        backgroundColor: undefined,
      });

      const img = new window.Image();
      img.src = dataUrl;
      await new Promise<void>((res) => { img.onload = () => res(); });

      // A4 landscape-ish, fit to card width
      const pxW = img.naturalWidth;
      const pxH = img.naturalHeight;
      const mmW = 210; // A4 width mm
      const mmH = Math.round((pxH / pxW) * mmW);

      const pdf = new jsPDF({ orientation: mmH > mmW ? "p" : "l", unit: "mm", format: [mmW, mmH] });
      pdf.addImage(dataUrl, "PNG", 0, 0, mmW, mmH);
      pdf.save(`apunte-${note.title.toLowerCase().replace(/\s+/g, "-").slice(0, 40)}.pdf`);

      setDone("pdf");
      setTimeout(() => setDone(null), 2000);
    } finally {
      setLoading(null);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 8 }}
        transition={{ duration: 0.2 }}
        className="relative z-10 flex w-full max-w-3xl flex-col rounded-3xl bg-white shadow-2xl overflow-hidden"
        style={{ maxHeight: "92vh" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div>
            <h3 className="text-[15px] font-bold text-gray-900">Exportar apunte</h3>
            <p className="text-[12px] text-gray-400 mt-0.5">Elige un tema y descarga como imagen o PDF</p>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-gray-400 transition-all hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col gap-0 overflow-auto lg:flex-row">
          {/* Left: preview */}
          <div className="flex flex-1 items-start justify-center overflow-auto bg-gray-50 p-6">
            {/* Outer wrapper: tamaño visible = 640 * 0.55 = 352px ancho */}
            <div
              style={{
                width: "352px",
                flexShrink: 0,
                overflow: "hidden",
              }}
            >
              {/* Inner: escala la tarjeta de 640px → 352px */}
              <div
                style={{
                  width: "640px",
                  transform: "scale(0.55)",
                  transformOrigin: "top left",
                }}
              >
                <ExportCard note={note} theme={selectedTheme} cardRef={cardRef} />
              </div>
            </div>
          </div>

          {/* Right: controls */}
          <div className="flex w-full flex-col gap-5 border-t border-gray-100 p-6 lg:w-[240px] lg:border-l lg:border-t-0">
            {/* Theme selector */}
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                Tema
              </p>
              <div className="grid grid-cols-2 gap-2">
                {EXPORT_THEMES.map((th) => (
                  <button
                    key={th.id}
                    onClick={() => setSelectedTheme(th)}
                    className={cn(
                      "relative flex flex-col items-center gap-1.5 rounded-2xl border-2 p-2.5 transition-all",
                      selectedTheme.id === th.id
                        ? "border-violet-400 shadow-sm"
                        : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    {/* Mini preview swatch */}
                    <div
                      className="h-10 w-full rounded-xl"
                      style={{ background: th.bg }}
                    >
                      <div
                        className="mx-auto mt-1.5 h-6 w-[80%] rounded-lg"
                        style={{
                          background: th.cardBg,
                          border: th.id === "light"
                            ? "1px solid rgba(0,0,0,0.1)"
                            : `1px solid ${th.border}`,
                        }}
                      />
                    </div>
                    <span className="text-[11px] font-medium text-gray-600">{th.label}</span>
                    {selectedTheme.id === th.id && (
                      <div className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-violet-500 text-white">
                        <Check className="h-2.5 w-2.5" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-100" />

            {/* Export buttons */}
            <div className="flex flex-col gap-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                Descargar
              </p>

              {/* PNG */}
              <button
                onClick={exportPNG}
                disabled={loading !== null}
                className={cn(
                  "flex items-center gap-2.5 rounded-2xl px-4 py-3 text-[13px] font-semibold text-white transition-all",
                  done === "png"
                    ? "bg-emerald-500"
                    : "bg-gray-900 hover:bg-gray-800 hover:shadow-md disabled:opacity-60"
                )}
              >
                {loading === "png" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : done === "png" ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Image className="h-4 w-4" />
                )}
                {done === "png" ? "¡Descargado!" : "Imagen PNG"}
              </button>

              {/* PDF */}
              <button
                onClick={exportPDF}
                disabled={loading !== null}
                className={cn(
                  "flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-[13px] font-semibold transition-all",
                  done === "pdf"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-600"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:shadow-sm disabled:opacity-60"
                )}
              >
                {loading === "pdf" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : done === "pdf" ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <FileText className="h-4 w-4" />
                )}
                {done === "pdf" ? "¡Descargado!" : "Documento PDF"}
              </button>
            </div>

            {/* Tip */}
            <p className="mt-auto text-[10px] text-gray-300 leading-relaxed">
              La imagen se exporta en alta resolución (3×) para máxima calidad.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
