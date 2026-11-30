"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RotateCcw, Home } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log without exposing PII
    console.error("Application error boundary caught error:", error.message);
  }, [error]);

  return (
    <div className="min-h-screen bg-saathi-50/40 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-card border border-rose-200 space-y-5">
        <div className="w-16 h-16 mx-auto rounded-3xl bg-rose-100 text-rose-600 flex items-center justify-center">
          <AlertCircle className="w-8 h-8" />
        </div>

        <div>
          <h1 className="text-xl sm:text-2xl font-black text-navy-900">
            काहीतरी चूक झाली (Something went wrong)
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-2">
            काळजी करू नका, पुन्हा प्रयत्न करा किंवा मुख्य पानावर जा.
          </p>
        </div>

        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full py-3.5 px-4 rounded-2xl bg-saathi-500 hover:bg-saathi-600 text-white font-extrabold text-sm shadow-chunky transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>पुन्हा प्रयत्न करा (Try Again)</span>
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
