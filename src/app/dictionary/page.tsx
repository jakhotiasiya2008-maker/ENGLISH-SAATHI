"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import { VOCABULARY, Vocabulary } from "@/lib/curriculum/data";
import {
  Bookmark,
  Search,
  Plus,
  Volume2,
  Trash2,
  BookOpen,
  Sparkles,
  Heart
} from "lucide-react";

export default function DictionaryPage() {
  const { language } = useAuth();
  const t = translations[language];

  // Starter personal words
  const [words, setWords] = useState<Vocabulary[]>(() => VOCABULARY.slice(0, 15));
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  // New word form state
  const [newWord, setNewWord] = useState("");
  const [newPhonetic, setNewPhonetic] = useState("");
  const [newMeaning, setNewMeaning] = useState("");
  const [newExample, setNewExample] = useState("");

  const playAudio = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-IN";
      window.speechSynthesis.speak(utter);
    }
  };

  const handleRemoveWord = (wordId: string) => {
    setWords((prev) => prev.filter((w) => w.id !== wordId));
  };

  const handleAddWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.trim() || !newMeaning.trim()) return;

    const item: Vocabulary = {
      id: "custom_" + Date.now(),
      lesson_id: "custom",
      word: newWord.trim(),
      phonetic: newPhonetic.trim() || newWord.trim(),
      part_of_speech: "noun",
      meaning_mr: newMeaning.trim(),
      meaning_hi: newMeaning.trim(),
      meaning_en: newMeaning.trim(),
      example_en: newExample.trim() || `I used ${newWord.trim()} today.`,
      example_mr: "नवीन शब्द नोंद",
      example_hi: "नया शब्द",
      difficulty: "easy",
    };

    setWords([item, ...words]);
    setNewWord("");
    setNewPhonetic("");
    setNewMeaning("");
    setNewExample("");
    setShowAddModal(false);
  };

  const filteredWords = words.filter((w) => {
    const q = searchQuery.toLowerCase();
    return (
      w.word.toLowerCase().includes(q) ||
      w.meaning_mr.toLowerCase().includes(q) ||
      w.meaning_hi.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-20 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 shadow-card border border-saathi-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saathi-100 text-saathi-800 text-xs font-bold mb-2">
            <Bookmark className="w-3.5 h-3.5 text-saathi-600" />
            <span>{t.navDictionary}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-navy-900">
            {language === "marathi" ? "माझा शब्दसंग्रह" : language === "hindi" ? "मेरा शब्दकोश" : "Personal Dictionary"}
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            {language === "marathi"
              ? "तुम्ही जतन केलेले सर्व शब्द आणि त्यांचे सोपे अर्थ येथे राहतील."
              : "All your saved words, phonetic guides, and custom vocabulary in one place."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-saathi-500 hover:bg-saathi-600 active:translate-y-0.5 text-white font-bold text-sm shadow-chunky transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{language === "marathi" ? "नवीन शब्द जोडा" : "Add Word"}</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={language === "marathi" ? "शब्द किंवा अर्थ शोधा..." : "Search words or meanings..."}
          className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm text-gray-900 placeholder:text-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-saathi-500/30 focus:border-saathi-500 transition-all"
        />
      </div>

      {/* Word Cards List */}
      <div className="space-y-3">
        {filteredWords.length > 0 ? (
          filteredWords.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-4 sm:p-5 shadow-soft border border-gray-200/80 hover:border-saathi-200 transition-all flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-base sm:text-lg text-navy-900">
                    {item.word}
                  </h3>
                  <span className="text-xs text-gray-400 font-medium">
                    ({item.phonetic})
                  </span>
                </div>
                <p className="text-sm font-bold text-saathi-700">
                  {language === "marathi" ? item.meaning_mr : item.meaning_hi}
                </p>
                {item.example_en && (
                  <p className="text-xs text-gray-500 italic">
                    "{item.example_en}"
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => playAudio(item.word)}
                  className="p-2.5 rounded-xl bg-saathi-50 hover:bg-saathi-100 text-saathi-600 transition-colors"
                  title="Listen"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveWord(item.id)}
                  className="p-2.5 rounded-xl text-gray-300 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-3xl p-8 text-center text-gray-500 shadow-soft border border-gray-100">
            {language === "marathi" ? "कोणतेही शब्द सापडले नाहीत." : "No words found matching your search."}
          </div>
        )}
      </div>

      {/* Add Custom Word Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-saathi-200 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <h2 className="text-xl font-black text-navy-900">
              {language === "marathi" ? "नवीन इंग्रजी शब्द जोडा" : "Add New English Word"}
            </h2>

            <form onSubmit={handleAddWord} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  इंग्रजी शब्द (English Word)*
                </label>
                <input
                  type="text"
                  required
                  value={newWord}
                  onChange={(e) => setNewWord(e.target.value)}
                  placeholder="उदा. Confidence"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  उच्चार (Phonetic / Devanagari)
                </label>
                <input
                  type="text"
                  value={newPhonetic}
                  onChange={(e) => setNewPhonetic(e.target.value)}
                  placeholder="उदा. कॉन्फिडन्स"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  अर्थ (Meaning in Marathi/Hindi)*
                </label>
                <input
                  type="text"
                  required
                  value={newMeaning}
                  onChange={(e) => setNewMeaning(e.target.value)}
                  placeholder="उदा. आत्मविश्वास"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  उदाहरणाचे वाक्य (Example Sentence)
                </label>
                <input
                  type="text"
                  value={newExample}
                  onChange={(e) => setNewExample(e.target.value)}
                  placeholder="I speak with confidence."
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 px-4 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm"
                >
                  {t.close}
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 rounded-xl bg-saathi-500 hover:bg-saathi-600 text-white font-bold text-sm shadow-sm"
                >
                  {language === "marathi" ? "जतन करा" : "Save Word"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
