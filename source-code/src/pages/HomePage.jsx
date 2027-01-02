import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import Seo from "@/components/Seo";
import Marquee from "@/components/Marquee";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ButtonLink from "@/components/ButtonLink";
import CtaSection from "@/components/CtaSection";
import MapsSection from "@/components/MapsSection";
import SmartImage from "@/components/SmartImage";
import { ServiceCard, StatCard, CheckList, ProfileCard, Icon } from "@/components/Cards";
import { useLang } from "@/context/LanguageContext";
import { IMG, SITE_URL, BUSINESS, PHONES } from "@/config/business";
import { homepageServices } from "@/data/services";
import { manager } from "@/data/team";

const statIcons = ["Award", "GraduationCap", "Users", "ShieldCheck"];
const wellnessIcons = ["HeartPulse", "Sparkles", "Sunrise", "Users"];

const orgLd = {
    "@context": "https://schema.org",
    "@type": "NursingHome",
    name: BUSINESS.fullName,
    alternateName: "SERENA CARE",
    slogan: "Care Beyond Nursing",
    description: "Professional nursing, elderly care, residential care, home nursing and hospital patient care in Bandarawela, Sri Lanka.",
    url: SITE_URL,
    telephone: ["+94762248863", "+94714250600", "+94572233273"],
    address: {
        "@type": "PostalAddress",
        streetAddress: "Gaswatta, Welimada Road",
        addressLocality: "Bandarawela",
        postalCode: "90100",
        addressCountry: "LK",
    },
    medicalSpecialty: ["Nursing"],
};

function Hero({ t }) {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);

    const lines = t.home.hero.lines;
    return (
        <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden" data-testid="home-hero">
            <motion.div style={{ y, scale }} className="absolute inset-0">
                <img src={IMG(1)} alt="Nurse caring for an elderly patient at Serena Care" fetchpriority="high" className="h-full w-full object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/90 via-brand-dark/60 to-brand-dark/20" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-brand-offwhite/95 to-transparent" aria-hidden="true" />
            <div className="sc-grain absolute inset-0" aria-hidden="true" />

            <div className="relative mx-auto w-full max-w-7xl px-5 pb-28 pt-36 lg:px-8">
                <motion.span
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-soft ring-1 ring-white/25 backdrop-blur"
                >
                    {t.home.hero.eyebrow}
                </motion.span>

                <h1 className="mt-7 max-w-4xl font-display text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl" data-testid="hero-headline">
                    {lines.map((line, i) => (
                        <span key={i} className="block overflow-hidden pb-1">
                            <motion.span
                                className="block"
                                initial={{ y: "115%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.95, delay: 0.35 + i * 0.16, ease: [0.22, 1, 0.36, 1] }}
                            >
                                {line}
                            </motion.span>
                        </span>
                    ))}
                </h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.95 }}
                    className="mt-7 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
                >
                    {t.home.hero.desc}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.1 }}
                    className="mt-9 flex flex-col gap-3 sm:flex-row"
                >
                    <ButtonLink href="/contact" testId="hero-cta-contact">{t.home.hero.primaryCta}</ButtonLink>
                    <ButtonLink href="/services" variant="outline" className="border-white/40 text-white" testId="hero-cta-services">
                        {t.home.hero.secondaryCta} <ArrowRight className="h-4 w-4" />
                    </ButtonLink>
                </motion.div>

                <motion.ul
                    initial="hidden"
                    animate="show"
                    variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1.25 } } }}
                    className="mt-12 flex flex-wrap gap-2.5"
                    data-testid="hero-trust-chips"
                >
                    {t.home.hero.trust.map((chip, i) => (
                        <motion.li
                            key={i}
                            variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                            className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur"
                        >
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                            {chip}
                        </motion.li>
                    ))}
                </motion.ul>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
                className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/60 md:flex"
                aria-hidden="true"
            >
                <span className="text-[10px] uppercase tracking-[0.3em]">{t.common.scroll}</span>
                <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
                    <ChevronDown className="h-4 w-4" />
                </motion.span>
            </motion.div>
        </section>
    );
}

export default function HomePage() {
    const { t, lang } = useLang();
    const hs = t.home;

    return (
        <>
            <Seo title={hs.seo.title} description={hs.seo.desc} path="/" jsonLd={orgLd} />
            <Hero t={t} />
            <Marquee />

            {/* Introduction */}
            <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8" data-testid="home-intro">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                    <Reveal className="relative order-2 lg:order-1">
                        <div className="overflow-hidden rounded-4xl shadow-lift">
                            <SmartImage src={IMG(2)} alt="Serena Care centre exterior" className="aspect-[4/3.4] w-full" />
                        </div>
                        <div className="absolute -bottom-6 -right-4 hidden rounded-3xl bg-brand-dark px-7 py-5 text-white shadow-lift sm:block">
                            <p className="font-display text-2xl font-bold">Care Beyond Nursing</p>
                            <p className="mt-0.5 font-sin text-sm text-brand-soft/85">හෙද රැකවරණයෙන් ඔබ්බට</p>
                        </div>
                    </Reveal>
                    <div className="order-1 space-y-6 lg:order-2">
                        <SectionHeading align="left" eyebrow={hs.intro.eyebrow} title={hs.intro.title} />
                        {hs.intro.paras.map((p, i) => (
                            <Reveal key={i} delay={0.08 * i}>
                                <p className="leading-relaxed text-brand-grey">{p}</p>
                            </Reveal>
                        ))}
                        <Reveal delay={0.2}>
                            <ButtonLink href="/about" variant="soft" testId="home-intro-about-btn">{hs.intro.cta} <ArrowRight className="h-4 w-4" /></ButtonLink>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Trust stats */}
            <section className="bg-brand-soft/60 py-20">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <SectionHeading eyebrow={hs.statsTitle} title={t.nav.home === "Home" ? "Trust Built on Experience" : "අත්දැකීම් මත ගොඩනැගුණු විශ්වාසය"} />
                    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {hs.stats.map((s, i) => (
                            <StatCard key={i} icon={statIcons[i]} value={s.value} label={s.label} sub={s.sub} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Main services */}
            <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8" data-testid="home-services">
                <SectionHeading eyebrow={hs.services.eyebrow} title={hs.services.title} lede={hs.services.lede} />
                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {homepageServices.map((s, i) => (
                        <ServiceCard key={s.id} item={s} lang={lang} index={i} />
                    ))}
                </div>
                <Reveal className="mt-12 text-center">
                    <ButtonLink href="/services" variant="soft" testId="home-services-view-all">{t.common.exploreServices} <ArrowRight className="h-4 w-4" /></ButtonLink>
                </Reveal>
            </section>

            {/* Why choose */}
            <section className="bg-brand-dark py-24 text-white" data-testid="home-why">
                <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
                    <Reveal className="relative">
                        <div className="overflow-hidden rounded-4xl shadow-lift">
                            <SmartImage src={IMG(17)} alt="Compassionate nursing support" className="aspect-[4/3.6] w-full" />
                        </div>
                        <div className="absolute -bottom-7 -left-4 hidden rounded-3xl bg-white px-7 py-5 text-brand-dark shadow-lift sm:block">
                            <p className="font-display text-3xl font-bold">30+</p>
                            <p className="text-xs font-medium text-brand-grey">{lang === "si" ? "වසරක වෘත්තීය අත්දැකීම" : "Years of Professional Experience"}</p>
                        </div>
                    </Reveal>
                    <div className="space-y-7">
                        <SectionHeading align="left" dark eyebrow={hs.why.eyebrow} title={hs.why.title} />
                        <Reveal delay={0.1}>
                            <CheckList items={hs.why.features} light />
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Residential preview */}
            <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8" data-testid="home-residential">
                <div className="grid items-end gap-8 lg:grid-cols-2">
                    <SectionHeading align="left" eyebrow={hs.residential.eyebrow} title={hs.residential.title} lede={hs.residential.desc} />
                    <Reveal className="lg:justify-self-end">
                        <ButtonLink href="/residential-care" testId="home-residential-cta">{t.common.exploreResidential} <ArrowRight className="h-4 w-4" /></ButtonLink>
                    </Reveal>
                </div>
                <div className="mt-12 grid gap-5 lg:grid-cols-3">
                    <Reveal className="lg:col-span-2">
                        <div className="group relative h-full min-h-[380px] overflow-hidden rounded-4xl shadow-card">
                            <SmartImage src={IMG(4)} alt="Residential room at Serena Care" className="absolute inset-0 h-full w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 bg-gradient-to-t from-brand-ink/80 to-transparent p-6 pt-16">
                                {hs.residential.points.slice(0, 5).map((p, i) => (
                                    <span key={i} className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur">{p}</span>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                    <div className="grid gap-5">
                        <Reveal delay={0.1}>
                            <div className="group relative h-56 overflow-hidden rounded-4xl shadow-card">
                                <SmartImage src={IMG(5)} alt="Residential room" className="absolute inset-0 h-full w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                            </div>
                        </Reveal>
                        <Reveal delay={0.18}>
                            <div className="group relative h-56 overflow-hidden rounded-4xl shadow-card">
                                <SmartImage src={IMG(8)} alt="Dining facilities" className="absolute inset-0 h-full w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Leadership preview */}
            <section className="bg-brand-soft/60 py-24" data-testid="home-leader">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <SectionHeading eyebrow={hs.leader.eyebrow} title={t.nav.home === "Home" ? "Guided by Experience" : "අත්දැකීමෙන් මග පෙන්වීම"} lede={lang === "si" ? manager.si.exp : manager.en.exp} />
                    <Reveal className="mx-auto mt-12 max-w-4xl">
                        <ProfileCard img={manager.image} name={manager.name} role={manager[lang].role}>
                            <ul className="grid gap-2 sm:grid-cols-2">
                                {manager[lang].quals.map((q, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm">
                                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" /> {q}
                                    </li>
                                ))}
                            </ul>
                        </ProfileCard>
                    </Reveal>
                    <Reveal className="mt-10 text-center">
                        <ButtonLink href="/professionals" testId="home-leader-cta">{t.common.meetProfessionals} <ArrowRight className="h-4 w-4" /></ButtonLink>
                    </Reveal>
                </div>
            </section>

            {/* Holistic wellness */}
            <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8" data-testid="home-wellness">
                <SectionHeading eyebrow={hs.wellness.eyebrow} title={hs.wellness.title} lede={hs.wellness.lede} />
                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {hs.wellness.cards.map((card, i) => (
                        <Reveal key={i} delay={i * 0.08}>
                            <div className="group flex h-full flex-col gap-4 rounded-3xl border border-brand-line bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft p-3 text-brand-green transition-colors duration-300 group-hover:bg-brand-green group-hover:text-white">
                                    <Icon name={wellnessIcons[i]} className="h-6 w-6" />
                                </span>
                                <h3 className="font-display text-xl font-semibold text-brand-ink">{card.title}</h3>
                                <p className="text-sm leading-relaxed text-brand-grey">{card.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
                <Reveal className="mt-10 flex flex-wrap justify-center gap-2.5">
                    {hs.wellness.chips.map((chip, i) => (
                        <span key={i} className="rounded-full border border-brand-line bg-white px-4 py-2 text-xs font-medium text-brand-grey">{chip}</span>
                    ))}
                </Reveal>
            </section>

            {/* Location */}
            <section className="pb-6 pt-4" data-testid="home-location">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <SectionHeading eyebrow={hs.location.eyebrow} title={hs.location.title} lede={hs.location.body} />
                </div>
                <div className="mt-12">
                    <MapsSection title={hs.location.title} body={hs.location.body} />
                </div>
                <Reveal className="mx-auto -mt-6 flex max-w-7xl items-center gap-2 px-5 text-sm text-brand-grey lg:px-8" delay={0.2}>
                    <MapPin className="h-4 w-4 text-brand-green" /> Gaswatta, Welimada Road, Bandarawela · 90100
                </Reveal>
            </section>

            {/* Final CTA */}
            <CtaSection title={hs.final.title} desc={hs.final.desc} testId="home-final-cta" />
        </>
    );
}
