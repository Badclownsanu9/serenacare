import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CtaSection from "@/components/CtaSection";
import SmartImage from "@/components/SmartImage";
import { useLang } from "@/context/LanguageContext";
import { IMG } from "@/config/business";

export default function AboutPage() {
    const { t } = useLang();
    const a = t.about;

    return (
        <>
            <Seo title={a.seo.title} description={a.seo.desc} path="/about" />
            <PageHero eyebrow={a.hero.eyebrow} title={a.hero.title} lede={a.hero.lede} img={2} crumbs={[{ label: t.nav.about }]} />

            {/* Our story */}
            <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8" data-testid="about-story">
                <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
                    <div className="space-y-6">
                        <SectionHeading align="left" eyebrow={a.story.eyebrow} title={a.story.title} />
                        {a.story.paras.map((p, i) => (
                            <Reveal key={i} delay={0.06 * i}>
                                <p className="leading-relaxed text-brand-grey">{p}</p>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal className="relative">
                        <div className="overflow-hidden rounded-4xl shadow-lift">
                            <SmartImage src={IMG(15)} alt="The Serena Care nursing team" className="aspect-[4/4.4] w-full" />
                        </div>
                        <div className="absolute -bottom-6 -left-4 hidden rounded-3xl bg-brand-soft px-7 py-5 shadow-lift sm:block">
                            <p className="font-display text-xl font-bold text-brand-dark">Healing Bodies.</p>
                            <p className="font-display text-xl font-bold text-brand-green">Enriching Minds.</p>
                            <p className="font-display text-xl font-bold text-brand-ink">Honouring Lives.</p>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="bg-brand-dark py-24 text-white" data-testid="about-vision-mission">
                <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-2 lg:px-8">
                    <Reveal>
                        <div className="flex h-full flex-col gap-5 rounded-4xl bg-white/5 p-10 ring-1 ring-white/10 backdrop-blur">
                            <span className="w-fit rounded-full bg-brand-green px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em]">{a.vision.eyebrow}</span>
                            <p className="font-sin text-2xl font-semibold leading-relaxed text-brand-soft">{a.vision.sinhala}</p>
                            <p className="text-sm leading-relaxed text-white/75 sm:text-base">{a.vision.body}</p>
                        </div>
                    </Reveal>
                    <Reveal delay={0.12}>
                        <div className="flex h-full flex-col gap-5 rounded-4xl bg-white/5 p-10 ring-1 ring-white/10 backdrop-blur">
                            <span className="w-fit rounded-full bg-brand-green px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em]">{a.mission.eyebrow}</span>
                            <p className="font-sin text-base leading-loose text-white/85">{a.mission.sinhala}</p>
                            <p className="text-sm leading-relaxed text-white/75 sm:text-base">{a.mission.body}</p>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Core values */}
            <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8" data-testid="about-values">
                <SectionHeading eyebrow={a.values.eyebrow} title={a.values.title} />
                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {a.values.cards.map((v, i) => (
                        <Reveal key={i} delay={(i % 3) * 0.08}>
                            <div className="group relative h-full overflow-hidden rounded-3xl border border-brand-line bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                                <span className="absolute right-6 top-6 font-display text-4xl font-bold text-brand-soft transition-colors group-hover:text-brand-green/20" aria-hidden="true">0{i + 1}</span>
                                <h3 className="font-display text-xl font-semibold text-brand-ink">{v.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-brand-grey">{v.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* Our approach */}
            <section className="bg-brand-soft/60 py-24" data-testid="about-approach">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <SectionHeading eyebrow={a.approach.eyebrow} title={a.approach.title} lede={a.approach.lede} />
                    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {a.approach.items.map((it, i) => (
                            <Reveal key={i} delay={i * 0.08}>
                                <div className="relative h-full rounded-3xl border border-brand-line bg-white p-7 text-center shadow-card">
                                    <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-green font-display text-lg font-bold text-white">{i + 1}</span>
                                    <h3 className="font-display text-lg font-semibold text-brand-ink">{it.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-brand-grey">{it.desc}</p>
                                    {i < 3 && <span className="absolute -right-4 top-1/2 hidden h-8 w-px -translate-y-1/2 bg-brand-green/30 lg:block" aria-hidden="true" />}
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <CtaSection title={a.ctaTitle} desc={a.ctaDesc} testId="about-cta" />
        </>
    );
}
