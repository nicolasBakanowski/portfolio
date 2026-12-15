"use client";

import { motion } from "framer-motion";

type Level = "daily" | "projects" | "learning";

const levels: Record<Level, { label: string; chip: string; dot: string }> = {
    daily: {
        label: "Uso diario",
        chip: "border-ciberpink text-white shadow-[0_0_8px_#c169c0]",
        dot: "bg-ciberpink shadow-[0_0_6px_#ff00ff]",
    },
    projects: {
        label: "Proyectos reales",
        chip: "border-cyan-400/70 text-cyan-200",
        dot: "bg-cyan-400",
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
        <section id="skills" className="relative py-20 px-6 text-center bg-ciberbackdark">
            <h2 className="text-4xl md:text-5xl font-semibold font-[Orbitron] neon-text-white drop-shadow-lg">
                Tecnologías
            </h2>

            <div className="w-full flex justify-center my-10">
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="w-48 h-1 bg-ciberpink shadow-[0_0_10px_#ff00ff] drop-shadow-xl"
                />
            </div>

            {/* Leyenda */}
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10 font-[Inter] text-sm text-gray-300">
                {(Object.keys(levels) as Level[]).map((lvl) => (
                    <span key={lvl} className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${levels[lvl].dot}`} />
                        {levels[lvl].label}
                    </span>
                ))}
            </div>

            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                {categories.map((cat, i) => (
                    <motion.div
                        key={cat.name}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="bg-black/75 border-2 border-ciberpink/60 rounded-lg p-5"
                    >
                        <h3 className="font-[Orbitron] text-ciberpink text-lg mb-4">{cat.name}</h3>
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
