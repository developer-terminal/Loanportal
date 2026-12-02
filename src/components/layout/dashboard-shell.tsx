"use client";

import * as React from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { PageTransition } from "@/components/motion/motion-components";
import { useAuth } from "@/context/auth-context";
import type { UserRole, UserSession } from "@/types";

interface DashboardShellProps {
  children: React.ReactNode;
  initialRole?: UserRole;
  initialUser?: UserSession | null;
  dbStatus?: {
    connected: boolean;
    state: string;
  };
}

export function DashboardShell({
  children,
  initialRole,
  initialUser,
  dbStatus = { connected: true, state: "connected" },
}: DashboardShellProps) {
  const { user: authUser, role: authRole } = useAuth();
  const effectiveUser = authUser || initialUser || null;
  const currentRole: UserRole | null = effectiveUser?.role || authRole || initialRole || null;

  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = React.useState(false);
  const handleCloseMobileNav = React.useCallback(() => setIsMobileNavOpen(false), []);

  return (
    <div className="relative min-h-screen glassy-backdrop text-foreground antialiased selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      {/* Blurred Opaque Background Image */}
      <img
        src="/BG.avif"
        alt=""
        className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover blur-xl scale-110 opacity-100"
      />
      {/* Soft architectural ambient light blobs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-[8%] -top-[12%] h-[520px] w-[520px] rounded-full bg-amber-100/40 dark:bg-teal-900/15 blur-3xl" />
        <div className="absolute right-[5%] top-[10%] h-[420px] w-[420px] rounded-full bg-stone-700/20 dark:bg-amber-900/10 blur-3xl" />
        <div className="absolute left-[30%] bottom-[-10%] h-[460px] w-[460px] rounded-full bg-stone-200/35 dark:bg-stone-800/20 blur-3xl" />
      </div>

      {/* Centered Floating Glassy Shell */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1800px] flex-col gap-3.5 px-3 py-3 sm:px-5 sm:py-4">
        {/* Top Floating Pill Header */}
        <Topbar
          onOpenMobileNav={() => setIsMobileNavOpen(true)}
          currentUser={effectiveUser}
          dbStatus={dbStatus}
        />

        {/* Mobile Drawer */}
        <MobileNav
          isOpen={isMobileNavOpen}
          onClose={handleCloseMobileNav}
          currentRole={currentRole}
        />

        {/* Body: Left Floating Icon Rail + Main Glass Panel */}
        <div className="flex flex-1 items-stretch gap-3.5">
          <Sidebar
            currentRole={currentRole}
            isCollapsed={isCollapsed}
            onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:flex shrink-0"
          />

          <main className="glass-shell flex-1 min-w-0 rounded-[28px] p-4 sm:p-5 lg:p-6 overflow-x-hidden">
            <PageTransition className="flex flex-col gap-5">{children}</PageTransition>
          </main>
        </div>
      </div>
    </div>
  );
}
