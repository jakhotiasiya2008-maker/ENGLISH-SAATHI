"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import { GRAMMAR_CONCEPTS, GrammarConcept } from "@/lib/curriculum/data";
import {
  GraduationCap,
  Volume2,
  Lightbulb,
  CheckCircle,
  AlertTriangle,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export default function GrammarPage() {
  const { language } = useAuth();
  const t = translations[language];

  const [expandedId, setExpandedId] = useState<string>(GRAMMAR_CONCEPTS[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? "" : id));
  };

  const playAudio = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-IN";
      window.speechSynthesis.speak(utter);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-20 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 shadow-card border border-saathi-200">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saathi-100 text-saathi-800 text-xs font-bold mb-2">
          <GraduationCap className="w-3.5 h-3.5 text-saathi-600" />
          <span>{language === "marathi" ? "व्याकरण सोपे करून" : "Grammar Simplified"}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-navy-900">
          {language === "marathi" ? "सोपे इंग्रजी व्याकरण" : language === "hindi" ? "सरल अंग्रेजी व्याकरण" : "Simple English Grammar"}
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          {language === "marathi"
            ? "कठीण नियम पाठ करू नका. मातृभाषेतील संदर्भाने इंग्रजी रचनेचा फरक समजून घ्या."
            : language === "hindi"
            ? "कठिन नियम रटने की आवश्यकता नहीं। अपनी भाषा के संदर्भ से व्याकरण को समझें।"
            : "No dry formulas. Understand English grammar intuitively through contrastive tips."}
        </p>
      </div>

      {/* Grammar Cards List */}
      <div className="space-y-4">
        {GRAMMAR_CONCEPTS.map((concept, idx) => {
          const isExpanded = expandedId === concept.id;

          return (
            <div
              key={concept.id}
              className="bg-white rounded-3xl shadow-card border border-saathi-200 overflow-hidden transition-all"
            >
              <button
                type="button"
                onClick={() => toggleExpand(concept.id)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-saathi-50/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-saathi-100 text-saathi-700 font-extrabold text-sm flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="font-extrabold text-base sm:text-lg text-navy-900">
                      {concept.title_en}
                    </h3>
                    <p className="text-xs text-saathi-700 font-semibold mt-0.5">
                      {language === "marathi" ? concept.title_mr : concept.title_hi}
                    </p>
                  </div>
                </div>

                <div className="text-gray-400">
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {isExpanded && (
                <div className="px-5 pb-6 sm:px-6 space-y-4 border-t border-gray-100 pt-4">
                  {/* Formula Box */}
                  {concept.formula && (
                    <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 block mb-0.5">
                        रचना साचा (Formula)
                      </span>
                      <p className="font-mono font-bold text-sm text-amber-950">
                        {concept.formula}
                      </p>
                    </div>
                  )}

                  {/* Bilingual Explanation */}
                  <div className="text-sm text-gray-700 leading-relaxed font-medium">
                    {language === "marathi" ? concept.explanation_mr : language === "hindi" ? concept.explanation_hi : concept.explanation_en}
                  </div>

                  {/* Contrastive Error Avoidance Tip */}
                  <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-950 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <div className="text-xs font-semibold">
                      <span className="font-bold text-rose-700 block mb-0.5">
                        {language === "marathi" ? "चूक टाळा (Common Mistake):" : "Avoid this mistake:"}
                      </span>
                      {concept.contrastive_tips}
                    </div>
                  </div>

                  {/* Examples */}
                  <div className="space-y-2 pt-1">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
                      {language === "marathi" ? "उदाहरणे (Examples)" : "Examples"}
                    </span>
                    {concept.examples.map((ex, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between"
                      >
                        <div>
                          <p className="text-sm font-bold text-navy-900">
                            {ex.en}
                          </p>
                          <p className="text-xs text-gray-500">
                            {language === "marathi" ? ex.mr : ex.hi}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => playAudio(ex.en)}
                          className="p-2 text-saathi-600 hover:text-saathi-700"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
