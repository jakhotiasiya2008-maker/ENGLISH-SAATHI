import { initializeApp, getApps, getApp, cert, App } from "firebase-admin/app";
import { getAuth, Auth } from "firebase-admin/auth";
import { getFirestore, Firestore } from "firebase-admin/firestore";
import { env, getInvalidFirebaseAdminVars } from "@/lib/env";

let adminApp: App | null = null;
let adminAuth: Auth | null = null;
let adminDb: Firestore | null = null;
let firebaseAdminInitError: string | null = null;

function initFirebaseAdmin(): { app: App; auth: Auth; db: Firestore } {
  if (typeof window !== "undefined") {
    throw new Error("Firebase Admin SDK can only be initialized on the server.");
  }

  if (adminApp && adminAuth && adminDb) {
    return { app: adminApp, auth: adminAuth, db: adminDb };
  }

  const invalidVars = getInvalidFirebaseAdminVars();
  if (invalidVars.length > 0) {
    throw new Error(
      `Firebase Admin initialization failed: invalid or missing environment variable(s): ${invalidVars.join(", ")}`
    );
  }

  try {
    adminApp =
      getApps().length > 0
        ? getApp()
        : initializeApp({
            credential: cert({
              projectId: env.firebaseAdminProjectId,
              clientEmail: env.firebaseAdminClientEmail,
              privateKey: env.firebaseAdminPrivateKey,
            }),
          });

    adminAuth = getAuth(adminApp);
    adminDb = getFirestore(adminApp);
    firebaseAdminInitError = null;
    return { app: adminApp, auth: adminAuth, db: adminDb };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown initialization error";
    const safeMsg = `Firebase Admin initialization failed (check FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY): ${msg}`;
    firebaseAdminInitError = safeMsg;
    throw new Error(safeMsg);
  }
}

if (typeof window === "undefined" && env.isFirebaseAdminConfigured) {
  try {
    initFirebaseAdmin();
  } catch (err: unknown) {
    firebaseAdminInitError = err instanceof Error ? err.message : "Firebase Admin init failed";
    console.error("[firebase-admin]", firebaseAdminInitError);
  }
} else if (typeof window === "undefined") {
  const invalidVars = getInvalidFirebaseAdminVars();
  if (invalidVars.length > 0) {
    firebaseAdminInitError = `Invalid or missing Firebase Admin variable(s): ${invalidVars.join(", ")}`;
  }
}

export function getFirebaseAdmin() {
  return initFirebaseAdmin();
}

export function isFirebaseAdminReady(): boolean {
  return Boolean(adminApp && adminAuth && adminDb);
}

export { adminApp, adminAuth, adminDb, firebaseAdminInitError };
