'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ExternalLink, Github, Star, GitFork } from 'lucide-react';
import { DashboardCard } from '@/components/ui/DashboardCard';

// Sample projects - will be dynamic from DB later
const featuredProjects = [
    {
        id: '1',
        title: 'Project Alpha',
        description: 'A full-stack application built with Next.js and MongoDB',
        tags: ['Next.js', 'MongoDB', 'TypeScript'],
        stars: 42,
        forks: 12,
        href: '/projects/alpha',
    },
    {
        id: '2',
        title: 'Code Editor',
        description: 'Online code editor with real-time collaboration',
        tags: ['React', 'WebSocket', 'Monaco'],
        stars: 28,
        forks: 8,
        href: '/projects/editor',
    },
];

export function ProjectsPreview() {
    return (
        <DashboardCard title="Featured Projects" className="lg:col-span-2" delay={0.3}>
            <div className="grid gap-4 sm:grid-cols-2">
                {featuredProjects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * index }}
                        className="group p-4 rounded-xl bg-muted/30 border border-border/50 
                       hover:bg-muted/50 hover:border-primary/30 transition-all duration-300"
                    >
                        <div className="flex items-start justify-between mb-2">
                            <h4 className="font-semibold group-hover:text-primary transition-colors">
                                {project.title}
                            </h4>
                            <div className="flex items-center gap-2">
                                <a
                                    href="#"
                                    className="p-1.5 rounded-md hover:bg-muted transition-colors"
                                    aria-label="View on GitHub"
                                >
                                    <Github className="w-4 h-4" />
                                </a>
                                <a
                                    href={project.href}
                                    className="p-1.5 rounded-md hover:bg-muted transition-colors"
                                    aria-label="View project"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                            </div>
                        </div>

                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                            {project.description}
                        </p>

                        <div className="flex items-center justify-between">
                            <div className="flex flex-wrap gap-1">
                                {project.tags.slice(0, 2).map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-2 py-0.5 text-xs rounded-md bg-primary/10 text-primary"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <Star className="w-3 h-3" />
                                    {project.stars}
                                </span>
                                <span className="flex items-center gap-1">
                                    <GitFork className="w-3 h-3" />
                                    {project.forks}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <Link
                href="/projects"
                className="mt-4 flex items-center justify-center gap-2 py-2 text-sm text-primary hover:text-primary/80 transition-colors"
            >
                View all projects
                <ExternalLink className="w-4 h-4" />
            </Link>
        </DashboardCard>
    );
}
