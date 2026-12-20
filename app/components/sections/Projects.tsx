"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useLanguage } from "../../i18n/LanguageContext";
import type { Project } from "../../i18n/translations";
import SectionTitle from "../SectionTitle";
import ProjectModal from "../ProjectModal";
import { DRAWINGS } from "../Drawings";

/** Medidas de la galería según el ancho de pantalla. */
const useSizes = () => {
    const [w, setW] = useState(1200);
    useEffect(() => {
        const on = () => setW(window.innerWidth);
        on();
        window.addEventListener("resize", on);
        return () => window.removeEventListener("resize", on);
    }, []);
    const card = w < 640 ? 230 : 300;
    return { card, height: w < 640 ? 330 : 400 };
};

const Card = ({ p, cta }: { p: Project; cta: string }) => {
    const Drawing = p.cover ? DRAWINGS[p.cover] : null;
    return (
        <div className="flex h-full flex-col justify-between border border-line bg-raised p-5 text-left">
            <div className="flex items-start justify-between gap-3">
                <p className="display text-3xl text-ink md:text-4xl">{p.title}</p>
                {p.badge && <span className="pt-1 text-sm text-accent">{p.badge}</span>}
            </div>
            {Drawing && <Drawing className="mx-auto w-3/4 text-mute" />}
            <div>
                <p className="text-sm leading-snug text-mute">{p.description}</p>
                <p className="mt-3 text-sm text-ink underline decoration-accent decoration-2 underline-offset-4">{cta}</p>
            </div>
        </div>
    );
};

/** Galería curva en 3D: los proyectos forman un cilindro que se arrastra o se gira con las flechas. */
const Projects = () => {
    const { t } = useLanguage();
    const items = t.projects.items;
    const n = items.length;
    const step = 360 / n;
    const { card, height } = useSizes();
    const radius = Math.round(card / 2 / Math.tan(Math.PI / n)) + 40;
    const still = useReducedMotion() ?? false;

    const rot = useMotionValue(0);
    const [active, setActive] = useState(0);
    const [open, setOpen] = useState<Project | null>(null);
    const drag = useRef<{ x: number; r: number; moved: boolean } | null>(null);
    const ringTransform = useTransform(rot, (r) => `translateZ(${-radius}px) rotateY(${r}deg)`);

    useEffect(() => rot.on("change", (r) => setActive((((Math.round(-r / step) % n) + n) % n))), [rot, step, n]);

    const goTo = useCallback(
        (target: number) => {
            const to = -target * step;
            if (still) rot.set(to);
            else animate(rot, to, { type: "spring", stiffness: 120, damping: 20 });
        },
        [rot, step, still]
    );
    const nearest = () => Math.round(-rot.get() / step);

    const onDown = (e: React.PointerEvent) => {
        drag.current = { x: e.clientX, r: rot.get(), moved: false };
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    };
    const onMove = (e: React.PointerEvent) => {
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.x;
        if (Math.abs(dx) > 6) d.moved = true;
        rot.set(d.r + dx * (still ? 0.3 : 0.25));
    };
    const onUp = (e: React.PointerEvent) => {
        const d = drag.current;
        drag.current = null;
        if (!d) return;
        if (d.moved) {
            goTo(nearest());
            return;
        }
        // Un toque: abre la tarjeta de adelante o gira hasta la que se tocó.
        const el = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-card]");
        if (!el) return;
        const i = Number(el.dataset.card);
        const cur = nearest();
        const curIdx = ((cur % n) + n) % n;
        if (i === curIdx) setOpen(items[i]);
        else {
            let delta = i - curIdx;
            if (delta > n / 2) delta -= n;
            if (delta < -n / 2) delta += n;
            goTo(cur + delta);
        }
    };

    const onKey = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowRight") goTo(nearest() + 1);
        else if (e.key === "ArrowLeft") goTo(nearest() - 1);
        else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(items[active]);
        }
    };

    return (
        <section id="projects" className="relative overflow-hidden py-24 md:py-32">
            <div className="px-5 md:px-8">
                <SectionTitle>{t.projects.title}</SectionTitle>
                <p className="mx-auto mt-6 max-w-6xl text-mute">{t.projects.hint}</p>
            </div>

            <div
                className="relative mt-10 cursor-grab touch-pan-y select-none active:cursor-grabbing"
                style={{ height: height + 40, perspective: 1400 }}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={() => (drag.current = null)}
                onKeyDown={onKey}
                tabIndex={0}
                role="listbox"
                aria-label={t.projects.title}
                aria-activedescendant={`project-${active}`}
            >
                <motion.div className="absolute left-1/2 top-5" style={{ transformStyle: "preserve-3d", transform: ringTransform, width: 0, height: 0 }}>
                    {items.map((p, i) => (
                        <div
                            key={p.title}
                            id={`project-${i}`}
                            role="option"
                            aria-selected={i === active}
                            data-card={i}
                            className="absolute"
                            style={{
                                width: card,
                                height,
                                left: -card / 2,
                                transform: `rotateY(${i * step}deg) translateZ(${radius}px)`,
                                backfaceVisibility: "hidden",
                            }}
                        >
                            <div className={`h-full transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-45"}`}>
                                <Card p={p} cta={p.breakdown ? t.projects.seeBreakdown : t.projects.seeDetails} />
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            <div className="mx-auto mt-6 flex max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
                <button onClick={() => goTo(nearest() - 1)} className="min-h-11 border border-line px-4 text-mute transition-colors hover:border-ink hover:text-ink">
                    {t.projects.prev}
                </button>
                <p className="text-center text-ink" aria-live="polite">
                    {items[active].title}
                </p>
                <button onClick={() => goTo(nearest() + 1)} className="min-h-11 border border-line px-4 text-mute transition-colors hover:border-ink hover:text-ink">
                    {t.projects.next}
                </button>
            </div>

            <AnimatePresence>{open && <ProjectModal project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
        </section>
    );
};

export default Projects;
