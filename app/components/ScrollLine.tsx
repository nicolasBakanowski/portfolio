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
 *
 * Profundidad (parallax): detrás de la línea hay dos ecos más finos y unas motas
 * de luz repartidas en tres planos. Los planos de atrás se desplazan más lento
 * que la página y se cierran un poco hacia el centro, así en las curvas quedan
 * rezagados como cintas. Delante de la punta, un tramo corto más brillante hace
 * de estela.
 */

type Run = { x: number; y1: number; y2: number };
type Node = { x: number; y: number };
type Mote = { x: number; y: number; layer: number; delay: number };

// Planos de profundidad: cuánto se rezagan al hacer scroll y cuánto se cierran hacia el centro.
const ECHOES = [
    { lag: 0.05, scale: 0.975, opacity: 0.16, width: 1.2 },
    { lag: 0.1, scale: 0.95, opacity: 0.09, width: 1 },
];
const MOTE_LAYERS = [
    { lag: 0.03, r: 1.7, opacity: 0.55 },
    { lag: 0.07, r: 1.3, opacity: 0.38 },
    { lag: 0.12, r: 1, opacity: 0.24 },
];
const TRAIL = 140; // largo de la estela brillante detrás de la punta

/** Número pseudoaleatorio estable a partir de un índice, para que las motas no salten al recalcular. */
const rand = (i: number) => {
    const x = Math.sin(i * 12.9898) * 43758.5453;
    return x - Math.floor(x);
};

// Lado del recorrido para cada sección: L = izquierda, R = derecha.
const SIDES: Record<string, "L" | "R"> = {
    home: "L",
    about: "R",
    experience: "L",
    projects: "R",
    skills: "L",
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
    const trailRef = useRef<SVGPathElement>(null);
    const echoRefs = useRef<(SVGGElement | null)[]>([]);
    const moteRefs = useRef<(SVGGElement | null)[]>([]);
    const still = useRef(false);
    const [motes, setMotes] = useState<Mote[]>([]);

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

        // Final: sobre el título de Contacto, en el centro.
        const contact = document.getElementById("contact");
        if (contact) {
            const y = top(contact) + 40;
            runs.push({ x: w / 2, y1: y, y2: y + 1 });
            nodes.push({ x: w / 2, y: y + 1 });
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

        // Motas de luz: una cada ~220 px de recorrido, corridas hacia adentro de la página.
        const ms: Mote[] = [];
        for (let i = 0, l = 120; l < len - 60; i++, l += 220) {
            const p = path.getPointAtLength(l + rand(i) * 80);
            const inward = p.x < geo.w / 2 ? 1 : -1;
            ms.push({
                x: p.x + inward * (14 + rand(i + 7) * 46),
                y: p.y + (rand(i + 3) - 0.5) * 60,
                layer: Math.floor(rand(i + 11) * MOTE_LAYERS.length),
                delay: rand(i + 5) * 4,
            });
        }
        setMotes(ms);

        path.style.strokeDasharray = `${len}`;
        if (trailRef.current) trailRef.current.style.strokeDasharray = `${TRAIL} ${len}`;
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
        if (trailRef.current) {
            // El tramo visible de la estela va de (dibujado - TRAIL) a dibujado.
            trailRef.current.style.strokeDashoffset = `${-(drawn - TRAIL)}`;
            trailRef.current.style.opacity = drawn > TRAIL / 2 ? "1" : "0";
        }

        // Parallax: los planos de atrás se rezagan según cuánto se bajó.
        const scrolled = still.current ? 0 : Math.max(0, window.scrollY - wrapTop.current);
        const w = wrapperRef.current?.clientWidth ?? 0;
        const layerTransform = (lag: number, scale = 1) => `translate(${(w / 2) * (1 - scale)} ${scrolled * lag}) scale(${scale} 1)`;
        ECHOES.forEach((e, i) => echoRefs.current[i]?.setAttribute("transform", layerTransform(e.lag, e.scale)));
        MOTE_LAYERS.forEach((m, i) => moteRefs.current[i]?.setAttribute("transform", layerTransform(m.lag)));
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
        still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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

                    {/* Planos de fondo: ecos de la línea, más finos y más lentos */}
                    {ECHOES.map((e, i) => (
                        <g
                            key={`echo-${i}`}
                            ref={(el) => {
                                echoRefs.current[i] = el;
                            }}
                        >
                            <path d={geo.d} fill="none" stroke="#7dd3fc" strokeOpacity={e.opacity} strokeWidth={e.width} />
                        </g>
                    ))}

                    {/* Motas de luz en tres profundidades */}
                    {MOTE_LAYERS.map((m, li) => (
                        <g
                            key={`motes-${li}`}
                            ref={(el) => {
                                moteRefs.current[li] = el;
                            }}
                        >
                            {motes
                                .filter((mt) => mt.layer === li)
                                .map((mt, i) => (
                                    <circle
                                        key={i}
                                        cx={mt.x}
                                        cy={mt.y}
                                        r={m.r}
                                        fill="#bae6fd"
                                        className="scroll-line-mote"
                                        style={{ opacity: m.opacity, animationDelay: `${mt.delay}s` }}
                                    />
                                ))}
                        </g>
                    ))}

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

                    {/* Estela: tramo corto y más brillante detrás de la punta */}
                    <path
                        ref={trailRef}
                        d={geo.d}
                        fill="none"
                        stroke="#e0f2fe"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        style={{ opacity: 0, transition: "opacity 0.3s ease" }}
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
