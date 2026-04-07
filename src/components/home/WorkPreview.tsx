"use client";

import Link from "next/link";
import { getFeaturedProjects } from "@/data/projects";
import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { CaseStudyCard } from "@/components/work/CaseStudyCard";

export function WorkPreview() {
    const featured = getFeaturedProjects().slice(0, 3);

    return (
        <Section tinted>
            <SectionHeader
                eyebrow="Selected Work"
                heading="Projects I'm proud of"
                subtext="A curated selection of design work spanning product, mobile, and web."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {featured.map((project, i) => (
                    <AnimatedSection key={project.id} delay={i * 0.08}>
                        <CaseStudyCard
                            project={project}
                            featured={i === 0}
                            priority={i === 0}
                        />
                    </AnimatedSection>
                ))}
            </div>

            <AnimatedSection delay={0.3}>
                <div className="mt-10 md:mt-14 text-center">
                    <Link
                        href="/work"
                        className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200"
                        style={{
                            color: "var(--accent)",
                            fontFamily: "var(--font-body)",
                        }}
                    >
                        View all work
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </Link>
                </div>
            </AnimatedSection>
        </Section>
    );
}
