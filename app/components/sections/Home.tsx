"use client";

import { useLanguage } from "../../i18n/LanguageContext";
import { motion } from "framer-motion";
import TechCube from "../TechCube";
import { useEffect, useRef, useState } from "react";

const outlineBtn =
    "text-base sm:text-lg font-medium border border-ciberblue/70 bg-sky-400/5 rounded-lg px-5 py-2.5 text-center text-white whitespace-nowrap transition-all duration-300 hover:bg-sky-400/15 hover:border-ciberblue hover:shadow-[0_0_20px_#38bdf860] focus:outline-none focus:ring-2 focus:ring-ciberblue";

const Home = () => {
    const { t } = useLanguage();
    const ref = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(true);

    // Pausa la grilla y el cubo cuando el inicio sale de pantalla.
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <section ref={ref} id="home" className={`${visible ? "" : "is-paused "}relative flex flex-col justify-center min-h-screen overflow-hidden px-6 pt-20 pb-10`}>
            {/* Fondo: luces, grilla en perspectiva y degradado */}
            <div className="absolute inset-0" aria-hidden>
                <div className="grid-floor">
                    <div className="grid-floor-plane" />
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.18),transparent_60%)]" />
                <div className="absolute -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.22),transparent_65%)]" />
                <div className="absolute top-1/4 -right-40 w-[38rem] h-[38rem] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.16),transparent_65%)]" />
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-ciberbackdark" />
            </div>

            <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-12 items-center">
                {/* Texto */}
                <div className="text-left">
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-2 mb-6 rounded-full border border-ciberblue/40 bg-sky-400/10 px-4 py-1.5 font-[Inter] text-sm text-sky-100"
                    >
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ciberblue opacity-75" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ciberblue" />
                        </span>
                        {t.home.status}
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="mb-3 font-[Orbitron] text-ciberblue text-sm sm:text-base tracking-[0.25em] uppercase"
                    >
                        Nicolas Bakanowski
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9 }}
                        className="text-4xl sm:text-5xl lg:text-6xl font-semibold font-[Orbitron] leading-tight text-white"
                    >
                        {t.home.titleStart}{" "}
                        <span className="bg-gradient-to-r from-sky-300 via-ciberblue to-indigo-400 bg-clip-text text-transparent">
                            {t.home.titleHighlight}
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="mt-6 text-slate-300 font-[Inter] text-lg sm:text-xl max-w-xl"
                    >
                        {t.home.subtitle}
                    </motion.p>
                    <motion.a
                        href="#about"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="group mt-3 inline-flex items-center gap-2 font-[Inter] text-ciberblue hover:text-sky-300 transition-colors"
                    >
                        {t.home.moreAboutMe}
                        <span className="inline-block transition-transform group-hover:translate-y-1">↓</span>
                    </motion.a>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 pt-10 w-full sm:w-auto"
                    >
                        <a
                            href={t.cv.href}
                            download
                            className="text-base sm:text-lg font-semibold bg-ciberblue text-slate-950 rounded-lg px-5 py-2.5 text-center whitespace-nowrap transition-all duration-300 hover:bg-sky-300 shadow-[0_0_20px_#38bdf860] hover:shadow-[0_0_30px_#38bdf8]"
                        >
                            {t.cv.download}
                        </a>
                        <a href="#projects" className={outlineBtn}>
                            {t.home.seeProjects}
                        </a>
                        <a href="#contact" className={outlineBtn}>
                            {t.home.contactMe}
                        </a>
                    </motion.div>
                </div>

                {/* Cubo 3D */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                    className="flex justify-center lg:justify-end -mt-4 sm:mt-0"
                >
                    <div className="sm:hidden">
                        <TechCube size={110} />
                    </div>
                    <div className="hidden sm:block">
                        <TechCube size={170} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Home;
