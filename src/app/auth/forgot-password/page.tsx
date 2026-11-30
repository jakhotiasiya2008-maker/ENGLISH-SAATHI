"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import { auth } from "@/lib/firebase/config";
import { sendPasswordResetEmail } from "firebase/auth";
import { Sparkles, Mail, ArrowRight, ArrowLeft, ShieldCheck, AlertCircle } from "lucide-react";

export default function ForgotPasswordPage() {
  const { language } = useAuth();
  const t = translations[language];

  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!email) {
      setErrorMsg(t.invalidEmail);
      return;
    }

    if (!auth) {
      // Demo / offline mode
      setSuccessMsg(t.resetSent);
      return;
    }

    setIsSubmitting(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setSuccessMsg(t.resetSent);
    } catch (err: any) {
      if (err.code === "auth/user-not-found") {
        setErrorMsg(language === "marathi" ? "हा ईमेल सापडला नाही." : language === "hindi" ? "यह ईमेल नहीं मिला।" : "User with this email not found.");
      } else if (err.code === "auth/invalid-email") {
        setErrorMsg(t.invalidEmail);
      } else {
        setErrorMsg(err?.message || t.somethingWentWrong);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-saathi-50 via-white to-saathi-100/40 flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto bg-white rounded-3xl shadow-card border border-saathi-200/80 p-6 sm:p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-saathi-500 to-amber-400 text-white shadow-chunky mb-3">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-navy-900 tracking-tight">
            {t.resetPassword}
          </h1>
          <p className="text-sm text-gray-600 mt-1.5">
            {language === "marathi"
              ? "आपला ईमेल टाका, आम्ही पासवर्ड बदलण्याची लिंक पाठवू."
              : language === "hindi"
              ? "अपना ईमेल दर्ज करें, हम पासवर्ड बदलने का लिंक भेजेंगे।"
              : "Enter your email to receive a secure password reset link."}
          </p>
        </div>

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

        <form onSubmit={handleSubmit} className="space-y-4">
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
            className="w-full mt-2 py-3.5 px-4 bg-saathi-500 hover:bg-saathi-600 active:translate-y-0.5 text-white font-bold rounded-2xl shadow-chunky transition-all flex items-center justify-center gap-2 text-base disabled:opacity-60"
          >
            <span>{isSubmitting ? "..." : t.resetPassword}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/auth/sign-in"
            className="inline-flex items-center gap-2 text-sm font-semibold text-saathi-600 hover:text-saathi-700"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.signIn}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
