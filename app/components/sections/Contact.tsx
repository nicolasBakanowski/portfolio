"use client";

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
        <section id="contact" className="relative py-24 px-6 text-center bg-ciberbackdark border-t border-sky-400/20">
            <h2 className="text-4xl md:text-5xl font-semibold font-[Orbitron] neon-text-white drop-shadow-lg">
                Contacto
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

            <p className="font-[Inter] text-gray-300 text-base sm:text-lg max-w-xl mx-auto mb-10">
                ¿Tenés un proyecto o una propuesta de trabajo? Escribime y lo charlamos.
                <br />
                <span className="text-gray-400 text-sm">Río Cuarto, Argentina · Disponible para trabajo remoto</span>
            </p>

            <div className="flex flex-wrap justify-center gap-4">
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
                        className="flex items-center gap-3 text-lg border border-ciberblue/60 bg-sky-400/5 backdrop-blur font-medium rounded-lg px-5 py-3 text-white transition-all duration-300 hover:bg-ciberbluedown hover:shadow-[0_0_15px_#38bdf8]"
                    >
                        <Icon className="w-5 h-5 text-ciberblue" />
                        {label}
                    </motion.a>
                ))}
            </div>

            <p className="mt-16 font-[Inter] text-xs text-gray-500">© {new Date().getFullYear()} Nicolas Bakanowski</p>
        </section>
    );
};

export default Contact;
