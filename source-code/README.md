# SERENA CARE — Website

**SERENA HOME NURSING CARE CENTER** · Gaswatta, Welimada Road, Bandarawela 90100, Sri Lanka
*Care Beyond Nursing*

A public information website built with React, Tailwind CSS, Framer Motion and Lenis. There's no backend and no database. Visitors contact the centre by phone or WhatsApp.

---

## 1. What's in the zip

| Folder | Purpose |
|---|---|
| `website-ready-to-upload/` | **Finished production site.** Upload the contents to your hosting. |
| `source-code/` | Editable source code. Use it to change content and rebuild. |

---

## 2. Quick deploy (no coding needed)

1. Open `website-ready-to-upload/`.
2. Upload **everything inside it** (including the hidden `.htaccess` file) to your hosting's `public_html` (cPanel) or web root.
3. Done. The `.htaccess` (Apache/cPanel) and `_redirects` (Netlify) files make page links such as `/services` work when a page is refreshed.

> Back up the current website before you replace it.

---

## 3. Development

Requirements: Node.js 18+ and Yarn.

```bash
cd source-code
yarn install
yarn start        # local preview at http://localhost:3000
yarn build        # production files are written to /build
```

Then upload the contents of `build/` as described in section 2.

---

## 4. Replacing the logo and photos

All photos are **temporary stock images** until the real ones are supplied.
To replace one, overwrite the file with your own photo and **keep the same file name**:

```
public/logo.png                 ← official logo (see note below)
public/images/pic1.webp         ← Homepage hero
public/images/pic2.webp         ← Centre exterior
public/images/pic3.webp         ← Reception
public/images/pic4.webp         ← Residential room
public/images/pic5.webp         ← Additional room
public/images/pic6.webp         ← Treatment room
public/images/pic7.webp         ← Nursing station
public/images/pic8.webp         ← Dining area
public/images/pic9.webp         ← Garden
public/images/pic10.webp        ← Recreation area
public/images/pic11.webp        ← Nursing Manager (Hemantha Dasanayake)
public/images/pic12.webp        ← Female Senior Medical Officer 01
public/images/pic13.webp        ← Female Senior Medical Officer 02
public/images/pic14.webp        ← Male Senior Medical Officer 03
public/images/pic15.webp        ← Nursing team
public/images/pic16.webp        ← Nursing assistant services
public/images/pic17.webp        ← Home nursing
public/images/pic18.webp        ← Hospital nursing
public/images/pic19.webp        ← Patient transportation
public/images/pic20.webp        ← Recreational activities
```

- Use WebP format if you can (JPG renamed to `.webp` won't work; convert it at squoosh.app).
- Recommended width: 1600 px for scenes and 900 px for portraits.
- If an image is missing, the site shows a clean green placeholder instead of a broken image.
- You can replace files directly in `website-ready-to-upload/images/` with no rebuild needed.

**Logo:** the header and footer currently use a temporary heart mark and the "SERENA CARE" text. When `logo.png` is supplied, a developer can swap it in at `src/components/Icons.jsx` → `LogoMark`. The browser tab icon is `public/favicon.svg`.

---

## 5. Changing phone numbers, WhatsApp, address, maps and social links

Everything is in **one file**: `src/config/business.js`

- `PHONES`: main, secondary and landline numbers (both the display text and the `tel:` link)
- `WHATSAPP_NUMBER`: international format with no `+`, e.g. `94762248863`
- `MAPS_EMBED` / `MAPS_DIRECTIONS`: Google Maps links (currently an address search; replace with the exact Google Business Profile embed link when available)
- `SOCIAL.facebook` / `SOCIAL.tiktok`: currently `#` placeholders. Paste the real page URLs.
- `SITE_URL`: your final domain (also update `public/robots.txt` and `public/sitemap.xml`)

---

## 6. Changing text and translations (English / Sinhala)

- English: `src/content/en.js`
- Sinhala: `src/content/si.js`

Both files have the same structure, so a change in one should be mirrored in the other.
Pre-filled WhatsApp messages are in the `wa:` section of each file.

Other editable data files:

- Services (all 10 categories): `src/data/services.js`
- Team and doctors: `src/data/team.js` (the three Senior Medical Officers use **placeholder names**; replace them with real details)
- Facilities: `src/data/facilities.js`
- FAQs (20): `src/data/faq.js`
- Gallery categories: `src/data/gallery.js`

---

## 7. SEO

- Each page sets its own title, description, canonical URL and Open Graph tags in `src/components/Seo.jsx` (text comes from the `seo` entries in the content files).
- Structured data (NursingHome / LocalBusiness) is on the homepage: `src/pages/HomePage.jsx`.
- `public/robots.txt` and `public/sitemap.xml` assume the domain `https://serenacare.lk`. Change this if your domain is different.
- After going live, add the site to **Google Search Console** and submit `/sitemap.xml`.
- Google Analytics is **not installed** (as requested). It can be added later in `public/index.html`.

---

## 8. Project structure

```
src/
  config/business.js      ← all contact details
  content/en.js, si.js    ← all text in both languages
  data/                   ← services, team, facilities, FAQ, gallery
  components/             ← Header, Footer, cards, gallery lightbox, FAQ, maps, CTA…
  pages/                  ← one file per page
public/
  images/pic1–20.webp     ← photos
  favicon.svg, robots.txt, sitemap.xml, .htaccess, _redirects
```

Pages: Home, About, Services, Residential Care, Home Nursing, Hospital Care, Our Professionals, Gallery, FAQ, Contact and Privacy Policy.
