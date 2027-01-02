import { Phone } from "lucide-react";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import MapsSection from "@/components/MapsSection";
import ButtonLink from "@/components/ButtonLink";
import { useLang } from "@/context/LanguageContext";
import { BUSINESS, PHONES, waLink, SOCIAL } from "@/config/business";
import { WhatsAppIcon, FacebookIcon, TikTokIcon } from "@/components/Icons";

export default function ContactPage() {
    const { t } = useLang();
    const c = t.contact;

    return (
        <>
            <Seo title={c.seo.title} description={c.seo.desc} path="/contact" />
            <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} lede={c.hero.lede} img={3} crumbs={[{ label: t.nav.contact }]} />

            {/* Contact cards */}
            <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8" data-testid="contact-cards">
                <div className="grid gap-6 lg:grid-cols-3">
                    <Reveal>
                        <div className="flex h-full flex-col gap-5 rounded-4xl border border-brand-line bg-white p-9 shadow-card" data-testid="contact-phones-card">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft p-3 text-brand-green"><Phone className="h-6 w-6" /></span>
                            <h2 className="font-display text-2xl font-semibold text-brand-ink">{c.phones.title}</h2>
                            <p className="text-sm text-brand-grey">{c.phones.note}</p>
                            <div className="mt-auto space-y-3">
                                <a href={PHONES.main.tel} data-testid="contact-call-main" className="flex items-center justify-between rounded-2xl bg-brand-green px-5 py-4 text-white transition-colors hover:bg-brand-dark">
                                    <span className="text-xs font-medium uppercase tracking-wider text-white/70">{t.common.mainLine}</span>
                                    <span className="flex items-center gap-2 text-base font-bold"><Phone className="h-4 w-4" /> {PHONES.main.display}</span>
                                </a>
                                <a href={PHONES.secondary.tel} data-testid="contact-call-secondary" className="flex items-center justify-between rounded-2xl border border-brand-line px-5 py-3.5 transition-colors hover:border-brand-green/40 hover:bg-brand-soft/50">
                                    <span className="text-xs font-medium uppercase tracking-wider text-brand-grey">{t.common.secondaryLine}</span>
                                    <span className="flex items-center gap-2 text-sm font-semibold text-brand-ink"><Phone className="h-4 w-4" /> {PHONES.secondary.display}</span>
                                </a>
                                <a href={PHONES.landline.tel} data-testid="contact-call-landline" className="flex items-center justify-between rounded-2xl border border-brand-line px-5 py-3.5 transition-colors hover:border-brand-green/40 hover:bg-brand-soft/50">
                                    <span className="text-xs font-medium uppercase tracking-wider text-brand-grey">{t.common.landlineLine}</span>
                                    <span className="flex items-center gap-2 text-sm font-semibold text-brand-ink"><Phone className="h-4 w-4" /> {PHONES.landline.display}</span>
                                </a>
                            </div>
                        </div>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <div className="flex h-full flex-col gap-5 rounded-4xl bg-brand-dark p-9 text-white shadow-lift" data-testid="contact-whatsapp-card">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 p-3 text-brand-wa"><WhatsAppIcon className="h-6 w-6" /></span>
                            <h2 className="font-display text-2xl font-semibold">{c.whatsapp.title}</h2>
                            <p className="text-sm leading-relaxed text-white/70">{c.whatsapp.body}</p>
                            <div className="mt-auto space-y-4">
                                <p className="rounded-2xl bg-white/5 px-5 py-3 text-sm text-white/80">{PHONES.main.display} · WhatsApp</p>
                                <ButtonLink href={waLink(t.wa.contact)} variant="wa" external testId="contact-whatsapp-btn" className="w-full">{c.whatsapp.cta}</ButtonLink>
                            </div>
                        </div>
                    </Reveal>

                    <Reveal delay={0.18}>
                        <div className="flex h-full flex-col gap-5 rounded-4xl border border-brand-line bg-white p-9 shadow-card" data-testid="contact-social-card">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft p-3 text-brand-green">{t.nav.home === "Home" ? <FacebookIcon className="h-6 w-6" /> : <FacebookIcon className="h-6 w-6" />}</span>
                            <h2 className="font-display text-2xl font-semibold text-brand-ink">{c.social.title}</h2>
                            <p className="text-sm text-brand-grey">{c.social.note}</p>
                            <div className="mt-auto flex gap-3">
                                <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" data-testid="contact-social-facebook" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-dark transition-colors hover:bg-brand-green hover:text-white"><FacebookIcon className="h-5 w-5" /></a>
                                <a href={SOCIAL.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" data-testid="contact-social-tiktok" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-dark transition-colors hover:bg-brand-green hover:text-white"><TikTokIcon className="h-5 w-5" /></a>
                                <a href={waLink(t.wa.contact)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" data-testid="contact-social-whatsapp" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-dark transition-colors hover:bg-brand-wa hover:text-white"><WhatsAppIcon className="h-5 w-5" /></a>
                            </div>
                            <p className="text-xs text-brand-grey/80">{BUSINESS.fullName}</p>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Availability note */}
            <section className="mx-auto max-w-7xl px-5 pb-4 lg:px-8">
                <Reveal>
                    <p className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-brand-green">{c.availability}</p>
                </Reveal>
            </section>

            <div className="pt-10">
                <MapsSection title={c.location.title} body={c.location.body} />
            </div>
        </>
    );
}
