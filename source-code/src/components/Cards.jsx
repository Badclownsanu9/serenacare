import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    Activity, ArrowRight, Award, Baby, Bandage, BedDouble, Check, ClipboardList, ClipboardPlus, Flower2,
    GraduationCap, HandHeart, HeartHandshake, HeartPulse, Home, Hospital, HousePlus, LifeBuoy, Phone,
    ShieldCheck, Sparkles, Stethoscope, Sunrise, Users, UtensilsCrossed, Wifi,
} from "lucide-react";

const iconMap = {
    Activity, Award, Baby, Bandage, BedDouble, Check, ClipboardList, ClipboardPlus, Flower2,
    GraduationCap, HandHeart, HeartHandshake, HeartPulse, Home, Hospital, HousePlus, LifeBuoy, Phone,
    ShieldCheck, Sparkles, Stethoscope, Sunrise, Users, UtensilsCrossed, Wifi,
};

export const Icon = ({ name, className = "h-5 w-5" }) => {
    const Cmp = iconMap[name] || HeartPulse;
    return <Cmp className={className} strokeWidth={1.8} />;
};

export function ServiceCard({ item, lang, index }) {
    const c = item[lang];
    return (
        <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
            data-testid={`service-card-${item.id}`}
        >
            <div className="relative h-44 overflow-hidden">
                <SmartImg n={item.image} alt={c.title} className="h-full w-full" imgClassName="transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/95 text-brand-green shadow-card backdrop-blur">
                    <Icon name={item.icon} />
                </span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-6">
                <h3 className="font-display text-xl font-semibold text-brand-ink">{c.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-brand-grey">{c.short}</p>
                <Link to="/services" className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green transition-all hover:gap-2.5" data-testid={`service-learn-more-${item.id}`}>
                    Learn More <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        </motion.div>
    );
}

// Local import to avoid circulars: tiny inline image
import SmartImg from "@/components/SmartImage";

export function StatCard({ icon, value, label, sub, index = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="flex h-full flex-col gap-3 rounded-3xl border border-brand-line bg-white p-7 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/30"
            data-testid={`stat-card-${index}`}
        >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-green">
                <Icon name={icon} className="h-6 w-6" />
            </span>
            <span className="font-display text-4xl font-bold text-brand-dark">{value}</span>
            <span className="text-sm font-semibold leading-snug text-brand-ink">{label}</span>
            {sub && <span className="text-xs text-brand-grey">{sub}</span>}
        </motion.div>
    );
}

export function CheckList({ items, light = false, className = "" }) {
    return (
        <ul className={`grid gap-3 sm:grid-cols-2 ${className}`}>
            {items.map((it, i) => (
                <li key={i} className={`flex items-start gap-2.5 text-sm ${light ? "text-white/85" : "text-brand-ink/85"}`}>
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${light ? "bg-brand-green text-white" : "bg-brand-soft text-brand-green"}`}>
                        <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {it}
                </li>
            ))}
        </ul>
    );
}

export function FacilityCard({ icon, title, desc, index = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            className="group flex h-full items-start gap-4 rounded-3xl border border-brand-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/30 hover:shadow-lift"
            data-testid={`facility-card-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 24)}`}
        >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand-green transition-colors duration-300 group-hover:bg-brand-green group-hover:text-white">
                <Icon name={icon} className="h-6 w-6" />
            </span>
            <span>
                <h3 className="mb-1 font-semibold leading-snug text-brand-ink">{title}</h3>
                <p className="text-sm leading-relaxed text-brand-grey">{desc}</p>
            </span>
        </motion.div>
    );
}

export function ProfileCard({ img, name, role, children, dark = false }) {
    return (
        <div className={`flex h-full flex-col overflow-hidden rounded-4xl shadow-card sm:flex-row ${dark ? "bg-white/5 ring-1 ring-white/10 backdrop-blur" : "bg-white border border-brand-line"}`} data-testid={`profile-card-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30)}`}>
            <div className="sm:w-2/5 shrink-0">
                <SmartImg n={img} alt={name} className="h-72 w-full sm:h-full" eager={false} />
            </div>
            <div className={`flex flex-1 flex-col justify-center gap-3 p-8 ${dark ? "text-white" : ""}`}>
                <h3 className={`font-display text-2xl font-semibold ${dark ? "text-white" : "text-brand-ink"}`}>{name}</h3>
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-green">{role}</span>
                <div className={dark ? "text-white/75" : "text-brand-grey"}>{children}</div>
            </div>
        </div>
    );
}

export function PackageCard({ index, title, desc, cta }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="relative flex h-full flex-col gap-3 overflow-hidden rounded-3xl border border-brand-line bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            data-testid={`package-card-${index}`}
        >
            <span className="font-display text-5xl font-bold text-brand-soft" aria-hidden="true">0{index + 1}</span>
            <h3 className="font-display text-xl font-semibold text-brand-ink">{title}</h3>
            <p className="flex-1 text-sm leading-relaxed text-brand-grey">{desc}</p>
            <a href={cta.href} target={cta.external ? "_blank" : undefined} rel={cta.external ? "noopener noreferrer" : undefined} data-testid={`package-cta-${index}`} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green transition-all hover:gap-3">
                {cta.label} <ArrowRight className="h-4 w-4" />
            </a>
        </motion.div>
    );
}
