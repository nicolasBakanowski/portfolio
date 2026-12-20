import { useLanguage } from "../i18n/LanguageContext";
import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";
import Image from "next/image";
import ProjectBreakdown from "./ProjectBreakdown";
import KineticText from "./breakdown/KineticText";
import type { Breakdown } from "../i18n/translations";

export interface ProjectCardProps {
    title: string;
    description: string;
    details: string;
    tags: string[];
    link?: string;
    badge?: string;
    image?: string;
    breakdown?: Breakdown;
}

/** Cara de la tarjeta, con el estilo neón del portfolio, para la galería curva. */
export const ProjectCardFace = ({ title, description, tags, badge, breakdown, active }: ProjectCardProps & { active: boolean }) => {
    const { t } = useLanguage();
    return (
        <div
            className={`h-full rounded-xl overflow-hidden border bg-gradient-to-br from-slate-900/95 to-slate-950/95 text-left transition-[border-color,box-shadow] duration-300 ${
                active ? "border-ciberblue shadow-[0_0_24px_#38bdf880]" : "border-sky-400/25 shadow-[0_10px_40px_-10px_#38bdf840]"
            }`}
        >
            <div className="h-1 w-full bg-gradient-to-r from-ciberblue via-sky-300 to-indigo-400" />
            <div className="flex h-[calc(100%-4px)] flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold font-[Orbitron] text-white">{title}</h3>
                    {badge && (
                        <span className="text-[10px] uppercase tracking-wider border border-ciberblue text-ciberblue rounded px-1.5 py-0.5">
                            {badge}
                        </span>
                    )}
                </div>
                <p className="mt-3 text-slate-300 text-sm font-[Inter]">{description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                    {tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[11px] font-[Inter] text-sky-100 border border-sky-400/30 bg-sky-400/5 rounded px-1.5 py-0.5">
                            {tag}
                        </span>
                    ))}
                </div>
                <p className="mt-auto pt-4 text-xs font-[Inter] text-ciberblue">{breakdown ? t.projects.seeBreakdown : t.projects.seeDetails}</p>
            </div>
        </div>
    );
};

/** Detalle del proyecto: el modal neón con su despiece, si lo tiene. */
export const ProjectModal = ({ project, onClose }: { project: ProjectCardProps; onClose: () => void }) => {
    const { t } = useLanguage();
    const { title, description, details, tags, link, image, breakdown } = project;
    return (
        <>
                <motion.div
                    className="fixed inset-0 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm z-50 p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={onClose}
                >
                    <motion.div
                        className={`bg-slate-950/90 backdrop-blur-xl border border-ciberblue shadow-[0_0_20px_#38bdf8] rounded-2xl p-6 w-full ${breakdown ? "max-w-4xl" : "max-w-3xl"} max-h-[90vh] overflow-y-auto flex flex-col items-center text-center`}
                        initial={{ scale: 0, x: "-50%", y: "-50%" }}
                        animate={{ scale: 1, x: "0%", y: "0%" }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {image && (
                            <Image src={image} alt={`${t.projects.screenshotOf} ${title}`} width={800} height={450} className="rounded-md mb-5 border border-ciberblue/40" />
                        )}
                        <h3 className="text-2xl font-bold font-[Orbitron] neon-text-white mb-4">{title}</h3>
                        {breakdown ? (
                            <>
                                <KineticText text={description} className="text-gray-300 text-base font-[Inter] mb-4" />
                                <div className="w-full mb-6">
                                    <ProjectBreakdown data={breakdown} />
                                </div>
                            </>
                        ) : (
                            <p className="text-gray-300 text-base font-[Inter] mb-5">{details}</p>
                        )}
                        <div className="flex flex-wrap justify-center gap-2 mb-6">
                            {tags.map((tag) => (
                                <span key={tag} className="text-xs font-[Inter] text-sky-100 border border-sky-400/40 bg-sky-400/5 rounded px-2 py-1">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <div className="flex gap-3">
                            {link && (
                                <a
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-2 border border-ciberblue text-white font-bold rounded-lg flex items-center gap-2 hover:bg-ciberbluedown"
                                >
                                    {t.projects.seeSite} <FaExternalLinkAlt className="w-3 h-3" />
                                </a>
                            )}
                            <button
                                className="px-6 py-2 bg-ciberblue text-slate-950 font-bold rounded-lg hover:bg-sky-300"
                                onClick={onClose}
                            >
                                {t.projects.close}
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
        </>
    );
};
