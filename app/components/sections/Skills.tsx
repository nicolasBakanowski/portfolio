"use client";

import { useLanguage } from "../../i18n/LanguageContext";
import SectionTitle from "../SectionTitle";

type Level = "daily" | "projects" | "learning";

// El nivel se lee por el tono del texto, no por chips de colores.
const tone: Record<Level, string> = {
    daily: "text-ink",
    projects: "text-mute",
    learning: "text-dim",
};

const categories: [string, Level][][] = [
    [["TypeScript", "daily"], ["JavaScript", "daily"], ["Python", "projects"], ["SQL", "projects"], ["Java", "learning"]],
    [
        ["React", "daily"], ["Next.js", "daily"], ["Redux Toolkit", "daily"], ["Tailwind CSS", "daily"],
        ["TanStack Query", "projects"], ["React Hook Form", "projects"], ["Framer Motion", "projects"],
        ["Sass", "projects"], ["React Native", "projects"], ["Angular", "learning"],
    ],
    [["Node.js", "daily"], ["Express", "daily"], ["NestJS", "projects"], ["Socket.io", "projects"], ["FastAPI", "projects"], ["Flask", "projects"], ["Spring Boot", "learning"]],
    [
        ["MySQL", "daily"], ["Sequelize", "daily"], ["PostgreSQL", "projects"], ["Prisma", "projects"], ["SQLAlchemy", "projects"],
        ["Redis", "projects"], ["MongoDB", "projects"], ["Mongoose", "projects"],
    ],
    [["JWT", "daily"], ["OAuth2", "projects"], ["Mercado Pago", "projects"], ["Swagger", "projects"], ["Sentry", "projects"], ["Stripe", "learning"]],
    [
        ["Docker", "daily"], ["Vercel", "daily"], ["Git", "daily"], ["Nginx", "projects"], ["PM2", "projects"], ["BullMQ", "projects"],
        ["Jest", "projects"], ["Vitest", "projects"], ["pytest", "projects"], ["JUnit", "learning"],
    ],
];

const Skills = () => {
    const { t } = useLanguage();
    return (
        <section id="skills" className="relative overflow-hidden py-24 md:py-32">
            <div className="px-5 md:px-8">
                <SectionTitle>{t.skills.title}</SectionTitle>
            </div>

            <div className="mx-auto mt-12 max-w-6xl px-5 md:px-8">
                <p className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
                    {(Object.keys(tone) as Level[]).map((lvl) => (
                        <span key={lvl} className={tone[lvl]}>
                            {t.skills.levels[lvl]}
                        </span>
                    ))}
                </p>

                <dl className="mt-6 border-t border-line">
                    {categories.map((items, i) => (
                        <div key={t.skills.categories[i]} className="grid gap-2 border-b border-line py-5 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8">
                            <dt className="text-sm text-dim md:pt-1.5">{t.skills.categories[i]}</dt>
                            <dd className="flex flex-wrap gap-x-5 gap-y-1 text-xl md:text-2xl">
                                {items.map(([name, lvl]) => (
                                    <span key={name} className={`${tone[lvl]} transition-colors hover:text-accent`}>
                                        {name}
                                    </span>
                                ))}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
};

export default Skills;
