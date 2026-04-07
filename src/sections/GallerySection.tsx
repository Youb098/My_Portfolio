"use client";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { galleryData } from "@/data/gallery";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Image from "next/image";

export function GallerySection() {
    const { t } = useLanguage();
    const { theme, systemTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const activeTheme = theme === "system" ? systemTheme : theme;
    const isDark = activeTheme === "dark";

    // Fallback to light mode images if not mounted yet to avoid hydration mismatch as much as possible, 
    // or just show empty until mounted
    const imagesToDisplay = mounted ? (isDark ? galleryData.night : galleryData.morning) : [];

    if (!mounted) return null; // Avoid hydration mismatch

    return (
        <section id="gallery" className="py-24 px-8 max-w-7xl mx-auto overflow-hidden">
            <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <p className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
                    {t.gallery.subtitle}
                </p>
                <h2 className="text-5xl md:text-6xl font-black mb-4 text-ink uppercase tracking-tight">
                    {t.gallery.title}
                </h2>
                <p className="text-ink-secondary max-w-2xl mx-auto">
                    {t.gallery.description}
                </p>
            </motion.div>

            {/* Masonry or staggered grid */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                {imagesToDisplay.map((src, index) => (
                    <motion.div
                        key={src}
                        className="relative w-full overflow-hidden rounded-2xl break-inside-avoid shadow-sm"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05, duration: 0.5 }}
                    >
                        {/* We use standard img with next/image inside an aspect-auto to support masonry native flow */}
                        <Image
                            src={src}
                            alt={`Gallery image ${index + 1}`}
                            width={500}
                            height={750}
                            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700 ease-out"
                        />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
