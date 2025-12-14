import type { Metadata } from 'next';
import { BlogContent } from '@/components/pages/BlogContent';

export const metadata: Metadata = {
    title: 'Blog',
    description: 'Thoughts, tutorials, and insights on web development and technology.',
};

export default function BlogPage() {
    return <BlogContent />;
}
