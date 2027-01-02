// ============================================================
// SERENA CARE — central business configuration.
// Change phone numbers, address, maps and social links HERE only.
// ============================================================

// Production domain — update robots.txt + sitemap.xml alongside.
export const SITE_URL = "https://serenacare.lk";

export const BUSINESS = {
    name: "SERENA CARE",
    fullName: "SERENA HOME NURSING CARE CENTER",
    tagline: "Professional Nursing & Patient Care Centre",
    address: {
        line1: "Gaswatta, Welimada Road",
        city: "Bandarawela",
        postalCode: "90100",
        country: "Sri Lanka",
    },
};

export const PHONES = {
    main: { display: "076 224 8863", tel: "tel:+94762248863" },
    secondary: { display: "071 425 0600", tel: "tel:+94714250600" },
    landline: { display: "057 223 3273", tel: "tel:+94572233273" },
};

export const WHATSAPP_NUMBER = "94762248863";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const waLink = (message) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const MAPS_EMBED =
    "https://maps.google.com/maps?q=Gaswatta%2C%20Welimada%20Road%2C%20Bandarawela%2C%2090100%2C%20Sri%20Lanka&z=14&output=embed";

export const MAPS_DIRECTIONS =
    "https://www.google.com/maps/dir/?api=1&destination=Gaswatta%2C%20Welimada%20Road%2C%20Bandarawela%2C%2090100%2C%20Sri%20Lanka";

// Placeholder URLs until the official links are supplied.
export const SOCIAL = {
    facebook: "#",
    tiktok: "#",
};

// Centralized image registry — replace files in /public/images keeping names.
export const IMG = (n) => `/images/pic${n}.webp`;
