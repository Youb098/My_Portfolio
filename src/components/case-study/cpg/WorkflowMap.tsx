"use client";
import React from "react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const steps = [
    { num: 1, label: "Find Order", status: "ok" as const, detail: "No friction" },
    { num: 2, label: "Open Pop-up", status: "ok" as const, detail: "No friction" },
    { num: 3, label: "Find Phone", status: "warn" as const, detail: "Scanning 20+ fields to find the number" },
    { num: 4, label: "Make Call", status: "ok" as const, detail: "External (phone/dialer)" },
    { num: 5, label: "Log Outcome", status: "fail" as const, detail: "8 equal-weight buttons, no grouping" },
    { num: 6, label: "Add Note", status: "warn" as const, detail: "Scroll past 20+ fields to find it" },
    { num: 7, label: "Next Order", status: "ok" as const, detail: "Manageable" },
];

const statusColor = { ok: "#1DB87A", warn: "#F5A623", fail: "#E53E3E" };
const statusIcon = { ok: "✓", warn: "⚠", fail: "✗" };

export function WorkflowMap() {
    return (
        <AnimatedSection>
            <div className="w-full overflow-x-auto py-4">
                <div className="flex items-start gap-0 min-w-[700px]">
                    {steps.map((step, i) => (
                        <React.Fragment key={step.num}>
                            {/* Step node */}
                            <div className="flex flex-col items-center gap-3 flex-1 min-w-[90px]">
                                <div
                                    className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all shrink-0"
                                    style={{
                                        borderColor: statusColor[step.status],
                                        backgroundColor: step.status !== "ok" ? `${statusColor[step.status]}15` : "transparent",
                                        color: statusColor[step.status],
                                    }}
                                >
                                    {statusIcon[step.status]}
                                </div>
                                <div className="text-center">
                                    <p className="text-xs font-bold font-mono uppercase tracking-wider" style={{ color: statusColor[step.status] }}>
                                        Step {step.num}
                                    </p>
                                    <p className="text-sm font-medium mt-1" style={{ color: "var(--text-primary)" }}>
                                        {step.label}
                                    </p>
                                </div>

                                {step.status !== "ok" && (
                                    <div
                                        className="mt-1 px-3 py-2 rounded-lg text-xs leading-relaxed max-w-[140px] text-center"
                                        style={{
                                            backgroundColor: `${statusColor[step.status]}10`,
                                            border: `1px solid ${statusColor[step.status]}30`,
                                            color: statusColor[step.status],
                                        }}
                                    >
                                        {step.detail}
                                    </div>
                                )}
                            </div>

                            {/* Connector */}
                            {i < steps.length - 1 && (
                                <div className="flex items-center mt-6 shrink-0">
                                    <div className="w-6 h-px" style={{ backgroundColor: "var(--bg-border)" }} />
                                    <div className="w-2 h-2 rotate-45 border-t border-r" style={{ borderColor: "var(--bg-border)" }} />
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </AnimatedSection>
    );
}
