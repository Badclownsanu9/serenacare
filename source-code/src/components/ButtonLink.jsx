import { Link } from "react-router-dom";

const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 active:scale-[0.98]";

const variants = {
    primary: "bg-brand-green text-white shadow-card hover:bg-brand-dark hover:shadow-lift hover:-translate-y-0.5",
    dark: "bg-brand-dark text-white shadow-card hover:bg-brand-green hover:shadow-lift hover:-translate-y-0.5",
    outline: "border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-brand-dark",
    white: "bg-white text-brand-dark shadow-card hover:bg-brand-soft hover:shadow-lift hover:-translate-y-0.5",
    soft: "bg-brand-soft text-brand-dark hover:bg-brand-green hover:text-white",
    wa: "bg-brand-wa text-white shadow-card hover:bg-[#1fb559] hover:shadow-lift hover:-translate-y-0.5",
};

export default function ButtonLink({ href, variant = "primary", children, className = "", testId, onClick, external }) {
    const cls = `${base} ${variants[variant]} ${className}`;
    const isInternal = href.startsWith("/");
    if (isInternal && !external) {
        return (
            <Link to={href} className={cls} data-testid={testId} onClick={onClick}>
                {children}
            </Link>
        );
    }
    return (
        <a
            href={href}
            className={cls}
            data-testid={testId}
            onClick={onClick}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
            {children}
        </a>
    );
}
