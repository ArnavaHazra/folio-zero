import type { Metadata } from 'next';
import { AboutContent } from '@/components/pages/AboutContent';

export const metadata: Metadata = {
    title: 'About',
    description: 'Learn more about me, my journey, and what drives me as a developer.',
};

export default function AboutPage() {
    return <AboutContent />;
}
