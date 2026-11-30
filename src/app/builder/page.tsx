"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import {
  Puzzle,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Volume2,
  ArrowRight,
  Sparkles,
  Trophy,
  HelpCircle
} from "lucide-react";

interface BuilderChallenge {
  id: string;
  native_prompt_mr: string;
  native_prompt_hi: string;
  target_sentence: string;
  available_tiles: string[];
  accepted_alternatives: string[];
}

const BUILDER_CHALLENGES: BuilderChallenge[] = [
  {
    id: "b_01",
    native_prompt_mr: "कृपया मला एक ग्लास पाणी द्या.",
    native_prompt_hi: "कृपया मुझे एक गिलास पानी दीजिए।",
    target_sentence: "Please give me a glass of water.",
    available_tiles: ["Please", "give", "me", "a", "glass", "of", "water", "tea", "take", "milk"],
    accepted_alternatives: ["Give me a glass of water please.", "Please give me a glass of water"],
  },
  {
    id: "b_02",
    native_prompt_mr: "माझे नाव सुनिता आहे.",
    native_prompt_hi: "मेरा नाम सुनीता है।",
    target_sentence: "My name is Sunita.",
    available_tiles: ["My", "name", "is", "Sunita", "am", "are", "Rahul", "your"],
    accepted_alternatives: ["My name is Sunita"],
  },
  {
    id: "b_03",
    native_prompt_mr: "मी पुण्यात राहतो.",
    native_prompt_hi: "मैं पुणे में रहता हूँ।",
    target_sentence: "I live in Pune.",
    available_tiles: ["I", "live", "in", "Pune", "at", "Mumbai", "go", "lives"],
    accepted_alternatives: ["I live in Pune"],
  },
  {
    id: "b_04",
    native_prompt_mr: "या शर्टची किंमत किती आहे?",
    native_prompt_hi: "यह कमीज़ कितने की है?",
    target_sentence: "How much is this shirt?",
    available_tiles: ["How", "much", "is", "this", "shirt", "what", "are", "cheap", "cost"],
    accepted_alternatives: ["How much is this shirt", "How much does this shirt cost?"],
  },
  {
    id: "b_05",
    native_prompt_mr: "कृपया रिक्षा इथेच थांबवा.",
    native_prompt_hi: "कृपया ऑटो यहीं रोक दीजिए।",
    target_sentence: "Please stop the auto here.",
    available_tiles: ["Please", "stop", "the", "auto", "here", "go", "there", "fast"],
    accepted_alternatives: ["Please stop the auto here", "Please stop here"],
  },
  {
    id: "b_06",
    native_prompt_mr: "माझे डोके दुखत आहे.",
    native_prompt_hi: "मुझे सिरदर्द हो रहा है।",
    target_sentence: "I have a headache.",
    available_tiles: ["I", "have", "a", "headache", "fever", "pain", "am", "my"],
    accepted_alternatives: ["I have a headache"],
  },
  {
    id: "b_07",
    native_prompt_mr: "जवळचे एटीएम कुठे आहे?",
    native_prompt_hi: "नज़दीकी एटीएम कहाँ है?",
    target_sentence: "Where is the nearest ATM?",
    available_tiles: ["Where", "is", "the", "nearest", "ATM", "bank", "what", "near"],
    accepted_alternatives: ["Where is the nearest ATM"],
  },
  {
    id: "b_08",
    native_prompt_mr: "मी काम पूर्ण केले आहे.",
    native_prompt_hi: "मैंने काम पूरा कर लिया है।",
    target_sentence: "I have completed the work.",
    available_tiles: ["I", "have", "completed", "the", "work", "did", "task", "finish"],
    accepted_alternatives: ["I have completed the work", "I have finished the work."],
  },
  {
    id: "b_09",
    native_prompt_mr: "मला दोन किलो कांदे द्या.",
    native_prompt_hi: "मुझे दो किलो प्याज दीजिए।",
    target_sentence: "Give me two kilos of onions.",
    available_tiles: ["Give", "me", "two", "kilos", "of", "onions", "potatoes", "one", "kilo"],
    accepted_alternatives: ["Give me two kilos of onions", "Please give me two kilos of onions."],
  },
  {
    id: "b_10",
    native_prompt_mr: "तुम्ही कसे आहात?",
    native_prompt_hi: "आप कैसे हैं?",
    target_sentence: "How are you today?",
    available_tiles: ["How", "are", "you", "today", "what", "fine", "is", "doing"],
    accepted_alternatives: ["How are you today", "How are you?"],
  },
];

export default function SentenceBuilderPage() {
  const { language, updateGuestStats } = useAuth();
  const t = translations[language];

  const [challengeIndex, setChallengeIndex] = useState<number>(0);
  const [placedTiles, setPlacedTiles] = useState<string[]>([]);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [checkResult, setCheckResult] = useState<{
    isCorrect: boolean;
    feedback: string;
  } | null>(null);

  const currentChallenge = BUILDER_CHALLENGES[challengeIndex];

  // Add tile to board
  const handleAddTile = (tile: string) => {
    if (checkResult?.isCorrect) return;
    setPlacedTiles((prev) => [...prev, tile]);
    setCheckResult(null);
  };

  // Remove tile from board
  const handleRemoveTile = (indexToRemove: number) => {
    if (checkResult?.isCorrect) return;
    setPlacedTiles((prev) => prev.filter((_, idx) => idx !== indexToRemove));
    setCheckResult(null);
  };

  // Reset board
  const handleReset = () => {
    setPlacedTiles([]);
    setCheckResult(null);
  };

  // TTS audio
  const playAudio = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-IN";
      window.speechSynthesis.speak(utter);
    }
  };

  // Verify sentence
  const handleCheck = async () => {
    if (placedTiles.length === 0) return;
    const builtSentence = placedTiles.join(" ");

    setIsChecking(true);
    try {
      const res = await fetch("/api/builder/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetSentence: currentChallenge.target_sentence,
          userSentence: builtSentence,
          nativePrompt: language === "marathi" ? currentChallenge.native_prompt_mr : currentChallenge.native_prompt_hi,
          acceptedAlternatives: currentChallenge.accepted_alternatives,
        }),
      });

      const data = await res.json();
      setCheckResult({
        isCorrect: data.isCorrect,
        feedback: data.feedback,
      });

      if (data.isCorrect) {
        confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
        playAudio(builtSentence);
        updateGuestStats(15);
      }
    } catch (err) {
      console.error("Builder check error:", err);
      // Fallback local match
      const isMatch = builtSentence.toLowerCase() === currentChallenge.target_sentence.toLowerCase().replace(/[.]/g, "");
      setCheckResult({
        isCorrect: isMatch,
        feedback: isMatch ? "Correct sentence!" : `Expected: "${currentChallenge.target_sentence}"`,
      });
    } finally {
      setIsChecking(false);
    }
  };

  const handleNextChallenge = () => {
    if (challengeIndex + 1 < BUILDER_CHALLENGES.length) {
      setChallengeIndex((prev) => prev + 1);
      setPlacedTiles([]);
      setCheckResult(null);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-20 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 shadow-card border border-saathi-200">
        <div className="flex items-center justify-between mb-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saathi-100 text-saathi-800 text-xs font-bold">
            <Puzzle className="w-3.5 h-3.5 text-saathi-600" />
            <span>{t.navBuilder}</span>
          </div>
          <span className="text-xs font-bold text-gray-400">
            {challengeIndex + 1} / {BUILDER_CHALLENGES.length}
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-black text-navy-900">
          {language === "marathi" ? "शब्द जोडून वाक्य बनवा" : language === "hindi" ? "शब्द जोड़कर वाक्य बनाएँ" : "Sentence Builder"}
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          {language === "marathi"
            ? "खालील शब्दांवर योग्य क्रमाने टॅप करा आणि वाक्य तयार करा."
            : language === "hindi"
            ? "नीचे दिए गए शब्दों पर सही क्रम में टैप करें और वाक्य बनाएँ।"
            : "Tap the word tiles in order to form the correct English sentence."}
        </p>
      </div>

      {/* Challenge Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-saathi-200 space-y-6">
        {/* Native Language Prompt */}
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-center">
          <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block mb-1">
            {language === "marathi" ? "या वाक्याचे इंग्रजीत वाक्य बनवा:" : "Translate into English:"}
          </span>
          <p className="text-lg sm:text-xl font-black text-navy-900">
            "{language === "marathi" ? currentChallenge.native_prompt_mr : currentChallenge.native_prompt_hi}"
          </p>
        </div>

        {/* Workspace Drop Area (Placed Tiles) */}
        <div className="min-h-[90px] p-4 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-300 flex flex-wrap gap-2 items-center justify-center transition-all">
          {placedTiles.length === 0 ? (
            <p className="text-xs text-gray-400 font-medium">
              {language === "marathi"
                ? "येथे वाक्य तयार होईल (खालील शब्दांवर क्लिक करा)"
                : "Your sentence will appear here (tap tiles below)"}
            </p>
          ) : (
            placedTiles.map((tile, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleRemoveTile(idx)}
                className="px-4 py-2.5 rounded-2xl bg-saathi-500 hover:bg-saathi-600 text-white font-bold text-sm shadow-sm transition-transform active:scale-95"
                title="Tap to remove"
              >
                {tile}
              </button>
            ))
          )}
        </div>

        {/* Clear Button */}
        {placedTiles.length > 0 && !checkResult?.isCorrect && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-gray-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === "marathi" ? "पुन्हा सुरू करा" : "Clear all"}</span>
            </button>
          </div>
        )}

        {/* Available Tiles */}
        <div>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2 text-center">
            {language === "marathi" ? "उपलब्ध शब्द (Available Tiles)" : "Available Words"}
          </span>
          <div className="flex flex-wrap gap-2.5 justify-center">
            {currentChallenge.available_tiles.map((tile, idx) => {
              // Count occurrences to allow duplicates if needed
              const isUsed = placedTiles.includes(tile);

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isUsed || checkResult?.isCorrect}
                  onClick={() => handleAddTile(tile)}
                  className={`px-4 py-3 rounded-2xl font-bold text-sm transition-all border ${
                    isUsed
                      ? "bg-gray-100 text-gray-300 border-gray-200 cursor-default"
                      : "bg-white hover:bg-saathi-50 text-navy-900 border-gray-200 shadow-sm active:scale-95"
                  }`}
                >
                  {tile}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback Alert */}
        {checkResult && (
          <div
            className={`p-4 rounded-2xl border text-sm flex items-start gap-3 ${
              checkResult.isCorrect
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : "bg-rose-50 border-rose-200 text-rose-900"
            }`}
          >
            {checkResult.isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-black text-sm">
                {checkResult.isCorrect ? t.correct : t.tryAgain}
              </p>
              <p className="text-xs mt-0.5">{checkResult.feedback}</p>
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="pt-2">
          {!checkResult?.isCorrect ? (
            <button
              type="button"
              disabled={placedTiles.length === 0 || isChecking}
              onClick={handleCheck}
              className="w-full py-4 px-6 rounded-2xl bg-saathi-500 hover:bg-saathi-600 active:translate-y-0.5 text-white font-extrabold text-base shadow-chunky transition-all disabled:opacity-50"
            >
              {isChecking ? "..." : t.checkAnswer}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextChallenge}
              className="w-full py-4 px-6 rounded-2xl bg-saathi-500 hover:bg-saathi-600 active:translate-y-0.5 text-white font-extrabold text-base shadow-chunky transition-all flex items-center justify-center gap-2"
            >
              <span>{language === "marathi" ? "पुढचे वाक्य" : "Next Challenge"}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
