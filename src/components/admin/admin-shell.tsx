"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { AdminSidebar } from "./admin-sidebar";
import { AdminTopbar } from "./admin-topbar";
import { AdminDashboardView } from "./admin-dashboard-view";
import { AdminUsersView } from "./admin-users-view";
import { AdminPaymentsView } from "./admin-payments-view";

export type AdminView = "dashboard" | "users" | "payments";

export function AdminShell() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeView, setActiveView] = useState<AdminView>("dashboard");

  return (
    <div className="flex h-screen overflow-hidden app-gradient-bg">
      {/* Mobile drawer overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transition-transform duration-300 ease-in-out md:relative md:z-auto md:translate-x-0 md:w-auto",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <AdminSidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          activeView={activeView}
          onViewChange={(view) => {
            setActiveView(view);
            setMobileMenuOpen(false);
          }}
        />
      </div>

      <div className="flex flex-1 flex-col overflow-hidden">
        <AdminTopbar onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)} />

        <main className="flex-1 overflow-hidden">
          <div
            className="h-full"
            style={{
              transform: "scale(0.85)",
              transformOrigin: "top left",
              width: `${100 / 0.85}%`,
              height: `${100 / 0.85}%`,
            }}
          >
            {activeView === "dashboard" && <AdminDashboardView />}
            {activeView === "users"     && <AdminUsersView />}
            {activeView === "payments"  && <AdminPaymentsView />}
          </div>
        </main>
      </div>
    </div>
  );
}
