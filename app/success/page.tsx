"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function SuccessPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="text-center px-6">
        <div className="bg-slate-800 rounded-3xl shadow-2xl p-12 max-w-lg mx-auto border border-slate-700">
          {/* Success Animation */}
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center animate-bounce">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          </div>

          {/* Success Message */}
          <h1 className="text-3xl font-bold text-white mb-4">
            Order Successful! 🎉
          </h1>
          
          <p className="text-slate-300 mb-8 text-lg">
            Thank you for your purchase! Your order has been processed successfully.
          </p>

          {/* Order Details */}
          <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-2xl p-6 mb-8 border border-slate-600">
            <h2 className="text-lg font-semibold text-white mb-3">What&apos;s Next?</h2>
            <ul className="text-sm text-slate-300 space-y-2 text-left">
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Order confirmation sent to your email
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Your items will be prepared for shipping
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Tracking information will be provided
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <Link 
              href="/"
              className="block w-full bg-orange-500 hover:bg-orange-600 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Continue Shopping
            </Link>
            
            <button className="block w-full border-2 border-slate-600 text-slate-300 py-3 px-6 rounded-xl font-semibold hover:border-slate-500 hover:bg-slate-700 transition-all duration-200">
              View Order Details
            </button>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-500 rounded-full animate-ping"></div>
          <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-pink-500 rounded-full animate-ping animation-delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-green-500 rounded-full animate-ping animation-delay-2000"></div>
        </div>
      </div>
    </main>
  );
}