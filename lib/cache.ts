// Simple in-memory cache for API responses
// For production, consider Redis or similar, but this works great for hackathon demos

interface CachedResponse<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

class ResponseCache {
  private cache: Map<string, CachedResponse<any>>;
  private defaultTTL: number; // Time to live in milliseconds

  constructor(ttlMinutes: number = 60) {
    this.cache = new Map();
    this.defaultTTL = ttlMinutes * 60 * 1000; // Convert to milliseconds
  }

  /**
   * Generate cache key from request payload
   */
  private generateKey(payload: any): string {
    // Sort keys for consistent hashing
    const sortedPayload = JSON.stringify(payload, Object.keys(payload).sort());
    
    // Simple hash function - for production, consider crypto.createHash
    let hash = 0;
    for (let i = 0; i < sortedPayload.length; i++) {
      const char = sortedPayload.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    
    return `cache_${Math.abs(hash)}`;
  }

  /**
   * Get cached response if it exists and hasn't expired
   */
  get<T>(payload: any): T | null {
    const key = this.generateKey(payload);
    const cached = this.cache.get(key);

    if (!cached) {
      return null;
    }

    // Check if expired
    if (Date.now() > cached.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    console.log(`Cache HIT for key: ${key}`);
    return cached.data as T;
  }

  /**
   * Set cache entry
   */
  set<T>(payload: any, data: T, ttlMinutes?: number): void {
    const key = this.generateKey(payload);
    const ttl = ttlMinutes ? ttlMinutes * 60 * 1000 : this.defaultTTL;
    
    const cached: CachedResponse<T> = {
      data,
      timestamp: Date.now(),
      expiresAt: Date.now() + ttl,
    };

    this.cache.set(key, cached);
    console.log(`Cache SET for key: ${key}, expires in ${ttl / 1000 / 60} minutes`);
  }

  /**
   * Clear a specific cache entry
   */
  delete(payload: any): boolean {
    const key = this.generateKey(payload);
    return this.cache.delete(key);
  }

  /**
   * Clear all cache entries
   */
  clear(): void {
    this.cache.clear();
    console.log("Cache cleared");
  }

  /**
   * Remove expired entries (good to run periodically)
   */
  cleanup(): number {
    let removed = 0;
    const now = Date.now();

    for (const [key, cached] of this.cache.entries()) {
      if (now > cached.expiresAt) {
        this.cache.delete(key);
        removed++;
      }
    }

    if (removed > 0) {
      console.log(`Cache cleanup: removed ${removed} expired entries`);
    }

    return removed;
  }

  /**
   * Get cache statistics
   */
  getStats(): {
    totalEntries: number;
    expiredEntries: number;
    activeEntries: number;
  } {
    const now = Date.now();
    let expired = 0;

    for (const cached of this.cache.values()) {
      if (now > cached.expiresAt) {
        expired++;
      }
    }

    return {
      totalEntries: this.cache.size,
      expiredEntries: expired,
      activeEntries: this.cache.size - expired,
    };
  }
}

// Create singleton instances for different cache types
export const roadmapCache = new ResponseCache(60); // 1 hour TTL
export const comparisonCache = new ResponseCache(60); // 1 hour TTL

// Run cleanup every 10 minutes to prevent memory bloat
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    roadmapCache.cleanup();
    comparisonCache.cleanup();
  }, 10 * 60 * 1000);
}

export default ResponseCache;

