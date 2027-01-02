/** @type {import('tailwindcss').Config} */
module.exports = {
    blocklist: ["overline"],
    darkMode: ["class"],
    content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
    theme: {
        extend: {
            colors: {
                brand: {
                    green: "#2E7D32",
                    dark: "#174C35",
                    deep: "#0F3B29",
                    soft: "#EAF4EC",
                    offwhite: "#F8FAF7",
                    grey: "#667085",
                    ink: "#202923",
                    line: "#E5EAE5",
                    wa: "#25D366",
                },
            },
            fontFamily: {
                display: ['"Playfair Display"', '"Noto Sans Sinhala"', "Georgia", "serif"],
                sans: ['"Poppins"', '"Noto Sans Sinhala"', "system-ui", "sans-serif"],
                sin: ['"Noto Sans Sinhala"', '"Poppins"', "sans-serif"],
            },
            borderRadius: {
                "2xl": "1.25rem",
                "3xl": "1.75rem",
                "4xl": "2.25rem",
            },
            boxShadow: {
                card: "0 12px 32px rgba(23,76,53,0.06)",
                lift: "0 24px 48px rgba(23,76,53,0.14)",
            },
            keyframes: {
                "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
                "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
            },
            animation: {
                "accordion-down": "accordion-down 0.25s ease-out",
                "accordion-up": "accordion-up 0.25s ease-out",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
};
