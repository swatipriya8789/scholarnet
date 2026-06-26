"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home, User, Users, FolderOpen, BookOpen,
  MessageSquare, Briefcase, Settings, GraduationCap,
  Trophy, Zap, Bell, ChevronRight, LogOut, X, Menu
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { icon: Home, label: "Home", href: "/dashboard" },
  { icon: User, label: "My Profile", href: "/profile" },
  { icon: Users, label: "Connections", href: "/dashboard/connections" },
  { icon: FolderOpen, label: "Projects", href: "/dashboard/projects" },
  { icon: BookOpen, label: "Clubs", href: "/dashboard/clubs" },
  { icon: MessageSquare, label: "Messages", href: "/dashboard/messages", badge: 3 },
  { icon: Briefcase, label: "Opportunities", href: "/dashboard/opportunities" },
  { icon: Trophy, label: "Achievements", href: "/dashboard/achievements" },
  { icon: Zap, label: "Skill Tree", href: "/dashboard/skills" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

interface SidebarProps {
  mobile?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ mobile = false, onClose }: SidebarProps) {
  const pathname = usePathname();

  const content = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-5 border-b border-white/10 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <span className="font-orbitron font-bold text-base text-white">
            Scholar<span className="gradient-text">Net</span>
          </span>
        </Link>
        {mobile && onClose && (
          <button onClick={onClose} className="text-white/60 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* User profile mini */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-sm text-white">
            AR
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm text-white truncate">Aria Rivera</div>
            <div className="text-xs text-white/50 truncate">@aria.builds</div>
          </div>
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.label} href={item.href} onClick={mobile ? onClose : undefined}>
              <motion.div
                whileHover={{ x: 2 }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="w-5 h-5 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
                {active && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="p-3 border-t border-white/10 space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/10 transition-all">
          <Bell className="w-4 h-4" />
          <span>Notifications</span>
          <span className="ml-auto w-5 h-5 rounded-full bg-red-500/80 text-white text-xs font-bold flex items-center justify-center">2</span>
        </button>
        <Link href="/">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/10 transition-all">
            <LogOut className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </Link>
      </div>
    </div>
  );

  if (mobile) {
    return content;
  }

  return (
    <aside className="hidden lg:flex flex-col w-60 glass border-r border-white/10 fixed top-0 left-0 bottom-0 z-40">
      {content}
    </aside>
  );
}

export function MobileSidebar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 glass rounded-xl flex items-center justify-center text-white border border-white/10"
      >
        <Menu className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 bottom-0 w-64 z-50 glass border-r border-white/10 lg:hidden"
            >
              <Sidebar mobile onClose={() => setOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
