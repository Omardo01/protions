"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Image as ImageIcon, Link2, X, Plus, ExternalLink,
  AlertCircle, Loader2, ZoomIn,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { NoteImage, NoteLink } from "@/lib/sample-data";

/* ══════════════════════════════════════════
   Helpers
══════════════════════════════════════════ */
function extractDomain(url: string): string {
  try {
    return new URL(url.startsWith("http") ? url : "https://" + url).hostname.replace("www.", "");
  } catch {
    return url;
  }
}

function getFavicon(url: string): string {
  const domain = extractDomain(url);
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
}

/** Very simple OG-like scrape via allorigins proxy (free, client-side) */
async function fetchLinkMeta(url: string): Promise<Partial<NoteLink>> {
  const normalized = url.startsWith("http") ? url : "https://" + url;
  const domain = extractDomain(normalized);
  const favicon = getFavicon(normalized);

  try {
    const proxy = `https://api.allorigins.win/get?url=${encodeURIComponent(normalized)}`;
    const res = await fetch(proxy, { signal: AbortSignal.timeout(6000) });
    const data = await res.json();
    const html: string = data.contents ?? "";

    // Parse title
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const title = titleMatch?.[1]?.trim() ?? domain;

    // Parse OG description
    const descMatch =
      html.match(/<meta[^>]+property="og:description"[^>]+content="([^"]+)"/i) ??
      html.match(/<meta[^>]+name="description"[^>]+content="([^"]+)"/i);
    const description = descMatch?.[1]?.trim();

    // Parse OG image
    const imgMatch = html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/i);
    const image = imgMatch?.[1]?.trim();

    return { title, description, favicon, image, domain };
  } catch {
    // fallback with just domain info
    return { title: domain, favicon, domain };
  }
}

/* ══════════════════════════════════════════
   Image Upload Area
══════════════════════════════════════════ */
function ImageUploadZone({
  onAdd,
}: {
  onAdd: (img: NoteImage) => void;
}) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function readFile(file: File) {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      const img = new Image();
      img.onload = () => {
        onAdd({
          id: `img-${Date.now()}`,
          dataUrl,
          name: file.name,
          width: img.width,
          height: img.height,
        });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    Array.from(e.dataTransfer.files).forEach(readFile);
  }, []);

  function handlePaste(e: React.ClipboardEvent) {
    Array.from(e.clipboardData.files).forEach(readFile);
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onPaste={handlePaste}
      onClick={() => inputRef.current?.click()}
      className={cn(
        "group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center transition-all",
        dragging
          ? "border-blue-400 bg-blue-50 scale-[1.01]"
          : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
      )}
    >
      <div className={cn(
        "flex h-10 w-10 items-center justify-center rounded-2xl transition-colors",
        dragging ? "bg-blue-100 text-blue-500" : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"
      )}>
        <ImageIcon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-[12px] font-semibold text-gray-600">
          {dragging ? "Suelta la imagen aquí" : "Agrega imágenes"}
        </p>
        <p className="text-[11px] text-gray-400">
          Arrastra, pega (Ctrl+V) o haz click
        </p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => Array.from(e.target.files ?? []).forEach(readFile)}
      />
    </div>
  );
}

/* ── Single image card with zoom ── */
function ImageCard({
  image,
  onRemove,
}: {
  image: NoteImage;
  onRemove: () => void;
}) {
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-gray-50"
        style={{ aspectRatio: "16/9" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.dataUrl}
          alt={image.name}
          className="h-full w-full object-cover transition-transform group-hover:scale-[1.02]"
        />
        {/* Overlay */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/0 opacity-0 transition-all group-hover:bg-black/20 group-hover:opacity-100">
          <button
            onClick={() => setZoomed(true)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-md hover:bg-white"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={onRemove}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-500 shadow-md hover:bg-red-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        {/* Name badge */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/40 to-transparent px-2 py-1.5 opacity-0 transition-opacity group-hover:opacity-100">
          <p className="truncate text-[10px] text-white">{image.name}</p>
        </div>
      </motion.div>

      {/* Zoom lightbox */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setZoomed(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 340, damping: 28 }}
              className="relative max-h-[90vh] max-w-[90vw]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.dataUrl}
                alt={image.name}
                className="max-h-[85vh] max-w-[85vw] rounded-2xl object-contain shadow-2xl"
              />
              <button
                onClick={() => setZoomed(false)}
                className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg hover:bg-gray-100"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              <p className="mt-2 text-center text-[11px] text-white/60">{image.name}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ══════════════════════════════════════════
   Link Preview
══════════════════════════════════════════ */
function LinkPreviewCard({
  link,
  onRemove,
}: {
  link: NoteLink;
  onRemove: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:border-gray-200 hover:shadow-md"
    >
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex gap-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* OG image */}
        {link.image && !imgError && (
          <div className="relative w-[100px] shrink-0 overflow-hidden bg-gray-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={link.image}
              alt=""
              className="h-full w-full object-cover"
              onError={() => setImgError(true)}
            />
          </div>
        )}

        {/* Text content */}
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 p-3">
          {/* Domain row */}
          <div className="flex items-center gap-1.5">
            {link.favicon && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={link.favicon} alt="" className="h-3.5 w-3.5 rounded-sm" onError={(e) => { (e.target as HTMLElement).style.display = "none"; }} />
            )}
            <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">
              {link.domain ?? extractDomain(link.url)}
            </span>
          </div>

          {/* Title */}
          <p className="line-clamp-2 text-[12px] font-semibold leading-snug text-gray-900">
            {link.title ?? link.url}
          </p>

          {/* Description */}
          {link.description && (
            <p className="line-clamp-2 text-[11px] leading-relaxed text-gray-400">
              {link.description}
            </p>
          )}
        </div>

        {/* External icon */}
        <div className="flex shrink-0 items-start p-2">
          <ExternalLink className="h-3 w-3 text-gray-300" />
        </div>
      </a>

      {/* Remove button */}
      <button
        onClick={onRemove}
        className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white/80 text-gray-400 opacity-0 shadow-sm transition-all group-hover:opacity-100 hover:bg-red-50 hover:text-red-500"
      >
        <X className="h-2.5 w-2.5" />
      </button>
    </motion.div>
  );
}

/* ── URL input row ── */
function LinkInput({ onAdd }: { onAdd: (link: NoteLink) => void }) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAdd() {
    const url = value.trim();
    if (!url) return;
    setLoading(true);
    setError("");
    try {
      const meta = await fetchLinkMeta(url);
      onAdd({
        id: `link-${Date.now()}`,
        url: url.startsWith("http") ? url : "https://" + url,
        domain: extractDomain(url),
        ...meta,
      });
      setValue("");
    } catch {
      setError("No se pudo cargar la vista previa");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Link2 className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
          <input
            type="url"
            value={value}
            onChange={(e) => { setValue(e.target.value); setError(""); }}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleAdd(); } }}
            placeholder="Pegar link (https://...)"
            className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-8 pr-3 text-[12px] text-gray-700 outline-none placeholder:text-gray-400 focus:border-blue-300 focus:ring-1 focus:ring-blue-100"
          />
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleAdd}
          disabled={!value.trim() || loading}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-500 text-white shadow-sm transition-all hover:bg-blue-600 disabled:opacity-40"
        >
          {loading
            ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
            : <Plus className="h-3.5 w-3.5" />
          }
        </motion.button>
      </div>
      {error && (
        <div className="flex items-center gap-1.5 text-[11px] text-amber-600">
          <AlertCircle className="h-3 w-3" />
          {error} — se agregará el link sin preview
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════
   Main NoteAttachments panel
══════════════════════════════════════════ */
export function NoteAttachments({
  images,
  links,
  onImagesChange,
  onLinksChange,
}: {
  images: NoteImage[];
  links: NoteLink[];
  onImagesChange: (imgs: NoteImage[]) => void;
  onLinksChange: (lnks: NoteLink[]) => void;
}) {
  const [tab, setTab] = useState<"images" | "links">("images");

  return (
    <div className="flex flex-col gap-3">
      {/* Tab switcher */}
      <div className="flex items-center gap-1 rounded-xl bg-gray-100 p-1 w-fit">
        {(["images", "links"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "flex items-center gap-1.5 rounded-lg px-3 py-1 text-[11px] font-semibold transition-all",
              tab === t
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            {t === "images" ? <ImageIcon className="h-3 w-3" /> : <Link2 className="h-3 w-3" />}
            {t === "images" ? "Imágenes" : "Links"}
            {t === "images" && images.length > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-100 px-1 text-[9px] font-bold text-blue-600">
                {images.length}
              </span>
            )}
            {t === "links" && links.length > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-100 px-1 text-[9px] font-bold text-blue-600">
                {links.length}
              </span>
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === "images" ? (
          <motion.div
            key="images"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.15 }}
            className="flex flex-col gap-3"
          >
            <ImageUploadZone
              onAdd={(img) => onImagesChange([...images, img])}
            />
            {images.length > 0 && (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                <AnimatePresence>
                  {images.map((img) => (
                    <ImageCard
                      key={img.id}
                      image={img}
                      onRemove={() => onImagesChange(images.filter((i) => i.id !== img.id))}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="links"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.15 }}
            className="flex flex-col gap-3"
          >
            <LinkInput
              onAdd={(link) => onLinksChange([...links, link])}
            />
            {links.length > 0 && (
              <div className="flex flex-col gap-2">
                <AnimatePresence>
                  {links.map((link) => (
                    <LinkPreviewCard
                      key={link.id}
                      link={link}
                      onRemove={() => onLinksChange(links.filter((l) => l.id !== link.id))}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
            {links.length === 0 && (
              <div className="flex flex-col items-center gap-2 py-6 text-center text-gray-400">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gray-100 text-xl">
                  🔗
                </div>
                <p className="text-[12px]">Agrega links con vista previa</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
