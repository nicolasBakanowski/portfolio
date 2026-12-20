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

/** Acordeón de imágenes: el panel elegido se abre y los demás se angostan. */
const FeatureAccordion = ({ title, items }: { title: string; items: Feature[] }) => {
    const still = useReducedMotion() ?? false;
    const [open, setOpen] = useState(0);

    return (
        <div>
            <h4 className="text-center text-lg font-bold display text-ink">{title}</h4>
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
                            className={`relative min-h-12 overflow-hidden border text-left transition-colors ${on ? "border-accent bg-accent text-accent-ink" : "border-line bg-raised text-ink"}`}
                            style={{ flexGrow: on ? 5 : 1, flexBasis: 0 }}
                            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                        >
                            <div className="relative flex h-full flex-col justify-end p-3 md:p-4">
                                <div className="flex items-center gap-2">
                                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                                    <span className={`font-bold ${on ? "" : "md:hidden"}`}>{f.title}</span>
                                </div>
                                <AnimatePresence>
                                    {on && (
                                        <motion.p
                                            key="t"
                                            initial={still ? false : { opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ delay: still ? 0 : 0.2 }}
                                            className="mt-1 text-sm"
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
