"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Loader2 } from "lucide-react";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { cn } from "@/lib/utils";

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Eliminar",
  cancelLabel = "Cancelar",
  loading = false,
  destructive = true,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const { dark } = useDarkMode();

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={loading ? undefined : onCancel}
          />

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 8 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className={cn(
              "relative z-10 w-full max-w-sm rounded-2xl border p-6 shadow-2xl",
              dark ? "border-white/10 bg-[#1c1e28]" : "border-gray-100 bg-white"
            )}
          >
            {/* Icon */}
            <div className={cn(
              "mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl",
              destructive ? "bg-red-500/10" : "bg-amber-500/10"
            )}>
              <AlertTriangle className={cn(
                "h-6 w-6",
                destructive ? "text-red-500" : "text-amber-500"
              )} />
            </div>

            {/* Title */}
            <h3 className={cn(
              "mb-1.5 text-center text-[15px] font-bold",
              dark ? "text-white" : "text-gray-900"
            )}>
              {title}
            </h3>

            {/* Description */}
            {description && (
              <p className={cn(
                "mb-5 text-center text-[13px] leading-relaxed",
                dark ? "text-white/45" : "text-gray-500"
              )}>
                {description}
              </p>
            )}

            {/* Actions */}
            <div className="flex gap-2.5">
              <button
                onClick={onCancel}
                disabled={loading}
                className={cn(
                  "flex-1 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors disabled:opacity-40",
                  dark
                    ? "bg-white/8 text-white/70 hover:bg-white/12"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                )}
              >
                {cancelLabel}
              </button>
              <button
                onClick={onConfirm}
                disabled={loading}
                className={cn(
                  "flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white transition-colors disabled:opacity-40",
                  destructive
                    ? "bg-red-500 hover:bg-red-600"
                    : "bg-amber-500 hover:bg-amber-600"
                )}
              >
                {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
