"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const serviceImages = [
    "/images/projects/fintech-hero.jpg",
    "/images/projects/health-hero.jpg",
];


export function ServicesSection() {
    const [activeService, setActiveService] = useState(0);
    const { t } = useLanguage();

    const services = t.services.items.map((item, index) => ({
        id: index + 1,
        title: item.title,
        items: item.points,
        image: serviceImages[index] || serviceImages[0],
    }));

    return (
        <section id="services" className="py-24 px-8 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <p className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
                    {t.services.subtitle}
                </p>
                <h2 className="text-5xl md:text-6xl font-black mb-4 text-ink uppercase tracking-tight">
                    {t.services.title}
                </h2>
                <p className="text-ink-secondary max-w-xl mb-12">
                    {t.services.description}
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                {/* Accordion */}
                <div className="space-y-0">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            className="border-t border-line"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 }}
                        >
                            <button
                                className="w-full py-6 flex items-center justify-between text-left cursor-pointer"
                                onClick={() => setActiveService(index)}
                            >
                                <span
                                    className={`text-xl font-semibold transition-colors ${activeService === index ? "text-accent" : "text-ink"
                                        }`}
                                >
                                    {index + 1}. {service.title}
                                </span>
                                <motion.span
                                    animate={{ rotate: activeService === index ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <svg
                                        className="w-5 h-5 text-ink-muted"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </motion.span>
                            </button>

                            <AnimatePresence initial={false}>
                                {activeService === index && (
                                    <motion.div
                                        key="content"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                        className="overflow-hidden"
                                    >
                                        <ul className="pb-6 space-y-3">
                                            {service.items.map((item, i) => (
                                                <motion.li
                                                    key={i}
                                                    className="flex items-center gap-3 text-ink-secondary text-sm"
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: i * 0.05 }}
                                                >
                                                    <span className="w-5 h-5 rounded-full border border-accent flex items-center justify-center shrink-0">
                                                        <svg
                                                            className="w-3 h-3 text-accent"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={3}
                                                                d="M5 13l4 4L19 7"
                                                            />
                                                        </svg>
                                                    </span>
                                                    {item}
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                    <div className="border-t border-line" />
                </div>

                {/* Image Card with 3D perspective */}
                <div className="relative hidden md:block" style={{ perspective: "1000px" }}>
                    <motion.div
                        className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl"
                        initial={{ opacity: 0, rotateY: -20 }}
                        whileInView={{ opacity: 1, rotateY: -8 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        style={{ transformStyle: "preserve-3d" }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeService}
                                className="absolute inset-0"
                                initial={{ opacity: 0, scale: 1.08 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.5 }}
                            >
                                <Image
                                    src={services[activeService].image}
                                    alt={services[activeService].title}
                                    fill
                                    className="object-cover"
                                />
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>

                    {/* Floating preview chip */}
                    <motion.div
                        className="absolute -top-6 -right-6 w-28 h-20 rounded-xl overflow-hidden shadow-lg border-2 border-white hidden lg:block"
                        animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <Image
                            src={services[(activeService + 1) % services.length].image}
                            alt="preview"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
