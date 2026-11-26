# Loom & Form — Minimalist Online Clothing Store

A crisp, white-toned editorial e-commerce storefront built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**—designed as a deployment-ready portfolio showcase for modern retail and apparel brands.

## Features
- **White Minimalist Design System:** Crisp `#FFFFFF` canvas, `#F8F8F7` garment cards, `#E5E5E3` hairline borders, `Cormorant Garamond` editorial headings, and `Plus Jakarta Sans` UI typography.
- **Interactive Catalog:** Category tabs, tag & size filters, price sorting, live keyword search, color swatch previews, quick size selectors, and empty-state reset.
- **Quick View & Size Guide:** Accessible modal with full fabric details, care instructions, and an interactive garment measurement table.
- **Slide-Over Shopping Bag:** Live item count, free-shipping progress bar, promo code support (`WELCOME10`, `LOOM15`), simulated express checkout with validation, and `localStorage` persistence.
- **Editorial Sections:** Craft & materiality story, clickable 6-look gallery, verified wearer reviews, tabbed Sizing Help & Wholesale inquiry forms, click-to-copy showroom address, and newsletter signup.
- **Single-File Rebranding:** All store info, products, lookbook entries, reviews, and FAQs live in `src/data/storeData.ts`.

## Local Setup

```bash
npm install
npm run dev
```

To typecheck and create a production build:

```bash
npm run typecheck
npm run build
npm run preview
```

## 1-Click Deployment

- **Netlify:** Pre-configured via `netlify.toml` (`npm run build` -> `dist/`). Connect the repository in Netlify or run `netlify deploy --prod`.
- **Vercel:** Pre-configured via `vercel.json`. Import the repository in Vercel and deploy with zero additional configuration.
