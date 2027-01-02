import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import CtaSection from "@/components/CtaSection";
import Reveal from "@/components/Reveal";
import { useLang } from "@/context/LanguageContext";

export default function FaqPage() {
    const { t } = useLang();
    const f = t.faq;
    return (
        <>
            <Seo title={f.seo.title} description={f.seo.desc} path="/faq" />
            <PageHero eyebrow={f.hero.eyebrow} title={f.hero.title} lede={f.hero.lede} img={3} crumbs={[{ label: t.nav.faq }]} />
            <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8" data-testid="faq-page">
                <FaqAccordion />
                <Reveal className="mt-16 text-center">
                    <h2 className="font-display text-2xl font-semibold text-brand-ink sm:text-3xl">{f.moreHelp}</h2>
                    <p className="mx-auto mt-3 max-w-md text-sm text-brand-grey">{f.moreHelpText}</p>
                </Reveal>
            </section>
            <CtaSection title={t.home.final.title} desc={t.home.final.desc} testId="faq-cta" />
        </>
    );
}
