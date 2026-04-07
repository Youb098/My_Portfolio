"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function Footer() {
    const { t } = useLanguage();
    const currentYear = new Date().getFullYear();

    return (
        <footer
            className="py-12 md:py-16"
            style={{
                borderTop: "1px solid var(--border)",
                backgroundColor: "var(--bg-primary)",
            }}
        >
            <div className="mx-auto max-w-[82rem] px-5 sm:px-8 lg:px-12">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    {/* Brand */}
                    <div>
                        <p
                            className="text-lg font-bold tracking-tight"
                            style={{
                                fontFamily: "var(--font-heading)",
                                color: "var(--text-primary)",
                            }}
                        >
                            Ayoub Khechab
                        </p>
                        <p
                            className="mt-1 text-sm"
                            style={{ color: "var(--text-muted)" }}
                        >
                            UX/UI Designer
                        </p>
                    </div>

                    {/* Nav Links */}
                    <div className="flex items-center gap-6">
                        {[
                            { label: t.nav.work, href: "/work" },
                            { label: t.nav.about, href: "/about" },
                            { label: t.nav.contact, href: "/contact" },
                        ].map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm transition-colors duration-200"
                                style={{ color: "var(--text-secondary)" }}
                                onMouseEnter={(e) =>
                                ((e.target as HTMLElement).style.color =
                                    "var(--text-primary)")
                                }
                                onMouseLeave={(e) =>
                                ((e.target as HTMLElement).style.color =
                                    "var(--text-secondary)")
                                }
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    {/* Socials */}
                    <div className="flex items-center gap-5">
                        <a
                            href="https://www.linkedin.com/in/ayoub-khechab-09ba5b266/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm transition-colors duration-200"
                            style={{ color: "var(--text-muted)" }}
                            aria-label="LinkedIn"
                        >
                            LinkedIn
                        </a>
                        <a
                            href="https://www.behance.net/ayoubkhechab"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm transition-colors duration-200"
                            style={{ color: "var(--text-muted)" }}
                            aria-label="Behance"
                        >
                            Behance
                        </a>
                    </div>
                </div>

                {/* Bottom */}
                <div
                    className="mt-10 pt-6 text-sm"
                    style={{
                        borderTop: "1px solid var(--border)",
                        color: "var(--text-muted)",
                    }}
                >
                    {t.footer.copyright}
                </div>
            </div>
        </footer>
    );
}
