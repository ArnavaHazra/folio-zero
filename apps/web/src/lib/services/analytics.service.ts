import { getDb } from '@/lib/db/mongodb';
import { AnalyticsEvent, Like, COLLECTIONS } from '@/lib/db/schemas';
import { incrementCounter, getCounter } from '@/lib/db/redis';
import { ObjectId } from 'mongodb';
import { createHash } from 'crypto';

// Hash IP for privacy
function hashIp(ip: string): string {
    return createHash('sha256').update(ip).digest('hex').substring(0, 16);
}

export class AnalyticsService {
    // Track page view
    static async trackPageView(
        path: string,
        ip: string,
        userAgent?: string,
        referrer?: string
    ): Promise<void> {
        const db = await getDb();
        const ipHash = hashIp(ip);

        await db.collection<AnalyticsEvent>(COLLECTIONS.ANALYTICS).insertOne({
            type: 'pageview',
            path,
            ipHash,
            userAgent,
            referrer,
            createdAt: new Date(),
            updatedAt: new Date(),
        } as AnalyticsEvent);

        // Increment Redis counter for real-time stats
        await incrementCounter(`pageviews:${new Date().toISOString().split('T')[0]}`);
        await incrementCounter(`pageviews:total`);
    }

    // Track unique visitor
    static async trackVisitor(ip: string): Promise<boolean> {
        const db = await getDb();
        const ipHash = hashIp(ip);
        const today = new Date().toISOString().split('T')[0];

        // Check if already visited today
        const existing = await db.collection<AnalyticsEvent>(COLLECTIONS.ANALYTICS).findOne({
            type: 'visit',
            ipHash,
            createdAt: {
                $gte: new Date(today),
                $lt: new Date(new Date(today).getTime() + 86400000),
            },
        });

        if (existing) return false;

        await db.collection<AnalyticsEvent>(COLLECTIONS.ANALYTICS).insertOne({
            type: 'visit',
            path: '/',
            ipHash,
            createdAt: new Date(),
            updatedAt: new Date(),
        } as AnalyticsEvent);

        await incrementCounter(`visitors:${today}`);
        await incrementCounter(`visitors:total`);

        return true;
    }

    // Track like (IP-based, one per post per IP)
    static async trackLike(postId: ObjectId, ip: string): Promise<boolean> {
        const db = await getDb();
        const ipHash = hashIp(ip);

        // Check if already liked
        const existing = await db.collection<Like>(COLLECTIONS.LIKES).findOne({
            postId,
            ipHash,
        });

        if (existing) return false;

        await db.collection<Like>(COLLECTIONS.LIKES).insertOne({
            postId,
            ipHash,
            createdAt: new Date(),
            updatedAt: new Date(),
        } as Like);

        await incrementCounter(`likes:total`);

        return true;
    }

    // Check if IP has liked a post
    static async hasLiked(postId: ObjectId, ip: string): Promise<boolean> {
        const db = await getDb();
        const ipHash = hashIp(ip);

        const existing = await db.collection<Like>(COLLECTIONS.LIKES).findOne({
            postId,
            ipHash,
        });

        return !!existing;
    }

    // Get live user count (approximate)
    static async getLiveUserCount(): Promise<number> {
        // Count unique visitors in last 5 minutes
        const db = await getDb();
        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

        const result = await db.collection<AnalyticsEvent>(COLLECTIONS.ANALYTICS).distinct('ipHash', {
            createdAt: { $gte: fiveMinutesAgo },
        });

        return result.length;
    }

    // Get stats for dashboard
    static async getStats(): Promise<{
        totalVisitors: number;
        totalPageViews: number;
        totalLikes: number;
        todayVisitors: number;
        liveUsers: number;
    }> {
        const today = new Date().toISOString().split('T')[0];

        const [totalVisitors, totalPageViews, totalLikes, todayVisitors, liveUsers] = await Promise.all([
            getCounter('visitors:total'),
            getCounter('pageviews:total'),
            getCounter('likes:total'),
            getCounter(`visitors:${today}`),
            this.getLiveUserCount(),
        ]);

        return {
            totalVisitors,
            totalPageViews,
            totalLikes,
            todayVisitors,
            liveUsers,
        };
    }

    // Get page view stats for a specific post
    static async getPostStats(postId: ObjectId): Promise<{ views: number; likes: number }> {
        const db = await getDb();

        const [viewCount, likeCount] = await Promise.all([
            db.collection<AnalyticsEvent>(COLLECTIONS.ANALYTICS).countDocuments({
                type: 'pageview',
                postId,
            }),
            db.collection<Like>(COLLECTIONS.LIKES).countDocuments({ postId }),
        ]);

        return { views: viewCount, likes: likeCount };
    }
}
