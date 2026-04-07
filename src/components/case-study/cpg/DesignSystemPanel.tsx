"use client";
import React, { useState } from "react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

/* ─── Tokens from variables.json (Modes collection) ─── */
/* Each entry maps the variable name to its resolved hex value in both modes */
const tokens = [
    { name: "Prncpl color them 1", dark: "#000000", light: "#F6F7FB", role: "Background" },
    { name: "Prncpl color them 2", dark: "#141316", light: "#F6F7FB", role: "Surface" },
    { name: "Text", dark: "#FFFFFF", light: "#000000", role: "Body text" },
    { name: "Strok", dark: "#FFFFFF1A", light: "#0000001A", role: "Borders" },
    { name: "Fill navigation menu", dark: "#FFFFFF0D", light: "#0500FF0D", role: "Nav fill" },
    { name: "Icones", dark: "#FFFFFF", light: "#000000", role: "Icons" },
    { name: "Chart Lines", dark: "#F9F9F94D", light: "#000000", role: "Chart grid" },
    { name: "Percentage grey Line", dark: "#1C1E24", light: "#0000000D", role: "Progress" },
    { name: "Pop Up Fill", dark: "#0C0B0C", light: "#F6F7FB", role: "Modals" },
    { name: "Cards Fill", dark: "#FFFFFF00", light: "#FFFFFF", role: "Cards" },
    { name: "Table row", dark: "#FFFFFF0D", light: "#0000001A", role: "Table rows" },
    { name: "Chosed Card Fill", dark: "#FFFFFF0D", light: "#0500FF0D", role: "Selected" },
    { name: "Overlay Shadow", dark: "#000000B3", light: "#000000B3", role: "Overlays" },
    { name: "Upcoming steps Fill", dark: "#FFFFFF1A", light: "#0000001A", role: "Stepper" },
    { name: "Logo form", dark: "#FFFFFF", light: "#C70E0E", role: "Brand mark" },
];

function parseHex(value: string): string | null {
    if (value.startsWith("#")) {
        const hex = value.slice(1);
        if (hex.length === 6) return value;
        if (hex.length === 8) return `#${hex.slice(0, 6)}`;
    }
    return null;
}

function getOpacity(value: string): number {
    if (value.startsWith("#") && value.length === 9) {
        const alpha = parseInt(value.slice(7, 9), 16);
        return alpha / 255;
    }
    return 1;
}

export function DesignSystemPanel() {
    const [mode, setMode] = useState<"dark" | "light">("dark");

    return (
        <AnimatedSection>
            <div
                className="w-full rounded-2xl p-6 md:p-10 transition-colors duration-300"
                style={{
                    backgroundColor: mode === "dark" ? "var(--bg-elevated)" : "#f4f3f0",
                    border: "1px solid",
                    borderColor: mode === "dark" ? "var(--bg-border)" : "#e8e6e1"
                }}
            >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                    <div>
                        <h3
                            className="text-h2 font-bold mb-2 transition-colors duration-300"
                            style={{
                                fontFamily: "'Syne', var(--font-heading)",
                                color: mode === "dark" ? "white" : "black"
                            }}
                        >
                            Figma Variables Approach
                        </h3>
                        <p
                            className="text-body transition-colors duration-300"
                            style={{ color: mode === "dark" ? "var(--text-secondary)" : "#6b6b67" }}
                        >
                            40 semantic color tokens across 2 modes. One toggle switches the entire interface.
                        </p>
                    </div>

                    {/* Mode Toggle */}
                    <div
                        className="flex items-center gap-1 p-1 rounded-full shrink-0"
                        style={{ backgroundColor: mode === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)" }}
                    >
                        <button
                            onClick={() => setMode("dark")}
                            className="px-4 py-2 rounded-full text-caption font-medium transition-all"
                            style={{
                                backgroundColor: mode === "dark" ? "var(--accent-cpg)" : "transparent",
                                color: mode === "dark" ? "white" : "#6b6b67"
                            }}
                        >
                            Dark Mode
                        </button>
                        <button
                            onClick={() => setMode("light")}
                            className="px-4 py-2 rounded-full text-caption font-medium transition-all"
                            style={{
                                backgroundColor: mode === "light" ? "var(--accent-cpg)" : "transparent",
                                color: mode === "light" ? "white" : "var(--text-secondary)"
                            }}
                        >
                            Light Mode
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <div className="min-w-[700px]">
                        {/* Table Header */}
                        <div
                            className="grid grid-cols-[1fr_0.6fr_1fr_1fr] py-3 border-b text-caption font-mono uppercase tracking-widest transition-colors duration-300"
                            style={{
                                color: mode === "dark" ? "var(--text-muted)" : "#9e9e9a",
                                borderColor: mode === "dark" ? "var(--bg-border)" : "#d4d2cc"
                            }}
                        >
                            <div>Token Name</div>
                            <div>Role</div>
                            <div>Dark Value</div>
                            <div>Light Value</div>
                        </div>

                        {/* Table Rows */}
                        <div className="flex flex-col">
                            {tokens.map((token, i) => {
                                const darkHex = parseHex(token.dark);
                                const lightHex = parseHex(token.light);
                                const darkOpacity = getOpacity(token.dark);
                                const lightOpacity = getOpacity(token.light);

                                return (
                                    <div
                                        key={i}
                                        className="grid grid-cols-[1fr_0.6fr_1fr_1fr] py-3.5 border-b transition-colors duration-300 items-center group"
                                        style={{ borderColor: mode === "dark" ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)" }}
                                    >
                                        <div
                                            className="font-mono text-sm transition-colors duration-300"
                                            style={{ color: mode === "dark" ? "var(--text-primary)" : "#141413" }}
                                        >
                                            {token.name}
                                        </div>
                                        <div
                                            className="text-xs font-mono"
                                            style={{ color: mode === "dark" ? "var(--text-muted)" : "#9e9e9a" }}
                                        >
                                            {token.role}
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`w-5 h-5 rounded border shadow-sm transition-opacity duration-300 shrink-0 ${mode === "dark" ? "opacity-100" : "opacity-30 group-hover:opacity-100"}`}
                                                style={{
                                                    backgroundColor: darkHex || "transparent",
                                                    opacity: mode === "dark" ? darkOpacity : 0.3,
                                                    borderColor: mode === "dark" ? "var(--bg-border)" : "#d4d2cc"
                                                }}
                                            />
                                            <span className="font-mono text-xs" style={{ color: mode === "dark" ? "var(--text-secondary)" : "#6b6b67" }}>
                                                {token.dark}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`w-5 h-5 rounded border shadow-sm transition-opacity duration-300 shrink-0 ${mode === "light" ? "opacity-100" : "opacity-30 group-hover:opacity-100"}`}
                                                style={{
                                                    backgroundColor: lightHex || "transparent",
                                                    opacity: mode === "light" ? getOpacity(token.light) : 0.3,
                                                    borderColor: mode === "dark" ? "var(--bg-border)" : "#d4d2cc"
                                                }}
                                            />
                                            <span className="font-mono text-xs" style={{ color: mode === "dark" ? "var(--text-secondary)" : "#6b6b67" }}>
                                                {token.light}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Stats row */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t" style={{ borderColor: mode === "dark" ? "var(--bg-border)" : "#d4d2cc" }}>
                    <p className="text-xs font-mono" style={{ color: mode === "dark" ? "var(--text-muted)" : "#9e9e9a" }}>
                        Showing 15 of 40 tokens
                    </p>
                    <div className="flex items-center gap-4 text-xs font-mono" style={{ color: mode === "dark" ? "var(--text-muted)" : "#9e9e9a" }}>
                        <span>2 collections</span><span>·</span><span>2 modes</span><span>·</span><span>15 primitives + 40 semantic</span>
                    </div>
                </div>
            </div>
        </AnimatedSection>
    );
}
