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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* District 1 Selection */}
            <div className="bg-white border-l-4 border-blue-700 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-200">
                <div className="w-10 h-10 bg-blue-700 flex items-center justify-center">
                  <span className="text-white text-base font-bold">1</span>
                </div>
                <h3 className="text-base font-bold text-blue-700">
                  First District | पहला जिला
                </h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">State | राज्य</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 text-sm cursor-pointer"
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
                    className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 bg-white text-gray-900 text-sm disabled:text-gray-400 cursor-pointer disabled:cursor-not-allowed"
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

            {/* District 2 Selection */}
            <div className="bg-white border-l-4 border-green-700 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-200">
                <div className="w-10 h-10 bg-green-700 flex items-center justify-center">
                  <span className="text-white text-base font-bold">2</span>
                </div>
                <h3 className="text-base font-bold text-green-700">
                  Second District | दूसरा जिला
                </h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">State | राज्य</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-gray-900 text-sm cursor-pointer"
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
                    className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 disabled:bg-gray-100 bg-white text-gray-900 text-sm disabled:text-gray-400 cursor-pointer disabled:cursor-not-allowed"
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
          <div className="mt-8 text-center">
            <button
              onClick={handleCompare}
              disabled={!selectedDistrict1 || !selectedDistrict2 || loading}
              className="px-8 py-3 bg-green-700 text-white font-semibold text-sm hover:bg-green-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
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
                "Compare Districts | जिलों की तुलना करें"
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
            {/* District Headers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border-l-4 border-blue-700 shadow-sm p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-700 flex items-center justify-center">
                    <span className="text-base font-bold text-white">1</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{compareData.district1.district_name}</h3>
                    <p className="text-gray-600 text-sm font-medium">{compareData.district1.state_name}</p>
                  </div>
                </div>
                <div className="bg-gray-50 border border-gray-200 p-3">
                  <p className="text-xs text-gray-600 font-semibold">Data Period</p>
                  <p className="text-gray-900 text-sm font-semibold">{compareData.district1.month} {compareData.district1.fin_year}</p>
                </div>
              </div>

              <div className="bg-white border-l-4 border-green-700 shadow-sm p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-700 flex items-center justify-center">
                    <span className="text-base font-bold text-white">2</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{compareData.district2.district_name}</h3>
                    <p className="text-gray-600 text-sm font-medium">{compareData.district2.state_name}</p>
                  </div>
                </div>
                <div className="bg-gray-50 border border-gray-200 p-3">
                  <p className="text-xs text-gray-600 font-semibold">Data Period</p>
                  <p className="text-gray-900 text-sm font-semibold">{compareData.district2.month} {compareData.district2.fin_year}</p>
                </div>
              </div>
            </div>

            {/* Key Metrics Comparison - Side by Side */}
            <div className="bg-white border border-gray-200 shadow-sm p-6">
              <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Key Performance Indicators
                </h3>
                <p className="text-sm text-gray-600 font-medium">मुख्य प्रदर्शन संकेतक</p>
              </div>
              
              <div className="space-y-4">
                {/* Families Worked */}
                <div className="bg-white border border-gray-200 p-4">
                  <h4 className="text-sm font-bold text-gray-900 mb-1">Families Worked</h4>
                  <p className="text-xs text-gray-600 font-medium mb-3">परिवार काम किया</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 p-3 border-l-4 border-blue-700">
                      <p className="text-xs text-gray-600 font-medium mb-1">{compareData.district1.district_name}</p>
                      <p className="text-lg font-bold text-blue-700">{Number(compareData.district1.families_worked).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="bg-green-50 p-3 border-l-4 border-green-700">
                      <p className="text-xs text-gray-600 font-medium mb-1">{compareData.district2.district_name}</p>
                      <p className="text-lg font-bold text-green-700">{Number(compareData.district2.families_worked).toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                </div>

                {/* Person Days */}
                <div className="bg-white border border-gray-200 p-4">
                  <h4 className="text-sm font-bold text-gray-900 mb-1">Person Days Generated</h4>
                  <p className="text-xs text-gray-600 font-medium mb-3">व्यक्ति-दिवस उत्पन्न</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 p-3 border-l-4 border-blue-700">
                      <p className="text-xs text-gray-600 font-medium mb-1">{compareData.district1.district_name}</p>
                      <p className="text-lg font-bold text-blue-700">{Number(compareData.district1.total_person_days).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="bg-green-50 p-3 border-l-4 border-green-700">
                      <p className="text-xs text-gray-600 font-medium mb-1">{compareData.district2.district_name}</p>
                      <p className="text-lg font-bold text-green-700">{Number(compareData.district2.total_person_days).toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                </div>

                {/* Expenditure */}
                <div className="bg-white border border-gray-200 p-4">
                  <h4 className="text-sm font-bold text-gray-900 mb-1">Total Expenditure</h4>
                  <p className="text-xs text-gray-600 font-medium mb-3">कुल खर्च</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 p-3 border-l-4 border-blue-700">
                      <p className="text-xs text-gray-600 font-medium mb-1">{compareData.district1.district_name}</p>
                      <p className="text-lg font-bold text-blue-700">{formatNumber(Number(compareData.district1.total_expenditure))}</p>
                    </div>
                    <div className="bg-green-50 p-3 border-l-4 border-green-700">
                      <p className="text-xs text-gray-600 font-medium mb-1">{compareData.district2.district_name}</p>
                      <p className="text-lg font-bold text-green-700">{formatNumber(Number(compareData.district2.total_expenditure))}</p>
                    </div>
                  </div>
                </div>

                {/* On-Time Payment */}
                <div className="bg-white border border-gray-200 p-4">
                  <h4 className="text-sm font-bold text-gray-900 mb-1">On-Time Payment Rate</h4>
                  <p className="text-xs text-gray-600 font-medium mb-3">समय पर भुगतान दर</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 p-3 border-l-4 border-blue-700">
                      <p className="text-xs text-gray-600 font-medium mb-1">{compareData.district1.district_name}</p>
                      <p className="text-lg font-bold text-blue-700">{Number(compareData.district1.on_time_payment_percent).toFixed(1)}%</p>
                    </div>
                    <div className="bg-green-50 p-3 border-l-4 border-green-700">
                      <p className="text-xs text-gray-600 font-medium mb-1">{compareData.district2.district_name}</p>
                      <p className="text-lg font-bold text-green-700">{Number(compareData.district2.on_time_payment_percent).toFixed(1)}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bar Chart Comparison */}
            <div className="bg-white border border-gray-200 shadow-sm p-6">
              <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Performance Comparison
                </h3>
                <p className="text-sm text-gray-600 font-medium">प्रदर्शन तुलना</p>
              </div>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={getComparisonChartData()} margin={{ top: 20, right: 30, left: 40, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="metric" 
                    angle={-45}
                    textAnchor="end"
                    height={100}
                    tick={{ fill: '#374151', fontWeight: '600', fontSize: 11 }}
                  />
                  <YAxis tick={{ fill: '#374151', fontWeight: '600' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb', 
                      padding: '8px 12px',
                      fontWeight: '600'
                    }}
                    formatter={(value: number) => value.toLocaleString('en-IN')}
                  />
                  <Legend wrapperStyle={{ paddingTop: '20px', fontWeight: '600' }} />
                  <Bar dataKey={compareData.district1.district_name} fill="#1e40af" />
                  <Bar dataKey={compareData.district2.district_name} fill="#166534" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Inclusivity Radar Chart */}
            <div className="bg-white border border-gray-200 shadow-sm p-6">
              <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Inclusivity & Efficiency Metrics
                </h3>
                <p className="text-sm text-gray-600 font-medium">समावेशिता और दक्षता मेट्रिक्स</p>
              </div>
              <ResponsiveContainer width="100%" height={450}>
                <RadarChart data={getInclusivityRadarData()}>
                  <PolarGrid stroke="#d1d5db" />
                  <PolarAngleAxis 
                    dataKey="metric" 
                    tick={{ fill: '#1f2937', fontWeight: '600', fontSize: 12 }}
                  />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#6b7280', fontSize: 11, fontWeight: '600' }} />
                  <Radar 
                    name={compareData.district1.district_name} 
                    dataKey={compareData.district1.district_name} 
                    stroke="#1e40af" 
                    fill="#1e40af" 
                    fillOpacity={0.5}
                    strokeWidth={2}
                  />
                  <Radar 
                    name={compareData.district2.district_name} 
                    dataKey={compareData.district2.district_name} 
                    stroke="#166534" 
                    fill="#166534" 
                    fillOpacity={0.5}
                    strokeWidth={2}
                  />
                  <Legend wrapperStyle={{ paddingTop: '20px', fontWeight: '600' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      padding: '8px 12px',
                      fontWeight: '600'
                    }}
                    formatter={(value: number) => `${value.toFixed(1)}%`}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Works Comparison - Side by Side */}
            <div className="bg-white border border-gray-200 shadow-sm p-6">
              <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Works & Completion Status
                </h3>
                <p className="text-sm text-gray-600 font-medium">कार्य और पूर्णता स्थिति</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border-l-4 border-blue-700 shadow-sm p-6">
                  <h4 className="text-base font-bold text-blue-700 mb-4">{compareData.district1.district_name}</h4>
                  <div className="space-y-4">
                    <div className="bg-gray-50 border border-gray-200 p-4">
                      <p className="text-xs text-gray-600 font-semibold mb-1">Completed Works</p>
                      <p className="text-xl font-bold text-gray-900">{Number(compareData.district1.completed_works).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 p-4">
                      <p className="text-xs text-gray-600 font-semibold mb-1">Ongoing Works</p>
                      <p className="text-xl font-bold text-gray-900">{Number(compareData.district1.ongoing_works).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 p-4">
                      <p className="text-xs text-gray-600 font-semibold mb-1">100-Day Completion Rate</p>
                      <p className="text-xl font-bold text-gray-900">{Number(compareData.district1.hundred_day_completion_rate).toFixed(1)}%</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-l-4 border-green-700 shadow-sm p-6">
                  <h4 className="text-base font-bold text-green-700 mb-4">{compareData.district2.district_name}</h4>
                  <div className="space-y-4">
                    <div className="bg-gray-50 border border-gray-200 p-4">
                      <p className="text-xs text-gray-600 font-semibold mb-1">Completed Works</p>
                      <p className="text-xl font-bold text-gray-900">{Number(compareData.district2.completed_works).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 p-4">
                      <p className="text-xs text-gray-600 font-semibold mb-1">Ongoing Works</p>
                      <p className="text-xl font-bold text-gray-900">{Number(compareData.district2.ongoing_works).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 p-4">
                      <p className="text-xs text-gray-600 font-semibold mb-1">100-Day Completion Rate</p>
                      <p className="text-xl font-bold text-gray-900">{Number(compareData.district2.hundred_day_completion_rate).toFixed(1)}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-6 mt-12 border-t-4 border-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-semibold text-sm">© भारत सरकार | Government of India</p>
            <p className="text-xs text-blue-200 font-medium mt-1">Ministry of Rural Development</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
