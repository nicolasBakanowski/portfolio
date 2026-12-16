"use client";

import { motion } from "framer-motion";
import { FaBuilding, FaCalendarAlt, FaTrophy } from "react-icons/fa";

interface ExperienceCardProps {
    role: string;
    company: string;
    achievements: string[];
    startDate: string;
    endDate?: string;
    presentLabel: string;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
    role,
    company,
    achievements,
    startDate,
    endDate,
    presentLabel,
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full md:max-w-sm bg-slate-950/85 border border-sky-400/30 text-white pt-4 pb-4 pl-2 pr-3 md:p-6 rounded-xl shadow-[0_10px_40px_-15px_#38bdf860]"
        >
            {/* Título */}
            <h3 className="text-lg md:text-lg font-[Orbitron]   font-semibold text-white flex items-center gap-3 sm:gap-4">
                <FaBuilding className="w-5 h-5 sm:w-6 sm:h-6 text-ciberblue flex-shrink-0" />
                {role}
            </h3>

            {/* Empresa (solo en celular, en escritorio va en la tarjeta de al lado) */}
            <p className="md:hidden mt-2 font-[Orbitron] text-ciberblue text-sm text-left">{company}</p>

            {/* Fechas */}
            <p className="mt-3 text-gray-300 font-[Inter] text-sm md:text-base flex items-center gap-3 sm:gap-4">
                <FaCalendarAlt className="w-5 h-5 sm:w-6 sm:h-6 text-ciberblue flex-shrink-0" />
                <span className="ml-1">{startDate} - {endDate || presentLabel}</span>
            </p>

            {/* Logros */}
            <ul className="mt-3 text-gray-300 font-[Inter] text-sm md:text-base list-disc list-inside space-y-2">
                {achievements.map((achievement, index) => (
                    <li key={index} className="flex items-center gap-3 sm:gap-4 text-left">
                        <FaTrophy className="w-5 h-5 sm:w-6 sm:h-6 text-ciberblue flex-shrink-0" />
                        {achievement}
                    </li>
                ))}
            </ul>
        </motion.div>
    );
};

export default ExperienceCard;
