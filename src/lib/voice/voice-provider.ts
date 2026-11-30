// ========================================================
// ENGLISH SAATHI: Voice Provider Abstraction Layer
// Allows swappable STT & TTS implementations (Browser Web Speech,
// Google Cloud Speech, Azure Cognitive Speech).
// ========================================================

export interface VoicePlaybackOptions {
  rate?: number; // 0.5 to 1.5 (default 1.0)
  pitch?: number; // 0.8 to 1.2
  lang?: string; // default "en-IN"
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: any) => void;
}

export interface VoiceRecognitionOptions {
  lang?: string; // default "en-IN"
  continuous?: boolean;
  onResult: (transcript: string, isFinal: boolean) => void;
  onError: (error: string) => void;
  onEnd: () => void;
}

export interface VoiceProvider {
  speak(text: string, options?: VoicePlaybackOptions): void;
  stopSpeaking(): void;
  startListening(options: VoiceRecognitionOptions): void;
  stopListening(): void;
  isSupported(): {
    speechRecognition: boolean;
    speechSynthesis: boolean;
  };
}

/**
 * Standard Browser Web Speech API implementation.
 * Zero external network dependencies, privacy-respecting, zero cost.
 */
export class BrowserWebSpeechVoiceProvider implements VoiceProvider {
  private recognition: any = null;
  private isListening = false;

  isSupported() {
    if (typeof window === "undefined") {
      return { speechRecognition: false, speechSynthesis: false };
    }
    const hasSynth = "speechSynthesis" in window;
    const hasRec =
      "SpeechRecognition" in window || "webkitSpeechRecognition" in window;

    return {
      speechSynthesis: hasSynth,
      speechRecognition: Boolean(hasRec),
    };
  }

  speak(text: string, options?: VoicePlaybackOptions) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      options?.onError?.("SpeechSynthesis is not supported in this environment.");
      return;
    }

    try {
      window.speechSynthesis.cancel(); // Stop any pending utterances
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = options?.lang || "en-IN";
      utterance.rate = options?.rate || 1.0;
      utterance.pitch = options?.pitch || 1.0;

      if (options?.onStart) utterance.onstart = options.onStart;
      if (options?.onEnd) utterance.onend = options.onEnd;
      if (options?.onError) utterance.onerror = (e) => options?.onError?.(e);

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      options?.onError?.(err);
    }
  }

  stopSpeaking() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  startListening(options: VoiceRecognitionOptions) {
    if (typeof window === "undefined") {
      options.onError("Speech recognition not available on server.");
      return;
    }

    const SpeechRec =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRec) {
      options.onError("Speech recognition is not supported in this browser. Please use text input.");
      return;
    }

    try {
      if (this.recognition && this.isListening) {
        this.recognition.stop();
      }

      this.recognition = new SpeechRec();
      this.recognition.lang = options.lang || "en-IN";
      this.recognition.interimResults = true;
      this.recognition.continuous = options.continuous ?? false;

      this.recognition.onstart = () => {
        this.isListening = true;
      };

      this.recognition.onresult = (event: any) => {
        let finalTranscript = "";
        let interimTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const item = event.results[i];
          if (item.isFinal) {
            finalTranscript += item[0].transcript;
          } else {
            interimTranscript += item[0].transcript;
          }
        }

        if (finalTranscript) {
          options.onResult(finalTranscript.trim(), true);
        } else if (interimTranscript) {
          options.onResult(interimTranscript.trim(), false);
        }
      };

      this.recognition.onerror = (event: any) => {
        this.isListening = false;
        let msg = "Microphone error. Please try again.";
        if (event.error === "not-allowed") {
          msg = "Microphone permission denied. Please allow microphone in browser settings.";
        } else if (event.error === "no-speech") {
          msg = "No speech was detected. Please tap and speak clearly.";
        }
        options.onError(msg);
      };

      this.recognition.onend = () => {
        this.isListening = false;
        options.onEnd();
      };

      this.recognition.start();
    } catch (err: any) {
      this.isListening = false;
      options.onError(err?.message || "Could not start microphone.");
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {
        // Ignore
      }
      this.isListening = false;
    }
  }
}

// Global singleton instance for app
export const voiceProvider = new BrowserWebSpeechVoiceProvider();

/**
 * Calculates honest word-match comparison without fake percentage scores.
 * Compares expected phrase against what the user actually said.
 */
export function calculateWordMatch(expected: string, actual: string): {
  matchedWords: string[];
  missingWords: string[];
  totalExpected: number;
  matchScoreText: string;
} {
  const cleanExp = expected.toLowerCase().replace(/[^a-zA-Z0-9\s]/g, "").split(/\s+/).filter(Boolean);
  const cleanAct = actual.toLowerCase().replace(/[^a-zA-Z0-9\s]/g, "").split(/\s+/).filter(Boolean);

  const matchedWords: string[] = [];
  const missingWords: string[] = [];

  for (const word of cleanExp) {
    if (cleanAct.includes(word)) {
      matchedWords.push(word);
    } else {
      missingWords.push(word);
    }
  }

  return {
    matchedWords,
    missingWords,
    totalExpected: cleanExp.length,
    matchScoreText: `${matchedWords.length}/${cleanExp.length} words spoken clearly`,
  };
}
