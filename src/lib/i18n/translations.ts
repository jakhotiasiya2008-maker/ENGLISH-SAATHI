// ========================================================
// ENGLISH SAATHI: Bilingual UI Strings (Marathi, Hindi, English)
// Designed for elder parents, first-time smartphone learners,
// and beginners who need reassuring, cheerful, clear guidance.
// ========================================================

export type Language = "marathi" | "hindi" | "english";

export interface TranslationStrings {
  // Brand & Welcome
  appName: string;
  tagline: string;
  welcomeBack: string;
  getStarted: string;

  // Auth
  signIn: string;
  signUp: string;
  signOut: string;
  email: string;
  password: string;
  fullName: string;
  preferredLanguage: string;
  showPassword: string;
  hidePassword: string;
  magicLink: string;
  sendMagicLink: string;
  orContinueWith: string;
  googleSignIn: string;
  continueAsGuest: string;
  guestNotice: string;
  guestBanner: string;
  guestMigratePrompt: string;
  forgotPassword: string;
  resetPassword: string;
  resetSent: string;
  noAccount: string;
  alreadyHaveAccount: string;

  // Errors
  invalidEmail: string;
  invalidCredentials: string;
  weakPassword: string;
  networkError: string;
  somethingWentWrong: string;

  // Navigation
  navHome: string;
  navLearn: string;
  navPractice: string;
  navBuilder: string;
  navTutor: string;
  navDictionary: string;
  navProfile: string;

  // Dashboard & Gamification
  dailyStreak: string;
  daysStreak: string;
  totalXp: string;
  level: string;
  dailyGoal: string;
  dailyMissions: string;
  continueLearning: string;
  reviewDue: string;
  achievements: string;
  practiceSpeaking: string;

  // Buttons & Actions
  continue: string;
  submit: string;
  checkAnswer: string;
  next: string;
  listen: string;
  speak: string;
  slowAudio: string;
  saveToDictionary: string;
  savedToDictionary: string;
  congratulations: string;
  correct: string;
  tryAgain: string;
  close: string;
}

export const translations: Record<Language, TranslationStrings> = {
  marathi: {
    appName: "इंग्लिश साथी",
    tagline: "आपल्या मातृभाषेतून आत्मविश्वासाने इंग्रजी शिका",
    welcomeBack: "पुन्हा स्वागत आहे!",
    getStarted: "शिकायला सुरुवात करा",

    signIn: "लॉग इन करा",
    signUp: "नवीन खाते उघडा",
    signOut: "बाहेर पडा",
    email: "ईमेल पत्ता",
    password: "पासवर्ड",
    fullName: "आपले पूर्ण नाव",
    preferredLanguage: "मार्गदर्शक भाषा निवडा",
    showPassword: "पासवर्ड दाखवा",
    hidePassword: "पासवर्ड लपवा",
    magicLink: "ईमेल लिंकने प्रवेश करा",
    sendMagicLink: "लॉग इन लिंक पाठवा",
    orContinueWith: "किंवा याद्वारे सुरू ठेवा",
    googleSignIn: "गुगलने (Google) सुरू करा",
    continueAsGuest: "खात्याशिवाय पाहा (गेस्ट मोड)",
    guestNotice: "सूचना: तुम्ही गेस्ट मोडमध्ये आहात. तुमचा अभ्यास सध्या फक्त या मोबाईलवर सुरक्षित आहे.",
    guestBanner: "अभ्यास सुरक्षित ठेवण्यासाठी आणि कधीही न गमावण्यासाठी खाते उघडा.",
    guestMigratePrompt: "गेस्ट मोडमधील प्रगती नवीन खात्यात जतन करा",
    forgotPassword: "पासवर्ड विसरलात का?",
    resetPassword: "पासवर्ड बदला",
    resetSent: "पासवर्ड बदलण्याची लिंक तुमच्या ईमेलवर पाठवली आहे.",
    noAccount: "खाते नाही का? नवीन खाते उघडा",
    alreadyHaveAccount: "आधीच खाते आहे? लॉग इन करा",

    invalidEmail: "कृपया योग्य ईमेल पत्ता टाका.",
    invalidCredentials: "ईमेल किंवा पासवर्ड चुकीचा आहे.",
    weakPassword: "पासवर्ड किमान ६ अक्षरांचा असावा.",
    networkError: "इंटरनेट कनेक्शन तपासा.",
    somethingWentWrong: "काहीतरी चूक झाली, कृपया पुन्हा प्रयत्न करा.",

    navHome: "मुख्य",
    navLearn: "धडे",
    navPractice: "सराव",
    navBuilder: "वाक्य बनवा",
    navTutor: "साथी शिक्षक",
    navDictionary: "शब्दसंग्रह",
    navProfile: "माझे प्रोफाईल",

    dailyStreak: "सातत्य (Streak)",
    daysStreak: "दिवस",
    totalXp: "एकूण गुण (XP)",
    level: "पातळी",
    dailyGoal: "आजचे ध्येय",
    dailyMissions: "आजची कार्ये",
    continueLearning: "शिकणे पुढे सुरू ठेवा",
    reviewDue: "उजळणी बाकी शब्द",
    achievements: "मिळालेले पुरस्कार",
    practiceSpeaking: "बोलण्याचा सराव करा",

    continue: "पुढे चला",
    submit: "जमा करा",
    checkAnswer: "उत्तर तपासा",
    next: "पुढचा प्रश्न",
    listen: "ऐका",
    speak: "बोला",
    slowAudio: "हळू ऐका",
    saveToDictionary: "शब्द जतन करा",
    savedToDictionary: "जतन झाले",
    congratulations: "अभिनंदन!",
    correct: "शाब्बास! अगदी बरोबर उत्तर!",
    tryAgain: "पुन्हा प्रयत्न करा, काळजी करू नका!",
    close: "बंद करा",
  },

  hindi: {
    appName: "इंग्लिश साथी",
    tagline: "अपनी भाषा में पूरे आत्मविश्वास से अंग्रेजी सीखें",
    welcomeBack: "वापसी पर स्वागत है!",
    getStarted: "सीखना शुरू करें",

    signIn: "लॉग इन करें",
    signUp: "नया खाता बनाएँ",
    signOut: "लॉग आउट",
    email: "ईमेल पता",
    password: "पासवर्ड",
    fullName: "आपका पूरा नाम",
    preferredLanguage: "अपनी भाषा चुनें",
    showPassword: "पासवर्ड दिखाएँ",
    hidePassword: "पासवर्ड छुपाएँ",
    magicLink: "ईमेल लिंक से प्रवेश करें",
    sendMagicLink: "लॉग इन लिंक भेजें",
    orContinueWith: "या इसके माध्यम से जारी रखें",
    googleSignIn: "गूगल (Google) से जारी रखें",
    continueAsGuest: "बिना खाते के आज़माएँ (गेस्ट मोड)",
    guestNotice: "सूचना: आप गेस्ट मोड में हैं। आपकी पढ़ाई केवल इसी फोन में सुरक्षित है।",
    guestBanner: "अपनी प्रगति को सुरक्षित रखने के लिए एक सरल खाता बनाएँ।",
    guestMigratePrompt: "गेस्ट मोड की प्रगति नए खाते में जोड़ें",
    forgotPassword: "पासवर्ड भूल गए?",
    resetPassword: "पासवर्ड रीसेट करें",
    resetSent: "पासवर्ड रीसेट करने का लिंक आपके ईमेल पर भेजा गया है।",
    noAccount: "खाता नहीं है? नया खाता बनाएँ",
    alreadyHaveAccount: "पहले से खाता है? लॉग इन करें",

    invalidEmail: "कृपया सही ईमेल पता दर्ज करें।",
    invalidCredentials: "ईमेल या पासवर्ड गलत है।",
    weakPassword: "पासवर्ड कम से कम ६ अक्षरों का होना चाहिए।",
    networkError: "इंटरनेट कनेक्शन की जाँच करें।",
    somethingWentWrong: "कुछ गलत हुआ, कृपया पुनः प्रयास करें।",

    navHome: "होम",
    navLearn: "पाठ",
    navPractice: "अभ्यास",
    navBuilder: "वाक्य बनाएँ",
    navTutor: "साथी शिक्षक",
    navDictionary: "शब्दकोश",
    navProfile: "मेरी प्रोफाइल",

    dailyStreak: "लगातार दिन (Streak)",
    daysStreak: "दिन",
    totalXp: "कुल अंक (XP)",
    level: "स्तर",
    dailyGoal: "आज का लक्ष्य",
    dailyMissions: "आज के मिशन",
    continueLearning: "आगे सीखें",
    reviewDue: "दोहराने के लिए शब्द",
    achievements: "उपलब्धियाँ",
    practiceSpeaking: "बोलने का अभ्यास करें",

    continue: "आगे बढ़ें",
    submit: "जमा करें",
    checkAnswer: "उत्तर जाँचें",
    next: "अगला प्रश्न",
    listen: "सुनें",
    speak: "बोलें",
    slowAudio: "धीमी आवाज़",
    saveToDictionary: "शब्द सहेजें",
    savedToDictionary: "सहेजा गया",
    congratulations: "बधाई हो!",
    correct: "शाबाश! बिल्कुल सही उत्तर!",
    tryAgain: "फिर से प्रयास करें, कोई बात नहीं!",
    close: "बंद करें",
  },

  english: {
    appName: "English Saathi",
    tagline: "Learn spoken English with confidence and your friendly companion",
    welcomeBack: "Welcome back!",
    getStarted: "Get Started",

    signIn: "Sign In",
    signUp: "Create Account",
    signOut: "Sign Out",
    email: "Email address",
    password: "Password",
    fullName: "Full Name",
    preferredLanguage: "Explanation Language",
    showPassword: "Show password",
    hidePassword: "Hide password",
    magicLink: "Sign in with Magic Link",
    sendMagicLink: "Send Magic Link",
    orContinueWith: "Or continue with",
    googleSignIn: "Continue with Google",
    continueAsGuest: "Try as Guest (Local Demo)",
    guestNotice: "Notice: You are in Guest Mode. Progress is saved only on this device.",
    guestBanner: "Create a free account to back up and sync your progress anywhere.",
    guestMigratePrompt: "Save Guest Progress to New Account",
    forgotPassword: "Forgot password?",
    resetPassword: "Reset Password",
    resetSent: "Password reset link has been sent to your email.",
    noAccount: "Don't have an account? Sign up",
    alreadyHaveAccount: "Already have an account? Sign in",

    invalidEmail: "Please enter a valid email address.",
    invalidCredentials: "Incorrect email or password.",
    weakPassword: "Password must be at least 6 characters.",
    networkError: "Check your internet connection.",
    somethingWentWrong: "Something went wrong, please try again.",

    navHome: "Home",
    navLearn: "Lessons",
    navPractice: "Practice",
    navBuilder: "Sentence Builder",
    navTutor: "Saathi AI Tutor",
    navDictionary: "Dictionary",
    navProfile: "Profile",

    dailyStreak: "Daily Streak",
    daysStreak: "days",
    totalXp: "Total XP",
    level: "Level",
    dailyGoal: "Daily Goal",
    dailyMissions: "Daily Missions",
    continueLearning: "Continue Learning",
    reviewDue: "Words Due for Review",
    achievements: "Achievements",
    practiceSpeaking: "Practice Speaking",

    continue: "Continue",
    submit: "Submit",
    checkAnswer: "Check Answer",
    next: "Next Question",
    listen: "Listen",
    speak: "Speak",
    slowAudio: "Slow Audio",
    saveToDictionary: "Save Word",
    savedToDictionary: "Saved",
    congratulations: "Congratulations!",
    correct: "Great job! That's correct!",
    tryAgain: "Give it another try, no worries!",
    close: "Close",
  },
};
