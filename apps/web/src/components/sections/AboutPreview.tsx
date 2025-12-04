'use client';

import { MapPin, Calendar, Coffee } from 'lucide-react';
import { DashboardCard } from '@/components/ui/DashboardCard';

export function AboutPreview() {
    return (
        <DashboardCard title="About Me" delay={0.1}>
            <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20 shrink-0">
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary">A</span>
                    </div>
                </div>

                <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-semibold mb-1">Arnava</h4>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        Full-stack developer passionate about building great products and exploring new technologies.
                    </p>

                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            Earth
                        </span>
                        <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            Available
                        </span>
                        <span className="flex items-center gap-1">
                            <Coffee className="w-3 h-3" />
                            Caffeinated
                        </span>
                    </div>
                </div>
            </div>
        </DashboardCard>
    );
}
