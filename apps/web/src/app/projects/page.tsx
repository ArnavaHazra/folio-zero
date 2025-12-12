import type { Metadata } from 'next';
import { ProjectsContent } from '@/components/pages/ProjectsContent';

export const metadata: Metadata = {
    title: 'Projects',
    description: 'Explore my portfolio of projects, from web applications to open source contributions.',
};

export default function ProjectsPage() {
    return <ProjectsContent />;
}
