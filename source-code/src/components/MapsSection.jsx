import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { BUSINESS, MAPS_DIRECTIONS, MAPS_EMBED, PHONES } from "@/config/business";
import Reveal from "@/components/Reveal";

// Google Maps (address-search embed — no fabricated coordinates) + contact card.
export default function MapsSection({ title, body }) {
    const { t } = useLang();
    return (
        <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-5">
                <Reveal className="lg:col-span-3">
                    <div className="h-[380px] overflow-hidden rounded-4xl border border-brand-line shadow-card lg:h-[460px]">
                        <iframe
                            title="Serena Care location — Google Maps"
                            src={MAPS_EMBED}
                            className="h-full w-full border-0"
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="no-referrer-when-downgrade"
                            data-testid="google-maps-embed"
                        />
                    </div>
                </Reveal>
                <Reveal delay={0.12} className="lg:col-span-2">
                    <div className="flex h-full flex-col gap-6 rounded-4xl border border-brand-line bg-white p-8 shadow-card sm:p-10" data-testid="maps-contact-card">
                        <div className="flex items-start gap-4">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand-green"><MapPin className="h-6 w-6" /></span>
                            <div>
                                <h3 className="mb-1 font-display text-xl font-semibold text-brand-ink">{title}</h3>
                                <p className="text-sm leading-relaxed text-brand-grey">{body}</p>
                                <p className="mt-2 text-sm font-medium text-brand-ink">
                                    {BUSINESS.address.line1}, {BUSINESS.address.city}, {BUSINESS.address.postalCode}, {BUSINESS.address.country}
                                </p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {[
                                { label: t.common.mainLine, phone: PHONES.main, testId: "maps-call-main", primary: true },
                                { label: t.common.secondaryLine, phone: PHONES.secondary, testId: "maps-call-secondary" },
                                { label: t.common.landlineLine, phone: PHONES.landline, testId: "maps-call-landline" },
                            ].map(({ label, phone, testId, primary }) => (
                                <a key={testId} href={phone.tel} data-testid={testId} className="flex items-center justify-between rounded-2xl border border-brand-line px-5 py-3.5 transition-colors hover:border-brand-green/40 hover:bg-brand-soft/50">
                                    <span className="text-xs font-medium uppercase tracking-wider text-brand-grey">{label}</span>
                                    <span className={`flex items-center gap-2 text-sm font-semibold ${primary ? "text-brand-green" : "text-brand-ink"}`}>
                                        <Phone className="h-4 w-4" /> {phone.display}
                                    </span>
                                </a>
                            ))}
                        </div>
                        <div className="mt-auto space-y-4">
                            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-brand-grey">
                                <Clock className="h-4 w-4 text-brand-green" /> {t.common.contact24}
                            </p>
                            <a
                                href={MAPS_DIRECTIONS}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="get-directions-btn"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-green px-7 py-3.5 text-sm font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lift"
                            >
                                <Navigation className="h-4 w-4" /> {t.common.getDirections}
                            </a>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
