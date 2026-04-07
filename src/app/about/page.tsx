"use client";

import { Section } from "@/components/layout/Section";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { ContactCTA } from "@/components/contact/ContactCTA";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function AboutPage() {
    const { t } = useLanguage();
    const at = t.aboutPage;

    return (
        <div className="pt-20 md:pt-24">
            {/* Bio Section */}
            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
                    <AnimatedSection>
                        <div
                            className="aspect-[4/5] rounded-2xl overflow-hidden"
                            style={{
                                backgroundColor: "var(--bg-subtle)",
                                background: "linear-gradient(135deg, var(--accent-soft) 0%, var(--bg-subtle) 100%)",
                            }}
                        >
                            <div className="relative w-full h-full flex items-center justify-center">
                                <Image
                                    src="/images/about-portrait.png"
                                    alt="Ayoub Khechab"
                                    fill
                                    className="object-cover"
                                    placeholder="blur"
                                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="
                                />
                            </div>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection delay={0.08}>
                        <p
                            className="text-eyebrow mb-3"
                            style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}
                        >
                            {at.eyebrow}
                        </p>
                        <h1
                            className="text-display font-black mb-6"
                            style={{
                                fontFamily: "var(--font-heading)",
                                color: "var(--text-primary)",
                            }}
                        >
                            {at.heading}
                        </h1>
                        <div className="space-y-4">
                            <p
                                className="text-body-lg"
                                style={{
                                    color: "var(--text-secondary)",
                                    fontFamily: "var(--font-body)",
                                }}
                            >
                                {at.bio1}
                            </p>
                            <p
                                className="text-body"
                                style={{
                                    color: "var(--text-secondary)",
                                    fontFamily: "var(--font-body)",
                                }}
                            >
                                {at.bio2}
                            </p>
                            <p
                                className="text-body"
                                style={{
                                    color: "var(--text-secondary)",
                                    fontFamily: "var(--font-body)",
                                }}
                            >
                                {at.bio3}
                            </p>
                            {/* Availability Banner */}
                            <div
                                className="mt-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-sm font-medium"
                                style={{
                                    backgroundColor: "var(--accent-soft)",
                                    color: "var(--accent)",
                                    border: "1px solid var(--accent-muted)",
                                }}
                            >
                                <span className="relative flex h-2.5 w-2.5">
                                    <span
                                        className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                                        style={{ backgroundColor: "#22c55e" }}
                                    />
                                    <span
                                        className="relative inline-flex rounded-full h-2.5 w-2.5"
                                        style={{ backgroundColor: "#22c55e" }}
                                    />
                                </span>
                                {at.availability}
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </Section>

            {/* Languages */}
            <Section tinted>
                <AnimatedSection>
                    <p
                        className="text-eyebrow mb-3"
                        style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}
                    >
                        {at.langEyebrow}
                    </p>
                    <h2
                        className="text-h1 font-bold mb-10"
                        style={{
                            fontFamily: "var(--font-heading)",
                            color: "var(--text-primary)",
                        }}
                    >
                        {at.langTitle}
                    </h2>
                </AnimatedSection>

                <div className="flex flex-wrap gap-4">
                    {at.languages.map((lang, i) => (
                        <AnimatedSection key={lang.name} delay={i * 0.08}>
                            <div
                                className="flex items-center gap-3 px-6 py-4 rounded-xl transition-all duration-200 cursor-default"
                                style={{
                                    backgroundColor: "var(--bg-primary)",
                                    border: "1px solid var(--border)",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = "var(--accent-muted)";
                                    e.currentTarget.style.transform = "translateY(-2px)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = "var(--border)";
                                    e.currentTarget.style.transform = "translateY(0)";
                                }}
                            >
                                <span
                                    className="text-lg font-bold"
                                    style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                                >
                                    {lang.name}
                                </span>
                                <span
                                    className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                                    style={{
                                        backgroundColor: "var(--accent-soft)",
                                        color: "var(--accent)",
                                    }}
                                >
                                    {lang.level}
                                </span>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </Section>

            {/* Experience Section */}
            <Section>
                <AnimatedSection>
                    <p
                        className="text-eyebrow mb-3"
                        style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}
                    >
                        {at.expEyebrow}
                    </p>
                    <h2
                        className="text-h1 font-bold mb-10"
                        style={{
                            fontFamily: "var(--font-heading)",
                            color: "var(--text-primary)",
                        }}
                    >
                        {at.expTitle}
                    </h2>
                </AnimatedSection>

                <div className="flex flex-col">
                    {at.experience.map((job, i) => (
                        <AnimatedSection key={i} delay={i * 0.1}>
                            <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-12 py-10 border-b last:border-0" style={{ borderColor: "var(--border)" }}>
                                <div>
                                    <p className="text-sm font-semibold mb-1" style={{ color: "var(--accent)" }}>{job.period}</p>
                                    <p className="text-xs uppercase tracking-wider font-medium" style={{ color: "var(--text-muted)" }}>{job.mode}</p>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black mb-1" style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>{job.company}</h3>
                                    <p className="text-sm font-semibold uppercase tracking-wider mb-5" style={{ color: "var(--text-secondary)" }}>{job.role}</p>
                                    <ul className="space-y-3">
                                        {job.bullets.map((bullet, j) => (
                                            <li key={j} className="text-body relative pl-5" style={{ color: "var(--text-secondary)" }}>
                                                <span className="absolute left-0 top-0 text-accent">•</span>
                                                {bullet}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </Section>

            {/* My Process */}
            <Section tinted>
                <AnimatedSection>
                    <p
                        className="text-eyebrow mb-3"
                        style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}
                    >
                        {at.processEyebrow}
                    </p>
                    <h2
                        className="text-h1 font-bold mb-10"
                        style={{
                            fontFamily: "var(--font-heading)",
                            color: "var(--text-primary)",
                        }}
                    >
                        {at.processTitle}
                    </h2>
                </AnimatedSection>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {at.processSteps.map((step, i) => (
                        <AnimatedSection key={step.number} delay={i * 0.08}>
                            <div
                                className="relative p-6 rounded-xl h-full transition-all duration-200 group cursor-default"
                                style={{
                                    backgroundColor: "var(--bg-primary)",
                                    border: "1px solid var(--border)",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = "var(--accent-muted)";
                                    e.currentTarget.style.transform = "translateY(-4px)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = "var(--border)";
                                    e.currentTarget.style.transform = "translateY(0)";
                                }}
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="text-2xl">{step.icon}</span>
                                    <span
                                        className="text-xs font-bold tracking-widest"
                                        style={{ color: "var(--accent-muted)" }}
                                    >
                                        {step.number}
                                    </span>
                                </div>
                                <h3
                                    className="text-lg font-bold mb-2"
                                    style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                                >
                                    {step.title}
                                </h3>
                                <p
                                    className="text-sm leading-relaxed"
                                    style={{ color: "var(--text-secondary)" }}
                                >
                                    {step.description}
                                </p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </Section>

            {/* Skills */}
            <Section tinted>
                <AnimatedSection>
                    <p
                        className="text-eyebrow mb-3"
                        style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}
                    >
                        {at.skillsEyebrow}
                    </p>
                    <h2
                        className="text-h1 font-bold mb-10"
                        style={{
                            fontFamily: "var(--font-heading)",
                            color: "var(--text-primary)",
                        }}
                    >
                        {at.skillsTitle}
                    </h2>
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {at.skills.map((category, i) => (
                        <AnimatedSection key={category.group} delay={i * 0.08}>
                            <div
                                className="p-6 rounded-xl h-full"
                                style={{
                                    backgroundColor: "var(--bg-primary)",
                                    border: "1px solid var(--border)",
                                }}
                            >
                                <h3
                                    className="text-h2 font-semibold mb-4"
                                    style={{
                                        fontFamily: "var(--font-heading)",
                                        color: "var(--text-primary)",
                                    }}
                                >
                                    {category.group}
                                </h3>
                                <ul className="space-y-2">
                                    {category.items.map((skill) => (
                                        <li
                                            key={skill}
                                            className="flex items-center gap-2 text-body"
                                            style={{
                                                color: "var(--text-secondary)",
                                                fontFamily: "var(--font-body)",
                                            }}
                                        >
                                            <span
                                                className="w-1.5 h-1.5 rounded-full shrink-0"
                                                style={{ backgroundColor: "var(--accent)" }}
                                            />
                                            {skill}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </Section>

            {/* Tools */}
            <Section>
                <AnimatedSection>
                    <p
                        className="text-eyebrow mb-3"
                        style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}
                    >
                        {at.toolsEyebrow}
                    </p>
                    <h2
                        className="text-h1 font-bold mb-10"
                        style={{
                            fontFamily: "var(--font-heading)",
                            color: "var(--text-primary)",
                        }}
                    >
                        {at.toolsTitle}
                    </h2>
                </AnimatedSection>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {at.tools.map((tool, i) => (
                        <AnimatedSection key={tool} delay={Math.min(i * 0.06, 0.24)}>
                            <div
                                className="flex items-center justify-center p-5 rounded-xl text-center transition-all duration-200 cursor-default"
                                style={{
                                    backgroundColor: "var(--bg-subtle)",
                                    border: "1px solid var(--border)",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = "var(--accent-muted)";
                                    e.currentTarget.style.backgroundColor = "var(--accent-soft)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = "var(--border)";
                                    e.currentTarget.style.backgroundColor = "var(--bg-subtle)";
                                }}
                            >
                                <span
                                    className="font-medium text-body"
                                    style={{
                                        color: "var(--text-primary)",
                                        fontFamily: "var(--font-body)",
                                    }}
                                >
                                    {tool}
                                </span>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </Section>

            {/* Fun Facts / Personal Touch */}
            <Section tinted>
                <AnimatedSection>
                    <p
                        className="text-eyebrow mb-3"
                        style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}
                    >
                        {at.funEyebrow}
                    </p>
                    <h2
                        className="text-h1 font-bold mb-10"
                        style={{
                            fontFamily: "var(--font-heading)",
                            color: "var(--text-primary)",
                        }}
                    >
                        {at.funTitle}
                    </h2>
                </AnimatedSection>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {at.funFacts.map((fact, i) => (
                        <AnimatedSection key={i} delay={i * 0.08}>
                            <div
                                className="flex gap-5 items-start p-6 rounded-xl transition-all duration-200 cursor-default"
                                style={{
                                    backgroundColor: "var(--bg-primary)",
                                    border: "1px solid var(--border)",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = "var(--accent-muted)";
                                    e.currentTarget.style.transform = "translateY(-2px)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = "var(--border)";
                                    e.currentTarget.style.transform = "translateY(0)";
                                }}
                            >
                                <span className="text-3xl shrink-0">{fact.emoji}</span>
                                <p
                                    className="text-body leading-relaxed"
                                    style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}
                                >
                                    {fact.text}
                                </p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </Section>

            <ContactCTA />
        </div>
    );
}
