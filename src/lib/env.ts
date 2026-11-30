import { z } from "zod";

// Client-safe environment schema (must start with NEXT_PUBLIC_)
const clientEnvSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),

  // Firebase Client Config
  NEXT_PUBLIC_FIREBASE_API_KEY: z.string().optional().or(z.literal("")),
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: z.string().optional().or(z.literal("")),
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: z.string().optional().or(z.literal("")),
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: z.string().optional().or(z.literal("")),
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: z.string().optional().or(z.literal("")),
  NEXT_PUBLIC_FIREBASE_APP_ID: z.string().optional().or(z.literal("")),

  // Legacy Supabase (kept for optional dual compatibility)
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional().or(z.literal("")),
});

// Server-only environment schema
const serverEnvSchema = z.object({
  // Firebase Admin Config (Service Account)
  FIREBASE_PROJECT_ID: z.string().optional().or(z.literal("")),
  FIREBASE_CLIENT_EMAIL: z.string().optional().or(z.literal("")),
  FIREBASE_PRIVATE_KEY: z.string().optional().or(z.literal("")),

  // Legacy Supabase service role
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional().or(z.literal("")),

  // Gemini AI
  GEMINI_API_KEY: z.string().optional().or(z.literal("")),
  GEMINI_MODEL: z.string().default("gemini-2.5-flash"),

  // Rate Limiting
  RATE_LIMIT_REQUESTS_PER_MINUTE: z.coerce.number().default(30),
  RATE_LIMIT_MAX_MESSAGE_LENGTH: z.coerce.number().default(500),
  RATE_LIMIT_MAX_TOKENS: z.coerce.number().default(800),
});

const isServer = typeof window === "undefined";

const clientParse = clientEnvSchema.safeParse({
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  NEXT_PUBLIC_FIREBASE_APP_ID: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
});

if (!clientParse.success) {
  console.warn("Client environment warning:", clientParse.error.format());
}

const serverParse = isServer
  ? serverEnvSchema.safeParse({
      FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID,
      FIREBASE_CLIENT_EMAIL: process.env.FIREBASE_CLIENT_EMAIL,
      FIREBASE_PRIVATE_KEY: process.env.FIREBASE_PRIVATE_KEY,
      SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
      GEMINI_API_KEY: process.env.GEMINI_API_KEY,
      GEMINI_MODEL: process.env.GEMINI_MODEL,
      RATE_LIMIT_REQUESTS_PER_MINUTE: process.env.RATE_LIMIT_REQUESTS_PER_MINUTE,
      RATE_LIMIT_MAX_MESSAGE_LENGTH: process.env.RATE_LIMIT_MAX_MESSAGE_LENGTH,
      RATE_LIMIT_MAX_TOKENS: process.env.RATE_LIMIT_MAX_TOKENS,
    })
  : null;

export const env = {
  // Client safe - General
  appUrl: clientParse.success ? clientParse.data.NEXT_PUBLIC_APP_URL : "http://localhost:3000",

  // Client safe - Firebase
  firebaseApiKey: clientParse.success ? clientParse.data.NEXT_PUBLIC_FIREBASE_API_KEY || "" : "",
  firebaseAuthDomain: clientParse.success ? clientParse.data.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "" : "",
  firebaseProjectId: clientParse.success ? clientParse.data.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "" : "",
  firebaseStorageBucket: clientParse.success ? clientParse.data.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "" : "",
  firebaseMessagingSenderId: clientParse.success ? clientParse.data.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "" : "",
  firebaseAppId: clientParse.success ? clientParse.data.NEXT_PUBLIC_FIREBASE_APP_ID || "" : "",

  // Legacy Supabase
  supabaseUrl: clientParse.success ? clientParse.data.NEXT_PUBLIC_SUPABASE_URL || "" : "",
  supabaseAnonKey: clientParse.success ? clientParse.data.NEXT_PUBLIC_SUPABASE_ANON_KEY || "" : "",

  // Server only - Firebase Admin
  firebaseAdminProjectId: isServer && serverParse?.success ? serverParse.data.FIREBASE_PROJECT_ID || "" : "",
  firebaseAdminClientEmail: isServer && serverParse?.success ? serverParse.data.FIREBASE_CLIENT_EMAIL || "" : "",
  firebaseAdminPrivateKey: isServer && serverParse?.success ? serverParse.data.FIREBASE_PRIVATE_KEY || "" : "",

  // Server only - Gemini AI & Rate Limits
  geminiApiKey: isServer && serverParse?.success ? serverParse.data.GEMINI_API_KEY || "" : "",
  geminiModel: isServer && serverParse?.success ? serverParse.data.GEMINI_MODEL : "gemini-2.5-flash",
  rateLimitRpm: isServer && serverParse?.success ? serverParse.data.RATE_LIMIT_REQUESTS_PER_MINUTE : 30,
  rateLimitMaxMsgLen: isServer && serverParse?.success ? serverParse.data.RATE_LIMIT_MAX_MESSAGE_LENGTH : 500,
  rateLimitMaxTokens: isServer && serverParse?.success ? serverParse.data.RATE_LIMIT_MAX_TOKENS : 800,

  // Status flags
  isFirebaseConfigured: Boolean(
    clientParse.success &&
    clientParse.data.NEXT_PUBLIC_FIREBASE_API_KEY &&
    clientParse.data.NEXT_PUBLIC_FIREBASE_PROJECT_ID
  ),
  isSupabaseConfigured: Boolean(
    clientParse.success &&
    clientParse.data.NEXT_PUBLIC_SUPABASE_URL &&
    clientParse.data.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ),
  isGeminiConfigured: Boolean(isServer && serverParse?.success && serverParse.data.GEMINI_API_KEY),
  isDemoMode: Boolean(!isServer || !serverParse?.success || !serverParse.data.GEMINI_API_KEY),
};

export function getSafeEnvSummary() {
  return {
    firebaseReady: env.isFirebaseConfigured,
    geminiReady: Boolean(isServer && env.geminiApiKey),
    appUrl: env.appUrl,
    mode: (isServer && env.geminiApiKey) ? "production-ai" : "demo-simulated",
  };
}
