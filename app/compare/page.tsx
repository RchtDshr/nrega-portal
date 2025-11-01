"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface DistrictData {
  district_code: string;
  district_name: string;
  state_name: string;
  fin_year: string;
  month: string;
  families_worked: number;
  total_person_days: number;
  on_time_payment_percent: number;
  total_expenditure: number;
  completed_works: number;
  ongoing_works: number;
  hundred_day_completion_rate: number;
  households_completed_100_days: number;
  percent_women: number;
  percent_sc: number;
  percent_st: number;
}

interface CompareData {
  district1: DistrictData;
  district2: DistrictData;
}

export default function ComparePage() {
  const router = useRouter();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [compareData, setCompareData] = useState<CompareData | null>(null);
  
  const [states, setStates] = useState<Array<{state_code: string; state_name: string}>>([]);
  const [districts1, setDistricts1] = useState<Array<{district_code: string; district_name: string}>>([]);
  const [districts2, setDistricts2] = useState<Array<{district_code: string; district_name: string}>>([]);
  
  const [selectedState1, setSelectedState1] = useState("");
  const [selectedDistrict1, setSelectedDistrict1] = useState("");
  const [selectedState2, setSelectedState2] = useState("");
  const [selectedDistrict2, setSelectedDistrict2] = useState("");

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
    }
  };

  const fetchDistricts = async (stateCode: string, forDistrict: 1 | 2) => {
    try {
      const response = await fetch(`/api/districts/${stateCode}`);
      const data = await response.json();
      if (data.success) {
        if (forDistrict === 1) {
          setDistricts1(data.data);
        } else {
          setDistricts2(data.data);
        }
      }
    } catch (error) {
      console.error('Error fetching districts:', error);
    }
  };

  const handleCompare = async () => {
    if (!selectedDistrict1 || !selectedDistrict2) {
      alert("कृपया दोनों जिले चुनें | Please select both districts");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/compare?d1=${selectedDistrict1}&d2=${selectedDistrict2}`);
      const data = await response.json();
      
      if (data.success) {
        setCompareData(data.data);
      } else {
        setError(data.error || 'Failed to compare districts');
      }
    } catch (err) {
      console.error('Error comparing districts:', err);
      setError('Failed to load comparison data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Format numbers
  const formatNumber = (num: number) => {
    const n = Number(num);
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
    if (n >= 1000) return n.toLocaleString('en-IN');
    return n.toString();
  };

  // Prepare comparison data for charts
  const getComparisonChartData = () => {
    if (!compareData) return [];
    
    const d1 = compareData.district1;
    const d2 = compareData.district2;
    
    return [
      {
        metric: 'Families Worked',
        [d1.district_name]: Number(d1.families_worked) || 0,
        [d2.district_name]: Number(d2.families_worked) || 0,
      },
      {
        metric: 'Person Days',
        [d1.district_name]: Number(d1.total_person_days) || 0,
        [d2.district_name]: Number(d2.total_person_days) || 0,
      },
      {
        metric: 'Completed Works',
        [d1.district_name]: Number(d1.completed_works) || 0,
        [d2.district_name]: Number(d2.completed_works) || 0,
      },
      {
        metric: 'Ongoing Works',
        [d1.district_name]: Number(d1.ongoing_works) || 0,
        [d2.district_name]: Number(d2.ongoing_works) || 0,
      },
    ];
  };

  // Prepare radar chart data for inclusivity
  const getInclusivityRadarData = () => {
    if (!compareData) return [];
    
    const d1 = compareData.district1;
    const d2 = compareData.district2;
    
    return [
      {
        metric: 'Women %',
        [d1.district_name]: Number(d1.percent_women) || 0,
        [d2.district_name]: Number(d2.percent_women) || 0,
      },
      {
        metric: 'SC %',
        [d1.district_name]: Number(d1.percent_sc) || 0,
        [d2.district_name]: Number(d2.percent_sc) || 0,
      },
      {
        metric: 'ST %',
        [d1.district_name]: Number(d1.percent_st) || 0,
        [d2.district_name]: Number(d2.percent_st) || 0,
      },
      {
        metric: 'On-Time Pay %',
        [d1.district_name]: Number(d1.on_time_payment_percent) || 0,
        [d2.district_name]: Number(d2.on_time_payment_percent) || 0,
      },
      {
        metric: '100-Day Rate %',
        [d1.district_name]: Number(d1.hundred_day_completion_rate) || 0,
        [d2.district_name]: Number(d2.hundred_day_completion_rate) || 0,
      },
    ];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b-4 border-green-600 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-blue-900">Compare Districts</h1>
              <p className="text-green-700 text-xs font-medium">जिलों की तुलना करें</p>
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Selection Panel */}
        <div className="bg-white border border-gray-200 shadow-sm p-6">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              Select Two Districts to Compare
            </h2>
            <p className="text-sm text-gray-600 font-medium">तुलना के लिए दो जिले चुनें</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr,auto,1fr] gap-8 items-center">
            {/* District 1 Selection */}
            <div className="bg-white border border-gray-200 shadow-sm p-6">
              <div className="flex items-center justify-center mb-4">
                <div className="w-10 h-10 bg-blue-700 flex items-center justify-center">
                  <span className="text-white text-base font-bold">1</span>
                </div>
              </div>
              <h3 className="text-base font-bold text-blue-700 text-center mb-4 pb-2 border-b border-gray-200">
                First District | पहला जिला
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">State | राज्य</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 text-sm cursor-pointer"
                    value={selectedState1}
                    onChange={(e) => {
                      setSelectedState1(e.target.value);
                      setSelectedDistrict1("");
                      if (e.target.value) fetchDistricts(e.target.value, 1);
                    }}
                  >
                    <option value="">Select State</option>
                    {states.map((state) => (
                      <option key={`state1-${state.state_code}`} value={state.state_code}>
                        {state.state_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">District | जिला</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 bg-white text-gray-900 text-sm disabled:text-gray-400 cursor-pointer disabled:cursor-not-allowed"
                    value={selectedDistrict1}
                    onChange={(e) => setSelectedDistrict1(e.target.value)}
                    disabled={!selectedState1}
                  >
                    <option value="">Select District</option>
                    {districts1.map((district) => (
                      <option key={`district1-${district.district_code}`} value={district.district_code}>
                        {district.district_name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* VS Separator */}
            <div className="flex items-center justify-center px-4">
              <div className="w-16 h-16 bg-green-700 flex items-center justify-center border-2 border-blue-900">
                <span className="text-white text-2xl font-bold">VS</span>
              </div>
            </div>

            {/* District 2 Selection */}
            <div className="bg-white border border-gray-200 shadow-sm p-6">
              <div className="flex items-center justify-center mb-4">
                <div className="w-10 h-10 bg-blue-700 flex items-center justify-center">
                  <span className="text-white text-base font-bold">2</span>
                </div>
              </div>
              <h3 className="text-base font-bold text-blue-700 text-center mb-4 pb-2 border-b border-gray-200">
                Second District | दूसरा जिला
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">State | राज्य</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 text-sm cursor-pointer"
                    value={selectedState2}
                    onChange={(e) => {
                      setSelectedState2(e.target.value);
                      setSelectedDistrict2("");
                      if (e.target.value) fetchDistricts(e.target.value, 2);
                    }}
                  >
                    <option value="">Select State</option>
                    {states.map((state) => (
                      <option key={`state2-${state.state_code}`} value={state.state_code}>
                        {state.state_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">District | जिला</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 bg-white text-gray-900 text-sm disabled:text-gray-400 cursor-pointer disabled:cursor-not-allowed"
                    value={selectedDistrict2}
                    onChange={(e) => setSelectedDistrict2(e.target.value)}
                    disabled={!selectedState2}
                  >
                    <option value="">Select District</option>
                    {districts2.map((district) => (
                      <option key={`district2-${district.district_code}`} value={district.district_code}>
                        {district.district_name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Compare Button */}
          <div className="mt-10 text-center">
            <button
              onClick={handleCompare}
              disabled={!selectedDistrict1 || !selectedDistrict2 || loading}
              className="px-8 py-3 bg-green-700 text-white font-semibold text-sm shadow-sm hover:bg-green-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Comparing... | तुलना हो रही है...
                </span>
              ) : (
                "🔍 Compare Districts | जिलों की तुलना करें"
              )}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-300 p-4 text-center">
            <p className="text-red-700 font-semibold text-sm">{error}</p>
          </div>
        )}

        {/* Comparison Results */}
        {compareData && (
          <>
            {/* District Headers with VS Badge */}
            <div className="grid grid-cols-[1fr,auto,1fr] gap-6 items-center">
              <div className="bg-blue-700 text-white p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white/20 flex items-center justify-center">
                    <span className="text-lg font-bold text-white">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{compareData.district1.district_name}</h3>
                    <p className="text-blue-100 text-sm">{compareData.district1.state_name}</p>
                  </div>
                </div>
                <div className="bg-white/10 p-2">
                  <p className="text-xs text-blue-100">📅 Data Period</p>
                  <p className="text-white text-sm font-semibold">{compareData.district1.month} {compareData.district1.fin_year}</p>
                </div>
              </div>

              {/* VS Badge - Centered */}
              <div className="flex items-center justify-center">
                <div className="w-20 h-20 bg-green-700 flex items-center justify-center border-2 border-blue-900">
                  <span className="text-white text-3xl font-bold">VS</span>
                </div>
              </div>

              <div className="bg-blue-700 text-white p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white/20 flex items-center justify-center">
                    <span className="text-lg font-bold text-white">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{compareData.district2.district_name}</h3>
                    <p className="text-blue-100 text-sm">{compareData.district2.state_name}</p>
                  </div>
                </div>
                <div className="bg-white/10 p-2">
                  <p className="text-xs text-blue-100">📅 Data Period</p>
                  <p className="text-white text-sm font-semibold">{compareData.district2.month} {compareData.district2.fin_year}</p>
                </div>
              </div>
            </div>

            {/* Key Metrics Comparison - Side by Side */}
            <div className="bg-white border border-gray-200 shadow-sm p-6">
              <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Key Performance Indicators
                </h3>
                <p className="text-sm text-gray-600">मुख्य प्रदर्शन संकेतक</p>
              </div>
              
              <div className="space-y-4">
                {/* Families Worked */}
                <div className="bg-white border border-gray-200 shadow-sm p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 flex items-center justify-center">
                        <span className="text-base">👨‍👩‍👧‍👦</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900">Families Worked</h4>
                        <p className="text-xs text-gray-600">परिवार काम किया</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 p-3 border-l-2 border-blue-700">
                      <p className="text-xs text-gray-600 mb-1">{compareData.district1.district_name}</p>
                      <p className="text-lg font-bold text-blue-700">{Number(compareData.district1.families_worked).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="bg-blue-50 p-3 border-l-2 border-blue-700">
                      <p className="text-xs text-gray-600 mb-1">{compareData.district2.district_name}</p>
                      <p className="text-lg font-bold text-blue-700">{Number(compareData.district2.families_worked).toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                </div>

                {/* Person Days */}
                <div className="bg-white border border-gray-200 shadow-sm p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-green-100 flex items-center justify-center">
                        <span className="text-base">📅</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900">Person Days Generated</h4>
                        <p className="text-xs text-gray-600">व्यक्ति-दिवस उत्पन्न</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-green-50 p-3 border-l-2 border-green-700">
                      <p className="text-xs text-gray-600 mb-1">{compareData.district1.district_name}</p>
                      <p className="text-lg font-bold text-green-700">{Number(compareData.district1.total_person_days).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="bg-green-50 p-3 border-l-2 border-green-700">
                      <p className="text-xs text-gray-600 mb-1">{compareData.district2.district_name}</p>
                      <p className="text-lg font-bold text-green-700">{Number(compareData.district2.total_person_days).toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                </div>

                {/* Expenditure */}
                <div className="bg-white border border-gray-200 shadow-sm p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 flex items-center justify-center">
                        <span className="text-base">💰</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900">Total Expenditure</h4>
                        <p className="text-xs text-gray-600">कुल खर्च</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 p-3 border-l-2 border-blue-700">
                      <p className="text-xs text-gray-600 mb-1">{compareData.district1.district_name}</p>
                      <p className="text-lg font-bold text-blue-700">{formatNumber(Number(compareData.district1.total_expenditure))}</p>
                    </div>
                    <div className="bg-blue-50 p-3 border-l-2 border-blue-700">
                      <p className="text-xs text-gray-600 mb-1">{compareData.district2.district_name}</p>
                      <p className="text-lg font-bold text-blue-700">{formatNumber(Number(compareData.district2.total_expenditure))}</p>
                    </div>
                  </div>
                </div>

                {/* On-Time Payment */}
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-yellow-100 hover:shadow-xl transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">⏰</span>
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900">On-Time Payment Rate</h4>
                        <p className="text-sm text-gray-600">समय पर भुगतान दर</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                      <p className="text-xs text-gray-600 font-semibold mb-1">{compareData.district1.district_name}</p>
                      <p className="text-2xl font-black text-blue-700">{Number(compareData.district1.on_time_payment_percent).toFixed(1)}%</p>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
                      <p className="text-xs text-gray-600 font-semibold mb-1">{compareData.district2.district_name}</p>
                      <p className="text-2xl font-black text-orange-700">{Number(compareData.district2.on_time_payment_percent).toFixed(1)}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bar Chart Comparison */}
            <div className="bg-linear-to-br from-white to-blue-50 rounded-2xl shadow-2xl p-8 border-2 border-blue-100">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-black text-gray-900 mb-2">
                  Performance Comparison
                </h3>
                <p className="text-xl text-gray-600 font-bold">प्रदर्शन तुलना</p>
              </div>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={getComparisonChartData()} margin={{ top: 20, right: 30, left: 40, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="metric" 
                    angle={-45}
                    textAnchor="end"
                    height={100}
                    tick={{ fill: '#374151', fontWeight: 'bold', fontSize: 11 }}
                  />
                  <YAxis tick={{ fill: '#374151', fontWeight: 'bold' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '2px solid #e5e7eb', 
                      borderRadius: '8px',
                      padding: '8px 12px',
                      fontWeight: 'bold'
                    }}
                    formatter={(value: number) => value.toLocaleString('en-IN')}
                  />
                  <Legend wrapperStyle={{ paddingTop: '20px', fontWeight: 'bold' }} />
                  <Bar dataKey={compareData.district1.district_name} fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  <Bar dataKey={compareData.district2.district_name} fill="#f97316" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Inclusivity Radar Chart */}
            <div className="bg-linear-to-br from-white to-purple-50 rounded-2xl shadow-2xl p-8 border-2 border-purple-100">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-black text-gray-900 mb-2">
                  Inclusivity & Efficiency Metrics
                </h3>
                <p className="text-xl text-gray-600 font-bold">समावेशिता और दक्षता मेट्रिक्स</p>
              </div>
              <ResponsiveContainer width="100%" height={450}>
                <RadarChart data={getInclusivityRadarData()}>
                  <PolarGrid stroke="#d1d5db" strokeWidth={2} />
                  <PolarAngleAxis 
                    dataKey="metric" 
                    tick={{ fill: '#1f2937', fontWeight: 'bold', fontSize: 13 }}
                  />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#6b7280', fontSize: 11, fontWeight: 'bold' }} />
                  <Radar 
                    name={compareData.district1.district_name} 
                    dataKey={compareData.district1.district_name} 
                    stroke="#3b82f6" 
                    fill="#3b82f6" 
                    fillOpacity={0.6}
                    strokeWidth={3}
                  />
                  <Radar 
                    name={compareData.district2.district_name} 
                    dataKey={compareData.district2.district_name} 
                    stroke="#f97316" 
                    fill="#f97316" 
                    fillOpacity={0.6}
                    strokeWidth={3}
                  />
                  <Legend wrapperStyle={{ paddingTop: '20px', fontWeight: 'bold', fontSize: '14px' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '3px solid #e5e7eb', 
                      borderRadius: '12px',
                      padding: '12px 16px',
                      fontWeight: 'bold',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                    }}
                    formatter={(value: number) => `${value.toFixed(1)}%`}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Works Comparison - Enhanced Side by Side */}
            <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl shadow-2xl p-8 border-2 border-gray-200">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-black text-gray-900 mb-2">
                  Works & Completion Status
                </h3>
                <p className="text-xl text-gray-600 font-bold">कार्य और पूर्णता स्थिति</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-blue-200 hover:shadow-xl transition-all">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">🏗️</span>
                    </div>
                    <h4 className="text-xl font-black text-blue-700">{compareData.district1.district_name}</h4>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
                      <p className="text-sm text-gray-600 font-semibold mb-1">✅ Completed Works</p>
                      <p className="text-3xl font-black text-green-700">{Number(compareData.district1.completed_works).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-500">
                      <p className="text-sm text-gray-600 font-semibold mb-1">🔄 Ongoing Works</p>
                      <p className="text-3xl font-black text-yellow-700">{Number(compareData.district1.ongoing_works).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                      <p className="text-sm text-gray-600 font-semibold mb-1">🎯 100-Day Completion</p>
                      <p className="text-3xl font-black text-blue-700">{Number(compareData.district1.hundred_day_completion_rate).toFixed(1)}%</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-orange-200 hover:shadow-xl transition-all">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">🏗️</span>
                    </div>
                    <h4 className="text-xl font-black text-orange-700">{compareData.district2.district_name}</h4>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
                      <p className="text-sm text-gray-600 font-semibold mb-1">✅ Completed Works</p>
                      <p className="text-3xl font-black text-green-700">{Number(compareData.district2.completed_works).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-500">
                      <p className="text-sm text-gray-600 font-semibold mb-1">🔄 Ongoing Works</p>
                      <p className="text-3xl font-black text-yellow-700">{Number(compareData.district2.ongoing_works).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
                      <p className="text-sm text-gray-600 font-semibold mb-1">🎯 100-Day Completion</p>
                      <p className="text-3xl font-black text-orange-700">{Number(compareData.district2.hundred_day_completion_rate).toFixed(1)}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-linear-to-r from-blue-900 to-blue-800 text-white py-8 mt-16 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 2.18l8 3.6v8.72c0 4.33-2.99 8.38-8 9.5-5.01-1.12-8-5.17-8-9.5V7.78l8-3.6z"/>
              </svg>
            </div>
            <div className="text-center">
              <p className="font-bold text-lg">© भारत सरकार | Government of India</p>
              <p className="text-sm text-blue-200">Ministry of Rural Development</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
