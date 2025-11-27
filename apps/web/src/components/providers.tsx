'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { useState, useEffect, createContext, useContext } from 'react';

type ColorTheme = 'earth' | 'ocean' | 'navy';

interface ThemeContextType {
    colorTheme: ColorTheme;
    setColorTheme: (theme: ColorTheme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useColorTheme() {
    const context = useContext(ThemeContext);
    // Return default values instead of throwing during SSR/static generation
    if (!context) {
        return {
            colorTheme: 'earth' as ColorTheme,
            setColorTheme: () => { },
        };
    }
    return context;
}

export function Providers({ children }: { children: React.ReactNode }) {
    const [colorTheme, setColorTheme] = useState<ColorTheme>('earth');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const stored = localStorage.getItem('color-theme') as ColorTheme | null;
        if (stored && ['earth', 'ocean', 'navy'].includes(stored)) {
            setColorTheme(stored);
        }
    }, []);

    useEffect(() => {
        if (mounted) {
            document.documentElement.setAttribute('data-theme', colorTheme);
            localStorage.setItem('color-theme', colorTheme);
        }
    }, [colorTheme, mounted]);

    // Prevent hydration mismatch
    if (!mounted) {
        return (
            <div style={{ visibility: 'hidden' }}>
                {children}
            </div>
        );
    }

    return (
        <ThemeContext.Provider value={{ colorTheme, setColorTheme }}>
            <NextThemesProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange={false}
            >
                {children}
            </NextThemesProvider>
        </ThemeContext.Provider>
    );
}
