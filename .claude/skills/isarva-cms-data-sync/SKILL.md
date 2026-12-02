---
name: isarva-cms-data-sync
description: Map of ISARVA ERP content/CMS data (country content files, content-store, Neon DB tables, admin API) and a checklist for adding or updating products, industries, testimonials, FAQs or country content without breaking pages, /admin or the build. Use when editing site data rather than layout.
user-invocable: true
---

# ISARVA CMS Data Sync

## Data map (read by key/line range, never whole files)
- `src/lib/content/india.js` → `indiaContent`; `saudi.js` → `saudiContent` (~400 lines each).
  Top-level keys: `countryCode, countryName, meta, countries, hero, productsHeader, products, whyChoose, gstSection, industries, testimonials, faqs`.
  Locate a key: `grep -nE "^  [a-zA-Z]+:" src/lib/content/india.js`.
- `src/lib/content/index.js`: `getDefaultContentForCountry(cc)` (IN default, SA).
- `src/lib/content-store.js`: `getContent(cc)` (DB row else defaults; filters out product `id: 'industry-erp'`), `updateContent(data, cc)`, `getInquiries(cc)`, `addInquiry(obj)`.
- `src/lib/db.js` (Neon, `DATABASE_URL`): `site_content(id VARCHAR PK, data JSONB, updated_at)` rows `content_in` / `content_sa`; `inquiries(id, inquiry_id, name, email, phone, company, product, message, created_at)`.
- APIs: `/api/content` GET/POST (admin save), `/api/inquiries` GET/POST, `/api/contact` POST, `/api/product-categories` GET, `/api/upload` POST.
- Admin UI: `src/app/admin/page.js` (client) edits the same JSON shape.
- Routes are static folders (no `[slug]`/`generateStaticParams`); dedicated product pages (`/billsoft`, `/crm`, `/hrms`, `/restaurant-pos`) keep their own copy inside `src/components/<module>/`.

## Key rule: DB overrides defaults
If a `content_in`/`content_sa` row exists, editing `india.js`/`saudi.js` does NOT change the live site for that key. New keys/fields must be merged with defaults in `getContent` or saved via `/admin`, otherwise they appear `undefined`.

## Checklist — add/update a product
1. Copy an existing object in `products` (fields: `id, title, subtitle, color, themeClass, buttonText, buttonLink, iconName, image, description, features`).
2. `id` unique kebab-case; `iconName` must be a real `lucide-react` export used by the icon map in the consuming component (grep `iconName` in `src/components`).
3. `themeClass` must match an existing `.btn-<themeClass>` in `globals.css`.
4. `image` exists under `public/`; `buttonLink` route exists (`ls src/app/<slug>`).
5. Mirror in `saudi.js` (or deliberately omit) — keep same `id`.
6. If it needs its own page → `isarva-section-builder` + `isarva-seo-og-management` (sitemap entry).

## Checklist — industries / testimonials / FAQs / whyChoose
1. Match the sibling item shape exactly (grep the key, read ~20 lines).
2. Keep arrays the same length where the grid assumes it (check `grid-cols-*` in the consumer).
3. Update both country files when copy is country-neutral.

## Checklist — new field or new section key
1. Add to both country defaults.
2. Make the consumer tolerate absence: `content.newKey?.items ?? []`.
3. Add editing support in `src/app/admin/page.js` only if admins need it.
4. Ensure `getContent` merges defaults so existing DB rows don't hide the new key.

## Verify
- `node -e "import('./src/lib/content/index.js').then(m=>console.log(Object.keys(m.indiaContent)))"` (or grep keys) for shape sanity.
- `isarva-design-lint` on touched components, then `npm run build` once.
- Never print or commit `.env.local` / `DATABASE_URL`.
