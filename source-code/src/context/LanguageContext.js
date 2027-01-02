import { createContext, useContext, useEffect, useState } from "react";
import { en } from "@/content/en";
import { si } from "@/content/si";

const LangCtx = createContext(null);
const STORE_KEY = "serena-lang";

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState(() => {
        try {
            return localStorage.getItem(STORE_KEY) === "si" ? "si" : "en";
        } catch {
            return "en";
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(STORE_KEY, lang);
        } catch {
            /* private mode */
        }
        const root = document.documentElement;
        root.lang = lang === "si" ? "si" : "en";
        root.classList.toggle("lang-si", lang === "si");
    }, [lang]);

    const t = lang === "si" ? si : en;

    return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
