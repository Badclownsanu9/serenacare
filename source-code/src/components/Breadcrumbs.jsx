import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

export default function Breadcrumbs({ items }) {
    const { t } = useLang();
    return (
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-white/70" data-testid="breadcrumbs">
            <Link to="/" className="transition-colors hover:text-white">{t.crumbs.home}</Link>
            {items.map((it, i) => (
                <span key={i} className="flex items-center gap-1.5">
                    <ChevronRight className="h-3 w-3 opacity-60" />
                    {it.to ? <Link to={it.to} className="transition-colors hover:text-white">{it.label}</Link> : <span className="text-white" aria-current="page">{it.label}</span>}
                </span>
            ))}
        </nav>
    );
}
