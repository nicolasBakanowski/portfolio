"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../i18n/LanguageContext";
import type { Project } from "../i18n/translations";
import ProjectBreakdown from "./ProjectBreakdown";
import KineticText from "./breakdown/KineticText";

/** Detalle de un proyecto a pantalla casi completa, con su despiece si lo tiene. */
const ProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
    const { t } = useLanguage();
    const still = useReducedMotion() ?? false;
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        closeRef.current?.focus();
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [onClose]);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 md:items-center md:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={onClose}
        >
            <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={project.title}
                className="max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-line bg-bg p-6 md:p-10"
                initial={still ? false : { y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-6">
                    <div>
                        <h3 className="display text-5xl text-ink md:text-7xl">{project.title}</h3>
                        {project.badge && <p className="mt-3 text-accent">{project.badge}</p>}
                    </div>
                    <button
                        ref={closeRef}
                        onClick={onClose}
                        className="min-h-11 shrink-0 border border-line px-4 text-mute transition-colors hover:border-ink hover:text-ink"
                    >
                        {t.projects.close}
                    </button>
                </div>

                {project.breakdown ? (
                    <>
                        <KineticText text={project.description} className="mt-6 max-w-2xl text-xl text-mute" />
                        <div className="mt-10">
                            <ProjectBreakdown data={project.breakdown} />
                        </div>
                    </>
                ) : (
                    <>
                        <p className="mt-6 max-w-2xl text-xl text-ink">{project.description}</p>
                        <p className="mt-4 max-w-2xl text-mute">{project.details}</p>
                    </>
                )}

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                    <p className="text-sm text-dim">{project.tags.join(" · ")}</p>
                    {project.link && (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-link text-ink">
                            {t.projects.seeSite}
                        </a>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
};

export default ProjectModal;
