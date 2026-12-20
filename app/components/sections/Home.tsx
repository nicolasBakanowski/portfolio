"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "../../i18n/LanguageContext";
import { Car, Moto, Truck } from "../Drawings";

/** Una línea del nombre: cada letra cae y se ensancha con el eje de ancho de Archivo. */
const KineticLine = ({ text, delay, still }: { text: string; delay: number; still: boolean }) => (
    <span className="block whitespace-nowrap" aria-hidden="true">
        {text.split("").map((ch, i) =>
            still ? (
                <span key={i}>{ch}</span>
            ) : (
                <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ y: "0.6em", opacity: 0, fontVariationSettings: '"wdth" 62' }}
                    animate={{ y: "0em", opacity: 1, fontVariationSettings: '"wdth" 125' }}
                    transition={{ duration: 0.9, delay: delay + i * 0.045, ease: [0.16, 1, 0.3, 1] }}
                >
                    {ch}
                </motion.span>
            )
        )}
    </span>
);

const Home = () => {
    const { t } = useLanguage();
    const ref = useRef<HTMLElement>(null);
    const still = useReducedMotion() ?? false;
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

    // Parallax: cada capa se mueve a su propia velocidad.
    const firstX = useTransform(scrollYProgress, [0, 1], ["0%", still ? "0%" : "-18%"]);
    const lastX = useTransform(scrollYProgress, [0, 1], ["0%", still ? "0%" : "14%"]);
    const backY = useTransform(scrollYProgress, [0, 1], ["0%", still ? "0%" : "45%"]);
    const truckX = useTransform(scrollYProgress, [0, 1], ["0vw", still ? "0vw" : "30vw"]);
    const carX = useTransform(scrollYProgress, [0, 1], ["0vw", still ? "0vw" : "16vw"]);
    const motoX = useTransform(scrollYProgress, [0, 1], ["0vw", still ? "0vw" : "24vw"]);

    return (
        <section ref={ref} id="home" className="relative flex flex-col overflow-hidden pt-24 md:min-h-[100svh]">
            {/* Capa de fondo: la palabra del oficio, muy grande y apenas visible */}
            <motion.p
                style={{ y: backY }}
                className="display outline-text pointer-events-none absolute -right-[4vw] top-[14%] select-none text-[34vw] md:text-[24vw]"
                aria-hidden="true"
            >
                stack
            </motion.p>

            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 md:px-8">
                <h1 className="display text-[12.5vw] text-ink md:text-[10vw] lg:text-[9rem]">
                    <span className="sr-only">Nicolas Bakanowski</span>
                    <motion.span style={{ x: firstX }} className="block">
                        <KineticLine text="Nicolas" delay={0.1} still={still} />
                    </motion.span>
                    <motion.span style={{ x: lastX }} className="block text-accent">
                        <KineticLine text="Bakanowski" delay={0.35} still={still} />
                    </motion.span>
                </h1>

                <div className="mt-auto flex flex-col gap-6 pt-12 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-xl text-ink md:text-2xl">{t.home.role}</p>
                        <p className="mt-1 text-mute">{t.home.stack}</p>
                    </div>
                    <nav className="flex flex-wrap gap-x-6 gap-y-2 text-mute md:pb-1" aria-label={t.home.linksLabel}>
                        <a href="#projects" className="text-link">
                            {t.home.seeProjects}
                        </a>
                        <a href={t.cv.href} download className="text-link">
                            {t.cv.download}
                        </a>
                        <a href="#contact" className="text-link">
                            {t.home.contactMe}
                        </a>
                    </nav>
                </div>
            </div>

            {/* La ruta: los vehículos de los proyectos avanzan a distinta velocidad */}
            <div className="relative mt-12 h-36 md:h-44" aria-hidden="true">
                <div className="absolute inset-x-0 bottom-6 border-t border-line" />
                <div className="absolute inset-x-0 bottom-3 flex gap-10 px-5 text-line">
                    {Array.from({ length: 24 }, (_, i) => (
                        <span key={i} className="h-0.5 w-10 shrink-0 bg-line" />
                    ))}
                </div>
                <motion.div style={{ x: carX }} className="absolute bottom-6 left-[44%] w-28 text-dim md:w-40">
                    <Car className="w-full" />
                </motion.div>
                <motion.div style={{ x: truckX }} className="absolute bottom-6 left-[2%] w-40 text-mute md:w-60">
                    <Truck className="w-full" />
                </motion.div>
                <motion.div style={{ x: motoX }} className="absolute bottom-6 left-[74%] w-16 text-accent md:w-24">
                    <Moto className="w-full" />
                </motion.div>
            </div>
        </section>
    );
};

export default Home;
