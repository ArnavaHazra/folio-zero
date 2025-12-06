'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Heart, MessageCircle, Eye, ArrowRight } from 'lucide-react';
import { DashboardCard } from '@/components/ui/DashboardCard';

// Sample blog posts - will be dynamic from DB later
const recentPosts = [
    {
        id: '1',
        title: 'Building a Production-Ready Portfolio',
        excerpt: 'How I designed and built this portfolio site with Next.js',
        date: '2025-01-30',
        likes: 24,
        comments: 8,
        views: 156,
    },
    {
        id: '2',
        title: 'My Development Setup in 2025',
        excerpt: 'Tools, extensions, and configurations I use daily',
        date: '2025-01-25',
        likes: 42,
        comments: 15,
        views: 283,
    },
];

export function BlogPreview() {
    return (
        <DashboardCard title="Recent Posts" delay={0.4}>
            <div className="space-y-4">
                {recentPosts.map((post, index) => (
                    <motion.article
                        key={post.id}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * index }}
                        className="group"
                    >
                        <Link href={`/blog/${post.id}`}>
                            <h4 className="font-medium mb-1 group-hover:text-primary transition-colors line-clamp-1">
                                {post.title}
                            </h4>
                            <p className="text-sm text-muted-foreground line-clamp-1 mb-2">
                                {post.excerpt}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <Heart className="w-3 h-3" />
                                    {post.likes}
                                </span>
                                <span className="flex items-center gap-1">
                                    <MessageCircle className="w-3 h-3" />
                                    {post.comments}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Eye className="w-3 h-3" />
                                    {post.views}
                                </span>
                            </div>
                        </Link>
                    </motion.article>
                ))}
            </div>

            <Link
                href="/blog"
                className="mt-4 flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
            >
                Read all posts
                <ArrowRight className="w-4 h-4" />
            </Link>
        </DashboardCard>
    );
}
