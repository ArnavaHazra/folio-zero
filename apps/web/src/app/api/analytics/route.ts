import { NextResponse } from 'next/server';
import { AnalyticsService } from '@/lib/services/analytics.service';
import { headers } from 'next/headers';

export async function GET() {
    try {
        const stats = await AnalyticsService.getStats();
        return NextResponse.json(stats);
    } catch (error) {
        console.error('Error fetching analytics:', error);
        return NextResponse.json(
            { error: 'Failed to fetch analytics' },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const headersList = await headers();
        const ip = headersList.get('x-forwarded-for') || headersList.get('x-real-ip') || 'unknown';
        const userAgent = headersList.get('user-agent') || undefined;
        const referrer = headersList.get('referer') || undefined;

        const body = await request.json();
        const { path } = body;

        // Track page view
        await AnalyticsService.trackPageView(path || '/', ip, userAgent, referrer);

        // Track unique visitor
        await AnalyticsService.trackVisitor(ip);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error tracking analytics:', error);
        return NextResponse.json(
            { error: 'Failed to track analytics' },
            { status: 500 }
        );
    }
}
