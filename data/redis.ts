import Redis from 'ioredis';

// Create Redis client
// In development, you can use local Redis or Upstash Redis (free tier)
const redis = process.env.REDIS_URL 
  ? new Redis(process.env.REDIS_URL)
  : new Redis({
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379'),
      password: process.env.REDIS_PASSWORD,
      // Retry strategy
      retryStrategy: (times: number) => {
        const delay = Math.min(times * 50, 2000);
        return delay;
      },
      // Graceful error handling
      lazyConnect: true,
      maxRetriesPerRequest: 3,
    });

// Handle connection events
redis.on('connect', () => {
  console.log('✅ Redis connected successfully');
});

redis.on('error', (err) => {
  console.error('❌ Redis connection error:', err.message);
});

redis.on('ready', () => {
  console.log('✅ Redis is ready to accept commands');
});

// Connect to Redis
redis.connect().catch((err) => {
  console.error('❌ Failed to connect to Redis:', err.message);
  console.log('⚠️  Application will continue without caching');
});

// Cache key generators
export const cacheKeys = {
  dashboardData: (districtCode: string, finYear: string) => 
    `dashboard:${districtCode}:${finYear}`,
  
  states: () => 
    `states:all`,
  
  districts: (stateCode: string) => 
    `districts:${stateCode}`,
  
  compareData: (district1: string, district2: string, finYear: string) =>
    `compare:${district1}:${district2}:${finYear}`,
};

// Helper functions
export const cache = {
  /**
   * Get cached data
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const data = await redis.get(key);
      if (!data) return null;
      return JSON.parse(data) as T;
    } catch (error) {
      console.error('Redis GET error:', error);
      return null;
    }
  },

  /**
   * Set cached data with TTL
   * @param key Cache key
   * @param data Data to cache
   * @param ttl Time to live in seconds (default: 1 hour)
   */
  async set(key: string, data: any, ttl: number = 3600): Promise<boolean> {
    try {
      await redis.setex(key, ttl, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Redis SET error:', error);
      return false;
    }
  },

  /**
   * Delete cached data
   */
  async delete(key: string): Promise<boolean> {
    try {
      await redis.del(key);
      return true;
    } catch (error) {
      console.error('Redis DELETE error:', error);
      return false;
    }
  },

  /**
   * Check if Redis is available
   */
  async isAvailable(): Promise<boolean> {
    try {
      await redis.ping();
      return true;
    } catch (error) {
      return false;
    }
  },

  /**
   * Get multiple keys
   */
  async getMany<T>(keys: string[]): Promise<(T | null)[]> {
    try {
      const values = await redis.mget(...keys);
      return values.map(v => v ? JSON.parse(v) as T : null);
    } catch (error) {
      console.error('Redis MGET error:', error);
      return keys.map(() => null);
    }
  },

  /**
   * Invalidate cache by pattern
   */
  async invalidatePattern(pattern: string): Promise<number> {
    try {
      const keys = await redis.keys(pattern);
      if (keys.length === 0) return 0;
      return await redis.del(...keys);
    } catch (error) {
      console.error('Redis pattern invalidation error:', error);
      return 0;
    }
  },
};

export default redis;
