"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Línea curva que recorre toda la página por detrás del contenido y se va
 * pintando en celeste a medida que el usuario hace scroll.
 *
 * El recorrido se calcula a partir de las secciones reales: en cada sección la
 * línea baja por uno de los márgenes laterales y cruza de lado en los espacios
 * entre secciones. En "Experiencia" se une a la línea de tiempo (elemento con
 * `data-line-anchor`) y termina sobre el título de "Contacto".
 */

type Run = { x: number; y1: number; y2: number };
type Node = { x: number; y: number };

// Lado del recorrido para cada sección: L = izquierda, R = derecha.
const SIDES: Record<string, "L" | "R"> = {
    home: "L",
    about: "R",
    experience: "L",
    case: "R",
    projects: "L",
    skills: "R",
};

const ScrollLine = () => {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<SVGPathElement>(null);
    const glowRef = useRef<SVGPathElement>(null);
    const wrapTop = useRef(0);
    const lit = useRef<boolean[]>([]);
    const tipRef = useRef<SVGCircleElement>(null);
    const nodeRefs = useRef<(SVGCircleElement | null)[]>([]);
    const samples = useRef<{ len: number; x: number; y: number }[]>([]);
    const nodeLens = useRef<number[]>([]);
    const totalLen = useRef(0);

    const [geo, setGeo] = useState<{ d: string; w: number; h: number; nodes: Node[] }>({ d: "", w: 0, h: 0, nodes: [] });

    // Construye el recorrido midiendo las secciones.
    const build = useCallback(() => {
        const wrap = wrapperRef.current?.parentElement;
        if (!wrap) return;
        const base = wrap.getBoundingClientRect();
        wrapTop.current = base.top + window.scrollY;
        const w = wrap.clientWidth;
        const h = wrap.scrollHeight;
        const margin = w < 640 ? 10 : Math.max(24, Math.min(w * 0.04, 64));
        const sideX = (side: "L" | "R") => (side === "L" ? margin : w - margin);
        const top = (el: Element) => el.getBoundingClientRect().top - base.top;
        const bottom = (el: Element) => el.getBoundingClientRect().bottom - base.top;

        const runs: Run[] = [];
        const nodes: Node[] = [];

        for (const [id, side] of Object.entries(SIDES)) {
            const sec = document.getElementById(id);
            if (!sec) continue;
            const x = sideX(side);
            const sTop = top(sec) + (id === "home" ? 90 : 40);
            const sBottom = bottom(sec) - 40;

            if (id === "experience") {
                // Se une a la línea de tiempo visible (escritorio o celular).
                const anchor = Array.from(sec.querySelectorAll<HTMLElement>("[data-line-anchor]")).find(
                    (el) => el.getBoundingClientRect().height > 0
                );
                if (anchor) {
                    const r = anchor.getBoundingClientRect();
                    const ax = r.left + r.width / 2 - base.left;
                    runs.push({ x, y1: sTop, y2: top(anchor) - 90 });
                    runs.push({ x: ax, y1: top(anchor), y2: bottom(anchor) });
                    nodes.push({ x, y: sTop });
                    continue;
                }
            }
            runs.push({ x, y1: sTop, y2: sBottom });
            nodes.push({ x, y: sTop });
        }

        // Final: junto al encabezado de Contacto.
        const contact = document.getElementById("contact");
        if (contact) {
            const header = contact.querySelector("header");
            const hx = header ? header.getBoundingClientRect().left - base.left - 28 : w / 2;
            const x = w < 640 ? margin : Math.max(margin, hx);
            const y = (header ? top(header) : top(contact) + 40) + 10;
            runs.push({ x, y1: y, y2: y + 1 });
            nodes.push({ x, y: y + 1 });
        }

        if (runs.length < 2) return;

        let d = `M ${runs[0].x} ${runs[0].y1} L ${runs[0].x} ${runs[0].y2}`;
        for (let i = 1; i < runs.length; i++) {
            const a = runs[i - 1];
            const b = runs[i];
            const mid = (a.y2 + b.y1) / 2;
            d += ` C ${a.x} ${mid}, ${b.x} ${mid}, ${b.x} ${b.y1} L ${b.x} ${b.y2}`;
        }

        setGeo({ d, w, h, nodes });
    }, []);

    // Después de dibujar, muestrea el recorrido para saber qué largo corresponde a cada altura.
    useEffect(() => {
        const path = progressRef.current;
        if (!path || !geo.d) return;
        const len = path.getTotalLength();
        totalLen.current = len;
        const pts: { len: number; x: number; y: number }[] = [];
        const step = 6;
        for (let l = 0; l <= len; l += step) {
            const p = path.getPointAtLength(l);
            pts.push({ len: l, x: p.x, y: p.y });
        }
        const end = path.getPointAtLength(len);
        pts.push({ len, x: end.x, y: end.y });
        samples.current = pts;
        path.style.strokeDasharray = `${len}`;
        if (glowRef.current) glowRef.current.style.strokeDasharray = `${len}`;
        lit.current = geo.nodes.map(() => false);

        nodeLens.current = geo.nodes.map((n) => {
            let best = 0;
            let bestDist = Infinity;
            for (const p of pts) {
                const dd = Math.abs(p.x - n.x) + Math.abs(p.y - n.y);
                if (dd < bestDist) {
                    bestDist = dd;
                    best = p.len;
                }
            }
            return best;
        });
        update();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [geo]);

    // Pinta la línea hasta la altura actual de lectura.
    const update = useCallback(() => {
        const path = progressRef.current;
        const pts = samples.current;
        if (!path || !pts.length) return;

        // Sin lecturas de layout en el scroll: solo scrollY y valores ya calculados.
        const target = window.scrollY + window.innerHeight * 0.6 - wrapTop.current;

        // Búsqueda binaria: el recorrido siempre baja, así que y crece con el largo.
        let lo = 0;
        let hi = pts.length - 1;
        while (lo < hi) {
            const m = (lo + hi) >> 1;
            if (pts[m].y < target) lo = m + 1;
            else hi = m;
        }
        const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        const idx = nearBottom ? pts.length - 1 : lo;
        const drawn = pts[idx].len;

        const offset = `${totalLen.current - drawn}`;
        path.style.strokeDashoffset = offset;
        if (glowRef.current) glowRef.current.style.strokeDashoffset = offset;
        if (tipRef.current) {
            tipRef.current.setAttribute("transform", `translate(${pts[idx].x} ${pts[idx].y})`);
            tipRef.current.style.opacity = drawn > 2 && drawn < totalLen.current - 2 ? "1" : "0";
        }
        nodeLens.current.forEach((l, i) => {
            const on = drawn >= l - 1;
            if (lit.current[i] === on) return; // solo toca el DOM cuando cambia
            lit.current[i] = on;
            nodeRefs.current[i]?.classList.toggle("is-lit", on);
        });
    }, []);

    useEffect(() => {
        build();
        let frame = 0;
        const onScroll = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(update);
        };
        const onResize = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(build);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize);

        // Recalcula si cambia la altura del contenido (fuentes, animaciones, imágenes).
        const parent = wrapperRef.current?.parentElement;
        const ro = parent ? new ResizeObserver(onResize) : null;
        if (parent && ro) ro.observe(parent);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onResize);
            ro?.disconnect();
        };
    }, [build, update]);

    return (
        <div ref={wrapperRef} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
            {geo.d && (
                <svg width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} className="absolute top-0 left-0">
                    <defs>
                        <linearGradient id="scroll-line-gradient" x1="0" y1="0" x2="0" y2={geo.h} gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#7dd3fc" />
                            <stop offset="50%" stopColor="#38bdf8" />
                            <stop offset="100%" stopColor="#818cf8" />
                        </linearGradient>
                        <radialGradient id="scroll-line-tip">
                            <stop offset="0%" stopColor="#f0f9ff" />
                            <stop offset="35%" stopColor="#7dd3fc" />
                            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                        </radialGradient>
                    </defs>

                    {/* Recorrido completo, apagado */}
                    <path d={geo.d} fill="none" stroke="rgba(56,189,248,0.12)" strokeWidth={2} strokeDasharray="6 8" />

                    {/* Brillo: trazo ancho y translúcido debajo del pintado (en lugar de un filtro) */}
                    <path
                        ref={glowRef}
                        d={geo.d}
                        fill="none"
                        stroke="#38bdf8"
                        strokeOpacity={0.18}
                        strokeWidth={9}
                        strokeLinecap="round"
                    />

                    {/* Recorrido pintado */}
                    <path
                        ref={progressRef}
                        d={geo.d}
                        fill="none"
                        stroke="url(#scroll-line-gradient)"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                    />

                    {/* Puntos de cada sección */}
                    {geo.nodes.map((n, i) => (
                        <circle
                            key={i}
                            ref={(el) => {
                                nodeRefs.current[i] = el;
                            }}
                            cx={n.x}
                            cy={n.y}
                            r={6}
                            className="scroll-line-node"
                        />
                    ))}

                    {/* Punta luminosa */}
                    <circle ref={tipRef} r={14} fill="url(#scroll-line-tip)" style={{ transition: "opacity 0.3s ease" }} />
                </svg>
            )}
        </div>
    );
};

export default ScrollLine;
