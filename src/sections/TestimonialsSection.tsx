"use client";
import { motion } from "framer-motion";

const testimonials = [
    {
        id: 1,
        name: "John Harris",
        role: "Marketing Director",
        content: "Truly understood my vision and turned it into impactful designs. The results went beyond my expectations!",
        rating: 5,
    },
    {
        id: 2,
        name: "Michael Lee",
        role: "Product Manager",
        content: "Took the time to understand our goals and delivered a design that resonated perfectly with our audience.",
        rating: 5,
    },
    {
        id: 3,
        name: "Sarah Johnson",
        role: "CEO",
        content: "Design skills are unmatched. Transformed my ideas into a high-performing, visually striking website.",
        rating: 5,
    },
    {
        id: 4,
        name: "Laura Bennett",
        role: "Business Owner",
        content: "As a small business owner, I appreciated how stress-free the process was. Highly recommend!",
        rating: 5,
    },
];

function StarRating({ count }: { count: number }) {
    return (
        <div className="flex gap-1 mb-4">
            {Array.from({ length: count }).map((_, i) => (
                <svg key={i} className="w-4 h-4 text-[#6C63FF]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
}

function TestimonialCard({ t, delay = 0 }: { t: typeof testimonials[0]; delay?: number }) {
    return (
        <motion.div
            className="bg-canvas-subtle border border-line rounded-2xl p-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay }}
            whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}
        >
            <StarRating count={t.rating} />
            <p className="text-ink-secondary mb-6 leading-relaxed text-sm">&ldquo;{t.content}&rdquo;</p>
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-line-strong" />
                <div>
                    <p className="font-semibold text-ink text-sm">{t.name}</p>
                    <p className="text-xs text-ink-muted">{t.role}</p>
                </div>
            </div>
        </motion.div>
    );
}

export function TestimonialsSection() {
    return (
        <section className="py-24 px-8 max-w-7xl mx-auto">
            <motion.div
                className="mb-12"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <p className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
                    Testimonials
                </p>
                <h2 className="text-5xl md:text-6xl font-black mb-4 text-ink uppercase tracking-tight">
                    What My Clients Say
                </h2>
                <p className="text-ink-secondary max-w-xl">
                    Their trust and satisfaction motivate me to continue delivering designs
                    that make a real impact.
                </p>
            </motion.div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* 2 top testimonials */}
                <TestimonialCard t={testimonials[0]} delay={0} />
                <TestimonialCard t={testimonials[1]} delay={0.1} />

                {/* Stats card — spans 2 rows */}
                <motion.div
                    className="bg-ink text-canvas rounded-2xl p-8 md:row-span-2 flex flex-col justify-center"
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <p className="text-sm text-canvas-subtle mb-2">Happy clients worldwide</p>
                    <p className="text-8xl font-black mb-1 text-canvas">98%</p>
                    <p className="text-canvas-subtle text-sm">Client Satisfaction Rate</p>
                </motion.div>

                {/* Growth card */}
                <motion.div
                    className="rounded-2xl p-8 text-white"
                    style={{ backgroundColor: "#6C63FF" }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                >
                    <p className="text-sm text-purple-200 mb-2">
                        Work helped clients grow revenue by
                    </p>
                    <p className="text-7xl font-black">200%</p>
                    <p className="text-purple-200 text-sm mt-1">Growth</p>
                </motion.div>

                {/* Remaining testimonials */}
                <TestimonialCard t={testimonials[2]} delay={0.35} />
                <TestimonialCard t={testimonials[3]} delay={0.4} />
            </div>
        </section>
    );
}
