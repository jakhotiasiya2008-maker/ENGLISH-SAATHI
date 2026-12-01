"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";
import { translations, Language } from "@/lib/i18n/translations";
import { AppNotConfiguredNotice } from "@/components/common/app-not-configured";
import {
  Sparkles,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  Globe,
  AlertCircle,
  CheckCircle,
  Gift,
} from "lucide-react";

export default function SignUpPage() {
  const router = useRouter();
  const {
    language,
    setLanguage,
    isConfigBroken,
    configInvalidVars,
    signUpWithPassword,
    guestProgress,
    migrateGuestProgress,
  } = useAuth();
  const t = translations[language];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(language);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim()) {
      setErrorMsg(language === "marathi" ? "कृपया आपले नाव टाका" : language === "hindi" ? "कृपया अपना नाम लिखें" : "Please enter your name");
      return;
    }

    if (password.length < 6) {
      setErrorMsg(t.weakPassword);
      return;
    }

    setIsSubmitting(true);
    const res = await signUpWithPassword(email, password, name, selectedLanguage);
    setIsSubmitting(false);

    if (res.error) {
      setErrorMsg(res.error);
    } else {
      // If user had guest progress, migrate it
      if (guestProgress && guestProgress.total_xp > 0) {
        await migrateGuestProgress();
      }
      setLanguage(selectedLanguage);
      router.push("/dashboard");
    }
  };

  if (isConfigBroken) {
    return <AppNotConfiguredNotice language={language} missingHint={configInvalidVars} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-saathi-50 via-white to-saathi-100/40 flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      {/* Language Switcher Bar */}
      <div className="max-w-md w-full mx-auto mb-4 flex justify-between items-center bg-white/80 backdrop-blur-sm p-2 rounded-2xl border border-saathi-200/60 shadow-sm">
        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500 pl-2">
          <Globe className="w-4 h-4 text-saathi-600" />
          <span>भाषा / Language:</span>
        </div>
        <div className="flex gap-1">
          {(["marathi", "hindi", "english"] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => {
                setLanguage(lang);
                setSelectedLanguage(lang);
              }}
              type="button"
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                language === lang
                  ? "bg-saathi-500 text-white shadow-sm"
                  : "text-gray-600 hover:bg-saathi-100"
              }`}
            >
              {lang === "marathi" ? "मराठी" : lang === "hindi" ? "हिंदी" : "English"}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-md w-full mx-auto bg-white rounded-3xl shadow-card border border-saathi-200/80 p-6 sm:p-8">
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-saathi-500 to-amber-400 text-white shadow-chunky mb-3">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight">
            {t.signUp}
          </h1>
          <p className="text-sm text-gray-600 mt-1.5">
            {t.tagline}
          </p>
        </div>

        {/* Guest Progress Notice */}
        {guestProgress && guestProgress.total_xp > 0 && (
          <div className="mb-5 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-3">
            <Gift className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <span className="font-bold">{guestProgress.total_xp} XP जतन होणार आहेत!</span>
              <p className="text-amber-800">खाते उघडताच तुमचा आधीचा सर्व अभ्यास आपोआप सुरक्षित होईल.</p>
            </div>
          </div>
        )}

        {/* Status Alerts */}
        {errorMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              {t.fullName}
            </label>
            <div className="relative">
              <User className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="उदा. Sunita Patil / राहुल शर्मा"
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-base text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-saathi-500/30 focus:border-saathi-500 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              {t.email}
            </label>
            <div className="relative">
              <Mail className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@gmail.com"
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-base text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-saathi-500/30 focus:border-saathi-500 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              {t.password}
            </label>
            <div className="relative">
              <Lock className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-11 pr-11 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-base text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-saathi-500/30 focus:border-saathi-500 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                aria-label={showPassword ? t.hidePassword : t.showPassword}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Explanation Language Preference */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              {t.preferredLanguage}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { code: "marathi", label: "मराठी" },
                { code: "hindi", label: "हिंदी" },
                { code: "english", label: "English" },
              ].map((item) => (
                <button
                  type="button"
                  key={item.code}
                  onClick={() => setSelectedLanguage(item.code as Language)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all text-center ${
                    selectedLanguage === item.code
                      ? "bg-saathi-50 border-saathi-500 text-saathi-700 ring-2 ring-saathi-500/20"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-4 py-3.5 px-4 bg-saathi-500 hover:bg-saathi-600 active:translate-y-0.5 text-white font-bold rounded-2xl shadow-chunky transition-all flex items-center justify-center gap-2 text-base disabled:opacity-60"
          >
            <span>{isSubmitting ? "..." : t.signUp}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        {/* Sign In Link */}
        <div className="mt-6 text-center">
          <Link
            href="/auth/sign-in"
            className="text-sm font-semibold text-saathi-600 hover:text-saathi-700 transition-colors"
          >
            {t.alreadyHaveAccount}
          </Link>
        </div>
      </div>
    </div>
  );
}
