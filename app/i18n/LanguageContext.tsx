"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { translations, Lang, Dictionary } from "./translations";

const STORAGE_KEY = "portfolio-lang";

type LanguageContextValue = {
    lang: Lang;
    t: Dictionary;
    setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

/** Elige el idioma: ?lang= en la URL, después la elección guardada y por último el idioma del navegador. */
const detectLang = (): Lang => {
    try {
        const fromUrl = new URLSearchParams(window.location.search).get("lang");
        if (fromUrl === "es" || fromUrl === "en") return fromUrl;
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === "es" || saved === "en") return saved;
    } catch {
        // localStorage puede no estar disponible; seguimos con el navegador.
    }
    return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [lang, setLangState] = useState<Lang>("es");

    useEffect(() => {
        setLangState(detectLang());
    }, []);

    useEffect(() => {
        document.documentElement.lang = translations[lang].meta.htmlLang;
    }, [lang]);

    const setLang = (next: Lang) => {
        setLangState(next);
        try {
            window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // Sin almacenamiento: el cambio dura hasta recargar.
        }
    };

    return <LanguageContext.Provider value={{ lang, t: translations[lang], setLang }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error("useLanguage debe usarse dentro de LanguageProvider");
    return ctx;
};
