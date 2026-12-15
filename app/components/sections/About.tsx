"use client";

import { motion } from "framer-motion";
import { FaGraduationCap, FaMapMarkerAlt, FaRocket, FaLayerGroup } from "react-icons/fa";

const facts = [
    { icon: FaRocket, title: "Desde 2020", text: "desarrollando software de forma profesional" },
    { icon: FaLayerGroup, title: "Frontend + Backend", text: "de la idea al deploy en producción" },
    { icon: FaGraduationCap, title: "Técnico Superior", text: "en Desarrollo de Software · ITEC Río Cuarto" },
    { icon: FaMapMarkerAlt, title: "Río Cuarto, Argentina", text: "disponible para trabajo remoto" },
];

const About = () => {
    return (
        <section id="about" className="relative py-24 px-6 text-center bg-ciberbackdark overflow-hidden">
            <h2 className="text-4xl md:text-5xl font-semibold font-[Orbitron] neon-text-white drop-shadow-lg">
                Sobre mí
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
                    <p>
                        Soy <span className="text-white font-semibold">Fullstack Developer</span> y me especializo en{" "}
                        <span className="text-ciberblue">React, Next.js, TypeScript, Node.js y Python</span>. Me gusta
                        construir productos completos: desde la interfaz y la experiencia de usuario hasta las APIs, las
                        bases de datos, la autenticación y el deploy.
                    </p>
                    <p>
                        Trabajé en plataformas de reservas de viaje, e-commerce, venta de entradas y sistemas de gestión.
                        Creé y vendí <span className="text-white font-semibold">AyreFren</span>, un SaaS para talleres, y hoy
                        desarrollo <span className="text-white font-semibold">Lubrix</span>, un software de gestión para
                        lubricentros.
                    </p>
                    <p>Me enfoco en entregar soluciones mantenibles, que funcionen bien en producción y resuelvan necesidades reales del negocio.</p>
                </motion.div>

                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                    {facts.map(({ icon: Icon, title, text }, i) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="flex items-center gap-4 bg-slate-950/60 backdrop-blur-md border border-sky-400/25 rounded-xl px-4 py-3 shadow-[0_0_10px_#38bdf820]"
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
