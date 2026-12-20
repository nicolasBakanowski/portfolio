"use client";

import { useLanguage } from "../../i18n/LanguageContext";
import SectionTitle from "../SectionTitle";

/** Experiencia como una lista con fechas a la izquierda: se lee de un vistazo, sin tarjetas. */
const Experience = () => {
    const { t } = useLanguage();
    return (
        <section id="experience" className="relative overflow-hidden bg-surface py-24 md:py-32">
            <div className="px-5 md:px-8">
                <SectionTitle align="right">{t.experience.title}</SectionTitle>
            </div>

            <ol className="mx-auto mt-14 max-w-6xl px-5 md:px-8">
                {t.experience.items.map((exp) => (
                    <li
                        key={`${exp.company}-${exp.startDate}`}
                        className="group grid gap-3 border-t border-line py-8 md:grid-cols-[12rem_minmax(0,1fr)_minmax(0,1.2fr)] md:gap-10"
                    >
                        <p className="tabular-nums text-dim">
                            {exp.startDate} — {exp.endDate || t.experience.present}
                        </p>
                        <div>
                            <h3 className="text-2xl font-semibold text-ink transition-colors group-hover:text-accent">{exp.company}</h3>
                            <p className="mt-1 text-mute">{exp.role}</p>
                        </div>
                        <ul className="space-y-2 text-mute">
                            {exp.achievements.map((a) => (
                                <li key={a} className="border-l-2 border-line pl-4 transition-colors group-hover:border-accent">
                                    {a}
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ol>
        </section>
    );
};

export default Experience;
