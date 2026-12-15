"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
    number: string;
    title: string;
    kicker?: string;
}

/** Encabezado de sección alineado a la izquierda, con numeración y una bajada corta. */
const SectionHeader = ({ number, title, kicker }: SectionHeaderProps) => {
    return (
        <motion.header
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative z-10 w-full max-w-5xl mx-auto text-left mb-14"
        >
            <div className="flex items-center gap-4 font-[family-name:var(--font-geist-mono)] text-sm text-ciberblue">
                <span>{number}</span>
                <span className="h-px w-12 bg-ciberblue/60" />
                <span className="uppercase tracking-[0.2em] text-slate-400">{title}</span>
            </div>
            {kicker && (
                <h2 className="mt-5 max-w-3xl text-3xl md:text-4xl font-semibold font-[Orbitron] leading-tight text-white">
                    {kicker}
                </h2>
            )}
        </motion.header>
    );
};

export default SectionHeader;
