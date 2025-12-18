import { ObjectId } from 'mongodb';

// Base interface for all documents
interface BaseDocument {
    _id?: ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

// Blog Post
export interface Post extends BaseDocument {
    title: string;
    slug: string;
    excerpt: string;
    content: string; // Markdown content
    tags: string[];
    category: 'tutorial' | 'personal' | 'tip' | 'project';
    status: 'draft' | 'published' | 'private';
    readTime: number;
    likes: number;
    views: number;
    featuredImage?: string;
    isLong: boolean; // true for long-form articles, false for quick posts
}

// Project
export interface Project extends BaseDocument {
    title: string;
    slug: string;
    description: string;
    content?: string; // Optional detailed markdown content
    tags: string[];
    category: 'fullstack' | 'frontend' | 'backend' | 'other';
    image?: string;
    liveUrl?: string;
    githubUrl?: string;
    stars: number;
    forks: number;
    featured: boolean;
    order: number; // For custom ordering
}

// Comment on posts
export interface Comment extends BaseDocument {
    postId: ObjectId;
    authorName: string;
    authorEmail: string;
    content: string;
    isApproved: boolean;
    ipHash: string; // Hashed IP for spam prevention
}

// Like tracking (IP-based)
export interface Like extends BaseDocument {
    postId: ObjectId;
    ipHash: string;
}

// Analytics event
export interface AnalyticsEvent extends BaseDocument {
    type: 'pageview' | 'visit' | 'like' | 'comment';
    path: string;
    postId?: ObjectId;
    ipHash: string;
    userAgent?: string;
    referrer?: string;
}

// Admin user
export interface AdminUser extends BaseDocument {
    email: string;
    passwordHash: string;
    displayName: string;
    bio?: string;
    avatar?: string;
    location?: string;
    website?: string;
    socialLinks: {
        github?: string;
        linkedin?: string;
        twitter?: string;
    };
    status: 'online' | 'offline' | 'away';
    lastSeen: Date;
    preferences: {
        theme: 'earth' | 'ocean' | 'navy';
        darkMode: boolean;
    };
}

// Site settings
export interface SiteSettings extends BaseDocument {
    siteName: string;
    siteDescription: string;
    ownerName: string;
    ownerEmail: string;
    resumeUrl?: string;
    skills: {
        name: string;
        level: number;
        category: string;
    }[];
    techStack: string[];
}

// Collection names as constants
export const COLLECTIONS = {
    POSTS: 'posts',
    PROJECTS: 'projects',
    COMMENTS: 'comments',
    LIKES: 'likes',
    ANALYTICS: 'analytics',
    USERS: 'users',
    SETTINGS: 'settings',
} as const;
