'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DashboardCard } from '@/components/ui/DashboardCard';
import { Users, Eye, Heart, Clock } from 'lucide-react';

interface StatsData {
    visitors: number;
    pageViews: number;
    totalLikes: number;
    liveUsers: number;
}

export function StatsPreview() {
    const [stats, setStats] = useState<StatsData>({
        visitors: 1234,
        pageViews: 5678,
        totalLikes: 892,
        liveUsers: 3,
    });

    // Simulate live updates
    useEffect(() => {
        const interval = setInterval(() => {
            setStats((prev) => ({
                ...prev,
                liveUsers: Math.max(1, prev.liveUsers + Math.floor(Math.random() * 3) - 1),
            }));
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const statItems = [
        { label: 'Visitors', value: stats.visitors, icon: Users, color: 'text-blue-500' },
        { label: 'Page Views', value: stats.pageViews, icon: Eye, color: 'text-green-500' },
        { label: 'Total Likes', value: stats.totalLikes, icon: Heart, color: 'text-red-500' },
        { label: 'Live Now', value: stats.liveUsers, icon: Clock, color: 'text-yellow-500', isLive: true },
    ];

    return (
        <DashboardCard title="Site Stats" delay={0.5}>
            <div className="grid grid-cols-2 gap-4">
                {statItems.map((item, index) => (
                    <motion.div
                        key={item.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * index }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-muted/30"
                    >
                        <div className={`p-2 rounded-lg bg-muted ${item.color}`}>
                            <item.icon className="w-4 h-4" />
                        </div>
                        <div>
                            <div className="flex items-center gap-1">
                                <span className="text-lg font-bold">
                                    {item.value.toLocaleString()}
                                </span>
                                {item.isLive && (
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                )}
                            </div>
                            <span className="text-xs text-muted-foreground">{item.label}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </DashboardCard>
    );
}
