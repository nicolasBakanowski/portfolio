"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import type { Lang } from "../../i18n/translations";

const sectionIds = ["home", "about", "experience", "projects", "skills", "contact"] as const;

/** Selector ES / EN */
const LangSwitch = ({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) => (
    <div className="flex items-center rounded-md border border-ciberblue/50 overflow-hidden font-[Inter] text-xs font-semibold" role="group" aria-label="Idioma / Language">
        {(["es", "en"] as Lang[]).map((l) => (
            <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`px-2.5 py-1 transition ${lang === l ? "bg-ciberblue text-slate-950" : "text-gray-300 hover:text-white"}`}
            >
                {l.toUpperCase()}
            </button>
        ))}
    </div>
);

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState("home");
    const [scrolled, setScrolled] = useState(false);
    const { t, lang, setLang } = useLanguage();
    const sections = sectionIds.map((id) => ({ id, label: t.nav[id] }));

    useEffect(() => {
        const handleScroll = () => {
            const pos = window.scrollY + 120;
            setScrolled(window.scrollY > 40);
            for (const id of sectionIds) {
                const el = document.getElementById(id);
                if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
                    setActive(id);
                }
            }
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const linkClass = (id: string) =>
        `relative font-[Inter] text-sm tracking-wide transition duration-300 ${
            active === id ? "text-ciberblue" : "text-gray-300 hover:text-white"
        }`;

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
                scrolled || isOpen
                    ? "bg-slate-950/95 border-b border-ciberblue/40 shadow-[0_0_20px_#38bdf830]"
                    : "bg-transparent"
            }`}
        >
            <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
                <a href="#home" className="font-[Orbitron] text-white text-lg tracking-widest">
                    N<span className="text-ciberblue">B</span>
                </a>

                {/* Escritorio */}
                <ul className="hidden md:flex items-center space-x-7">
                    {sections.map(({ id, label }) => (
                        <li key={id}>
                            <a href={`#${id}`} className={linkClass(id)}>
                                {label}
                                {active === id && (
                                    <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-ciberblue shadow-[0_0_8px_#38bdf8]" />
                                )}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a
                            href={t.cv.href}
                            download
                            className="font-[Inter] text-sm font-semibold bg-ciberblue text-slate-950 rounded px-3 py-1.5 hover:bg-sky-300 transition"
                        >
                            {t.cv.short}
                        </a>
                    </li>
                    <li>
                        <LangSwitch lang={lang} setLang={setLang} />
                    </li>
                </ul>

                {/* Celular: idioma + botón de menú */}
                <div className="md:hidden flex items-center gap-4">
                    <LangSwitch lang={lang} setLang={setLang} />
                    <button
                        className="text-white hover:text-ciberblue transition"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
                    >
                        {isOpen ? <X size={26} /> : <Menu size={26} />}
                    </button>
                </div>
            </div>

            {/* Menú celular */}
            {isOpen && (
                <ul className="md:hidden flex flex-col items-center pb-6 space-y-5 bg-slate-950/80">
                    {sections.map(({ id, label }) => (
                        <li key={id}>
                            <a href={`#${id}`} className={linkClass(id)} onClick={() => setIsOpen(false)}>
                                {label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a
                            href={t.cv.href}
                            download
                            className="font-[Inter] text-sm font-semibold bg-ciberblue text-slate-950 rounded px-4 py-2"
                        >
                            {t.cv.download}
                        </a>
                    </li>
                </ul>
            )}
        </nav>
    );
};

export default Navbar;
