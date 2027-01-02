import Reveal from "@/components/Reveal";

// Consistent editorial section heading: eyebrow, serif title, optional lede.
export default function SectionHeading({ eyebrow, title, lede, align = "center", dark = false, testId }) {
    const alignCls = align === "left" ? "items-start text-left" : "items-center text-center";
    return (
        <Reveal className={`flex flex-col ${alignCls} gap-4`}>
            {eyebrow && (
                <span className={`text-xs font-semibold uppercase tracking-[0.28em] ${dark ? "text-brand-soft/80" : "text-brand-green"}`}>
                    {eyebrow}
                </span>
            )}
            <h2 className={`font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${dark ? "text-white" : "text-brand-ink"}`}>
                {title}
            </h2>
            {lede && (
                <p className={`max-w-2xl text-base leading-relaxed sm:text-lg ${dark ? "text-white/75" : "text-brand-grey"} ${align === "left" ? "" : "mx-auto"}`}>
                    {lede}
                </p>
            )}
            <span className={`mt-1 block h-px w-16 bg-current ${dark ? "text-brand-soft/40" : "text-brand-green/40"}`} aria-hidden="true" data-testid={testId || "section-heading-rule"} />
        </Reveal>
    );
}
