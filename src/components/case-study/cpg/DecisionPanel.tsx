import React from "react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

interface DecisionPanelProps {
    number: string;
    label: string;
    context: string;
    options: {
        title: string;
        chosen: boolean;
    }[];
    rationale: string;
    // beforeImage and afterImage kept for API compatibility but no longer rendered
    beforeImage?: string;
    afterImage?: string;
    beforeAlt?: string;
    afterAlt?: string;
}

export function DecisionPanel({
    number,
    label,
    context,
    options,
    rationale,
}: DecisionPanelProps) {
    return (
        <div className="w-full flex flex-col mb-24 last:mb-0">
            <AnimatedSection>
                <div className="flex items-center gap-4 mb-4">
                    <span
                        className="flex items-center justify-center w-8 h-8 rounded-full text-caption font-bold"
                        style={{ backgroundColor: "var(--accent-cpg)", color: "white" }}
                    >
                        {number}
                    </span>
                    <h3
                        className="text-h2 font-bold"
                        style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)" }}
                    >
                        {label}
                    </h3>
                </div>
                <p
                    className="text-body-lg mb-8 max-w-3xl"
                    style={{ fontFamily: "'DM Sans', var(--font-body)", color: "var(--text-secondary)" }}
                >
                    {context}
                </p>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {options.map((opt, i) => (
                        <div
                            key={i}
                            className={`p-4 rounded-xl border ${opt.chosen ? "" : "opacity-60 grayscale"}`}
                            style={{
                                backgroundColor: opt.chosen ? "var(--bg-elevated)" : "var(--bg-surface)",
                                borderColor: opt.chosen ? "var(--accent-cpg)" : "var(--bg-border)",
                                borderLeftWidth: opt.chosen ? "4px" : "1px",
                            }}
                        >
                            <span
                                className="text-caption font-mono uppercase tracking-widest mb-2 block"
                                style={{ color: opt.chosen ? "var(--accent-cpg)" : "var(--text-muted)" }}
                            >
                                Option {String.fromCharCode(65 + i)}
                            </span>
                            <p
                                className={`text-body font-medium ${!opt.chosen ? "line-through" : ""}`}
                                style={{ color: "var(--text-primary)" }}
                            >
                                {opt.title}
                            </p>
                        </div>
                    ))}
                </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
                <div className="p-6 rounded-2xl" style={{ backgroundColor: "var(--bg-elevated)" }}>
                    <p className="text-caption uppercase font-bold tracking-widest mb-3" style={{ color: "var(--accent-cpg)" }}>
                        Why we chose this
                    </p>
                    <p className="text-body leading-relaxed max-w-3xl" style={{ color: "var(--text-primary)" }}>
                        {rationale}
                    </p>
                </div>
            </AnimatedSection>
        </div>
    );
}
