import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CtaSection from "@/components/CtaSection";
import SmartImage from "@/components/SmartImage";
import { CheckList, ProfileCard } from "@/components/Cards";
import { useLang } from "@/context/LanguageContext";
import { IMG } from "@/config/business";
import { manager, medicalOfficers, nursingTeam } from "@/data/team";

export default function ProfessionalsPage() {
    const { t } = useLang();
    const tm = t.team;
    const isEn = t.nav.home === "Home";

    return (
        <>
            <Seo title={tm.seo.title} description={tm.seo.desc} path="/professionals" />
            <PageHero eyebrow={tm.hero.eyebrow} title={tm.hero.title} lede={tm.hero.lede} img={15} crumbs={[{ label: t.nav.professionals }]} />

            {/* Manager */}
            <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8" data-testid="professionals-manager">
                <SectionHeading eyebrow={tm.leadership.eyebrow} title={tm.leadership.title} />
                <Reveal className="mx-auto mt-12 max-w-5xl">
                    <ProfileCard img={manager.image} name={manager.name} role={manager[isEn ? "en" : "si"].role}>
                        <div className="space-y-4">
                            <p className="text-sm font-semibold text-brand-green">{manager[isEn ? "en" : "si"].exp}</p>
                            <p className="text-sm leading-relaxed">{tm.bio}</p>
                            <div>
                                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-grey">{tm.qualsTitle}</p>
                                <ul className="grid gap-2 sm:grid-cols-2">
                                    {manager[isEn ? "en" : "si"].quals.map((q, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm">
                                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" /> {q}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </ProfileCard>
                </Reveal>
            </section>

            {/* SMOs */}
            <section className="bg-brand-soft/60 py-24" data-testid="professionals-smo">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <SectionHeading eyebrow={tm.smo.eyebrow} title={tm.smo.title} lede={tm.smo.lede} />
                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {medicalOfficers.map((o, i) => (
                            <Reveal key={o.id} delay={i * 0.08}>
                                <div className="group h-full overflow-hidden rounded-4xl border border-brand-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift" data-testid={`smo-card-${i + 1}`}>
                                    <div className="overflow-hidden">
                                        <SmartImage src={o.image} alt={o[isEn ? "en" : "si"].name} className="aspect-[4/4.6] w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                                    </div>
                                    <div className="space-y-2 p-6 text-center">
                                        <h3 className="font-display text-lg font-semibold text-brand-ink">{o[isEn ? "en" : "si"].name}</h3>
                                        <p className="text-sm text-brand-grey">{o[isEn ? "en" : "si"].role}</p>
                                        <p className="text-xs italic text-brand-grey/70">{t.common.placeholderTag}</p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Medical support note */}
            <section className="mx-auto max-w-5xl px-5 py-24 lg:px-8" data-testid="professionals-medical-support">
                <Reveal>
                    <div className="rounded-4xl border border-brand-green/25 bg-white p-9 shadow-card sm:p-12">
                        <span className="w-fit rounded-full bg-brand-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">{tm.medicalSupport.title}</span>
                        <p className="mt-5 text-lg leading-relaxed text-brand-ink">{tm.medicalSupport.body}</p>
                        <p className="mt-4 rounded-2xl bg-brand-soft px-5 py-4 text-sm leading-relaxed text-brand-dark">{tm.medicalSupport.note}</p>
                    </div>
                </Reveal>
            </section>

            {/* Nursing team */}
            <section className="bg-brand-dark py-24 text-white" data-testid="professionals-team">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
                    <Reveal>
                        <div className="overflow-hidden rounded-4xl shadow-lift">
                            <SmartImage src={nursingTeam.image} alt="Serena Care nursing team" className="aspect-[4/3.4] w-full" />
                        </div>
                    </Reveal>
                    <div className="space-y-6">
                        <SectionHeading align="left" dark eyebrow={tm.nursingTeam.eyebrow} title={tm.nursingTeam.title} lede={tm.nursingTeam.lede} />
                        <Reveal delay={0.1}>
                            <ul className="grid gap-3">
                                {tm.nursingTeam.points.map((p, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-white/85">
                                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" /> {p}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    </div>
                </div>
            </section>

            <CtaSection title={tm.ctaTitle} desc={tm.ctaDesc} testId="professionals-cta" />
        </>
    );
}
