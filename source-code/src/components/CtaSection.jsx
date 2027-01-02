import { Phone } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { PHONES, waLink } from "@/config/business";
import { WhatsAppIcon } from "@/components/Icons";
import Reveal from "@/components/Reveal";

// Final call-to-action band used across pages.
export default function CtaSection({ title, desc, waMsg, callLabel, waLabel, testId = "cta-section", children }) {
    const { t } = useLang();
    return (
        <section className="px-5 pb-24 pt-8 lg:px-8">
            <Reveal>
                <div className="relative mx-auto max-w-6xl overflow-hidden rounded-4xl bg-brand-dark px-6 py-16 text-center sm:px-12 lg:py-20" data-testid={testId}>
                    <div className="sc-grain absolute inset-0" aria-hidden="true" />
                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-green/30 blur-3xl" aria-hidden="true" />
                    <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brand-green/20 blur-3xl" aria-hidden="true" />
                    <div className="relative space-y-5">
                        {children}
                        <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>
                        {desc && <p className="mx-auto max-w-xl text-white/75">{desc}</p>}
                        <div className="flex flex-col items-center justify-center gap-3 pt-4 sm:flex-row">
                            <a
                                href={PHONES.main.tel}
                                data-testid={`${testId}-call-btn`}
                                className="inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-semibold text-brand-dark shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-soft"
                            >
                                <Phone className="h-4 w-4" /> {callLabel || t.common.callNow} · {PHONES.main.display}
                            </a>
                            <a
                                href={waLink(waMsg || t.wa.general)}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid={`${testId}-whatsapp-btn`}
                                className="inline-flex items-center gap-2.5 rounded-full bg-brand-wa px-8 py-4 text-sm font-semibold text-white shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1fb559]"
                            >
                                <WhatsAppIcon /> {waLabel || t.common.whatsappUs}
                            </a>
                        </div>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}
