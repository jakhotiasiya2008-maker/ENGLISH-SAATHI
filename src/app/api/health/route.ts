import { NextResponse } from "next/server";
import { getSafeEnvSummary } from "@/lib/env";

export async function GET() {
  const envSummary = getSafeEnvSummary();

  return NextResponse.json({
    status: "ok",
    app: "English Saathi",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime ? process.uptime() : 0),
    environment: {
      firebaseConnected: envSummary.firebaseReady,
      geminiMode: envSummary.mode,
      nodeEnv: process.env.NODE_ENV || "development",
    },
  });
}
