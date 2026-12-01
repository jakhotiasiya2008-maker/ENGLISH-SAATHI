"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import { auth } from "@/lib/firebase/config";
import { confirmPasswordReset, updatePassword } from "firebase/auth";
import { mapFirebaseAuthError, reportAuthErrorToServer } from "@/lib/auth/firebase-errors";
import { Sparkles, Lock, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const oobCode = searchParams.get("oobCode");

  const { language } = useAuth();
  const t = translations[language];

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (password.length < 6) {
      setErrorMsg(t.weakPassword);
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg(
        language === "marathi"
          ? "दोन्ही पासवर्ड जुळत नाहीत."
          : language === "hindi"
          ? "दोनों पासवर्ड मेल नहीं खाते।"
          : "Passwords do not match."
      );
      return;
    }

    if (!auth) {
      // Local demo mode
      setSuccessMsg(
        language === "marathi"
          ? "पासवर्ड यशस्वीपणे बदलला!"
          : language === "hindi"
          ? "पासवर्ड सफलतापूर्वक बदल गया!"
          : "Password updated successfully!"
      );
      setTimeout(() => router.push("/dashboard"), 1500);
      return;
    }

    setIsSubmitting(true);
    try {
      if (oobCode) {
        await confirmPasswordReset(auth, oobCode, password);
      } else if (auth.currentUser) {
        await updatePassword(auth.currentUser, password);
      } else {
        throw new Error(
          language === "marathi"
            ? "रिसेट कोड सापडला नाही. कृपया पुन्हा पासवर्ड रीसेट लिंक मागवा."
            : language === "hindi"
            ? "रीसेट कोड नहीं मिला। कृपया पुनः पासवर्ड रीसेट लिंक का अनुरोध करें।"
            : "No reset code found. Please request a new password reset link."
        );
      }

      setSuccessMsg(
        language === "marathi"
          ? "पासवर्ड यशस्वीपणे बदलला!"
          : language === "hindi"
          ? "पासवर्ड सफलतापूर्वक बदल गया!"
          : "Password updated successfully!"
      );
      setTimeout(() => {
        router.push("/auth/sign-in");
      }, 1500);
    } catch (err: unknown) {
      const mapped = mapFirebaseAuthError(err, language);
      reportAuthErrorToServer("reset-password", mapped.code);
      setErrorMsg(mapped.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto bg-white rounded-3xl shadow-card border border-saathi-200/80 p-6 sm:p-8">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-saathi-500 to-amber-400 text-white shadow-chunky mb-3">
          <Sparkles className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-extrabold text-navy-900 tracking-tight">
          {t.resetPassword}
        </h1>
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
            {language === "marathi" ? "नवीन पासवर्ड" : language === "hindi" ? "नया पासवर्ड" : "New Password"}
          </label>
          <div className="relative">
            <Lock className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-base text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-saathi-500/30 focus:border-saathi-500 transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            {language === "marathi" ? "पासवर्डची पुष्टी करा" : language === "hindi" ? "पासवर्ड की पुष्टि करें" : "Confirm Password"}
          </label>
          <div className="relative">
            <Lock className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-base text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-saathi-500/30 focus:border-saathi-500 transition-all"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-2 py-3.5 px-4 bg-saathi-500 hover:bg-saathi-600 active:translate-y-0.5 text-white font-bold rounded-2xl shadow-chunky transition-all flex items-center justify-center gap-2 text-base disabled:opacity-60"
        >
          <span>{isSubmitting ? "..." : t.submit}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-saathi-50 via-white to-saathi-100/40 flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      <Suspense fallback={<div className="text-center text-gray-500">Loading...</div>}>
        <ResetPasswordForm />
      </Suspense>
    </div>
  );
}
