'use client';

import { motion } from 'framer-motion';
import { MapPin, Calendar, Briefcase, GraduationCap, Music, Code2 } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';

const timeline = [
    {
        year: '2024',
        title: 'Full-Stack Developer',
        description: 'Building production applications and exploring new technologies',
        icon: Code2,
    },
    {
        year: '2023',
        title: 'Started Learning Web Dev',
        description: 'Dove deep into JavaScript, React, and modern web frameworks',
        icon: GraduationCap,
    },
    {
        year: '2022',
        title: 'First Programming Steps',
        description: 'Began coding journey with Python and basic algorithms',
        icon: Briefcase,
    },
];

const interests = [
    { name: 'Coding', icon: Code2 },
    { name: 'Music & Guitar', icon: Music },
];

export function AboutContent() {
    return (
        <div className="min-h-screen pt-24 pb-32 px-4">
            <div className="max-w-4xl mx-auto">
                <PageHeader
                    title="About Me"
                    description="The story behind the code"
                />

                {/* Profile Section */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-16"
                >
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        {/* Avatar */}
                        <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-border shrink-0">
                            <span className="text-5xl font-bold text-primary">A</span>
                        </div>

                        {/* Bio */}
                        <div className="flex-1">
                            <h2 className="text-3xl font-bold mb-2">Arnava</h2>
                            <p className="text-muted-foreground mb-4">Full-Stack Developer</p>

                            <p className="text-lg leading-relaxed mb-6">
                                I&apos;m a passionate developer who loves building things that live on the internet.
                                My journey into programming started with curiosity and has evolved into a deep
                                passion for creating elegant solutions to complex problems.
                            </p>

                            <p className="text-lg leading-relaxed mb-6">
                                When I&apos;m not coding, you&apos;ll find me exploring new technologies,
                                playing guitar, or diving into the latest tech trends. I believe in
                                continuous learning and pushing boundaries.
                            </p>

                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    Earth, Milky Way
                                </span>
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    Available for opportunities
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* Timeline Section */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mb-16"
                >
                    <h3 className="text-2xl font-bold mb-8">My Journey</h3>

                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

                        <div className="space-y-8">
                            {timeline.map((item, index) => (
                                <motion.div
                                    key={item.year}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + index * 0.1 }}
                                    className="relative flex gap-6 items-start"
                                >
                                    {/* Icon */}
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 z-10">
                                        <item.icon className="w-5 h-5 text-primary" />
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 pt-1">
                                        <span className="text-sm text-primary font-medium">{item.year}</span>
                                        <h4 className="text-lg font-semibold mt-1">{item.title}</h4>
                                        <p className="text-muted-foreground mt-1">{item.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.section>

                {/* Interests */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <h3 className="text-2xl font-bold mb-8">Beyond Code</h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {interests.map((interest, index) => (
                            <motion.div
                                key={interest.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.6 + index * 0.1 }}
                                className="p-6 rounded-xl bg-card border border-border text-center hover:border-primary/30 transition-colors"
                            >
                                <interest.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                                <span className="font-medium">{interest.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            </div>
        </div>
    );
}
