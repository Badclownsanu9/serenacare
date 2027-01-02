import { Phone } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { PHONES, waLink } from "@/config/business";
import { WhatsAppIcon } from "@/components/Icons";

// Floating WhatsApp (desktop) + sticky call/WhatsApp bar (mobile).
export default function FloatingActions() {
    const { t } = useLang();
    return (
        <>
            <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 sm:flex" data-testid="floating-actions">
                <a
                    href={PHONES.main.tel}
                    aria-label={`${t.common.callNow} ${PHONES.main.display}`}
                    data-testid="floating-call-btn"
                    className="group flex h-14 w-14 items-center justify-center rounded-full bg-brand-dark text-white shadow-lift transition-all duration-300 hover:-translate-y-1 hover:bg-brand-green"
                >
                    <Phone className="h-6 w-6 transition-transform group-hover:rotate-12" />
                </a>
                <a
                    href={waLink(t.wa.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Serena Care"
                    data-testid="floating-whatsapp-btn"
                    className="group flex h-14 w-14 items-center justify-center rounded-full bg-brand-wa text-white shadow-lift transition-all duration-300 hover:-translate-y-1 hover:bg-[#1fb559]"
                >
                    <WhatsAppIcon className="h-7 w-7 transition-transform group-hover:scale-110" />
                </a>
            </div>

            <div
                className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-brand-line bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(23,76,53,0.12)] backdrop-blur-md sm:hidden"
                data-testid="mobile-sticky-contact-bar"
            >
                <a href={PHONES.main.tel} data-testid="mobile-sticky-call-btn" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-dark py-3 text-xs font-semibold text-white">
                    <Phone className="h-4 w-4" /> {t.common.callNow}
                </a>
                <a href={waLink(t.wa.general)} target="_blank" rel="noopener noreferrer" data-testid="mobile-sticky-whatsapp-btn" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-wa py-3 text-xs font-semibold text-white">
                    <WhatsAppIcon /> {t.common.whatsappUs}
                </a>
            </div>
        </>
    );
}
