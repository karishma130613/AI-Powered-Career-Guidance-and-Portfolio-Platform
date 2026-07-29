"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Brain, LayoutDashboard, Upload, FileText, GitBranch,
  Clock, MessageSquare, Settings, LogOut, ChevronLeft,
  ChevronRight, Bell, Search, Menu, X
} from "lucide-react";
import { DEMO_USER } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Upload", href: "/dashboard/upload", icon: Upload },
  { label: "Documents", href: "/dashboard/documents", icon: FileText },
  { label: "Relationships", href: "/dashboard/relationships", icon: GitBranch },
  { label: "Timeline", href: "/dashboard/timeline", icon: Clock },
  { label: "AI Assistant", href: "/dashboard/assistant", icon: MessageSquare },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

type SidebarContentProps = {
  collapsed: boolean;
  mobile?: boolean;
  pathname: string;
  onClose: () => void;
  router: ReturnType<typeof useRouter>;
};

function SidebarContent({ collapsed, mobile = false, pathname, onClose, router }: SidebarContentProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center gap-3 px-5 py-5 border-b border-border ${collapsed && !mobile ? "justify-center" : ""}`}>
        <div className="w-8 h-8 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow flex-shrink-0">
          <Brain size={16} className="text-white" />
        </div>
        {(!collapsed || mobile) && (
          <span className="font-display font-bold text-base">
            Pathfolio <span className="gradient-text">AI</span>
          </span>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => mobile && onClose()}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? "bg-primary/15 text-primary border border-primary/20"
                  : "text-muted hover:text-foreground hover:bg-surface-2"
              } ${collapsed && !mobile ? "justify-center" : ""}`}
            >
              <item.icon size={18} className={`flex-shrink-0 ${isActive ? "text-primary" : ""}`} />
              {(!collapsed || mobile) && <span>{item.label}</span>}
              {isActive && (!collapsed || mobile) && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className={`border-t border-border px-3 py-4 space-y-1`}>
        <div
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl ${collapsed && !mobile ? "justify-center" : ""}`}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            {DEMO_USER.avatar}
          </div>
          {(!collapsed || mobile) && (
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-foreground truncate">{DEMO_USER.name}</div>
              <div className="text-xs text-muted truncate">{DEMO_USER.email}</div>
            </div>
          )}
        </div>
        <button
          onClick={() => router.push("/")}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 ${
            collapsed && !mobile ? "justify-center" : ""
          }`}
        >
          <LogOut size={16} />
          {(!collapsed || mobile) && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <motion.aside
        className={`hidden lg:flex flex-col glass border-r border-border fixed top-0 left-0 h-full z-40 transition-all duration-300 ${
          collapsed ? "w-16" : "w-60"
        }`}
        animate={{ width: collapsed ? 64 : 240 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
      >
        <SidebarContent collapsed={collapsed} pathname={pathname} onClose={() => setMobileOpen(false)} router={router} />

        {/* Collapse Toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-surface border border-border flex items-center justify-center text-muted hover:text-foreground hover:border-primary/50 transition-all shadow-card"
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </motion.aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="fixed top-0 left-0 h-full w-64 glass border-r border-border z-50 lg:hidden"
              initial={{ x: -256 }}
              animate={{ x: 0 }}
              exit={{ x: -256 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 text-muted hover:text-foreground p-1"
              >
                <X size={18} />
              </button>
              <SidebarContent collapsed={collapsed} mobile pathname={pathname} onClose={() => setMobileOpen(false)} router={router} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${collapsed ? "lg:ml-16" : "lg:ml-60"}`}>
        {/* Top Bar */}
        <header className="h-14 glass border-b border-border flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-muted hover:text-foreground p-1.5 rounded-lg hover:bg-surface-2 transition-colors"
            >
              <Menu size={18} />
            </button>
            {/* Quick Search */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-2 border border-border text-sm text-muted w-64">
              <Search size={14} />
              <span>Quick search...</span>
              <kbd className="ml-auto text-xs px-1.5 py-0.5 rounded bg-surface-3 text-muted">⌘K</kbd>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-xl text-muted hover:text-foreground hover:bg-surface-2 transition-colors">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-accent" />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-xs font-bold text-white cursor-pointer">
              {DEMO_USER.avatar}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
