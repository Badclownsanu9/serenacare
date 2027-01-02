import { useEffect } from "react";
import { SITE_URL } from "@/config/business";

const upsertMeta = (attr, key, content) => {
    if (!content) return;
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.setAttribute("content", content);
};

export default function Seo({ title, description, path = "/", image = "/favicon.svg", jsonLd, lang = "en" }) {
    useEffect(() => {
        document.title = title;
        document.documentElement.lang = lang;
        upsertMeta("name", "description", description);
        upsertMeta("property", "og:title", title);
        upsertMeta("property", "og:description", description);
        upsertMeta("property", "og:type", "website");
        upsertMeta("property", "og:url", `${SITE_URL}${path}`);
        upsertMeta("property", "og:image", `${SITE_URL}${image}`);
        upsertMeta("name", "twitter:card", "summary_large_image");
        upsertMeta("name", "twitter:title", title);
        upsertMeta("name", "twitter:description", description);

        let canonical = document.head.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement("link");
            canonical.setAttribute("rel", "canonical");
            document.head.appendChild(canonical);
        }
        canonical.setAttribute("href", `${SITE_URL}${path}`);

        const id = "ld-page-jsonld";
        document.getElementById(id)?.remove();
        if (jsonLd) {
            const script = document.createElement("script");
            script.id = id;
            script.type = "application/ld+json";
            script.textContent = JSON.stringify(jsonLd);
            document.head.appendChild(script);
        }
    }, [title, description, path, image, jsonLd, lang]);

    return null;
}
