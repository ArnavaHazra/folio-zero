'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Home,
    User,
    Briefcase,
    FileText,
    Mail,
    Moon,
    Sun,
    Palette,
    Command,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useColorTheme } from '@/components/providers';
import { cn } from '@/lib/utils';

const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: User },
    { name: 'Projects', href: '/projects', icon: Briefcase },
    { name: 'Blog', href: '/blog', icon: FileText },
    { name: 'Contact', href: '/contact', icon: Mail },
];

const colorThemes = [
    { name: 'Earth', value: 'earth' as const, colors: ['#606c38', '#dda15e'] },
    { name: 'Ocean', value: 'ocean' as const, colors: ['#006466', '#0b525b'] },
    { name: 'Navy', value: 'navy' as const, colors: ['#003566', '#ffc300'] },
];

export function FloatingDock() {
    const pathname = usePathname();
    const { theme, setTheme } = useTheme();
    const { colorTheme, setColorTheme } = useColorTheme();
    const [showThemes, setShowThemes] = useState(false);

    // Hide dock on admin pages
    if (pathname.startsWith('/admin')) {
        return null;
    }

    return (
        <motion.nav
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
            className="floating-dock"
            role="navigation"
            aria-label="Main navigation"
        >
            {/* Navigation Items */}
            {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            'relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200',
                            'hover:bg-primary/10 focus-ring',
                            isActive && 'bg-primary/20 text-primary'
                        )}
                        aria-current={isActive ? 'page' : undefined}
                    >
                        <item.icon className="w-5 h-5" />
                        {isActive && (
                            <motion.div
                                layoutId="activeTab"
                                className="absolute inset-0 rounded-xl bg-primary/10 -z-10"
                                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            />
                        )}
                        <span className="sr-only">{item.name}</span>
                    </Link>
                );
            })}

            {/* Separator */}
            <div className="w-px h-6 bg-border mx-1" aria-hidden="true" />

            {/* Dark Mode Toggle */}
            <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 hover:bg-primary/10 focus-ring"
                aria-label="Toggle dark mode"
            >
                <AnimatePresence mode="wait" initial={false}>
                    {theme === 'dark' ? (
                        <motion.div
                            key="sun"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Sun className="w-5 h-5" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="moon"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Moon className="w-5 h-5" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </button>

            {/* Color Theme Picker */}
            <div className="relative">
                <button
                    onClick={() => setShowThemes(!showThemes)}
                    className="flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 hover:bg-primary/10 focus-ring"
                    aria-label="Change color theme"
                    aria-expanded={showThemes}
                >
                    <Palette className="w-5 h-5" />
                </button>

                <AnimatePresence>
                    {showThemes && (
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.15 }}
                            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-2 glass rounded-xl"
                        >
                            <div className="flex gap-2">
                                {colorThemes.map((t) => (
                                    <button
                                        key={t.value}
                                        onClick={() => {
                                            setColorTheme(t.value);
                                            setShowThemes(false);
                                        }}
                                        className={cn(
                                            'w-8 h-8 rounded-lg overflow-hidden border-2 transition-all',
                                            colorTheme === t.value
                                                ? 'border-primary scale-110'
                                                : 'border-transparent hover:scale-105'
                                        )}
                                        style={{
                                            background: `linear-gradient(135deg, ${t.colors[0]}, ${t.colors[1]})`,
                                        }}
                                        aria-label={`${t.name} theme`}
                                        aria-pressed={colorTheme === t.value}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Command Palette Hint */}
            <button
                onClick={() => {
                    // Trigger Cmd+K programmatically
                    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }));
                }}
                className="flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 hover:bg-primary/10 focus-ring"
                aria-label="Open command palette"
            >
                <Command className="w-5 h-5" />
            </button>
        </motion.nav>
    );
}
