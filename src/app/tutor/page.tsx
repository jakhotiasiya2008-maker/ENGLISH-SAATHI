"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import { SCENARIOS } from "@/lib/curriculum/data";
import {
  Bot,
  MessageSquare,
  Sparkles,
  ShoppingBag,
  Car,
  Stethoscope,
  Coffee,
  MapPin,
  Briefcase,
  Train,
  Shirt,
  Utensils,
  PhoneCall,
  ArrowRight
} from "lucide-react";

export default function TutorScenariosPage() {
  const { language } = useAuth();
  const t = translations[language];

  const getScenarioIcon = (id: string) => {
    switch (id) {
      case "scen_01":
        return ShoppingBag;
      case "scen_02":
        return Car;
      case "scen_03":
        return Stethoscope;
      case "scen_04":
        return Coffee;
      case "scen_05":
        return MapPin;
      case "scen_06":
        return Briefcase;
      case "scen_07":
        return Train;
      case "scen_08":
        return Shirt;
      case "scen_09":
        return Utensils;
      case "scen_10":
        return PhoneCall;
      default:
        return MessageSquare;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-20 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 shadow-card border border-saathi-200">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saathi-100 text-saathi-800 text-xs font-bold mb-2">
          <Bot className="w-3.5 h-3.5 text-saathi-600" />
          <span>{language === "marathi" ? "एआय संभाषण सराव" : "AI Roleplay"}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-navy-900">
          {language === "marathi" ? "साथी एआय शिक्षक" : language === "hindi" ? "साथी एआई शिक्षक" : "Saathi AI Tutor"}
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-2xl">
          {language === "marathi"
            ? "वास्तविक जीवनातील प्रसंग निवडा आणि इंग्रजीत संवाद साधण्याचा सराव करा. साथी तुम्हाला न घाबरवता मार्गदर्शन करेल."
            : "Choose a real-life situation to practice natural spoken English without fear."}
        </p>

        {/* Free Chat Hero Card */}
        <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-saathi-50 to-amber-50 border border-saathi-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-saathi-500 text-white flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-navy-900">
                {language === "marathi" ? "मुक्त संभाषण (Free Chat)" : "Free Conversation"}
              </h3>
              <p className="text-xs text-gray-500">
                {language === "marathi" ? "कोणत्याही विषयावर मुक्तपणे इंग्रजीत बोला." : "Chat freely on any daily topic."}
              </p>
            </div>
          </div>
          <Link
            href="/tutor/free-chat"
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-saathi-500 hover:bg-saathi-600 text-white font-bold text-xs shadow-sm"
          >
            <span>{language === "marathi" ? "संभाषण सुरू करा" : "Start Chat"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 10 Realistic Scenarios Grid */}
      <div>
        <h2 className="text-lg font-black text-navy-900 mb-3 px-1">
          {language === "marathi" ? "१० वास्तव जीवनातील संवाद (Roleplay Scenarios)" : "10 Real-life Scenarios"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SCENARIOS.map((scen) => {
            const Icon = getScenarioIcon(scen.id);

            return (
              <Link
                key={scen.id}
                href={`/tutor/${scen.id}`}
                className="bg-white rounded-3xl p-5 shadow-soft border border-gray-200/80 hover:border-saathi-300 hover:shadow-card transition-all flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-saathi-100 text-saathi-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 uppercase">
                      {scen.difficulty}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-base text-navy-900 group-hover:text-saathi-600 transition-colors">
                    {language === "marathi" ? scen.title_mr : language === "hindi" ? scen.title_hi : scen.title_en}
                  </h3>

                  <p className="text-xs text-gray-500 leading-relaxed">
                    {language === "marathi" ? scen.context_mr : language === "hindi" ? scen.context_hi : scen.context_en}
                  </p>
                </div>

                <div className="pt-4 mt-2 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-saathi-600">
                  <span>{language === "marathi" ? "सराव सुरू करा" : "Practice Now"}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
