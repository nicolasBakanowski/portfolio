"use client";

import { useLanguage } from "../../i18n/LanguageContext";
import { motion } from "framer-motion";
import { FaGraduationCap, FaMapMarkerAlt, FaRocket, FaLayerGroup } from "react-icons/fa";

const icons = [FaRocket, FaLayerGroup, FaGraduationCap, FaMapMarkerAlt];

/** Resalta en el texto los nombres propios y el stack, igual en ambos idiomas. */
const highlight = (text: string) => {
    const parts = text.split(/(Fullstack Developer|React, Next\.js, TypeScript, Node\.js (?:y|and) Python|AyreFren|Lubrix)/g);
    return parts.map((part, i) => {
        if (/^React, Next/.test(part)) return <span key={i} className="text-ciberblue">{part}</span>;
        if (/^(Fullstack Developer|AyreFren|Lubrix)$/.test(part)) return <span key={i} className="text-white font-semibold">{part}</span>;
        return part;
    });
};

const About = () => {
    const { t } = useLanguage();
    const facts = t.about.facts.map((f, i) => ({ ...f, icon: icons[i] }));
    return (
        <section id="about" className="relative py-24 px-6 text-center overflow-hidden">
            <h2 className="text-4xl md:text-5xl font-semibold font-[Orbitron] neon-text-white drop-shadow-lg">
                {t.about.title}
            </h2>

            <div className="w-full flex justify-center my-10">
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="w-40 h-1 rounded-full bg-gradient-to-r from-transparent via-ciberblue to-transparent shadow-[0_0_12px_#38bdf8]"
                />
            </div>

            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10 items-center text-left">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="lg:col-span-3 font-[Inter] text-gray-300 text-base md:text-lg leading-relaxed space-y-4"
                >
                    {t.about.paragraphs.map((p, i) => (
                        <p key={i}>{highlight(p)}</p>
                    ))}
                </motion.div>

                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                    {facts.map(({ icon: Icon, title, text }, i) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="flex items-center gap-4 bg-slate-950/85 border border-sky-400/25 rounded-xl px-4 py-3 shadow-[0_0_10px_#38bdf820]"
                        >
                            <Icon className="w-6 h-6 text-ciberblue flex-shrink-0" />
                            <div>
                                <p className="font-[Orbitron] text-white text-sm">{title}</p>
                                <p className="font-[Inter] text-gray-400 text-sm">{text}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
