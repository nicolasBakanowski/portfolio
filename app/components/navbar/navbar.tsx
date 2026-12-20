"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import type { Lang } from "../../i18n/translations";

const sectionIds = ["home", "about", "experience", "projects", "skills", "contact"] as const;

/** Selector ES / EN como texto: el idioma activo en tinta, el otro apagado. */
const LangSwitch = ({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) => (
    <div className="flex items-center gap-1 text-sm" role="group" aria-label="Idioma / Language">
        {(["es", "en"] as Lang[]).map((l, i) => (
            <span key={l} className="flex items-center gap-1">
                {i > 0 && <span className="text-dim">/</span>}
                <button
                    onClick={() => setLang(l)}
                    aria-pressed={lang === l}
                    className={`min-h-11 px-1 transition-colors ${lang === l ? "text-ink" : "text-dim hover:text-mute"}`}
                >
                    {l.toUpperCase()}
                </button>
            </span>
        ))}
    </div>
);

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState("home");
    const [scrolled, setScrolled] = useState(false);
    const { t, lang, setLang } = useLanguage();
    const sections = sectionIds.filter((id) => id !== "home").map((id) => ({ id, label: t.nav[id] }));

    useEffect(() => {
        const handleScroll = () => {
            const pos = window.scrollY + 120;
            setScrolled(window.scrollY > 40);
            for (const id of sectionIds) {
                const el = document.getElementById(id);
                if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) setActive(id);
            }
            // Al final de la página, la última sección puede no llegar arriba: la marcamos igual.
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive("contact");
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const linkClass = (id: string) => `text-sm transition-colors ${active === id ? "text-accent" : "text-mute hover:text-ink"}`;

    return (
        <nav className={`fixed left-0 top-0 z-40 w-full transition-colors duration-300 ${scrolled || isOpen ? "border-b border-line bg-bg" : "bg-transparent"}`}>
            <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
                <a href="#home" className="text-sm font-semibold text-ink">
                    Nicolas Bakanowski
                </a>

                <ul className="hidden items-center gap-7 md:flex">
                    {sections.map(({ id, label }) => (
                        <li key={id}>
                            <a href={`#${id}`} className={linkClass(id)} aria-current={active === id ? "true" : undefined}>
                                {label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href={t.cv.href} download className="text-link text-sm text-ink">
                            {t.cv.short}
                        </a>
                    </li>
                    <li>
                        <LangSwitch lang={lang} setLang={setLang} />
                    </li>
                </ul>

                <div className="flex items-center gap-3 md:hidden">
                    <LangSwitch lang={lang} setLang={setLang} />
                    <button
                        className="min-h-11 px-2 text-sm text-ink"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-expanded={isOpen}
                        aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
                    >
                        {isOpen ? t.nav.closeMenu : t.nav.openMenu}
                    </button>
                </div>
            </div>

            {isOpen && (
                <ul className="border-t border-line px-5 pb-6 pt-2 md:hidden">
                    {sections.map(({ id, label }) => (
                        <li key={id} className="border-b border-line">
                            <a href={`#${id}`} className="display block py-4 text-3xl text-ink" onClick={() => setIsOpen(false)}>
                                {label}
                            </a>
                        </li>
                    ))}
                    <li className="pt-4">
                        <a href={t.cv.href} download className="text-link text-ink">
                            {t.cv.download}
                        </a>
                    </li>
                </ul>
            )}
        </nav>
    );
};

export default Navbar;
