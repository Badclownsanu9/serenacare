import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { useLang } from "@/context/LanguageContext";

export default function PrivacyPage() {
    const { t } = useLang();
    const p = t.privacy;
    return (
        <>
            <Seo title={p.seo.title} description={p.seo.desc} path="/privacy-policy" />
            <PageHero eyebrow={t.nav.home === "Home" ? "Legal" : "නීතිමය"} title={p.title} img={9} crumbs={[{ label: p.title }]} />
            <section className="mx-auto max-w-3xl space-y-10 px-5 py-20 lg:px-8" data-testid="privacy-page">
                <p className="text-sm italic text-brand-grey">{p.updated}</p>
                {p.sections.map((s, i) => (
                    <Reveal key={i}>
                        <article className="space-y-3">
                            <h2 className="font-display text-xl font-semibold text-brand-ink sm:text-2xl">{s.h}</h2>
                            {s.ps.map((par, j) => (
                                <p key={j} className="leading-relaxed text-brand-grey">{par}</p>
                            ))}
                        </article>
                    </Reveal>
                ))}
            </section>
        </>
    );
}
