"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import confetti from "canvas-confetti";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import { 
  LESSONS, 
  VOCABULARY, 
  SENTENCE_PATTERNS, 
  QUIZ_QUESTIONS, 
  Lesson, 
  Vocabulary, 
  SentencePattern, 
  QuizQuestion 
} from "@/lib/curriculum/data";
import {
  Volume2,
  Volume1,
  Bookmark,
  Check,
  CheckCircle,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Trophy,
  BookOpen,
  RotateCcw
} from "lucide-react";

export default function LessonPlayerPage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params?.id as string;

  const { language, updateGuestStats, isGuest } = useAuth();
  const t = translations[language];

  const lesson = LESSONS.find((l) => l.id === lessonId) || LESSONS[0];
  const lessonVocab = VOCABULARY.filter((v) => v.lesson_id === lesson.id);
  const lessonPatterns = SENTENCE_PATTERNS.filter((p) => p.lesson_id === lesson.id);
  const lessonQuestions = QUIZ_QUESTIONS.filter((q) => q.lesson_id === lesson.id);

  // Steps in the lesson: 0: Vocab Cards, 1: Sentence Patterns, 2: Quiz, 3: Completed
  const [currentStep, setCurrentStep] = useState<number>(0);

  // Vocab card index
  const [vocabIndex, setVocabIndex] = useState<number>(0);
  const [savedWords, setSavedWords] = useState<string[]>([]);
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  // Quiz state
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);

  // Word order tile arranging for quiz
  const [selectedTiles, setSelectedTiles] = useState<string[]>([]);

  // TTS audio playback
  const playAudio = (text: string, rate: number = 1.0) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setPlayingAudio(text + rate);
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-IN";
      utter.rate = rate;
      utter.onend = () => setPlayingAudio(null);
      utter.onerror = () => setPlayingAudio(null);
      window.speechSynthesis.speak(utter);
    }
  };

  // Toggle saving to personal dictionary
  const toggleSaveWord = (word: string) => {
    setSavedWords((prev) =>
      prev.includes(word) ? prev.filter((w) => w !== word) : [...prev, word]
    );
  };

  // Trigger celebration on completion
  useEffect(() => {
    if (currentStep === 3) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
      // Award XP
      updateGuestStats(lesson.xp_reward, lesson.id);
    }
  }, [currentStep, lesson.id, lesson.xp_reward]);

  // Quiz question check
  const handleCheckAnswer = () => {
    if (!lessonQuestions[quizIndex]) return;
    const currentQ = lessonQuestions[quizIndex];
    let isCorrect = false;

    if (currentQ.question_type === "word_order") {
      const builtSentence = selectedTiles.join(" ").trim();
      isCorrect = builtSentence.toLowerCase() === currentQ.correct_answer.toLowerCase();
    } else {
      isCorrect = selectedAnswer === currentQ.correct_answer;
    }

    if (isCorrect) {
      setQuizScore((prev) => prev + 1);
    }
    setIsAnswerSubmitted(true);
  };

  const handleNextQuiz = () => {
    if (quizIndex + 1 < lessonQuestions.length) {
      setQuizIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setSelectedTiles([]);
      setIsAnswerSubmitted(false);
    } else {
      setCurrentStep(3); // Completed!
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-4 pb-20 space-y-6">
      {/* Top Header & Progress Steps */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-saathi-200">
        <div className="flex items-center justify-between gap-3 mb-3">
          <Link
            href="/learn"
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="text-center flex-1">
            <span className="text-[11px] font-bold text-saathi-600 uppercase tracking-wider block">
              {lesson.module_name.split(":")[0]} • {language === "marathi" ? `धडा ${lesson.sequence_order}` : `Lesson ${lesson.sequence_order}`}
            </span>
            <h1 className="text-base sm:text-lg font-black text-navy-900 truncate">
              {language === "marathi" ? lesson.title_mr : language === "hindi" ? lesson.title_hi : lesson.title_en}
            </h1>
          </div>
          <div className="w-9 h-9 flex items-center justify-center font-bold text-xs text-amber-600 bg-amber-50 rounded-full">
            +{lesson.xp_reward}
          </div>
        </div>

        {/* Step indicators */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 0, label: language === "marathi" ? "१. शब्द (Vocab)" : "1. Words" },
            { id: 1, label: language === "marathi" ? "२. वाक्यरचना" : "2. Patterns" },
            { id: 2, label: language === "marathi" ? "३. प्रश्नमंजुषा" : "3. Quiz" },
          ].map((s) => (
            <div
              key={s.id}
              className={`h-2 rounded-full transition-all ${
                currentStep >= s.id ? "bg-saathi-500" : "bg-gray-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* STEP 0: VOCABULARY CARDS */}
      {currentStep === 0 && lessonVocab.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-gray-500 px-2">
            <span>
              {language === "marathi" ? "नवीन शब्द शिका" : language === "hindi" ? "नए शब्द सीखें" : "Learn New Words"}
            </span>
            <span>
              {vocabIndex + 1} / {lessonVocab.length}
            </span>
          </div>

          {/* Active Card */}
          {(() => {
            const currentCard = lessonVocab[vocabIndex];
            const isSaved = savedWords.includes(currentCard.word);

            return (
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-saathi-200 text-center space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase font-extrabold px-3 py-1 rounded-full bg-saathi-50 text-saathi-700">
                    {currentCard.part_of_speech}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSaveWord(currentCard.word)}
                    className={`p-2 rounded-full border transition-colors ${
                      isSaved
                        ? "bg-amber-100 border-amber-300 text-amber-700"
                        : "bg-gray-50 border-gray-200 text-gray-400 hover:text-gray-600"
                    }`}
                    title={isSaved ? t.savedToDictionary : t.saveToDictionary}
                  >
                    <Bookmark className="w-5 h-5 fill-current" />
                  </button>
                </div>

                {/* Big English Word & Devanagari Pronunciation */}
                <div>
                  <h2 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
                    {currentCard.word}
                  </h2>
                  <p className="text-sm font-semibold text-saathi-600 mt-1">
                    उच्चार: {currentCard.phonetic}
                  </p>
                </div>

                {/* Meaning in Native Language */}
                <div className="p-4 rounded-2xl bg-saathi-50/60 border border-saathi-100">
                  <span className="text-xs font-semibold text-gray-400 block mb-0.5">
                    {language === "marathi" ? "मराठी अर्थ" : language === "hindi" ? "हिंदी अर्थ" : "Meaning"}
                  </span>
                  <p className="text-lg font-extrabold text-saathi-900">
                    {language === "marathi" ? currentCard.meaning_mr : language === "hindi" ? currentCard.meaning_hi : currentCard.meaning_en}
                  </p>
                </div>

                {/* Audio Listen Buttons */}
                <div className="flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => playAudio(currentCard.word, 1.0)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-saathi-500 hover:bg-saathi-600 text-white font-bold text-sm shadow-sm transition-all"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{t.listen}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => playAudio(currentCard.word, 0.7)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs transition-colors"
                  >
                    <Volume1 className="w-4 h-4 text-saathi-600" />
                    <span>{t.slowAudio}</span>
                  </button>
                </div>

                {/* Example Sentence */}
                <div className="text-left p-4 rounded-2xl bg-gray-50 border border-gray-100">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    {language === "marathi" ? "वाक्य वापर (Example Sentence)" : "Example Sentence"}
                  </span>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-navy-900">
                      "{currentCard.example_en}"
                    </p>
                    <button
                      type="button"
                      onClick={() => playAudio(currentCard.example_en, 1.0)}
                      className="p-1 text-saathi-600 hover:text-saathi-700"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    {language === "marathi" ? currentCard.example_mr : currentCard.example_hi}
                  </p>
                </div>

                {/* Card Navigation */}
                <div className="flex justify-between items-center pt-2">
                  <button
                    type="button"
                    disabled={vocabIndex === 0}
                    onClick={() => setVocabIndex((prev) => prev - 1)}
                    className="px-4 py-2 rounded-xl text-xs font-bold border border-gray-200 text-gray-600 disabled:opacity-40"
                  >
                    मागील (Prev)
                  </button>

                  {vocabIndex + 1 < lessonVocab.length ? (
                    <button
                      type="button"
                      onClick={() => setVocabIndex((prev) => prev + 1)}
                      className="px-5 py-2.5 rounded-xl text-xs font-bold bg-saathi-500 hover:bg-saathi-600 text-white shadow-sm flex items-center gap-1.5"
                    >
                      <span>पुढचा शब्द</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="px-5 py-2.5 rounded-xl text-xs font-bold bg-saathi-500 hover:bg-saathi-600 text-white shadow-sm flex items-center gap-1.5"
                    >
                      <span>{language === "marathi" ? "वाक्यरचना पाहा" : "Next: Patterns"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* STEP 1: SENTENCE PATTERNS */}
      {currentStep === 1 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-gray-500 px-2">
            <span>
              {language === "marathi" ? "वाक्यरचना साचा (Sentence Formula)" : "Sentence Patterns"}
            </span>
          </div>

          {lessonPatterns.length > 0 ? (
            lessonPatterns.map((pat) => (
              <div key={pat.id} className="bg-white rounded-3xl p-6 shadow-card border border-saathi-200 space-y-4">
                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950">
                  <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block">
                    Formula (साचा)
                  </span>
                  <span className="text-base font-black font-mono">
                    {pat.formula}
                  </span>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed font-medium">
                  {language === "marathi" ? pat.explanation_mr : language === "hindi" ? pat.explanation_hi : pat.explanation_en}
                </p>

                {/* Examples */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                    {language === "marathi" ? "उदाहरणे (Examples)" : "Examples"}
                  </span>
                  {pat.examples.map((ex, i) => (
                    <div key={i} className="p-3 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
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
                        onClick={() => playAudio(ex.en, 1.0)}
                        className="p-2 text-saathi-600 hover:text-saathi-700"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-3xl p-6 text-center text-gray-500">
              No patterns for this lesson.
            </div>
          )}

          <div className="flex justify-between items-center pt-2">
            <button
              type="button"
              onClick={() => setCurrentStep(0)}
              className="px-4 py-2.5 rounded-xl text-xs font-bold border border-gray-200 text-gray-600"
            >
              मागील (Words)
            </button>
            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-saathi-500 hover:bg-saathi-600 text-white shadow-sm flex items-center gap-1.5"
            >
              <span>{language === "marathi" ? "सराव प्रश्न सुरू करा" : "Start Quiz"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: LESSON QUIZ */}
      {currentStep === 2 && (
        <div className="space-y-4">
          {lessonQuestions.length > 0 && quizIndex < lessonQuestions.length ? (
            (() => {
              const q = lessonQuestions[quizIndex];
              const isWordOrder = q.question_type === "word_order";

              return (
                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-saathi-200 space-y-6">
                  <div className="flex justify-between items-center text-xs font-bold text-gray-400">
                    <span>
                      {language === "marathi" ? `प्रश्न ${quizIndex + 1}` : `Question ${quizIndex + 1}`}
                    </span>
                    <span>
                      {quizIndex + 1} / {lessonQuestions.length}
                    </span>
                  </div>

                  {/* Question Prompt */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-navy-900">
                      {q.prompt_en}
                    </h3>
                    {(q.prompt_mr || q.prompt_hi) && (
                      <p className="text-sm text-gray-600 mt-1 font-medium">
                        {language === "marathi" ? q.prompt_mr : q.prompt_hi}
                      </p>
                    )}
                  </div>

                  {/* WORD ORDER TILES TYPE */}
                  {isWordOrder ? (
                    <div className="space-y-4">
                      {/* Target Drop/Sentence Area */}
                      <div className="min-h-[56px] p-3 rounded-2xl bg-saathi-50/50 border-2 border-dashed border-saathi-200 flex flex-wrap gap-2 items-center">
                        {selectedTiles.length === 0 ? (
                          <span className="text-xs text-gray-400">
                            {language === "marathi" ? "खालील शब्दांवर टॅप करा" : "Tap words below in order"}
                          </span>
                        ) : (
                          selectedTiles.map((tile, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => {
                                if (!isAnswerSubmitted) {
                                  setSelectedTiles(selectedTiles.filter((_, idx) => idx !== i));
                                }
                              }}
                              className="px-3.5 py-2 rounded-xl bg-saathi-500 text-white font-bold text-sm shadow-sm"
                            >
                              {tile}
                            </button>
                          ))
                        )}
                      </div>

                      {/* Available Choice Chips */}
                      <div className="flex flex-wrap gap-2 justify-center pt-2">
                        {q.options.map((opt, i) => {
                          const isUsed = selectedTiles.includes(opt);
                          return (
                            <button
                              key={i}
                              type="button"
                              disabled={isUsed || isAnswerSubmitted}
                              onClick={() => setSelectedTiles([...selectedTiles, opt])}
                              className={`px-4 py-2.5 rounded-2xl border font-bold text-sm transition-all ${
                                isUsed
                                  ? "bg-gray-100 text-gray-300 border-gray-100 cursor-default"
                                  : "bg-white hover:bg-saathi-50 border-gray-300 text-navy-900 shadow-sm"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    /* MULTIPLE CHOICE / FILL IN BLANKS */
                    <div className="space-y-2.5">
                      {q.options.map((opt, i) => {
                        const isSelected = selectedAnswer === opt;
                        const isCorrectAnswer = opt === q.correct_answer;

                        let style = "bg-gray-50 border-gray-200 text-gray-800 hover:bg-saathi-50/50";
                        if (isSelected && !isAnswerSubmitted) {
                          style = "bg-saathi-50 border-saathi-500 text-saathi-900 ring-2 ring-saathi-500/20";
                        } else if (isAnswerSubmitted) {
                          if (isCorrectAnswer) {
                            style = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                          } else if (isSelected && !isCorrectAnswer) {
                            style = "bg-rose-50 border-rose-500 text-rose-900 line-through";
                          }
                        }

                        return (
                          <button
                            key={i}
                            type="button"
                            disabled={isAnswerSubmitted}
                            onClick={() => setSelectedAnswer(opt)}
                            className={`w-full p-4 rounded-2xl border-2 text-left font-bold text-sm transition-all flex items-center justify-between ${style}`}
                          >
                            <span>{opt}</span>
                            {isAnswerSubmitted && isCorrectAnswer && (
                              <CheckCircle className="w-5 h-5 text-emerald-600" />
                            )}
                            {isAnswerSubmitted && isSelected && !isCorrectAnswer && (
                              <XCircle className="w-5 h-5 text-rose-500" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Feedback Explanation */}
                  {isAnswerSubmitted && (
                    <div
                      className={`p-4 rounded-2xl border text-sm ${
                        (isWordOrder
                          ? selectedTiles.join(" ").toLowerCase() === q.correct_answer.toLowerCase()
                          : selectedAnswer === q.correct_answer)
                          ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                          : "bg-rose-50 border-rose-200 text-rose-900"
                      }`}
                    >
                      <p className="font-extrabold mb-0.5">
                        {(isWordOrder
                          ? selectedTiles.join(" ").toLowerCase() === q.correct_answer.toLowerCase()
                          : selectedAnswer === q.correct_answer)
                          ? t.correct
                          : t.tryAgain}
                      </p>
                      <p className="text-xs text-gray-700">
                        {language === "marathi" ? q.explanation_mr : q.explanation_hi}
                      </p>
                    </div>
                  )}

                  {/* Submit / Next Button */}
                  <div>
                    {!isAnswerSubmitted ? (
                      <button
                        type="button"
                        disabled={isWordOrder ? selectedTiles.length === 0 : !selectedAnswer}
                        onClick={handleCheckAnswer}
                        className="w-full py-3.5 px-4 rounded-2xl bg-saathi-500 hover:bg-saathi-600 active:translate-y-0.5 text-white font-extrabold text-base shadow-chunky transition-all disabled:opacity-50"
                      >
                        {t.checkAnswer}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleNextQuiz}
                        className="w-full py-3.5 px-4 rounded-2xl bg-saathi-500 hover:bg-saathi-600 active:translate-y-0.5 text-white font-extrabold text-base shadow-chunky transition-all flex items-center justify-center gap-2"
                      >
                        <span>{t.next}</span>
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="bg-white rounded-3xl p-6 text-center space-y-4">
              <p className="text-gray-600">No quiz questions for this lesson.</p>
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="px-6 py-3 rounded-2xl bg-saathi-500 text-white font-bold"
              >
                Complete Lesson
              </button>
            </div>
          )}
        </div>
      )}

      {/* STEP 3: CELEBRATION & COMPLETION SCREEN */}
      {currentStep === 3 && (
        <div className="bg-white rounded-3xl p-8 shadow-card border border-saathi-200 text-center space-y-6">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-saathi-500 text-white flex items-center justify-center shadow-chunky animate-bounce">
            <Trophy className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-saathi-600">
              {t.congratulations}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-navy-900 mt-1">
              {language === "marathi" ? "धडा यशस्वीपणे पूर्ण झाला!" : language === "hindi" ? "पाठ सफलतापूर्वक पूरा हुआ!" : "Lesson Completed!"}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              {language === "marathi"
                ? `तुम्ही +${lesson.xp_reward} XP गुण मिळवले आहेत!`
                : `You earned +${lesson.xp_reward} XP points!`}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 max-w-xs mx-auto">
            <span className="text-xs text-amber-800 font-bold">
              {language === "marathi"
                ? "आजचा सातत्य (Streak) वाढवला गेला!"
                : "Daily Streak Maintained!"}
            </span>
          </div>

          <div className="space-y-3 pt-2">
            <Link
              href="/learn"
              className="w-full py-4 px-6 rounded-2xl bg-saathi-500 hover:bg-saathi-600 text-white font-extrabold text-base shadow-chunky transition-all flex items-center justify-center gap-2"
            >
              <span>{language === "marathi" ? "सर्व धडे पाहा" : "View All Lessons"}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              href="/dashboard"
              className="w-full py-3 px-4 rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold text-sm block"
            >
              {language === "marathi" ? "मुख्य पानावर जा (Dashboard)" : "Back to Dashboard"}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
