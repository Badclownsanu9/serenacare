import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CtaSection from "@/components/CtaSection";
import SmartImage from "@/components/SmartImage";
import { Icon, CheckList } from "@/components/Cards";
import ButtonLink from "@/components/ButtonLink";
import { useLang } from "@/context/LanguageContext";
import { IMG, waLink } from "@/config/business";
import { serviceCategories } from "@/data/services";

export default function ServicesPage() {
    const { t, lang } = useLang();
    const s = t.services;
    const detail = serviceCategories.slice(0, 9);
    const assistants = serviceCategories[9];

    return (
        <>
            <Seo title={s.seo.title} description={s.seo.desc} path="/services" />
            <PageHero eyebrow={s.hero.eyebrow} title={s.hero.title} lede={s.hero.lede} img={6} crumbs={[{ label: t.nav.services }]} />

            <section className="mx-auto max-w-7xl px-5 pb-8 pt-16 lg:px-8">
                <Reveal>
                    <p className="mx-auto max-w-3xl rounded-3xl border border-brand-line bg-white p-6 text-center text-sm leading-relaxed text-brand-grey shadow-card">
                        <span className="font-semibold text-brand-ink">{lang === "si" ? "සටහන: " : "Please note: "}</span>
                        {s.note}
                    </p>
                </Reveal>
            </section>

            {/* Categories 1–9, alternating rows */}
            <section className="mx-auto max-w-7xl space-y-20 px-5 py-12 lg:px-8" data-testid="services-detail">
                {detail.map((cat, i) => {
                    const c = cat[lang];
                    const flip = i % 2 === 1;
                    return (
                        <Reveal key={cat.id}>
                            <div className={`grid items-center gap-10 lg:grid-cols-5 lg:gap-16`} data-testid={`service-category-${cat.id}`}>
                                <div className={`${flip ? "lg:order-2 lg:col-span-3" : "lg:col-span-3"} space-y-5`}>
                                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft p-3 text-brand-green">
                                        <Icon name={cat.icon} className="h-6 w-6" />
                                    </span>
                                    <h2 className="font-display text-2xl font-semibold text-brand-ink sm:text-3xl">{c.title}</h2>
                                    <p className="leading-relaxed text-brand-grey">{c.short}</p>
                                    <CheckList items={c.items} />
                                    {cat.id === "home-nursing" && (
                                        <p className="rounded-2xl bg-brand-soft px-5 py-3 text-sm font-medium text-brand-dark">{s.homeNursingNote}</p>
                                    )}
                                </div>
                                <div className={`${flip ? "lg:order-1 lg:col-span-2" : "lg:col-span-2"}`}>
                                    <div className="group overflow-hidden rounded-4xl shadow-card">
                                        <SmartImage src={IMG(cat.image)} alt={c.title} className="aspect-[4/3.2] w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    );
                })}
            </section>

            {/* Category 10: Nursing Assistants — featured band */}
            <section className="bg-brand-dark py-24 text-white" data-testid="services-assistants">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
                    <Reveal>
                        <div className="overflow-hidden rounded-4xl shadow-lift">
                            <SmartImage src={IMG(assistants.image)} alt={assistants[lang].title} className="aspect-[4/3.2] w-full" />
                        </div>
                    </Reveal>
                    <div className="space-y-6">
                        <span className="w-fit rounded-full bg-brand-green px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em]">{t.nav.home === "Home" ? "Featured Service" : "විශේෂිත සේවාව"}</span>
                        <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">{s.assistantsTitle}</h2>
                        <p className="leading-relaxed text-white/75">{s.assistantsDesc}</p>
                        <CheckList items={assistants[lang].items} light />
                        <Reveal>
                            <ButtonLink href={waLink(t.wa.assistant)} variant="wa" external testId="assistants-whatsapp-btn">
                                {s.assistantsCta}
                            </ButtonLink>
                        </Reveal>
                    </div>
                </div>
            </section>

            <CtaSection title={s.ctaTitle} desc={s.ctaDesc} testId="services-cta" />
        </>
    );
}
