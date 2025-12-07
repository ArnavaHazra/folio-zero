'use client';

import { motion } from 'framer-motion';
import { DashboardCard } from '@/components/ui/DashboardCard';

const skills = [
    { name: 'TypeScript', level: 90 },
    { name: 'React/Next.js', level: 88 },
    { name: 'Node.js', level: 85 },
    { name: 'MongoDB', level: 80 },
    { name: 'Python', level: 75 },
];

const techStack = [
    'Next.js', 'React', 'TypeScript', 'Node.js', 'MongoDB',
    'Redis', 'Tailwind', 'Git', 'Docker', 'AWS'
];

export function SkillsPreview() {
    return (
        <DashboardCard title="Skills & Tech" delay={0.2}>
            {/* Skill bars */}
            <div className="space-y-3 mb-4">
                {skills.slice(0, 3).map((skill) => (
                    <div key={skill.name}>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="font-medium">{skill.name}</span>
                            <span className="text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.2 }}
                                className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                            />
                        </div>
                    </div>
                ))}
            </div>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2">
                {techStack.slice(0, 6).map((tech) => (
                    <span
                        key={tech}
                        className="px-2 py-1 text-xs rounded-md bg-muted/50 text-muted-foreground"
                    >
                        {tech}
                    </span>
                ))}
                <span className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary">
                    +{techStack.length - 6} more
                </span>
            </div>
        </DashboardCard>
    );
}
