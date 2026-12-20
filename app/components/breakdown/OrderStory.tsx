"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bell, CreditCard, Store, Wallet } from "lucide-react";

export type StoryVisual = "cart" | "pay" | "queue" | "live" | "status";
export type Story = {
    title: string;
    hint: string;
    steps: { title: string; text: string; visual: StoryVisual }[];
    sample: { order: string; items: string[]; reserved: string; methods: [string, string]; queue: string; toast: string; statuses: string[] };
};

/** Pantalla ilustrada que acompaña a cada paso de la historia. */
const Visual = ({ v, s, still }: { v: StoryVisual; s: Story["sample"]; still: boolean }) => {
    const [st, setSt] = useState(0);
    useEffect(() => {
        if (v !== "status" || still) return;
        const t = setInterval(() => setSt((n) => (n + 1) % s.statuses.length), 1100);
        return () => clearInterval(t);
    }, [v, still, s.statuses.length]);

    if (v === "cart")
        return (
            <div className="space-y-2">
                {s.items.map((it, i) => (
                    <motion.div
                        key={it}
                        initial={still ? false : { x: 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: i * 0.15 }}
                        className="rounded-lg bg-slate-800 px-3 py-2 text-sm text-slate-200"
                    >
                        {it}
                    </motion.div>
                ))}
                <motion.p
                    className="pt-1 text-xs font-semibold text-amber-300"
                    animate={still ? undefined : { opacity: [1, 0.4, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                >
                    {s.reserved}
                </motion.p>
            </div>
        );
    if (v === "pay")
        return (
            <div className="grid grid-cols-2 gap-2">
                {s.methods.map((m, i) => (
                    <motion.div
                        key={m}
                        className={`rounded-lg border-2 p-3 text-center text-sm ${i === 0 ? "border-ciberblue bg-sky-400/10 text-white" : "border-slate-700 text-slate-400"}`}
                        animate={still || i ? undefined : { scale: [1, 1.05, 1] }}
                        transition={{ duration: 1.4, repeat: Infinity }}
                    >
                        {i === 0 ? <CreditCard className="mx-auto mb-1 h-5 w-5" /> : <Wallet className="mx-auto mb-1 h-5 w-5" />}
                        {m}
                    </motion.div>
                ))}
            </div>
        );
    if (v === "queue")
        return (
            <div>
                <p className="mb-2 text-xs text-slate-400">{s.queue}</p>
                <div className="flex gap-2 overflow-hidden rounded-lg bg-slate-800 p-2">
                    {[0, 1, 2, 3].map((i) => (
                        <motion.div
                            key={i}
                            className={`h-9 w-14 shrink-0 rounded-md ${i === 0 ? "bg-ciberblue" : "bg-slate-600"}`}
                            animate={still ? undefined : { x: [-70, 0], opacity: [0, 1] }}
                            transition={{ duration: 0.6, delay: i * 0.2, repeat: Infinity, repeatDelay: 1.6 }}
                        />
                    ))}
                </div>
            </div>
        );
    if (v === "live")
        return (
            <div className="relative flex items-center justify-between gap-3">
                <div className="rounded-lg bg-slate-800 p-3 text-center text-xs text-slate-300">
                    <Store className="mx-auto mb-1 h-6 w-6 text-sky-200" />
                    Panel
                </div>
                <div className="relative h-1 flex-1 rounded bg-slate-700">
                    <motion.div
                        className="absolute -top-1 h-3 w-3 rounded-full bg-ciberblue"
                        animate={still ? { left: "50%" } : { left: ["100%", "0%"] }}
                        transition={{ duration: 1.1, repeat: Infinity, ease: "easeIn" }}
                    />
                </div>
                <motion.div
                    className="flex items-center gap-1 rounded-lg bg-ciberblue px-3 py-2 text-xs font-bold text-slate-950"
                    animate={still ? undefined : { y: [0, -4, 0] }}
                    transition={{ duration: 1.1, repeat: Infinity }}
                >
                    <Bell className="h-4 w-4" />
                    {s.toast}
                </motion.div>
            </div>
        );
    return (
        <div>
            <div className="flex items-center gap-1">
                {s.statuses.map((x, i) => (
                    <div key={x} className={`h-2 flex-1 rounded-full transition-colors duration-500 ${i <= st ? "bg-ciberblue" : "bg-slate-700"}`} />
                ))}
            </div>
            <AnimatePresence mode="wait">
                <motion.p
                    key={st}
                    initial={still ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={still ? undefined : { opacity: 0, y: -8 }}
                    className="mt-3 inline-block rounded-full bg-sky-400/15 px-3 py-1 text-sm font-bold text-sky-200"
                >
                    {s.statuses[st]}
                </motion.p>
            </AnimatePresence>
        </div>
    );
};

/** Scrollytelling: al desplazar el modal, el teléfono fijo muestra el paso que se está leyendo. */
const OrderStory = ({ story }: { story: Story }) => {
    const still = useReducedMotion() ?? false;
    const [active, setActive] = useState(0);
    const refs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
                });
            },
            { rootMargin: "-50% 0px -40% 0px" }
        );
        refs.current.forEach((r) => r && io.observe(r));
        return () => io.disconnect();
    }, []);

    const step = story.steps[active];

    return (
        <div className="text-left">
            <h4 className="text-center text-lg font-bold font-[Orbitron] text-white">{story.title}</h4>
            <p className="mt-1 text-center text-sm text-slate-400">{story.hint}</p>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 md:gap-8">
                <div className="sticky -top-6 z-10 -mx-6 self-start bg-slate-950 px-6 pb-3 pt-6 md:mx-0 md:px-0 md:pb-0">
                    <div className="mx-auto w-full max-w-xs rounded-[2rem] border-2 border-sky-400/40 bg-slate-900 p-4 shadow-[0_0_30px_#38bdf830]">
                        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-slate-700" />
                        <div className="mb-3 flex items-center justify-between">
                            <span className="text-sm font-bold text-white">{story.sample.order}</span>
                            <span className="text-xs text-slate-400">
                                {active + 1}/{story.steps.length}
                            </span>
                        </div>
                        <div className="min-h-28">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={step.visual}
                                    initial={still ? false : { opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={still ? undefined : { opacity: 0, scale: 0.96 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Visual v={step.visual} s={story.sample} still={still} />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
                <div>
                    {story.steps.map((st, i) => (
                        <div
                            key={st.title}
                            ref={(el) => {
                                refs.current[i] = el;
                            }}
                            data-i={i}
                            className="flex min-h-[38vh] flex-col justify-center py-6"
                        >
                            <motion.div animate={{ opacity: i === active ? 1 : 0.35, x: i === active ? 0 : -6 }} transition={{ duration: 0.3 }}>
                                <p className="text-xs font-bold text-ciberblue">0{i + 1}</p>
                                <p className="mt-1 text-xl font-bold text-white">{st.title}</p>
                                <p className="mt-1 text-slate-300">{st.text}</p>
                            </motion.div>
                        </div>
                    ))}
                    <div className="h-[30vh]" aria-hidden="true" />
                </div>
            </div>
        </div>
    );
};

export default OrderStory;
