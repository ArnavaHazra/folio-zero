'use client';

import { motion } from 'framer-motion';
import { Typewriter } from '@/components/ui/Typewriter';
import { ArrowDown, Github, Linkedin, Twitter, Mail } from 'lucide-react';
import Link from 'next/link';

const roles = [
    'Full-Stack Developer',
    'Open Source Enthusiast',
    'Lifelong Learner',
    'Problem Solver',
    'Tech Explorer',
];

const socialLinks = [
    { name: 'GitHub', href: 'https://github.com', icon: Github },
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
    { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
    { name: 'Email', href: 'mailto:hello@example.com', icon: Mail },
];

export function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden"
        >
            {/* Background gradient */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto text-center">
                {/* Terminal-style greeting */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border mb-8"
                >
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <code className="text-sm font-mono text-muted-foreground">
                        ~/portfolio <span className="text-primary">$</span> hello --world
                    </code>
                </motion.div>

                {/* Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold mb-4"
                >
                    Hi, I&apos;m{' '}
                    <span className="gradient-text">Arnava</span>
                </motion.h1>

                {/* Dynamic role */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-xl md:text-2xl text-muted-foreground mb-8 h-8"
                >
                    <Typewriter texts={roles} />
                </motion.div>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-lg text-muted-foreground/80 max-w-2xl mx-auto mb-12"
                >
                    I craft digital experiences that blend creativity with clean code.
                    Passionate about building products that make a difference and sharing
                    knowledge along the way.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-wrap items-center justify-center gap-4 mb-12"
                >
                    <Link
                        href="/projects"
                        className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-medium 
                       transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
                    >
                        View My Work
                    </Link>
                    <Link
                        href="/contact"
                        className="px-8 py-3 rounded-xl border border-border bg-card/50 
                       transition-all duration-300 hover:bg-card hover:border-primary/50 hover:-translate-y-0.5"
                    >
                        Get In Touch
                    </Link>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="flex items-center justify-center gap-4"
                >
                    {socialLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-xl bg-muted/50 border border-border 
                         transition-all duration-300 hover:bg-primary/10 hover:border-primary/50 hover:-translate-y-1"
                            aria-label={link.name}
                        >
                            <link.icon className="w-5 h-5" />
                        </a>
                    ))}
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="flex flex-col items-center gap-2 text-muted-foreground"
                >
                    <span className="text-xs font-medium">Scroll to explore</span>
                    <ArrowDown className="w-4 h-4" />
                </motion.div>
            </motion.div>
        </section>
    );
}
