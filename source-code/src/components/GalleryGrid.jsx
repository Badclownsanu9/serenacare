import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { galleryItems } from "@/data/gallery";
import { IMG } from "@/config/business";
import SmartImage from "@/components/SmartImage";

// Categorized masonry gallery with keyboard-accessible lightbox.
export default function GalleryGrid() {
    const { t, lang } = useLang();
    const [cat, setCat] = useState("all");
    const [open, setOpen] = useState(null);

    const cats = ["all", ...Object.keys(t.gallery.categories)];
    const shown = cat === "all" ? galleryItems : galleryItems.filter((g) => g.cat === cat);

    const step = useCallback(
        (dir) => setOpen((cur) => (cur === null ? cur : (cur + dir + shown.length) % shown.length)),
        [shown.length],
    );

    useEffect(() => {
        if (open === null) return;
        const onKey = (e) => {
            if (e.key === "Escape") setOpen(null);
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
        };
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open, step]);

    const current = open !== null ? shown[open] : null;

    return (
        <div>
            <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label={t.gallery.hero.title}>
                {cats.map((c) => (
                    <button
                        key={c}
                        role="tab"
                        aria-selected={cat === c}
                        onClick={() => { setCat(c); setOpen(null); }}
                        data-testid={`gallery-filter-${c}`}
                        className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-300 ${cat === c ? "bg-brand-green text-white shadow-card" : "border border-brand-line bg-white text-brand-grey hover:border-brand-green/40 hover:text-brand-green"}`}
                    >
                        {c === "all" ? t.gallery.all : t.gallery.categories[c]}
                    </button>
                ))}
            </div>

            <div className="columns-2 gap-4 md:columns-3 xl:columns-4 [column-fill:_balance]">
                {shown.map((g, i) => (
                    <motion.button
                        key={`${g.n}-${cat}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.5, delay: (i % 8) * 0.05 }}
                        onClick={() => setOpen(i)}
                        className="group relative mb-4 block w-full overflow-hidden rounded-3xl border border-brand-line bg-white shadow-card focus:outline-none"
                        data-testid={`gallery-item-${g.n}`}
                        aria-label={t.gallery.captions[`pic${g.n}`]}
                    >
                        <SmartImage
                            src={IMG(g.n)}
                            alt={t.gallery.captions[`pic${g.n}`]}
                            className="w-full [&>img]:hover:scale-110"
                            imgClassName={`transition-transform duration-700 group-hover:scale-110 ${g.n >= 11 && g.n <= 14 ? "aspect-[4/5]" : "aspect-[4/3]"}`}
                        />
                        <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-dark/85 via-brand-dark/30 to-transparent p-4 pt-10 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                            <span className="text-xs font-medium text-white">{t.gallery.captions[`pic${g.n}`]}</span>
                            <span className="mt-0.5 block text-[10px] uppercase tracking-widest text-brand-soft/80">{t.gallery.categories[g.cat]}</span>
                        </span>
                    </motion.button>
                ))}
            </div>

            <AnimatePresence>
                {current && (
                    <motion.div
                        className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-ink/90 p-4 backdrop-blur-md sm:p-10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpen(null)}
                        data-testid="gallery-lightbox"
                    >
                        <motion.figure
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            transition={{ type: "spring", damping: 26, stiffness: 240 }}
                            className="relative max-h-full w-full max-w-4xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <SmartImage src={IMG(current.n)} alt={t.gallery.captions[`pic${current.n}`]} className="max-h-[78vh] rounded-3xl" imgClassName="object-contain" eager />
                            <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-white/85">
                                <span>{t.gallery.captions[`pic${current.n}`]}</span>
                                <span className="text-xs text-white/50">{open + 1} / {shown.length}</span>
                            </figcaption>
                            <button onClick={() => setOpen(null)} aria-label={t.gallery.close} data-testid="lightbox-close-btn" className="absolute -top-2 right-0 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-dark shadow-lift transition-transform hover:scale-105 sm:-right-2 sm:top-0">
                                <X className="h-5 w-5" />
                            </button>
                            <button onClick={() => step(-1)} aria-label={t.gallery.prev} data-testid="lightbox-prev-btn" className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-dark shadow-lift transition hover:bg-white">
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            <button onClick={() => step(1)} aria-label={t.gallery.next} data-testid="lightbox-next-btn" className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-dark shadow-lift transition hover:bg-white">
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </motion.figure>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
