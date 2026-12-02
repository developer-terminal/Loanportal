"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, LogOut } from "lucide-react";
import { getNavItemsForRole } from "@/config/navigation";
import { useAuth } from "@/context/auth-context";
import { toast } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types";

interface SidebarProps {
  currentRole?: UserRole | null;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  className?: string;
}

export function Sidebar({
  currentRole,
  isCollapsed = false,
  onToggleCollapse,
  className,
}: SidebarProps) {
  const pathname = usePathname();
  const { logout } = useAuth();
  const filteredItems = getNavItemsForRole(currentRole);

  const handleLogout = async () => {
    toast.info("Signing out of session...");
    await logout();
  };

  return (
    <aside
      className={cn(
        "glass-pill sticky top-[max(5.5rem,calc(50vh-11rem))] self-start flex flex-col justify-between transition-all duration-300 select-none z-20",
        isCollapsed ? "w-[60px] rounded-[28px] py-3 px-2 items-center" : "w-60 rounded-[28px] p-3.5",
        className
      )}
    >
      {/* Navigation Header */}
      {!isCollapsed && (
        <div className="px-3 pb-2.5 mb-2 border-b border-black/10 dark:border-white/15 flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-foreground/70">
            Navigation
          </span>
          {onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              className="flex h-6 w-6 items-center justify-center rounded-full text-foreground/70 hover:bg-white/70 dark:hover:bg-white/15 hover:text-foreground transition-colors cursor-pointer"
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Navigation Items */}
      <nav className={cn("flex flex-col gap-1.5 w-full", isCollapsed && "items-center")}>
        {filteredItems.map((item) => {
          const Icon = item.icon;
          const hasMoreSpecificMatch = filteredItems.some(
            (other) =>
              other.href !== item.href &&
              other.href.startsWith(item.href + "/") &&
              (pathname === other.href || pathname.startsWith(other.href + "/"))
          );
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href + "/") && !hasMoreSpecificMatch);

          return (
            <Link
              key={item.href}
              href={item.href}
              title={isCollapsed ? item.title : undefined}
              className={cn(
                "group relative flex items-center transition-all duration-200",
                isCollapsed
                  ? "h-10 w-10 justify-center rounded-full"
                  : "gap-3 rounded-2xl px-3 py-2.5 text-xs font-semibold",
                isActive
                  ? "bg-gradient-to-r from-[#881337] to-[#722f37] text-white shadow-md shadow-rose-950/25"
                  : "text-foreground/85 hover:bg-white/75 dark:hover:bg-white/15 hover:text-foreground"
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-110",
                  isActive ? "text-white" : "text-foreground/80 group-hover:text-foreground"
                )}
              />
              {!isCollapsed && (
                <span className="truncate flex-1">{item.title}</span>
              )}
              {!isCollapsed && item.badge && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                    isActive
                      ? "bg-white/25 text-white"
                      : "bg-[#722f37]/15 text-[#722f37] dark:bg-rose-500/25 dark:text-rose-200"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Stack: Logout Button + Expand Toggle (when collapsed) */}
      <div
        className={cn(
          "mt-3 pt-2.5 border-t border-black/10 dark:border-white/15 w-full flex flex-col gap-1.5",
          isCollapsed && "items-center"
        )}
      >
        <button
          type="button"
          onClick={handleLogout}
          title={isCollapsed ? "Logout" : undefined}
          className={cn(
            "group flex items-center transition-all duration-200 cursor-pointer text-rose-700 dark:text-rose-300 hover:bg-rose-500/15 hover:text-rose-800 dark:hover:text-rose-200",
            isCollapsed
              ? "h-10 w-10 justify-center rounded-full"
              : "gap-3 rounded-2xl px-3 py-2.5 text-xs font-semibold w-full"
          )}
        >
          <LogOut className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-110" />
          {!isCollapsed && <span>Logout</span>}
        </button>

        {onToggleCollapse && isCollapsed && (
          <button
            onClick={onToggleCollapse}
            className="flex h-8 w-8 items-center justify-center rounded-full text-foreground/80 hover:bg-white/75 dark:hover:bg-white/15 hover:text-foreground transition-colors cursor-pointer"
            title="Expand sidebar"
            aria-label="Expand sidebar"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </aside>
  );
}
