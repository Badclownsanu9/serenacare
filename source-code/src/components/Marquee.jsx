import { useLang } from "@/context/LanguageContext";

// Slow editorial ribbon of the brand ethos — one DOM copy per loop half.
export default function Marquee() {
    const { t } = useLang();
    const items = t.marquee;
    const half = (ariaHidden) => (
        <div className="flex shrink-0 items-center" aria-hidden={ariaHidden || undefined}>
            {items.map((item, i) => (
                <span key={i} className="flex items-center">
                    <span className={`whitespace-nowrap px-8 text-sm uppercase tracking-[0.3em] text-brand-soft/90 ${i % 2 === 1 ? "font-sin normal-case tracking-[0.15em]" : "font-display"}`}>
                        {item}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-green" aria-hidden="true" />
                </span>
            ))}
        </div>
    );
    return (
        <div className="sc-marquee overflow-hidden border-y border-brand-dark/60 bg-brand-dark py-4" data-testid="marquee-ribbon">
            <div className="sc-marquee-track">
                {half(false)}
                {half(true)}
            </div>
        </div>
    );
}
