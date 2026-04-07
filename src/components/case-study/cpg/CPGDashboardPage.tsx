"use client";

import Image from "next/image";
import { Project } from "@/lib/types";
import { Section } from "@/components/layout/Section";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

import { DecisionPanel } from "./DecisionPanel";
import { DesignSystemPanel } from "./DesignSystemPanel";
import { WorkflowMap } from "./WorkflowMap";
import { StatusButtonComparison } from "./StatusButtonComparison";

export default function CPGDashboardPage({ project }: { project: Project }) {
    return (
        <div className="pt-20 md:pt-24 cpg-dashboard-case-study" style={{
            "--bg-base": "var(--bg-primary)",
            "--bg-surface": "var(--bg-subtle)",
            "--bg-elevated": "var(--bg-subtle)",
            "--bg-border": "var(--border)",
            "--text-primary": "var(--text-primary)",
            "--text-secondary": "var(--text-secondary)",
            "--text-muted": "var(--text-muted)",
            "--accent-cpg": "#0452D4",
            "--accent-light": "#2D6FE8",
            "--accent-glow": "rgba(4, 82, 212, 0.12)",
            "--success": "#1DB87A",
            "--warning": "#F5A623"
        } as React.CSSProperties}>

            {/* ═══════════════════ HERO ═══════════════════ */}
            <Section>
                <AnimatedSection>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag) => (
                            <Badge key={tag} variant="category">{tag}</Badge>
                        ))}
                    </div>
                    <h1 className="text-display font-black max-w-4xl mb-4" style={{ fontFamily: "'Syne', var(--font-heading)" }}>
                        {project.title}
                    </h1>
                    <p className="text-body-lg max-w-2xl mb-3" style={{ color: "var(--text-secondary)", fontFamily: "'DM Sans', var(--font-body)" }}>
                        Redesigning an incomplete admin & seller platform for clarity, usability, and full responsiveness.
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-caption mt-6 font-mono" style={{ color: "var(--text-muted)", fontFamily: "'JetBrains Mono', monospace" }}>
                        <span>UX Design Intern</span><span>·</span>
                        <span>XOCOM Agency</span><span>·</span>
                        <span>4 Weeks</span><span>·</span>
                        <span>Figma</span><span>·</span>
                        <span>Miro</span><span>·</span>
                        <span>Asana</span><span>·</span>
                        <span>Loom</span>
                    </div>
                </AnimatedSection>

                <AnimatedSection delay={0.1}>
                    <div className="mt-10 rounded-2xl overflow-hidden relative shadow-2xl" style={{ aspectRatio: "21/9", backgroundColor: "var(--bg-elevated)", border: "1px solid var(--bg-border)" }}>
                        <Image
                            src="/images/projects/cpg-dashboard/gallery/dark/Dashboard.png"
                            alt="Supply Chain Dashboard Dark Mode"
                            fill
                            className="object-cover object-left-top"
                            priority
                        />
                    </div>
                </AnimatedSection>
            </Section>

            {/* ═══════════════════ COLLABORATOR ═══════════════════ */}
            <Section className="py-8 !pb-0">
                <AnimatedSection className="flex items-center gap-4 justify-center">
                    <div className="h-px flex-1" style={{ backgroundColor: "var(--bg-border)" }}></div>
                    <p className="text-caption font-medium uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
                        Special thanks to <span style={{ color: "var(--text-primary)" }}>Samad Benbou</span> (UX/UI Designer)
                    </p>
                    <div className="h-px flex-1" style={{ backgroundColor: "var(--bg-border)" }}></div>
                </AnimatedSection>
            </Section>

            {/* ═══════════════════ PROBLEM HOOK ═══════════════════ */}
            <Section>
                <div className="max-w-3xl mx-auto">
                    <AnimatedSection>
                        <blockquote className="pl-6 border-l-2 py-2 mb-12" style={{ borderColor: "var(--accent-cpg)" }}>
                            <p className="text-h2 font-medium italic" style={{ color: "var(--text-primary)", fontFamily: "'Syne', var(--font-heading)" }}>
                                &quot;The platform existed. It just didn&apos;t work well for the people using it.&quot;
                            </p>
                        </blockquote>

                        <p className="text-body-lg mb-6 leading-relaxed" style={{ color: "var(--text-secondary)", fontFamily: "'DM Sans', var(--font-body)" }}>
                            XOCOM had a partially built admin and seller dashboard for an e-commerce COD (Cash on Delivery) platform. Sellers used it to manage orders, track leads, handle sourcing requests, and monitor performance analytics. The client needed it completed, made fully responsive, and adapted into a light mode version.
                        </p>
                        <p className="text-body mb-10 leading-relaxed" style={{ color: "var(--text-secondary)", fontFamily: "'DM Sans', var(--font-body)" }}>
                            Before touching anything, I spent two days auditing every screen. What I found was a set of compounding friction points, none individually fatal, but together creating a platform that felt exhausting to use:
                        </p>
                    </AnimatedSection>

                    <AnimatedSection delay={0.1}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[
                                "Oversaturated dark mode colors causing visual fatigue",
                                "Duplicate navigation icons causing user confusion",
                                "Wrong export icon direction breaking mental models",
                                "Ambiguous mobile header creating navigation uncertainty",
                                "20+ field pop-ups with extreme cognitive overload",
                                "Missing empty states with no feedback or guidance"
                            ].map((prob, i) => (
                                <div key={i} className="p-4 rounded-xl flex items-start gap-3" style={{ backgroundColor: "var(--bg-elevated)", borderLeft: "2px solid rgba(245, 166, 35, 0.4)" }}>
                                    <span className="shrink-0 text-sm">❌</span>
                                    <p className="text-caption font-medium" style={{ color: "var(--text-primary)", fontFamily: "'DM Sans', var(--font-body)" }}>{prob}</p>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </Section>

            {/* ═══════════════════ RESEARCH & DISCOVERY ═══════════════════ */}
            <Section tinted>
                <div className="max-w-4xl mx-auto">
                    <AnimatedSection>
                        <p className="text-eyebrow mb-3" style={{ color: "var(--accent-cpg)" }}>Research & Discovery</p>
                        <h2 className="text-h1 font-bold mb-8" style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)" }}>Understanding the ecosystem</h2>
                    </AnimatedSection>

                    {/* Methodology */}
                    <AnimatedSection delay={0.05}>
                        <div className="p-6 rounded-2xl mb-8" style={{ backgroundColor: "var(--bg-primary)", border: "1px solid var(--bg-border)" }}>
                            <p className="text-caption uppercase font-bold tracking-widest mb-2" style={{ color: "var(--accent-cpg)" }}>Audit Methodology</p>
                            <p className="text-body leading-relaxed" style={{ color: "var(--text-secondary)", fontFamily: "'DM Sans', var(--font-body)" }}>
                                I approached the audit as a heuristic evaluation, going through every screen with Nielsen&apos;s 10 heuristics as a lens, noting violations with a severity score. I documented findings in a shared Figma workspace, used Loom to record walkthroughs of each issue, and created an Asana Kanban board to track progress.
                            </p>
                        </div>
                    </AnimatedSection>

                    {/* Personas */}
                    <AnimatedSection delay={0.1}>
                        <p className="text-caption uppercase font-bold tracking-widest mb-4" style={{ color: "var(--accent-cpg)" }}>Personas</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                            {/* Amina */}
                            <div className="p-6 rounded-2xl border" style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--bg-border)" }}>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ backgroundColor: "var(--accent-glow)", color: "var(--accent-cpg)" }}>A</div>
                                    <div>
                                        <p className="text-body font-bold" style={{ color: "var(--text-primary)" }}>Amina, 32</p>
                                        <p className="text-caption" style={{ color: "var(--text-muted)" }}>Independent Seller</p>
                                    </div>
                                </div>
                                <p className="text-sm italic mb-4 pl-4 border-l-2" style={{ color: "var(--text-secondary)", borderColor: "var(--accent-cpg)" }}>
                                    &quot;I want to focus on creating, not navigating.&quot;
                                </p>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                                    Manages her jewelry store herself. Needs things to be fast and obvious. Gets lost in menus. Doesn&apos;t have time to learn a complex tool.
                                </p>
                            </div>
                            {/* Mehdi */}
                            <div className="p-6 rounded-2xl border" style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--bg-border)" }}>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ backgroundColor: "var(--accent-glow)", color: "var(--accent-cpg)" }}>M</div>
                                    <div>
                                        <p className="text-body font-bold" style={{ color: "var(--text-primary)" }}>Mehdi, 35</p>
                                        <p className="text-caption" style={{ color: "var(--text-muted)" }}>Operations Manager</p>
                                    </div>
                                </div>
                                <p className="text-sm italic mb-4 pl-4 border-l-2" style={{ color: "var(--text-secondary)", borderColor: "var(--accent-cpg)" }}>
                                    &quot;I need control over all operations without the interface working against me.&quot;
                                </p>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                                    Manages high transaction volumes. Needs data visibility and control. Uses the platform for hours at a time. Visual fatigue is a real issue.
                                </p>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Audit Insights */}
                    <AnimatedSection delay={0.15}>
                        <p className="text-caption uppercase font-bold tracking-widest mb-4" style={{ color: "var(--accent-cpg)" }}>Key Audit Insights</p>
                        <div className="space-y-4">
                            {[
                                { problem: "Color saturation in dark mode exceeded comfortable viewing thresholds.", solution: "Reduce saturation across background and surface tokens, not just accent colors." },
                                { problem: "Icon redundancy between Settings and General disrupted mental models.", solution: "Replace General with a Globe icon, globally understood and, distinct from gear." },
                                { problem: "The export icon read as \"external link\" to users familiar with Canva and CapCut.", solution: "Rotate to an upward-pointing share arrow, matching established convention." },
                                { problem: "Mobile header had two ambiguous icons competing for the same space.", solution: "Remove the theme toggle from header. Consolidate it inside profile drawer." },
                                { problem: "Pop-ups with 20+ simultaneous fields created extreme cognitive load.", solution: "Split into tabbed steps: one focused context per tab." },
                                { problem: "Missing empty states left users with no feedback or direction.", solution: "Design explicit empty state components for all stock/list views." }
                            ].map((insight, i) => (
                                <div key={i} className="p-4 rounded-xl" style={{ backgroundColor: "var(--bg-elevated)", border: "1px solid var(--bg-border)" }}>
                                    <p className="text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                                        <span className="font-mono text-xs mr-2" style={{ color: "var(--warning)" }}>{String(i + 1).padStart(2, '0')}</span>
                                        {insight.problem}
                                    </p>
                                    <p className="text-xs pl-6" style={{ color: "var(--accent-cpg)" }}>→ {insight.solution}</p>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </Section>

            {/* ═══════════════════ DEFINE ═══════════════════ */}
            <Section>
                <div className="max-w-3xl mx-auto">
                    <AnimatedSection>
                        <p className="text-eyebrow mb-3" style={{ color: "var(--accent-cpg)" }}>Define</p>
                        <h2 className="text-h1 font-bold mb-8" style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)" }}>Framing the challenge</h2>
                    </AnimatedSection>

                    {/* Problem Statement */}
                    <AnimatedSection delay={0.05}>
                        <div className="p-6 rounded-2xl mb-10" style={{ backgroundColor: "var(--bg-elevated)", border: "1px solid var(--bg-border)" }}>
                            <p className="text-caption uppercase font-bold tracking-widest mb-3" style={{ color: "var(--accent-cpg)" }}>Problem Statement</p>
                            <p className="text-body-lg leading-relaxed" style={{ color: "var(--text-primary)", fontFamily: "'DM Sans', var(--font-body)" }}>
                                Sellers and admins need a dashboard that gives them clear control over their operations without the interface itself becoming an obstacle. The current platform creates friction through visual overload, inconsistent patterns, and missing feedback states that together erode confidence and slow down every task.
                            </p>
                        </div>
                    </AnimatedSection>

                    {/* How Might We */}
                    <AnimatedSection delay={0.1}>
                        <p className="text-caption uppercase font-bold tracking-widest mb-4" style={{ color: "var(--accent-cpg)" }}>How Might We...</p>
                        <div className="space-y-3 mb-10">
                            {[
                                "How might we reduce the visual strain of dark mode for users working long sessions?",
                                "How might we make navigation icons instantly recognizable without relying on labels?",
                                "How might we break down complex workflows so users always know where they are?",
                                "How might we make the mobile header feel unambiguous and thumb-friendly?",
                                "How might we give users feedback when nothing is there?"
                            ].map((q, i) => (
                                <div key={i} className="p-4 rounded-lg flex items-start gap-3" style={{ backgroundColor: "var(--bg-elevated)" }}>
                                    <span className="text-sm shrink-0" style={{ color: "var(--accent-cpg)" }}>→</span>
                                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{q}</p>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>

                    {/* Design Goals */}
                    <AnimatedSection delay={0.15}>
                        <p className="text-caption uppercase font-bold tracking-widest mb-4" style={{ color: "var(--accent-cpg)" }}>Design Goals</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {[
                                "Reduce cognitive load in complex workflows",
                                "Align icons with users' existing mental models",
                                "Implement full responsiveness across breakpoints",
                                "Deliver a cohesive light mode using Figma Variables",
                                "Add missing feedback states"
                            ].map((goal, i) => (
                                <div key={i} className="p-3 rounded-lg text-center text-sm font-medium" style={{ backgroundColor: "var(--accent-glow)", color: "var(--accent-cpg)", border: "1px solid rgba(4,82,212,0.2)" }}>
                                    {goal}
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </Section>

            {/* ═══════════════════ ★ THE CORE UX PROBLEM ═══════════════════ */}
            <Section tinted>
                <div className="max-w-5xl mx-auto">
                    <AnimatedSection>
                        <p className="text-caption font-mono uppercase tracking-[0.3em] mb-4" style={{ color: "var(--text-muted)" }}>The Core Problem</p>
                        <h2 className="text-h1 font-bold mb-6" style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)", fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}>
                            Not all problems are equal. The Call Center workflow was the one that mattered.
                        </h2>
                    </AnimatedSection>

                    {/* COD Context */}
                    <AnimatedSection delay={0.05}>
                        <div className="p-6 rounded-2xl mb-8" style={{ backgroundColor: "var(--bg-elevated)", border: "1px solid var(--bg-border)" }}>
                            <p className="text-caption uppercase font-bold tracking-widest mb-3" style={{ color: "var(--warning)" }}>The COD Context</p>
                            <p className="text-body leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                                This platform is built for Cash on Delivery e-commerce, a model dominant in Morocco and across the MENA region where customers don&apos;t pay at checkout. They pay the delivery driver when the package arrives.
                            </p>
                            <p className="text-body leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                                This creates a critical bottleneck: <strong style={{ color: "var(--text-primary)" }}>every single order must be verbally confirmed by a call center agent before it ships.</strong> If the agent doesn&apos;t reach the customer, or the address is wrong, the order ships anyway, gets refused, and comes back as a return.
                            </p>
                            <div className="flex items-center gap-4 p-4 rounded-xl mt-4" style={{ backgroundColor: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.2)" }}>
                                <p className="text-3xl font-black" style={{ color: "var(--warning)", fontFamily: "'Syne', var(--font-heading)" }}>66%</p>
                                <div>
                                    <p className="text-sm font-bold" style={{ color: "var(--warning)" }}>Confirmation Rate</p>
                                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>34% of orders never complete. Some are interface failures.</p>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Workflow Map */}
                    <AnimatedSection delay={0.1}>
                        <p className="text-caption uppercase font-bold tracking-widest mb-6" style={{ color: "var(--accent-cpg)" }}>The Workflow I Mapped</p>
                    </AnimatedSection>
                    <WorkflowMap />

                    {/* Status Button Problem */}
                    <AnimatedSection delay={0.15}>
                        <div className="mt-12 mb-8">
                            <p className="text-caption uppercase font-bold tracking-widest mb-6" style={{ color: "var(--accent-cpg)" }}>The Status Button Problem</p>
                            <p className="text-body mb-8 max-w-3xl" style={{ color: "var(--text-secondary)" }}>
                                After each call, the agent must log the outcome by choosing from 8 options displayed as equal-weight buttons with no visual grouping. Under pressure, misclicks happen. A &quot;Cancelled&quot; logged as &quot;Confirmed&quot; means a refused delivery and a return.
                            </p>
                        </div>
                    </AnimatedSection>
                    <StatusButtonComparison />

                    {/* Three Mental Modes */}
                    <AnimatedSection delay={0.2}>
                        <div className="mt-12">
                            <p className="text-caption uppercase font-bold tracking-widest mb-6" style={{ color: "var(--accent-cpg)" }}>Three Mental Modes: Collapsed vs. Separated</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Old */}
                                <div className="p-5 rounded-2xl border" style={{ backgroundColor: "var(--bg-surface)", borderColor: "rgba(229,62,62,0.2)" }}>
                                    <p className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: "#E53E3E" }}>Old: All modes collapsed</p>
                                    <div className="p-4 rounded-lg border border-dashed text-center text-sm" style={{ borderColor: "var(--bg-border)", color: "var(--text-muted)" }}>
                                        <div className="flex flex-wrap gap-2 justify-center">
                                            <span className="px-2 py-1 rounded text-xs" style={{ backgroundColor: "rgba(245,166,35,0.15)", color: "var(--warning)" }}>INFO MODE</span>
                                            <span className="px-2 py-1 rounded text-xs" style={{ backgroundColor: "rgba(4,82,212,0.15)", color: "var(--accent-cpg)" }}>CALL MODE</span>
                                            <span className="px-2 py-1 rounded text-xs" style={{ backgroundColor: "rgba(29,184,122,0.15)", color: "var(--success)" }}>LOG MODE</span>
                                        </div>
                                        <p className="mt-3 text-xs" style={{ color: "var(--text-muted)" }}>All visible simultaneously, no separation, no hierarchy</p>
                                    </div>
                                </div>
                                {/* New */}
                                <div className="p-5 rounded-2xl border" style={{ backgroundColor: "var(--bg-elevated)", borderColor: "rgba(29,184,122,0.2)" }}>
                                    <p className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: "#1DB87A" }}>New: Each mode has its own tab</p>
                                    <div className="grid grid-cols-3 gap-2">
                                        <div className="p-3 rounded-lg text-center" style={{ backgroundColor: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.15)" }}>
                                            <p className="text-[10px] font-mono font-bold" style={{ color: "var(--warning)" }}>INFO</p>
                                            <p className="text-[9px] mt-1" style={{ color: "var(--text-muted)" }}>Order context</p>
                                        </div>
                                        <div className="p-3 rounded-lg text-center" style={{ backgroundColor: "rgba(4,82,212,0.08)", border: "1px solid rgba(4,82,212,0.15)" }}>
                                            <p className="text-[10px] font-mono font-bold" style={{ color: "var(--accent-cpg)" }}>CUSTOMER</p>
                                            <p className="text-[9px] mt-1" style={{ color: "var(--text-muted)" }}>☎ Phone hero</p>
                                        </div>
                                        <div className="p-3 rounded-lg text-center" style={{ backgroundColor: "rgba(29,184,122,0.08)", border: "1px solid rgba(29,184,122,0.15)" }}>
                                            <p className="text-[10px] font-mono font-bold" style={{ color: "var(--success)" }}>CALL CENTER</p>
                                            <p className="text-[9px] mt-1" style={{ color: "var(--text-muted)" }}>Status grouped</p>
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-mono text-center mt-3" style={{ color: "var(--accent-cpg)" }}>FAB: always visible: [ ☎ Call ] [ ✉ Message ] [ + Order ]</p>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Design Hypothesis */}
                    <AnimatedSection delay={0.25}>
                        <div className="mt-10 p-6 rounded-2xl" style={{ backgroundColor: "var(--bg-elevated)", borderLeft: "4px solid var(--accent-cpg)" }}>
                            <p className="text-caption uppercase font-bold tracking-widest mb-3" style={{ color: "var(--accent-cpg)" }}>The Design Hypothesis</p>
                            <p className="text-body leading-relaxed" style={{ color: "var(--text-primary)" }}>
                                If I separate the order pop-up into focused contexts, one per workflow stage, and make the call action permanently accessible regardless of context, agents will be able to move through their confirmation workflow without visual filtering or spatial disorientation.
                            </p>
                        </div>
                    </AnimatedSection>
                </div>
            </Section>

            {/* ═══════════════════ DESIGN DECISIONS (5) ═══════════════════ */}
            <Section>
                <div className="max-w-[1000px] mx-auto">
                    <AnimatedSection>
                        <p className="text-eyebrow mb-3 text-center" style={{ color: "var(--accent-cpg)" }}>Strategy & Decisions</p>
                        <h2 className="text-h1 font-bold mb-16 text-center" style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)" }}>How we solved it</h2>
                    </AnimatedSection>

                    {/* Decision 1: Tabbed Pop-up */}
                    <DecisionPanel
                        number="01"
                        label="Tabbed Pop-up Flow"
                        context="The Order Management pop-up collapsed three distinct mental modes (information lookup, call execution, and result logging) into one undifferentiated screen with 20+ fields. Call center agents had to do the sorting work that the interface should have done for them."
                        options={[
                            { title: "Accordion sections in same pop-up", chosen: false },
                            { title: "Move fields to a separate page", chosen: false },
                            { title: "Named tabs, one context per tab + FAB", chosen: true }
                        ]}
                        rationale="Tabs create distinct named mental containers that map directly to the agent's workflow stages: Informations → Customer → Products. The Customer tab makes the phone number the hero element: large, prominent, at the top. FAB actions (Call, Message, New Order) stay anchored on every tab."
                        beforeImage="/images/projects/cpg-dashboard/Orders Management_Dark.png"
                        afterImage="/images/projects/cpg-dashboard/Orders Management_Light.png"
                        beforeAlt="Old monolithic 20-field form"
                        afterAlt="New tabbed modal structure"
                    />

                    {/* Decision 2: Icon System */}
                    <DecisionPanel
                        number="02"
                        label="Icon System Standardization"
                        context="Two sidebar icons (Settings and General) looked nearly identical, creating confusion. The export icon contradicted the convention sellers knew from Canva and CapCut."
                        options={[
                            { title: "Redesign all icons from scratch", chosen: false },
                            { title: "Replace General with Globe icon + fix export arrow", chosen: true },
                            { title: "Add text labels under all icons", chosen: false }
                        ]}
                        rationale="Option B respected the established mental model for Settings (gear = settings is universal) while solving the duplication by substituting General with a Globe. For the export icon, matching the upward-pointing arrow convention meant zero relearning."
                        beforeImage="/images/projects/cpg-dashboard/Dashboard_Dark.png"
                        afterImage="/images/projects/cpg-dashboard/Stock_Dark.png"
                        beforeAlt="Old icon system with duplicates"
                        afterAlt="Standardized icon system"
                    />

                    {/* Decision 3: Bilingual Forms */}
                    <AnimatedSection>
                        <div className="w-full flex flex-col mb-24">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full text-caption font-bold" style={{ backgroundColor: "var(--accent-cpg)", color: "white" }}>03</span>
                                <h3 className="text-h2 font-bold" style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)" }}>Bilingual Forms + MENA Context</h3>
                            </div>
                            <p className="text-body-lg mb-8 max-w-3xl" style={{ fontFamily: "'DM Sans', var(--font-body)", color: "var(--text-secondary)" }}>
                                The platform serves sellers across Morocco and the Gulf. Products need both an English name (internal logistics) and an Arabic name (customer-facing). The original had a single &quot;Product Name&quot; field, creating silent errors downstream.
                            </p>
                            <div className="p-6 rounded-2xl" style={{ backgroundColor: "var(--bg-elevated)" }}>
                                <p className="text-caption uppercase font-bold tracking-widest mb-3" style={{ color: "var(--accent-cpg)" }}>The Decision</p>
                                <p className="text-body leading-relaxed max-w-3xl" style={{ color: "var(--text-primary)" }}>
                                    Add a parallel &quot;Arabic Name&quot; field (right-aligned, RTL) alongside the main Product Name field. Both sit on the same row, one LTR, one RTL. Sellers catalog products once in both languages; the platform displays the correct name in the correct language context.
                                </p>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Decision 4: Sourcing Stepper */}
                    <AnimatedSection>
                        <div className="w-full flex flex-col mb-24">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full text-caption font-bold" style={{ backgroundColor: "var(--accent-cpg)", color: "white" }}>04</span>
                                <h3 className="text-h2 font-bold" style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)" }}>Sourcing Request: 3-Step Transparency</h3>
                            </div>
                            <p className="text-body-lg mb-8 max-w-3xl" style={{ fontFamily: "'DM Sans', var(--font-body)", color: "var(--text-secondary)" }}>
                                Sellers submitted sourcing requests and then had zero visibility into what happened next. They sent duplicate requests or reached out directly to ask for status.
                            </p>
                            <div className="p-6 rounded-2xl mb-8" style={{ backgroundColor: "var(--bg-elevated)" }}>
                                <p className="text-caption uppercase font-bold tracking-widest mb-4" style={{ color: "var(--accent-cpg)" }}>The 3-Step Stepper</p>
                                <div className="flex flex-col gap-3">
                                    {[
                                        { step: "Step 1", label: "Enter the Sourcing Information", actor: "Seller action", active: true },
                                        { step: "Step 2", label: "Quick Response from Sourcing Team", actor: "System", active: false },
                                        { step: "Step 3", label: "Accept Quotation", actor: "Seller action", active: false }
                                    ].map((s) => (
                                        <div key={s.step} className="flex items-center gap-4 p-3 rounded-lg" style={{ backgroundColor: s.active ? "var(--accent-glow)" : "transparent", border: s.active ? "1px solid rgba(4,82,212,0.3)" : "1px solid var(--bg-border)" }}>
                                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ backgroundColor: s.active ? "var(--accent-cpg)" : "var(--bg-border)", color: "white" }}>
                                                {s.step.split(" ")[1]}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium" style={{ color: s.active ? "var(--text-primary)" : "var(--text-muted)" }}>{s.label}</p>
                                                <p className="text-xs" style={{ color: "var(--text-muted)" }}>{s.actor}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <p className="text-body leading-relaxed max-w-3xl p-6 rounded-2xl" style={{ backgroundColor: "var(--bg-elevated)", color: "var(--text-primary)" }}>
                                Seeing all 3 steps immediately, even when dimmed, communicates: &quot;this is a 3-step process, you are on step 1, and there is one more thing you will need to do.&quot; This reduced follow-up messages and gave sellers confidence.
                            </p>
                        </div>
                    </AnimatedSection>

                    {/* Decision 5: Mobile Nav */}
                    <AnimatedSection>
                        <div className="w-full flex flex-col mb-0">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full text-caption font-bold" style={{ backgroundColor: "var(--accent-cpg)", color: "white" }}>05</span>
                                <h3 className="text-h2 font-bold" style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)" }}>Mobile Navigation Restructure</h3>
                            </div>
                            <p className="text-body-lg mb-8 max-w-3xl" style={{ fontFamily: "'DM Sans', var(--font-body)", color: "var(--text-secondary)" }}>
                                The mobile header had three competing elements: hamburger, theme toggle, and profile icon. Users didn&apos;t know which icon opened what.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-5 rounded-2xl border" style={{ backgroundColor: "var(--bg-surface)", borderColor: "rgba(229,62,62,0.2)" }}>
                                    <p className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: "#E53E3E" }}>Before: 3 icons</p>
                                    <div className="flex items-center justify-center gap-6 py-4">
                                        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style={{ backgroundColor: "var(--bg-elevated)", border: "1px solid var(--bg-border)" }}>☰</div>
                                        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style={{ backgroundColor: "var(--bg-elevated)", border: "1px solid var(--bg-border)" }}>◐</div>
                                        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style={{ backgroundColor: "var(--bg-elevated)", border: "1px solid var(--bg-border)" }}>👤</div>
                                    </div>
                                    <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>Choice moment on every navigation action</p>
                                </div>
                                <div className="p-5 rounded-2xl border" style={{ backgroundColor: "var(--bg-elevated)", borderColor: "rgba(29,184,122,0.2)" }}>
                                    <p className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: "#1DB87A" }}>After: 2 icons</p>
                                    <div className="flex items-center justify-center gap-8 py-4">
                                        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style={{ backgroundColor: "var(--accent-glow)", border: "1px solid rgba(4,82,212,0.3)" }}>⊞</div>
                                        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style={{ backgroundColor: "var(--accent-glow)", border: "1px solid rgba(4,82,212,0.3)" }}>👤</div>
                                    </div>
                                    <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>Dashboard grid + profile. Theme toggle inside drawer.</p>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </Section>

            {/* ═══════════════════ UI DESIGN GALLERY ═══════════════════ */}
            <Section tinted>
                <div className="w-full max-w-[1400px] mx-auto relative">
                    <AnimatedSection>
                        <p className="text-eyebrow mb-3 text-center" style={{ color: "var(--accent-cpg)" }}>The Gallery</p>
                        <h2 className="text-h1 font-bold mb-12 text-center" style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)" }}>Crafting the Interface</h2>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Featured full width — Dashboard Dark */}
                        <AnimatedSection className="md:col-span-2">
                            <div className="rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 relative aspect-[21/9] border" style={{ borderColor: "var(--bg-border)" }}>
                                <Image src="/images/projects/cpg-dashboard/gallery/dark/Dashboard.png" alt="Executive Dashboard Dark" fill className="object-cover object-left-top hover:scale-[1.02] transition-transform duration-700 ease-out" />
                                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-md text-caption font-mono" style={{ color: "white" }}>
                                    Admin Dashboard · Dark Mode
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Statistics Dark */}
                        <AnimatedSection delay={0.1}>
                            <div className="rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 relative aspect-video border" style={{ borderColor: "var(--bg-border)" }}>
                                <Image src="/images/projects/cpg-dashboard/gallery/dark/Statistics.png" alt="Statistics Dark" fill className="object-cover object-left-top hover:scale-105 transition-transform duration-500 ease-out" />
                                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-md text-caption font-mono" style={{ color: "white" }}>
                                    Statistics · Dark Mode
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Invoices Light */}
                        <AnimatedSection delay={0.15}>
                            <div className="rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 relative aspect-video border" style={{ borderColor: "var(--bg-border)" }}>
                                <Image src="/images/projects/cpg-dashboard/gallery/light/Invoices – List of Invoices.png" alt="Invoices Light" fill className="object-cover object-left-top hover:scale-[1.03] transition-transform duration-500 ease-out" />
                                <div className="absolute bottom-4 left-4 bg-white/60 backdrop-blur-md px-3 py-1 rounded-md text-caption font-mono" style={{ color: "black" }}>
                                    Invoices · Light Mode
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Sourcing Dark */}
                        <AnimatedSection delay={0.2}>
                            <div className="rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 relative aspect-video border" style={{ borderColor: "var(--bg-border)" }}>
                                <Image src="/images/projects/cpg-dashboard/gallery/dark/Sourcing.png" alt="Sourcing Dark" fill className="object-cover object-left-top hover:scale-[1.03] transition-transform duration-500 ease-out" />
                                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-md text-caption font-mono" style={{ color: "white" }}>
                                    Sourcing Requests · Dark Mode
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Lead Sources Light */}
                        <AnimatedSection delay={0.25}>
                            <div className="rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 relative aspect-video border" style={{ borderColor: "var(--bg-border)" }}>
                                <Image src="/images/projects/cpg-dashboard/gallery/light/All Lead Sources.png" alt="Lead Sources Light" fill className="object-cover object-left-top hover:scale-[1.03] transition-transform duration-500 ease-out" />
                                <div className="absolute bottom-4 left-4 bg-white/60 backdrop-blur-md px-3 py-1 rounded-md text-caption font-mono" style={{ color: "black" }}>
                                    Lead Sources · Light Mode
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Orders Dark */}
                        <AnimatedSection delay={0.3}>
                            <div className="rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 relative aspect-video border" style={{ borderColor: "var(--bg-border)" }}>
                                <Image src="/images/projects/cpg-dashboard/gallery/dark/Orders Management.png" alt="Orders Dark" fill className="object-cover object-left-top hover:scale-[1.03] transition-transform duration-500 ease-out" />
                                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-md text-caption font-mono" style={{ color: "white" }}>
                                    Orders Management · Dark Mode
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Stock Light */}
                        <AnimatedSection delay={0.35}>
                            <div className="rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 relative aspect-video border" style={{ borderColor: "var(--bg-border)" }}>
                                <Image src="/images/projects/cpg-dashboard/gallery/light/Stock.png" alt="Stock Light" fill className="object-cover object-left-top hover:scale-[1.03] transition-transform duration-500 ease-out" />
                                <div className="absolute bottom-4 left-4 bg-white/60 backdrop-blur-md px-3 py-1 rounded-md text-caption font-mono" style={{ color: "black" }}>
                                    Stock Management · Light Mode
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Featured full width — Dashboard Light */}
                        <AnimatedSection delay={0.4} className="md:col-span-2">
                            <div className="rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 relative aspect-[21/9] border" style={{ borderColor: "var(--bg-border)" }}>
                                <Image src="/images/projects/cpg-dashboard/gallery/light/Dashboard.png" alt="Dashboard Light" fill className="object-cover object-left-top hover:scale-[1.02] transition-transform duration-700 ease-out" />
                                <div className="absolute bottom-4 left-4 bg-white/60 backdrop-blur-md px-3 py-1 rounded-md text-caption font-mono" style={{ color: "black" }}>
                                    Admin Dashboard · Light Mode
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </Section>

            {/* ═══════════════════ DESIGN SYSTEM ═══════════════════ */}
            <Section>
                <div className="max-w-[1000px] mx-auto">
                    <AnimatedSection>
                        <p className="text-eyebrow mb-3 text-center" style={{ color: "var(--accent-cpg)" }}>Design System</p>
                        <h2 className="text-h1 font-bold mb-12 text-center" style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)" }}>Variables Architecture</h2>
                    </AnimatedSection>
                    <DesignSystemPanel />
                </div>
            </Section>

            {/* ═══════════════════ VALIDATION & IMPACT ═══════════════════ */}
            <Section tinted>
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                    <AnimatedSection>
                        <h3 className="text-h2 font-bold mb-6" style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)" }}>Validation</h3>
                        <p className="text-body mb-6" style={{ color: "var(--text-secondary)" }}>
                            Validated via Loom walkthrough videos for stakeholders, over 40 Figma comment threads, and informal task observation with 2 internal team members.
                        </p>

                        <div className="space-y-4 mb-6">
                            <div className="p-4 rounded-xl border border-[var(--bg-border)] bg-[var(--bg-elevated)]">
                                <p className="font-bold text-sm mb-2 text-[#1DB87A]">✅ What worked</p>
                                <ul className="list-disc pl-5 text-sm space-y-1 text-[var(--text-secondary)]">
                                    <li>Tabbed pop-up structure was immediately understood</li>
                                    <li>Mobile navigation felt unambiguous</li>
                                    <li>Light mode described as more appropriate for daytime use</li>
                                </ul>
                            </div>
                            <div className="p-4 rounded-xl border border-[var(--bg-border)] bg-[var(--bg-elevated)]">
                                <p className="font-bold text-sm mb-2 text-[#F5A623]">⚠️ What needed more work</p>
                                <ul className="list-disc pl-5 text-sm space-y-1 text-[var(--text-secondary)]">
                                    <li>Advanced users wanted keyboard shortcuts in order pop-ups</li>
                                    <li>Sourcing request badges needed higher contrast in light mode</li>
                                </ul>
                            </div>
                        </div>

                        <div className="p-4 bg-[var(--bg-elevated)] rounded-lg text-sm text-[var(--text-muted)] italic">
                            Scope note: Formal usability testing with actual sellers was not possible during this internship. These findings reflect internal review sessions only.
                        </div>
                    </AnimatedSection>

                    <AnimatedSection delay={0.2}>
                        <h3 className="text-h2 font-bold mb-6" style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)" }}>Project Impact</h3>
                        <p className="text-body mb-8" style={{ color: "var(--text-secondary)" }}>
                            The redesign moved the platform from incomplete to production-ready documentation for developers.
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { val: "40+", label: "Figma comment threads resolved" },
                                { val: "2", label: "Dashboards fully delivered" },
                                { val: "7", label: "Order pop-up tabs (from 1)" },
                                { val: "40+", label: "Color variable tokens" },
                                { val: "5", label: "Key design decisions" }
                            ].map((stat, i) => (
                                <div key={i} className="p-5 text-center rounded-xl bg-[var(--bg-elevated)] border border-[var(--bg-border)]">
                                    <p className="text-3xl font-black text-[var(--accent-cpg)] font-heading mb-1">{stat.val}</p>
                                    <p className="text-caption text-[var(--text-secondary)]">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </Section>

            {/* ═══════════════════ KEY LEARNINGS ═══════════════════ */}
            <Section>
                <div className="max-w-5xl mx-auto">
                    <AnimatedSection>
                        <p className="text-eyebrow mb-3 text-center" style={{ color: "var(--accent-cpg)" }}>Hindsight</p>
                        <h2 className="text-h1 font-bold mb-12 text-center" style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)" }}>Key Learnings</h2>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Understand the business model first", body: "The pop-up redesign became a real UX solution the moment I mapped the call center confirmation workflow and understood how the business made money via COD." },
                            { title: "Mental models are not optional", body: "An export icon pointing the wrong direction creates friction on every single export action, forever. It's not a cosmetic issue. It's a daily cognitive tax." },
                            { title: "Cognitive load is invisible until it isn't", body: "Watching someone try to find the call center section in the old pop-up, eyes scanning left and right, made the problem undeniable." },
                            { title: "Async communication is a design skill", body: "Using Loom to walk the stakeholder through my reasoning before he reviewed in Figma dramatically improved the quality of feedback I received." }
                        ].map((learn, i) => (
                            <AnimatedSection key={i} delay={i * 0.1}>
                                <div className="h-full p-6 rounded-xl bg-[var(--bg-elevated)] border border-[var(--bg-border)]">
                                    <h4 className="text-lg font-bold mb-3 font-heading" style={{ color: "var(--text-primary)" }}>{learn.title}</h4>
                                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{learn.body}</p>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </Section>

            {/* ═══════════════════ NEXT PROJECT CTA ═══════════════════ */}
            <Section tinted>
                <AnimatedSection>
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <p className="text-eyebrow mb-4" style={{ color: "var(--accent-cpg)" }}>Continue Reading</p>
                        <h2 className="text-display font-black mb-8" style={{ fontFamily: "'Syne', var(--font-heading)", color: "var(--text-primary)" }}>Next Project</h2>
                        <Button href="/work/fintech-onboarding" className="group" style={{ backgroundColor: "var(--accent-cpg)", color: "white" }}>
                            View Case Study
                            <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </Button>
                    </div>
                </AnimatedSection>
            </Section>
        </div>
    );
}
