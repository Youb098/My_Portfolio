"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
    {
        q: "WHAT SERVICES DO YOU OFFER?",
        a: "I specialize in UI/UX design, graphic design, web design, and branding. Whether you need a complete website, a visual identity, or design consultation, I'm here to help!",
    },
    {
        q: "HOW DOES THE DESIGN PROCESS WORK?",
        a: "My process begins with discovery and planning, understanding your goals and audience. Then I move into concept creation, revisions based on your feedback, and finalize the design.",
    },
    {
        q: "HOW LONG DOES A PROJECT USUALLY TAKE?",
        a: "It depends on scope. A simple landing page might take 1–2 weeks, while a full brand identity or website could take 4–8 weeks.",
    },
    {
        q: "WHAT DO I NEED TO PROVIDE BEFORE STARTING?",
        a: "A clear brief outlining your goals, target audience, any existing brand guidelines, and examples of designs you like.",
    },
    {
        q: "DO YOU OFFER REVISIONS?",
        a: "Yes! Multiple revision rounds are included in every project to ensure the final design meets your expectations.",
    },
    {
        q: "HOW DO I GET STARTED?",
        a: "Simply reach out via the contact form or email. We'll schedule a call to discuss your project and the best approach.",
    },
];

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-24 px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                {/* Left */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="md:sticky md:top-32 h-fit"
                >
                    <p className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
                        FAQ
                    </p>
                    <h2 className="text-5xl md:text-6xl font-black mb-6 text-ink uppercase tracking-tight leading-none">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-ink-secondary">
                        Here are answers to common questions. If you don&apos;t see yours, feel
                        free to reach out, I&apos;m happy to help!
                    </p>
                </motion.div>

                {/* Right — Accordion */}
                <div className="space-y-0">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            className="border-b border-line"
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <button
                                className="w-full py-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span
                                    className={`text-base font-semibold transition-colors ${openIndex === index ? "text-accent" : "text-ink"
                                        }`}
                                >
                                    {index + 1}. {faq.q}
                                </span>
                                <motion.span
                                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="shrink-0"
                                >
                                    <svg className="w-5 h-5 text-ink-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </motion.span>
                            </button>

                            <AnimatePresence initial={false}>
                                {openIndex === index && (
                                    <motion.div
                                        key="answer"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                        className="overflow-hidden"
                                    >
                                        <p className="pb-5 text-ink-secondary leading-relaxed text-sm">
                                            {faq.a}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
