"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import { projects, getProjectBySlug } from "@/data/projects";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { CountUp } from "@/components/case-study/CountUp";
import { Button } from "@/components/ui/Button";
import CPGDashboardPage from "@/components/case-study/cpg/CPGDashboardPage";
import TransitUpPage from "@/components/case-study/transit-up/TransitUpPage";

function parseNumericValue(value: string): {
    numeric: number;
    suffix: string;
    prefix: string;
} | null {
    const match = value.match(/^([^\d]*)(\d+\.?\d*)(.*)$/);
    if (!match) return null;
    return {
        prefix: match[1],
        numeric: parseFloat(match[2]),
        suffix: match[3],
    };
}

export default function CaseStudyPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = use(params);
    const project = getProjectBySlug(slug);

    if (slug === 'cpg-dashboard' && project) {
        return <CPGDashboardPage project={project} />;
    }

    if (slug === 'transit-up' && project) {
        return <TransitUpPage project={project} />;
    }

    if (!project || !project.caseStudy) notFound();

    const cs = project.caseStudy;
    const currentIndex = projects.findIndex((p) => p.slug === slug);
    const nextProject = projects[(currentIndex + 1) % projects.length];

    return (
        <div className="pt-20 md:pt-24">
            {/* Hero */}
            <Section>
                <AnimatedSection>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag) => (
                            <Badge key={tag} variant="category">
                                {tag}
                            </Badge>
                        ))}
                    </div>
                    <h1
                        className="text-display font-black max-w-4xl mb-4"
                        style={{
                            fontFamily: "var(--font-heading)",
                            color: "var(--text-primary)",
                        }}
                    >
                        {project.title}
                    </h1>
                    <p
                        className="text-body-lg max-w-2xl mb-3"
                        style={{
                            color: "var(--text-secondary)",
                            fontFamily: "var(--font-body)",
                        }}
                    >
                        {project.tagline}
                    </p>
                    <p
                        className="text-caption"
                        style={{
                            color: "var(--text-muted)",
                            fontFamily: "var(--font-body)",
                        }}
                    >
                        {project.year}
                    </p>
                </AnimatedSection>

                <AnimatedSection delay={0.1}>
                    <div
                        className="mt-10 rounded-2xl overflow-hidden"
                        style={{
                            aspectRatio: "16/9",
                            backgroundColor: "var(--bg-subtle)",
                        }}
                    >
                        <Image
                            src={project.heroImage}
                            alt={project.title}
                            width={1400}
                            height={788}
                            priority
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                const target = e.currentTarget.parentElement;
                                if (target) {
                                    target.style.background = `linear-gradient(135deg, var(--accent-soft) 0%, var(--bg-subtle) 100%)`;
                                }
                                e.currentTarget.style.display = "none";
                            }}
                        />
                    </div>
                </AnimatedSection>
            </Section>

            {/* Overview */}
            <Section tinted>
                <AnimatedSection>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: "Role", value: cs.overview.role },
                            { label: "Timeline", value: cs.overview.timeline },
                            { label: "Platform", value: cs.overview.platform },
                            {
                                label: "Tools",
                                value: cs.overview.tools.join(", "),
                            },
                        ].map((item) => (
                            <div key={item.label}>
                                <p
                                    className="text-eyebrow mb-2"
                                    style={{
                                        color: "var(--accent)",
                                        fontFamily: "var(--font-body)",
                                    }}
                                >
                                    {item.label}
                                </p>
                                <p
                                    className="text-body font-medium"
                                    style={{
                                        color: "var(--text-primary)",
                                        fontFamily: "var(--font-body)",
                                    }}
                                >
                                    {item.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </AnimatedSection>
            </Section>

            {/* Problem */}
            <Section>
                <div className="max-w-3xl mx-auto">
                    <AnimatedSection>
                        <p
                            className="text-eyebrow mb-3"
                            style={{
                                color: "var(--accent)",
                                fontFamily: "var(--font-body)",
                            }}
                        >
                            The Challenge
                        </p>
                        <h2
                            className="text-h1 font-bold mb-6"
                            style={{
                                fontFamily: "var(--font-heading)",
                                color: "var(--text-primary)",
                            }}
                        >
                            {cs.problem.headline}
                        </h2>
                        <p
                            className="text-body-lg mb-8"
                            style={{
                                color: "var(--text-secondary)",
                                fontFamily: "var(--font-body)",
                            }}
                        >
                            {cs.problem.body}
                        </p>
                    </AnimatedSection>

                    <AnimatedSection delay={0.08}>
                        <div
                            className="p-6 rounded-xl"
                            style={{
                                backgroundColor: "var(--bg-subtle)",
                                border: "1px solid var(--border)",
                            }}
                        >
                            <p
                                className="text-caption font-semibold mb-3 uppercase tracking-wider"
                                style={{
                                    color: "var(--text-muted)",
                                    fontFamily: "var(--font-body)",
                                }}
                            >
                                Key Pain Points
                            </p>
                            <ul className="space-y-2">
                                {cs.problem.painPoints.map((point, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-3 text-body"
                                        style={{
                                            color: "var(--text-primary)",
                                            fontFamily: "var(--font-body)",
                                        }}
                                    >
                                        <span
                                            className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                                            style={{ backgroundColor: "var(--accent)" }}
                                        />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </AnimatedSection>
                </div>
            </Section>

            {/* Research */}
            <Section tinted>
                <div className="max-w-3xl mx-auto">
                    <AnimatedSection>
                        <p
                            className="text-eyebrow mb-3"
                            style={{
                                color: "var(--accent)",
                                fontFamily: "var(--font-body)",
                            }}
                        >
                            Research & Insights
                        </p>
                        <h2
                            className="text-h1 font-bold mb-6"
                            style={{
                                fontFamily: "var(--font-heading)",
                                color: "var(--text-primary)",
                            }}
                        >
                            What we discovered
                        </h2>
                    </AnimatedSection>

                    <AnimatedSection delay={0.08}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                            {cs.research.methods.map((method, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-3 p-4 rounded-lg"
                                    style={{
                                        backgroundColor: "var(--bg-primary)",
                                        border: "1px solid var(--border)",
                                    }}
                                >
                                    <span
                                        className="w-2 h-2 rounded-full shrink-0"
                                        style={{ backgroundColor: "var(--accent)" }}
                                    />
                                    <span
                                        className="text-body"
                                        style={{
                                            color: "var(--text-primary)",
                                            fontFamily: "var(--font-body)",
                                        }}
                                    >
                                        {method}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>

                    {cs.research.metrics && cs.research.metrics.length > 0 && (
                        <AnimatedSection delay={0.16}>
                            <div className="grid grid-cols-2 gap-6">
                                {cs.research.metrics.map((metric, i) => {
                                    const parsed = parseNumericValue(metric.value);
                                    return (
                                        <div
                                            key={i}
                                            className="text-center p-6 rounded-xl"
                                            style={{
                                                backgroundColor: "var(--bg-primary)",
                                                border: "1px solid var(--border)",
                                            }}
                                        >
                                            <p
                                                className="text-3xl md:text-4xl font-black mb-2"
                                                style={{
                                                    fontFamily: "var(--font-heading)",
                                                    color: "var(--accent)",
                                                }}
                                            >
                                                {parsed ? (
                                                    <CountUp
                                                        target={parsed.numeric}
                                                        prefix={parsed.prefix}
                                                        suffix={parsed.suffix}
                                                    />
                                                ) : (
                                                    metric.value
                                                )}
                                            </p>
                                            <p
                                                className="text-caption"
                                                style={{
                                                    color: "var(--text-secondary)",
                                                    fontFamily: "var(--font-body)",
                                                }}
                                            >
                                                {metric.label}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </AnimatedSection>
                    )}
                </div>
            </Section>

            {/* Strategy */}
            <Section>
                <div className="max-w-3xl mx-auto">
                    <AnimatedSection>
                        <p
                            className="text-eyebrow mb-3"
                            style={{
                                color: "var(--accent)",
                                fontFamily: "var(--font-body)",
                            }}
                        >
                            Strategy & Decisions
                        </p>
                        <h2
                            className="text-h1 font-bold mb-4"
                            style={{
                                fontFamily: "var(--font-heading)",
                                color: "var(--text-primary)",
                            }}
                        >
                            How we solved it
                        </h2>
                        <p
                            className="text-body-lg mb-8"
                            style={{
                                color: "var(--text-secondary)",
                                fontFamily: "var(--font-body)",
                            }}
                        >
                            {cs.strategy.summary}
                        </p>
                    </AnimatedSection>

                    <div className="space-y-4">
                        {cs.strategy.decisions.map((decision, i) => (
                            <AnimatedSection key={i} delay={i * 0.08}>
                                <div
                                    className="p-5 rounded-xl"
                                    style={{
                                        backgroundColor: "var(--bg-subtle)",
                                        border: "1px solid var(--border)",
                                    }}
                                >
                                    <h3
                                        className="text-h2 font-semibold mb-2"
                                        style={{
                                            fontFamily: "var(--font-heading)",
                                            color: "var(--text-primary)",
                                        }}
                                    >
                                        {decision.title}
                                    </h3>
                                    <p
                                        className="text-body"
                                        style={{
                                            color: "var(--text-secondary)",
                                            fontFamily: "var(--font-body)",
                                        }}
                                    >
                                        {decision.rationale}
                                    </p>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </Section>

            {/* Wireframes */}
            {cs.wireframes.length > 0 && (
                <Section tinted>
                    <AnimatedSection>
                        <p
                            className="text-eyebrow mb-3"
                            style={{
                                color: "var(--accent)",
                                fontFamily: "var(--font-body)",
                            }}
                        >
                            Wireframes
                        </p>
                        <h2
                            className="text-h1 font-bold mb-8"
                            style={{
                                fontFamily: "var(--font-heading)",
                                color: "var(--text-primary)",
                            }}
                        >
                            Early explorations
                        </h2>
                    </AnimatedSection>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {cs.wireframes.map((img, i) => (
                            <AnimatedSection key={i} delay={i * 0.08}>
                                <div
                                    className="rounded-xl overflow-hidden"
                                    style={{
                                        aspectRatio: "4/3",
                                        backgroundColor: "var(--bg-primary)",
                                        border: "1px solid var(--border)",
                                    }}
                                >
                                    <Image
                                        src={img.src}
                                        alt={img.alt}
                                        width={800}
                                        height={600}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            const target = e.currentTarget.parentElement;
                                            if (target) {
                                                target.style.background = `linear-gradient(135deg, var(--accent-soft) 0%, var(--bg-subtle) 100%)`;
                                            }
                                            e.currentTarget.style.display = "none";
                                        }}
                                    />
                                </div>
                                {img.caption && (
                                    <p
                                        className="text-caption mt-2"
                                        style={{
                                            color: "var(--text-muted)",
                                            fontFamily: "var(--font-body)",
                                        }}
                                    >
                                        {img.caption}
                                    </p>
                                )}
                            </AnimatedSection>
                        ))}
                    </div>
                </Section>
            )}

            {/* Final UI */}
            {cs.finalUI.length > 0 && (
                <Section>
                    <AnimatedSection>
                        <p
                            className="text-eyebrow mb-3"
                            style={{
                                color: "var(--accent)",
                                fontFamily: "var(--font-body)",
                            }}
                        >
                            Final Design
                        </p>
                        <h2
                            className="text-h1 font-bold mb-8"
                            style={{
                                fontFamily: "var(--font-heading)",
                                color: "var(--text-primary)",
                            }}
                        >
                            The finished product
                        </h2>
                    </AnimatedSection>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {cs.finalUI.map((img, i) => (
                            <AnimatedSection key={i} delay={i * 0.08}>
                                <div
                                    className="rounded-xl overflow-hidden"
                                    style={{
                                        aspectRatio: "4/3",
                                        backgroundColor: "var(--bg-subtle)",
                                    }}
                                >
                                    <Image
                                        src={img.src}
                                        alt={img.alt}
                                        width={800}
                                        height={600}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            const target = e.currentTarget.parentElement;
                                            if (target) {
                                                target.style.background = `linear-gradient(135deg, var(--accent-soft) 0%, var(--bg-subtle) 100%)`;
                                            }
                                            e.currentTarget.style.display = "none";
                                        }}
                                    />
                                </div>
                                {img.caption && (
                                    <p
                                        className="text-caption mt-2"
                                        style={{
                                            color: "var(--text-muted)",
                                            fontFamily: "var(--font-body)",
                                        }}
                                    >
                                        {img.caption}
                                    </p>
                                )}
                            </AnimatedSection>
                        ))}
                    </div>
                </Section>
            )}

            {/* Impact */}
            <Section tinted>
                <div className="max-w-3xl mx-auto">
                    <AnimatedSection>
                        <p
                            className="text-eyebrow mb-3"
                            style={{
                                color: "var(--accent)",
                                fontFamily: "var(--font-body)",
                            }}
                        >
                            Impact
                        </p>
                        <h2
                            className="text-h1 font-bold mb-8"
                            style={{
                                fontFamily: "var(--font-heading)",
                                color: "var(--text-primary)",
                            }}
                        >
                            Results that matter
                        </h2>
                    </AnimatedSection>

                    <AnimatedSection delay={0.08}>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                            {cs.impact.metrics.map((metric, i) => {
                                const parsed = parseNumericValue(metric.value);
                                return (
                                    <div
                                        key={i}
                                        className="text-center p-6 rounded-xl"
                                        style={{
                                            backgroundColor: "var(--bg-primary)",
                                            border: "1px solid var(--border)",
                                        }}
                                    >
                                        <p
                                            className="text-3xl md:text-4xl font-black mb-2"
                                            style={{
                                                fontFamily: "var(--font-heading)",
                                                color: "var(--accent)",
                                            }}
                                        >
                                            {parsed ? (
                                                <CountUp
                                                    target={parsed.numeric}
                                                    prefix={parsed.prefix}
                                                    suffix={parsed.suffix}
                                                />
                                            ) : (
                                                metric.value
                                            )}
                                        </p>
                                        <p
                                            className="text-caption"
                                            style={{
                                                color: "var(--text-secondary)",
                                                fontFamily: "var(--font-body)",
                                            }}
                                        >
                                            {metric.label}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </AnimatedSection>

                    <AnimatedSection delay={0.16}>
                        <div className="space-y-3">
                            {cs.impact.qualitative.map((quote, i) => (
                                <div
                                    key={i}
                                    className="flex items-start gap-3 p-4 rounded-lg"
                                    style={{
                                        backgroundColor: "var(--bg-primary)",
                                        border: "1px solid var(--border)",
                                    }}
                                >
                                    <span
                                        className="text-xl mt-0.5"
                                        style={{ color: "var(--accent)" }}
                                    >
                                        &ldquo;
                                    </span>
                                    <p
                                        className="text-body italic"
                                        style={{
                                            color: "var(--text-secondary)",
                                            fontFamily: "var(--font-body)",
                                        }}
                                    >
                                        {quote}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </Section>

            {/* Next Project */}
            <Section>
                <AnimatedSection>
                    <div className="text-center">
                        <p
                            className="text-eyebrow mb-3"
                            style={{
                                color: "var(--accent)",
                                fontFamily: "var(--font-body)",
                            }}
                        >
                            Next Project
                        </p>
                        <h2
                            className="text-h1 font-bold mb-6"
                            style={{
                                fontFamily: "var(--font-heading)",
                                color: "var(--text-primary)",
                            }}
                        >
                            {nextProject.title}
                        </h2>
                        <Button variant="primary" size="lg" href={`/work/${nextProject.slug}`}>
                            View Case Study
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="ml-1"
                            >
                                <path
                                    d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </Button>
                    </div>
                </AnimatedSection>
            </Section>
        </div>
    );
}
