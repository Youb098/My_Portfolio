"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAllProjects } from "@/data/projects";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const projects = getAllProjects();

function ProjectCard({ project, index }: { project: ReturnType<typeof getAllProjects>[0]; index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"],
    });

    const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.92, 1, 1, 0.92]);
    const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.4, 1, 1, 0.4]);

    return (
        <motion.div
            ref={cardRef}
            className="sticky mb-8"
            style={{
                top: `${80 + index * 24}px`,
                scale,
                opacity,
                zIndex: index + 1,
            }}
        >
            <Link href={`/work/${project.slug}`}>
                <motion.div
                    className="relative w-full rounded-3xl overflow-hidden cursor-pointer group"
                    style={{ aspectRatio: "16/9", backgroundColor: "#1a1a1a" }}
                    whileHover={{ scale: 1.015 }}
                    transition={{ duration: 0.4 }}
                >
                    <Image
                        src={project.heroImage}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
                        <motion.span
                            className="px-4 py-1.5 rounded-full text-sm font-medium mb-5 bg-accent text-canvas"
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            {project.tags[0]}
                        </motion.span>
                        <motion.h3
                            className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4"
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.08 }}
                        >
                            {project.title}
                        </motion.h3>
                        <motion.p
                            className="max-w-lg text-white/75 text-base"
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.16 }}
                        >
                            {project.tagline}
                        </motion.p>
                    </div>

                    {/* Arrow button */}
                    <motion.div
                        className="absolute bottom-6 right-6 w-12 h-12 rounded-full flex items-center justify-center bg-accent text-canvas"
                        whileHover={{ scale: 1.15, rotate: 45 }}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </motion.div>
                </motion.div>
            </Link>
        </motion.div>
    );
}

export function ProjectsSection() {
    const { t } = useLanguage();

    return (
        <section id="projects" className="py-24 px-8 max-w-6xl mx-auto">
            <motion.div
                className="mb-12"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <p className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
                    {t.projects.subtitle}
                </p>
                <h2 className="text-5xl md:text-6xl font-black mb-4 text-ink uppercase tracking-tight">
                    {t.projects.title}
                </h2>
            </motion.div>

            <div className="space-y-0">
                {projects.map((project, index) => (
                    <ProjectCard key={project.slug} project={project} index={index} />
                ))}
            </div>

            <motion.div
                className="flex justify-center mt-24"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <Link
                    href="/work"
                    className="px-8 py-3 rounded-full text-sm font-semibold border border-ink text-ink hover:bg-ink hover:text-canvas transition-colors uppercase"
                >
                    {t.projects.viewAll}
                </Link>
            </motion.div>
        </section>
    );
}
