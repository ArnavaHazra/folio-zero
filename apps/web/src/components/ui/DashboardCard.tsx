'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface DashboardCardProps {
    title: string;
    children: ReactNode;
    className?: string;
    delay?: number;
    href?: string;
}

export function DashboardCard({
    title,
    children,
    className = '',
    delay = 0,
}: DashboardCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className={cn(
                'group relative rounded-2xl bg-card border border-border p-6',
                'transition-all duration-300',
                'hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5',
                className
            )}
        >
            {/* Glow effect on hover */}
            <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                style={{
                    background:
                        'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--color-primary)10, transparent 40%)',
                }}
            />

            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                    {title}
                </h3>
            </div>

            {/* Content */}
            <div>{children}</div>
        </motion.div>
    );
}

interface DashboardGridProps {
    children: ReactNode;
    className?: string;
}

export function DashboardGrid({ children, className = '' }: DashboardGridProps) {
    return (
        <div
            className={cn(
                'grid gap-4 md:gap-6',
                'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
                className
            )}
        >
            {children}
        </div>
    );
}
