import { getDb } from '@/lib/db/mongodb';
import { Post, COLLECTIONS } from '@/lib/db/schemas';
import { ObjectId } from 'mongodb';
import { getCached, setCache, invalidateCache } from '@/lib/db/redis';

const CACHE_TTL = 300; // 5 minutes

export class PostService {
    // Get all published posts
    static async getPublishedPosts(limit = 20, skip = 0): Promise<Post[]> {
        const cacheKey = `posts:published:${limit}:${skip}`;

        // Try cache first
        const cached = await getCached<Post[]>(cacheKey);
        if (cached) return cached;

        const db = await getDb();
        const posts = await db
            .collection<Post>(COLLECTIONS.POSTS)
            .find({ status: 'published' })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .toArray();

        // Cache the result
        await setCache(cacheKey, posts, CACHE_TTL);

        return posts;
    }

    // Get single post by slug
    static async getPostBySlug(slug: string): Promise<Post | null> {
        const cacheKey = `post:${slug}`;

        const cached = await getCached<Post>(cacheKey);
        if (cached) return cached;

        const db = await getDb();
        const post = await db
            .collection<Post>(COLLECTIONS.POSTS)
            .findOne({ slug, status: 'published' });

        if (post) {
            await setCache(cacheKey, post, CACHE_TTL);
        }

        return post;
    }

    // Get posts by tag
    static async getPostsByTag(tag: string, limit = 20): Promise<Post[]> {
        const db = await getDb();
        return db
            .collection<Post>(COLLECTIONS.POSTS)
            .find({ tags: tag, status: 'published' })
            .sort({ createdAt: -1 })
            .limit(limit)
            .toArray();
    }

    // Get posts by category
    static async getPostsByCategory(category: Post['category'], limit = 20): Promise<Post[]> {
        const db = await getDb();
        return db
            .collection<Post>(COLLECTIONS.POSTS)
            .find({ category, status: 'published' })
            .sort({ createdAt: -1 })
            .limit(limit)
            .toArray();
    }

    // Search posts
    static async searchPosts(query: string, limit = 20): Promise<Post[]> {
        const db = await getDb();
        return db
            .collection<Post>(COLLECTIONS.POSTS)
            .find({
                status: 'published',
                $or: [
                    { title: { $regex: query, $options: 'i' } },
                    { excerpt: { $regex: query, $options: 'i' } },
                    { tags: { $regex: query, $options: 'i' } },
                ],
            })
            .sort({ createdAt: -1 })
            .limit(limit)
            .toArray();
    }

    // Increment view count
    static async incrementViews(postId: ObjectId): Promise<void> {
        const db = await getDb();
        await db
            .collection<Post>(COLLECTIONS.POSTS)
            .updateOne({ _id: postId }, { $inc: { views: 1 } });
    }

    // Increment likes
    static async incrementLikes(postId: ObjectId): Promise<void> {
        const db = await getDb();
        await db
            .collection<Post>(COLLECTIONS.POSTS)
            .updateOne({ _id: postId }, { $inc: { likes: 1 } });

        // Invalidate cache
        await invalidateCache('posts:*');
    }

    // === Admin methods ===

    // Get all posts (including drafts) - Admin only
    static async getAllPosts(): Promise<Post[]> {
        const db = await getDb();
        return db
            .collection<Post>(COLLECTIONS.POSTS)
            .find({})
            .sort({ createdAt: -1 })
            .toArray();
    }

    // Create post
    static async createPost(post: Omit<Post, '_id' | 'createdAt' | 'updatedAt' | 'likes' | 'views'>): Promise<ObjectId> {
        const db = await getDb();
        const result = await db.collection<Post>(COLLECTIONS.POSTS).insertOne({
            ...post,
            likes: 0,
            views: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
        } as Post);

        await invalidateCache('posts:*');
        return result.insertedId;
    }

    // Update post
    static async updatePost(id: ObjectId, update: Partial<Post>): Promise<boolean> {
        const db = await getDb();
        const result = await db.collection<Post>(COLLECTIONS.POSTS).updateOne(
            { _id: id },
            { $set: { ...update, updatedAt: new Date() } }
        );

        await invalidateCache('posts:*');
        await invalidateCache(`post:*`);

        return result.modifiedCount > 0;
    }

    // Delete post
    static async deletePost(id: ObjectId): Promise<boolean> {
        const db = await getDb();
        const result = await db.collection<Post>(COLLECTIONS.POSTS).deleteOne({ _id: id });

        await invalidateCache('posts:*');

        return result.deletedCount > 0;
    }
}
