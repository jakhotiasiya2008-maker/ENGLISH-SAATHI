"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";
import { translations } from "@/lib/i18n/translations";
import { SCENARIOS, Scenario } from "@/lib/curriculum/data";
import { voiceProvider, calculateWordMatch } from "@/lib/voice/voice-provider";
import {
  Volume2,
  Mic,
  MicOff,
  Send,
  RotateCcw,
  Sparkles,
  ArrowLeft,
  Bot,
  User,
  Info,
  CheckCircle,
  AlertCircle
} from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  translation?: string;
  tip?: string;
  isSimulated?: boolean;
}

export default function ScenarioChatPage() {
  const params = useParams();
  const scenarioId = params?.scenarioId as string;

  const { language, updateGuestStats } = useAuth();
  const t = translations[language];

  const scenario =
    SCENARIOS.find((s) => s.id === scenarioId) ||
    ({
      id: "free-chat",
      title_en: "Free Conversation with Saathi",
      title_mr: "साथीसोबत मुक्त संभाषण",
      title_hi: "साथी के साथ खुली बातचीत",
      context_en: "Practice speaking freely on any daily topic.",
      context_mr: "कोणत्याही विषयावर मुक्तपणे इंग्रजीत बोला.",
      context_hi: "किसी भी विषय पर अंग्रेजी में बातचीत करें।",
      ai_role: "Patient English Tutor",
      user_role: "Student",
      initial_prompt: "Hello! Welcome. How can I help you practice your English today?",
      target_phrases: [],
      difficulty: "easy",
    } as Scenario);

  // Chat messages
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "initial",
      role: "model",
      content: scenario.initial_prompt,
      translation:
        language === "marathi"
          ? "नमस्कार! स्वागत आहे. आज आपण काय सराव करूया?"
          : "नमस्ते! स्वागत है। आज हम किस बारे में अभ्यास करें?",
      tip: "Tap the microphone to speak or type your reply below.",
    },
  ]);

  const [inputMessage, setInputMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [interimSpeech, setInterimSpeech] = useState("");
  const [micError, setMicError] = useState<string | null>(null);
  const [showSimulatedBanner, setShowSimulatedBanner] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, interimSpeech]);

  // Play TTS
  const playAudio = (text: string) => {
    voiceProvider.speak(text, {
      lang: "en-IN",
      rate: 0.95,
    });
  };

  // Toggle Microphone Listening
  const toggleListening = () => {
    setMicError(null);
    if (isListening) {
      voiceProvider.stopListening();
      setIsListening(false);
      setInterimSpeech("");
    } else {
      setIsListening(true);
      voiceProvider.startListening({
        lang: "en-IN",
        onResult: (transcript, isFinal) => {
          if (isFinal) {
            setInputMessage((prev) => (prev ? `${prev} ${transcript}` : transcript));
            setInterimSpeech("");
            setIsListening(false);
          } else {
            setInterimSpeech(transcript);
          }
        },
        onError: (err) => {
          setIsListening(false);
          setMicError(err);
        },
        onEnd: () => {
          setIsListening(false);
          setInterimSpeech("");
        },
      });
    }
  };

  // Send Message to Server AI route
  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isSending) return;

    setInputMessage("");
    setInterimSpeech("");
    setMicError(null);

    const userMsg: ChatMessage = {
      id: "msg_" + Date.now(),
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsSending(true);

    try {
      const history = messages.slice(-6).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/tutor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          scenarioId: scenario.id,
          conversationHistory: history,
          explanationLanguage: language,
          learnerLevel: "beginner",
        }),
      });

      const data = await res.json();

      if (data.isSimulated) {
        setShowSimulatedBanner(true);
      }

      const botMsg: ChatMessage = {
        id: "msg_bot_" + Date.now(),
        role: "model",
        content: data.reply || "I am glad to practice with you!",
        translation: data.translation,
        tip: data.tip,
        isSimulated: data.isSimulated,
      };

      setMessages((prev) => [...prev, botMsg]);
      // Speak AI reply
      playAudio(botMsg.content);
      // Award engagement XP
      updateGuestStats(10);
    } catch (err: any) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: "err_" + Date.now(),
          role: "model",
          content: "Sorry, I had trouble answering that. Could you repeat?",
          translation: "माफ करा, कृपया पुन्हा बोलाल का?",
          tip: "Check your connection and try again.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "initial",
        role: "model",
        content: scenario.initial_prompt,
        translation:
          language === "marathi"
            ? "नमस्कार! स्वागत आहे. आज आपण काय सराव करूया?"
            : "नमस्ते! स्वागत है। आज हम किस बारे में अभ्यास करें?",
        tip: "Tap the microphone to speak or type your reply below.",
      },
    ]);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-4 pb-28 flex flex-col h-[calc(100vh-5rem)]">
      {/* Top Header */}
      <div className="bg-white rounded-3xl p-4 shadow-card border border-saathi-200 mb-3 shrink-0">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/tutor"
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="text-center flex-1">
            <span className="text-[10px] font-bold text-saathi-600 uppercase tracking-wider block">
              {language === "marathi" ? "साथी एआय संभाषण" : "Saathi AI Conversation"}
            </span>
            <h1 className="text-sm sm:text-base font-black text-navy-900 truncate">
              {language === "marathi" ? scenario.title_mr : scenario.title_en}
            </h1>
          </div>
          <button
            type="button"
            onClick={handleClearChat}
            className="w-9 h-9 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
            title="Clear Chat"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Demo Mode / Simulation Notice */}
        {showSimulatedBanner && (
          <div className="mt-2 p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>
              {language === "marathi"
                ? "डेमो मोड: हे पूर्वनिर्धारित उत्तर आहे. लाइव्ह एआयसाठी .env.local मध्ये GEMINI_API_KEY टाका."
                : "Demo Mode: Simulated response. Configure GEMINI_API_KEY in .env.local for live AI."}
            </span>
          </div>
        )}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 px-1 py-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${
              msg.role === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            {/* Avatar */}
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === "user"
                  ? "bg-saathi-500 text-white"
                  : "bg-emerald-500 text-white"
              }`}
            >
              {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            {/* Bubble */}
            <div
              className={`max-w-[82%] rounded-3xl p-4 shadow-sm space-y-2 ${
                msg.role === "user"
                  ? "bg-saathi-500 text-white rounded-tr-none"
                  : "bg-white text-navy-900 border border-saathi-100 rounded-tl-none"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm sm:text-base font-semibold leading-relaxed">
                  {msg.content}
                </p>
                {msg.role === "model" && (
                  <button
                    type="button"
                    onClick={() => playAudio(msg.content)}
                    className="p-1 text-saathi-600 hover:text-saathi-700 shrink-0"
                    title="Listen"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Translation in Marathi / Hindi */}
              {msg.translation && (
                <div className="pt-2 border-t border-saathi-100 text-xs text-saathi-800 font-medium">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block mb-0.5">
                    {language === "marathi" ? "मराठी अर्थ" : "Translation"}
                  </span>
                  {msg.translation}
                </div>
              )}

              {/* Micro Tip */}
              {msg.tip && (
                <div className="p-2 rounded-xl bg-amber-50 text-amber-900 text-[11px] font-medium border border-amber-100">
                  💡 {msg.tip}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Interim Speech Transcription Bubble */}
        {isListening && interimSpeech && (
          <div className="flex items-start gap-2.5 flex-row-reverse">
            <div className="w-8 h-8 rounded-full bg-saathi-500 text-white flex items-center justify-center shrink-0 animate-pulse">
              <Mic className="w-4 h-4" />
            </div>
            <div className="max-w-[80%] rounded-3xl p-4 bg-saathi-50 border border-saathi-200 text-saathi-900 text-sm font-semibold italic animate-pulse">
              "{interimSpeech}..."
            </div>
          </div>
        )}

        {/* Sending Loader */}
        {isSending && (
          <div className="flex items-center gap-2 text-xs text-gray-400 italic pl-10">
            <Sparkles className="w-3.5 h-3.5 text-saathi-500 animate-spin" />
            <span>{language === "marathi" ? "साथी विचार करत आहे..." : "Saathi is typing..."}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Target Phrases */}
      {scenario.target_phrases.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-2 shrink-0">
          {scenario.target_phrases.map((phrase, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSendMessage(phrase)}
              className="px-3 py-1.5 rounded-full bg-white hover:bg-saathi-50 border border-saathi-200 text-xs font-semibold text-saathi-800 shadow-sm shrink-0 whitespace-nowrap"
            >
              "{phrase}"
            </button>
          ))}
        </div>
      )}

      {/* Mic Error Notice */}
      {micError && (
        <div className="mb-2 p-2.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2 shrink-0">
          <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
          <span>{micError}</span>
        </div>
      )}

      {/* Bottom Sticky Input & Mic Bar */}
      <div className="bg-white rounded-3xl p-2.5 shadow-card border border-saathi-200 flex items-center gap-2 shrink-0">
        {/* Big Mic Button */}
        <button
          type="button"
          onClick={toggleListening}
          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shrink-0 ${
            isListening
              ? "bg-rose-500 text-white animate-pulse shadow-md"
              : "bg-saathi-100 text-saathi-700 hover:bg-saathi-200"
          }`}
          title={isListening ? "Stop listening" : "Tap to speak in English"}
        >
          {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </button>

        {/* Text Input */}
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder={
            isListening
              ? (language === "marathi" ? "बोला, आम्ही ऐकत आहोत..." : "Listening...")
              : (language === "marathi" ? "इंग्रजीत लिहा किंवा माईक दाबा..." : "Type in English or tap mic...")
          }
          className="flex-1 px-3.5 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-saathi-500/30 focus:border-saathi-500 transition-all"
        />

        {/* Send Button */}
        <button
          type="button"
          disabled={!inputMessage.trim() || isSending}
          onClick={() => handleSendMessage()}
          className="w-12 h-12 rounded-2xl bg-saathi-500 hover:bg-saathi-600 active:translate-y-0.5 text-white flex items-center justify-center transition-all disabled:opacity-40 shrink-0"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
