"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";
import { translations, Language } from "@/lib/i18n/translations";
import { AppNotConfiguredNotice } from "@/components/common/app-not-configured";
import { 
  Sparkles, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  UserCheck, 
  Globe, 
  ShieldCheck,
  AlertCircle
} from "lucide-react";

function SignInContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get("redirect") || "/dashboard";

  const {
    language,
    setLanguage,
    isConfigBroken,
    configInvalidVars,
    signInWithPassword,
    signInWithMagicLink,
    signInWithGoogle,
    enterGuestMode,
  } = useAuth();
  const t = translations[language];

  const [authMethod, setAuthMethod] = useState<"password" | "magic">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!email || !password) {
      setErrorMsg(t.invalidCredentials);
      return;
    }

    setIsSubmitting(true);
    const res = await signInWithPassword(email, password);
    setIsSubmitting(false);

    if (res.error) {
      setErrorMsg(res.error);
    } else {
      router.push(redirectPath);
    }
  };

  const handleMagicLinkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!email) {
      setErrorMsg(t.invalidEmail);
      return;
    }

    setIsSubmitting(true);
    const res = await signInWithMagicLink(email);
    setIsSubmitting(false);

    if (res.error) {
      setErrorMsg(res.error);
    } else {
      setSuccessMsg(t.resetSent);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setIsSubmitting(true);
    const res = await signInWithGoogle();
    setIsSubmitting(false);
    if (res.error) {
      setErrorMsg(res.error);
    } else {
      router.push(redirectPath);
    }
  };

  const handleGuestEntry = () => {
    enterGuestMode();
    router.push(redirectPath);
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
              onClick={() => setLanguage(lang)}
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
            {t.appName}
          </h1>
          <p className="text-sm text-gray-600 mt-1.5">
            {t.tagline}
          </p>
        </div>

        {/* Status Alerts */}
        {errorMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Tab switch between password and magic link */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            type="button"
            onClick={() => setAuthMethod("password")}
            className={`flex-1 pb-3 text-sm font-semibold border-b-2 transition-colors ${
              authMethod === "password"
                ? "border-saathi-500 text-saathi-600"
                : "border-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            {t.password}
          </button>
          <button
            type="button"
            onClick={() => setAuthMethod("magic")}
            className={`flex-1 pb-3 text-sm font-semibold border-b-2 transition-colors ${
              authMethod === "magic"
                ? "border-saathi-500 text-saathi-600"
                : "border-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            {t.magicLink}
          </button>
        </div>

        {authMethod === "password" ? (
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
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
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-medium text-gray-700">
                  {t.password}
                </label>
                <Link
                  href="/auth/forgot-password"
                  className="text-xs font-semibold text-saathi-600 hover:text-saathi-700"
                >
                  {t.forgotPassword}
                </Link>
              </div>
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

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 py-3.5 px-4 bg-saathi-500 hover:bg-saathi-600 active:translate-y-0.5 text-white font-bold rounded-2xl shadow-chunky transition-all flex items-center justify-center gap-2 text-base disabled:opacity-60"
            >
              <span>{isSubmitting ? "..." : t.signIn}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleMagicLinkSubmit} className="space-y-4">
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

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 py-3.5 px-4 bg-saathi-500 hover:bg-saathi-600 text-white font-bold rounded-2xl shadow-chunky transition-all flex items-center justify-center gap-2 text-base disabled:opacity-60"
            >
              <span>{isSubmitting ? "..." : t.sendMagicLink}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        )}

        {/* Divider */}
        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <span className="relative bg-white px-3 text-xs text-gray-400 font-medium">
            {t.orContinueWith}
          </span>
        </div>

        {/* Google Sign In */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={isSubmitting}
          className="w-full py-3 px-4 border border-gray-300 rounded-2xl bg-white hover:bg-gray-50 text-gray-700 font-semibold text-sm flex items-center justify-center gap-3 transition-colors shadow-sm disabled:opacity-60"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>{t.googleSignIn}</span>
        </button>

        {/* Guest / Demo Mode Button */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={handleGuestEntry}
            className="w-full py-3 px-4 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <UserCheck className="w-5 h-5 text-amber-600" />
            <span>{t.continueAsGuest}</span>
          </button>
          <p className="text-xs text-gray-500 text-center mt-2 px-2">
            {t.guestNotice}
          </p>
        </div>

        {/* Sign Up Link */}
        <div className="mt-6 text-center">
          <Link
            href="/auth/sign-up"
            className="text-sm font-semibold text-saathi-600 hover:text-saathi-700 transition-colors"
          >
            {t.noAccount}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-bold text-saathi-600">Loading...</div>}>
      <SignInContent />
    </Suspense>
  );
}
