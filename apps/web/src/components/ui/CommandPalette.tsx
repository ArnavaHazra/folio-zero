'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Home,
    User,
    Briefcase,
    FileText,
    Mail,
    Settings,
    Moon,
    Sun,
    Palette,
    Search,
    X,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useColorTheme } from '@/components/providers';

const pages = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: User },
    { name: 'Projects', href: '/projects', icon: Briefcase },
    { name: 'Blog', href: '/blog', icon: FileText },
    { name: 'Contact', href: '/contact', icon: Mail },
];

const themes = [
    { name: 'Earth', value: 'earth' as const },
    { name: 'Ocean', value: 'ocean' as const },
    { name: 'Navy Gold', value: 'navy' as const },
];

export function CommandPalette() {
    const [open, setOpen] = useState(false);
    const router = useRouter();
    const { theme, setTheme } = useTheme();
    const { colorTheme, setColorTheme } = useColorTheme();

    // Toggle with Cmd+K or Ctrl+K
    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
            if (e.key === 'Escape') {
                setOpen(false);
            }
        };

        document.addEventListener('keydown', down);
        return () => document.removeEventListener('keydown', down);
    }, []);

    const runCommand = useCallback((command: () => void) => {
        setOpen(false);
        command();
    }, []);

    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
                        onClick={() => setOpen(false)}
                    />

                    {/* Dialog */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="fixed left-1/2 top-1/4 z-50 w-full max-w-lg -translate-x-1/2"
                    >
                        <Command className="rounded-xl border border-border bg-card shadow-2xl overflow-hidden">
                            <div className="flex items-center border-b border-border px-4">
                                <Search className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
                                <Command.Input
                                    placeholder="Type a command or search..."
                                    className="flex h-12 w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
                                />
                                <button
                                    onClick={() => setOpen(false)}
                                    className="p-1 rounded-md hover:bg-muted transition-colors"
                                >
                                    <X className="h-4 w-4 text-muted-foreground" />
                                </button>
                            </div>

                            <Command.List className="max-h-[300px] overflow-y-auto p-2">
                                <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
                                    No results found.
                                </Command.Empty>

                                {/* Navigation */}
                                <Command.Group heading="Navigation" className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
                                    {pages.map((page) => (
                                        <Command.Item
                                            key={page.href}
                                            value={page.name}
                                            onSelect={() => runCommand(() => router.push(page.href))}
                                            className="flex items-center gap-2 px-2 py-2 rounded-lg cursor-pointer aria-selected:bg-accent aria-selected:text-accent-foreground"
                                        >
                                            <page.icon className="h-4 w-4" />
                                            <span>{page.name}</span>
                                        </Command.Item>
                                    ))}
                                </Command.Group>

                                {/* Theme */}
                                <Command.Group heading="Theme" className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
                                    <Command.Item
                                        value="toggle dark mode"
                                        onSelect={() =>
                                            runCommand(() => setTheme(theme === 'dark' ? 'light' : 'dark'))
                                        }
                                        className="flex items-center gap-2 px-2 py-2 rounded-lg cursor-pointer aria-selected:bg-accent aria-selected:text-accent-foreground"
                                    >
                                        {theme === 'dark' ? (
                                            <Sun className="h-4 w-4" />
                                        ) : (
                                            <Moon className="h-4 w-4" />
                                        )}
                                        <span>Toggle Dark Mode</span>
                                    </Command.Item>

                                    {themes.map((t) => (
                                        <Command.Item
                                            key={t.value}
                                            value={`color theme ${t.name}`}
                                            onSelect={() => runCommand(() => setColorTheme(t.value))}
                                            className="flex items-center gap-2 px-2 py-2 rounded-lg cursor-pointer aria-selected:bg-accent aria-selected:text-accent-foreground"
                                        >
                                            <Palette className="h-4 w-4" />
                                            <span>Theme: {t.name}</span>
                                            {colorTheme === t.value && (
                                                <span className="ml-auto text-xs text-primary">Active</span>
                                            )}
                                        </Command.Item>
                                    ))}
                                </Command.Group>

                                {/* Actions */}
                                <Command.Group heading="Actions" className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
                                    <Command.Item
                                        value="settings"
                                        onSelect={() => runCommand(() => router.push('/admin'))}
                                        className="flex items-center gap-2 px-2 py-2 rounded-lg cursor-pointer aria-selected:bg-accent aria-selected:text-accent-foreground"
                                    >
                                        <Settings className="h-4 w-4" />
                                        <span>Admin Panel</span>
                                    </Command.Item>
                                </Command.Group>
                            </Command.List>

                            <div className="border-t border-border px-4 py-2 text-xs text-muted-foreground flex items-center justify-between">
                                <span>
                                    <kbd className="px-1.5 py-0.5 rounded bg-muted font-mono text-[10px]">↑↓</kbd> Navigate
                                </span>
                                <span>
                                    <kbd className="px-1.5 py-0.5 rounded bg-muted font-mono text-[10px]">↵</kbd> Select
                                </span>
                                <span>
                                    <kbd className="px-1.5 py-0.5 rounded bg-muted font-mono text-[10px]">Esc</kbd> Close
                                </span>
                            </div>
                        </Command>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
