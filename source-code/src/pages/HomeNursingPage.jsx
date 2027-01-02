import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CtaSection from "@/components/CtaSection";
import SmartImage from "@/components/SmartImage";
import { CheckList } from "@/components/Cards";
import ButtonLink from "@/components/ButtonLink";
import { useLang } from "@/context/LanguageContext";
import { IMG, waLink } from "@/config/business";
import { serviceCategories } from "@/data/services";

export default function HomeNursingPage() {
    const { t } = useLang();
    const h = t.homeNursing;
    const cat = serviceCategories.find((c) => c.id === "home-nursing");

    return (
        <>
            <Seo title={h.seo.title} description={h.seo.desc} path="/home-nursing" />
            <PageHero eyebrow={h.hero.eyebrow} title={h.hero.title} lede={h.hero.desc} img={17} crumbs={[{ label: t.nav.homeNursing }]} />

            {/* Services at home */}
            <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8" data-testid="home-nursing-services">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                    <div className="space-y-6">
                        <SectionHeading align="left" eyebrow={h.hero.eyebrow} title={h.servicesTitle} />
                        <Reveal delay={0.1}>
                            <CheckList items={cat[t.nav.home === "Home" ? "en" : "si"].items} />
                        </Reveal>
                        <Reveal delay={0.15}>
                            <p className="rounded-2xl bg-brand-soft px-5 py-3.5 text-sm font-medium text-brand-dark">{t.services.homeNursingNote}</p>
                        </Reveal>
                    </div>
                    <Reveal className="relative">
                        <div className="overflow-hidden rounded-4xl shadow-lift">
                            <SmartImage src={IMG(17)} alt="Home nursing service" className="aspect-[4/3.6] w-full" />
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Durations */}
            <section className="bg-brand-dark py-24 text-white" data-testid="home-nursing-durations">
                <div className="mx-auto max-w-7xl px-5 text-center lg:px-8">
                    <SectionHeading dark eyebrow={h.hero.eyebrow} title={h.durations.title} lede={h.durations.lede} />
                    <div className="mt-12 flex flex-wrap justify-center gap-4">
                        {h.durations.items.map((d, i) => (
                            <Reveal key={i} delay={i * 0.06}>
                                <div className="rounded-3xl border border-white/15 bg-white/5 px-9 py-7 backdrop-blur transition-colors duration-300 hover:border-brand-green hover:bg-brand-green/20" data-testid={`duration-${i}`}>
                                    <p className="font-display text-2xl font-bold">{d}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal className="mt-8">
                        <p className="text-sm text-white/60">{h.durations.note}</p>
                    </Reveal>
                </div>
            </section>

            {/* Coverage + steps */}
            <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8" data-testid="home-nursing-coverage">
                <div className="grid gap-10 lg:grid-cols-5">
                    <Reveal className="lg:col-span-2">
                        <div className="flex h-full flex-col justify-center gap-4 rounded-4xl bg-brand-green p-10 text-white shadow-lift">
                            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">{h.coverage.title}</span>
                            <p className="font-display text-4xl font-bold">{h.coverage.area}</p>
                            <p className="text-sm leading-relaxed text-white/85">{h.coverage.body}</p>
                        </div>
                    </Reveal>
                    <div className="space-y-6 lg:col-span-3">
                        <SectionHeading align="left" eyebrow={h.hero.eyebrow} title={h.steps.title} lede={h.steps.lede} />
                        <div className="space-y-4">
                            {h.steps.items.map((st, i) => (
                                <Reveal key={i} delay={i * 0.08}>
                                    <div className="flex items-start gap-5 rounded-3xl border border-brand-line bg-white p-6 shadow-card" data-testid={`step-${i + 1}`}>
                                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-dark font-display text-lg font-bold text-white">0{i + 1}</span>
                                        <div>
                                            <h3 className="font-semibold text-brand-ink">{st.title}</h3>
                                            <p className="mt-1 text-sm leading-relaxed text-brand-grey">{st.desc}</p>
                                        </div>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                        <Reveal>
                            <p className="text-sm italic text-brand-grey">{t.nav.home === "Home" ? "No online booking — one phone call is all it takes." : "මාර්ගගත වෙන් කිරීමක් නැත — එක් දුරකථන ඇමතුමක් ප්‍රමාණයි."}</p>
                        </Reveal>
                    </div>
                </div>
            </section>

            <CtaSection
                title={h.cta.title}
                desc={h.cta.desc}
                waMsg={t.wa.homeNursing}
                testId="home-nursing-cta"
            />
        </>
    );
}
