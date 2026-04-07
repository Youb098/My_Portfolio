"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useScrolled } from "@/hooks/useScrolled";

import { useLanguage, Language } from "@/lib/i18n/LanguageContext";

const getNavLinks = (t: any) => [
    { label: t.nav.home, href: "/" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.work, href: "/work" },
];

export function Navbar() {
    const scrolled = useScrolled();
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);
    const { language, setLanguage, t } = useLanguage();
    const navLinks = getNavLinks(t);

    return (
        <nav
            className={cn(
                "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ease-out"
            )}
            style={{
                width: "auto",
                maxWidth: "calc(100% - 3rem)",
            }}
        >
            <div
                className="flex items-center gap-4 md:gap-8 px-2 py-2 rounded-full bg-canvas/95 backdrop-blur-md border border-line shadow-sm"
            >
                <Link href="/" className="ml-1 w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border border-line shrink-0 bg-canvas-subtle">
                    <Image
                        src="/images/personal/WhatsApp Image 2026-03-05 at 03.45.51.jpeg"
                        alt="Profile"
                        width={40}
                        height={40}
                        className="w-full h-full object-cover"
                        priority
                        placeholder="blur"
                        blurDataURL="data:image/webp;base64,UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA=="
                    />
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href || (pathname.startsWith(link.href + "/") && link.href !== "/");
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "text-sm font-medium transition-colors duration-200"
                                )}
                                style={{
                                    fontFamily: "var(--font-body)",
                                    color: isActive
                                        ? "var(--text-primary)"
                                        : "var(--text-secondary)",
                                }}
                                onMouseEnter={(e) => {
                                    if (!isActive)
                                        (e.target as HTMLElement).style.color =
                                            "var(--text-primary)";
                                }}
                                onMouseLeave={(e) => {
                                    if (!isActive)
                                        (e.target as HTMLElement).style.color =
                                            "var(--text-secondary)";
                                }}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </div>

                {/* Contact CTA */}
                <Link
                    href="/contact"
                    className="hidden md:flex items-center justify-center px-6 py-2 rounded-full text-sm font-medium transition-transform hover:scale-105 bg-ink text-canvas"
                    style={{
                        fontFamily: "var(--font-body)",
                    }}
                >
                    {t.nav.contact}
                </Link>

                {/* Language Toggle */}
                <button
                    onClick={() => setLanguage(language === "en" ? "fr" : "en")}
                    className="hidden md:flex items-center justify-center px-3 py-1.5 rounded-full border border-line text-sm font-semibold hover:bg-canvas-subtle transition-colors uppercase"
                >
                    {language}
                </button>

                {/* Mobile Menu Toggle (only on small screens) */}
                <button
                    className="md:hidden flex flex-col justify-center gap-1.5 px-3 py-2 mr-1"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileOpen}
                >
                    <span
                        className="block w-5 h-0.5 rounded-full bg-ink transition-all"
                        style={{ transform: mobileOpen ? "rotate(45deg) translateY(4px)" : "none" }}
                    />
                    <span
                        className="block w-5 h-0.5 rounded-full bg-ink transition-all"
                        style={{ opacity: mobileOpen ? 0 : 1 }}
                    />
                    <span
                        className="block w-5 h-0.5 rounded-full bg-ink transition-all"
                        style={{ transform: mobileOpen ? "rotate(-45deg) translateY(-4px)" : "none" }}
                    />
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileOpen && (
                <div
                    className="absolute top-full left-0 right-0 mt-4 py-4 rounded-3xl flex flex-col items-center gap-4 md:hidden shadow-lg border border-line bg-canvas/98 backdrop-blur-md"
                >
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="text-lg font-semibold transition-colors duration-200"
                            style={{
                                fontFamily: "var(--font-heading)",
                                color: pathname === link.href ? "var(--text-primary)" : "var(--text-secondary)",
                            }}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        onClick={() => setMobileOpen(false)}
                        className="mt-2 px-8 py-3 rounded-full text-sm font-medium text-canvas bg-ink hover:scale-105 transition-transform"
                    >
                        {t.nav.contact}
                    </Link>

                    {/* Mobile Language Toggle */}
                    <button
                        onClick={() => {
                            setLanguage(language === "en" ? "fr" : "en");
                            setMobileOpen(false);
                        }}
                        className="mt-2 px-8 py-2 rounded-full border border-line text-sm font-semibold hover:bg-canvas-subtle transition-colors uppercase"
                    >
                        {language === "en" ? "Français" : "English"}
                    </button>
                </div>
            )}
        </nav>
    );
}
