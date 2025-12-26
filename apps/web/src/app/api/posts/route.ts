import { NextResponse } from 'next/server';
import { PostService } from '@/lib/services/post.service';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const limit = parseInt(searchParams.get('limit') || '20');
        const skip = parseInt(searchParams.get('skip') || '0');
        const category = searchParams.get('category');
        const tag = searchParams.get('tag');
        const search = searchParams.get('search');

        let posts;

        if (search) {
            posts = await PostService.searchPosts(search, limit);
        } else if (tag) {
            posts = await PostService.getPostsByTag(tag, limit);
        } else if (category) {
            posts = await PostService.getPostsByCategory(category as 'tutorial' | 'personal' | 'tip' | 'project', limit);
        } else {
            posts = await PostService.getPublishedPosts(limit, skip);
        }

        return NextResponse.json({ posts, count: posts.length });
    } catch (error) {
        console.error('Error fetching posts:', error);
        return NextResponse.json(
            { error: 'Failed to fetch posts' },
            { status: 500 }
        );
    }
}
