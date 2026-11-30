"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import { 
  Home, 
  BookOpen, 
  Puzzle, 
  Bot, 
  User as UserIcon,
  Sparkles
} from "lucide-react";

export function BottomNav() {
  const pathname = usePathname();
  const { language } = useAuth();
  const t = translations[language];

  // Hide on auth routes or deep full-screen practice modes if needed
  if (pathname.startsWith("/auth")) {
    return null;
  }

  const navItems = [
    {
      href: "/dashboard",
      label: t.navHome,
      icon: Home,
      isActive: pathname === "/dashboard",
    },
    {
      href: "/learn",
      label: t.navLearn,
      icon: BookOpen,
      isActive: pathname.startsWith("/learn"),
    },
    {
      href: "/builder",
      label: t.navBuilder,
      icon: Puzzle,
      isActive: pathname.startsWith("/builder"),
    },
    {
      href: "/tutor",
      label: t.navTutor,
      icon: Bot,
      isActive: pathname.startsWith("/tutor"),
    },
    {
      href: "/profile",
      label: t.navProfile,
      icon: UserIcon,
      isActive: pathname.startsWith("/profile"),
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-saathi-100 py-1.5 px-3 sm:px-6 shadow-[0_-4px_16px_rgba(0,0,0,0.04)]">
      <div className="max-w-md mx-auto flex items-center justify-between">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center min-w-[56px] py-1 px-1.5 rounded-2xl transition-all ${
                item.isActive
                  ? "text-saathi-600 font-bold"
                  : "text-gray-400 hover:text-gray-600 font-medium"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                  item.isActive
                    ? "bg-saathi-100 text-saathi-600 scale-105"
                    : "text-gray-400 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[11px] mt-0.5 tracking-tight truncate max-w-[64px]">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
