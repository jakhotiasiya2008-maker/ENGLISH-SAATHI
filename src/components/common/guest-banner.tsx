"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import { ShieldAlert, ArrowRight, UserPlus } from "lucide-react";

export function GuestBanner() {
  const { isGuest, language, guestProgress } = useAuth();
  const t = translations[language];

  if (!isGuest) return null;

  return (
    <div className="bg-gradient-to-r from-amber-500 via-saathi-500 to-amber-600 text-white text-xs sm:text-sm py-2 px-4 shadow-sm">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0 text-amber-100" />
          <span>
            {t.guestNotice}
          </span>
        </div>
        <Link
          href="/auth/sign-up"
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-white text-saathi-800 rounded-full font-bold text-xs hover:bg-amber-50 transition-colors shrink-0 shadow-sm"
        >
          <UserPlus className="w-3.5 h-3.5 text-saathi-600" />
          <span>{t.guestMigratePrompt}</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
