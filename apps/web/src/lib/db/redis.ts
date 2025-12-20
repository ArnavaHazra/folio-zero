import { createClient, RedisClientType } from 'redis';

let client: RedisClientType | null = null;

export async function getRedisClient(): Promise<RedisClientType> {
    if (!process.env.REDIS_URL) {
        throw new Error('Please add your Redis URL to .env.local');
    }

    if (!client) {
        client = createClient({
            url: process.env.REDIS_URL,
        });

        client.on('error', (err) => {
            console.error('Redis Client Error', err);
        });

        await client.connect();
    }

    return client;
}

// Cache helpers - with fallback when Redis is not available
export async function getCached<T>(key: string): Promise<T | null> {
    try {
        if (!process.env.REDIS_URL) return null;
        const redis = await getRedisClient();
        const data = await redis.get(key);
        return data ? JSON.parse(data) : null;
    } catch {
        return null;
    }
}

export async function setCache(key: string, value: unknown, ttlSeconds = 3600): Promise<void> {
    try {
        if (!process.env.REDIS_URL) return;
        const redis = await getRedisClient();
        await redis.setEx(key, ttlSeconds, JSON.stringify(value));
    } catch {
        // Fail silently - caching is optional
    }
}

export async function invalidateCache(pattern: string): Promise<void> {
    try {
        if (!process.env.REDIS_URL) return;
        const redis = await getRedisClient();
        const keys = await redis.keys(pattern);
        if (keys.length > 0) {
            await redis.del(keys);
        }
    } catch {
        // Fail silently
    }
}

// Counter helpers for analytics
export async function incrementCounter(key: string): Promise<number> {
    try {
        if (!process.env.REDIS_URL) return 0;
        const redis = await getRedisClient();
        return redis.incr(key);
    } catch {
        return 0;
    }
}

export async function getCounter(key: string): Promise<number> {
    try {
        if (!process.env.REDIS_URL) return 0;
        const redis = await getRedisClient();
        const value = await redis.get(key);
        return value ? parseInt(value, 10) : 0;
    } catch {
        return 0;
    }
}
