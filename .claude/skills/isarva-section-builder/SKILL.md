---
name: isarva-section-builder
description: Fast, low-token workflow to build a new section or page on the ISARVA ERP site by cloning one existing component pattern and reusing globals.css utilities, lucide-react icons and AOS/framer-motion presets. Use when asked to add or redesign a section or page.
user-invocable: true
---

# ISARVA Section Builder

## 1. Pick ONE reference (don't read more than one or two)
| Need | Reference |
|---|---|
| Split hero | `src/components/crm/CrmHero.jsx` / `billsoft/BillsoftHero.jsx` |
| Feature/capability grid | `crm/CrmCapabilities.jsx`, `WhyChooseSection.jsx` |
| Module cards | `ProductsSection.jsx`, `crm/CrmModules.jsx` |
| Workflow/steps | `crm/CrmWorkflow.jsx` |
| FAQ accordion | `FaqSection.jsx`, `crm/CrmFaq.jsx` |
| Testimonials/marquee | `TestimonialsSection.jsx` |
| Stats / dark panel | `about/AboutForefrontStats.jsx` |
| CTA band | `about/AboutBottomCta.jsx` |
| Full page wrapper | `crm/CrmPageContent.jsx` + `src/app/crm/page.jsx` |
Read only the JSX skeleton you need (grep for `<section` and read that range).

## 2. Build rules
- Skeleton: `<section className="section-padding">` → `<div className="site-container">` → `.section-header` (`.section-eyebrow`, `<h2>`, `<p>`) → grid.
- Cards: `<h3>` + `<p>` with no typography classes; `text-left`; one `.card-shadow-*` matching the module color + soft matching border. Never `shadow-md/lg/xl`.
- Buttons: `.btn-brand-primary` / `.btn-brand-outline` / module `.btn-*`. Lead CTAs open `LeadModal` like the reference does.
- Hero split: `text-center items-center lg:text-left lg:items-start`; CTA row `justify-center lg:justify-start`.
- Grids: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3|4 gap-6`; nothing fixed-width that overflows 375px; no fixed heights on content cards.
- Icons: `lucide-react` named imports only.
- Motion: default to AOS attributes already used site-wide — `data-aos="fade-up"` (+ `data-aos-delay={i * 100}`), `zoom-in`, `fade-left/right`. Use framer-motion only where the page already uses it (`about/AboutHeroSlider.jsx`, `erp-features/ErpFeaturesGrid.jsx`).
- Flags: `<FlagIcon country="IN|SA" />`. Gradient titles: `renderTitleWithGradient()`.
- Copy that admins should edit belongs in `src/lib/content/*.js` (see `isarva-cms-data-sync`); otherwise keep it in the component as a const array.
- Add `'use client'` only if the component uses state/effects/handlers.

## 3. CSS policy
- Zero new CSS by default. Compose existing utilities + standard Tailwind tokens.
- No arbitrary values (`text-[..]`, `py-[..]`, `w-[..]px`, `bg-[#..]`) — use theme tokens (`brand-500`, `bg-crm`, `text-billsoft`, …).
- If a genuinely new reusable pattern is needed: add ONE class in `globals.css` next to its siblings (grep first to avoid duplicates) and say so in the summary.

## 4. Wire up
- New page: `src/app/<slug>/page.jsx` (server, metadata) → `<XxxPageContent />` in `src/components/<slug>/`. Then follow `isarva-seo-og-management` checklist.
- New section on existing page: import into that page's `*PageContent.jsx` in the right order.

## 5. Finish
- Run `isarva-design-lint` on changed files, fix hits.
- `npm run build` once at the end of the batch.
- Summary: files changed + which reference was cloned.
