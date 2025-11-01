"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function HelpPage() {
  const router = useRouter();

  const metrics = [
    {
      titleEn: "Households Employed",
      titleHi: "रोजगार प्राप्त परिवार",
      descEn: "Total number of rural households that received wage employment. Higher values indicate better program reach.",
      descHi: "कुल ग्रामीण परिवार जिन्हें मजदूरी रोजगार मिला। उच्च मूल्य बेहतर कार्यक्रम पहुंच को दर्शाते हैं।",
      example: "Interpretation: 25,000 households means economic support reached 25,000 families",
      color: "blue"
    },
    {
      titleEn: "Employment Generated (Person-Days)",
      titleHi: "रोजगार सृजन (व्यक्ति-दिवस)",
      descEn: "Aggregate employment days provided. Calculated as individuals × working days.",
      descHi: "प्रदान किए गए कुल रोजगार दिवस। व्यक्ति × कार्य दिवसों के रूप में गणना की जाती है।",
      example: "Interpretation: 1 million person-days = 10,000 people × 100 days employment",
      color: "purple"
    },
    {
      titleEn: "Timely Wage Disbursement",
      titleHi: "समयबद्ध मजदूरी वितरण",
      descEn: "Proportion of wage payments completed within the statutory 15-day period.",
      descHi: "वैधानिक 15-दिन की अवधि के भीतर पूर्ण किए गए मजदूरी भुगतान का अनुपात।",
      example: "Interpretation: 85% indicates strong payment efficiency and worker satisfaction",
      color: "green"
    },
    {
      titleEn: "Financial Allocation Utilized",
      titleHi: "उपयोग किया गया वित्तीय आवंटन",
      descEn: "Cumulative funds disbursed for wages and material costs across the region.",
      descHi: "क्षेत्र में मजदूरी और सामग्री लागत के लिए वितरित संचयी धन।",
      example: "Interpretation: ₹50 Crore indicates substantial program investment",
      color: "orange"
    },
    {
      titleEn: "Projects Completed",
      titleHi: "पूर्ण परियोजनाएं",
      descEn: "Infrastructure projects successfully finished, including roads, water bodies, and community facilities.",
      descHi: "सफलतापूर्वक पूर्ण की गई बुनियादी ढांचा परियोजनाएं, जिसमें सड़कें, जल निकाय और सामुदायिक सुविधाएं शामिल हैं।",
      example: "Interpretation: 450 completed works = tangible development achievements",
      color: "green"
    },
    {
      titleEn: "Active Projects",
      titleHi: "सक्रिय परियोजनाएं",
      descEn: "Development works currently under execution and in various stages of completion.",
      descHi: "वर्तमान में निष्पादन और पूर्णता के विभिन्न चरणों में विकास कार्य।",
      example: "Interpretation: 150 ongoing projects signify continuous development activity",
      color: "yellow"
    },
    {
      titleEn: "Full-Term Employment Rate",
      titleHi: "पूर्ण-अवधि रोजगार दर",
      descEn: "Percentage of households achieving the guaranteed 100-day employment target.",
      descHi: "गारंटीकृत 100-दिन रोजगार लक्ष्य प्राप्त करने वाले परिवारों का प्रतिशत।",
      example: "Interpretation: 20% means one in five families completed full entitlement",
      color: "blue"
    },
    {
      titleEn: "Women's Workforce Participation",
      titleHi: "महिला कार्यबल भागीदारी",
      descEn: "Share of total employment days allocated to female workers, promoting gender equity.",
      descHi: "महिला श्रमिकों को आवंटित कुल रोजगार दिवसों का हिस्सा, लैंगिक समानता को बढ़ावा देना।",
      example: "Interpretation: 60% reflects strong women empowerment focus",
      color: "pink"
    },
    {
      titleEn: "SC/ST Community Inclusion",
      titleHi: "SC/ST समुदाय समावेश",
      descEn: "Employment share provided to Scheduled Caste and Scheduled Tribe populations.",
      descHi: "अनुसूचित जाति और अनुसूचित जनजाति आबादी को प्रदान किया गया रोजगार हिस्सा।",
      example: "Interpretation: 40% combined participation demonstrates inclusive development",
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
              <h2 className="text-xl font-bold text-gray-900">About the Scheme</h2>
              <p className="text-sm text-blue-600 font-semibold">योजना के बारे में</p>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <p className="text-gray-700 leading-relaxed">
              The <strong className="text-blue-700">Rural Employment Guarantee Scheme</strong> aims to strengthen livelihood security in rural India by providing <strong>a minimum of 100 days of wage employment annually</strong> to households willing to perform unskilled manual labor.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <strong className="text-blue-700">ग्रामीण रोजगार गारंटी योजना</strong> का उद्देश्य ग्रामीण भारत में आजीविका सुरक्षा को मजबूत करना है, जो अकुशल शारीरिक श्रम करने के इच्छुक परिवारों को <strong>सालाना न्यूनतम 100 दिनों का वेतन रोजगार</strong> प्रदान करती है।
            </p>
            
            <div className="bg-green-50 border-l-4 border-green-600 p-4 mt-4">
              <h3 className="font-semibold text-gray-900 mb-2">Core Objectives | मुख्य उद्देश्य</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">•</span>
                  <span>Empower vulnerable communities including SC, ST, women-led families, and marginalized groups through guaranteed employment opportunities</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">•</span>
                  <span>Foster community participation and strengthen Panchayat Raj institutions through decentralized planning</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">•</span>
                  <span>Create durable productive assets while promoting sustainable development and environmental conservation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">•</span>
                  <span>Ensure transparency and accountability through social audits, grievance mechanisms, and proactive disclosure</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-4">
              <p className="text-gray-800 font-medium text-sm">
                <strong>Key Feature:</strong> The scheme prioritizes bottom-up planning, enabling local communities to drive their own development initiatives while creating lasting infrastructure.
              </p>
              <p className="text-gray-800 font-medium text-sm mt-2">
                <strong>मुख्य विशेषता:</strong> यह योजना नीचे से ऊपर की योजना को प्राथमिकता देती है, जिससे स्थानीय समुदाय स्थायी बुनियादी ढांचे के निर्माण के साथ अपनी विकास पहल को आगे बढ़ा सकते हैं।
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
              <h2 className="text-xl font-bold text-gray-900">Portal Navigation Guide</h2>
              <p className="text-sm text-green-700 font-semibold">पोर्टल नेविगेशन गाइड</p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 border border-blue-300">
              <div className="w-8 h-8 bg-blue-700 flex items-center justify-center text-white font-bold mb-2">1</div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">Choose Your Region</h3>
              <p className="text-xs text-gray-700 mb-1">अपना क्षेत्र चुनें</p>
              <p className="text-xs text-gray-600">Pick your state and district from the available options to view specific data</p>
            </div>
            <div className="bg-green-50 p-4 border border-green-300">
              <div className="w-8 h-8 bg-green-700 flex items-center justify-center text-white font-bold mb-2">2</div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">Explore Analytics</h3>
              <p className="text-xs text-gray-700 mb-1">विश्लेषण देखें</p>
              <p className="text-xs text-gray-600">Access detailed performance metrics, charts, and historical trends for your area</p>
            </div>
            <div className="bg-blue-50 p-4 border border-blue-300">
              <div className="w-8 h-8 bg-blue-700 flex items-center justify-center text-white font-bold mb-2">3</div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">Compare Performance</h3>
              <p className="text-xs text-gray-700 mb-1">प्रदर्शन की तुलना करें</p>
              <p className="text-xs text-gray-600">Benchmark different regions to understand relative performance levels</p>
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
              <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
              <p className="text-sm text-green-700 font-semibold">अक्सर पूछे जाने वाले प्रश्न</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-blue-50 p-4 border-l-2 border-blue-700">
              <h3 className="font-semibold text-sm text-gray-900 mb-1">Q: How do I interpret positive performance indicators?</h3>
              <p className="text-xs text-gray-700">A: Strong performance is reflected in elevated employment figures, increased person-days, greater project completion rates, and prompt wage disbursement. Enhanced participation by women and marginalized communities indicates inclusive implementation.</p>
            </div>
            <div className="bg-green-50 p-4 border-l-2 border-green-700">
              <h3 className="font-semibold text-sm text-gray-900 mb-1">Q: सकारात्मक प्रदर्शन संकेतकों की व्याख्या कैसे करें?</h3>
              <p className="text-xs text-gray-700">A: मजबूत प्रदर्शन उच्च रोजगार आंकड़ों, बढ़े हुए व्यक्ति-दिवस, अधिक परियोजना पूर्णता दर और त्वरित मजदूरी वितरण में परिलक्षित होता है। महिलाओं और हाशिए के समुदायों की बढ़ी भागीदारी समावेशी कार्यान्वयन को दर्शाती है।</p>
            </div>
            <div className="bg-blue-50 p-4 border-l-2 border-blue-700">
              <h3 className="font-semibold text-sm text-gray-900 mb-1">Q: What is the data refresh frequency?</h3>
              <p className="text-xs text-gray-700">A: Information is refreshed on a monthly basis by the concerned authorities. This portal synchronizes with official sources regularly to maintain data currency.</p>
            </div>
            <div className="bg-green-50 p-4 border-l-2 border-green-700">
              <h3 className="font-semibold text-sm text-gray-900 mb-1">Q: Can I access historical trend data?</h3>
              <p className="text-xs text-gray-700">A: Yes, the portal provides multi-year historical analytics allowing you to track performance evolution across different time periods and financial years.</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-blue-700 border border-gray-200 shadow-sm p-6 text-center text-white">
          <h2 className="text-xl font-bold mb-2">Explore Regional Performance Data</h2>
          <p className="text-sm mb-4">क्षेत्रीय प्रदर्शन डेटा का अन्वेषण करें</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/district-finder">
              <button className="px-6 py-2.5 bg-white text-blue-600 font-semibold text-sm hover:bg-gray-100 transition-colors cursor-pointer">
                Choose Region | क्षेत्र चुनें
              </button>
            </Link>
            <Link href="/">
              <button className="px-6 py-2.5 bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-colors cursor-pointer">
                Return Home | मुख्य पृष्ठ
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
