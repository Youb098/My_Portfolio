"use client";
import React from "react";
import Image from "next/image";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export function ResponsiveFrames() {
    return (
        <AnimatedSection>
            <div className="flex flex-col lg:flex-row items-center lg:items-end justify-center gap-8 lg:gap-12 w-full mt-12 mb-12">

                {/* Desktop Frame */}
                <div className="flex flex-col items-center gap-4 w-full lg:w-3/5 shrink-0 z-10">
                    <div
                        className="w-full relative shadow-2xl overflow-hidden"
                        style={{
                            aspectRatio: "16/10",
                            backgroundColor: "var(--bg-elevated)",
                            border: "1px solid var(--bg-border)",
                            borderTopWidth: "16px",
                            borderBottomWidth: "16px",
                            borderRadius: "12px",
                            borderColor: "#333333"
                        }}
                    >
                        <Image
                            src="/images/projects/cpg-dashboard/Dashboard_Dark.png"
                            alt="Desktop Dashboard"
                            fill
                            className="object-cover object-left-top"
                        />
                    </div>
                    <span className="text-caption font-mono tracking-wide" style={{ color: "var(--text-secondary)" }}>Desktop 1440px</span>
                </div>

                {/* Tablet & Mobile Container */}
                <div className="flex items-end justify-center gap-6 lg:gap-10 w-full lg:w-2/5 shrink-0">

                    {/* Tablet Frame */}
                    <div className="flex flex-col items-center gap-4 w-[60%] shrink-0">
                        <div
                            className="w-full relative shadow-xl overflow-hidden"
                            style={{
                                aspectRatio: "3/4",
                                backgroundColor: "var(--bg-elevated)",
                                border: "12px solid #333333",
                                borderRadius: "20px"
                            }}
                        >
                            <Image
                                src="/images/projects/cpg-dashboard/Sourcing_Dark.png"
                                alt="Tablet Dashboard"
                                fill
                                className="object-cover object-left-top"
                            />
                        </div>
                        <span className="text-caption font-mono tracking-wide" style={{ color: "var(--text-secondary)" }}>Tablet 768px</span>
                    </div>

                    {/* Mobile Frame */}
                    <div className="flex flex-col items-center gap-4 w-[32%] shrink-0">
                        <div
                            className="w-full relative shadow-lg overflow-hidden"
                            style={{
                                aspectRatio: "9/19.5", /* iPhone proportion */
                                backgroundColor: "var(--bg-elevated)",
                                border: "8px solid #333333",
                                borderRadius: "24px"
                            }}
                        >
                            <Image
                                src="/images/projects/cpg-dashboard/Statistics_Dark.png"
                                alt="Mobile Dashboard"
                                fill
                                className="object-cover object-left-top"
                            />
                            {/* Mobile notch faux */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[45%] h-4 bg-[#333333] rounded-b-xl z-20"></div>
                        </div>
                        <span className="text-caption font-mono tracking-wide" style={{ color: "var(--text-secondary)" }}>Mobile 375px</span>
                    </div>

                </div>
            </div>
        </AnimatedSection>
    );
}
