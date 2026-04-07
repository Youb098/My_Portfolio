"use client";

import { projects } from "@/data/projects";
import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { CaseStudyCard } from "@/components/work/CaseStudyCard";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function WorkPage() {
    const { t } = useLanguage();
    return (
        <div className="pt-20 md:pt-24">
            <Section>
                <SectionHeader
                    eyebrow={t.work.eyebrow}
                    heading={t.work.heading}
                    subtext={t.work.subtext}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {projects.map((project, i) => (
                        <AnimatedSection key={project.id} delay={Math.min(i * 0.08, 0.24)}>
                            <CaseStudyCard project={project} priority={i === 0} />
                        </AnimatedSection>
                    ))}
                </div>
            </Section>
        </div>
    );
}
