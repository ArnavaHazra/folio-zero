import { Hero } from '@/components/sections/Hero';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { SkillsPreview } from '@/components/sections/SkillsPreview';
import { ProjectsPreview } from '@/components/sections/ProjectsPreview';
import { BlogPreview } from '@/components/sections/BlogPreview';
import { StatsPreview } from '@/components/sections/StatsPreview';
import { DashboardGrid } from '@/components/ui/DashboardCard';

export default function HomePage() {
    return (
        <>
            {/* Hero Section */}
            <Hero />

            {/* Dashboard Grid */}
            <section className="px-4 py-16 max-w-7xl mx-auto">
                <DashboardGrid>
                    <AboutPreview />
                    <SkillsPreview />
                    <StatsPreview />
                    <ProjectsPreview />
                    <BlogPreview />
                </DashboardGrid>
            </section>

            {/* Spacer for floating dock */}
            <div className="h-24" />
        </>
    );
}
