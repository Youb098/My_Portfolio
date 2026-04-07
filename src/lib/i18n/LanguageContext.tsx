"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { en, Dictionary } from "./dictionaries/en";
import { fr } from "./dictionaries/fr";

export type Language = "en" | "fr";

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: Dictionary;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const dictionaries = { en, fr };

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguageState] = useState<Language>("en");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("preferred-lang") as Language | null;
        if (saved && (saved === "en" || saved === "fr")) {
            setLanguageState(saved);
        }
        setMounted(true);
    }, []);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem("preferred-lang", lang);
    };

    const t = mounted ? dictionaries[language] : en;

    return (
        <LanguageContext.Provider value={{ language: mounted ? language : "en", setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
