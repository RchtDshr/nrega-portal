"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function Home() {
  const router = useRouter();
  const [locationStatus, setLocationStatus] = useState<"loading" | "detected" | "error" | "denied">("loading");
  const [detectedLocation, setDetectedLocation] = useState<{ district: string; state: string; districtCode: string } | null>(null);

  useEffect(() => {
    // Auto-detect location on page load
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          
          try {
            // Reverse geocode to get district
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10`
            );
            const data = await response.json();
            
            const district = data.address?.county || data.address?.state_district || data.address?.city;
            const state = data.address?.state;

            if (district && state) {
              // Fetch district code from API
              const statesRes = await fetch("/api/states");
              const statesData = await statesRes.json();
              
              // Check if data array exists (API returns {success: true, data: []})
              if (!statesData || !statesData.data || !Array.isArray(statesData.data)) {
                console.error("Invalid states data:", statesData);
                setLocationStatus("error");
                return;
              }

              const stateData = statesData.data.find((s: any) => 
                s.state_name.toLowerCase().includes(state.toLowerCase()) || 
                state.toLowerCase().includes(s.state_name.toLowerCase())
              );

              if (stateData) {
                const districtsRes = await fetch(`/api/districts/${stateData.state_code}`);
                const districtsData = await districtsRes.json();
                
                // Check if data array exists (API returns {success: true, data: []})
                if (!districtsData || !districtsData.data || !Array.isArray(districtsData.data)) {
                  console.error("Invalid districts data:", districtsData);
                  setLocationStatus("error");
                  return;
                }

                const districtData = districtsData.data.find((d: any) =>
                  d.district_name.toLowerCase().includes(district.toLowerCase()) ||
                  district.toLowerCase().includes(d.district_name.toLowerCase())
                );

                if (districtData) {
                  setDetectedLocation({
                    district: districtData.district_name,
                    state: stateData.state_name,
                    districtCode: districtData.district_code
                  });
                  setLocationStatus("detected");
                } else {
                  setLocationStatus("error");
                }
              } else {
                setLocationStatus("error");
              }
            } else {
              setLocationStatus("error");
            }
          } catch (error) {
            console.error("Error detecting location:", error);
            setLocationStatus("error");
          }
        },
        (error) => {
          console.error("Geolocation error:", error);
          setLocationStatus(error.code === 1 ? "denied" : "error");
        }
      );
    } else {
      setLocationStatus("error");
    }
  }, []);

  const handleViewDashboard = () => {
    if (detectedLocation) {
      router.push(`/dashboard?districtCode=${detectedLocation.districtCode}&districtName=${encodeURIComponent(detectedLocation.district)}&stateName=${encodeURIComponent(detectedLocation.state)}`);
    }
  };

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
          <h1 className="text-2xl font-bold text-blue-900 mb-2">Greetings | नमस्कार </h1>
          <h2 className="text-base text-gray-800 font-semibold mb-1">
            Rural Employment Guarantee Scheme - Performance Monitoring Portal
          </h2>
          <p className="text-sm text-gray-600">ग्रामीण रोजगार गारंटी योजना - प्रदर्शन निगरानी पोर्टल</p>
        </div>

        {/* Main Card */}
        <div className="bg-white border border-gray-200 shadow-sm mb-6">
          <div className="bg-green-700 text-white p-4 border-b">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <div>
                <h3 className="font-semibold text-base">View District-Level Analytics</h3>
                <p className="text-xs text-green-100">जिला-स्तर विश्लेषण देखें</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <p className="text-center text-gray-700 text-sm mb-1">
              Monitor employment generation, wage disbursement, and project implementation across districts
            </p>
            <p className="text-center text-gray-600 text-xs mb-6">
              जिलों में रोजगार सृजन, मजदूरी वितरण और परियोजना कार्यान्वयन की निगरानी करें
            </p>
            
            <div className="grid md:grid-cols-2 gap-3">
              {/* Auto-detected location button */}
              {locationStatus === "loading" && (
                <div className="md:col-span-2 bg-blue-50 border border-blue-200 py-3 px-4 flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span className="text-sm text-blue-700 font-semibold">Detecting your location... | स्थान का पता लगाया जा रहा है...</span>
                </div>
              )}
              
              {locationStatus === "detected" && detectedLocation && (
                <button 
                  onClick={handleViewDashboard}
                  className="md:col-span-2 bg-green-600 hover:bg-green-700 text-white py-3 px-4 text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <div className="text-left">
                    <div className="font-bold">See Dashboard for {detectedLocation.district}, {detectedLocation.state}</div>
                    <div className="text-xs text-green-100">{detectedLocation.district}, {detectedLocation.state} के लिए डैशबोर्ड देखें</div>
                  </div>
                </button>
              )}

              {(locationStatus === "error" || locationStatus === "denied") && (
                <div className="md:col-span-2 bg-yellow-50 border border-yellow-300 py-2 px-4 text-center">
                  <p className="text-sm text-yellow-800">
                    {locationStatus === "denied" 
                      ? "Location access denied. Please select manually below. | स्थान पहुँच अस्वीकृत। कृपया नीचे मैन्युअल रूप से चुनें।"
                      : "Could not detect location. Please select manually below. | स्थान का पता नहीं लगा सका। कृपया नीचे मैन्युअल रूप से चुनें।"}
                  </p>
                </div>
              )}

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
