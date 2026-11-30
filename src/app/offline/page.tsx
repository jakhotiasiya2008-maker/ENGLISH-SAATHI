"use client";

import React from "react";
import Link from "next/link";
import { WifiOff, RotateCcw, Home } from "lucide-react";

export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-saathi-50/50 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-card border border-saathi-200 space-y-5">
        <div className="w-16 h-16 mx-auto rounded-3xl bg-amber-100 text-amber-700 flex items-center justify-center">
          <WifiOff className="w-8 h-8" />
        </div>

        <div>
          <h1 className="text-2xl font-black text-navy-900">
            इंटरनेट उपलब्ध नाही (Offline)
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
            काळजी करू नका! इंग्लिश साथीचे आधी उघडलेले धडे आणि आपला स्थानिक अभ्यास इंटरनेट नसतानाही वापरता येतो.
          </p>
        </div>

        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="w-full py-3.5 px-4 rounded-2xl bg-saathi-500 hover:bg-saathi-600 text-white font-bold text-sm shadow-chunky transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>पुन्हा तपासा (Retry)</span>
          </button>

          <Link
            href="/dashboard"
            className="w-full py-3 px-4 rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold text-sm block"
          >
            मुख्य पानावर जा (Dashboard)
          </Link>
        </div>
      </div>
    </div>
  );
}
