'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Star, GitFork, Filter } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { cn } from '@/lib/utils';

// Sample projects - will be fetched from DB/GitHub later
const projects = [
    {
        id: '1',
        title: 'Portfolio Website',
        description: 'A production-grade portfolio and personal website built with Next.js, MongoDB, and Redis. Features a blog system, admin panel, and real-time analytics.',
        tags: ['Next.js', 'MongoDB', 'Redis', 'TypeScript', 'Tailwind'],
        category: 'fullstack',
        stars: 42,
        forks: 12,
        image: null,
        liveUrl: '#',
        githubUrl: '#',
        featured: true,
    },
    {
        id: '2',
        title: 'Real-time Code Editor',
        description: 'An online code editor with real-time collaboration using WebSocket. Supports multiple languages with syntax highlighting.',
        tags: ['React', 'WebSocket', 'Monaco', 'Node.js'],
        category: 'fullstack',
        stars: 28,
        forks: 8,
        image: null,
        liveUrl: '#',
        githubUrl: '#',
        featured: true,
    },
    {
        id: '3',
        title: 'CLI Task Manager',
        description: 'A command-line task management tool built with Go. Features local storage, priority sorting, and due date reminders.',
        tags: ['Go', 'CLI', 'SQLite'],
        category: 'backend',
        stars: 15,
        forks: 3,
        image: null,
        githubUrl: '#',
        featured: false,
    },
    {
        id: '4',
        title: 'Weather Dashboard',
        description: 'A beautiful weather dashboard with location-based forecasts, animated backgrounds, and PWA support.',
        tags: ['React', 'PWA', 'API'],
        category: 'frontend',
        stars: 20,
        forks: 5,
        image: null,
        liveUrl: '#',
        githubUrl: '#',
        featured: false,
    },
];

const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
];

export function ProjectsContent() {
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredProjects = activeCategory === 'all'
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <div className="min-h-screen pt-24 pb-32 px-4">
            <div className="max-w-6xl mx-auto">
                <PageHeader
                    title="Projects"
                    description="A collection of things I've built, from side projects to production applications"
                />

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

                {/* Projects Grid */}
                <motion.div
                    layout
                    className="grid gap-6 md:grid-cols-2"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <motion.article
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ delay: index * 0.1 }}
                                className={cn(
                                    'group relative rounded-2xl bg-card border border-border overflow-hidden',
                                    'transition-all duration-300 hover:border-primary/30 hover:shadow-xl',
                                    project.featured && 'md:col-span-2'
                                )}
                            >
                                {/* Featured badge */}
                                {project.featured && (
                                    <div className="absolute top-4 right-4 z-10">
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                                            Featured
                                        </span>
                                    </div>
                                )}

                                {/* Image placeholder */}
                                <div className="h-48 bg-gradient-to-br from-primary/5 to-accent/5" />

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>

                                    <p className="text-muted-foreground mb-4 line-clamp-2">
                                        {project.description}
                                    </p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Footer */}
                                    <div className="flex items-center justify-between pt-4 border-t border-border">
                                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                            <span className="flex items-center gap-1">
                                                <Star className="w-4 h-4" />
                                                {project.stars}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <GitFork className="w-4 h-4" />
                                                {project.forks}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            {project.githubUrl && (
                                                <a
                                                    href={project.githubUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-2 rounded-lg hover:bg-muted transition-colors"
                                                    aria-label="View on GitHub"
                                                >
                                                    <Github className="w-5 h-5" />
                                                </a>
                                            )}
                                            {project.liveUrl && (
                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-2 rounded-lg hover:bg-muted transition-colors"
                                                    aria-label="View live site"
                                                >
                                                    <ExternalLink className="w-5 h-5" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}
