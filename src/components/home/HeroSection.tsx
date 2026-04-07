"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function HeroSection() {
    const { t } = useLanguage();

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { stiffness: 80, damping: 25, bounce: 0 };

    const textX = useSpring(mouseX, springConfig);
    const textY = useSpring(mouseY, springConfig);

    const imageX = useSpring(useTransform(mouseX, (v) => -v * 0.55), { stiffness: 80, damping: 35, bounce: 0 });
    const imageY = useSpring(useTransform(mouseY, (v) => -v * 0.55), { stiffness: 80, damping: 35, bounce: 0 });

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            const x = (e.clientX / window.innerWidth  - 0.5) * 28;
            const y = (e.clientY / window.innerHeight - 0.5) * 28;
            mouseX.set(x);
            mouseY.set(y);
        };
        window.addEventListener("mousemove", onMove);
        return () => window.removeEventListener("mousemove", onMove);
    }, [mouseX, mouseY]);

    const wordStyle: React.CSSProperties = {
        fontFamily: "'Inter', sans-serif",
        color: "var(--ink)",
        lineHeight: 0.9,
        letterSpacing: "-0.04em",
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-canvas pt-24 pb-12">

            {/* ─── THREE-COLUMN ROW: DESIGN | portrait | DIGITAL ─── */}
            <div className="w-full max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between gap-4">

                {/* LEFT — "DESIGN" */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
                    style={{ x: textX, y: textY }}
                    className="hidden md:flex flex-col items-end justify-center flex-1 min-w-0 pointer-events-none select-none"
                >
                    <span
                        className="text-xs font-semibold tracking-[0.22em] uppercase text-ink-secondary mb-3 self-start"
                        style={{ fontFamily: "var(--font-body)" }}
                    >
                        {t.hero.name}
                    </span>
                    <h1
                        className="text-[clamp(48px,6.5vw,120px)] font-black uppercase text-right w-full"
                        style={wordStyle}
                    >
                        {t.hero.digital}
                    </h1>
                </motion.div>

                {/* CENTER — portrait */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                    style={{ x: imageX, y: imageY }}
                    className="relative flex-shrink-0 w-[260px] md:w-[320px] lg:w-[380px] mx-5 lg:mx-10 z-10"
                >
                    <div className="w-full aspect-[3/4] rounded-[28px] overflow-hidden border border-line shadow-2xl bg-canvas-subtle">
                        <Image
                            src="/images/personal/WhatsApp Image 2026-03-05 at 03.45.51.jpeg"
                            alt="Ayoub Khechab — UX/UI Designer"
                            width={500}
                            height={700}
                            priority
                            placeholder="blur"
                            blurDataURL="data:image/webp;base64,UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA=="
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Hi badge */}
                    <motion.div
                        className="absolute -left-10 -bottom-5 w-22 h-22 md:w-24 md:h-24 rounded-full bg-accent text-canvas flex items-center justify-center text-2xl md:text-3xl font-semibold shadow-xl cursor-default z-20"
                        initial={{ scale: 0, rotate: -15 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.9 }}
                        whileHover={{ scale: 1.18, rotate: 12 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ width: "88px", height: "88px" }}
                    >
                        Hi
                    </motion.div>
                </motion.div>

                {/* RIGHT — "DIGITAL" */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
                    style={{ x: textX, y: textY }}
                    className="hidden md:flex flex-col items-start justify-center flex-1 min-w-0 pointer-events-none select-none"
                >
                    <h1
                        className="text-[clamp(48px,6.5vw,120px)] font-black uppercase w-full"
                        style={wordStyle}
                    >
                        {t.hero.designer}
                    </h1>
                    <p
                        className="mt-5 max-w-[220px] text-sm leading-relaxed text-ink-secondary"
                        style={{ fontFamily: "var(--font-body)" }}
                    >
                        {t.hero.subtitle}
                    </p>
                </motion.div>
            </div>

            {/* ── MOBILE ── */}
            <div className="md:hidden absolute inset-0 flex flex-col items-center justify-between py-14 px-6 pointer-events-none z-20">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-center"
                >
                    <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-ink-secondary mb-1">
                        {t.hero.name}
                    </p>
                    <h1 className="text-[60px] min-[400px]:text-[72px] font-black tracking-tight uppercase text-ink leading-none">
                        {t.hero.designer}
                    </h1>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center"
                >
                    <h1 className="text-[60px] min-[400px]:text-[72px] font-black tracking-tight uppercase text-ink leading-none">
                        {t.hero.digital}
                    </h1>
                    <p className="text-sm text-ink-secondary mt-3 max-w-xs mx-auto" style={{ fontFamily: "var(--font-body)" }}>
                        {t.hero.subtitle}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
