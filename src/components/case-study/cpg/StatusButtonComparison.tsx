"use client";
import React from "react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const oldButtons = ["Confirmed", "No Answer", "Schedule", "Cancelled", "Wrong Number", "Double Order", "Pending", "Test"];

const newGroups = [
    {
        label: "Positive",
        color: "#1DB87A",
        buttons: [{ text: "✓ Confirmed", primary: true }],
    },
    {
        label: "Scheduling",
        color: "#F5A623",
        buttons: [{ text: "⏰ Schedule", primary: false }, { text: "⏳ Pending", primary: false }],
    },
    {
        label: "Negative",
        color: "#E53E3E",
        buttons: [{ text: "📵 No Answer", primary: false }, { text: "✕ Cancelled", primary: false }, { text: "⚠ Wrong Number", primary: false }],
    },
    {
        label: "System",
        color: "#8888A0",
        buttons: [{ text: "⧉ Double Order", primary: false }, { text: "⬡ Test", primary: false }],
    },
];

export function StatusButtonComparison() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* OLD */}
            <AnimatedSection>
                <div className="p-6 rounded-2xl border relative" style={{ backgroundColor: "var(--bg-surface)", borderColor: "rgba(229,62,62,0.3)" }}>
                    <div className="absolute -top-3 left-4 px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-widest" style={{ backgroundColor: "#E53E3E", color: "white" }}>
                        Before
                    </div>
                    <p className="text-xs font-mono uppercase tracking-widest mb-4 mt-2" style={{ color: "var(--text-muted)" }}>
                        8 equal-weight buttons · No grouping · No hierarchy
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {oldButtons.map((btn) => (
                            <button
                                key={btn}
                                className="px-3 py-2 rounded-lg text-xs font-medium border cursor-default"
                                style={{
                                    backgroundColor: "var(--bg-elevated)",
                                    borderColor: "var(--bg-border)",
                                    color: "var(--text-secondary)",
                                }}
                            >
                                {btn}
                            </button>
                        ))}
                    </div>
                </div>
            </AnimatedSection>

            {/* NEW */}
            <AnimatedSection delay={0.15}>
                <div className="p-6 rounded-2xl border relative" style={{ backgroundColor: "var(--bg-elevated)", borderColor: "rgba(29,184,122,0.3)" }}>
                    <div className="absolute -top-3 left-4 px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-widest" style={{ backgroundColor: "#1DB87A", color: "white" }}>
                        After
                    </div>
                    <p className="text-xs font-mono uppercase tracking-widest mb-4 mt-2" style={{ color: "var(--text-muted)" }}>
                        Grouped by outcome · Visual hierarchy · Primary action highlighted
                    </p>
                    <div className="flex flex-wrap gap-4">
                        {newGroups.map((group) => (
                            <div key={group.label} className="flex flex-col gap-2">
                                <span className="text-[10px] font-mono uppercase tracking-widest" style={{ color: group.color }}>
                                    {group.label}
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {group.buttons.map((btn) => (
                                        <button
                                            key={btn.text}
                                            className="px-3 py-2 rounded-lg text-xs font-medium border cursor-default"
                                            style={{
                                                backgroundColor: btn.primary ? group.color : "transparent",
                                                borderColor: group.color,
                                                color: btn.primary ? "white" : group.color,
                                                fontWeight: btn.primary ? 700 : 500,
                                            }}
                                        >
                                            {btn.text}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>
        </div>
    );
}
