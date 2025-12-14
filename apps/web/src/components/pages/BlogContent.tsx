'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Search, Heart, MessageCircle, Eye, Clock, Tag, Filter } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { cn } from '@/lib/utils';

// Sample posts - will be fetched from DB later
const posts = [
    {
        id: '1',
        title: 'Building a Production-Ready Portfolio with Next.js',
        excerpt: 'A deep dive into creating a modern, performant portfolio website using Next.js 14, MongoDB, and Redis.',
        content: '',
        tags: ['Next.js', 'React', 'Tutorial'],
        category: 'tutorial',
        date: '2025-01-30',
        readTime: 8,
        likes: 42,
        comments: 15,
        views: 283,
        isLong: true,
    },
    {
        id: '2',
        title: 'My Development Setup in 2025',
        excerpt: 'The tools, extensions, and configurations I use daily for maximum productivity.',
        content: '',
        tags: ['Productivity', 'Tools'],
        category: 'personal',
        date: '2025-01-25',
        readTime: 5,
        likes: 38,
        comments: 8,
        views: 195,
        isLong: true,
    },
    {
        id: '3',
        title: 'Quick tip: Better TypeScript imports',
        excerpt: 'Use path aliases in your tsconfig to make imports cleaner and more maintainable.',
        content: '',
        tags: ['TypeScript', 'Quick Tip'],
        category: 'tip',
        date: '2025-01-22',
        readTime: 2,
        likes: 24,
        comments: 3,
        views: 156,
        isLong: false,
    },
    {
        id: '4',
        title: 'Started learning Rust today 🦀',
        excerpt: 'Memory safety without garbage collection? Sign me up!',
        content: '',
        tags: ['Rust', 'Learning'],
        category: 'personal',
        date: '2025-01-20',
        readTime: 1,
        likes: 18,
        comments: 5,
        views: 89,
        isLong: false,
    },
];

const categories = [
    { id: 'all', label: 'All Posts' },
    { id: 'tutorial', label: 'Tutorials' },
    { id: 'personal', label: 'Personal' },
    { id: 'tip', label: 'Quick Tips' },
];

export function BlogContent() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredPosts = posts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen pt-24 pb-32 px-4">
            <div className="max-w-4xl mx-auto">
                <PageHeader
                    title="Blog"
                    description="Thoughts, tutorials, and random musings on tech and life"
                />

                {/* Search */}
                <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search posts..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full h-12 pl-12 pr-4 rounded-xl bg-muted/50 border border-border 
                       focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent
                       placeholder:text-muted-foreground transition-all"
                    />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-2 mb-8">
                    <Filter className="w-4 h-4 text-muted-foreground mr-2" />
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={cn(
                                'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                                activeCategory === category.id
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                            )}
                        >
                            {category.label}
                        </button>
                    ))}
                </div>

                {/* Posts Feed */}
                <div className="space-y-4">
                    {filteredPosts.map((post, index) => (
                        <motion.article
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={cn(
                                'group rounded-xl border border-border bg-card overflow-hidden',
                                'transition-all duration-300 hover:border-primary/30 hover:shadow-lg',
                                post.isLong ? 'p-6' : 'p-4'
                            )}
                        >
                            <Link href={`/blog/${post.id}`}>
                                {/* Header */}
                                <div className="flex items-start justify-between gap-4 mb-3">
                                    <h2 className={cn(
                                        'font-semibold group-hover:text-primary transition-colors',
                                        post.isLong ? 'text-xl' : 'text-lg'
                                    )}>
                                        {post.title}
                                    </h2>
                                    {!post.isLong && (
                                        <span className="shrink-0 px-2 py-0.5 text-xs rounded-full bg-accent/10 text-accent">
                                            Quick
                                        </span>
                                    )}
                                </div>

                                {/* Excerpt */}
                                <p className="text-muted-foreground mb-4 line-clamp-2">
                                    {post.excerpt}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {post.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="flex items-center gap-1 px-2 py-0.5 text-xs rounded-md bg-muted text-muted-foreground"
                                        >
                                            <Tag className="w-3 h-3" />
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Footer */}
                                <div className="flex items-center justify-between pt-4 border-t border-border text-sm text-muted-foreground">
                                    <div className="flex items-center gap-4">
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            {post.readTime} min read
                                        </span>
                                        <span>{new Date(post.date).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                        })}</span>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <span className="flex items-center gap-1">
                                            <Heart className="w-4 h-4" />
                                            {post.likes}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <MessageCircle className="w-4 h-4" />
                                            {post.comments}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Eye className="w-4 h-4" />
                                            {post.views}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </div>

                {/* Empty State */}
                {filteredPosts.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">No posts found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
