---
name: isarva-erp-architecture
description: Exact global class names, typography hierarchy, color tokens, card/button/shadow utilities and CMS overview for the ISARVA ERP Next.js site. Use when you need the precise design-system vocabulary before writing or reviewing UI code.
user-invocable: true
---

# ISARVA ERP Architecture (condensed)

Full spec: `.agents/skills/isarva-erp-architecture/SKILL.md` (read a section only if this is not enough).

## Typography (`@layer base`, `src/app/globals.css:40`)
- `<h1>` hero — Space Grotesk 36→56px, 800, tight.
- `<h2>` section — Space Grotesk 28→40px, 800, tight.
- `<h3>` cards/features/testimonial names — Space Grotesk 18→22px, 700.
- `<h4>` footer/sidebar — Space Grotesk 15→16px, 700.
- `<p>` — Inter 15→16px, `#475569`.
- `.section-eyebrow` — Space Grotesk 12px, 800, uppercase, `#007a55`.
- Tags stay bare: `<h3 className="truncate">` ✅ — `<h3 className="text-lg font-bold text-slate-900">` ❌.
- Non-heading text may use standard sizes only (`text-xs` … `text-6xl`).

## Layout utilities
- `.site-container` — `max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10`.
- `.section-padding` — `py-16 sm:py-20`; `.section-padding-sm` — `pt-10 pb-14 lg:pt-14 lg:pb-20` (hero, bands).
- `.section-header` — centered intro block (eyebrow + h2 + p).

## Standard section
```jsx
<section className="section-padding bg-white">
  <div className="site-container">
    <div className="section-header">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((i) => (
        <div key={i.id} className="card-feature card-shadow-emerald text-left">
          <h3>{i.title}</h3><p>{i.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>
```

## Class inventory (exists in `globals.css`)
- Buttons: `.btn-brand-primary`, `.btn-brand-outline`, `.btn-brand-secondary`, `.btn-shimmer`, `.btn-pos`, `.btn-billsoft`, `.btn-hrms`, `.btn-crm`, `.btn-industry`.
- Cards: `.card-product`, `.card-feature`, `.card-ecosystem`, `.card-compliance-checklist`.
- Shadows: `.card-shadow-{emerald,blue,purple,orange,teal,indigo,rose}`, `.card-shadow-dark-emerald`, `.card-shadow-dark-teal`, `.card-shadow-faq-emerald`.
- Verify before using anything else: `grep -n "\.class-name" src/app/globals.css`.

## Shadow ↔ domain
emerald = core ERP/POS/compliance · blue = BillSoft · purple = HRMS · orange = CRM · teal = warehouse/ecosystem · indigo = finance/AI · rose = restaurant POS · dark-* = dark stat panels · faq-emerald = FAQ accordions (idle + open). Pair with a soft matching border (`border-emerald-200/80`). Shadows include the -4px hover lift.

## Color tokens (`tailwind.config.js`)
`brand-500 #007a55` · `brand-600 #006c4b` · `brand-700 #005a3e` · `brand-dark #092019` · `brand-light #ecfdf5` · `pos-primary #059669` · `billsoft-primary #2563eb` · `hrms-primary #7c3aed` · `crm-primary #ea580c`.

## Other rules
- Flags: `FlagIcon` (`src/components/FlagIcon.jsx`, props `country`/`code`), never emojis.
- Title gradients: `renderTitleWithGradient()` from `src/lib/render-title.js`.
- Alignment: hero centered <lg, left at lg+; section headers centered; cards/lists/accordions `text-left`.

## CMS overview
- Defaults: `src/lib/content/india.js` (`indiaContent`), `saudi.js` (`saudiContent`), keys: `meta, countries, hero, productsHeader, products, whyChoose, gstSection, industries, testimonials, faqs`.
- `src/lib/content-store.js`: `getContent(cc)`, `updateContent(data, cc)`, `getInquiries`, `addInquiry`.
- DB (`src/lib/db.js`, Neon): `site_content(id, data JSONB)` keyed `content_in` / `content_sa`; `inquiries(...)`.
- `/admin` edits via `GET/POST /api/content`. Details → `isarva-cms-data-sync`.
