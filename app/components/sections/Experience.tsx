"use client";

import { motion } from "framer-motion";
import ExperienceCard from "../ExperienceCard";
import CompanyCard from "../CompanyCard";

interface ExperienceItem {
  role: string;
  company: string;
  achievements: string[];
  startDate: string;
  endDate: string;
  side: "left" | "right";
}

const experiences: ExperienceItem[] = [
  {
    role: "Desarrollador FullStack",
    company: "Productos propios y freelance",
    achievements: [
      "Creé y vendí AyreFren, un SaaS de gestión para talleres.",
      "Desarrollo Lubrix, un SaaS de gestión para lubricentros.",
      "E-commerce, ticketing y sitios web para clientes.",
    ],
    startDate: "03/2023",
    endDate: "",
    side: "left",
  },
  {
    role: "Desarrollador Frontend",
    company: "DivergTech LLC · DOZZZE",
    achievements: [
      "Flujo completo de reservas de viaje con Next.js y React 19.",
      "Mapa interactivo con filtros geográficos en tiempo real.",
      "PWA, internacionalización EN/ES y tests con Vitest.",
    ],
    startDate: "07/2025",
    endDate: "03/2026",
    side: "right",
  },
  {
    role: "Desarrollador FullStack",
    company: "TopTive",
    achievements: [
      "E-commerce con React, Node.js y MongoDB.",
      "App móvil para real estate con React Native.",
    ],
    startDate: "03/2022",
    endDate: "02/2023",
    side: "left",
  },
  {
    role: "Desarrollador Backend",
    company: "Alkemy",
    achievements: ["Creación de APIs con Node.js, MySQL y Express."],
    startDate: "12/2021",
    endDate: "01/2022",
    side: "right",
  },
  {
    role: "Desarrollador FullStack",
    company: "ItecLabs",
    achievements: ["Sistemas de gestión con Python, Flask y MySQL."],
    startDate: "11/2020",
    endDate: "12/2021",
    side: "left",
  },
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative py-24 px-6 flex flex-col items-center text-center bg-ciberbackdark overflow-hidden">
      <div className="absolute inset-0 bg-grid" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08),transparent_70%)]" aria-hidden />

      <h2 className="text-4xl md:text-5xl font-semibold font-[Orbitron] neon-text-white mb-2 relative z-10 drop-shadow-lg">
        Mi Experiencia
      </h2>

      <div className="w-full  flex justify-center my-10 relative z-10">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1 }}
          className="w-40 h-1 rounded-full bg-gradient-to-r from-transparent via-ciberblue to-transparent shadow-[0_0_12px_#38bdf8]"
        />
      </div>

      {/* Celular: una columna con la línea a la izquierda */}
      <div className="md:hidden relative w-full max-w-md z-10 pl-8">
        <div className="absolute left-2 top-0 w-0.5 h-full bg-gradient-to-b from-ciberblue via-sky-400/60 to-indigo-500/0 shadow-[0_0_10px_#38bdf8]" />
        <div className="flex flex-col space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -left-[30px] top-6 w-5 h-5 bg-ciberblue rounded-full border-4 border-ciberbackdark shadow-[0_0_14px_#38bdf8]" />
              <ExperienceCard
                role={exp.role}
                company={exp.company}
                achievements={exp.achievements}
                startDate={exp.startDate}
                endDate={exp.endDate}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Escritorio: línea de tiempo alternada */}
      <div className="hidden md:block relative w-full max-w-4xl z-10">
        <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-ciberblue via-sky-400/60 to-indigo-500/0 shadow-[0_0_10px_#38bdf8]" />
        <div className="flex flex-col space-y-12">
          {experiences.map((exp, index) => {
            const isLeft = exp.side === "left";
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: index * 0.3 }}
                className="relative flex justify-between"
              >
                <div className="w-1/2 flex justify-center items-center px-4">
                  {isLeft ? (
                    <ExperienceCard
                      role={exp.role}
                      company={exp.company}
                      achievements={exp.achievements}
                      startDate={exp.startDate}
                      endDate={exp.endDate}
                    />
                  ) : (
                    <CompanyCard company={exp.company} />
                  )}
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-ciberblue rounded-full border-4 border-ciberbackdark shadow-[0_0_14px_#38bdf8]" />
                <div className="w-1/2 flex justify-center items-center px-4">
                  {!isLeft ? (
                    <ExperienceCard
                      role={exp.role}
                      company={exp.company}
                      achievements={exp.achievements}
                      startDate={exp.startDate}
                      endDate={exp.endDate}
                    />
                  ) : (
                    <CompanyCard company={exp.company} />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
