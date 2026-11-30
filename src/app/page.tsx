"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";
import { translations, Language } from "@/lib/i18n/translations";
import {
  Sparkles,
  Volume2,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Puzzle,
  BookOpen,
  Award,
  Globe,
  Clock,
  Heart
} from "lucide-react";

export default function LandingOnboardingPage() {
  const router = useRouter();
  const { language, setLanguage, enterGuestMode } = useAuth();
  const t = translations[language];

  const [selectedGoal, setSelectedGoal] = useState<number>(10);
  const [isPlayingWelcomeAudio, setIsPlayingWelcomeAudio] = useState(false);

  // Play a welcoming TTS audio greeting in English + Marathi/Hindi
  const handlePlayGreeting = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsPlayingWelcomeAudio(true);

      const text =
        language === "marathi"
          ? "Namaste! Hello! I am your English Saathi. Let us speak English together with confidence!"
          : language === "hindi"
          ? "Namaste! Hello! I am your English Saathi. Let us speak English together with confidence!"
          : "Hello! Welcome to English Saathi. Let us learn spoken English together!";

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-IN";
      utterance.rate = 0.9;
      utterance.onend = () => setIsPlayingWelcomeAudio(false);
      utterance.onerror = () => setIsPlayingWelcomeAudio(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleStart = () => {
    enterGuestMode();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-16 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saathi-100 text-saathi-800 border border-saathi-200 text-xs sm:text-sm font-bold mb-6 shadow-sm">
            <Sparkles className="w-4 h-4 text-saathi-600" />
            <span>
              {language === "marathi"
                ? "महाराष्ट्रासाठी खास डिझाइन केलेले इंग्रजी ॲप"
                : language === "hindi"
                ? "सरल और सहज हिंदी माध्यम से अंग्रेजी सीखें"
                : "Spoken English designed for real everyday Indian life"}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-navy-900 tracking-tight leading-tight sm:leading-none">
            {t.appName}:{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-saathi-500 to-amber-500">
              {language === "marathi"
                ? "भीती सोडा, बोला!"
                : language === "hindi"
                ? "झिझक छोड़िए, बोलिए!"
                : "Speak Without Fear!"}
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            {t.tagline}
          </p>

          {/* Voice Preview Button */}
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={handlePlayGreeting}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-bold transition-all shadow-sm ${
                isPlayingWelcomeAudio
                  ? "bg-saathi-500 text-white border-saathi-600 scale-105 animate-pulse"
                  : "bg-white hover:bg-saathi-50 text-navy-800 border-saathi-200"
              }`}
            >
              <Volume2 className="w-4 h-4 text-saathi-600" />
              <span>
                {isPlayingWelcomeAudio
                  ? "साथी बोलत आहे... / Listening..."
                  : language === "marathi"
                  ? "▶ साथीचा आवाज ऐका (Tap to Hear)"
                  : language === "hindi"
                  ? "▶ साथी की आवाज़ सुनें (Tap to Hear)"
                  : "▶ Hear Saathi's Voice"}
              </span>
            </button>
          </div>

          {/* 3-Step Quick Onboarding Card */}
          <div className="mt-10 max-w-lg mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-saathi-200 text-left">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
              <div className="w-8 h-8 rounded-full bg-saathi-500 text-white flex items-center justify-center font-bold text-sm">
                १
              </div>
              <h2 className="text-base sm:text-lg font-bold text-navy-900">
                {language === "marathi"
                  ? "शिकण्याची भाषा निवडा"
                  : language === "hindi"
                  ? "अपनी पसंदीदा भाषा चुनें"
                  : "Choose your explanation language"}
              </h2>
            </div>

            {/* Language Selection */}
            <div className="grid grid-cols-3 gap-2.5 mb-6">
              {[
                { code: "marathi", name: "मराठी", sub: "Marathi" },
                { code: "hindi", name: "हिंदी", sub: "Hindi" },
                { code: "english", name: "English", sub: "Simple" },
              ].map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLanguage(item.code as Language)}
                  className={`py-3 px-2 rounded-2xl border-2 text-center transition-all ${
                    language === item.code
                      ? "border-saathi-500 bg-saathi-50 text-saathi-900 shadow-sm"
                      : "border-gray-200 hover:border-saathi-200 bg-gray-50 text-gray-700"
                  }`}
                >
                  <span className="block font-black text-sm sm:text-base">{item.name}</span>
                  <span className="block text-[11px] text-gray-500 font-medium">{item.sub}</span>
                </button>
              ))}
            </div>

            {/* Daily Goal Selection */}
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-saathi-600" />
              <span className="text-xs sm:text-sm font-bold text-navy-900">
                {language === "marathi"
                  ? "दररोज किती वेळ देऊ शकता?"
                  : language === "hindi"
                  ? "रोज कितना समय दे सकते हैं?"
                  : "Daily Commitment"}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-6">
              {[
                { mins: 5, label: "५ मिनिटे", sub: "हलका सराव" },
                { mins: 10, label: "१० मिनिटे", sub: "सर्वोत्तम सराव" },
                { mins: 20, label: "२० मिनिटे", sub: "जलद प्रगती" },
              ].map((g) => (
                <button
                  key={g.mins}
                  type="button"
                  onClick={() => setSelectedGoal(g.mins)}
                  className={`py-2 px-2 rounded-xl border text-center transition-all ${
                    selectedGoal === g.mins
                      ? "border-saathi-500 bg-amber-50 text-amber-950 font-bold"
                      : "border-gray-200 hover:bg-gray-50 text-gray-600"
                  }`}
                >
                  <span className="block text-xs font-bold">{g.label}</span>
                  <span className="block text-[10px] text-gray-400">{g.sub}</span>
                </button>
              ))}
            </div>

            {/* Start CTA Button */}
            <button
              type="button"
              onClick={handleStart}
              className="w-full py-4 px-6 bg-gradient-to-r from-saathi-500 to-amber-500 hover:from-saathi-600 hover:to-amber-600 active:translate-y-0.5 text-white font-extrabold rounded-2xl shadow-chunky transition-all flex items-center justify-center gap-2 text-base sm:text-lg"
            >
              <span>{t.getStarted}</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="mt-4 text-center">
              <Link
                href="/auth/sign-in"
                className="text-xs sm:text-sm font-semibold text-saathi-600 hover:text-saathi-700"
              >
                {t.alreadyHaveAccount}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-xl sm:text-2xl font-black text-center text-navy-900 mb-6">
          {language === "marathi"
            ? "इंग्लिश साथी का खास आहे?"
            : language === "hindi"
            ? "इंग्लिश साथी क्यों खास है?"
            : "Why English Saathi Works"}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-3xl bg-white border border-saathi-100 shadow-soft">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-3">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-navy-900">
              {language === "marathi" ? "२२+ सोपे धडे" : language === "hindi" ? "२२+ सरल पाठ" : "22+ Daily Lessons"}
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              {language === "marathi"
                ? "भाजी मंडई, रिक्षा, दवाखाना, व नोकरीतील प्रत्यक्ष संवादाचे धडे."
                : language === "hindi"
                ? "सब्जी मंडी, ऑटो, डॉक्टर और दफ्तर के व्यावहारिक संवाद।"
                : "Real-world conversations for markets, commute, clinics, and work."}
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white border border-saathi-100 shadow-soft">
            <div className="w-12 h-12 rounded-2xl bg-saathi-100 text-saathi-700 flex items-center justify-center mb-3">
              <Puzzle className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-navy-900">
              {language === "marathi" ? "वाक्य जुळवा (Builder)" : language === "hindi" ? "वाक्य जोड़ें (Builder)" : "Sentence Builder"}
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              {language === "marathi"
                ? "शब्द तुकडे जोडून स्वतः संपूर्ण अचूक इंग्रजी वाक्ये तयार करा."
                : language === "hindi"
                ? "शब्दों को जोड़कर स्वयं पूरे और सही वाक्य बनाना सीखें।"
                : "Interactive word blocks to construct sentences naturally."}
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white border border-saathi-100 shadow-soft">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-navy-900">
              {language === "marathi" ? "साथी एआय शिक्षक" : language === "hindi" ? "साथी एआई शिक्षक" : "Patient AI Tutor"}
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              {language === "marathi"
                ? "न लाजता, न घाबरता कितीही वेळा प्रश्न विचारा व बोला."
                : language === "hindi"
                ? "बिना झिझक जितनी बार चाहें बातचीत और अभ्यास करें।"
                : "Zero judgment conversational practice powered by Gemini."}
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white border border-saathi-100 shadow-soft">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-3">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-navy-900">
              {language === "marathi" ? "पुरस्कार आणि सातत्य" : language === "hindi" ? "पुरस्कार और स्ट्रीक" : "Streaks & Rewards"}
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              {language === "marathi"
                ? "दररोज शिकल्यास गुण, बिल्ले (Badges) आणि सातत्याची प्रेरणा."
                : language === "hindi"
                ? "रोज सीखने पर XP अंक, मेडल और निरंतरता का प्रोत्साहन।"
                : "Gamified XP, streaks, and milestone badges that build confidence."}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
