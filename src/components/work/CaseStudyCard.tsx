"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Project } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";

interface CaseStudyCardProps {
    project: Project;
    featured?: boolean;
    priority?: boolean;
}

export function CaseStudyCard({
    project,
    featured = false,
    priority = false,
}: CaseStudyCardProps) {
    return (
        <Link href={`/work/${project.slug}`}>
            <motion.article
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ duration: 0.2, ease: [0, 0, 0.2, 1] }}
                className="group cursor-pointer rounded-2xl overflow-hidden"
                style={{
                    boxShadow: "var(--shadow-card)",
                    backgroundColor: "var(--bg-primary)",
                }}
                onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow =
                        "var(--shadow-card-hover)";
                }}
                onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow =
                        "var(--shadow-card)";
                }}
            >
                {/* Image */}
                <div
                    className="overflow-hidden"
                    style={{
                        aspectRatio: featured ? "16/10" : "16/9",
                        backgroundColor: "var(--bg-subtle)",
                    }}
                >
                    <motion.div
                        whileHover={{ scale: 1.04 }}
                        transition={{ duration: 0.4, ease: [0, 0, 0.2, 1] }}
                        className="w-full h-full"
                    >
                        <Image
                            src={project.thumbnail}
                            alt={project.title}
                            width={800}
                            height={500}
                            priority={priority}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                // If image fails to load, show a gradient placeholder
                                const target = e.currentTarget.parentElement;
                                if (target) {
                                    target.style.background = `linear-gradient(135deg, var(--accent-soft) 0%, var(--bg-subtle) 100%)`;
                                }
                                e.currentTarget.style.display = "none";
                            }}
                        />
                    </motion.div>
                </div>

                {/* Content */}
                <div className="p-5 md:p-6">
                    <div className="flex items-center gap-2 mb-3">
                        <span
                            className="text-caption font-medium"
                            style={{
                                color: "var(--text-muted)",
                                fontFamily: "var(--font-body)",
                            }}
                        >
                            {project.year}
                        </span>
                    </div>

                    <h3
                        className="text-h2 font-semibold mb-2"
                        style={{
                            fontFamily: "var(--font-heading)",
                            color: "var(--text-primary)",
                        }}
                    >
                        {project.title}
                    </h3>

                    <p
                        className="text-body mb-4"
                        style={{
                            color: "var(--text-secondary)",
                            fontFamily: "var(--font-body)",
                        }}
                    >
                        {project.tagline}
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <Badge key={tag} variant="category">
                                {tag}
                            </Badge>
                        ))}
                    </div>
                </div>
            </motion.article>
        </Link>
    );
}
