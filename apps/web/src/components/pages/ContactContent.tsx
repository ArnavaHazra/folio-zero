'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, Send, CheckCircle, Loader2 } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { cn } from '@/lib/utils';

const socialLinks = [
    { name: 'GitHub', href: 'https://github.com', icon: Github },
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
    { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
    { name: 'Email', href: 'mailto:hello@example.com', icon: Mail },
];

export function ContactContent() {
    const [formState, setFormState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormState('loading');

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        setFormState('success');
        setFormData({ name: '', email: '', message: '' });

        // Reset after showing success
        setTimeout(() => setFormState('idle'), 3000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    return (
        <div className="min-h-screen pt-24 pb-32 px-4">
            <div className="max-w-4xl mx-auto">
                <PageHeader
                    title="Get In Touch"
                    description="Have a project in mind or just want to chat? I'd love to hear from you."
                />

                <div className="grid gap-12 lg:grid-cols-2">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 className="text-xl font-semibold mb-4">Let&apos;s Connect</h3>
                        <p className="text-muted-foreground mb-8">
                            Whether you have a question, want to collaborate on a project, or just want to say hi,
                            my inbox is always open. I&apos;ll try my best to get back to you!
                        </p>

                        {/* Social Links */}
                        <div className="space-y-4">
                            {socialLinks.map((link, index) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    target={link.name !== 'Email' ? '_blank' : undefined}
                                    rel={link.name !== 'Email' ? 'noopener noreferrer' : undefined}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border 
                             hover:border-primary/30 hover:bg-primary/5 transition-all group"
                                >
                                    <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                        <link.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="font-medium">{link.name}</span>
                                        <p className="text-sm text-muted-foreground">
                                            {link.name === 'Email' ? 'hello@example.com' : `@arnava`}
                                        </p>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium mb-2">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full h-12 px-4 rounded-xl bg-muted/50 border border-border 
                             focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent
                             placeholder:text-muted-foreground transition-all"
                                    placeholder="Your name"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full h-12 px-4 rounded-xl bg-muted/50 border border-border 
                             focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent
                             placeholder:text-muted-foreground transition-all"
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium mb-2">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border 
                             focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent
                             placeholder:text-muted-foreground transition-all resize-none"
                                    placeholder="What's on your mind?"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={formState === 'loading' || formState === 'success'}
                                className={cn(
                                    'w-full h-12 rounded-xl font-medium flex items-center justify-center gap-2',
                                    'transition-all duration-300',
                                    formState === 'success'
                                        ? 'bg-green-500 text-white'
                                        : 'bg-primary text-primary-foreground hover:bg-primary/90',
                                    'disabled:opacity-70 disabled:cursor-not-allowed'
                                )}
                            >
                                {formState === 'loading' && (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Sending...
                                    </>
                                )}
                                {formState === 'success' && (
                                    <>
                                        <CheckCircle className="w-5 h-5" />
                                        Message Sent!
                                    </>
                                )}
                                {formState === 'idle' && (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Send Message
                                    </>
                                )}
                                {formState === 'error' && 'Try Again'}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
