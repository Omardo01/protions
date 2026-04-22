"use client";

import { useRef, useState } from "react";
import { X, Download, Image, FileText, Check, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Note, NoteCategory } from "@/lib/sample-data";
import { NOTE_CATEGORIES } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

/* ── Accent color palette (overrides theme's default accent) ── */
const ACCENT_COLORS = [
  { id: "ocean",   hex: "#427EC7", label: "Océano"    },
  { id: "violet",  hex: "#8b5cf6", label: "Violeta"   },
  { id: "indigo",  hex: "#6366f1", label: "Índigo"    },
  { id: "emerald", hex: "#059669", label: "Esmeralda" },
  { id: "cyan",    hex: "#0891b2", label: "Cian"      },
  { id: "sky",     hex: "#38bdf8", label: "Celeste"   },
  { id: "amber",   hex: "#d97706", label: "Ámbar"     },
  { id: "orange",  hex: "#ea580c", label: "Naranja"   },
  { id: "rose",    hex: "#e11d48", label: "Rosa"      },
  { id: "gray",    hex: "#6b7280", label: "Gris"      },
];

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

/* ── Inline renderer: **bold**, *italic*, `code` ── */
function renderInline(text: string, accent: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**"))
          return <strong key={i} style={{ color: accent, fontWeight: 700 }}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2)
          return <em key={i}>{part.slice(1, -1)}</em>;
        if (part.startsWith("`") && part.endsWith("`"))
          return (
            <code key={i} style={{ background: accent + "20", color: accent, padding: "1px 5px", borderRadius: "4px", fontSize: "0.85em", fontFamily: "monospace" }}>
              {part.slice(1, -1)}
            </code>
          );
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/* ── Markdown block parser ── */
type ListItem = { text: string; checked: boolean | null };
type MdBlock =
  | { type: "h1" | "h2" | "h3"; text: string }
  | { type: "list"; items: ListItem[] }
  | { type: "ordered"; items: string[] }
  | { type: "blockquote"; text: string }
  | { type: "codeblock"; code: string }
  | { type: "table"; rows: string[][] }
  | { type: "divider" }
  | { type: "text"; text: string }
  | { type: "empty" };

function parseMarkdown(content: string): MdBlock[] {
  const lines = content.split("\n");
  const blocks: MdBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Code block
    if (line.trimStart().startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trimStart().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push({ type: "codeblock", code: codeLines.join("\n") });
      i++;
      continue;
    }

    // Headings
    if (line.startsWith("### ")) { blocks.push({ type: "h3", text: line.slice(4) }); i++; continue; }
    if (line.startsWith("## "))  { blocks.push({ type: "h2", text: line.slice(3) }); i++; continue; }
    if (line.startsWith("# "))   { blocks.push({ type: "h1", text: line.slice(2) }); i++; continue; }

    // Divider
    if (/^---+$/.test(line.trim())) { blocks.push({ type: "divider" }); i++; continue; }

    // Blockquote
    if (line.startsWith("> ")) { blocks.push({ type: "blockquote", text: line.slice(2) }); i++; continue; }

    // Table
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) { tableLines.push(lines[i]); i++; }
      const rows = tableLines
        .filter((l) => !/^\|[-| :]+\|$/.test(l.trim()))
        .map((l) => l.split("|").slice(1, -1).map((c) => c.trim()));
      if (rows.length > 0) blocks.push({ type: "table", rows });
      continue;
    }

    // Unordered list / checklist
    if (line.startsWith("- ") || line === "-") {
      const items: ListItem[] = [];
      while (i < lines.length && (lines[i].startsWith("- ") || lines[i] === "-")) {
        const l = lines[i];
        if (l === "-")                              items.push({ text: "", checked: null });
        else if (l.startsWith("- [ ] "))           items.push({ text: l.slice(6), checked: false });
        else if (/^- \[[xX]\] /.test(l))           items.push({ text: l.slice(6), checked: true });
        else                                        items.push({ text: l.slice(2), checked: null });
        i++;
      }
      blocks.push({ type: "list", items });
      continue;
    }

    // Ordered list (1. / 1. item)
    if (/^\d+\./.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\./.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s*/, ""));
        i++;
      }
      blocks.push({ type: "ordered", items });
      continue;
    }

    // Empty line
    if (line.trim() === "") { blocks.push({ type: "empty" }); i++; continue; }

    // Plain text
    blocks.push({ type: "text", text: line });
    i++;
  }

  return blocks;
}

/* ── Full Markdown renderer ── */
function renderMarkdown(content: string, theme: typeof EXPORT_THEMES[0]): React.ReactNode {
  const blocks = parseMarkdown(content);

  return (
    <>
      {blocks.map((block, idx) => {
        const topGap = idx === 0 ? 0 : undefined;
        switch (block.type) {
          case "h1":
            return (
              <div key={idx} style={{ fontSize: "17px", fontWeight: 800, color: theme.text, marginTop: idx > 0 ? "20px" : 0, marginBottom: "8px", letterSpacing: "-0.01em" }}>
                {renderInline(block.text, theme.accent)}
              </div>
            );
          case "h2":
            return (
              <div key={idx} style={{ display: "flex", alignItems: "center", gap: "7px", marginTop: idx > 0 ? "16px" : 0, marginBottom: "7px" }}>
                <span style={{ display: "block", width: "3px", height: "13px", borderRadius: "2px", background: theme.accent, flexShrink: 0 }} />
                <span style={{ fontSize: "12.5px", fontWeight: 700, color: theme.accent, letterSpacing: "0.01em" }}>
                  {renderInline(block.text, theme.accent)}
                </span>
              </div>
            );
          case "h3":
            return (
              <div key={idx} style={{ fontSize: "11.5px", fontWeight: 600, color: theme.text, opacity: 0.75, marginTop: idx > 0 ? "12px" : 0, marginBottom: "4px" }}>
                {renderInline(block.text, theme.accent)}
              </div>
            );
          case "text":
            return (
              <div key={idx} style={{ fontSize: "12px", color: theme.subtext, lineHeight: 1.65, marginBottom: "3px" }}>
                {renderInline(block.text, theme.accent)}
              </div>
            );
          case "empty":
            return <div key={idx} style={{ height: "5px" }} />;
          case "list":
            return (
              <div key={idx} style={{ marginBottom: "4px" }}>
                {block.items.map((item, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "4px" }}>
                    {item.checked === null ? (
                      <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: theme.accent, flexShrink: 0, marginTop: "7px", opacity: 0.75 }} />
                    ) : (
                      <span style={{
                        width: "12px", height: "12px", flexShrink: 0, marginTop: "4px", borderRadius: "3px",
                        border: `1.5px solid ${item.checked ? theme.accent : theme.subtext + "60"}`,
                        background: item.checked ? theme.accent : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "8px", color: "#fff", fontWeight: 800,
                      }}>
                        {item.checked ? "✓" : ""}
                      </span>
                    )}
                    <span style={{ fontSize: "12px", color: theme.subtext, lineHeight: 1.6, textDecoration: item.checked ? "line-through" : "none", opacity: item.checked ? 0.5 : 1 }}>
                      {item.text ? renderInline(item.text, theme.accent) : <span style={{ opacity: 0.25 }}>—</span>}
                    </span>
                  </div>
                ))}
              </div>
            );
          case "ordered":
            return (
              <div key={idx} style={{ marginBottom: "4px" }}>
                {block.items.map((item, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "4px" }}>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: theme.accent, minWidth: "16px", textAlign: "right", marginTop: "2px", flexShrink: 0 }}>
                      {j + 1}.
                    </span>
                    <span style={{ fontSize: "12px", color: theme.subtext, lineHeight: 1.6 }}>
                      {item ? renderInline(item, theme.accent) : <span style={{ opacity: 0.25 }}>—</span>}
                    </span>
                  </div>
                ))}
              </div>
            );
          case "blockquote":
            return (
              <div key={idx} style={{ borderLeft: `3px solid ${theme.accent}`, paddingLeft: "11px", margin: "6px 0", fontStyle: "italic", color: theme.subtext, fontSize: "12px", lineHeight: 1.65, opacity: 0.85 }}>
                {renderInline(block.text, theme.accent)}
              </div>
            );
          case "codeblock":
            return (
              <div key={idx} style={{ background: theme.accent + "12", border: `1px solid ${theme.accent}22`, borderRadius: "8px", padding: "10px 14px", margin: "8px 0", fontFamily: "monospace", fontSize: "10.5px", color: theme.accent, lineHeight: 1.6, whiteSpace: "pre" }}>
                {block.code || <span style={{ opacity: 0.3 }}>...</span>}
              </div>
            );
          case "divider":
            return <div key={idx} style={{ height: "1px", background: theme.border, margin: "12px 0" }} />;
          case "table": {
            const [headerRow, ...dataRows] = block.rows;
            return (
              <div key={idx} style={{ margin: "8px 0", borderRadius: "8px", overflow: "hidden", border: `1px solid ${theme.border}` }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
                  {headerRow && (
                    <thead>
                      <tr style={{ background: theme.accent + "15" }}>
                        {headerRow.map((cell, ci) => (
                          <th key={ci} style={{ padding: "6px 10px", textAlign: "left", fontWeight: 700, color: theme.text, borderRight: ci < headerRow.length - 1 ? `1px solid ${theme.border}` : "none", whiteSpace: "nowrap" }}>
                            {cell || "—"}
                          </th>
                        ))}
                      </tr>
                    </thead>
                  )}
                  <tbody>
                    {dataRows.map((row, ri) => (
                      <tr key={ri} style={{ borderTop: `1px solid ${theme.border}` }}>
                        {row.map((cell, ci) => (
                          <td key={ci} style={{ padding: "5px 10px", color: theme.subtext, borderRight: ci < row.length - 1 ? `1px solid ${theme.border}` : "none" }}>
                            {cell ? renderInline(cell, theme.accent) : <span style={{ opacity: 0.2 }}>—</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }
          default:
            return null;
        }
        void topGap; // unused but keeps TS happy
      })}
    </>
  );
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
          <div style={{ fontSize: "12.5px", lineHeight: 1.7 }}>
            {renderMarkdown(note.content, theme)}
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
  const [selectedAccent, setSelectedAccent] = useState<string | null>(null);
  const [loading, setLoading] = useState<"png" | "pdf" | null>(null);
  const [done, setDone] = useState<"png" | "pdf" | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Combina el tema elegido con el color de acento personalizado (si se seleccionó)
  const effectiveTheme = selectedAccent
    ? { ...selectedTheme, accent: selectedAccent }
    : selectedTheme;

  function handleThemeChange(theme: typeof EXPORT_THEMES[0]) {
    setSelectedTheme(theme);
    setSelectedAccent(null); // Resetea el color al cambiar de tema
  }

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
                <ExportCard note={note} theme={effectiveTheme} cardRef={cardRef} />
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
                    onClick={() => handleThemeChange(th)}
                    className={cn(
                      "relative flex flex-col items-center gap-1.5 rounded-2xl border-2 p-2.5 transition-all",
                      selectedTheme.id === th.id
                        ? "border-violet-400 shadow-sm"
                        : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    {/* Mini preview swatch */}
                    <div
                      className="h-10 w-full overflow-hidden rounded-xl"
                      style={{ background: th.bg }}
                    >
                      {/* Accent bar en el swatch */}
                      <div style={{ height: "3px", background: selectedTheme.id === th.id ? (selectedAccent ?? th.accent) : th.accent }} />
                      <div
                        className="mx-auto mt-1 h-6 w-[80%] rounded-lg"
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

            {/* Color de acento */}
            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                  Color
                </p>
                {selectedAccent && (
                  <button
                    onClick={() => setSelectedAccent(null)}
                    className="text-[10px] text-gray-400 transition-colors hover:text-gray-600"
                  >
                    Restablecer
                  </button>
                )}
              </div>
              <div className="grid grid-cols-5 gap-2">
                {ACCENT_COLORS.map((ac) => {
                  const isActive = selectedAccent === ac.hex;
                  return (
                    <button
                      key={ac.id}
                      title={ac.label}
                      onClick={() => setSelectedAccent(isActive ? null : ac.hex)}
                      className="group relative flex items-center justify-center transition-transform hover:scale-110"
                    >
                      <span
                        className="block h-6 w-6 rounded-full shadow-sm transition-all"
                        style={{
                          backgroundColor: ac.hex,
                          boxShadow: isActive ? `0 0 0 2px white, 0 0 0 4px ${ac.hex}` : undefined,
                          transform: isActive ? "scale(1.15)" : undefined,
                        }}
                      />
                      {isActive && (
                        <Check className="absolute h-3 w-3 text-white" style={{ filter: "drop-shadow(0 0 1px rgba(0,0,0,0.4))" }} />
                      )}
                    </button>
                  );
                })}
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
