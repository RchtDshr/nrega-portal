import { NextResponse } from "next/server";
import { pool } from "@/data/postgres";
import { cache, cacheKeys } from "@/data/redis";

// Financial years stored in our DB
const DB_FINANCIAL_YEARS = ['2024-2025', '2023-2024'];

// Cache TTL settings (in seconds)
const CACHE_TTL = {
  DB_DATA: 7200,        // 2 hours for DB data (recent data)
  API_DATA: 86400,      // 24 hours for API data (historical data, changes less frequently)
  STATE_AVERAGE: 7200,  // 2 hours for state averages
};

// Helper to check if FY is in our DB
function isFinYearInDB(finYear: string): boolean {
  return DB_FINANCIAL_YEARS.includes(finYear);
}

// Helper to fetch data from external API for older years
async function fetchFromExternalAPI(districtCode: string, finYear: string) {
  const API_KEY = process.env.DATA_GOV_API_KEY;
  const API_URL = `https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2ff26ab722?format=json&api-key=${API_KEY}&filters[fin_year]=${finYear}&filters[district_code]=${districtCode}`;
  
  try {
    const response = await fetch(API_URL, { 
      next: { revalidate: 3600 }, // Cache for 1 hour
      signal: AbortSignal.timeout(15000) // 15s timeout
    });
    
    if (!response.ok) {
      throw new Error(`API returned ${response.status}`);
    }
    
    const data = await response.json();
    return data.records || [];
  } catch (error) {
    console.error('Error fetching from external API:', error);
    throw new Error('Failed to fetch data from external API');
  }
}

// Transform external API data to our KPI format
function transformAPIDataToKPIs(records: any[]) {
  if (!records || records.length === 0) {
    throw new Error('No data available for this district and financial year');
  }

  // Sort by month chronologically
  const monthOrder: { [key: string]: number } = {
    'Apr': 1, 'May': 2, 'Jun': 3, 'July': 4, 'Aug': 5, 'Sep': 6,
    'Oct': 7, 'Nov': 8, 'Dec': 9, 'Jan': 10, 'Feb': 11, 'Mar': 12
  };
  
  records.sort((a, b) => (monthOrder[a.month] || 0) - (monthOrder[b.month] || 0));
  
  const transformedData = records.map((rec: any) => {
    const totalPersonDays = Number(rec.Persondays_of_Central_Liability_so_far) || 0;
    const totalHouseholds = Number(rec.Total_Households_Worked) || 0;
    const hhs100Days = Number(rec.Total_No_of_HHs_completed_100_Days_of_Wage_Employment) || 0;
    
    return {
      fin_year: rec.fin_year,
      month: rec.month,
      state_code: rec.state_code,
      state_name: rec.state_name,
      district_code: rec.district_code,
      district_name: rec.district_name,
      families_worked: totalHouseholds,
      total_person_days: totalPersonDays,
      on_time_payment_percent: Math.min(Number(rec.percentage_payments_gererated_within_15_days) || 0, 100),
      total_expenditure: Number(rec.Total_Exp) || 0,
      completed_works: Number(rec.Number_of_Completed_Works) || 0,
      ongoing_works: Number(rec.Number_of_Ongoing_Works) || 0,
      hundred_day_completion_rate: totalHouseholds > 0 
        ? Math.min((hhs100Days / totalHouseholds) * 100, 100) 
        : 0,
      households_completed_100_days: hhs100Days,
      percent_women: totalPersonDays > 0 
        ? Math.min(((Number(rec.Women_Persondays) || 0) / totalPersonDays) * 100, 100)
        : 0,
      percent_sc: totalPersonDays > 0
        ? Math.min(((Number(rec.SC_persondays) || 0) / totalPersonDays) * 100, 100)
        : 0,
      percent_st: totalPersonDays > 0
        ? Math.min(((Number(rec.ST_persondays) || 0) / totalPersonDays) * 100, 100)
        : 0,
      created_at: new Date().toISOString()
    };
  });
  
  return transformedData;
}

// Fetch state averages from external API
async function fetchStateAveragesFromAPI(stateCode: string, finYear: string) {
  const API_KEY = process.env.DATA_GOV_API_KEY;
  const API_URL = `https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2ff26ab722?format=json&api-key=${API_KEY}&filters[fin_year]=${finYear}&filters[state_code]=${stateCode}`;
  
  try {
    const response = await fetch(API_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(15000)
    });
    
    if (!response.ok) {
      return []; // Return empty if fails
    }
    
    const data = await response.json();
    const records = data.records || [];
    
    // Group by month and calculate averages
    const monthlyData: { [key: string]: any[] } = {};
    records.forEach((rec: any) => {
      if (!monthlyData[rec.month]) {
        monthlyData[rec.month] = [];
      }
      monthlyData[rec.month].push(rec);
    });
    
    return Object.keys(monthlyData).map(month => {
      const monthRecords = monthlyData[month];
      const count = monthRecords.length;
      
      if (count === 0) return null;
      
      const avgPersonDays = monthRecords.reduce((sum, r) => sum + (Number(r.Persondays_of_Central_Liability_so_far) || 0), 0) / count;
      
      return {
        fin_year: finYear,
        month: month,
        avg_families_worked: monthRecords.reduce((sum, r) => sum + (Number(r.Total_Households_Worked) || 0), 0) / count,
        avg_total_person_days: avgPersonDays,
        avg_on_time_payment_percent: monthRecords.reduce((sum, r) => sum + (Number(r.percentage_payments_gererated_within_15_days) || 0), 0) / count,
        avg_total_expenditure: monthRecords.reduce((sum, r) => sum + (Number(r.Total_Exp) || 0), 0) / count,
        avg_completed_works: monthRecords.reduce((sum, r) => sum + (Number(r.Number_of_Completed_Works) || 0), 0) / count,
        avg_ongoing_works: monthRecords.reduce((sum, r) => sum + (Number(r.Number_of_Ongoing_Works) || 0), 0) / count,
        avg_hundred_day_completion_rate: monthRecords.reduce((sum, r) => {
          const hhs = Number(r.Total_Households_Worked) || 0;
          const hhs100 = Number(r.Total_No_of_HHs_completed_100_Days_of_Wage_Employment) || 0;
          return sum + (hhs > 0 ? (hhs100 / hhs) * 100 : 0);
        }, 0) / count,
        avg_households_completed_100_days: monthRecords.reduce((sum, r) => sum + (Number(r.Total_No_of_HHs_completed_100_Days_of_Wage_Employment) || 0), 0) / count,
        avg_percent_women: monthRecords.reduce((sum, r) => {
          const pd = Number(r.Persondays_of_Central_Liability_so_far) || 0;
          const wpd = Number(r.Women_Persondays) || 0;
          return sum + (pd > 0 ? (wpd / pd) * 100 : 0);
        }, 0) / count,
        avg_percent_sc: monthRecords.reduce((sum, r) => {
          const pd = Number(r.Persondays_of_Central_Liability_so_far) || 0;
          const scpd = Number(r.SC_persondays) || 0;
          return sum + (pd > 0 ? (scpd / pd) * 100 : 0);
        }, 0) / count,
        avg_percent_st: monthRecords.reduce((sum, r) => {
          const pd = Number(r.Persondays_of_Central_Liability_so_far) || 0;
          const stpd = Number(r.ST_persondays) || 0;
          return sum + (pd > 0 ? (stpd / pd) * 100 : 0);
        }, 0) / count,
        created_at: new Date().toISOString()
      };
    }).filter(Boolean);
  } catch (error) {
    console.error('Error fetching state averages from API:', error);
    return [];
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ districtCode: string }> }
) {
  try {
    const { districtCode } = await params;
    const { searchParams } = new URL(request.url);
    const requestedFinYear = searchParams.get('fin_year') || '2024-2025'; // Default to latest
    
    // Try to get from Redis cache first
    const cacheKey = cacheKeys.dashboardData(districtCode, requestedFinYear);
    const cachedData = await cache.get(cacheKey);
    
    if (cachedData) {
      console.log(`✅ Cache HIT for district ${districtCode}, FY ${requestedFinYear}`);
      return NextResponse.json({
        success: true,
        data: cachedData,
        cached: true,
      });
    }
    
    console.log(`❌ Cache MISS for district ${districtCode}, FY ${requestedFinYear}`);
    
    let latestKpis, historicalData, stateAverageData;
    let dataSource = 'database';
    
    // Check if requested FY is in our DB or needs external API
    if (isFinYearInDB(requestedFinYear)) {
      // Fetch from our database
      dataSource = 'database';
      
      const latestKpisResult = await pool.query(
        `
        SELECT 
          fin_year, month, state_code, state_name, district_code, district_name,
          families_worked, total_person_days, on_time_payment_percent, total_expenditure,
          completed_works, ongoing_works, hundred_day_completion_rate,
          households_completed_100_days, percent_women, percent_sc, percent_st, created_at
        FROM district_monthly_performance 
        WHERE district_code = $1 AND fin_year = $2
        ORDER BY 
          CASE month
            WHEN 'Apr' THEN 1 WHEN 'May' THEN 2 WHEN 'Jun' THEN 3
            WHEN 'July' THEN 4 WHEN 'Aug' THEN 5 WHEN 'Sep' THEN 6
            WHEN 'Oct' THEN 7 WHEN 'Nov' THEN 8 WHEN 'Dec' THEN 9
            WHEN 'Jan' THEN 10 WHEN 'Feb' THEN 11 WHEN 'Mar' THEN 12
          END DESC
        LIMIT 1
        `,
        [districtCode, requestedFinYear]
      );

      if (latestKpisResult.rows.length === 0) {
        // If not in DB, try fetching from external API as fallback
        console.log(`No data in DB for district ${districtCode} FY ${requestedFinYear}, trying external API...`);
        dataSource = 'external_api';
        
        try {
          const externalData = await fetchFromExternalAPI(districtCode, requestedFinYear);
          const transformedData = transformAPIDataToKPIs(externalData);
          
          if (transformedData.length === 0) {
            return NextResponse.json(
              { success: false, error: `No data available for district ${districtCode} in FY ${requestedFinYear}. This district may not have reported data for this period.` },
              { status: 404 }
            );
          }
          
          latestKpis = transformedData[transformedData.length - 1];
          historicalData = transformedData;
          stateAverageData = await fetchStateAveragesFromAPI(latestKpis.state_code, requestedFinYear);
          
          // Skip to return statement
          return NextResponse.json({
            success: true,
            data: {
              latestKpis: latestKpis,
              historicalData: historicalData,
              stateAverageData: stateAverageData,
              metadata: {
                financial_year: requestedFinYear,
                district_months_available: historicalData.length,
                state_months_available: stateAverageData.length,
                data_source: 'external_api',
                note: `Data fetched from data.gov.in API for FY ${requestedFinYear} (not yet in our database)`
              }
            },
          });
        } catch (apiError) {
          return NextResponse.json(
            { success: false, error: `No data available for district ${districtCode} in FY ${requestedFinYear}. ${apiError instanceof Error ? apiError.message : ''}` },
            { status: 404 }
          );
        }
      }

      latestKpis = latestKpisResult.rows[0];
      const stateCode = latestKpis.state_code;

      // ⚡ Run both queries in parallel for 2x speed improvement
      const [historicalDataResult, stateAverageDataResult] = await Promise.all([
        pool.query(
          `
          SELECT 
            fin_year, month, families_worked, total_person_days, on_time_payment_percent,
            total_expenditure, completed_works, ongoing_works, hundred_day_completion_rate,
            households_completed_100_days, percent_women, percent_sc, percent_st, created_at
          FROM district_monthly_performance 
          WHERE district_code = $1 AND fin_year = $2
          ORDER BY 
            CASE month
              WHEN 'Apr' THEN 1 WHEN 'May' THEN 2 WHEN 'Jun' THEN 3
              WHEN 'July' THEN 4 WHEN 'Aug' THEN 5 WHEN 'Sep' THEN 6
              WHEN 'Oct' THEN 7 WHEN 'Nov' THEN 8 WHEN 'Dec' THEN 9
              WHEN 'Jan' THEN 10 WHEN 'Feb' THEN 11 WHEN 'Mar' THEN 12
            END ASC
          `,
          [districtCode, requestedFinYear]
        ),
        pool.query(
          `
          SELECT 
            fin_year, month, avg_families_worked, avg_total_person_days,
            avg_on_time_payment_percent, avg_total_expenditure, avg_completed_works,
            avg_ongoing_works, avg_hundred_day_completion_rate, avg_households_completed_100_days,
            avg_percent_women, avg_percent_sc, avg_percent_st, created_at
          FROM state_monthly_averages 
          WHERE state_code = $1 AND fin_year = $2
          ORDER BY 
            CASE month
              WHEN 'Apr' THEN 1 WHEN 'May' THEN 2 WHEN 'Jun' THEN 3
              WHEN 'July' THEN 4 WHEN 'Aug' THEN 5 WHEN 'Sep' THEN 6
              WHEN 'Oct' THEN 7 WHEN 'Nov' THEN 8 WHEN 'Dec' THEN 9
              WHEN 'Jan' THEN 10 WHEN 'Feb' THEN 11 WHEN 'Mar' THEN 12
            END ASC
          `,
          [stateCode, requestedFinYear]
        )
      ]);

      historicalData = historicalDataResult.rows;
      stateAverageData = stateAverageDataResult.rows;
      
    } else {
      // Fetch from external API for older years
      dataSource = 'external_api';
      
      const externalData = await fetchFromExternalAPI(districtCode, requestedFinYear);
      const transformedData = transformAPIDataToKPIs(externalData);
      
      if (transformedData.length === 0) {
        return NextResponse.json(
          { success: false, error: "No data available for this district and financial year" },
          { status: 404 }
        );
      }
      
      // Latest is the last month available
      latestKpis = transformedData[transformedData.length - 1];
      historicalData = transformedData;
      
      // Fetch state averages
      stateAverageData = await fetchStateAveragesFromAPI(latestKpis.state_code, requestedFinYear);
    }

    // Prepare response data
    const responseData = {
      latestKpis: latestKpis,
      historicalData: historicalData,
      stateAverageData: stateAverageData,
      metadata: {
        financial_year: requestedFinYear,
        district_months_available: historicalData.length,
        state_months_available: stateAverageData.length,
        data_source: dataSource,
        note: dataSource === 'database' 
          ? `Data from our database for FY ${requestedFinYear}` 
          : `Data fetched from data.gov.in API for FY ${requestedFinYear}`
      }
    };

    // Cache the response
    const ttl = dataSource === 'database' ? CACHE_TTL.DB_DATA : CACHE_TTL.API_DATA;
    await cache.set(cacheKey, responseData, ttl);
    console.log(`✅ Cached data for district ${districtCode}, FY ${requestedFinYear} (TTL: ${ttl}s)`);

    return NextResponse.json({
      success: true,
      data: responseData,
    });
  } catch (error: unknown) {
    console.error("Error fetching dashboard data:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

// ✅ Add this to disable caching
export const dynamic = 'force-dynamic';