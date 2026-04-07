"use client";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ThemeImage } from "@/components/ui/ThemeImage";

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest));

    useEffect(() => {
        if (isInView) {
            const controls = animate(count, value, {
                duration: 2,
                ease: [0.22, 1, 0.36, 1],
            });
            return controls.stop;
        }
    }, [isInView, value, count]);

    return (
        <span ref={ref}>
            <motion.span>{rounded}</motion.span>
            {suffix}
        </span>
    );
}

const socials = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ayoub-khechab-09ba5b266/" },
    { label: "Behance", href: "https://www.behance.net/ayoubkhechab" },
];

export function AboutSection() {
    const { t } = useLanguage();

    return (
        <section id="about" className="py-24 px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
                        {t.nav.about}
                    </p>
                    <h2 className="text-5xl md:text-6xl font-black mb-6 text-ink uppercase tracking-tight">
                        {t.about.title}
                    </h2>
                    <p className="text-ink-secondary mb-8 leading-relaxed">
                        {t.about.bio}
                    </p>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-8 mb-10">
                        {[
                            { value: 1, suffix: "+", label: t.about.stats.exp },
                            { value: 10, suffix: "+", label: t.about.stats.projects },
                            { value: 4, suffix: "", label: t.about.stats.languages },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + i * 0.1 }}
                            >
                                <p className="text-4xl md:text-5xl font-black text-accent">
                                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                                </p>
                                <p className="text-sm text-ink-muted mt-1">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Contact Info */}
                    <div className="flex gap-10 mb-8">
                        <div>
                            <p className="text-xs text-ink-muted uppercase tracking-wider mb-1">Email</p>
                            <p className="font-medium text-ink text-sm">ayoubuxui.khechab@gmail.com</p>
                        </div>
                        <div>
                            <p className="text-xs text-ink-muted uppercase tracking-wider mb-1">Based In</p>
                            <p className="font-medium text-ink text-sm">Agadir, Morocco</p>
                        </div>
                    </div>

                    {/* Socials */}
                    <div className="flex gap-3 mb-10">
                        {socials.map((s, i) => (
                            <motion.a
                                key={s.label}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 rounded-full bg-canvas-subtle border border-line text-ink-secondary text-xs font-medium hover:bg-accent hover:text-canvas hover:border-accent transition-colors"
                                whileHover={{ scale: 1.08, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 + i * 0.08 }}
                            >
                                {s.label}
                            </motion.a>
                        ))}
                    </div>

                    <Button variant="outline" size="lg" href="/about">
                        My Full Story
                    </Button>
                </motion.div>

                {/* Right Image */}
                <motion.div
                    className="relative"
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-canvas-subtle border border-line">
                        <ThemeImage
                            lightSrc="/images/personal/Morning_Pictures/Morning_Me/WhatsApp Image 2026-03-05 at 03.51.11.jpeg"
                            darkSrc="/images/personal/Night_Pictures/Night_Me/WhatsApp Image 2026-03-05 at 04.18.49.jpeg"
                            alt="About me portrait"
                            fill
                            priority
                            className="object-cover"
                        />
                    </div>
                    {/* Decorative accent */}
                    <div
                        className="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl -z-10"
                        style={{ backgroundColor: "#6C63FF", opacity: 0.12 }}
                    />
                </motion.div>
            </div>
        </section>
    );
}
