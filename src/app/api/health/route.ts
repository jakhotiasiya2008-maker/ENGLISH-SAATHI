import { NextResponse } from "next/server";
import { getSafeEnvSummary } from "@/lib/env";
import { isFirebaseAdminReady, firebaseAdminInitError } from "@/lib/firebase/admin";

export async function GET() {
  const envSummary = getSafeEnvSummary();
  const adminInitialized = isFirebaseAdminReady();
  const configured = envSummary.firebaseReady && adminInitialized;

  return NextResponse.json(
    {
      status: configured ? "ok" : "misconfigured",
      app: "English Saathi",
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime ? process.uptime() : 0),
      environment: {
        nodeEnv: process.env.NODE_ENV || "development",
        configured,
        firebaseConnected: envSummary.firebaseReady,
        firebaseAdminInitialized: adminInitialized,
        geminiConfigured: envSummary.geminiReady,
        geminiMode: envSummary.mode,
        checks: envSummary.checks,
        invalidVars: envSummary.invalidAdminVars,
        hasAdminInitError: Boolean(firebaseAdminInitError),
      },
    },
    { status: 200 }
  );
}
