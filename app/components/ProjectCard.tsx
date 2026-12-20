import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";
import Image from "next/image";
import TiltCard from "./TiltCard";
import ProjectBreakdown from "./ProjectBreakdown";
import KineticText from "./breakdown/KineticText";
import type { Breakdown } from "../i18n/translations";

interface ProjectCardProps {
    title: string;
    description: string;
    details: string;
    tags: string[];
    link?: string;
    badge?: string;
    image?: string;
    breakdown?: Breakdown;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, details, tags, link, badge, image, breakdown }) => {
    const { t } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Tarjeta con inclinación 3D */}
            <div className="relative w-72 h-52">
                <TiltCard
                    onClick={() => setIsOpen(true)}
                    className="cursor-pointer rounded-xl overflow-hidden border border-sky-400/25 bg-gradient-to-br from-slate-900/90 to-slate-950/90 shadow-[0_10px_40px_-10px_#38bdf840] hover:border-ciberblue/70 transition-colors text-left"
                >
                    <div className="h-1 w-full bg-gradient-to-r from-ciberblue via-sky-300 to-indigo-400" />
                    <div className="p-5" style={{ transform: "translateZ(30px)" }}>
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
                        <p className="mt-4 text-xs font-[Inter] text-ciberblue">{t.projects.seeDetails}</p>
                    </div>
                </TiltCard>
            </div>

            {/* Modal responsive con animación desde el centro de la card */}
            {isOpen && (
                <motion.div
                    className="fixed inset-0 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm z-50 p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={() => setIsOpen(false)}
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
                                onClick={() => setIsOpen(false)}
                            >
                                {t.projects.close}
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </>
    );
};

export default ProjectCard;
