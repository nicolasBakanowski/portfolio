"use client";

import SectionHeader from "../SectionHeader";
import { motion } from "framer-motion";
import Image from "next/image";

// Foto de perfil (en /public). Si se pone en null, se muestra el monograma "NB".
const PHOTO: string | null = "/nicolas.jpg";

const facts = [
    { label: "Base", value: "Río Cuarto, Argentina · UTC−3" },
    { label: "Modalidad", value: "Remoto" },
    { label: "Formación", value: "Técnico Superior en Desarrollo de Software" },
    { label: "Desde", value: "2020" },
    { label: "Ahora", value: "Construyendo Lubrix" },
];

const About = () => {
    return (
        <section id="about" className="relative py-24 px-6 overflow-hidden">
            <SectionHeader number="01" title="Sobre mí" kicker="Antes de escribir código, entiendo cómo trabaja quien lo va a usar." />

            <div className="relative max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12 items-start text-left">
                {/* Foto o monograma */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative mx-auto lg:mx-0 w-56 sm:w-64"
                >
                    <div className="absolute -inset-3 rounded-2xl border border-ciberblue/30 translate-x-3 translate-y-3" aria-hidden />
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-sky-400/40 bg-slate-900">
                        {PHOTO ? (
                            <>
                                <Image src={PHOTO} alt="Foto de Nicolas Bakanowski" fill sizes="256px" className="object-cover" priority={false} />
                                <div className="absolute inset-0 bg-gradient-to-t from-ciberbackdark/70 via-transparent to-transparent" aria-hidden />
                            </>
                        ) : (
                            <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.25),transparent_60%)]">
                                <span className="font-[Orbitron] text-6xl text-white">
                                    N<span className="text-ciberblue">B</span>
                                </span>
                            </div>
                        )}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    <div className="font-[Inter] text-slate-300 text-base md:text-lg leading-relaxed space-y-5">
                        <p>
                            Soy Nicolas, desarrollador fullstack. Empecé en 2020 haciendo sistemas de gestión y desde
                            entonces trabajé en e-commerce, venta de entradas, reservas de viaje y software para talleres.
                        </p>
                        <p>
                            Lo que más me importa es que lo que construyo{" "}
                            <span className="text-white">se use de verdad</span>. Por eso, antes de diseñar una pantalla,
                            me fijo cómo trabaja la gente. Cuando hice AyreFren fui al taller a ver cómo organizaban cada
                            trabajo, y armé el sistema alrededor de esa forma de trabajar, no al revés.
                        </p>
                        <p>
                            Hoy trabajo principalmente con{" "}
                            <span className="text-ciberblue">React, Next.js, TypeScript, Node.js y Python</span>, y estoy
                            construyendo Lubrix, un software de gestión para lubricentros.
                        </p>
                    </div>

                    <dl className="mt-10 border-t border-sky-400/15">
                        {facts.map(({ label, value }) => (
                            <div key={label} className="flex gap-6 py-3 border-b border-sky-400/15">
                                <dt className="w-24 flex-shrink-0 font-[family-name:var(--font-geist-mono)] text-xs uppercase tracking-widest text-slate-500 pt-1">
                                    {label}
                                </dt>
                                <dd className="font-[Inter] text-slate-200">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
