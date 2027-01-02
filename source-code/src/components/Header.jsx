import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { PHONES, waLink, BUSINESS } from "@/config/business";
import { WhatsAppIcon, LogoMark } from "@/components/Icons";

const links = [
    { to: "/", key: "home" },
    { to: "/about", key: "about" },
    { to: "/services", key: "services" },
    { to: "/residential-care", key: "residential" },
    { to: "/home-nursing", key: "homeNursing" },
    { to: "/professionals", key: "professionals" },
    { to: "/gallery", key: "gallery" },
    { to: "/contact", key: "contact" },
];

const LangSwitcher = ({ light }) => {
    const { lang, setLang, t } = useLang();
    return (
        <div
            className={`flex items-center rounded-full border px-1 py-1 text-xs font-semibold ${light ? "border-white/30 text-white" : "border-brand-line bg-white text-brand-ink"}`}
            role="group"
            aria-label="Language"
        >
            {["en", "si"].map((l) => (
                <button
                    key={l}
                    onClick={() => setLang(l)}
                    data-testid={`lang-switch-${l}`}
                    aria-pressed={lang === l}
                    className={`rounded-full px-3 py-1.5 transition-colors ${l === "si" ? "font-sin" : ""} ${lang === l ? "bg-brand-green text-white" : light ? "hover:bg-white/10" : "hover:bg-brand-soft"}`}
                >
                    {l === "en" ? "EN" : "සිං"}
                </button>
            ))}
        </div>
    );
};

export default function Header() {
    const { t } = useLang();
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const loc = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => setOpen(false), [loc.pathname]);
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => (document.body.style.overflow = "");
    }, [open]);

    const light = !scrolled;

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-white/95 shadow-card backdrop-blur-xl" : "bg-gradient-to-b from-black/45 to-transparent"}`}
                data-testid="site-header"
            >
                <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
                    <Link to="/" className="flex items-center gap-3" data-testid="header-logo-link" aria-label="Serena Care — Home">
                        <LogoMark light={light} className="h-11 w-11 shrink-0" />
                        <span className="leading-tight">
                            <span className={`block whitespace-nowrap font-display text-lg font-bold tracking-wide ${light ? "text-white" : "text-brand-dark"}`}>SERENA CARE</span>
                            <span className={`hidden whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.18em] sm:block ${light ? "text-white/75" : "text-brand-grey"}`}>{t.nav.home === "Home" ? "Nursing Care Centre" : "හෙද රැකවරණ මධ්‍යස්ථානය"}</span>
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
                        {links.map((l) => (
                            <NavLink
                                key={l.key}
                                to={l.to}
                                end={l.to === "/"}
                                data-testid={`nav-${l.key}`}
                                className={({ isActive }) =>
                                    `relative whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors ${light ? "text-white/90 hover:text-white" : "text-brand-ink/80 hover:text-brand-green"} ${isActive ? "!text-brand-green" : ""}`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {t.nav[l.key]}
                                        {isActive && (
                                            <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand-green" />
                                        )}
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2.5">
                        <LangSwitcher light={light} />
                        <a
                            href={PHONES.main.tel}
                            data-testid="header-call-btn"
                            aria-label={`${t.common.callNow} ${PHONES.main.display}`}
                            className={`hidden items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift md:flex ${light ? "bg-white text-brand-dark" : "bg-brand-green text-white"}`}
                        >
                            <Phone className="h-4 w-4" /> <span className="xl:hidden 2xl:inline">{PHONES.main.display}</span>
                        </a>
                        <a
                            href={waLink(t.wa.general)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="WhatsApp"
                            data-testid="header-whatsapp-btn"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-wa text-white shadow-card transition-transform hover:scale-105"
                        >
                            <WhatsAppIcon />
                        </a>
                        <button
                            onClick={() => setOpen(true)}
                            aria-label="Open menu"
                            data-testid="mobile-menu-btn"
                            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors xl:hidden ${light ? "bg-white/15 text-white" : "bg-brand-soft text-brand-dark"}`}
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </header>

            <AnimatePresence>
                {open && (
                    <motion.div className="fixed inset-0 z-[60] xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} data-testid="mobile-drawer">
                        <div className="absolute inset-0 bg-brand-ink/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
                        <motion.aside
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 28, stiffness: 260 }}
                            className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-brand-dark text-white"
                        >
                            <div className="flex items-center justify-between border-b border-white/10 p-5">
                                <div className="flex items-center gap-3">
                                    <LogoMark light className="h-10 w-10" />
                                    <span className="font-display text-lg font-bold">{BUSINESS.name}</span>
                                </div>
                                <button onClick={() => setOpen(false)} aria-label="Close menu" data-testid="drawer-close-btn" className="rounded-full bg-white/10 p-2.5">
                                    <X className="h-5 w-5" />
                                </button>
                            </div>
                            <nav className="flex-1 overflow-y-auto p-5" aria-label="Mobile">
                                {[...links, { to: "/faq", key: "faq" }].map((l, i) => (
                                    <motion.div key={l.key} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.04 }}>
                                        <NavLink
                                            to={l.to}
                                            end={l.to === "/"}
                                            data-testid={`drawer-nav-${l.key}`}
                                            className={({ isActive }) =>
                                                `block border-b border-white/5 py-3.5 font-display text-xl ${isActive ? "text-brand-green" : "text-white/90"}`
                                            }
                                            style={{}}
                                        >
                                            {t.nav[l.key]}
                                        </NavLink>
                                    </motion.div>
                                ))}
                            </nav>
                            <div className="space-y-3 border-t border-white/10 p-5">
                                <div className="flex justify-center"><LangSwitcher light /></div>
                                <a href={PHONES.main.tel} data-testid="drawer-call-btn" className="flex items-center justify-center gap-2 rounded-full bg-brand-green py-3 text-sm font-semibold">
                                    <Phone className="h-4 w-4" /> {t.common.callNow} · {PHONES.main.display}
                                </a>
                                <a href={waLink(t.wa.general)} target="_blank" rel="noopener noreferrer" data-testid="drawer-whatsapp-btn" className="flex items-center justify-center gap-2 rounded-full bg-brand-wa py-3 text-sm font-semibold">
                                    <WhatsAppIcon /> {t.common.whatsappUs}
                                </a>
                            </div>
                        </motion.aside>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
