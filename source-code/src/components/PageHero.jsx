import { motion } from "framer-motion";
import { IMG } from "@/config/business";
import Breadcrumbs from "@/components/Breadcrumbs";

// Inner-page hero: full-bleed photo, dark overlay, masked title reveal.
export default function PageHero({ eyebrow, title, lede, img, crumbs, tall = false }) {
    return (
        <section className={`relative flex items-end overflow-hidden ${tall ? "min-h-[560px]" : "min-h-[500px]"} pb-16 pt-40`}>
            <motion.img
                src={IMG(img)}
                alt={title}
                fetchpriority="high"
                initial={{ scale: 1.12, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 via-brand-dark/55 to-brand-dark/25" aria-hidden="true" />
            <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 34 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-3xl space-y-5"
                >
                    {eyebrow && (
                        <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-soft ring-1 ring-white/20 backdrop-blur">
                            {eyebrow}
                        </span>
                    )}
                    <h1 className="font-display text-4xl font-semibold leading-[1.12] text-white sm:text-5xl lg:text-6xl">{title}</h1>
                    {lede && <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{lede}</p>}
                    {crumbs && (
                        <div className="pt-2">
                            <Breadcrumbs items={crumbs} />
                        </div>
                    )}
                </motion.div>
            </div>
        </section>
    );
}
