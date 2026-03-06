# Store Digital - Agent Guide

## Architecture

Entry point `App.tsx` composes a vertical page layout inside `<div className="store-digital">`:
Header -> Hero -> Products -> Features -> Pricing -> FAQ -> Footer.

- **Header.tsx** — Navigation bar with brand icon, mobile menu toggle (`digitalMenuOpen` via `useVar`), nav links, and login/CTA buttons.
- **Hero.tsx** — Stateless hero section with headline, subtitle, CTA buttons, stat counters (downloads/rating/products), and floating decorative cards.
- **Products.tsx** — Digital product catalog with filter tabs. `digitalProductFilter` persisted via `useVar`. Inline `ProductCard` writes `selectedDigitalProduct` on click. Each product has a `type` field (Template/Course/Tool/Asset) used for tab filtering, plus a `color` hex for icon glow styling.
- **Features.tsx** — Stateless grid of value-proposition cards (icon + title + description). Data passed via `features` prop with defaults.
- **Pricing.tsx** — Three-tier pricing cards (Starter/Pro/Lifetime). `selectedPricingPlan` tracked via `useVar`. Supports `highlighted` flag for recommended plan badge.
- **FAQ.tsx** — Accordion component. `faqOpenIndex` (number or null) managed via `useVar` for open/close toggle.
- **Footer.tsx** — Stateless multi-column footer with brand, link groups, and legal links.

Shared state keys: `digitalMenuOpen`, `digitalProductFilter`, `selectedDigitalProduct`, `selectedPricingPlan`, `faqOpenIndex`.

## Styling

- One `.css` file per component (e.g., `Products.css`, `Pricing.css`) plus `App.css` for layout/globals.
- Plain class names with component-scoped prefixes: `.digital-product-card`, `.digital-hero`, `.pricing-card`.
- Product accent colors applied via inline `style` attributes using each product's `color` hex value.
- Hero uses a `.hero-glow` div for background gradient effects.

## Extension Points

- Add new product types by extending the `defaultProducts` array — filter tabs auto-generate from unique `type` values.
- Connect `selectedDigitalProduct` state to a detail modal or checkout flow.
- Add billing toggle (monthly/annual) to Pricing by introducing a `useVar<boolean>` and adjusting displayed prices.
