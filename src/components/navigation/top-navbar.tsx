"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";
import { translations, Language } from "@/lib/i18n/translations";
import { 
  Sparkles, 
  Flame, 
  Zap, 
  Globe, 
  User as UserIcon, 
  LogIn
} from "lucide-react";

export function TopNavbar() {
  const pathname = usePathname();
  const { user, isGuest, stats, language, setLanguage } = useAuth();
  const t = translations[language];

  // Don't render top navbar on auth pages
  if (pathname.startsWith("/auth")) {
    return null;
  }

  const streak = stats?.current_streak || 0;
  const xp = stats?.total_xp || 0;

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-saathi-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link href="/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-saathi-500 to-amber-400 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-lg sm:text-xl text-navy-900 tracking-tight block leading-none">
              {t.appName}
            </span>
            <span className="text-[10px] text-saathi-600 font-semibold tracking-wide uppercase">
              {language === "marathi" ? "आपला इंग्रजी मित्र" : language === "hindi" ? "आपका अंग्रेजी साथी" : "Your English Buddy"}
            </span>
          </div>
        </Link>

        {/* Center / Right Badges: Streak, XP, Language Toggle, Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Daily Streak Badge */}
          <Link
            href="/profile"
            title={`${streak} ${t.daysStreak} streak`}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/80 text-amber-900 font-bold text-xs sm:text-sm hover:bg-amber-100 transition-colors"
          >
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
            <span>{streak}</span>
          </Link>

          {/* Total XP Badge */}
          <div
            title={`${xp} total XP`}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-saathi-50 border border-saathi-200/80 text-saathi-800 font-bold text-xs sm:text-sm"
          >
            <Zap className="w-4 h-4 text-saathi-500 fill-saathi-500" />
            <span>{xp} XP</span>
          </div>

          {/* Quick Language Toggle */}
          <div className="relative group">
            <button
              type="button"
              className="flex items-center gap-1 px-2 py-1.5 rounded-full bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs font-semibold"
              title="Change language"
            >
              <Globe className="w-3.5 h-3.5 text-saathi-600" />
              <span className="uppercase">{language.slice(0, 2)}</span>
            </button>
            <div className="absolute right-0 top-full mt-1.5 w-32 bg-white rounded-2xl shadow-card border border-gray-100 py-1 hidden group-hover:block transition-all z-50">
              {(["marathi", "hindi", "english"] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors ${
                    language === lang
                      ? "bg-saathi-50 text-saathi-600 font-bold"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {lang === "marathi" ? "मराठी" : lang === "hindi" ? "हिंदी" : "English"}
                </button>
              ))}
            </div>
          </div>

          {/* Profile / Auth Button */}
          {user ? (
            <Link
              href="/profile"
              className="w-9 h-9 rounded-full bg-saathi-100 border border-saathi-300 text-saathi-700 flex items-center justify-center font-bold text-sm hover:ring-2 hover:ring-saathi-400 transition-all"
            >
              <UserIcon className="w-4 h-4" />
            </Link>
          ) : isGuest ? (
            <Link
              href="/auth/sign-up"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-saathi-500 hover:bg-saathi-600 text-white font-bold text-xs shadow-sm transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.signUp}</span>
            </Link>
          ) : (
            <Link
              href="/auth/sign-in"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-saathi-500 hover:bg-saathi-600 text-white font-bold text-xs shadow-sm transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{t.signIn}</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
