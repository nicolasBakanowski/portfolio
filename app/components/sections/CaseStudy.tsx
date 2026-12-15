"use client";

import SectionHeader from "../SectionHeader";
import { motion } from "framer-motion";

const steps = [
    {
        n: "01",
        title: "El problema",
        text: "El taller manejaba todo con un montón de planillas de Excel: órdenes de trabajo, repuestos y pagos. Mantener la información organizada dependía de cada persona y de cada archivo.",
    },
    {
        n: "02",
        title: "Fui al taller",
        text: "Antes de diseñar nada, fui a ver cómo hacían cada trabajo: quién recibe el camión, quién lo repara, quién lo revisa y cómo se cobra. La idea era entender su forma de trabajar, no imponer otra.",
    },
    {
        n: "03",
        title: "La solución",
        text: "Un sistema que respeta ese flujo y lo automatiza: órdenes de trabajo con roles para recepción, mecánicos y revisores, facturación con varios medios de pago y reportes de productividad, balances y liquidaciones.",
    },
    {
        n: "04",
        title: "El resultado",
        text: "Toda la información del taller organizada en un solo lugar, con la misma forma de trabajar de siempre pero sin planillas. El producto terminó vendiéndose.",
    },
];

const stack = ["FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Next.js", "TypeScript", "pytest", "Docker"];

const CaseStudy = () => {
    return (
        <section id="case" className="relative py-24 px-6 overflow-hidden">
            <SectionHeader number="03" title="Caso de estudio" kicker="AyreFren: de planillas de Excel a un sistema hecho a medida del taller." />

            <div className="relative max-w-5xl mx-auto text-left">
                <div className="flex flex-wrap items-center gap-3 mb-10 font-[family-name:var(--font-geist-mono)] text-xs uppercase tracking-widest text-slate-400">
                    <span className="rounded-full border border-ciberblue/50 text-ciberblue px-3 py-1">Proyecto vendido</span>
                    <span>SaaS de gestión para talleres de camiones</span>
                    <span className="text-slate-600">·</span>
                    <span>2025 · Equipo de 2</span>
                </div>

                <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                    {steps.map((step, i) => (
                        <motion.li
                            key={step.n}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            className="relative pl-14"
                        >
                            <span className="absolute left-0 top-0 font-[family-name:var(--font-geist-mono)] text-2xl text-ciberblue/80">{step.n}</span>
                            <h3 className="font-[Orbitron] text-lg text-white">{step.title}</h3>
                            <p className="mt-2 font-[Inter] text-slate-300 leading-relaxed">{step.text}</p>
                        </motion.li>
                    ))}
                </ol>

                <div className="mt-12 pt-6 border-t border-sky-400/15 flex flex-wrap items-center gap-2">
                    <span className="mr-2 font-[family-name:var(--font-geist-mono)] text-xs uppercase tracking-widest text-slate-500">Stack</span>
                    {stack.map((t) => (
                        <span key={t} className="font-[Inter] text-sm text-sky-100 border border-sky-400/30 bg-sky-400/5 rounded px-2.5 py-1">
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudy;
