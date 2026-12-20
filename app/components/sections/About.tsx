"use client";

import { useLanguage } from "../../i18n/LanguageContext";
import SectionTitle from "../SectionTitle";

/** Resalta en el texto los nombres de los productos propios, igual en ambos idiomas. */
const highlight = (text: string) =>
    text.split(/(AyreFren|Lubrix)/g).map((part, i) =>
        /^(AyreFren|Lubrix)$/.test(part) ? (
            <span key={i} className="text-accent">
                {part}
            </span>
        ) : (
            part
        )
    );

const About = () => {
    const { t } = useLanguage();
    return (
        <section id="about" className="relative overflow-hidden py-24 md:py-32">
            <div className="px-5 md:px-8">
                <SectionTitle>{t.about.title}</SectionTitle>
            </div>

            <div className="mx-auto mt-12 grid max-w-6xl gap-12 px-5 md:grid-cols-[1.4fr_1fr] md:gap-20 md:px-8">
                <div className="space-y-6">
                    <p className="text-2xl leading-snug text-ink md:text-[1.9rem]">{highlight(t.about.paragraphs[0])}</p>
                    {t.about.paragraphs.slice(1).map((p, i) => (
                        <p key={i} className="max-w-[60ch] text-lg text-mute">
                            {highlight(p)}
                        </p>
                    ))}
                </div>

                <dl className="self-start border-t border-line">
                    {t.about.facts.map((f) => (
                        <div key={f.title} className="grid grid-cols-[minmax(0,1fr)] gap-1 border-b border-line py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
                            <dt className="text-sm text-dim">{f.title}</dt>
                            <dd className="text-ink">{f.text}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
};

export default About;
