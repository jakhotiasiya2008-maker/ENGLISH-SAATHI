"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import { ShieldCheck, ArrowLeft, Lock, Database, EyeOff, CheckCircle } from "lucide-react";

export default function PrivacyPage() {
  const { language } = useAuth();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-20 space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-saathi-200">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-saathi-600 hover:text-saathi-700 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === "marathi" ? "परत जा" : "Back"}</span>
        </Link>

        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="w-6 h-6 text-saathi-600" />
          <h1 className="text-2xl sm:text-3xl font-black text-navy-900">
            {language === "marathi" ? "गोपनीयता धोरण (Privacy Policy)" : "Privacy Policy"}
          </h1>
        </div>

        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
          {language === "marathi"
            ? "इंग्लिश साथी आपल्या खाजगी माहितीचा सन्मान करतो. आम्ही केवळ आपला अभ्यास सुरक्षित ठेवण्यासाठी आवश्यक तेवढीच माहिती वापरतो."
            : "English Saathi respects your privacy. We only collect data necessary to help you learn spoken English."}
        </p>

        <div className="space-y-5 text-sm text-gray-700">
          <div className="p-4 rounded-2xl bg-saathi-50/60 border border-saathi-100 flex items-start gap-3">
            <Lock className="w-5 h-5 text-saathi-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-extrabold text-navy-900 mb-0.5">
                {language === "marathi" ? "१. आवाजाचे रेकॉर्डिंग (Voice & Speech)" : "1. Voice & Speech Privacy"}
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed">
                {language === "marathi"
                  ? "मायक्रोफोन परवानगी केवळ आपण स्वतः बटण दाबल्यावरच घेतली जाते. आवाजाचे कोणतेही रेकॉर्डिंग आपल्या परवानगीशिवाय सर्व्हरवर सेव्ह केले जात नाही."
                  : "Microphone access is only activated when you explicitly tap the speak button. No voice audio is recorded or stored without explicit opt-in."}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-saathi-50/60 border border-saathi-100 flex items-start gap-3">
            <Database className="w-5 h-5 text-saathi-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-extrabold text-navy-900 mb-0.5">
                {language === "marathi" ? "२. अभ्यासाची प्रगती व सुरक्षितता" : "2. Progress & Storage"}
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed">
                {language === "marathi"
                  ? "आपले पूर्ण झालेले धडे, XP गुण, आणि जतन केलेले शब्द सुरक्षित डेटाबेसवर (Row Level Security) जतन केले जातात. आपण कधीही 'माझा डेटा डाउनलोड करा' करू शकता किंवा खाते हटवू शकता."
                  : "Your completed lessons, XP, and personal dictionary are stored safely under Row Level Security. You can download or delete your data at any time from your Profile."}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-saathi-50/60 border border-saathi-100 flex items-start gap-3">
            <EyeOff className="w-5 h-5 text-saathi-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-extrabold text-navy-900 mb-0.5">
                {language === "marathi" ? "३. जाहिराती नाहीत आणि डेटा विक्री नाही" : "3. No Ads, No Data Selling"}
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed">
                {language === "marathi"
                  ? "आम्ही आपली कोणतीही माहिती कोणत्याही जाहिरात कंपनीला विकत नाही. ॲप पूर्णपणे सुरक्षित व शिक्षणासाठी समर्पित आहे."
                  : "We do not sell personal data to advertisers. The platform is dedicated to learning without intrusive tracking."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
