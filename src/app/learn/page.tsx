"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import { LESSONS } from "@/lib/curriculum/data";
import {
  BookOpen,
  CheckCircle,
  PlayCircle,
  Lock,
  ArrowRight,
  Sparkles,
  Award
} from "lucide-react";

export default function LearnCurriculumPage() {
  const { language, isGuest, guestProgress } = useAuth();
  const t = translations[language];

  const completedLessonIds = isGuest
    ? guestProgress?.completed_lessons || []
    : [];

  const [selectedLevel, setSelectedLevel] = useState<string>("all");

  // Group lessons by module_name
  const modules = Array.from(new Set(LESSONS.map((l) => l.module_name)));

  const filteredModules = modules.map((mod) => {
    const lessonsInMod = LESSONS.filter((l) => l.module_name === mod);
    if (selectedLevel === "all") return { module: mod, lessons: lessonsInMod };
    return {
      module: mod,
      lessons: lessonsInMod.filter((l) => l.level === selectedLevel),
    };
  }).filter((group) => group.lessons.length > 0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 shadow-card border border-saathi-200">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saathi-100 text-saathi-800 text-xs font-bold mb-2">
          <BookOpen className="w-3.5 h-3.5 text-saathi-600" />
          <span>{language === "marathi" ? "संपूर्ण अभ्यासक्रम" : language === "hindi" ? "पूरा पाठ्यक्रम" : "Full Curriculum"}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-navy-900">
          {language === "marathi" ? "इंग्रजी धडे आणि सराव" : language === "hindi" ? "अंग्रेजी पाठ और अभ्यास" : "English Lessons & Practice"}
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          {language === "marathi"
            ? "दररोज १ धडा पूर्ण करा. प्रत्येक धड्यात शब्द, वाक्यरचना आणि छोटी प्रश्नमंजुषा आहे."
            : language === "hindi"
            ? "रोज १ पाठ पूरा करें। प्रत्येक पाठ में शब्द, वाक्य रचना और प्रश्नोत्तरी शामिल है।"
            : "Complete 1 lesson daily. Each lesson includes words, sentence formulas, and an interactive quiz."}
        </p>

        {/* Level Filter Tabs */}
        <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100 overflow-x-auto pb-1">
          {[
            { id: "all", label: language === "marathi" ? "सर्व (All)" : language === "hindi" ? "सभी (All)" : "All Levels" },
            { id: "beginner", label: language === "marathi" ? "सुरुवात (Beginner)" : language === "hindi" ? "शुरुआती (Beginner)" : "Beginner" },
            { id: "elementary", label: language === "marathi" ? "मध्यम (Elementary)" : language === "hindi" ? "माध्यमिक (Elementary)" : "Elementary" },
            { id: "intermediate", label: language === "marathi" ? "प्रगत (Intermediate)" : language === "hindi" ? "उन्नत (Intermediate)" : "Intermediate" },
          ].map((lvl) => (
            <button
              key={lvl.id}
              onClick={() => setSelectedLevel(lvl.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 ${
                selectedLevel === lvl.id
                  ? "bg-saathi-500 text-white shadow-sm"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Modules List */}
      <div className="space-y-6">
        {filteredModules.map((group, idx) => (
          <div key={group.module} className="bg-white rounded-3xl p-5 sm:p-6 shadow-soft border border-gray-200/80">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-lg bg-saathi-500 text-white flex items-center justify-center font-bold text-xs">
                {idx + 1}
              </span>
              <h2 className="font-extrabold text-base sm:text-lg text-navy-900">
                {group.module}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {group.lessons.map((lesson) => {
                const isCompleted = completedLessonIds.includes(lesson.id);

                return (
                  <Link
                    key={lesson.id}
                    href={`/learn/${lesson.id}`}
                    className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 group ${
                      isCompleted
                        ? "bg-emerald-50/50 border-emerald-200 hover:border-emerald-300"
                        : "bg-white hover:bg-saathi-50/40 border-gray-200 hover:border-saathi-300"
                    }`}
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-saathi-600">
                          {language === "marathi" ? `धडा ${lesson.sequence_order}` : language === "hindi" ? `पाठ ${lesson.sequence_order}` : `Lesson ${lesson.sequence_order}`}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-semibold uppercase">
                          {lesson.level}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm sm:text-base text-navy-900 group-hover:text-saathi-600 transition-colors">
                        {language === "marathi" ? lesson.title_mr : language === "hindi" ? lesson.title_hi : lesson.title_en}
                      </h3>

                      <p className="text-xs text-gray-500 line-clamp-2">
                        {language === "marathi" ? lesson.description_mr : language === "hindi" ? lesson.description_hi : lesson.description_en}
                      </p>

                      <div className="flex items-center gap-3 pt-1 text-[11px] text-gray-400 font-semibold">
                        <span>⭐ +{lesson.xp_reward} XP</span>
                      </div>
                    </div>

                    <div className="pt-1 shrink-0">
                      {isCompleted ? (
                        <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                          <CheckCircle className="w-5 h-5" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-saathi-100 text-saathi-600 flex items-center justify-center group-hover:bg-saathi-500 group-hover:text-white transition-all shadow-sm">
                          <PlayCircle className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
