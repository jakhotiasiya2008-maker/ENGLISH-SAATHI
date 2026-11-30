import { initializeApp, getApps, getApp, cert, App } from "firebase-admin/app";
import { getAuth, Auth } from "firebase-admin/auth";
import { getFirestore, Firestore } from "firebase-admin/firestore";
import { env } from "@/lib/env";

let adminApp: App | null = null;
let adminAuth: Auth | null = null;
let adminDb: Firestore | null = null;

if (typeof window === "undefined") {
  if (
    env.firebaseAdminProjectId &&
    env.firebaseAdminClientEmail &&
    env.firebaseAdminPrivateKey
  ) {
    try {
      const privateKey = env.firebaseAdminPrivateKey.replace(/\\n/g, "\n");

      adminApp =
        getApps().length > 0
          ? getApp()
          : initializeApp({
              credential: cert({
                projectId: env.firebaseAdminProjectId,
                clientEmail: env.firebaseAdminClientEmail,
                privateKey,
              }),
            });

      adminAuth = getAuth(adminApp);
      adminDb = getFirestore(adminApp);
    } catch (err) {
      console.warn("Firebase Admin initialization error:", err);
    }
  }
}

export { adminApp, adminAuth, adminDb };
