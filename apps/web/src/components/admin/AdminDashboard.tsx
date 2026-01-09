'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    Eye,
    Heart,
    Clock,
    TrendingUp,
    FileText,
    FolderKanban,
    Activity,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Stats {
    totalVisitors: number;
    totalPageViews: number;
    totalLikes: number;
    todayVisitors: number;
    liveUsers: number;
}

export function AdminDashboard() {
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchStats() {
            try {
                const res = await fetch('/api/analytics');
                if (res.ok) {
                    const data = await res.json();
                    setStats(data);
                }
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchStats();

        // Refresh every 30 seconds
        const interval = setInterval(fetchStats, 30000);
        return () => clearInterval(interval);
    }, []);

    const statCards = [
        {
            title: 'Total Visitors',
            value: stats?.totalVisitors || 0,
            icon: Users,
            color: 'text-blue-500',
            bg: 'bg-blue-500/10',
        },
        {
            title: 'Page Views',
            value: stats?.totalPageViews || 0,
            icon: Eye,
            color: 'text-green-500',
            bg: 'bg-green-500/10',
        },
        {
            title: 'Total Likes',
            value: stats?.totalLikes || 0,
            icon: Heart,
            color: 'text-red-500',
            bg: 'bg-red-500/10',
        },
        {
            title: 'Today\'s Visitors',
            value: stats?.todayVisitors || 0,
            icon: TrendingUp,
            color: 'text-purple-500',
            bg: 'bg-purple-500/10',
        },
        {
            title: 'Live Now',
            value: stats?.liveUsers || 0,
            icon: Activity,
            color: 'text-yellow-500',
            bg: 'bg-yellow-500/10',
            isLive: true,
        },
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                    Welcome back! Here&apos;s what&apos;s happening with your site.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                {statCards.map((card, index) => (
                    <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-6 rounded-2xl bg-card border border-border"
                    >
                        <div className="flex items-center gap-4">
                            <div className={cn('p-3 rounded-xl', card.bg)}>
                                <card.icon className={cn('w-6 h-6', card.color)} />
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="text-2xl font-bold">
                                        {loading ? '...' : card.value.toLocaleString()}
                                    </span>
                                    {card.isLive && (
                                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    )}
                                </div>
                                <p className="text-sm text-muted-foreground">{card.title}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <motion.a
                    href="/admin/posts/new"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex items-center gap-4 p-6 rounded-2xl bg-card border border-border 
                     hover:border-primary/30 hover:shadow-lg transition-all group"
                >
                    <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <FileText className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <div>
                        <h3 className="font-semibold">New Post</h3>
                        <p className="text-sm text-muted-foreground">Write a new blog post</p>
                    </div>
                </motion.a>

                <motion.a
                    href="/admin/projects/new"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex items-center gap-4 p-6 rounded-2xl bg-card border border-border 
                     hover:border-primary/30 hover:shadow-lg transition-all group"
                >
                    <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <FolderKanban className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <div>
                        <h3 className="font-semibold">New Project</h3>
                        <p className="text-sm text-muted-foreground">Add a new project</p>
                    </div>
                </motion.a>

                <motion.a
                    href="/admin/profile"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="flex items-center gap-4 p-6 rounded-2xl bg-card border border-border 
                     hover:border-primary/30 hover:shadow-lg transition-all group"
                >
                    <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Clock className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <div>
                        <h3 className="font-semibold">Update Status</h3>
                        <p className="text-sm text-muted-foreground">Set online/away status</p>
                    </div>
                </motion.a>
            </div>

            {/* Recent Activity placeholder */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="rounded-2xl bg-card border border-border p-6"
            >
                <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
                <div className="text-center py-8 text-muted-foreground">
                    <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Activity feed will appear here</p>
                </div>
            </motion.div>
        </div>
    );
}
