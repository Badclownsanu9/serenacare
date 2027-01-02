import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CtaSection from "@/components/CtaSection";
import SmartImage from "@/components/SmartImage";
import { CheckList, Icon } from "@/components/Cards";
import { useLang } from "@/context/LanguageContext";
import { IMG } from "@/config/business";
import { serviceCategories } from "@/data/services";

export default function HospitalCarePage() {
    const { t } = useLang();
    const h = t.hospital;
    const cat = serviceCategories.find((c) => c.id === "hospital-attendant");

    return (
        <>
            <Seo title={h.seo.title} description={h.seo.desc} path="/hospital-care" />
            <PageHero eyebrow={h.hero.eyebrow} title={h.hero.title} lede={h.hero.desc} img={18} crumbs={[{ label: t.nav.home === "Home" ? "Hospital Care" : "රෝහල් රැකවරණය" }]} />

            {/* Hospital services */}
            <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8" data-testid="hospital-services">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                    <div className="space-y-6">
                        <SectionHeading align="left" eyebrow={h.hero.eyebrow} title={h.servicesTitle} />
                        <Reveal delay={0.1}>
                            <CheckList items={cat[t.nav.home === "Home" ? "en" : "si"].items} />
                        </Reveal>
                    </div>
                    <Reveal className="relative">
                        <div className="overflow-hidden rounded-4xl shadow-lift">
                            <SmartImage src={IMG(18)} alt="Hospital bedside care" className="aspect-[4/3.6] w-full" />
                        </div>
                        <div className="absolute -bottom-6 -right-4 hidden rounded-3xl bg-brand-dark px-6 py-4 text-white shadow-lift sm:block">
                            <p className="text-xs font-semibold uppercase tracking-widest">Day · Night · 24h</p>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Nursing vs attendant explanation */}
            <section className="bg-brand-soft/60 py-24" data-testid="hospital-difference">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <SectionHeading eyebrow={h.hero.eyebrow} title={h.diff.title} />
                    <div className="mt-14 grid gap-6 lg:grid-cols-2">
                        <Reveal>
                            <div className="h-full rounded-4xl border border-brand-line bg-white p-9 shadow-card" data-testid="diff-nursing">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft p-3 text-brand-green">
                                    <Icon name="Stethoscope" className="h-6 w-6" />
                                </span>
                                <h3 className="mt-4 font-display text-2xl font-semibold text-brand-ink">{h.diff.nursing.title}</h3>
                                <p className="mt-3 leading-relaxed text-brand-grey">{h.diff.nursing.body}</p>
                            </div>
                        </Reveal>
                        <Reveal delay={0.12}>
                            <div className="h-full rounded-4xl border border-brand-line bg-white p-9 shadow-card" data-testid="diff-attendant">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft p-3 text-brand-green">
                                    <Icon name="HandHeart" className="h-6 w-6" />
                                </span>
                                <h3 className="mt-4 font-display text-2xl font-semibold text-brand-ink">{h.diff.attendant.title}</h3>
                                <p className="mt-3 leading-relaxed text-brand-grey">{h.diff.attendant.body}</p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            <CtaSection title={h.cta.title} desc={h.cta.desc} waMsg={t.wa.hospital} testId="hospital-cta" />
        </>
    );
}
