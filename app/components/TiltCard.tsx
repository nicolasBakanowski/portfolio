"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ReactNode, MouseEvent } from "react";

interface TiltCardProps {
    children: ReactNode;
    className?: string;
    max?: number;
    onClick?: () => void;
}

/** Tarjeta que se inclina en 3D siguiendo el mouse, con un reflejo de luz. */
const TiltCard = ({ children, className = "", max = 12, onClick }: TiltCardProps) => {
    const x = useMotionValue(0.5);
    const y = useMotionValue(0.5);
    const rotateX = useSpring(useTransform(y, [0, 1], [max, -max]), { stiffness: 200, damping: 18 });
    const rotateY = useSpring(useTransform(x, [0, 1], [-max, max]), { stiffness: 200, damping: 18 });
    const glareX = useTransform(x, [0, 1], ["0%", "100%"]);
    const glareY = useTransform(y, [0, 1], ["0%", "100%"]);
    const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(56,189,248,0.22), transparent 60%)`;

    const handleMove = (e: MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width);
        y.set((e.clientY - rect.top) / rect.height);
    };

    const reset = () => {
        x.set(0.5);
        y.set(0.5);
    };

    return (
        <div style={{ perspective: 900 }} className="w-full h-full">
            <motion.div
                onMouseMove={handleMove}
                onMouseLeave={reset}
                onClick={onClick}
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                whileHover={{ scale: 1.03 }}
                className={`relative w-full h-full ${className}`}
            >
                {children}
                <motion.div className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: glare }} />
            </motion.div>
        </div>
    );
};

export default TiltCard;
