"use client";

import Image from "next/image";
import Link from "next/link";
import { Project } from "@/lib/types";
import { Section } from "@/components/layout/Section";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { projects } from "@/data/projects";

import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function TransitUpPage({ project }: { project: Project }) {
    const currentIndex = projects.findIndex((p) => p.slug === project.slug);
    const nextProject = projects[(currentIndex + 1) % projects.length];
    const [numPages, setNumPages] = useState<number>();

    function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
        setNumPages(numPages);
    }

    return (
        <div className="pt-20 md:pt-24 bg-black">
            {/* Hero */}
            <Section>
                <AnimatedSection>
                    <div className="flex flex-wrap gap-2 mb-4 justify-center">
                        {project.tags.map((tag) => (
                            <Badge key={tag} variant="category">{tag}</Badge>
                        ))}
                    </div>
                    <h1
                        className="text-display font-black max-w-4xl mb-4 text-center mx-auto"
                        style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                    >
                        {project.title}
                    </h1>
                    <p
                        className="text-body-lg max-w-2xl mb-8 text-center mx-auto"
                        style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}
                    >
                        {project.tagline}
                    </p>
                </AnimatedSection>
            </Section>

            {/* Seamless PDF Presentation */}
            <div className="w-full max-w-[1400px] mx-auto overflow-hidden">
                <Document
                    file="/images/projects/transit-up/presentation.pdf"
                    onLoadSuccess={onDocumentLoadSuccess}
                    className="flex flex-col items-center w-full"
                    loading={
                        <div className="h-96 flex items-center justify-center text-ink-secondary">
                            Loading presentation...
                        </div>
                    }
                >
                    {numPages && (
                        <>
                            {/* Page 1: Cover */}
                            <div className="w-full flex justify-center bg-white" style={{ marginBottom: "-1px" }}>
                                <Page pageNumber={1} className="w-full max-w-full" renderTextLayer={false} renderAnnotationLayer={false} width={1400} />
                            </div>

                            {/* Section: Overview & About */}
                            <Section tinted className="w-full bg-black max-w-[1400px]">
                                <AnimatedSection>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                        {[
                                            { label: "Role", value: "Logo & UI Designer" },
                                            { label: "Timeline", value: "2 weeks" },
                                            { label: "Platform", value: "Mobile App" },
                                            { label: "Tools", value: "Figma, Illustrator" },
                                        ].map((item) => (
                                            <div key={item.label}>
                                                <p className="text-eyebrow mb-2" style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}>
                                                    {item.label}
                                                </p>
                                                <p className="text-body font-medium" style={{ color: "var(--text-primary)", fontFamily: "var(--font-body)" }}>
                                                    {item.value}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </AnimatedSection>
                                <div className="max-w-3xl mx-auto mt-20">
                                    <AnimatedSection>
                                        <p className="text-eyebrow mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}>
                                            About the Project
                                        </p>
                                        <h2
                                            className="text-h1 font-bold mb-6"
                                            style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                                        >
                                            A fresh identity for urban mobility
                                        </h2>
                                        <p
                                            className="text-body-lg mb-6"
                                            style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}
                                        >
                                            Transit Up is a mobile application designed to simplify public transport ticket booking. The app helps users search for transportation options, book tickets, and manage their journeys, all in one place.
                                        </p>
                                        <p
                                            className="text-body mb-8"
                                            style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}
                                        >
                                            I was tasked with designing the logo and visual identity that would represent the brand across the app and marketing materials. The goal was to create something modern, trustworthy, and instantly recognizable in the transport space.
                                        </p>
                                    </AnimatedSection>
                                </div>
                            </Section>

                            {/* Pages 2 & 3: Colors & Icon */}
                            {[2, 3].map((pageNum) => (
                                <div key={`page_${pageNum}`} className="w-full flex justify-center bg-white" style={{ marginBottom: "-1px" }}>
                                    <Page pageNumber={pageNum} className="w-full max-w-full" renderTextLayer={false} renderAnnotationLayer={false} width={1400} />
                                </div>
                            ))}

                            {/* Section: Logo Concept */}
                            <Section className="w-full bg-black max-w-[1400px]">
                                <div className="max-w-3xl mx-auto">
                                    <AnimatedSection>
                                        <p className="text-eyebrow mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}>
                                            Logo Concept
                                        </p>
                                        <h2
                                            className="text-h1 font-bold mb-6"
                                            style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                                        >
                                            Every element tells a story
                                        </h2>
                                    </AnimatedSection>
                                    <AnimatedSection delay={0.08}>
                                        <div className="space-y-6">
                                            {[
                                                { icon: "🔼", title: "The Upward Arrow", body: "Integrated into the letter \"N\" of TRANSIT, the upward arrow symbolizes movement, progress, and the act of going somewhere." },
                                                { icon: "🚌", title: "The Bus Icon", body: "The letter \"U\" in \"UP\" incorporates a stylized bus icon, immediately communicating the transport focus of the app." },
                                                { icon: "🎨", title: "Color Palette", body: "A bold blue (#1B5FE3) was chosen as the primary color, conveying trust, reliability, and professionalism." },
                                                { icon: "✏️", title: "Typography", body: "A strong, bold typeface was selected for \"TRANSIT\" to convey stability, paired with a complementary weight for \"UP\"." },
                                            ].map((item, i) => (
                                                <div
                                                    key={i}
                                                    className="p-5 rounded-xl border border-white/10"
                                                    style={{ backgroundColor: "var(--bg-subtle)" }}
                                                >
                                                    <div className="flex items-start gap-4">
                                                        <span className="text-2xl mt-0.5">{item.icon}</span>
                                                        <div>
                                                            <h3 className="text-h2 font-semibold mb-2" style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>{item.title}</h3>
                                                            <p className="text-body" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>{item.body}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </AnimatedSection>
                                </div>
                            </Section>

                            {/* Pages 4 & 5: Logo variants & mockups */}
                            {[4, 5].map((pageNum) => (
                                <div key={`page_${pageNum}`} className="w-full flex justify-center bg-white" style={{ marginBottom: "-1px" }}>
                                    <Page pageNumber={pageNum} className="w-full max-w-full" renderTextLayer={false} renderAnnotationLayer={false} width={1400} />
                                </div>
                            ))}

                            {/* Section: Login Flow & Beyond */}
                            <Section tinted className="w-full bg-black max-w-[1400px]">
                                <div className="max-w-3xl mx-auto">
                                    <AnimatedSection>
                                        <p className="text-eyebrow mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}>
                                            Beyond the Logo
                                        </p>
                                        <h2
                                            className="text-h1 font-bold mb-6"
                                            style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                                        >
                                            Login & onboarding flow
                                        </h2>
                                        <p
                                            className="text-body-lg mb-8"
                                            style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}
                                        >
                                            Alongside the logo, I designed the onboarding and login screens for the app. The flow guides new users through a Welcome screen, a "How It Works" overview, and a clean Sign In form, all carrying the Transit Up visual identity.
                                        </p>
                                    </AnimatedSection>
                                </div>
                            </Section>

                            {/* Page 6: Screens */}
                            <div className="w-full flex justify-center bg-white" style={{ marginBottom: "-1px" }}>
                                <Page pageNumber={6} className="w-full max-w-full" renderTextLayer={false} renderAnnotationLayer={false} width={1400} />
                            </div>

                            {/* Section: Key Takeaways */}
                            <Section className="w-full bg-black max-w-[1400px]">
                                <div className="max-w-3xl mx-auto">
                                    <AnimatedSection>
                                        <p className="text-eyebrow mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}>
                                            Key Takeaways
                                        </p>
                                        <h2
                                            className="text-h1 font-bold mb-8"
                                            style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                                        >
                                            What I learned
                                        </h2>
                                    </AnimatedSection>
                                    <AnimatedSection delay={0.08}>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {[
                                                { title: "Symbols carry meaning", body: "Embedding recognizable icons (the bus, the arrow) directly into the letterforms made the logo self-explanatory without needing a tagline." },
                                                { title: "Simplicity scales", body: "A clean logo works at every size, from a small app icon to a large billboard. Keeping the design minimal ensured versatility." },
                                                { title: "Color builds trust", body: "Choosing blue was not just aesthetic. In the transport industry, blue communicates reliability and safety." },
                                                { title: "Identity beyond the mark", body: "Designing the onboarding screens alongside the logo ensured that the visual identity was consistent from the very first interaction." },
                                            ].map((item, i) => (
                                                <div
                                                    key={i}
                                                    className="p-5 rounded-xl border border-white/10"
                                                    style={{ backgroundColor: "var(--bg-primary)" }}
                                                >
                                                    <h3 className="text-body font-semibold mb-2" style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>{item.title}</h3>
                                                    <p className="text-caption" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>{item.body}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </AnimatedSection>
                                </div>
                            </Section>
                        </>
                    )}
                </Document>
            </div>

            {/* Next Project */}
            <Section>
                <AnimatedSection>
                    <div className="text-center mt-20">
                        <p className="text-eyebrow mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}>
                            Next Project
                        </p>
                        <h2
                            className="text-h1 font-bold mb-6"
                            style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                        >
                            {nextProject.title}
                        </h2>
                        <Button variant="primary" size="lg" href={`/work/${nextProject.slug}`}>
                            View Case Study
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
                                <path d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Button>
                    </div>
                </AnimatedSection>
            </Section>
        </div>
    );
}
