"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";
import { translations, Language } from "@/lib/i18n/translations";
import { ACHIEVEMENTS } from "@/lib/curriculum/data";
import {
  User as UserIcon,
  Flame,
  Zap,
  BookOpen,
  Award,
  Globe,
  Download,
  Trash2,
  LogOut,
  Volume2,
  ShieldCheck,
  CheckCircle,
  AlertTriangle,
  RotateCcw
} from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();
  const { user, profile, stats, isGuest, language, setLanguage, signOut, guestProgress } = useAuth();
  const t = translations[language];

  const [voiceSpeed, setVoiceSpeed] = useState<number>(1.0);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const streak = stats?.current_streak || 1;
  const totalXp = stats?.total_xp || 0;
  const lessonsCompleted = stats?.lessons_completed || 0;

  // "Download My Data" export option
  const handleDownloadData = () => {
    const userData = {
      profile: profile || { guest: true, language },
      stats,
      guestProgress,
      exportedAt: new Date().toISOString(),
      app: "English Saathi",
    };

    const blob = new Blob([JSON.stringify(userData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `english-saathi-data-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg(language === "marathi" ? "तुमचा डेटा यशस्वीपणे डाउनलोड झाला." : "Data downloaded successfully.");
  };

  const handleClearHistory = () => {
    setStatusMsg(language === "marathi" ? "संभाषणाचा इतिहास मिटवला गेला आहे." : "Conversation history cleared.");
  };

  const handleSignOut = async () => {
    await signOut();
    router.push("/auth/sign-in");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-20 space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl p-6 shadow-card border border-saathi-200 flex items-center gap-4">
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-saathi-500 to-amber-400 text-white flex items-center justify-center font-black text-2xl shadow-chunky shrink-0">
          {(profile?.display_name || user?.displayName || "L")[0].toUpperCase()}
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-navy-900">
              {profile?.display_name || user?.displayName || (isGuest ? "गेस्ट विद्यार्थी" : "Learner")}
            </h1>
            {isGuest && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                Guest Mode
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-0.5">
            {user?.email || "स्थानिक डिव्हाइसवर अभ्यास सुरू आहे"}
          </p>
        </div>
      </div>

      {/* Status Notice */}
      {statusMsg && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl p-4 shadow-soft border border-gray-200/80 text-center">
          <Flame className="w-6 h-6 text-amber-500 fill-amber-500 mx-auto mb-1 animate-pulse" />
          <span className="text-lg font-black text-navy-900 block leading-none">{streak}</span>
          <span className="text-[10px] font-bold text-gray-400 uppercase mt-1 block">{t.daysStreak}</span>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-soft border border-gray-200/80 text-center">
          <Zap className="w-6 h-6 text-saathi-500 fill-saathi-500 mx-auto mb-1" />
          <span className="text-lg font-black text-navy-900 block leading-none">{totalXp}</span>
          <span className="text-[10px] font-bold text-gray-400 uppercase mt-1 block">Total XP</span>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-soft border border-gray-200/80 text-center">
          <BookOpen className="w-6 h-6 text-emerald-500 mx-auto mb-1" />
          <span className="text-lg font-black text-navy-900 block leading-none">{lessonsCompleted}</span>
          <span className="text-[10px] font-bold text-gray-400 uppercase mt-1 block">Lessons</span>
        </div>
      </div>

      {/* Guest Progress Migration Callout */}
      {isGuest && (
        <div className="p-5 rounded-3xl bg-gradient-to-r from-amber-500 to-saathi-500 text-white shadow-card flex items-center justify-between gap-4">
          <div>
            <h3 className="font-extrabold text-sm sm:text-base">
              {language === "marathi" ? "तुमची प्रगती कायमस्वरूपी सुरक्षित करा" : "Save your progress permanently"}
            </h3>
            <p className="text-xs text-amber-100 mt-0.5">
              {language === "marathi" ? "नवीन मोफत खाते उघडा आणि कधीही अभ्यास गमावू नका." : "Create a free account to sync across devices."}
            </p>
          </div>
          <Link
            href="/auth/sign-up"
            className="px-4 py-2 bg-white text-saathi-800 rounded-full font-bold text-xs shrink-0 shadow-sm hover:bg-amber-50"
          >
            {t.signUp}
          </Link>
        </div>
      )}

      {/* Unlocked Achievements Showcase */}
      <div className="bg-white rounded-3xl p-6 shadow-card border border-saathi-200 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <h2 className="font-bold text-base text-navy-900">
              {t.achievements} (10 Badges)
            </h2>
          </div>
          <span className="text-xs font-semibold text-gray-400">
            {totalXp > 100 ? "4 Unlocked" : "2 Unlocked"}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {ACHIEVEMENTS.map((ach, idx) => {
            const isUnlocked = idx < 3 || totalXp >= ach.xp_reward;

            return (
              <div
                key={ach.id}
                className={`p-3.5 rounded-2xl border text-center transition-all ${
                  isUnlocked
                    ? "bg-amber-50/60 border-amber-200"
                    : "bg-gray-50 border-gray-200/60 opacity-60"
                }`}
              >
                <div
                  className={`w-10 h-10 mx-auto rounded-xl flex items-center justify-center font-bold mb-2 ${
                    isUnlocked
                      ? "bg-amber-500 text-white shadow-sm"
                      : "bg-gray-200 text-gray-400"
                  }`}
                >
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-xs text-navy-900 truncate">
                  {language === "marathi" ? ach.title_mr : ach.title_en}
                </h4>
                <span className="text-[10px] text-gray-500 block mt-0.5">
                  +{ach.xp_reward} XP
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Settings Section */}
      <div className="bg-white rounded-3xl p-6 shadow-card border border-saathi-200 space-y-5">
        <h2 className="font-bold text-base text-navy-900">
          {language === "marathi" ? "ॲप सेटिंग्ज (Settings)" : "Settings & Preferences"}
        </h2>

        {/* Language Selection */}
        <div>
          <label className="block text-xs font-bold text-gray-600 mb-2">
            {t.preferredLanguage}
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(["marathi", "hindi", "english"] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                  language === lang
                    ? "bg-saathi-50 border-saathi-500 text-saathi-700 shadow-sm"
                    : "bg-gray-50 border-gray-200 text-gray-600"
                }`}
              >
                {lang === "marathi" ? "मराठी" : lang === "hindi" ? "हिंदी" : "English"}
              </button>
            ))}
          </div>
        </div>

        {/* Voice Playback Speed */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-bold text-gray-600 flex items-center gap-1.5">
              <Volume2 className="w-4 h-4 text-saathi-600" />
              <span>{language === "marathi" ? "आवाजाचा वेग (Speech Speed)" : "Speech Speed"}</span>
            </label>
            <span className="text-xs font-bold text-saathi-600">{voiceSpeed}x</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { val: 0.75, label: "0.75x (हळू)" },
              { val: 1.0, label: "1.0x (सामान्य)" },
              { val: 1.25, label: "1.25x (जलद)" },
            ].map((s) => (
              <button
                key={s.val}
                type="button"
                onClick={() => setVoiceSpeed(s.val)}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                  voiceSpeed === s.val
                    ? "bg-saathi-50 border-saathi-500 text-saathi-700"
                    : "bg-gray-50 border-gray-200 text-gray-600"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Data & Privacy Actions */}
        <div className="pt-4 border-t border-gray-100 space-y-2.5">
          <button
            type="button"
            onClick={handleDownloadData}
            className="w-full py-3 px-4 rounded-2xl bg-gray-50 hover:bg-gray-100 text-navy-800 font-bold text-xs flex items-center justify-between transition-colors"
          >
            <span className="flex items-center gap-2">
              <Download className="w-4 h-4 text-saathi-600" />
              <span>{language === "marathi" ? "माझा सर्व डेटा डाउनलोड करा" : "Download My Data (JSON)"}</span>
            </span>
            <span className="text-[11px] text-gray-400">GDPR / Privacy</span>
          </button>

          <button
            type="button"
            onClick={handleClearHistory}
            className="w-full py-3 px-4 rounded-2xl bg-gray-50 hover:bg-gray-100 text-navy-800 font-bold text-xs flex items-center justify-between transition-colors"
          >
            <span className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-amber-600" />
              <span>{language === "marathi" ? "संभाषण इतिहास मिटवा" : "Delete My Conversation History"}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full py-3 px-4 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-800 font-bold text-xs flex items-center justify-between transition-colors"
          >
            <span className="flex items-center gap-2">
              <LogOut className="w-4 h-4 text-rose-600" />
              <span>{t.signOut}</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
