import { Language } from "@/lib/i18n/translations";

type LocalizedMessages = Record<Language, string>;

const FIREBASE_ERROR_MAP: Record<string, LocalizedMessages> = {
  "auth/invalid-credential": {
    english: "Incorrect email or password. Please check and try again.",
    marathi: "ईमेल किंवा पासवर्ड चुकीचा आहे. कृपया तपासून पुन्हा प्रयत्न करा.",
    hindi: "ईमेल या पासवर्ड गलत है। कृपया जांचें और फिर प्रयास करें।",
  },
  "auth/user-not-found": {
    english: "No account was found with this email. Please create an account first.",
    marathi: "या ईमेलवर कोणतेही खाते सापडले नाही. कृपया आधी नवीन खाते तयार करा.",
    hindi: "इस ईमेल से कोई खाता नहीं मिला। कृपया पहले नया खाता बनाएं।",
  },
  "auth/wrong-password": {
    english: "Incorrect password. Please try again or reset your password.",
    marathi: "पासवर्ड चुकीचा आहे. कृपया पुन्हा प्रयत्न करा किंवा पासवर्ड बदला.",
    hindi: "पासवर्ड गलत है। कृपया फिर प्रयास करें या पासवर्ड रीसेट करें।",
  },
  "auth/too-many-requests": {
    english: "Too many failed attempts. Please wait a few minutes and try again.",
    marathi: "खूप वेळा चुकीचे प्रयत्न झाले आहेत. कृपया काही मिनिटे थांबून पुन्हा प्रयत्न करा.",
    hindi: "बहुत अधिक गलत प्रयास हुए हैं। कृपया कुछ मिनट रुकें और फिर प्रयास करें।",
  },
  "auth/network-request-failed": {
    english: "Network error while contacting sign-in service. Check your internet connection and try again.",
    marathi: "साइन-इन सेवेशी संपर्क साधताना नेटवर्क त्रुटी आली. कृपया इंटरनेट तपासून पुन्हा प्रयत्न करा.",
    hindi: "साइन-इन सेवा से जुड़ते समय नेटवर्क त्रुटि हुई। कृपया इंटरनेट जांचें और फिर प्रयास करें।",
  },
  "auth/unauthorized-domain": {
    english: "This website domain is not authorized for sign-in in Firebase settings.",
    marathi: "या वेबसाइटचे डोमेन Firebase सेटिंग्जमध्ये साइन-इनसाठी अधिकृत केलेले नाही.",
    hindi: "यह वेबसाइट डोमेन Firebase सेटिंग्स में साइन-इन के लिए अधिकृत नहीं है।",
  },
  "auth/operation-not-allowed": {
    english: "This sign-in method is not enabled yet. Please contact support or enable it in Firebase.",
    marathi: "ही साइन-इन पद्धत अद्याप सुरू केलेली नाही. कृपया Firebase मध्ये सुरू करा.",
    hindi: "यह साइन-इन तरीका अभी चालू नहीं है। कृपया इसे Firebase में चालू करें।",
  },
  "auth/invalid-api-key": {
    english: "App configuration error: the Firebase API key is invalid.",
    marathi: "अ‍ॅप सेटिंग त्रुटी: Firebase API की चुकीची आहे.",
    hindi: "ऐप कॉन्फ़िगरेशन त्रुटि: Firebase API कुंजी अमान्य है।",
  },
  "auth/invalid-email": {
    english: "Please enter a valid email address.",
    marathi: "कृपया योग्य ईमेल पत्ता टाका.",
    hindi: "कृपया सही ईमेल पता दर्ज करें।",
  },
  "auth/email-already-in-use": {
    english: "This email address is already registered. Please sign in instead.",
    marathi: "हा ईमेल पत्ता आधीच नोंदवलेला आहे. कृपया साइन इन करा.",
    hindi: "यह ईमेल पता पहले से पंजीकृत है। कृपया साइन इन करें।",
  },
  "auth/weak-password": {
    english: "Password must be at least 6 characters.",
    marathi: "पासवर्ड किमान ६ अक्षरांचा असावा.",
    hindi: "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।",
  },
  "auth/popup-closed-by-user": {
    english: "Google sign-in window was closed before completing. Please try again.",
    marathi: "Google साइन-इन पूर्ण होण्याआधीच बंद केले गेले. कृपया पुन्हा प्रयत्न करा.",
    hindi: "Google साइन-इन पूरा होने से पहले बंद हो गया। कृपया फिर प्रयास करें।",
  },
  "auth/popup-blocked": {
    english: "Browser blocked the Google sign-in popup. Please allow popups and try again.",
    marathi: "ब्राउझरने Google साइन-इन पॉपअप अडवले आहे. कृपया पॉपअपला परवानगी द्या.",
    hindi: "ब्राउज़र ने Google साइन-इन पॉपअप को रोक दिया है। कृपया पॉपअप की अनुमति दें।",
  },
};

const GENERIC_FALLBACK: LocalizedMessages = {
  english: "Something went wrong, please try again.",
  marathi: "काहीतरी चूक झाली, कृपया पुन्हा प्रयत्न करा.",
  hindi: "कुछ गलत हुआ, कृपया पुनः प्रयास करें।",
};

export function extractFirebaseErrorCode(err: unknown): string {
  if (err && typeof err === "object" && "code" in err && typeof (err as { code?: unknown }).code === "string") {
    return (err as { code: string }).code;
  }
  if (err instanceof Error) {
    const match = err.message.match(/\((auth\/[a-z0-9-]+)\)/i);
    if (match) return match[1];
  }
  return "auth/unknown";
}

export function mapFirebaseAuthError(err: unknown, language: Language): { message: string; code: string } {
  const code = extractFirebaseErrorCode(err);
  const mapped = FIREBASE_ERROR_MAP[code];
  if (mapped) {
    return { message: mapped[language], code };
  }
  return {
    message: `${GENERIC_FALLBACK[language]} (${code})`,
    code,
  };
}

export function reportAuthErrorToServer(flow: string, code: string) {
  if (typeof window === "undefined") return;
  try {
    void fetch("/api/auth/error-log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ flow, code }),
    }).catch(() => {});
  } catch {
    // Non-blocking telemetry
  }
}
