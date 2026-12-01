import { z } from "zod";

/**
 * Trim whitespace and strip matching wrapping quotes ("..." or '...')
 * that are often introduced when pasting into Vercel or .env files.
 */
export function cleanEnvString(value: string | undefined | null): string {
  if (!value) return "";
  let cleaned = value.trim();
  if (
    (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
    (cleaned.startsWith("'") && cleaned.endsWith("'"))
  ) {
    cleaned = cleaned.slice(1, -1).trim();
  }
  return cleaned;
}

/**
 * Safely parse a positive integer from an env var after trimming.
 */
function parsePositiveInt(value: string | undefined, fallback: number): number {
  const cleaned = cleanEnvString(value);
  if (!cleaned) return fallback;
  const parsed = Number.parseInt(cleaned, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) return fallback;
  return parsed;
}

/**
 * Normalize a PEM private key from env (handles literal "\n", CRLF, wrapping quotes, and whitespace)
 * and validate BEGIN/END PRIVATE KEY markers.
 */
export function normalizePrivateKey(raw: string | undefined): {
  key: string;
  valid: boolean;
  reason?: string;
} {
  const cleaned = cleanEnvString(raw);
  if (!cleaned) {
    return { key: "", valid: false, reason: "missing" };
  }

  const normalized = cleaned.replace(/\\n/g, "\n").replace(/\r\n/g, "\n").trim();
  const hasBegin = /-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(normalized);
  const hasEnd = /-----END [A-Z ]*PRIVATE KEY-----/.test(normalized);

  if (!hasBegin || !hasEnd) {
    return { key: "", valid: false, reason: "missing BEGIN/END PRIVATE KEY markers" };
  }

  return { key: normalized, valid: true };
}

const serviceAccountJsonSchema = z.object({
  project_id: z.string().min(1),
  client_email: z.string().email(),
  private_key: z.string().min(1),
});

/**
 * Parse optional FIREBASE_SERVICE_ACCOUNT_JSON (raw JSON or base64-encoded JSON).
 */
function parseServiceAccountJson(raw: string | undefined): {
  projectId: string;
  clientEmail: string;
  privateKey: string;
  valid: boolean;
  present: boolean;
} {
  const cleaned = cleanEnvString(raw);
  if (!cleaned) {
    return { projectId: "", clientEmail: "", privateKey: "", valid: false, present: false };
  }

  const candidates = [cleaned];
  if (!cleaned.startsWith("{") && typeof Buffer !== "undefined") {
    try {
      candidates.push(Buffer.from(cleaned, "base64").toString("utf8").trim());
    } catch {
      // Not valid base64
    }
  }

  for (const candidate of candidates) {
    try {
      const parsedJson = JSON.parse(candidate);
      const parsed = serviceAccountJsonSchema.safeParse(parsedJson);
      if (parsed.success) {
        const pk = normalizePrivateKey(parsed.data.private_key);
        if (pk.valid) {
          return {
            projectId: cleanEnvString(parsed.data.project_id),
            clientEmail: cleanEnvString(parsed.data.client_email),
            privateKey: pk.key,
            valid: true,
            present: true,
          };
        }
      }
    } catch {
      // Try next candidate
    }
  }

  return { projectId: "", clientEmail: "", privateKey: "", valid: false, present: true };
}

const trimmedString = z
  .string()
  .optional()
  .transform((v) => cleanEnvString(v));

// Client-safe environment schema (only NEXT_PUBLIC_* vars)
const clientEnvSchema = z.object({
  NEXT_PUBLIC_APP_URL: trimmedString.transform((v) => {
    if (!v) return "http://localhost:3001";
    try {
      new URL(v);
      return v;
    } catch {
      return "http://localhost:3001";
    }
  }),
  NEXT_PUBLIC_FIREBASE_API_KEY: trimmedString,
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: trimmedString,
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: trimmedString,
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: trimmedString,
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: trimmedString,
  NEXT_PUBLIC_FIREBASE_APP_ID: trimmedString,
});

// Server-only environment schema
const serverEnvSchema = z.object({
  FIREBASE_PROJECT_ID: trimmedString,
  FIREBASE_CLIENT_EMAIL: trimmedString,
  FIREBASE_PRIVATE_KEY: trimmedString,
  FIREBASE_SERVICE_ACCOUNT_JSON: trimmedString,
  GEMINI_API_KEY: trimmedString,
  GEMINI_MODEL: trimmedString.transform((v) => v || "gemini-3.8-flash"),
  RATE_LIMIT_REQUESTS_PER_MINUTE: trimmedString.transform((v) => parsePositiveInt(v, 30)),
  RATE_LIMIT_MAX_MESSAGE_LENGTH: trimmedString.transform((v) => parsePositiveInt(v, 500)),
  RATE_LIMIT_MAX_TOKENS: trimmedString.transform((v) => parsePositiveInt(v, 800)),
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
});

const serverParse = isServer
  ? serverEnvSchema.safeParse({
      FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID,
      FIREBASE_CLIENT_EMAIL: process.env.FIREBASE_CLIENT_EMAIL,
      FIREBASE_PRIVATE_KEY: process.env.FIREBASE_PRIVATE_KEY,
      FIREBASE_SERVICE_ACCOUNT_JSON: process.env.FIREBASE_SERVICE_ACCOUNT_JSON,
      GEMINI_API_KEY: process.env.GEMINI_API_KEY,
      GEMINI_MODEL: process.env.GEMINI_MODEL,
      RATE_LIMIT_REQUESTS_PER_MINUTE: process.env.RATE_LIMIT_REQUESTS_PER_MINUTE,
      RATE_LIMIT_MAX_MESSAGE_LENGTH: process.env.RATE_LIMIT_MAX_MESSAGE_LENGTH,
      RATE_LIMIT_MAX_TOKENS: process.env.RATE_LIMIT_MAX_TOKENS,
    })
  : null;

const clientData = clientParse.success
  ? clientParse.data
  : {
      NEXT_PUBLIC_APP_URL: "http://localhost:3001",
      NEXT_PUBLIC_FIREBASE_API_KEY: "",
      NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: "",
      NEXT_PUBLIC_FIREBASE_PROJECT_ID: "",
      NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: "",
      NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: "",
      NEXT_PUBLIC_FIREBASE_APP_ID: "",
    };

const serviceAccountFromJson = isServer && serverParse?.success
  ? parseServiceAccountJson(serverParse.data.FIREBASE_SERVICE_ACCOUNT_JSON)
  : { projectId: "", clientEmail: "", privateKey: "", valid: false, present: false };

const rawPrivateKeyCheck = isServer && serverParse?.success
  ? normalizePrivateKey(serverParse.data.FIREBASE_PRIVATE_KEY)
  : { key: "", valid: false, reason: "missing" };

const resolvedAdminProjectId = serviceAccountFromJson.valid
  ? serviceAccountFromJson.projectId
  : (isServer && serverParse?.success ? serverParse.data.FIREBASE_PROJECT_ID : "");

const resolvedAdminClientEmail = serviceAccountFromJson.valid
  ? serviceAccountFromJson.clientEmail
  : (isServer && serverParse?.success ? serverParse.data.FIREBASE_CLIENT_EMAIL : "");

const resolvedAdminPrivateKey = serviceAccountFromJson.valid
  ? serviceAccountFromJson.privateKey
  : rawPrivateKeyCheck.key;

export const env = {
  // Client safe - General
  appUrl: clientData.NEXT_PUBLIC_APP_URL,

  // Client safe - Firebase
  firebaseApiKey: clientData.NEXT_PUBLIC_FIREBASE_API_KEY,
  firebaseAuthDomain: clientData.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  firebaseProjectId: clientData.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  firebaseStorageBucket: clientData.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  firebaseMessagingSenderId: clientData.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  firebaseAppId: clientData.NEXT_PUBLIC_FIREBASE_APP_ID,

  // Server only - Firebase Admin
  firebaseAdminProjectId: resolvedAdminProjectId,
  firebaseAdminClientEmail: resolvedAdminClientEmail,
  firebaseAdminPrivateKey: resolvedAdminPrivateKey,

  // Server only - Gemini AI & Rate Limits
  geminiApiKey: isServer && serverParse?.success ? serverParse.data.GEMINI_API_KEY : "",
  geminiModel: isServer && serverParse?.success ? serverParse.data.GEMINI_MODEL : "gemini-3.8-flash",
  rateLimitRpm: isServer && serverParse?.success ? serverParse.data.RATE_LIMIT_REQUESTS_PER_MINUTE : 30,
  rateLimitMaxMsgLen: isServer && serverParse?.success ? serverParse.data.RATE_LIMIT_MAX_MESSAGE_LENGTH : 500,
  rateLimitMaxTokens: isServer && serverParse?.success ? serverParse.data.RATE_LIMIT_MAX_TOKENS : 800,

  // Status flags
  isFirebaseConfigured: Boolean(
    clientData.NEXT_PUBLIC_FIREBASE_API_KEY &&
      clientData.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
      clientData.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
      clientData.NEXT_PUBLIC_FIREBASE_APP_ID
  ),
  isFirebaseAdminConfigured: Boolean(
    isServer &&
      resolvedAdminProjectId &&
      resolvedAdminClientEmail &&
      resolvedAdminPrivateKey
  ),
  isGeminiConfigured: Boolean(isServer && serverParse?.success && serverParse.data.GEMINI_API_KEY),
  isDemoMode: Boolean(!isServer || !serverParse?.success || !serverParse.data.GEMINI_API_KEY),
};

/**
 * Returns which Firebase Admin env var is missing or invalid (names only, never values).
 */
export function getInvalidFirebaseAdminVars(): string[] {
  if (!isServer) return [];
  if (serviceAccountFromJson.valid) return [];

  const invalid: string[] = [];
  if (serviceAccountFromJson.present && !serviceAccountFromJson.valid) {
    invalid.push("FIREBASE_SERVICE_ACCOUNT_JSON");
  }
  if (!resolvedAdminProjectId) invalid.push("FIREBASE_PROJECT_ID");
  if (!resolvedAdminClientEmail || !resolvedAdminClientEmail.includes("@")) {
    invalid.push("FIREBASE_CLIENT_EMAIL");
  }
  if (!resolvedAdminPrivateKey) invalid.push("FIREBASE_PRIVATE_KEY");
  return invalid;
}

/**
 * Safe boolean-only diagnostics for /api/health (never exposes secret values).
 */
export function getSafeEnvSummary() {
  const invalidAdminVars = getInvalidFirebaseAdminVars();
  return {
    firebaseReady: env.isFirebaseConfigured,
    firebaseAdminReady: env.isFirebaseAdminConfigured,
    geminiReady: Boolean(isServer && env.geminiApiKey),
    appUrlValid: Boolean(env.appUrl),
    mode: isServer && env.geminiApiKey ? "production-ai" : "demo-simulated",
    checks: {
      NEXT_PUBLIC_FIREBASE_API_KEY: Boolean(env.firebaseApiKey),
      NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: Boolean(env.firebaseAuthDomain),
      NEXT_PUBLIC_FIREBASE_PROJECT_ID: Boolean(env.firebaseProjectId),
      NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: Boolean(env.firebaseStorageBucket),
      NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: Boolean(env.firebaseMessagingSenderId),
      NEXT_PUBLIC_FIREBASE_APP_ID: Boolean(env.firebaseAppId),
      NEXT_PUBLIC_APP_URL: Boolean(env.appUrl),
      FIREBASE_PROJECT_ID: Boolean(resolvedAdminProjectId),
      FIREBASE_CLIENT_EMAIL: Boolean(resolvedAdminClientEmail && resolvedAdminClientEmail.includes("@")),
      FIREBASE_PRIVATE_KEY: Boolean(resolvedAdminPrivateKey),
      FIREBASE_SERVICE_ACCOUNT_JSON: serviceAccountFromJson.present ? serviceAccountFromJson.valid : true,
      GEMINI_API_KEY: Boolean(env.geminiApiKey),
      GEMINI_MODEL: Boolean(env.geminiModel),
      RATE_LIMIT_REQUESTS_PER_MINUTE: env.rateLimitRpm > 0,
      RATE_LIMIT_MAX_MESSAGE_LENGTH: env.rateLimitMaxMsgLen > 0,
      RATE_LIMIT_MAX_TOKENS: env.rateLimitMaxTokens > 0,
    },
    invalidAdminVars,
  };
}
