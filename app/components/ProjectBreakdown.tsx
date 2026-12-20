"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Banknote, CircleCheck, ClipboardList, FileText, Truck, Wrench } from "lucide-react";
import type { Breakdown } from "../i18n/translations";
import ParticleShapes from "./breakdown/ParticleShapes";
import OrderStory from "./breakdown/OrderStory";
import FeatureAccordion from "./breakdown/FeatureAccordion";

/** Colores de cada capa, de abajo (datos) hacia arriba (pantallas). */
const COLORS = ["#474744", "#6b6a66", "#9a9994", "#cfcfcb", "#e5642f"];
const FLOW_ICONS = [Truck, ClipboardList, Wrench, CircleCheck, FileText, Banknote];

// Geometría de cada losa isométrica (coordenadas del viewBox).
const CX = 190;
const HW = 160;
const HH = 64;
const TH = 26;
const closedY = (i: number) => 330 - i * 26;
const openY = (i: number) => 480 - i * 102;
const pts = (a: number[][]) => a.map((p) => p.join(",")).join(" ");
const shade = (c: string, pct: number) => `color-mix(in srgb, ${c}, #141413 ${pct}%)`;

/** Número que cuenta desde 0 hasta su valor la primera vez que se muestra. */
const CountUp = ({ value, still }: { value: number; still: boolean }) => {
    const [n, setN] = useState(still ? value : 0);
    useEffect(() => {
        if (still) return;
        let raf = 0;
        const t0 = performance.now();
        const step = (t: number) => {
            const k = Math.min(1, (t - t0) / 1200);
            setN(Math.round(value * (1 - (1 - k) ** 3)));
            if (k < 1) raf = requestAnimationFrame(step);
        };
        const start = setTimeout(() => (raf = requestAnimationFrame(step)), 900);
        return () => {
            clearTimeout(start);
            cancelAnimationFrame(raf);
        };
    }, [value, still]);
    return <>{n}</>;
};

/** Despiece animado de un proyecto: capas de la arquitectura, circuito del negocio y cifras. */
const ProjectBreakdown = ({ data }: { data: Breakdown }) => {
    const still = useReducedMotion() ?? false;
    const [open, setOpen] = useState(still);
    const [sel, setSel] = useState(2);

    // Arranca armado y se desarma solo apenas se abre el modal.
    useEffect(() => {
        if (still) return;
        const t = setTimeout(() => setOpen(true), 350);
        return () => clearTimeout(t);
    }, [still]);

    const layer = data.layers[sel];

    return (
        <div className="w-full text-left">
            {data.particles && (
                <div className="mb-6">
                    <ParticleShapes shapes={data.particles.shapes} labels={data.particles.labels} />
                </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-4 md:gap-8 items-center">
                <svg viewBox="0 0 620 580" className="w-full h-auto overflow-visible" role="img" aria-label={data.layersTitle}>
                    <motion.ellipse
                        cx={CX}
                        rx={HW * 1.05}
                        ry={HH * 0.6}
                        fill="#000"
                        opacity={0.35}
                        initial={false}
                        animate={{ cy: (open ? openY(0) : closedY(0)) + HH + TH + 18 }}
                        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                    />
                    {data.layers.map((l, i) => {
                        const c = COLORS[i];
                        const active = i === sel;
                        return (
                            <motion.g
                                key={l.name}
                                initial={false}
                                animate={{ y: open ? openY(i) : closedY(i) }}
                                transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1], delay: open ? (4 - i) * 0.05 : 0 }}
                                onClick={() => {
                                    setOpen(true);
                                    setSel(i);
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        setOpen(true);
                                        setSel(i);
                                    }
                                }}
                                tabIndex={0}
                                role="button"
                                aria-pressed={active}
                                aria-label={`${l.name} · ${l.tech}`}
                                className="cursor-pointer outline-none"
                            >
                                <polygon points={pts([[CX - HW, 0], [CX, HH], [CX, HH + TH], [CX - HW, TH]])} style={{ fill: shade(c, 40) }} />
                                <polygon points={pts([[CX, HH], [CX + HW, 0], [CX + HW, TH], [CX, HH + TH]])} style={{ fill: shade(c, 62) }} />
                                <polygon
                                    points={pts([[CX, -HH], [CX + HW, 0], [CX, HH], [CX - HW, 0]])}
                                    style={{ fill: c }}
                                    stroke={active ? "#ececea" : "none"}
                                    strokeWidth={4}
                                />
                                <polyline points={pts([[CX - HW, 0], [CX, -HH], [CX + HW, 0]])} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />
                                <motion.g initial={false} animate={{ opacity: open ? 1 : 0 }} transition={{ delay: open ? 0.5 : 0 }}>
                                    <line x1={CX + HW + 8} y1={0} x2={CX + HW + 30} y2={0} stroke={c} strokeWidth={2} />
                                    <text x={CX + HW + 38} y={9} fill={active ? "#ececea" : "#9a9994"} fontSize={27} fontWeight={700}>
                                        {l.name}
                                    </text>
                                </motion.g>
                            </motion.g>
                        );
                    })}
                </svg>

                <div>
                    <h4 className="text-xl md:text-2xl font-bold display text-ink">{data.layersTitle}</h4>
                    <p className="mt-1 text-sm text-dim">{data.hint}</p>
                    <div className="mt-4 min-h-36 border-t-2 border-accent pt-4" aria-live="polite">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={sel}
                                initial={still ? false : { opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={still ? undefined : { opacity: 0, y: -8 }}
                                transition={{ duration: 0.25 }}
                            >
                                <p className="text-xs font-semibold" style={{ color: COLORS[sel] }}>
                                    {layer.tech}
                                </p>
                                <p className="mt-1 text-lg font-bold text-ink">{layer.name}</p>
                                <p className="mt-2 text-mute">{layer.text}</p>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {data.story && (
                <div className="mt-8">
                    <OrderStory story={data.story} />
                </div>
            )}

            {data.flow && (
                <>
            <h4 className="mt-8 text-lg font-bold display text-ink text-center">{data.flowTitle}</h4>
            <div className="relative mt-5 grid grid-cols-3 md:grid-cols-6 gap-x-2 gap-y-5">
                <div className="hidden md:block absolute left-[8%] right-[8%] top-7 h-0.5 bg-line" aria-hidden="true" />
                {data.flow?.map((step, i) => {
                    const Icon = FLOW_ICONS[i % FLOW_ICONS.length];
                    return (
                        <div key={step.title} className="relative flex flex-col items-center text-center">
                            <motion.div
                                className="w-14 h-14 grid place-items-center border-2 bg-surface"
                                initial={false}
                                animate={
                                    still
                                        ? { borderColor: "#33322e" }
                                        : {
                                              borderColor: ["#33322e", "#e5642f", "#33322e"],
                                              backgroundColor: ["#1c1c1a", "#3a2116", "#1c1c1a"],
                                              scale: [1, 1.12, 1],
                                          }
                                }
                                transition={still ? undefined : { duration: 1.4, delay: 1 + i * 0.9, repeat: Infinity, repeatDelay: (data.flow?.length ?? 0) * 0.9 - 1.4 }}
                            >
                                <Icon className="w-6 h-6 text-ink" aria-hidden="true" />
                            </motion.div>
                            <p className="mt-2 text-sm font-bold text-ink">{step.title}</p>
                            <p className="text-xs text-dim">{step.text}</p>
                        </div>
                    );
                })}
            </div>
                </>
            )}

            {data.features && (
                <div className="mt-8">
                    <FeatureAccordion title={data.features.title} items={data.features.items} />
                </div>
            )}

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
                {data.stats.map((s) => (
                    <div key={s.label} className="border-t-2 border-line pt-3">
                        <p className="text-3xl font-semibold tabular-nums text-ink">
                            <CountUp value={s.value} still={still} />
                        </p>
                        <p className="text-sm text-dim">{s.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProjectBreakdown;
