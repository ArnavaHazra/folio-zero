import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import '@/styles/globals.css';
import { Providers } from '@/components/providers';
import { FloatingDock } from '@/components/layout/FloatingDock';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { CommandPalette } from '@/components/ui/CommandPalette';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-sans',
    display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-mono',
    display: 'swap',
});

export const metadata: Metadata = {
    title: {
        default: 'Arnava | Portfolio',
        template: '%s | Arnava',
    },
    description:
        'Full-stack developer, creator, and lifelong learner. Explore my projects, blog, and journey in tech.',
    keywords: ['developer', 'portfolio', 'blog', 'projects', 'full-stack', 'web development'],
    authors: [{ name: 'Arnava' }],
    creator: 'Arnava',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        siteName: 'Arnava Portfolio',
    },
    twitter: {
        card: 'summary_large_image',
    },
    robots: {
        index: true,
        follow: true,
    },
};

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#fefae0' },
        { media: '(prefers-color-scheme: dark)', color: '#1a1a1a' },
    ],
    width: 'device-width',
    initialScale: 1,
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={`${inter.variable} ${jetbrainsMono.variable}`}
        >
            <body className="min-h-screen antialiased">
                <Providers>
                    <ScrollProgress />
                    <CommandPalette />
                    <main className="relative">{children}</main>
                    <FloatingDock />
                </Providers>
            </body>
        </html>
    );
}
