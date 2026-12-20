"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useLanguage } from "../../i18n/LanguageContext";
import { ProjectCardFace, ProjectModal, type ProjectCardProps } from "../ProjectCard";

/** Medidas de las tarjetas según el ancho de pantalla. */
const useSizes = () => {
    const [w, setW] = useState(1200);
    useEffect(() => {
        const on = () => setW(window.innerWidth);
        on();
        window.addEventListener("resize", on);
        return () => window.removeEventListener("resize", on);
    }, []);
    return w < 640 ? { card: 240, height: 290 } : { card: 290, height: 310 };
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
    const [open, setOpen] = useState<ProjectCardProps | null>(null);
    const drag = useRef<{ x: number; r: number; moved: boolean } | null>(null);
    const wasDrag = useRef(false);
    const ringTransform = useTransform(rot, (r) => `translateZ(${-radius}px) rotateY(${r}deg)`);

    useEffect(() => rot.on("change", (r) => setActive(((Math.round(-r / step) % n) + n) % n)), [rot, step, n]);

    // Con el modal abierto: Escape lo cierra y la página de fondo no se desplaza.
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
        window.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [open]);

    const goTo = useCallback(
        (target: number) => {
            const to = -target * step;
            if (still) rot.set(to);
            else animate(rot, to, { type: "spring", stiffness: 120, damping: 20 });
        },
        [rot, step, still]
    );
    const nearest = () => Math.round(-rot.get() / step);

    // Arrastrar gira la galería. Tocar se resuelve en onClick (no en pointerup): en el
    // celular el "click" llega después de levantar el dedo, y si el modal ya estuviera
    // abierto ese mismo click caería sobre su fondo y lo cerraría al instante.
    const onDown = (e: React.PointerEvent) => {
        // Tras un arrastre con el dedo el navegador no siempre manda click: se limpia acá.
        wasDrag.current = false;
        drag.current = { x: e.clientX, r: rot.get(), moved: false };
    };
    const onMove = (e: React.PointerEvent) => {
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.x;
        if (!d.moved && Math.abs(dx) > 8) {
            d.moved = true;
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        }
        if (d.moved) rot.set(d.r + dx * 0.25);
    };
    const onUp = () => {
        const d = drag.current;
        if (d?.moved) {
            wasDrag.current = true;
            goTo(nearest());
        }
        drag.current = null;
    };

    // Un toque: por posición, sin depender del hit-testing de los elementos en 3D.
    // En el centro abre la tarjeta de adelante; a los costados gira hacia ese lado.
    const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (wasDrag.current) {
            wasDrag.current = false;
            return;
        }
        const box = e.currentTarget.getBoundingClientRect();
        const dx = e.clientX - (box.left + box.width / 2);
        if (Math.abs(dx) <= card / 2) setOpen(items[active]);
        else goTo(nearest() + (dx > 0 ? 1 : -1));
    };

    const onKey = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowRight") goTo(nearest() + 1);
        else if (e.key === "ArrowLeft") goTo(nearest() - 1);
        else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(items[active]);
        }
    };

    const navBtn =
        "min-h-11 px-5 rounded-lg border border-sky-400/40 text-sky-100 font-[Inter] text-sm hover:border-ciberblue hover:text-white hover:shadow-[0_0_12px_#38bdf880] transition";

    return (
        <section id="projects" className="relative py-24 px-6 text-center overflow-hidden">
            <h2 className="text-4xl md:text-5xl font-semibold font-[Orbitron] neon-text-white drop-shadow-lg">{t.projects.title}</h2>

            <div className="w-full flex justify-center my-10">
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="w-40 h-1 rounded-full bg-gradient-to-r from-transparent via-ciberblue to-transparent shadow-[0_0_12px_#38bdf8]"
                />
            </div>

            <p className="mx-auto max-w-xl text-sm text-slate-400 font-[Inter]">{t.projects.hint}</p>

            <div
                className="relative mt-8 cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-ciberblue"
                style={{ height: height + 40, perspective: 1400 }}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={() => (drag.current = null)}
                onClick={onClick}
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
                            <div className={`h-full transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-40"}`}>
                                <ProjectCardFace {...p} active={i === active} />
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            <div className="mx-auto mt-6 flex max-w-3xl items-center justify-between gap-4">
                <button onClick={() => goTo(nearest() - 1)} className={navBtn}>
                    {t.projects.prev}
                </button>
                <p className="font-[Orbitron] text-white" aria-live="polite">
                    {items[active].title}
                </p>
                <button onClick={() => goTo(nearest() + 1)} className={navBtn}>
                    {t.projects.next}
                </button>
            </div>

            <AnimatePresence>{open && <ProjectModal project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
        </section>
    );
};

export default Projects;
