"use client";

import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Language } from "@/lib/i18n/translations";

interface AppNotConfiguredNoticeProps {
  language: Language;
  missingHint?: string[];
}

export function AppNotConfiguredNotice({ language, missingHint = [] }: AppNotConfiguredNoticeProps) {
  const title =
    language === "marathi"
      ? "अ‍ॅप सेटिंग्ज अपूर्ण आहेत (App not configured)"
      : language === "hindi"
      ? "ऐप कॉन्फ़िगरेशन अधूरा है (App not configured)"
      : "App not configured";

  const description =
    language === "marathi"
      ? "सर्व्हर किंवा Firebase सेटिंग्ज सध्या उपलब्ध नाहीत. कृपया Vercel आणि Firebase एनव्हायर्नमेंट व्हेरिएबल्स तपासा."
      : language === "hindi"
      ? "सर्वर या Firebase सेटिंग्स अभी उपलब्ध नहीं हैं। कृपया Vercel और Firebase एनवायरनमेंट वेरिएबल्स जांचें।"
      : "Required Firebase environment configuration is missing or invalid in production. Please check Vercel environment variables and redeploy.";

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-rose-50/40 flex flex-col justify-center py-8 px-4">
      <div className="max-w-md w-full mx-auto bg-white rounded-3xl shadow-card border border-amber-200 p-6 sm:p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 mb-4">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-extrabold text-navy-900 mb-2">{title}</h1>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">{description}</p>

        {missingHint.length > 0 && (
          <div className="text-left bg-gray-50 border border-gray-200 rounded-2xl p-3.5 mb-5">
            <p className="text-xs font-bold text-gray-700 mb-1.5">Configuration checks:</p>
            <ul className="text-xs text-rose-700 font-mono space-y-1">
              {missingHint.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        )}

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="w-full py-3 px-4 bg-saathi-500 hover:bg-saathi-600 text-white font-bold rounded-2xl shadow-chunky transition-all flex items-center justify-center gap-2 text-sm"
        >
          <RefreshCw className="w-4 h-4" />
          <span>{language === "marathi" ? "पुन्हा प्रयत्न करा" : language === "hindi" ? "पुनः प्रयास करें" : "Retry"}</span>
        </button>
      </div>
    </div>
  );
}
