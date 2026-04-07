"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function ThemeToggle() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="w-[72px] h-10 rounded-full border border-line flex items-center p-1 bg-canvas-subtle mix-blend-difference z-50 fixed bottom-6 right-6 opacity-0" />
        );
    }

    const isDark = theme === "dark";

    return (
        <div className="fixed bottom-6 right-6 z-[50]">
            <div className="flex items-center gap-1 p-1 rounded-full border border-line bg-canvas-subtle shadow-subtle backdrop-blur-md">
                <button
                    onClick={() => setTheme("light")}
                    className={`relative p-2 rounded-full flex items-center justify-center transition-colors ${!isDark ? "text-canvas" : "text-ink-muted hover:text-ink"
                        }`}
                    aria-label="Light mode"
                >
                    {!isDark && (
                        <motion.div
                            layoutId="theme-active"
                            className="absolute inset-0 bg-ink rounded-full"
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        />
                    )}
                    <svg className="w-4 h-4 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                </button>

                <button
                    onClick={() => setTheme("dark")}
                    className={`relative p-2 rounded-full flex items-center justify-center transition-colors ${isDark ? "text-canvas" : "text-ink-muted hover:text-ink"
                        }`}
                    aria-label="Dark mode"
                >
                    {isDark && (
                        <motion.div
                            layoutId="theme-active"
                            className="absolute inset-0 bg-ink rounded-full"
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        />
                    )}
                    <svg className="w-4 h-4 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
