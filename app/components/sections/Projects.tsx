"use client";

import SectionHeader from "../SectionHeader";
import TiltCard from "../TiltCard";
import { motion } from "framer-motion";
import { FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";

const featured = {
    title: "Lubrix",
    tagline: "Software de gestión para lubricentros",
    text: "Lo estoy construyendo ahora. Cada vehículo se busca por patente y muestra todo su historial de servicios. Suma turnos por sucursal con control de capacidad, recordatorios automáticos por WhatsApp según kilómetros o meses, y stock que se descuenta solo en cada servicio.",
    points: ["Multi-sucursal, con datos aislados por cliente", "Recordatorios automáticos por WhatsApp", "Stock con transferencias entre sucursales"],
    tags: ["TypeScript", "Multi-tenant", "Google OAuth", "Vercel"],
    link: "https://lubrix-eight.vercel.app",
};

type Project = {
    title: string;
    meta: string;
    text: string;
    tags: string[];
    link?: string;
    anchor?: string;
};

const projects: Project[] = [
    {
        title: "DOZZZE",
        meta: "DivergTech LLC · 2025–2026",
        text: "Plataforma de reservas de viaje. Hice el flujo completo de reserva, un mapa con filtros por radio geográfico y la versión PWA en inglés y español.",
        tags: ["Next.js", "React 19", "TanStack Query", "Leaflet"],
    },
    {
        title: "AyreFren",
        meta: "SaaS vendido · 2025",
        text: "Sistema de gestión para un taller de camiones. Lo cuento en detalle en el caso de estudio.",
        tags: ["FastAPI", "PostgreSQL", "Next.js"],
        anchor: "#case",
    },
    {
        title: "VueltaBuena",
        meta: "Producto propio · 2023–2026",
        text: "E-commerce de bebidas con varias tiendas, pedidos en tiempo real y confirmación por WhatsApp. Lo despliego yo en un VPS con Nginx y Docker.",
        tags: ["Next.js", "Express", "MySQL", "Socket.io"],
        link: "https://vueltabuena.com",
    },
    {
        title: "Clubber",
        meta: "Principal dev frontend · 2026",
        text: "Venta de entradas con precios dinámicos, Mercado Pago, sistema de relaciones públicas y control de acceso en la puerta.",
        tags: ["Next.js", "TypeScript", "Mercado Pago", "PWA"],
        link: "https://clubbertickets.com",
    },
    {
        title: "Sitios para clientes",
        meta: "2025–2026",
        text: "Un bróker de seguros, un emprendimiento inmobiliario, un consultorio de psicología y una tienda de limpieza.",
        tags: ["Next.js", "Tailwind CSS"],
        link: "https://heybroker.com.ar",
    },
];

const Projects = () => {
    return (
        <section id="projects" className="relative py-24 px-6 overflow-hidden">
            <SectionHeader number="04" title="Proyectos" kicker="Productos propios, trabajo para empresas y sitios para clientes." />

            <div className="relative max-w-5xl mx-auto text-left">
                {/* Proyecto destacado */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <TiltCard max={5} className="rounded-2xl overflow-hidden border border-sky-400/30 bg-gradient-to-br from-slate-900 to-slate-950">
                        <div className="h-1 w-full bg-gradient-to-r from-ciberblue via-sky-300 to-indigo-400" />
                        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-8 p-7 md:p-10">
                            <div>
                                <p className="font-[family-name:var(--font-geist-mono)] text-xs uppercase tracking-widest text-ciberblue">
                                    Proyecto actual
                                </p>
                                <h3 className="mt-3 font-[Orbitron] text-3xl md:text-4xl text-white">{featured.title}</h3>
                                <p className="mt-1 font-[Inter] text-slate-400">{featured.tagline}</p>
                                <p className="mt-5 font-[Inter] text-slate-300 leading-relaxed">{featured.text}</p>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {featured.tags.map((t) => (
                                        <span key={t} className="font-[Inter] text-xs text-sky-100 border border-sky-400/30 bg-sky-400/5 rounded px-2 py-1">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="flex flex-col justify-between gap-8">
                                <ul className="space-y-4">
                                    {featured.points.map((pt) => (
                                        <li key={pt} className="flex gap-3 font-[Inter] text-slate-200">
                                            <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ciberblue" />
                                            {pt}
                                        </li>
                                    ))}
                                </ul>
                                <a
                                    href={featured.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="self-start inline-flex items-center gap-2 rounded-lg bg-ciberblue px-5 py-2.5 font-[Inter] font-semibold text-slate-950 hover:bg-sky-300 transition"
                                >
                                    Ver Lubrix <FaExternalLinkAlt className="w-3 h-3" />
                                </a>
                            </div>
                        </div>
                    </TiltCard>
                </motion.div>

                {/* Resto de proyectos */}
                <ul className="mt-14 border-t border-sky-400/15">
                    {projects.map((p, i) => {
                        const href = p.anchor ?? p.link;
                        const external = !p.anchor && !!p.link;
                        return (
                            <motion.li
                                key={p.title}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.05 }}
                                className="border-b border-sky-400/15"
                            >
                                <div className="group grid grid-cols-1 md:grid-cols-[220px_1fr_auto] gap-3 md:gap-8 py-7">
                                    <div>
                                        <h3 className="font-[Orbitron] text-lg text-white group-hover:text-ciberblue transition-colors">{p.title}</h3>
                                        <p className="mt-1 font-[family-name:var(--font-geist-mono)] text-xs text-slate-500">{p.meta}</p>
                                    </div>
                                    <div>
                                        <p className="font-[Inter] text-slate-300 leading-relaxed">{p.text}</p>
                                        <p className="mt-3 font-[family-name:var(--font-geist-mono)] text-xs text-sky-300/80">{p.tags.join("  ·  ")}</p>
                                    </div>
                                    {href && (
                                        <a
                                            href={href}
                                            target={external ? "_blank" : undefined}
                                            rel={external ? "noopener noreferrer" : undefined}
                                            className="self-start inline-flex items-center gap-2 font-[Inter] text-sm text-ciberblue hover:text-sky-300 whitespace-nowrap"
                                        >
                                            {external ? "Ver sitio" : "Ver caso"}
                                            {external ? <FaExternalLinkAlt className="w-3 h-3" /> : <FaArrowRight className="w-3 h-3" />}
                                        </a>
                                    )}
                                </div>
                            </motion.li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};

export default Projects;
