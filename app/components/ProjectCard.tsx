import { useState } from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";
import Image from "next/image";

interface ProjectCardProps {
    title: string;
    description: string;
    details: string;
    tags: string[];
    link?: string;
    badge?: string;
    image?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, details, tags, link, badge, image }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Tarjeta */}
            <div className="relative w-72 h-48">
                <motion.div
                    className="absolute w-full h-full bg-black/75 shadow-[0_0_15px_#c169c0] rounded-md cursor-pointer overflow-hidden text-left"
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setIsOpen(true)}
                >
                    <div className="absolute top-0 left-0 w-full h-10 shadow-[0_0_10px_#c169c0] flex items-center justify-between px-4">
                        <h3 className="text-lg font-bold font-[Orbitron] text-white">{title}</h3>
                        {badge && (
                            <span className="text-[10px] uppercase tracking-wider border border-ciberpink text-ciberpink rounded px-1.5 py-0.5">
                                {badge}
                            </span>
                        )}
                    </div>
                    <div className="p-4 mt-10">
                        <p className="text-gray-300 text-sm font-[Inter]">{description}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                            {tags.slice(0, 3).map((tag) => (
                                <span key={tag} className="text-[11px] font-[Inter] text-cyan-300 border border-cyan-400/40 rounded px-1.5 py-0.5">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Modal responsive con animación desde el centro de la card */}
            {isOpen && (
                <motion.div
                    className="fixed inset-0 flex items-center justify-center bg-black/80 z-50 p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={() => setIsOpen(false)}
                >
                    <motion.div
                        className="bg-gray-900 border border-ciberpink shadow-[0_0_20px_#c169c0] rounded-lg p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto flex flex-col items-center text-center"
                        initial={{ scale: 0, x: "-50%", y: "-50%" }}
                        animate={{ scale: 1, x: "0%", y: "0%" }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {image && (
                            <Image src={image} alt={`Captura de ${title}`} width={800} height={450} className="rounded-md mb-5 border border-ciberpink/40" />
                        )}
                        <h3 className="text-2xl font-bold font-[Orbitron] neon-text-white mb-4">{title}</h3>
                        <p className="text-gray-300 text-base font-[Inter] mb-5">{details}</p>
                        <div className="flex flex-wrap justify-center gap-2 mb-6">
                            {tags.map((tag) => (
                                <span key={tag} className="text-xs font-[Inter] text-cyan-300 border border-cyan-400/50 rounded px-2 py-1">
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
                                    className="px-6 py-2 border-2 border-ciberpink text-white font-bold rounded flex items-center gap-2 hover:bg-ciberpinkdown"
                                >
                                    Ver sitio <FaExternalLinkAlt className="w-3 h-3" />
                                </a>
                            )}
                            <button
                                className="px-6 py-2 bg-ciberpink text-black font-bold rounded hover:bg-pink-400"
                                onClick={() => setIsOpen(false)}
                            >
                                Cerrar
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </>
    );
};

export default ProjectCard;
