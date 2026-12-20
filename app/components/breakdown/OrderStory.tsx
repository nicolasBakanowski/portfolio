"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bell, Check, CreditCard, Gauge, MessageCircle, Search, Store, Wallet } from "lucide-react";

export type StoryVisual = "cart" | "pay" | "queue" | "live" | "status" | "plate" | "checklist" | "stock" | "reminder" | "whatsapp";
/** Datos de ejemplo que muestran las pantallas; cada historia usa solo los que necesita. */
export type StorySample = {
    header: string;
    items?: string[];
    reserved?: string;
    methods?: [string, string];
    queue?: string;
    toast?: string;
    statuses?: string[];
    plate?: string;
    vehicle?: string;
    history?: string[];
    checklist?: string[];
    stock?: { name: string; from: number; to: number }[];
    reminder?: { km: string; date: string; note: string };
    message?: string;
};
export type Story = {
    title: string;
    hint: string;
    steps: { title: string; text: string; visual: StoryVisual }[];
    sample: StorySample;
};

/** Pantalla ilustrada que acompaña a cada paso de la historia. */
const Visual = ({ v, s, still }: { v: StoryVisual; s: StorySample; still: boolean }) => {
    const [st, setSt] = useState(0);
    const statuses = s.statuses ?? [];
    useEffect(() => {
        if (v !== "status" || still || !statuses.length) return;
        const t = setInterval(() => setSt((n) => (n + 1) % statuses.length), 1100);
        return () => clearInterval(t);
    }, [v, still, statuses.length]);

    if (v === "plate")
        return (
            <div>
                <div className="flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-2">
                    <Search className="h-4 w-4 text-slate-400" />
                    <span className="rounded border-2 border-slate-200 bg-white px-2 font-mono text-sm font-bold tracking-widest text-slate-900">{s.plate}</span>
                </div>
                <p className="mt-2 text-sm font-bold text-white">{s.vehicle}</p>
                <div className="mt-1 space-y-1">
                    {s.history?.map((h, i) => (
                        <motion.p
                            key={h}
                            initial={still ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + i * 0.15 }}
                            className="text-xs text-slate-400"
                        >
                            {h}
                        </motion.p>
                    ))}
                </div>
            </div>
        );
    if (v === "checklist")
        return (
            <div className="space-y-2">
                {s.checklist?.map((c, i) => (
                    <div key={c} className="flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-2 text-sm text-slate-200">
                        <motion.span
                            className="grid h-5 w-5 place-items-center rounded bg-ciberblue text-slate-950"
                            initial={still ? false : { scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.25 + i * 0.3, type: "spring", stiffness: 400, damping: 15 }}
                        >
                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </motion.span>
                        {c}
                    </div>
                ))}
            </div>
        );
    if (v === "stock")
        return (
            <div className="space-y-3">
                {s.stock?.map((it, i) => (
                    <div key={it.name}>
                        <div className="flex justify-between text-xs text-slate-300">
                            <span>{it.name}</span>
                            <motion.span initial={still ? false : { color: "#cbd5e1" }} animate={{ color: "#38bdf8" }} transition={{ delay: 0.8 }}>
                                {it.from} → {it.to}
                            </motion.span>
                        </div>
                        <div className="mt-1 h-2 rounded-full bg-slate-700">
                            <motion.div
                                className="h-2 rounded-full bg-ciberblue"
                                initial={still ? false : { width: "100%" }}
                                animate={{ width: `${(it.to / it.from) * 100}%` }}
                                transition={{ duration: 0.8, delay: 0.3 + i * 0.2 }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        );
    if (v === "reminder" && s.reminder)
        return (
            <div className="flex items-center gap-3">
                <motion.div
                    animate={still ? undefined : { scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    className="shrink-0"
                >
                    <Gauge className="h-14 w-14 text-ciberblue" />
                </motion.div>
                <div>
                    <p className="text-lg font-bold text-white">{s.reminder.km}</p>
                    <p className="text-sm text-sky-200">{s.reminder.date}</p>
                    <p className="mt-1 text-xs text-slate-400">{s.reminder.note}</p>
                </div>
            </div>
        );
    if (v === "whatsapp")
        return (
            <div className="rounded-xl bg-[#0b141a] p-3">
                <motion.div
                    initial={still ? false : { opacity: 0, y: 14, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 260, damping: 20 }}
                    className="ml-auto max-w-[90%] rounded-lg rounded-tr-none bg-[#005c4b] px-3 py-2 text-sm text-white"
                >
                    {s.message}
                    <span className="mt-1 flex items-center justify-end gap-1 text-[11px] text-emerald-200">
                        <MessageCircle className="h-3 w-3" /> ✓✓
                    </span>
                </motion.div>
            </div>
        );

    if (v === "cart")
        return (
            <div className="space-y-2">
                {s.items?.map((it, i) => (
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
                {s.methods?.map((m, i) => (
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
                {statuses.map((x, i) => (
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
                    {statuses[st]}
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
                            <span className="text-sm font-bold text-white">{story.sample.header}</span>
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
