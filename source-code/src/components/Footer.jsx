import { Link } from "react-router-dom";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { BUSINESS, PHONES, waLink, SOCIAL } from "@/config/business";
import { WhatsAppIcon, FacebookIcon, TikTokIcon, LogoMark } from "@/components/Icons";

export default function Footer() {
    const { t } = useLang();
    const year = new Date().getFullYear();

    const quick = [
        { to: "/", k: "home" }, { to: "/about", k: "about" }, { to: "/services", k: "services" },
        { to: "/residential-care", k: "residential" }, { to: "/home-nursing", k: "homeNursing" },
        { to: "/professionals", k: "professionals" }, { to: "/gallery", k: "gallery" }, { to: "/faq", k: "faq" },
    ];
    const serviceLinks = [
        { to: "/services", label: t.services.hero.title },
        { to: "/residential-care", label: t.nav.residential },
        { to: "/home-nursing", label: t.nav.homeNursing },
        { to: "/hospital-care", label: "Hospital Nursing & Assistants" },
    ];
    const serviceLabelsSi = { "Hospital Nursing & Assistants": "රෝහල් හෙද සහ හෙද සහායක සේවා" };

    return (
        <footer className="bg-brand-dark text-white" data-testid="site-footer">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
                <div className="space-y-5">
                    <Link to="/" className="flex items-center gap-3" data-testid="footer-logo-link">
                        <LogoMark light className="h-12 w-12" />
                        <span>
                            <span className="block font-display text-xl font-bold">SERENA CARE</span>
                            <span className="block text-[10px] uppercase tracking-[0.2em] text-white/60">{BUSINESS.tagline}</span>
                        </span>
                    </Link>
                    <p className="text-sm leading-relaxed text-white/70">{t.footer.about}</p>
                    <p className="font-sin text-sm text-brand-soft/80">හෙද රැකවරණයෙන් ඔබ්බට ගිය ආදරණීය සත්කාරයක්!</p>
                    <div className="flex gap-3">
                        <a href={SOCIAL.facebook} aria-label="Facebook" data-testid="footer-social-facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-green">
                            <FacebookIcon />
                        </a>
                        <a href={SOCIAL.tiktok} aria-label="TikTok" data-testid="footer-social-tiktok" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-green">
                            <TikTokIcon />
                        </a>
                        <a href={waLink(t.wa.general)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" data-testid="footer-social-whatsapp" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-wa">
                            <WhatsAppIcon className="h-4 w-4" />
                        </a>
                    </div>
                </div>

                <nav aria-label="Quick links">
                    <h3 className="mb-5 font-display text-lg font-semibold">{t.footer.quickLinks}</h3>
                    <ul className="space-y-2.5 text-sm text-white/70">
                        {quick.map((l) => (
                            <li key={l.k}>
                                <Link to={l.to} className="transition-colors hover:text-brand-soft" data-testid={`footer-link-${l.k}`}>{t.nav[l.k]}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <nav aria-label="Our services">
                    <h3 className="mb-5 font-display text-lg font-semibold">{t.footer.ourServices}</h3>
                    <ul className="space-y-2.5 text-sm text-white/70">
                        {serviceLinks.map((l) => (
                            <li key={l.to}>
                                <Link to={l.to} className="transition-colors hover:text-brand-soft" data-testid={`footer-service-${l.to.slice(1)}`}>
                                    {t.nav.home === "Home" ? l.label : serviceLabelsSi[l.label] || l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <h3 className="mb-5 font-display text-lg font-semibold">{t.footer.contactTitle}</h3>
                    <ul className="space-y-4 text-sm text-white/70">
                        <li className="flex gap-3">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-soft/70" />
                            <span>{BUSINESS.address.line1}, {BUSINESS.address.city}, {BUSINESS.address.postalCode}, {BUSINESS.address.country}</span>
                        </li>
                        <li>
                            <a href={PHONES.main.tel} className="flex items-center gap-3 font-semibold text-white transition-colors hover:text-brand-soft" data-testid="footer-call-main">
                                <Phone className="h-4 w-4 shrink-0 text-brand-soft/70" /> {PHONES.main.display} <span className="text-xs text-white/50">({t.common.mainLine})</span>
                            </a>
                        </li>
                        <li className="flex flex-col gap-1 pl-7">
                            <a href={PHONES.secondary.tel} className="transition-colors hover:text-white" data-testid="footer-call-secondary">{PHONES.secondary.display}</a>
                            <a href={PHONES.landline.tel} className="transition-colors hover:text-white" data-testid="footer-call-landline">{PHONES.landline.display}</a>
                        </li>
                        <li className="flex gap-3">
                            <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-soft/70" />
                            <a href={waLink(t.wa.general)} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white" data-testid="footer-whatsapp">WhatsApp · {PHONES.main.display}</a>
                        </li>
                        <li className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-soft/70">
                            <ShieldCheck className="h-4 w-4" /> {t.contact.availability}
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center text-xs text-white/50 sm:flex-row lg:px-8">
                    <p>© {year} {BUSINESS.fullName}. {t.footer.rights}</p>
                    <Link to="/privacy-policy" className="underline-offset-4 transition-colors hover:text-white" data-testid="footer-privacy-link">{t.privacy.title}</Link>
                </div>
                <p className="mx-auto max-w-4xl px-5 pb-8 text-center text-[11px] leading-relaxed text-white/40 lg:px-8">{t.footer.disclaimer}</p>
            </div>
        </footer>
    );
}
