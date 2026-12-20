"use client";

import { useLanguage } from "../../i18n/LanguageContext";
import SectionTitle from "../SectionTitle";

const EMAIL = "nicolasbakanowski@gmail.com";

const links = [
    { label: "LinkedIn", value: "in/nicolasbakanowski", href: "https://linkedin.com/in/nicolasbakanowski" },
    { label: "GitHub", value: "nicolasBakanowski", href: "https://github.com/nicolasBakanowski" },
    { label: "WhatsApp", value: "+54 358 437 9276", href: "https://wa.me/543584379276" },
];

const Contact = () => {
    const { t } = useLanguage();
    return (
        <section id="contact" className="relative overflow-hidden bg-accent pb-10 pt-24 text-accent-ink md:pt-32">
            <div className="px-5 md:px-8 [&_h2]:text-accent-ink">
                <SectionTitle align="right">{t.contact.title}</SectionTitle>
            </div>

            <div className="mx-auto mt-12 max-w-6xl px-5 md:px-8">
                <p className="max-w-xl text-xl md:text-2xl">{t.contact.lead}</p>
                <a
                    href={`mailto:${EMAIL}`}
                    className="mt-6 inline-block break-all text-3xl font-bold underline decoration-2 underline-offset-[6px] hover:decoration-4 md:text-5xl"
                >
                    {EMAIL}
                </a>

                <dl className="mt-12 grid gap-x-10 border-t border-accent-ink/25 sm:grid-cols-2 lg:grid-cols-4">
                    {links.map((l) => (
                        <div key={l.label} className="border-b border-accent-ink/25 py-4">
                            <dt className="text-sm opacity-70">{l.label}</dt>
                            <dd>
                                <a href={l.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline-offset-4 hover:underline">
                                    {l.value}
                                </a>
                            </dd>
                        </div>
                    ))}
                    <div className="border-b border-accent-ink/25 py-4">
                        <dt className="text-sm opacity-70">CV</dt>
                        <dd>
                            <a href={t.cv.href} download className="font-semibold underline-offset-4 hover:underline">
                                {t.cv.download}
                            </a>
                        </dd>
                    </div>
                </dl>

                <div className="mt-16 flex flex-wrap justify-between gap-4 text-sm opacity-70">
                    <p>{t.contact.details}</p>
                    <p>© {new Date().getFullYear()} Nicolas Bakanowski</p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
