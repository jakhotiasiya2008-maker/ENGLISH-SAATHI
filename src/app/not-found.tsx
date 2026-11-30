import Link from "next/link";
import { Sparkles, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-saathi-50/40 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-card border border-saathi-200 space-y-5">
        <div className="w-16 h-16 mx-auto rounded-3xl bg-saathi-100 text-saathi-600 flex items-center justify-center font-black text-xl">
          404
        </div>

        <div>
          <h1 className="text-2xl font-black text-navy-900">
            पान सापडले नाही (Page Not Found)
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-2">
            तुम्ही शोधत असलेले पान अस्तित्वात नाही किंवा बदलले आहे.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/dashboard"
            className="w-full py-3.5 px-4 rounded-2xl bg-saathi-500 hover:bg-saathi-600 text-white font-extrabold text-sm shadow-chunky transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>मुख्य पानावर जा (Dashboard)</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
