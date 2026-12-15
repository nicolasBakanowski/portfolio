"use client";

import { motion } from "framer-motion";
import ProjectCard from "../ProjectCard";

const projects = [
    {
        title: "Lubrix",
        description: "SaaS de gestión para lubricentros con turnos, stock y recordatorios.",
        details:
            "Búsqueda de vehículos por patente con historial completo de servicios, fichas de clientes, turnos por sucursal con control de capacidad, recordatorios automáticos por WhatsApp según kilómetros o meses, y control de stock con transferencias entre sucursales. Arquitectura multi-sucursal con aislamiento de datos y login con Google.",
        tags: ["TypeScript", "Multi-tenant", "Google OAuth", "Vercel"],
        link: "https://lubrix-eight.vercel.app",
    },
    {
        title: "DOZZZE",
        description: "Plataforma de reservas de viaje para DivergTech LLC.",
        details:
            "Flujo completo de reservas: búsqueda, filtrado, selección de habitaciones y borradores. Mapa interactivo con agrupación de marcadores y filtros por radio geográfico, más de 49 componentes reutilizables, autenticación con OAuth, internacionalización EN/ES, PWA mobile-first y tests de la lógica de precios con Vitest.",
        tags: ["Next.js", "React 19", "TanStack Query", "Tailwind", "Leaflet", "Vitest"],
    },
    {
        title: "AyreFren",
        description: "SaaS de gestión para talleres de camiones.",
        details:
            "Órdenes de trabajo con roles para recepción, mecánicos y revisores; facturación con múltiples medios de pago y transacciones atómicas; reportes financieros de productividad, balances y liquidaciones. Autenticación JWT/OAuth2, documentación con Swagger, tests con pytest y entornos con Docker Compose. Desarrollado en equipo de 2 y vendido.",
        tags: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Next.js", "pytest", "Docker"],
        badge: "Vendido",
    },
    {
        title: "VueltaBuena",
        description: "E-commerce de bebidas multi-tienda con pedidos en tiempo real.",
        details:
            "Flujo completo de compra con carrito persistente y checkout para retiro o envío, seguimiento de pedidos en tiempo real con Socket.io y confirmaciones por WhatsApp, panel administrativo de productos, pedidos y sorteos. Seguridad con JWT, Google OAuth, roles y rate limiting. Deploy en VPS con Nginx, PM2 y Docker.",
        tags: ["Next.js", "Express", "MySQL", "Socket.io", "Redux Toolkit", "Docker"],
        link: "https://vueltabuena.com",
    },
    {
        title: "Clubber",
        description: "Venta de entradas para eventos con Mercado Pago.",
        details:
            "Flujo de compra con precios dinámicos y promociones NxM integrado con Mercado Pago, sistema de RRPP con reparto automático y cupos, control de acceso con reingreso y check-in, PWA y SEO dinámico por evento. Principal desarrollador frontend.",
        tags: ["Next.js", "TypeScript", "Mercado Pago", "PWA"],
        link: "https://clubbertickets.com",
    },
    {
        title: "Sitios web",
        description: "Landings y sitios para clientes de distintos rubros.",
        details:
            "Sitios para un bróker de seguros (heybroker.com.ar), un emprendimiento inmobiliario (altosdemargarita.com), un consultorio de psicología y una tienda de limpieza con pedidos por WhatsApp. Diseño responsive, rápido y optimizado para SEO.",
        tags: ["Next.js", "Tailwind CSS", "TypeScript"],
        link: "https://heybroker.com.ar",
    },
];

const Projects = () => {
    return (
        <section id="projects" className="relative py-24 px-6 text-center bg-ciberbackdark overflow-hidden">
            <h2 className="text-4xl md:text-5xl font-semibold font-[Orbitron] neon-text-white drop-shadow-lg">
                Mis Proyectos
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

            <div className="mt-4 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
                {projects.map((project) => (
                    <ProjectCard key={project.title} {...project} />
                ))}
            </div>
        </section>
    );
};

export default Projects;
