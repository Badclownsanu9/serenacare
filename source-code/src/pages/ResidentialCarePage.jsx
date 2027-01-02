import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CtaSection from "@/components/CtaSection";
import SmartImage from "@/components/SmartImage";
import { CheckList, StatCard, FacilityCard, PackageCard, Icon } from "@/components/Cards";
import { useLang } from "@/context/LanguageContext";
import { IMG, PHONES } from "@/config/business";
import { facilities } from "@/data/facilities";

const chipSections = (data) => [
    { title: data.nutrition.title, body: data.nutrition.body, chips: data.nutrition.chips, note: data.nutrition.note, icon: "UtensilsCrossed" },
    { title: data.recreation.title, body: data.recreation.body, chips: data.recreation.chips, icon: "Sparkles" },
    { title: data.spiritual.title, body: data.spiritual.body, chips: data.spiritual.chips, icon: "Sunrise" },
    { title: data.family.title, body: data.family.body, chips: data.family.chips, icon: "Users" },
    { title: data.communication.title, body: data.communication.body, chips: data.communication.chips, icon: "Wifi" },
];

export default function ResidentialCarePage() {
    const { t, lang } = useLang();
    const r = t.residential;

    return (
        <>
            <Seo title={r.seo.title} description={r.seo.desc} path="/residential-care" />
            <PageHero eyebrow={r.hero.eyebrow} title={r.hero.title} lede={r.hero.desc} img={4} tall crumbs={[{ label: t.nav.residential }]} />

            {/* Accommodation overview */}
            <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8" data-testid="residential-accommodation">
                <SectionHeading eyebrow={r.accommodation.eyebrow} title={r.accommodation.title} lede={r.accommodation.lede} />
                <div className="mt-12 grid gap-5 sm:grid-cols-3">
                    {r.accommodation.stats.map((s, i) => (
                        <StatCard key={i} icon={["Home", "BedDouble", "Users"][i]} value={s.value} label={s.label} sub={s.sub} index={i} />
                    ))}
                </div>
            </section>

            {/* Room facilities */}
            <section className="bg-brand-soft/60 py-24" data-testid="residential-rooms">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
                    <div className="grid grid-cols-2 gap-4">
                        <Reveal className="col-span-2">
                            <div className="group overflow-hidden rounded-4xl shadow-card">
                                <SmartImage src={IMG(4)} alt="Residential room" className="aspect-[16/9] w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                            </div>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <div className="group overflow-hidden rounded-4xl shadow-card">
                                <SmartImage src={IMG(5)} alt="Residential room" className="aspect-[4/3] w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                            </div>
                        </Reveal>
                        <Reveal delay={0.16}>
                            <div className="group overflow-hidden rounded-4xl shadow-card">
                                <SmartImage src={IMG(9)} alt="Garden" className="aspect-[4/3] w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                            </div>
                        </Reveal>
                    </div>
                    <div className="space-y-6">
                        <SectionHeading align="left" eyebrow={r.hero.eyebrow} title={r.rooms.title} lede={r.rooms.lede} />
                        <Reveal delay={0.1}>
                            <CheckList items={r.rooms.points} />
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Centre facilities */}
            <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8" data-testid="residential-facilities">
                <SectionHeading eyebrow={r.hero.eyebrow} title={r.facilities.title} lede={r.facilities.lede} />
                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {facilities.map((f, i) => (
                        <Reveal key={i} delay={(i % 3) * 0.07}>
                            <FacilityCard icon={f.icon} title={f[lang].title} desc={f[lang].desc} index={i} />
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* Life at the centre */}
            <section className="mx-auto max-w-5xl space-y-6 px-5 pb-24 lg:px-8" data-testid="residential-life">
                {chipSections(r).map((sec, i) => (
                    <Reveal key={i}>
                        <div className="rounded-4xl border border-brand-line bg-white p-8 shadow-card sm:p-10">
                            <div className="flex items-center gap-4">
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand-green">
                                    <Icon name={sec.icon} className="h-6 w-6" />
                                </span>
                                <h3 className="font-display text-xl font-semibold text-brand-ink sm:text-2xl">{sec.title}</h3>
                            </div>
                            <p className="mt-4 leading-relaxed text-brand-grey">{sec.body}</p>
                            <div className="mt-5 flex flex-wrap gap-2.5">
                                {sec.chips.map((chip, j) => (
                                    <span key={j} className="rounded-full bg-brand-soft px-4 py-2 text-xs font-medium text-brand-dark">{chip}</span>
                                ))}
                            </div>
                            {sec.note && <p className="mt-4 text-xs leading-relaxed text-brand-grey/80">{sec.note}</p>}
                        </div>
                    </Reveal>
                ))}
            </section>

            {/* Packages */}
            <section className="bg-brand-soft/60 py-24" data-testid="residential-packages">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <SectionHeading eyebrow={r.hero.eyebrow} title={r.packages.title} lede={r.packages.lede} />
                    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {r.packages.items.map((p, i) => (
                            <PackageCard
                                key={i}
                                index={i}
                                title={p.title}
                                desc={p.desc}
                                cta={{ label: t.common.callForDetails, href: PHONES.main.tel }}
                            />
                        ))}
                    </div>
                    <Reveal className="mt-12 text-center">
                        <p className="mx-auto max-w-xl text-sm text-brand-grey">{r.packages.note}</p>
                        <div className="mt-6">
                            <a href={PHONES.main.tel} data-testid="packages-call-btn" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-green px-8 py-4 text-sm font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lift">
                                {r.packages.cta}
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>

            <CtaSection title={r.cta.title} waMsg={t.wa.residential} callLabel={r.cta.call} waLabel={r.cta.wa} testId="residential-cta" />
        </>
    );
}
