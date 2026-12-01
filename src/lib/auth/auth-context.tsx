"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  sendSignInLinkToEmail,
  updateProfile,
} from "firebase/auth";
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase/config";
import { Language, translations } from "@/lib/i18n/translations";
import { env } from "@/lib/env";
import { mapFirebaseAuthError, reportAuthErrorToServer } from "@/lib/auth/firebase-errors";

export interface UserProfile {
  id: string;
  display_name: string;
  avatar_url?: string;
  explanation_language: Language;
  current_level: "beginner" | "elementary" | "intermediate";
  timezone: string;
}

export interface UserStats {
  total_xp: number;
  current_streak: number;
  highest_streak: number;
  lessons_completed: number;
  words_learned: number;
}

export interface GuestProgress {
  total_xp: number;
  current_streak: number;
  highest_streak: number;
  completed_lessons: string[];
  saved_dictionary_words: { word: string; meaning: string }[];
  last_active_date: string;
}

interface AuthContextType {
  user: FirebaseUser | null;
  profile: UserProfile | null;
  stats: UserStats;
  isGuest: boolean;
  isLoading: boolean;
  isConfigBroken: boolean;
  configInvalidVars: string[];
  language: Language;
  setLanguage: (lang: Language) => void;
  guestProgress: GuestProgress | null;
  signInWithPassword: (email: string, pass: string) => Promise<{ error: string | null }>;
  signUpWithPassword: (
    email: string,
    pass: string,
    name: string,
    lang: Language
  ) => Promise<{ error: string | null; user?: FirebaseUser | null }>;
  signInWithMagicLink: (email: string) => Promise<{ error: string | null }>;
  signInWithGoogle: () => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  enterGuestMode: () => void;
  migrateGuestProgress: () => Promise<{ success: boolean; error?: string }>;
  refreshProfileAndStats: () => Promise<void>;
  updateGuestStats: (deltaXp: number, lessonId?: string) => void;
}

const GUEST_STORAGE_KEY = "saathi_guest_progress_v1";

const defaultGuestProgress: GuestProgress = {
  total_xp: 0,
  current_streak: 1,
  highest_streak: 1,
  completed_lessons: [],
  saved_dictionary_words: [],
  last_active_date: new Date().toISOString().split("T")[0],
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<UserStats>({
    total_xp: 0,
    current_streak: 0,
    highest_streak: 0,
    lessons_completed: 0,
    words_learned: 0,
  });
  const [isGuest, setIsGuest] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isConfigBroken, setIsConfigBroken] = useState<boolean>(false);
  const [configInvalidVars, setConfigInvalidVars] = useState<string[]>([]);
  const [language, setLanguageState] = useState<Language>("marathi");
  const [guestProgress, setGuestProgress] = useState<GuestProgress | null>(null);

  const syncServerSession = async (firebaseUser: FirebaseUser) => {
    if (typeof window === "undefined") return;
    document.cookie = `saathi_auth_uid=${firebaseUser.uid}; path=/; max-age=2592000; SameSite=Lax`;
    document.cookie = "saathi_guest_mode=false; path=/; max-age=0";
    localStorage.removeItem("saathi_guest_mode");
    try {
      const idToken = await firebaseUser.getIdToken();
      await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });
    } catch {
      // Non-blocking fallback: client cookie is already set
    }
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("saathi_preferred_lang", lang);
      document.cookie = `saathi_lang=${lang}; path=/; max-age=31536000`;
    }
  };

  const loadGuestProgress = (): GuestProgress => {
    if (typeof window === "undefined") return defaultGuestProgress;
    try {
      const saved = localStorage.getItem(GUEST_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn("Failed reading guest progress", e);
    }
    return defaultGuestProgress;
  };

  const updateGuestStats = (deltaXp: number, lessonId?: string) => {
    if (isGuest) {
      setGuestProgress((prev) => {
        const current = prev || defaultGuestProgress;
        const today = new Date().toISOString().split("T")[0];
        const isConsecutive = current.last_active_date !== today;
        const newStreak = isConsecutive ? current.current_streak + 1 : current.current_streak;

        const completed = lessonId && !current.completed_lessons.includes(lessonId)
          ? [...current.completed_lessons, lessonId]
          : current.completed_lessons;

        const updated: GuestProgress = {
          total_xp: current.total_xp + deltaXp,
          current_streak: newStreak,
          highest_streak: Math.max(current.highest_streak, newStreak),
          completed_lessons: completed,
          saved_dictionary_words: current.saved_dictionary_words,
          last_active_date: today,
        };

        if (typeof window !== "undefined") {
          localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(updated));
        }

        setStats({
          total_xp: updated.total_xp,
          current_streak: updated.current_streak,
          highest_streak: updated.highest_streak,
          lessons_completed: updated.completed_lessons.length,
          words_learned: updated.saved_dictionary_words.length,
        });

        return updated;
      });
    } else if (user && db) {
      // Sync XP to Firestore for authenticated user
      const today = new Date().toISOString().split("T")[0];
      const statsRef = doc(db, "user_stats", user.uid);
      const newTotal = stats.total_xp + deltaXp;

      updateDoc(statsRef, {
        total_xp: newTotal,
        last_active_date: today,
        updated_at: serverTimestamp(),
      }).catch(console.warn);

      setStats((prev) => ({
        ...prev,
        total_xp: newTotal,
      }));
    }
  };

  const fetchProfileAndStats = async (uid: string) => {
    if (!db) return;
    try {
      const profileSnap = await getDoc(doc(db, "profiles", uid));
      if (profileSnap.exists()) {
        const data = profileSnap.data();
        setProfile({
          id: uid,
          display_name: data.display_name || "Learner",
          avatar_url: data.avatar_url,
          explanation_language: data.explanation_language || "marathi",
          current_level: data.current_level || "beginner",
          timezone: data.timezone || "Asia/Kolkata",
        });
        if (data.explanation_language) {
          setLanguageState(data.explanation_language as Language);
        }
      }

      const statsSnap = await getDoc(doc(db, "user_stats", uid));
      if (statsSnap.exists()) {
        const s = statsSnap.data();
        setStats({
          total_xp: s.total_xp || 0,
          current_streak: s.current_streak || 1,
          highest_streak: s.highest_streak || 1,
          lessons_completed: s.lessons_completed || 0,
          words_learned: s.words_learned || 0,
        });
      }
    } catch (err) {
      console.warn("Error fetching Firestore user data:", err);
    }
  };

  useEffect(() => {
    // 1. Initial check for preferred language
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("saathi_preferred_lang") as Language;
      if (savedLang && ["marathi", "hindi", "english"].includes(savedLang)) {
        setLanguageState(savedLang);
      }
    }

    // 2. Check Firebase configuration
    const isProd = process.env.NODE_ENV === "production";
    if (!auth || !env.isFirebaseConfigured) {
      if (isProd) {
        setIsConfigBroken(true);
        setConfigInvalidVars(["NEXT_PUBLIC_FIREBASE_*"]);
      } else {
        // In local dev before credentials are supplied, allow guest mode
        setIsGuest(true);
        const gp = loadGuestProgress();
        setGuestProgress(gp);
        setStats({
          total_xp: gp.total_xp,
          current_streak: gp.current_streak,
          highest_streak: gp.highest_streak,
          lessons_completed: gp.completed_lessons.length,
          words_learned: gp.saved_dictionary_words.length,
        });
      }
      setIsLoading(false);
      return;
    }

    if (isProd) {
      void fetch("/api/health")
        .then((r) => r.json())
        .then((data) => {
          if (data?.environment && data.environment.configured === false) {
            setIsConfigBroken(true);
            setConfigInvalidVars(Array.isArray(data.environment.invalidVars) ? data.environment.invalidVars : []);
          }
        })
        .catch(() => {});
    }

    // 3. Listen to Firebase Auth state
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        setIsGuest(false);
        await syncServerSession(firebaseUser);
        await fetchProfileAndStats(firebaseUser.uid);
      } else {
        const isGuestStored =
          typeof window !== "undefined" &&
          (document.cookie.includes("saathi_guest_mode=true") ||
            localStorage.getItem("saathi_guest_mode") === "true");

        if (isGuestStored) {
          setIsGuest(true);
          const gp = loadGuestProgress();
          setGuestProgress(gp);
          setStats({
            total_xp: gp.total_xp,
            current_streak: gp.current_streak,
            highest_streak: gp.highest_streak,
            lessons_completed: gp.completed_lessons.length,
            words_learned: gp.saved_dictionary_words.length,
          });
        }
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithPassword = async (email: string, pass: string) => {
    if (!auth) {
      reportAuthErrorToServer("sign-in", "auth/invalid-api-key");
      const mapped = mapFirebaseAuthError({ code: "auth/invalid-api-key" }, language);
      return { error: mapped.message };
    }
    try {
      const cred = await signInWithEmailAndPassword(auth, email, pass);
      setUser(cred.user);
      setIsGuest(false);
      await syncServerSession(cred.user);
      await fetchProfileAndStats(cred.user.uid);
      return { error: null };
    } catch (err: unknown) {
      const mapped = mapFirebaseAuthError(err, language);
      reportAuthErrorToServer("sign-in", mapped.code);
      return { error: mapped.message };
    }
  };

  const signUpWithPassword = async (
    email: string,
    pass: string,
    name: string,
    lang: Language
  ) => {
    if (!auth || !db) {
      reportAuthErrorToServer("sign-up", "auth/invalid-api-key");
      const mapped = mapFirebaseAuthError({ code: "auth/invalid-api-key" }, language);
      return { error: mapped.message };
    }
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      await updateProfile(cred.user, { displayName: name });

      // Initialize Firestore Profile
      await setDoc(doc(db, "profiles", cred.user.uid), {
        id: cred.user.uid,
        display_name: name,
        email: email,
        explanation_language: lang,
        current_level: "beginner",
        timezone: "Asia/Kolkata",
        created_at: serverTimestamp(),
        updated_at: serverTimestamp(),
      });

      // Initialize Firestore Stats
      await setDoc(doc(db, "user_stats", cred.user.uid), {
        user_id: cred.user.uid,
        total_xp: 0,
        current_streak: 1,
        highest_streak: 1,
        lessons_completed: 0,
        words_learned: 0,
        last_active_date: new Date().toISOString().split("T")[0],
        updated_at: serverTimestamp(),
      });

      setUser(cred.user);
      setIsGuest(false);
      await syncServerSession(cred.user);
      await fetchProfileAndStats(cred.user.uid);

      return { error: null, user: cred.user };
    } catch (err: unknown) {
      const mapped = mapFirebaseAuthError(err, language);
      reportAuthErrorToServer("sign-up", mapped.code);
      return { error: mapped.message };
    }
  };

  const signInWithMagicLink = async (email: string) => {
    if (!auth) {
      reportAuthErrorToServer("magic-link", "auth/invalid-api-key");
      const mapped = mapFirebaseAuthError({ code: "auth/invalid-api-key" }, language);
      return { error: mapped.message };
    }
    try {
      const actionCodeSettings = {
        url: `${window.location.origin}/auth/callback`,
        handleCodeInApp: true,
      };
      await sendSignInLinkToEmail(auth, email, actionCodeSettings);
      if (typeof window !== "undefined") {
        window.localStorage.setItem("emailForSignIn", email);
      }
      return { error: null };
    } catch (err: unknown) {
      const mapped = mapFirebaseAuthError(err, language);
      reportAuthErrorToServer("magic-link", mapped.code);
      return { error: mapped.message };
    }
  };

  const signInWithGoogle = async () => {
    if (!auth || !db) {
      reportAuthErrorToServer("google", "auth/invalid-api-key");
      const mapped = mapFirebaseAuthError({ code: "auth/invalid-api-key" }, language);
      return { error: mapped.message };
    }
    try {
      const provider = new GoogleAuthProvider();
      const cred = await signInWithPopup(auth, provider);

      // Create profile in Firestore if first login
      const profileRef = doc(db, "profiles", cred.user.uid);
      const snap = await getDoc(profileRef);
      if (!snap.exists()) {
        await setDoc(profileRef, {
          id: cred.user.uid,
          display_name: cred.user.displayName || "Learner",
          email: cred.user.email,
          avatar_url: cred.user.photoURL,
          explanation_language: language,
          current_level: "beginner",
          timezone: "Asia/Kolkata",
          created_at: serverTimestamp(),
          updated_at: serverTimestamp(),
        });

        await setDoc(doc(db, "user_stats", cred.user.uid), {
          user_id: cred.user.uid,
          total_xp: 0,
          current_streak: 1,
          highest_streak: 1,
          lessons_completed: 0,
          words_learned: 0,
          last_active_date: new Date().toISOString().split("T")[0],
          updated_at: serverTimestamp(),
        });
      }

      setUser(cred.user);
      setIsGuest(false);
      await syncServerSession(cred.user);
      await fetchProfileAndStats(cred.user.uid);

      return { error: null };
    } catch (err: unknown) {
      const mapped = mapFirebaseAuthError(err, language);
      reportAuthErrorToServer("google", mapped.code);
      return { error: mapped.message };
    }
  };

  const signOut = async () => {
    if (auth) {
      await firebaseSignOut(auth);
    }
    setUser(null);
    setProfile(null);
    setIsGuest(false);
    if (typeof window !== "undefined") {
      document.cookie = "saathi_auth_uid=; path=/; max-age=0";
      document.cookie = "saathi_guest_mode=false; path=/; max-age=0";
      localStorage.removeItem("saathi_guest_mode");
      try {
        await fetch("/api/auth/session", { method: "DELETE" });
      } catch {
        // Ignore network errors on sign-out cleanup
      }
    }
  };

  const enterGuestMode = () => {
    setIsGuest(true);
    setUser(null);
    if (typeof window !== "undefined") {
      document.cookie = "saathi_guest_mode=true; path=/; max-age=31536000";
      localStorage.setItem("saathi_guest_mode", "true");
    }
    const gp = loadGuestProgress();
    setGuestProgress(gp);
    setStats({
      total_xp: gp.total_xp,
      current_streak: gp.current_streak,
      highest_streak: gp.highest_streak,
      lessons_completed: gp.completed_lessons.length,
      words_learned: gp.saved_dictionary_words.length,
    });
  };

  const migrateGuestProgress = async (): Promise<{ success: boolean; error?: string }> => {
    if (!user || !db || !guestProgress) {
      return { success: false, error: "No user or guest progress to migrate" };
    }
    try {
      // 1. Record completed lessons in Firestore
      for (const lessonId of guestProgress.completed_lessons) {
        await setDoc(
          doc(db, "user_progress", `${user.uid}_${lessonId}`),
          {
            user_id: user.uid,
            lesson_id: lessonId,
            status: "completed",
            score: 100,
            completed_at: serverTimestamp(),
          },
          { merge: true }
        );
      }

      // 2. Transfer XP and update Firestore user_stats
      const statsRef = doc(db, "user_stats", user.uid);
      const statsSnap = await getDoc(statsRef);
      const existingXp = statsSnap.exists() ? statsSnap.data().total_xp || 0 : 0;
      const combinedXp = existingXp + guestProgress.total_xp;

      await setDoc(
        statsRef,
        {
          total_xp: combinedXp,
          lessons_completed: Math.max(
            statsSnap.exists() ? statsSnap.data().lessons_completed || 0 : 0,
            guestProgress.completed_lessons.length
          ),
          current_streak: Math.max(
            statsSnap.exists() ? statsSnap.data().current_streak || 1 : 1,
            guestProgress.current_streak
          ),
          updated_at: serverTimestamp(),
        },
        { merge: true }
      );

      // 3. Clear local storage
      if (typeof window !== "undefined") {
        localStorage.removeItem(GUEST_STORAGE_KEY);
      }
      setGuestProgress(null);
      await fetchProfileAndStats(user.uid);

      return { success: true };
    } catch (err: any) {
      console.warn("Firebase migration error:", err);
      return { success: false, error: err?.message || "Migration failed" };
    }
  };

  const refreshProfileAndStats = async () => {
    if (user) {
      await fetchProfileAndStats(user.uid);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        stats,
        isGuest,
        isLoading,
        isConfigBroken,
        configInvalidVars,
        language,
        setLanguage,
        guestProgress,
        signInWithPassword,
        signUpWithPassword,
        signInWithMagicLink,
        signInWithGoogle,
        signOut,
        enterGuestMode,
        migrateGuestProgress,
        refreshProfileAndStats,
        updateGuestStats,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
