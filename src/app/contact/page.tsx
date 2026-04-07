"use client";

import { useState } from "react";
import { Section } from "@/components/layout/Section";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function ContactPage() {
    const { t } = useLanguage();
    const ct = t.contactPage;

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await fetch("https://formspree.io/f/xbdpzpyb", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                }),
            });
            if (res.ok) {
                setSubmitted(true);
            }
        } catch {
            // silent fail
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="pt-20 md:pt-24">
            <Section>
                <div className="max-w-2xl mx-auto">
                    <AnimatedSection>
                        <p
                            className="text-eyebrow mb-3"
                            style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}
                        >
                            {ct.eyebrow}
                        </p>
                        <h1
                            className="text-display font-black mb-4"
                            style={{
                                fontFamily: "var(--font-heading)",
                                color: "var(--text-primary)",
                            }}
                        >
                            {ct.heading}
                        </h1>
                        <p
                            className="text-body-lg mb-10"
                            style={{
                                color: "var(--text-secondary)",
                                fontFamily: "var(--font-body)",
                            }}
                        >
                            {ct.subtext}
                        </p>
                    </AnimatedSection>

                    {/* Quick Links */}
                    <AnimatedSection delay={0.08}>
                        <div
                            className="flex flex-wrap gap-4 mb-12 pb-12"
                            style={{ borderBottom: "1px solid var(--border)" }}
                        >
                            <a
                                href="mailto:ayoubuxui.khechab@gmail.com"
                                className="flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium transition-all duration-200"
                                style={{
                                    backgroundColor: "var(--bg-subtle)",
                                    color: "var(--text-primary)",
                                    border: "1px solid var(--border)",
                                    fontFamily: "var(--font-body)",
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
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path
                                        d="M2 4.5L8 8.5L14 4.5"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <rect
                                        x="2"
                                        y="3"
                                        width="12"
                                        height="10"
                                        rx="1.5"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                    />
                                </svg>
                                ayoubuxui.khechab@gmail.com
                            </a>
                            <a
                                href="https://www.linkedin.com/in/ayoub-khechab-09ba5b266/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium transition-all duration-200"
                                style={{
                                    backgroundColor: "var(--bg-subtle)",
                                    color: "var(--text-primary)",
                                    border: "1px solid var(--border)",
                                    fontFamily: "var(--font-body)",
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
                                LinkedIn →
                            </a>
                            <a
                                href="https://www.behance.net/ayoubkhechab"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium transition-all duration-200"
                                style={{
                                    backgroundColor: "var(--bg-subtle)",
                                    color: "var(--text-primary)",
                                    border: "1px solid var(--border)",
                                    fontFamily: "var(--font-body)",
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
                                Behance →
                            </a>
                        </div>
                    </AnimatedSection>

                    {/* Contact Form */}
                    <AnimatedSection delay={0.16}>
                        {submitted ? (
                            <div
                                className="text-center p-10 rounded-xl"
                                style={{
                                    backgroundColor: "var(--accent-soft)",
                                    border: "1px solid var(--accent-muted)",
                                }}
                            >
                                <p
                                    className="text-h2 font-semibold mb-2"
                                    style={{
                                        fontFamily: "var(--font-heading)",
                                        color: "var(--text-primary)",
                                    }}
                                >
                                    {ct.successTitle}
                                </p>
                                <p
                                    className="text-body"
                                    style={{
                                        color: "var(--text-secondary)",
                                        fontFamily: "var(--font-body)",
                                    }}
                                >
                                    {ct.successDesc}
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-caption font-medium mb-2"
                                        style={{
                                            color: "var(--text-primary)",
                                            fontFamily: "var(--font-body)",
                                        }}
                                    >
                                        {ct.nameLabel}
                                    </label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        className="w-full px-4 py-3 rounded-lg text-body transition-colors duration-200"
                                        style={{
                                            backgroundColor: "var(--bg-subtle)",
                                            border: "1px solid var(--border)",
                                            color: "var(--text-primary)",
                                            fontFamily: "var(--font-body)",
                                            outline: "none",
                                        }}
                                        onFocus={(e) => {
                                            e.currentTarget.style.borderColor = "var(--accent)";
                                        }}
                                        onBlur={(e) => {
                                            e.currentTarget.style.borderColor = "var(--border)";
                                        }}
                                        placeholder={ct.namePlaceholder}
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-caption font-medium mb-2"
                                        style={{
                                            color: "var(--text-primary)",
                                            fontFamily: "var(--font-body)",
                                        }}
                                    >
                                        {ct.emailLabel}
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({ ...formData, email: e.target.value })
                                        }
                                        className="w-full px-4 py-3 rounded-lg text-body transition-colors duration-200"
                                        style={{
                                            backgroundColor: "var(--bg-subtle)",
                                            border: "1px solid var(--border)",
                                            color: "var(--text-primary)",
                                            fontFamily: "var(--font-body)",
                                            outline: "none",
                                        }}
                                        onFocus={(e) => {
                                            e.currentTarget.style.borderColor = "var(--accent)";
                                        }}
                                        onBlur={(e) => {
                                            e.currentTarget.style.borderColor = "var(--border)";
                                        }}
                                        placeholder={ct.emailPlaceholder}
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block text-caption font-medium mb-2"
                                        style={{
                                            color: "var(--text-primary)",
                                            fontFamily: "var(--font-body)",
                                        }}
                                    >
                                        {ct.messageLabel}
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows={5}
                                        value={formData.message}
                                        onChange={(e) =>
                                            setFormData({ ...formData, message: e.target.value })
                                        }
                                        className="w-full px-4 py-3 rounded-lg text-body transition-colors duration-200 resize-none"
                                        style={{
                                            backgroundColor: "var(--bg-subtle)",
                                            border: "1px solid var(--border)",
                                            color: "var(--text-primary)",
                                            fontFamily: "var(--font-body)",
                                            outline: "none",
                                        }}
                                        onFocus={(e) => {
                                            e.currentTarget.style.borderColor = "var(--accent)";
                                        }}
                                        onBlur={(e) => {
                                            e.currentTarget.style.borderColor = "var(--border)";
                                        }}
                                        placeholder={ct.messagePlaceholder}
                                    />
                                </div>

                                <Button variant="primary" size="lg" type="submit" disabled={submitting}>
                                    {submitting ? "..." : ct.submit}
                                </Button>
                            </form>
                        )}
                    </AnimatedSection>
                </div>
            </Section>
        </div>
    );
}
