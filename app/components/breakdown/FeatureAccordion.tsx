"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BellRing, Boxes, CalendarClock, CreditCard, Gift, LayoutDashboard, Network, Radio, Store, Wallet, type LucideIcon } from "lucide-react";

export type Feature = {
    icon: "store" | "card" | "live" | "gift" | "admin" | "calendar" | "stock" | "bell" | "wallet" | "network";
    title: string;
    text: string;
};

const ICONS: Record<Feature["icon"], LucideIcon> = {
    store: Store,
    card: CreditCard,
    live: Radio,
    gift: Gift,
    admin: LayoutDashboard,
    calendar: CalendarClock,
    stock: Boxes,
    bell: BellRing,
    wallet: Wallet,
    network: Network,
};
const TINTS = ["#0ea5e9", "#6366f1", "#22d3ee", "#f59e0b", "#38bdf8"];

/** Acordeón de imágenes: el panel elegido se abre y los demás se angostan. */
const FeatureAccordion = ({ title, items }: { title: string; items: Feature[] }) => {
    const still = useReducedMotion() ?? false;
    const [open, setOpen] = useState(0);

    return (
        <div>
            <h4 className="text-center text-lg font-bold font-[Orbitron] text-white">{title}</h4>
            <div className="mt-5 flex h-[26rem] flex-col gap-2 md:h-64 md:flex-row">
                {items.map((f, i) => {
                    const Icon = ICONS[f.icon];
                    const on = i === open;
                    return (
                        <motion.button
                            key={f.title}
                            type="button"
                            layout={!still}
                            onClick={() => setOpen(i)}
                            onMouseEnter={() => setOpen(i)}
                            aria-expanded={on}
                            className="relative min-h-12 overflow-hidden rounded-xl border border-sky-400/20 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-ciberblue"
                            style={{
                                flexGrow: on ? 5 : 1,
                                flexBasis: 0,
                                background: `linear-gradient(150deg, ${TINTS[i % TINTS.length]}55, #0f172a 70%)`,
                            }}
                            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                        >
                            <Icon
                                className="absolute right-3 top-3 h-20 w-20 opacity-15 md:h-28 md:w-28"
                                style={{ color: TINTS[i % TINTS.length] }}
                                aria-hidden="true"
                            />
                            <div className="relative flex h-full flex-col justify-end p-3 md:p-4">
                                <div className="flex items-center gap-2">
                                    <Icon className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
                                    <span className={`font-bold text-white ${on ? "" : "md:hidden"}`}>{f.title}</span>
                                </div>
                                <AnimatePresence>
                                    {on && (
                                        <motion.p
                                            key="t"
                                            initial={still ? false : { opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ delay: still ? 0 : 0.2 }}
                                            className="mt-1 text-sm text-slate-200"
                                        >
                                            {f.text}
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
};

export default FeatureAccordion;
