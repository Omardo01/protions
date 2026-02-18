"use client";

import { Menu, Shield } from "lucide-react";
import { ColorToggle } from "@/components/theme/color-toggle";

export function AdminTopbar({
  onMenuToggle,
}: {
  onMenuToggle?: () => void;
}) {
  return (
    <header className="flex h-14 items-center gap-3 clean-topbar px-4 md:gap-4 md:px-6">
      {/* Mobile menu button */}
      <button
        onClick={onMenuToggle}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-gray-500 transition-colors hover:bg-gray-100 md:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Title */}
      <div className="flex items-center gap-2 text-sm">
        <Shield className="h-4 w-4 text-gray-400" />
        <span className="font-medium text-gray-900">
          Panel de administración
        </span>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Desktop: avatar + theme */}
      <div className="flex items-center gap-3">
        <ColorToggle />
        <div className="hidden h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-500 md:flex">
          AD
        </div>
      </div>
    </header>
  );
}
