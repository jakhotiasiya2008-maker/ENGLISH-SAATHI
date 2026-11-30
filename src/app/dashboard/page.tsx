"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import { LESSONS, DAILY_MISSIONS } from "@/lib/curriculum/data";
import {
  Flame,
  Zap,
  BookOpen,
  Puzzle,
  Bot,
  RotateCw,
  Bookmark,
  GraduationCap,
  ArrowRight,
  CheckCircle,
  PlayCircle,
  Sparkles,
  Trophy
} from "lucide-react";

export default function DashboardPage() {
  const { user, profile, stats, isGuest, language, guestProgress, updateGuestStats } = useAuth();
  const t = translations[language];

  // Determine current active lesson
  const completedLessonIds = isGuest
    ? guestProgress?.completed_lessons || []
    : [];

  const currentLesson =
    LESSONS.find((l) => !completedLessonIds.includes(l.id)) || LESSONS[0];

  const streak = stats?.current_streak || 1;
  const totalXp = stats?.total_xp || 0;
  const completedCount = completedLessonIds.length;

  const [claimedMissions, setClaimedMissions] = useState<string[]>([]);

  const handleClaimMission = (missionId: string, rewardXp: number) => {
    if (claimedMissions.includes(missionId)) return;
    setClaimedMissions((prev) => [...prev, missionId]);
    updateGuestStats(rewardXp);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-12 space-y-6">
      {/* Welcome & Motivational Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-saathi-500 via-amber-500 to-amber-600 rounded-3xl p-6 text-white shadow-card">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-100">
              {language === "marathi" ? "दैनंदिन प्रगती" : language === "hindi" ? "दैनिक प्रगति" : "Daily Progress"}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">
            {language === "marathi"
              ? `नमस्कार, ${profile?.display_name || user?.displayName || "विद्यार्थी मित्र"}!`
              : language === "hindi"
              ? `नमस्ते, ${profile?.display_name || user?.displayName || "साथी"}!`
              : `Hello, ${profile?.display_name || user?.displayName || "Friend"}!`}
          </h1>
          <p className="text-xs sm:text-sm text-amber-100 mt-1 max-w-md">
            {language === "marathi"
              ? "दररोज १० मिनिटे सराव केल्यास इंग्रजी बोलणे अगदी सोपे होते."
              : language === "hindi"
              ? "रोज १० मिनट अभ्यास करने से अंग्रेजी बोलना सहज हो जाता है।"
              : "Practicing 10 minutes every day makes speaking English easy and natural."}
          </p>
        </div>

        {/* Big Streak & XP Counter Pill */}
        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/20">
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-2 rounded-2xl">
            <Flame className="w-6 h-6 text-yellow-300 fill-yellow-300 animate-pulse" />
            <div className="text-left sm:text-right">
              <span className="text-lg font-black leading-none block">{streak}</span>
              <span className="text-[10px] text-amber-100 font-semibold uppercase">{t.daysStreak}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-2 rounded-2xl">
            <Zap className="w-5 h-5 text-yellow-300 fill-yellow-300" />
            <div className="text-left sm:text-right">
              <span className="text-lg font-black leading-none block">{totalXp}</span>
              <span className="text-[10px] text-amber-100 font-semibold uppercase">XP Earned</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Action Card: Continue Learning Next Lesson */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-card border border-saathi-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saathi-100 text-saathi-800 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-saathi-600" />
            <span>
              {language === "marathi" ? "पुढचा धडा" : language === "hindi" ? "अगला पाठ" : "Next Up"} • {currentLesson.module_name.split(":")[0]}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-navy-900">
            {language === "marathi" ? currentLesson.title_mr : language === "hindi" ? currentLesson.title_hi : currentLesson.title_en}
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 max-w-lg">
            {language === "marathi" ? currentLesson.description_mr : language === "hindi" ? currentLesson.description_hi : currentLesson.description_en}
          </p>
          <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 pt-1">
            <span>⭐ {currentLesson.xp_reward} XP Reward</span>
            <span>•</span>
            <span>⏱️ 5-8 मिनिटे</span>
          </div>
        </div>

        <Link
          href={`/learn/${currentLesson.id}`}
          className="inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-saathi-500 hover:bg-saathi-600 active:translate-y-0.5 text-white font-extrabold text-base shadow-chunky transition-all shrink-0"
        >
          <PlayCircle className="w-5 h-5" />
          <span>{t.continueLearning}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Quick Access Learning Hub Grid */}
      <div>
        <h2 className="text-lg font-black text-navy-900 mb-3 px-1">
          {language === "marathi" ? "अभ्यास कक्ष (Learning Hub)" : language === "hindi" ? "अभ्यास कक्ष (Learning Hub)" : "Learning Hub"}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {/* 1. All Lessons */}
          <Link
            href="/learn"
            className="p-4 sm:p-5 rounded-3xl bg-white border border-gray-200/80 hover:border-saathi-300 shadow-soft hover:shadow-card transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm sm:text-base text-navy-900">
              {language === "marathi" ? "सर्व धडे" : language === "hindi" ? "सभी पाठ" : "All Lessons"}
            </h3>
            <span className="text-xs text-gray-500 block mt-0.5">
              {completedCount} / {LESSONS.length} {language === "marathi" ? "पूर्ण" : language === "hindi" ? "पूरे" : "done"}
            </span>
          </Link>

          {/* 2. Sentence Builder */}
          <Link
            href="/builder"
            className="p-4 sm:p-5 rounded-3xl bg-white border border-gray-200/80 hover:border-saathi-300 shadow-soft hover:shadow-card transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-saathi-100 text-saathi-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Puzzle className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm sm:text-base text-navy-900">
              {t.navBuilder}
            </h3>
            <span className="text-xs text-gray-500 block mt-0.5">
              {language === "marathi" ? "शब्द जोडून वाक्य बनवा" : language === "hindi" ? "शब्द जोड़कर वाक्य बनाएँ" : "Tile Arranging"}
            </span>
          </Link>

          {/* 3. AI Saathi Tutor Roleplay */}
          <Link
            href="/tutor"
            className="p-4 sm:p-5 rounded-3xl bg-white border border-gray-200/80 hover:border-saathi-300 shadow-soft hover:shadow-card transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm sm:text-base text-navy-900">
              {t.navTutor}
            </h3>
            <span className="text-xs text-gray-500 block mt-0.5">
              {language === "marathi" ? "१० वास्तव जीवनातील संवाद" : language === "hindi" ? "१० व्यावहारिक संवाद" : "10 AI Scenarios"}
            </span>
          </Link>

          {/* 4. Spaced Repetition Revision */}
          <Link
            href="/practice"
            className="p-4 sm:p-5 rounded-3xl bg-white border border-gray-200/80 hover:border-saathi-300 shadow-soft hover:shadow-card transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <RotateCw className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm sm:text-base text-navy-900">
              {language === "marathi" ? "उजळणी (Flashcards)" : language === "hindi" ? "दोहराव (Flashcards)" : "SRS Flashcards"}
            </h3>
            <span className="text-xs text-gray-500 block mt-0.5">
              {language === "marathi" ? "विसरण्यापूर्वी सराव" : language === "hindi" ? "भूलने से पहले अभ्यास" : "Daily Memory"}
            </span>
          </Link>

          {/* 5. Personal Dictionary */}
          <Link
            href="/dictionary"
            className="p-4 sm:p-5 rounded-3xl bg-white border border-gray-200/80 hover:border-saathi-300 shadow-soft hover:shadow-card transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Bookmark className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm sm:text-base text-navy-900">
              {t.navDictionary}
            </h3>
            <span className="text-xs text-gray-500 block mt-0.5">
              {language === "marathi" ? "जतन केलेले शब्द" : language === "hindi" ? "सहेजे गए शब्द" : "Saved Words"}
            </span>
          </Link>

          {/* 6. Grammar Concepts */}
          <Link
            href="/grammar"
            className="p-4 sm:p-5 rounded-3xl bg-white border border-gray-200/80 hover:border-saathi-300 shadow-soft hover:shadow-card transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm sm:text-base text-navy-900">
              {language === "marathi" ? "व्याकरण नियम" : language === "hindi" ? "व्याकरण नियम" : "Grammar Rules"}
            </h3>
            <span className="text-xs text-gray-500 block mt-0.5">
              {language === "marathi" ? "१० सोप्या संकल्पना" : language === "hindi" ? "१० सरल नियम" : "10 Key Concepts"}
            </span>
          </Link>
        </div>
      </div>

      {/* Daily Missions Card */}
      <div className="bg-white rounded-3xl p-6 shadow-card border border-saathi-200/80">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h2 className="font-bold text-base text-navy-900">
              {t.dailyMissions}
            </h2>
          </div>
          <span className="text-xs font-semibold text-gray-500">
            {language === "marathi" ? "दररोज रिफ्रेश होते" : language === "hindi" ? "रोज रीसेट होता है" : "Refreshes daily"}
          </span>
        </div>

        <div className="space-y-3">
          {DAILY_MISSIONS.map((m) => {
            const isClaimed = claimedMissions.includes(m.id);
            return (
              <div
                key={m.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-saathi-50/50 border border-saathi-100"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center ${
                      isClaimed
                        ? "bg-emerald-500 text-white"
                        : "bg-saathi-200 text-saathi-800"
                    }`}
                  >
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-navy-900">
                      {language === "marathi" ? m.title_mr : language === "hindi" ? m.title_hi : m.title_en}
                    </h4>
                    <span className="text-[11px] text-gray-500 font-medium">
                      +{m.xp_reward} XP
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isClaimed}
                  onClick={() => handleClaimMission(m.id, m.xp_reward)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isClaimed
                      ? "bg-gray-100 text-gray-400 cursor-default"
                      : "bg-saathi-500 hover:bg-saathi-600 active:translate-y-0.5 text-white shadow-sm"
                  }`}
                >
                  {isClaimed
                    ? (language === "marathi" ? "मिळाले" : language === "hindi" ? "मिला" : "Claimed")
                    : (language === "marathi" ? "जमा करा" : language === "hindi" ? "प्राप्त करें" : "Claim")}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
