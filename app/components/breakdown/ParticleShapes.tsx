"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export type ParticleShape = "bottle" | "bag" | "pin" | "drop" | "car" | "bell";

type Particle = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; color: string };

/** Dibuja la silueta de una figura centrada, en coordenadas de un lienzo de alto h. */
const drawShape = (ctx: CanvasRenderingContext2D, shape: ParticleShape, w: number, h: number) => {
    const s = h / 260;
    const x = w / 2;
    const y = h / 2;
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#fff";
    ctx.beginPath();
    if (shape === "bottle") {
        ctx.roundRect(x - 42 * s, y - 20 * s, 84 * s, 125 * s, 16 * s);
        ctx.moveTo(x - 42 * s, y - 10 * s);
        ctx.lineTo(x - 15 * s, y - 55 * s);
        ctx.lineTo(x + 15 * s, y - 55 * s);
        ctx.lineTo(x + 42 * s, y - 10 * s);
        ctx.rect(x - 15 * s, y - 100 * s, 30 * s, 50 * s);
        ctx.rect(x - 18 * s, y - 112 * s, 36 * s, 14 * s);
        ctx.fill();
    } else if (shape === "bag") {
        ctx.roundRect(x - 62 * s, y - 40 * s, 124 * s, 130 * s, 10 * s);
        ctx.fill();
        ctx.beginPath();
        ctx.lineWidth = 12 * s;
        ctx.arc(x, y - 40 * s, 34 * s, Math.PI, 0);
        ctx.stroke();
    } else if (shape === "drop") {
        ctx.moveTo(x, y - 110 * s);
        ctx.bezierCurveTo(x + 20 * s, y - 70 * s, x + 70 * s, y - 10 * s, x + 70 * s, y + 35 * s);
        ctx.arc(x, y + 35 * s, 70 * s, 0, Math.PI);
        ctx.bezierCurveTo(x - 70 * s, y - 10 * s, x - 20 * s, y - 70 * s, x, y - 110 * s);
        ctx.fill();
    } else if (shape === "car") {
        ctx.roundRect(x - 120 * s, y - 10 * s, 240 * s, 60 * s, 18 * s);
        ctx.moveTo(x - 70 * s, y - 8 * s);
        ctx.lineTo(x - 40 * s, y - 60 * s);
        ctx.lineTo(x + 45 * s, y - 60 * s);
        ctx.lineTo(x + 80 * s, y - 8 * s);
        ctx.fill();
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x - 70 * s, y + 52 * s, 30 * s, 0, Math.PI * 2);
        ctx.arc(x + 70 * s, y + 52 * s, 30 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = "source-over";
        ctx.beginPath();
        ctx.arc(x - 70 * s, y + 52 * s, 22 * s, 0, Math.PI * 2);
        ctx.arc(x + 70 * s, y + 52 * s, 22 * s, 0, Math.PI * 2);
        ctx.fill();
    } else if (shape === "bell") {
        ctx.moveTo(x - 75 * s, y + 55 * s);
        ctx.quadraticCurveTo(x - 55 * s, y + 30 * s, x - 55 * s, y - 20 * s);
        ctx.bezierCurveTo(x - 55 * s, y - 85 * s, x + 55 * s, y - 85 * s, x + 55 * s, y - 20 * s);
        ctx.quadraticCurveTo(x + 55 * s, y + 30 * s, x + 75 * s, y + 55 * s);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y + 72 * s, 18 * s, 0, Math.PI * 2);
        ctx.arc(x, y - 88 * s, 12 * s, 0, Math.PI * 2);
        ctx.fill();
    } else {
        ctx.arc(x, y - 30 * s, 58 * s, 0, Math.PI * 2);
        ctx.moveTo(x - 50 * s, y);
        ctx.lineTo(x, y + 100 * s);
        ctx.lineTo(x + 50 * s, y);
        ctx.fill();
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y - 30 * s, 22 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = "source-over";
    }
};

/** Puntos de la silueta, tomados cada `gap` píxeles. */
const sample = (shape: ParticleShape, w: number, h: number, gap: number) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    if (!ctx) return [];
    drawShape(ctx, shape, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;
    const out: [number, number][] = [];
    for (let py = 0; py < h; py += gap) for (let px = 0; px < w; px += gap) if (data[(py * w + px) * 4 + 3] > 128) out.push([px, py]);
    return out;
};

/** Figuras de partículas: los puntos se reacomodan de una forma a otra y se apartan del puntero. */
const ParticleShapes = ({ shapes, labels }: { shapes: ParticleShape[]; labels: string[] }) => {
    const wrap = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const still = useReducedMotion() ?? false;
    const [idx, setIdx] = useState(0);
    const idxRef = useRef(0);

    useEffect(() => {
        const el = canvas.current;
        const box = wrap.current;
        if (!el || !box) return;
        const ctx = el.getContext("2d");
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const W = box.clientWidth;
        const H = 260;
        el.width = W * dpr;
        el.height = H * dpr;
        el.style.height = `${H}px`;
        ctx.scale(dpr, dpr);

        const gap = W < 500 ? 6 : 5;
        const targets = shapes.map((sh) => sample(sh, W, H, gap));
        const count = Math.max(...targets.map((t) => t.length));
        const parts: Particle[] = Array.from({ length: count }, (_, i) => {
            const [tx, ty] = targets[0][i % targets[0].length];
            return {
                x: still ? tx : Math.random() * W,
                y: still ? ty : Math.random() * H,
                vx: 0,
                vy: 0,
                tx,
                ty,
                color: i % 6 === 0 ? "#e5642f" : i % 3 === 0 ? "#9a9994" : "#ececea",
            };
        });

        const retarget = (k: number) => {
            const t = targets[k];
            parts.forEach((p, i) => {
                [p.tx, p.ty] = t[i % t.length];
            });
        };

        const mouse = { x: -999, y: -999 };
        const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            mouse.x = e.clientX - r.left;
            mouse.y = e.clientY - r.top;
        };
        const leave = () => {
            mouse.x = -999;
            mouse.y = -999;
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);

        const draw = () => {
            ctx.clearRect(0, 0, W, H);
            for (const p of parts) {
                ctx.fillStyle = p.color;
                ctx.fillRect(p.x, p.y, 2.4, 2.4);
            }
        };

        if (still) {
            draw();
            return () => {
                el.removeEventListener("pointermove", move);
                el.removeEventListener("pointerleave", leave);
            };
        }

        let raf = 0;
        let running = true;
        const tick = () => {
            for (const p of parts) {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const d2 = dx * dx + dy * dy;
                if (d2 < 3600) {
                    const f = (3600 - d2) / 3600;
                    p.vx += (dx / Math.sqrt(d2 + 1)) * f * 3;
                    p.vy += (dy / Math.sqrt(d2 + 1)) * f * 3;
                }
                p.vx = (p.vx + (p.tx - p.x) * 0.045) * 0.82;
                p.vy = (p.vy + (p.ty - p.y) * 0.045) * 0.82;
                p.x += p.vx;
                p.y += p.vy;
            }
            draw();
            if (running) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        const timer = setInterval(() => {
            idxRef.current = (idxRef.current + 1) % shapes.length;
            setIdx(idxRef.current);
            retarget(idxRef.current);
            for (const p of parts) {
                p.vx += (Math.random() - 0.5) * 14;
                p.vy += (Math.random() - 0.5) * 14;
            }
        }, 3200);

        // Se detiene cuando el lienzo no se ve, para no gastar batería.
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !running) {
                running = true;
                raf = requestAnimationFrame(tick);
            } else if (!e.isIntersecting) {
                running = false;
                cancelAnimationFrame(raf);
            }
        });
        io.observe(el);

        return () => {
            running = false;
            cancelAnimationFrame(raf);
            clearInterval(timer);
            io.disconnect();
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
        };
    }, [shapes, still]);

    return (
        <div ref={wrap} className="relative w-full">
            <canvas ref={canvas} className="block w-full touch-none" aria-hidden="true" />
            <div className="h-8 text-center" aria-live="polite">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={idx}
                        className="text-lg font-bold display text-ink"
                        initial={still ? false : { opacity: 0, y: 10, letterSpacing: "0.3em" }}
                        animate={{ opacity: 1, y: 0, letterSpacing: "0.02em" }}
                        exit={still ? undefined : { opacity: 0, y: -10 }}
                        transition={{ duration: 0.4 }}
                    >
                        {labels[idx]}
                    </motion.p>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default ParticleShapes;
