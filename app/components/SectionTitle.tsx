"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Título de sección muy ancho que se desliza en horizontal mientras la sección pasa. */
const SectionTitle = ({ children, align = "left" }: { children: string; align?: "left" | "right" }) => {
    const ref = useRef<HTMLHeadingElement>(null);
    const still = useReducedMotion() ?? false;
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const from = align === "left" ? "6%" : "-6%";
    const to = align === "left" ? "-6%" : "6%";
    const x = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : [from, to]);

    return (
        <h2 ref={ref} className={`display text-[13vw] text-ink md:text-[8vw] lg:text-[7.5rem] ${align === "right" ? "text-right" : ""}`}>
            <motion.span style={{ x }} className="inline-block whitespace-nowrap">
                {children}
            </motion.span>
        </h2>
    );
};

export default SectionTitle;
