"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { isSignInWithEmailLink, signInWithEmailLink } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase/config";
import { useAuth } from "@/lib/auth/auth-context";
import { mapFirebaseAuthError, reportAuthErrorToServer } from "@/lib/auth/firebase-errors";
import { Sparkles, AlertCircle, Mail, ArrowRight } from "lucide-react";

export default function AuthCallbackPage() {
  const router = useRouter();
  const { language } = useAuth();

  const [status, setStatus] = useState<"verifying" | "need-email" | "error">("verifying");
  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const completeSignIn = async (emailToUse: string) => {
    if (!auth) {
      const mapped = mapFirebaseAuthError({ code: "auth/invalid-api-key" }, language);
      setErrorMsg(mapped.message);
      setStatus("error");
      return;
    }

    try {
      const cred = await signInWithEmailLink(auth, emailToUse, window.location.href);
      window.localStorage.removeItem("emailForSignIn");

      if (db) {
        const profileRef = doc(db, "profiles", cred.user.uid);
        const snap = await getDoc(profileRef);
        if (!snap.exists()) {
          await setDoc(profileRef, {
            id: cred.user.uid,
            display_name: cred.user.displayName || emailToUse.split("@")[0] || "Learner",
            email: cred.user.email || emailToUse,
            explanation_language: language,
            current_level: "beginner",
            timezone: "Asia/Kolkata",
            created_at: serverTimestamp(),
            updated_at: serverTimestamp(),
          });
          await setDoc(doc(db, "user_stats", cred.user.uid), {
            user_id: cred.user.uid,
            total_xp: 0,
            current_streak: 1,
            highest_streak: 1,
            lessons_completed: 0,
            words_learned: 0,
            last_active_date: new Date().toISOString().split("T")[0],
            updated_at: serverTimestamp(),
          });
        }
      }

      document.cookie = `saathi_auth_uid=${cred.user.uid}; path=/; max-age=2592000; SameSite=Lax`;
      document.cookie = "saathi_guest_mode=false; path=/; max-age=0";
      const idToken = await cred.user.getIdToken();
      await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      }).catch(() => {});

      router.replace("/dashboard");
    } catch (err: unknown) {
      const mapped = mapFirebaseAuthError(err, language);
      reportAuthErrorToServer("callback", mapped.code);
      setErrorMsg(mapped.message);
      setStatus("error");
    }
  };

  useEffect(() => {
    if (!auth) {
      router.replace("/auth/sign-in");
      return;
    }

    if (!isSignInWithEmailLink(auth, window.location.href)) {
      router.replace("/dashboard");
      return;
    }

    const storedEmail = window.localStorage.getItem("emailForSignIn");
    if (!storedEmail) {
      setStatus("need-email");
      return;
    }

    void completeSignIn(storedEmail);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("verifying");
    await completeSignIn(email.trim());
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-saathi-50 via-white to-saathi-100/40 flex flex-col justify-center py-8 px-4">
      <div className="max-w-md w-full mx-auto bg-white rounded-3xl shadow-card border border-saathi-200/80 p-6 sm:p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-saathi-500 to-amber-400 text-white shadow-chunky mb-4">
          <Sparkles className="w-8 h-8" />
        </div>

        {status === "verifying" && (
          <p className="text-base font-semibold text-navy-900">
            {language === "marathi"
              ? "तुमचे खाते तपासत आहोत..."
              : language === "hindi"
              ? "आपका खाता सत्यापित हो रहा है..."
              : "Completing your sign-in..."}
          </p>
        )}

        {status === "need-email" && (
          <form onSubmit={handleEmailSubmit} className="space-y-4 text-left mt-2">
            <p className="text-sm text-gray-600 text-center">
              {language === "marathi"
                ? "पुष्टीकरणासाठी कृपया तुमचा ईमेल पुन्हा टाका."
                : language === "hindi"
                ? "पुष्टि के लिए कृपया अपना ईमेल फिर से दर्ज करें।"
                : "Please enter your email address to confirm sign-in."}
            </p>
            <div className="relative">
              <Mail className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@gmail.com"
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-saathi-500/30 focus:border-saathi-500"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 px-4 bg-saathi-500 hover:bg-saathi-600 text-white font-bold rounded-2xl shadow-chunky flex items-center justify-center gap-2"
            >
              <span>Continue</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        )}

        {status === "error" && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5 text-left">
              <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
            <Link
              href="/auth/sign-in"
              className="inline-flex items-center justify-center w-full py-3 px-4 bg-saathi-500 text-white font-bold rounded-2xl"
            >
              Back to Sign In
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
