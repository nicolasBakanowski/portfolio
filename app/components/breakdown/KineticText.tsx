"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Tipografía cinética: cada palabra entra girando y subiendo, una detrás de otra. */
const KineticText = ({ text, className = "" }: { text: string; className?: string }) => {
    const still = useReducedMotion();
    if (still) return <p className={className}>{text}</p>;
    return (
        <p className={className} aria-label={text}>
            {text.split(" ").map((word, i) => (
                <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
                    <motion.span
                        className="inline-block"
                        initial={{ y: "110%", rotate: 8, opacity: 0 }}
                        animate={{ y: "0%", rotate: 0, opacity: 1 }}
                        transition={{ duration: 0.55, delay: 0.15 + i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                        {word}
                    </motion.span>
                    {"\u00a0"}
                </span>
            ))}
        </p>
    );
};

export default KineticText;
