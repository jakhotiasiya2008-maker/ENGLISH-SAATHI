"use client";

import React, { useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import { VOCABULARY, Vocabulary } from "@/lib/curriculum/data";
import { calculateNextReview, ReviewRating } from "@/lib/learning/srs";
import {
  RotateCw,
  Volume2,
  CheckCircle,
  Sparkles,
  ArrowRight,
  Flame,
  HelpCircle,
  BookOpen
} from "lucide-react";

export default function PracticePage() {
  const { language, updateGuestStats } = useAuth();
  const t = translations[language];

  // Starter deck from vocabulary
  const [deck, setDeck] = useState<Vocabulary[]>(() => VOCABULARY.slice(0, 10));
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [reviewedCount, setReviewedCount] = useState<number>(0);

  const currentWord = deck[currentIndex];

  const playAudio = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-IN";
      window.speechSynthesis.speak(utter);
    }
  };

  const handleRate = (rating: ReviewRating) => {
    updateGuestStats(rating === 1 ? 2 : rating === 2 ? 5 : 8);
    setReviewedCount((prev) => prev + 1);
    setIsFlipped(false);

    if (currentIndex + 1 < deck.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Completed current deck review
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      setCurrentIndex(deck.length); // Trigger summary
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setReviewedCount(0);
    setDeck(VOCABULARY.slice(10, 20)); // Next slice of vocabulary
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 pt-6 pb-20 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 shadow-card border border-saathi-200">
        <div className="flex items-center justify-between mb-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saathi-100 text-saathi-800 text-xs font-bold">
            <RotateCw className="w-3.5 h-3.5 text-saathi-600" />
            <span>{language === "marathi" ? "दैनंदिन उजळणी (SRS)" : "Daily Review"}</span>
          </div>
          {currentIndex < deck.length && (
            <span className="text-xs font-bold text-gray-400">
              {currentIndex + 1} / {deck.length}
            </span>
          )}
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-navy-900">
          {language === "marathi" ? "फ्लॅशकार्ड उजळणी" : language === "hindi" ? "फ्लैशकार्ड अभ्यास" : "Flashcard Review"}
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          {language === "marathi"
            ? "स्मरणशक्ती वाढवणारी शास्त्रीय पद्धत (Spaced Repetition). कार्डवर टॅप करून अर्थ तपासा."
            : "Scientifically timed reviews so you never forget English words."}
        </p>
      </div>

      {currentIndex < deck.length && currentWord ? (
        <div className="space-y-4">
          {/* Flip Card */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="cursor-pointer min-h-[300px] bg-white rounded-3xl p-8 shadow-card border-2 border-saathi-200 flex flex-col justify-between text-center transition-all hover:border-saathi-400"
          >
            <div className="flex justify-between items-center text-xs text-gray-400 font-bold">
              <span>{currentWord.part_of_speech}</span>
              <span className="text-saathi-600">
                {isFlipped ? "उलट (Answer)" : "टॅप करून पाहा (Tap to Flip)"}
              </span>
            </div>

            {/* Front / Back Toggle */}
            {!isFlipped ? (
              <div className="space-y-4 py-8">
                <h2 className="text-4xl font-black text-navy-900">
                  {currentWord.word}
                </h2>
                <p className="text-sm font-semibold text-saathi-600">
                  उच्चार: {currentWord.phonetic}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    playAudio(currentWord.word);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-saathi-50 hover:bg-saathi-100 text-saathi-700 font-bold text-xs mx-auto"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{t.listen}</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4 py-4 animate-in fade-in duration-200">
                <h2 className="text-2xl font-black text-navy-900">
                  {currentWord.word}
                </h2>
                <div className="p-4 rounded-2xl bg-saathi-50 border border-saathi-100">
                  <span className="text-xs text-gray-400 block mb-0.5">
                    {language === "marathi" ? "अर्थ" : "Meaning"}
                  </span>
                  <p className="text-xl font-black text-saathi-900">
                    {language === "marathi" ? currentWord.meaning_mr : currentWord.meaning_hi}
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-gray-50 border border-gray-100 text-left">
                  <p className="text-xs font-bold text-navy-900">
                    "{currentWord.example_en}"
                  </p>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    {language === "marathi" ? currentWord.example_mr : currentWord.example_hi}
                  </p>
                </div>
              </div>
            )}

            <span className="text-[11px] text-gray-400">
              {isFlipped ? "खालील बटणावर क्लिक करून सांगा कसे वाटले" : "अर्थ पाहण्यासाठी कार्डवर टॅप करा"}
            </span>
          </div>

          {/* Self-Assessment Recall Rating Buttons */}
          {isFlipped && (
            <div className="grid grid-cols-3 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => handleRate(1)}
                className="py-3 px-2 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-900 font-bold text-xs text-center transition-colors shadow-sm"
              >
                <span className="block text-sm">🔴</span>
                <span className="block font-black mt-0.5">{language === "marathi" ? "कठीण" : "Hard"}</span>
                <span className="block text-[10px] text-rose-600 font-medium">उद्या परत</span>
              </button>

              <button
                type="button"
                onClick={() => handleRate(2)}
                className="py-3 px-2 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-bold text-xs text-center transition-colors shadow-sm"
              >
                <span className="block text-sm">🟡</span>
                <span className="block font-black mt-0.5">{language === "marathi" ? "आठवले" : "Good"}</span>
                <span className="block text-[10px] text-amber-700 font-medium">+५ XP</span>
              </button>

              <button
                type="button"
                onClick={() => handleRate(3)}
                className="py-3 px-2 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-bold text-xs text-center transition-colors shadow-sm"
              >
                <span className="block text-sm">🟢</span>
                <span className="block font-black mt-0.5">{language === "marathi" ? "सोपे" : "Easy"}</span>
                <span className="block text-[10px] text-emerald-700 font-medium">+८ XP</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Summary Screen */
        <div className="bg-white rounded-3xl p-8 shadow-card border border-saathi-200 text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <CheckCircle className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-navy-900">
              {language === "marathi" ? "आजची उजळणी पूर्ण झाली!" : "Daily Review Complete!"}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              {language === "marathi"
                ? `तुम्ही ${reviewedCount} शब्दांचा यशस्वीपणे सराव केला आहे.`
                : `You reviewed ${reviewedCount} vocabulary cards.`}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="py-3.5 px-6 rounded-2xl bg-saathi-500 hover:bg-saathi-600 text-white font-extrabold text-sm shadow-chunky transition-all"
            >
              {language === "marathi" ? "आणखी १० शब्द सराव करा" : "Review 10 More Words"}
            </button>
            <Link
              href="/dashboard"
              className="py-3 px-6 rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold text-sm block"
            >
              {language === "marathi" ? "डॅशबोर्डवर जा" : "Back to Dashboard"}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
