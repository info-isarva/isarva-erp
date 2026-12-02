---
name: isarva-seo-og-management
description: SOP for page metadata, Open Graph/Twitter cards, canonical URLs, OG images and sitemap entries on the ISARVA ERP Next.js site. Use when adding a page, changing titles/descriptions, or fixing social share previews.
user-invocable: true
---

# ISARVA SEO & OG Management (condensed)

## How this repo does it
- No central `seo.js` helper here (that lives in the separate isarvait.com repo). Each `src/app/<route>/page.jsx` exports a full inline `metadata` object.
- `metadataBase` is set in `src/app/layout.js:18` from `NEXT_PUBLIC_SITE_URL || 'https://www.isarvaerp.com'` → relative image paths are fine.
- Reference pattern: copy the `metadata` block from `src/app/crm/page.jsx` (or `src/app/page.js`) and edit values.

## Required metadata shape
- `title`: `'Page Title – Subtitle | ISARVA ERP'` (≤ 60 chars ideal).
- `description`: 150–160 chars; reuse identical text in `openGraph` and `twitter`.
- `keywords`, `alternates.canonical`: `https://www.isarvaerp.com/<slug>`.
- `openGraph`: `title, description, url, siteName: 'ISARVA ERP', locale ('en_IN' / 'ar_SA' for `/sa`), type: 'website', images[{ url, secureUrl, width: 1200, height: 630, alt, type }]`.
- `twitter`: `card: 'summary_large_image', title, description, images: [url]`.

## OG images
- 1200×630 (1.91:1). Fallback `/isarva-og.jpg`.
- Module images: BillSoft `/images/billsoft/dashboard.png` · POS `/images/pos/feature-floor-tables.png` · HRMS `/images/hrms/HRMS-dashboard-v3.png` · CRM `/images/crm/CRM-dashboard-v3.png` · ERP features `/images/erp-features/erp-dashboard-hero.jpg` · Why us `/images/why-us/hero-core-hub.jpg`.
- Paths with spaces/special chars: wrap as `encodeURI(decodeURI(raw))` so scrapers (WhatsApp, LinkedIn, X, Facebook) don't fail. Prefer renaming files to kebab-case instead.
- Confirm the file exists: `ls public/<path>`.

## "use client" rule
- A file starting with `"use client"` / `'use client'` must NOT export `metadata` or `generateMetadata`.
- Pattern: server `page.jsx` exports `metadata` and renders `<XxxPageContent />` from `src/components/<area>/` (the client component). Alternative: sibling `layout.js` exports metadata.
- Quick check:
  ```bash
  grep -rlE "^['\"]use client" src/app | xargs -r grep -ln "export (const metadata|async function generateMetadata|function generateMetadata)"
  ```
  (Output must be empty.)

## New route checklist
1. `page.jsx` with full metadata (above).
2. Add `{ path, changeFrequency, priority }` to `routes` in `src/app/sitemap.js`.
3. Check `src/app/robots.js` doesn't block it.
4. Internal links from Navbar/Footer if public.
5. `npm run build` once — all routes compile with 0 errors; spot-check `<head>` of the built page only if a share preview is in question.
