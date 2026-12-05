# Ashoka Power Looms Website

Official responsive web application for **Ashoka Power Looms**, a power loom manufacturing company based in **Sivathapuram, Salem District, Tamil Nadu, India**.

Built with a cohesive navy-blue, metallic gold, and warm cream industrial design language, the application showcases the company identity, manufacturing capabilities, loom configurations, and direct customer contact channels.

---

## Website Features

- **Page 01 — Home (`/`)**: Full-bleed factory interior hero, transparent top header with official circular emblem, centered `Ashoka Power Looms` serif display typography, tagline, ornamental gold divider, and layered navy-and-gold bottom wave.
- **Page 02 — About Us (`/about-us`)**: Building hero banner with interactive `Home > About Us` breadcrumb, curved metallic gold transition, `Our Company` overview, four core value cards (`Quality First`, `Reliable Performance`, `Innovative Solutions`, `Customer Satisfaction`), and factory floor photograph.
- **Page 03 — Our Loom Models (`/loom-models`)**: Four vertically stacked industrial product rows (`01 – 1×2 Loom`, `02 – 1×4 Under Pick`, `03 – 2×2 Loom`, `04 – 4×4 Pick & Pick`) with standardized white studio photography, gold circular navigation arrows, dedicated product detail views (`/loom-models/:modelId`), and inline product enquiry form.
- **Page 04 — Our Manufacturing Focus (`/manufacturing-focus`)**: Centered hero heading, 2×3 grid of six key feature cards (`Quality Looms`, `Advanced Technology`, `Reliable Support`, `Fast Reed Systems`, `High Production Efficiency`, `Durable & Reliable`), wide manufacturing floor photograph, convex gold arch, and `Contact Us` call-to-action.
- **Page 05 — Contact Us (`/contact-us`)**: Building hero, `Get in Touch` section, direct WhatsApp/Phone (`63806 29867`) and GPay (`98650 88529`) contact cards, one-tap `WhatsApp` and `Call` action buttons, full Salem address with Tamil Nadu temple illustration, and live Google Maps directions link.
- **Global Reusable Footer**: Mounted once across all pages with factory CTA banner (`Let's Weave a Better Tomorrow Together`), `Contact Us` button, sweeping gold wave, company emblem & branding, direct WhatsApp / Call / Email contact icons, quick footer navigation (`Home | About | Machines | Contact`), copyright, and gold ornamental divider.
- **Responsive Navigation Drawer**: Accessible slide-over dark-navy menu with gold accents, keyboard (`Escape`) dismissal, and History API routing across all five pages.

---

## Technology Stack

- **React** (React 19)
- **Vite** (Vite 6)
- **CSS** (Dedicated per-page responsive stylesheets)
- **JavaScript** (ES Modules)
- **Lucide React** (UI icons)

---

## Installation & Development

### Prerequisites

- Node.js 18+ and npm

### Install Dependencies

```bash
npm install
```

### Start Local Development Server

```bash
npm run dev
```

The development server runs at `http://localhost:5173/`.

### Build for Production

```bash
npm run build
```

Production assets are output to `dist/`.

### Preview Production Build Locally

```bash
npm run preview
```

---

## Folder Structure

```text
ashoka-power-looms/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json
├── README.md
├── .gitignore
├── public/
│   └── images/
│       ├── ashoka-power-looms-full-logo.png
│       ├── ashoka-home-factory-bg-clean.png
│       ├── ashoka-about-hero-bg-clean.png
│       ├── ashoka-about-factory-clean.png
│       ├── ashoka-manufacturing-floor.png
│       ├── ashoka-contact-building.png
│       ├── ashoka-contact-temple-bg.png
│       └── looms/
│           ├── loom-1x2.png
│           ├── loom-1x4-under-pick.png
│           ├── loom-2x2.png
│           └── loom-4x4-pick-pick.png
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── routes/
    │   └── routes.js
    ├── data/
    │   └── loomModels.js
    ├── components/
    │   ├── Header.jsx
    │   ├── CompanyLogo.jsx
    │   ├── NavigationDrawer.jsx
    │   ├── GoldDivider.jsx
    │   ├── BottomWave.jsx
    │   └── Footer.jsx
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── AboutPage.jsx
    │   ├── LoomModels.jsx
    │   ├── ManufacturingFocus.jsx
    │   └── Contact.jsx
    └── styles/
        ├── global.css
        ├── home.css
        ├── about.css
        ├── loom-models.css
        ├── manufacturing-focus.css
        ├── contact.css
        └── footer.css
```

---

## Deployment (Vercel)

This repository is pre-configured for **Vercel** via `vercel.json` (including SPA client-side route rewrites so direct URLs like `/about-us` and `/contact-us` load cleanly on refresh):

1. Open [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import the GitHub repository `vijayaragavan7727/ashoka-power-looms`.
3. Confirm the detected settings:
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. **Environment Variables:** None required.
5. Click **Deploy**.
