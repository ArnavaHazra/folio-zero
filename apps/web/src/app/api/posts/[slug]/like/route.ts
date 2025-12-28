import { NextResponse } from 'next/server';
import { PostService } from '@/lib/services/post.service';
import { AnalyticsService } from '@/lib/services/analytics.service';
import { headers } from 'next/headers';

export async function POST(
    request: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params;
        const post = await PostService.getPostBySlug(slug);

        if (!post || !post._id) {
            return NextResponse.json(
                { error: 'Post not found' },
                { status: 404 }
            );
        }

        const headersList = await headers();
        const ip = headersList.get('x-forwarded-for') || headersList.get('x-real-ip') || 'unknown';

        // Track like (returns false if already liked)
        const liked = await AnalyticsService.trackLike(post._id, ip);

        if (liked) {
            // Increment like count on the post
            await PostService.incrementLikes(post._id);
        }

        return NextResponse.json({
            success: true,
            alreadyLiked: !liked,
            message: liked ? 'Post liked!' : 'You already liked this post'
        });
    } catch (error) {
        console.error('Error liking post:', error);
        return NextResponse.json(
            { error: 'Failed to like post' },
            { status: 500 }
        );
    }
}
