import { NextResponse } from "next/server";
import { pool } from "@/data/postgres";
import { cache, cacheKeys } from "@/data/redis";

const CACHE_TTL = 7200; // 2 hours - states list doesn't change often

export async function GET(){
  try{
    // Try cache first
    const cacheKey = cacheKeys.states();
    const cachedStates = await cache.get(cacheKey);
    
    if (cachedStates) {
      console.log('✅ Cache HIT for states list');
      return NextResponse.json({
        success: true,
        data: cachedStates,
        cached: true,
      });
    }
    
    console.log('❌ Cache MISS for states list');
    
    const result = await pool.query(`
      SELECT DISTINCT state_code, state_name
      FROM district_monthly_performance
      ORDER BY state_name
      `)

      // Cache the result
      await cache.set(cacheKey, result.rows, CACHE_TTL);
      console.log(`✅ Cached states list (TTL: ${CACHE_TTL}s)`);

      return NextResponse.json({
        success: true,
        data: result.rows,
      })
  }catch(err: unknown){
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    console.error("Error fetching states:", errorMessage);
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}