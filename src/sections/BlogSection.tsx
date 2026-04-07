"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const articles = [
    {
        id: 1,
        title: "5 DESIGN TRENDS THAT WILL DEFINE 2025",
        category: "Insights",
        date: "Apr 30, 2025",
        description:
            "Explore the top design trends for 2025 that will influence web, UI/UX, and branding projects around the world.",
        image: "/images/projects/saas-hero.jpg",
    },
    {
        id: 2,
        title: "HOW TO STREAMLINE YOUR DESIGN WORKFLOW",
        category: "Tutorials",
        date: "Apr 27, 2025",
        description:
            "Practical strategies to improve your design process, save time, and consistently deliver quality work to your clients.",
        image: "/images/projects/fintech-hero.jpg",
    },
];

export function BlogSection() {
    return (
        <section id="blog" className="py-24 px-8 max-w-7xl mx-auto">
            <motion.div
                className="mb-12"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <p className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
                    Blog
                </p>
                <h2 className="text-5xl md:text-6xl font-black mb-4 text-ink uppercase tracking-tight">
                    Design Insights & Ideas
                </h2>
                <p className="text-ink-secondary max-w-xl">
                    From design trends to creative processes, articles to help you
                    elevate your craft and spark new ideas.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {articles.map((article, index) => (
                    <motion.article
                        key={article.id}
                        className="group cursor-pointer"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        {/* Image */}
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-canvas-subtle border border-line">
                            <motion.div
                                className="w-full h-full"
                                whileHover={{ scale: 1.04 }}
                                transition={{ duration: 0.6 }}
                            >
                                <Image
                                    src={article.image}
                                    alt={article.title}
                                    fill
                                    className="object-cover"
                                />
                            </motion.div>

                            {/* Hover Arrow */}
                            <motion.div
                                className="absolute bottom-4 right-4 w-11 h-11 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-accent"
                            >
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </motion.div>
                        </div>

                        {/* Meta */}
                        < div className="flex items-center gap-3 mb-3" >
                            <span className="px-3 py-1 rounded-full text-xs font-semibold text-accent bg-accent-soft">
                                {article.category}
                            </span>
                            <span className="text-ink-muted text-sm">{article.date}</span>
                        </div>

                        <h3 className="text-2xl font-black mb-2 text-ink uppercase tracking-tight group-hover:text-accent transition-colors">
                            {article.title}
                        </h3>
                        <p className="text-ink-secondary text-sm leading-relaxed">{article.description}</p>
                    </motion.article>
                ))
                }
            </div >

            <motion.div
                className="flex justify-center mt-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <Link
                    href="/work"
                    className="px-8 py-3 rounded-full text-sm font-semibold border border-ink text-ink hover:bg-ink hover:text-canvas transition-colors"
                >
                    BROWSE ALL INSIGHTS
                </Link>
            </motion.div>
        </section >
    );
}
