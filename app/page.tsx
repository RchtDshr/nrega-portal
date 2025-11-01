"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b-4 border-green-600 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-600 rounded flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
              </svg>
            </div>
            <div>
              <div className="text-green-700 font-semibold text-sm">भारत सरकार</div>
              <div className="text-blue-900 text-xs font-medium">Government of India</div>
            </div>
          </div>
          <div className="px-4 py-1.5 bg-green-600 text-white rounded text-sm font-semibold">
            MGNREGA
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-white border-l-4 border-green-600 shadow-sm mb-6 p-6">
          <h1 className="text-2xl font-bold text-blue-900 mb-2">स्वागत है | Welcome</h1>
          <h2 className="text-base text-gray-800 font-semibold mb-1">
            Mahatma Gandhi National Rural Employment Guarantee Act
          </h2>
          <p className="text-sm text-gray-600">महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम</p>
        </div>

        {/* Main Card */}
        <div className="bg-white border border-gray-200 shadow-sm mb-6">
          <div className="bg-green-700 text-white p-4 border-b">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <div>
                <h3 className="font-semibold text-base">Access District Performance Data</h3>
                <p className="text-xs text-green-100">जिला प्रदर्शन डेटा तक पहुँचें</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <p className="text-center text-gray-700 text-sm mb-1">
              Track MGNREGA performance metrics including employment, payments, and work completion
            </p>
            <p className="text-center text-gray-600 text-xs mb-6">
              रोजगार, भुगतान और कार्य पूर्णता सहित मनरेगा प्रदर्शन मेट्रिक्स को ट्रैक करें
            </p>
            
            <div className="grid md:grid-cols-2 gap-3">
              <Link href="/auto-detect">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3c-.46-4.17-3.77-7.48-7.94-7.94V1h-2v2.06C6.83 3.52 3.52 6.83 3.06 11H1v2h2.06c.46 4.17 3.77 7.48 7.94 7.94V23h2v-2.06c4.17-.46 7.48-3.77 7.94-7.94H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"/>
                  </svg>
                  Auto-Detect Location | स्वचालित पता लगाएं
                </button>
              </Link>
              <Link href="/district-finder">
                <button className="w-full border border-green-600 text-green-700 hover:bg-green-50 py-2.5 text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  Select District | जिला चुनें
                </button>
              </Link>
              <Link href="/compare">
                <button className="w-full border border-blue-600 text-blue-700 hover:bg-blue-50 py-2.5 text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4zm2.5 2.1h-15V5h15v14.1zm0-16.1h-15c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/>
                  </svg>
                  Compare Districts | तुलना करें
                </button>
              </Link>
              <Link href="/help">
                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                  </svg>
                  Help & Guide | मदद
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-white border border-gray-200 shadow-sm p-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">Quick Links | त्वरित लिंक</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <a href="https://nrega.nic.in" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-700 hover:text-blue-900 hover:underline">
              Official MGNREGA Portal
            </a>
            <a href="https://rural.nic.in" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-700 hover:text-blue-900 hover:underline">
              Ministry of Rural Development
            </a>
            <Link href="/help" className="text-xs text-blue-700 hover:text-blue-900 hover:underline">
              Help & Support
            </Link>
            <Link href="/dashboard" className="text-xs text-blue-700 hover:text-blue-900 hover:underline">
              View Dashboard
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-6 mt-12 border-t-4 border-green-600">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-semibold text-sm mb-1">© भारत सरकार | Government of India</p>
            <p className="text-xs text-blue-200">Ministry of Rural Development</p>
            <p className="text-xs text-blue-300 mt-2">Last Updated: November 2025</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
