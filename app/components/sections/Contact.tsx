"use client";

import SectionHeader from "../SectionHeader";
import { motion } from "framer-motion";
import { FaEnvelope, FaFileDownload, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const links = [
    { label: "Email", href: "mailto:nicolasbakanowski@gmail.com", icon: FaEnvelope },
    { label: "LinkedIn", href: "https://linkedin.com/in/nicolasbakanowski", icon: FaLinkedin },
    { label: "GitHub", href: "https://github.com/nicolasBakanowski", icon: FaGithub },
    { label: "WhatsApp", href: "https://wa.me/543584379276", icon: FaWhatsapp },
    { label: "Descargar CV", href: "/Nicolas-Bakanowski-CV.pdf", icon: FaFileDownload },
];

const Contact = () => {
    return (
        <section id="contact" className="relative py-24 px-6 border-t border-sky-400/20">
            <SectionHeader number="06" title="Contacto" kicker="Disponible para propuestas laborales y proyectos." />

            <div className="relative max-w-5xl mx-auto">
            <p className="font-[Inter] text-slate-400 text-base max-w-xl mb-10">
                Río Cuarto, Argentina · Trabajo remoto · Respuesta dentro de las 24 horas
            </p>

            <div className="flex flex-wrap gap-4">
                {links.map(({ label, href, icon: Icon }, i) => (
                    <motion.a
                        key={label}
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="flex items-center gap-3 text-lg border border-ciberblue/60 bg-sky-400/5 font-medium rounded-lg px-5 py-3 text-white transition-all duration-300 hover:bg-ciberbluedown hover:shadow-[0_0_15px_#38bdf8]"
                    >
                        <Icon className="w-5 h-5 text-ciberblue" />
                        {label}
                    </motion.a>
                ))}
            </div>

            </div>

            <p className="mt-20 text-center font-[family-name:var(--font-geist-mono)] text-xs text-slate-600">© {new Date().getFullYear()} Nicolas Bakanowski</p>
        </section>
    );
};

export default Contact;
