"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

interface State {
  state_code: string;
  state_name: string;
}

interface District {
  district_code: string;
  district_name: string;
}

export default function DistrictFinder() {
  const router = useRouter();
  const [states, setStates] = useState<State[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [selectedState, setSelectedState] = useState("");
  const [selectedStateCode, setSelectedStateCode] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedDistrictCode, setSelectedDistrictCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingDistricts, setLoadingDistricts] = useState(false);

  // Fetch states on component mount
  useEffect(() => {
    fetchStates();
  }, []);

  const fetchStates = async () => {
    try {
      const response = await fetch('/api/states');
      const data = await response.json();
      if (data.success) {
        setStates(data.data);
      }
    } catch (error) {
      console.error('Error fetching states:', error);
      alert('Failed to load states. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  const fetchDistricts = async (stateCode: string) => {
    setLoadingDistricts(true);
    try {
      const response = await fetch(`/api/districts/${stateCode}`);
      const data = await response.json();
      if (data.success) {
        setDistricts(data.data);
      }
    } catch (error) {
      console.error('Error fetching districts:', error);
      alert('Failed to load districts. Please try again.');
    } finally {
      setLoadingDistricts(false);
    }
  };

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const stateCode = e.target.value;
    const state = states.find(s => s.state_code === stateCode);
    
    setSelectedStateCode(stateCode);
    setSelectedState(state?.state_name || "");
    setSelectedDistrict("");
    setSelectedDistrictCode("");
    setDistricts([]);
    
    if (stateCode) {
      fetchDistricts(stateCode);
    }
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const districtCode = e.target.value;
    const district = districts.find(d => d.district_code === districtCode);
    
    setSelectedDistrictCode(districtCode);
    setSelectedDistrict(district?.district_name || "");
  };

  const handleViewData = () => {
    if (selectedStateCode && selectedDistrictCode) {
      router.push(`/dashboard?districtCode=${encodeURIComponent(selectedDistrictCode)}&districtName=${encodeURIComponent(selectedDistrict)}&stateName=${encodeURIComponent(selectedState)}`);
    } else {
      alert("कृपया राज्य और जिला चुनें | Please select both State and District");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-green-700 font-semibold text-sm">Loading states...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b-4 border-green-600 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-blue-900">MGNREGA Report</h1>
              <p className="text-green-700 text-xs font-medium">District Finder</p>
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
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Choose Your Area Card */}
        <div className="bg-white border border-gray-200 shadow-sm">
          {/* Green Header */}
          <div className="bg-green-700 text-white text-center py-6 border-b">
            <div className="w-14 h-14 bg-white mx-auto mb-3 flex items-center justify-center">
              <svg className="w-8 h-8 text-green-700" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
            <h2 className="text-xl font-bold mb-1">Choose Your Area</h2>
            <p className="text-sm text-green-100">अपना इलाका चुनें</p>
          </div>

          {/* Form Content */}
          <div className="p-6 space-y-5">
            {/* State Selection */}
            <div>
              <label className="block text-gray-900 font-semibold mb-2 text-sm">
                Please Select State <span className="text-xs font-medium">(कृपया राज्य चुनें)</span>
              </label>
              <select 
                className="w-full px-4 py-2.5 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600 text-gray-700 text-sm cursor-pointer hover:border-green-500 transition-colors"
                value={selectedStateCode}
                onChange={handleStateChange}
              >
                <option value="">Select State / राज्य चुनें</option>
                {states.map((state) => (
                  <option key={state.state_code} value={state.state_code}>
                    {state.state_name}
                  </option>
                ))}
              </select>
            </div>

            {/* District Selection */}
            <div>
              <label className="block text-gray-900 font-semibold mb-2 text-sm">
                Please Select District <span className="text-xs font-medium">(कृपया जिला चुनें)</span>
              </label>
              <select 
                className="w-full px-4 py-2.5 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600 text-gray-700 text-sm cursor-pointer hover:border-green-500 transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                value={selectedDistrictCode}
                onChange={handleDistrictChange}
                disabled={!selectedStateCode || loadingDistricts}
              >
                <option value="">
                  {loadingDistricts ? "Loading districts..." : "Select District / जिला चुनें"}
                </option>
                {districts.map((district) => (
                  <option key={district.district_code} value={district.district_code}>
                    {district.district_name}
                  </option>
                ))}
              </select>
              {loadingDistricts && (
                <div className="mt-2 flex items-center gap-2 text-green-600">
                  <div className="w-3 h-3 border-2 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-xs">Loading districts...</span>
                </div>
              )}
            </div>

            {/* Error Message */}
            <div className="text-blue-700 text-xs font-medium px-1">
              {!selectedStateCode 
                ? "Please select a state first | पहले राज्य चुनें फिर जिला चुनें"
                : !selectedDistrictCode
                ? "Now select a district | अब जिला चुनें"
                : ""}
            </div>

            {/* View Data Button */}
            <button 
              onClick={handleViewData}
              disabled={!selectedStateCode || !selectedDistrictCode}
              className="w-full bg-blue-600 text-white py-3 font-semibold hover:bg-blue-700 transition-colors cursor-pointer text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              View Data | डेटा देखें
            </button>

            {/* Info Box */}
            <div className="bg-green-50 border border-green-200 p-4 text-center">
              <p className="text-green-900 text-xs font-semibold mb-1">
                Select your state and district to access MGNREGA reports and data
              </p>
              <p className="text-green-700 text-xs">
                अपने राज्य और जिले का चयन करें और MGNREGA रिपोर्ट और डेटा तक पहुंच प्राप्त करें
              </p>
            </div>
          </div>
        </div>

        
      </main>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-6 mt-12 border-t-4 border-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-8 h-8 bg-white/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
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
