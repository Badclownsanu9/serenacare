import { useState } from "react";
import { HeartPulse } from "lucide-react";

// Central image component: lazy-loads, keeps layout, falls back to a clean
// branded placeholder if the file is missing (never shows a broken image).
export default function SmartImage({ src, alt, className = "", imgClassName = "", eager = false, ...rest }) {
    const [status, setStatus] = useState("loading");

    if (status === "error") {
        return (
            <div
                className={`flex items-center justify-center bg-gradient-to-br from-brand-soft via-white to-brand-soft ${className}`}
                role="img"
                aria-label={alt}
                data-testid={`image-placeholder-${alt?.slice(0, 12).replace(/\s+/g, "-").toLowerCase() || "photo"}`}
            >
                <HeartPulse className="h-10 w-10 text-brand-green/40" strokeWidth={1.5} />
            </div>
        );
    }

    return (
        <div className={`overflow-hidden ${className}`}>
            <img
                src={src}
                alt={alt}
                loading={eager ? "eager" : "lazy"}
                decoding="async"
                fetchpriority={eager ? "high" : undefined}
                onError={() => setStatus("error")}
                className={`h-full w-full object-cover ${imgClassName}`}
                {...rest}
            />
        </div>
    );
}
