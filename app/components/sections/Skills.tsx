"use client";

import SectionHeader from "../SectionHeader";
import { motion } from "framer-motion";

type Level = "daily" | "projects" | "learning";

const levels: Record<Level, { label: string; chip: string; dot: string }> = {
    daily: {
        label: "Uso diario",
        chip: "border-ciberblue text-white shadow-[0_0_10px_#38bdf870]",
        dot: "bg-ciberblue shadow-[0_0_8px_#38bdf8]",
    },
    projects: {
        label: "Proyectos reales",
        chip: "border-indigo-400/60 text-indigo-200",
        dot: "bg-indigo-400",
    },
    learning: {
        label: "Cursos y pruebas técnicas",
        chip: "border-gray-500 text-gray-400",
        dot: "bg-gray-500",
    },
};

const categories: { name: string; items: [string, Level][] }[] = [
    {
        name: "Lenguajes",
        items: [["TypeScript", "daily"], ["JavaScript", "daily"], ["Python", "projects"], ["SQL", "projects"], ["Java", "learning"]],
    },
    {
        name: "Frontend",
        items: [
            ["React", "daily"], ["Next.js", "daily"], ["Redux Toolkit", "daily"], ["Tailwind CSS", "daily"],
            ["TanStack Query", "projects"], ["React Hook Form", "projects"], ["Framer Motion", "projects"],
            ["Sass", "projects"], ["React Native", "projects"], ["Angular", "learning"],
        ],
    },
    {
        name: "Backend",
        items: [
            ["Node.js", "daily"], ["Express", "daily"], ["Socket.io", "projects"], ["FastAPI", "projects"],
            ["Flask", "projects"], ["Spring Boot", "learning"],
        ],
    },
    {
        name: "Bases de datos",
        items: [
            ["MySQL", "daily"], ["Sequelize", "daily"], ["PostgreSQL", "projects"], ["SQLAlchemy", "projects"],
            ["MongoDB", "projects"], ["Mongoose", "projects"],
        ],
    },
    {
        name: "Auth e integraciones",
        items: [["JWT", "daily"], ["OAuth2", "projects"], ["Mercado Pago", "projects"], ["Swagger", "projects"], ["Sentry", "projects"], ["Stripe", "learning"]],
    },
    {
        name: "DevOps y testing",
        items: [
            ["Docker", "daily"], ["Vercel", "daily"], ["Git", "daily"], ["Nginx", "projects"], ["PM2", "projects"],
            ["Jest", "projects"], ["Vitest", "projects"], ["pytest", "projects"], ["JUnit", "learning"],
        ],
    },
];

const Skills = () => {
    return (
        <section id="skills" className="relative py-24 px-6 overflow-hidden">
            <div className="absolute inset-0 bg-grid" aria-hidden />
            <SectionHeader number="05" title="Tecnologías" kicker="Con qué trabajo todos los días, y qué conozco." />

            {/* Leyenda */}
            <div className="relative max-w-5xl mx-auto flex flex-wrap gap-x-6 gap-y-2 mb-10 font-[Inter] text-sm text-gray-300">
                {(Object.keys(levels) as Level[]).map((lvl) => (
                    <span key={lvl} className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${levels[lvl].dot}`} />
                        {levels[lvl].label}
                    </span>
                ))}
            </div>

            <div className="relative max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                {categories.map((cat, i) => (
                    <motion.div
                        key={cat.name}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="bg-slate-950/85 border border-sky-400/25 rounded-xl p-5 hover:border-ciberblue/60 transition-colors"
                    >
                        <h3 className="font-[Orbitron] text-ciberblue text-lg mb-4">{cat.name}</h3>
                        <div className="flex flex-wrap gap-2">
                            {cat.items.map(([name, lvl]) => (
                                <span
                                    key={name}
                                    className={`font-[Inter] text-sm border rounded px-2.5 py-1 bg-black/60 ${levels[lvl].chip}`}
                                >
                                    {name}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
