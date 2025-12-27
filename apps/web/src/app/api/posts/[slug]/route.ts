import { NextResponse } from 'next/server';
import { PostService } from '@/lib/services/post.service';
import { AnalyticsService } from '@/lib/services/analytics.service';
import { headers } from 'next/headers';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params;
        const post = await PostService.getPostBySlug(slug);

        if (!post) {
            return NextResponse.json(
                { error: 'Post not found' },
                { status: 404 }
            );
        }

        // Track page view
        const headersList = await headers();
        const ip = headersList.get('x-forwarded-for') || headersList.get('x-real-ip') || 'unknown';
        const userAgent = headersList.get('user-agent') || undefined;
        const referrer = headersList.get('referer') || undefined;

        await AnalyticsService.trackPageView(`/blog/${slug}`, ip, userAgent, referrer);

        // Increment view count on the post
        if (post._id) {
            await PostService.incrementViews(post._id);
        }

        // Check if user has liked this post
        let hasLiked = false;
        if (post._id) {
            hasLiked = await AnalyticsService.hasLiked(post._id, ip);
        }

        return NextResponse.json({ post, hasLiked });
    } catch (error) {
        console.error('Error fetching post:', error);
        return NextResponse.json(
            { error: 'Failed to fetch post' },
            { status: 500 }
        );
    }
}
