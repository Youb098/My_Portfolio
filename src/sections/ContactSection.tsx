"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useTheme } from "next-themes";
import { galleryData } from "@/data/gallery";

export function ContactSection() {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const x = useSpring(rawX, { stiffness: 150, damping: 15 });
    const y = useSpring(rawY, { stiffness: 150, damping: 15 });
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        service: "",
        message: "",
    });

    const { theme, systemTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [randomImage, setRandomImage] = useState("/images/portrait.jpg");

    useEffect(() => {
        setMounted(true);
        const activeTheme = theme === "system" ? systemTheme : theme;
        const isDark = activeTheme === "dark";
        const images = isDark ? galleryData.night : galleryData.morning;
        const randomIdx = Math.floor(Math.random() * images.length);
        setRandomImage(images[randomIdx]);
    }, [theme, systemTheme]);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!buttonRef.current) return;
        const rect = buttonRef.current.getBoundingClientRect();
        rawX.set((e.clientX - rect.left - rect.width / 2) * 0.3);
        rawY.set((e.clientY - rect.top - rect.height / 2) * 0.3);
    };

    const handleMouseLeave = () => {
        rawX.set(0);
        rawY.set(0);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await fetch("https://formspree.io/f/xbdpzpyb", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    service: formData.service,
                    message: formData.message,
                }),
            });
            if (res.ok) {
                setSubmitted(true);
            }
        } catch {
            // silent fail
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 px-8 max-w-7xl mx-auto">
            <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <p className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
                    {t.contact.subtitle}
                </p>
                <h2 className="text-5xl md:text-6xl font-black mb-4 text-ink uppercase tracking-tight">
                    {t.contact.title}
                </h2>
                <p className="text-ink-secondary max-w-xl mx-auto">
                    {t.contact.description}
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                {/* Left Image */}
                <motion.div
                    className="relative"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-canvas-subtle border border-line">
                        <Image
                            src={mounted ? randomImage : "/images/portrait.jpg"}
                            alt="Contact"
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Floating Hi badge */}
                    <motion.div
                        className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-semibold shadow-xl bg-accent"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                        Hi
                    </motion.div>
                </motion.div>

                {/* Right Form */}
                <motion.form
                    className="space-y-5 pt-4"
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    onSubmit={handleSubmit}
                >
                    {submitted ? (
                        <div className="rounded-2xl p-10 text-center bg-accent-soft border border-accent-muted">
                            <p className="text-2xl font-bold text-ink mb-2">{t.contact.form.successTitle}</p>
                            <p className="text-ink-secondary">{t.contact.form.successDesc}</p>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-semibold text-accent mb-2 uppercase tracking-wider">{t.contact.form.name}</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        placeholder={t.contact.form.namePlaceholder}
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-canvas-subtle border border-line-strong rounded-xl text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-accent mb-2 uppercase tracking-wider">{t.contact.form.email}</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        placeholder={t.contact.form.emailPlaceholder}
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 bg-canvas-subtle border border-line-strong rounded-xl text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-accent mb-2 uppercase tracking-wider">{t.contact.form.service}</label>
                                <select
                                    name="service"
                                    value={formData.service}
                                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                    className="w-full px-4 py-3 bg-canvas-subtle border border-line-strong rounded-xl text-sm text-ink-secondary focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                                >
                                    <option value="">{t.contact.form.servicePlaceholder}</option>
                                    <option>UI/UX Design</option>
                                    <option>Web Design</option>
                                    <option>Vibe Coding</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-accent mb-2 uppercase tracking-wider">{t.contact.form.message}</label>
                                <textarea
                                    rows={4}
                                    name="message"
                                    required
                                    placeholder={t.contact.form.messagePlaceholder}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 bg-canvas-subtle border border-line-strong rounded-xl text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none"
                                />
                            </div>

                            {/* Magnetic Submit Button */}
                            <div onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="inline-block">
                                <motion.button
                                    ref={buttonRef}
                                    type="submit"
                                    disabled={submitting}
                                    style={{ x, y }}
                                    whileHover={{ scale: 1.04 }}
                                    whileTap={{ scale: 0.96 }}
                                    className="px-10 py-3.5 rounded-full border border-ink text-ink font-semibold text-sm hover:bg-ink hover:text-canvas transition-colors disabled:opacity-50"
                                >
                                    {submitting ? "..." : t.contact.form.submit}
                                </motion.button>
                            </div>
                        </>
                    )}
                </motion.form>
            </div>
        </section>
    );
}
