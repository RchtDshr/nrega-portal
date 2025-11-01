import { NextResponse } from "next/server";
import { pool } from "@/data/postgres";
import { cache, cacheKeys } from "@/data/redis";

const CACHE_TTL = 7200; // 2 hours - districts list doesn't change often

export async function GET(
  request: Request, 
  { params }: { params: Promise<{ stateCode: string }> }
) {
  try {
    // ✅ Await params before accessing properties
    const { stateCode } = await params;
    
    // Try cache first
    const cacheKey = cacheKeys.districts(stateCode);
    const cachedDistricts = await cache.get(cacheKey);
    
    if (cachedDistricts) {
      console.log(`✅ Cache HIT for districts of state ${stateCode}`);
      return NextResponse.json({
        success: true,
        data: cachedDistricts,
        cached: true,
      });
    }
    
    console.log(`❌ Cache MISS for districts of state ${stateCode}`);
    
    const result = await pool.query(
      `
      SELECT DISTINCT district_code, district_name 
      FROM district_monthly_performance 
      WHERE state_code = $1
      ORDER BY district_name
      `,
      [stateCode]
    );

    // Cache the result
    await cache.set(cacheKey, result.rows, CACHE_TTL);
    console.log(`✅ Cached districts for state ${stateCode} (TTL: ${CACHE_TTL}s)`);

    return NextResponse.json({
      success: true,
      data: result.rows,
    });
  } catch (error: unknown) {
    console.error("Error fetching districts: ", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 }
    );
  }
}

// ✅ Disable caching
export const dynamic = 'force-dynamic';