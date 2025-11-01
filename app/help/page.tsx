"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function HelpPage() {
  const router = useRouter();

  const metrics = [
    {
      titleEn: "Families Worked",
      titleHi: "काम मिला परिवारों की संख्या",
      descEn: "How many families got work under MGNREGA in your district. More families = better!",
      descHi: "आपके जिले में मनरेगा के तहत कितने परिवारों को काम मिला। ज्यादा परिवार = अच्छा!",
      example: "Example: If 25,000 families worked, it means 25,000 households earned wages",
      color: "blue"
    },
    {
      titleEn: "Person Days",
      titleHi: "व्यक्ति-दिवस",
      descEn: "Total days of employment given. 1 person working 100 days = 100 person-days.",
      descHi: "कुल कितने दिनों का रोजगार दिया गया। 1 व्यक्ति 100 दिन काम करे = 100 व्यक्ति-दिवस।",
      example: "Example: 1,000,000 person-days means 10,000 people worked for 100 days",
      color: "purple"
    },
    {
      titleEn: "On-Time Payments",
      titleHi: "समय पर भुगतान",
      descEn: "Percentage of wages paid within 15 days. Higher is better!",
      descHi: "15 दिनों के भीतर कितने प्रतिशत मजदूरी दी गई। ज्यादा = अच्छा!",
      example: "Example: 85% means 85 out of 100 payments were made on time",
      color: "green"
    },
    {
      titleEn: "Total Expenditure",
      titleHi: "कुल खर्च",
      descEn: "Total money spent on wages and materials in your district.",
      descHi: "आपके जिले में मजदूरी और सामग्री पर खर्च की गई कुल राशि।",
      example: "Example: ₹50 Cr = ₹50 Crore spent on MGNREGA",
      color: "orange"
    },
    {
      titleEn: "Completed Works",
      titleHi: "पूरे हुए काम",
      descEn: "Number of projects that are finished. Roads, ponds, schools etc.",
      descHi: "पूरे हुए प्रोजेक्ट्स की संख्या। सड़कें, तालाब, स्कूल आदि।",
      example: "Example: 450 completed works means 450 projects are done",
      color: "green"
    },
    {
      titleEn: "Ongoing Works",
      titleHi: "चल रहे काम",
      descEn: "Number of projects currently in progress.",
      descHi: "वर्तमान में चल रहे प्रोजेक्ट्स की संख्या।",
      example: "Example: 150 ongoing works means 150 projects are being built",
      color: "yellow"
    },
    {
      titleEn: "100-Day Completion",
      titleHi: "100-दिन पूर्णता",
      descEn: "Percentage of families who got full 100 days of work (MGNREGA guarantees 100 days).",
      descHi: "कितने प्रतिशत परिवारों को पूरे 100 दिन का काम मिला (मनरेगा 100 दिन की गारंटी देता है)।",
      example: "Example: 20% means 20 out of 100 families completed 100 days",
      color: "blue"
    },
    {
      titleEn: "Women Participation",
      titleHi: "महिला भागीदारी",
      descEn: "What percentage of work went to women workers.",
      descHi: "कितने प्रतिशत काम महिला श्रमिकों को मिला।",
      example: "Example: 60% means 60 out of 100 workdays went to women",
      color: "pink"
    },
    {
      titleEn: "SC/ST Participation",
      titleHi: "SC/ST भागीदारी",
      descEn: "Percentage of work given to Scheduled Caste and Scheduled Tribe communities.",
      descHi: "अनुसूचित जाति और अनुसूचित जनजाति समुदायों को दिया गया काम का प्रतिशत।",
      example: "Example: SC 25% + ST 15% = 40% work went to these communities",
      color: "purple"
    }
  ];

  const getColorClasses = (color: string): string => {
    const colors: Record<string, string> = {
      blue: "bg-white border-l-4 border-blue-600",
      purple: "bg-white border-l-4 border-purple-600",
      green: "bg-white border-l-4 border-green-600",
      orange: "bg-white border-l-4 border-orange-600",
      yellow: "bg-white border-l-4 border-yellow-500",
      pink: "bg-white border-l-4 border-pink-600"
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b-4 border-green-600 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-blue-900">Help & Guide</h1>
              <p className="text-green-700 text-xs font-medium">मदद और मार्गदर्शन</p>
            </div>
          </div>
          <button
            onClick={() => router.back()}
            className="px-3 py-1.5 bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-1.5 text-sm font-semibold cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back (पीछे जाएं)
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Introduction */}
        <div className="bg-white border border-gray-200 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">What is MGNREGA?</h2>
              <p className="text-sm text-blue-600 font-semibold">मनरेगा क्या है?</p>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <p className="text-gray-700 leading-relaxed">
              <strong className="text-blue-700">MGNREGA</strong> (Mahatma Gandhi National Rural Employment Guarantee Act) is a government program that <strong>guarantees 100 days of paid work</strong> to every rural household that wants to work.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <strong className="text-blue-700">मनरेगा</strong> (महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम) एक सरकारी कार्यक्रम है जो काम चाहने वाले हर ग्रामीण परिवार को <strong>100 दिनों के भुगतान किए गए काम की गारंटी</strong> देता है।
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-4">
              <p className="text-gray-800 font-medium text-sm">
                <strong>Simple:</strong> If you live in a village and need work, the government will give you work for 100 days and pay you for it!
              </p>
              <p className="text-gray-800 font-medium text-sm mt-2">
                <strong>सरल:</strong> अगर आप गाँव में रहते हैं और काम चाहते हैं, तो सरकार आपको 100 दिनों का काम देगी और उसके लिए पैसे भी देगी!
              </p>
            </div>
          </div>
        </div>

        {/* How to Use This Portal */}
        <div className="bg-white border border-gray-200 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-700 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">How to Use This Portal?</h2>
              <p className="text-sm text-green-700 font-semibold">इस पोर्टल का उपयोग कैसे करें?</p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 border border-blue-300">
              <div className="w-8 h-8 bg-blue-700 flex items-center justify-center text-white font-bold mb-2">1</div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">Select Your District</h3>
              <p className="text-xs text-gray-700 mb-1">अपना जिला चुनें</p>
              <p className="text-xs text-gray-600">Choose your state and district from the dropdown menu</p>
            </div>
            <div className="bg-green-50 p-4 border border-green-300">
              <div className="w-8 h-8 bg-green-700 flex items-center justify-center text-white font-bold mb-2">2</div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">View Dashboard</h3>
              <p className="text-xs text-gray-700 mb-1">डैशबोर्ड देखें</p>
              <p className="text-xs text-gray-600">See all the numbers and charts about your district&apos;s performance</p>
            </div>
            <div className="bg-blue-50 p-4 border border-blue-300">
              <div className="w-8 h-8 bg-blue-700 flex items-center justify-center text-white font-bold mb-2">3</div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">Compare Districts</h3>
              <p className="text-xs text-gray-700 mb-1">जिलों की तुलना करें</p>
              <p className="text-xs text-gray-600">Compare your district with other districts to see how it&apos;s doing</p>
            </div>
          </div>
        </div>

        {/* Understanding the Numbers */}
        <div className="bg-white border border-gray-200 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-700 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Understanding the Numbers</h2>
              <p className="text-sm text-blue-700 font-semibold">संख्याओं को समझना</p>
            </div>
          </div>

          <div className="space-y-3">
            {metrics.map((metric, index) => (
              <div key={index} className={`${getColorClasses(metric.color)} p-4 shadow-sm border border-gray-200`}>
                <div className="flex-1">
                  <h3 className="text-base font-bold mb-1 text-gray-900">{metric.titleEn}</h3>
                  <p className="text-sm font-semibold mb-2 text-gray-700">{metric.titleHi}</p>
                  <div className="bg-gray-50 p-3 space-y-1 border border-gray-200">
                    <p className="text-xs leading-relaxed text-gray-700">{metric.descEn}</p>
                    <p className="text-xs leading-relaxed text-gray-700">{metric.descHi}</p>
                    <p className="text-xs mt-2 bg-blue-50 border border-blue-200 px-2 py-1 font-medium text-gray-800">{metric.example}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Common Questions */}
        <div className="bg-white border border-gray-200 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-700 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Common Questions</h2>
              <p className="text-sm text-green-700 font-semibold">आम सवाल</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-blue-50 p-4 border-l-2 border-blue-700">
              <h3 className="font-semibold text-sm text-gray-900 mb-1">Q: What does &quot;Good&quot; performance mean?</h3>
              <p className="text-xs text-gray-700">A: Higher numbers for families worked, person days, completed works, and on-time payments are good. Higher percentages for women, SC/ST participation and 100-day completion are also good!</p>
            </div>
            <div className="bg-green-50 p-4 border-l-2 border-green-700">
              <h3 className="font-semibold text-sm text-gray-900 mb-1">Q: &quot;अच्छा&quot; प्रदर्शन का क्या मतलब है?</h3>
              <p className="text-xs text-gray-700">A: काम मिले परिवार, व्यक्ति-दिवस, पूरे हुए काम, और समय पर भुगतान की ज्यादा संख्या अच्छी है। महिला, SC/ST भागीदारी और 100-दिन पूर्णता का ज्यादा प्रतिशत भी अच्छा है!</p>
            </div>
            <div className="bg-blue-50 p-4 border-l-2 border-blue-700">
              <h3 className="font-semibold text-sm text-gray-900 mb-1">Q: How often is data updated?</h3>
              <p className="text-xs text-gray-700">A: The data is updated monthly by the Government of India. This portal fetches the latest data from data.gov.in regularly.</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-blue-700 border border-gray-200 shadow-sm p-6 text-center text-white">
          <h2 className="text-xl font-bold mb-2">Ready to Check Your District?</h2>
          <p className="text-sm mb-4">अपने जिले की जाँच करने के लिए तैयार हैं?</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/district-finder">
              <button className="px-6 py-2.5 bg-white text-blue-600 font-semibold text-sm hover:bg-gray-100 transition-colors cursor-pointer">
                Select District | जिला चुनें
              </button>
            </Link>
            <Link href="/">
              <button className="px-6 py-2.5 bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-colors cursor-pointer">
                Go to Homepage | मुखपृष्ठ पर जाएं
              </button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-6 mt-12 border-t-4 border-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-8 h-8 bg-white/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 2.18l8 3.6v8.72c0 4.33-2.99 8.38-8 9.5-5.01-1.12-8-5.17-8-9.5V7.78l8-3.6z"/>
              </svg>
            </div>
            <div className="text-center">
              <p className="font-semibold text-sm">© भारत सरकार | Government of India</p>
              <p className="text-xs text-blue-200">Ministry of Rural Development</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
