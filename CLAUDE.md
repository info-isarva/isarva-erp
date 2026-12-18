# ISARVA ERP — Project Rules (Next.js 14 App Router + Tailwind 3.4)

This file overrides the global WordPress/LocalWP defaults. None of the WP rules (blocks, patterns, `wp` CLI, LocalWP) apply here.

## Execution
- Work inline. No subagents for normal tasks (only if explicitly asked).
- Read targeted line ranges / grep. Never full-read `src/app/globals.css` (~2.6k lines) or `src/lib/content/*.js`; skip `node_modules`, `.next`.
- Edit files in place. Never create scratch/temp files. Never use browser inspect while coding.
- Shared layout: `src/components/` (Navbar, Footer, LeadModal, FlagIcon, ScrollReveal); per-page folders (`billsoft/`, `crm/`, `hrms/`, `pos/`, `about/`, …).
- Content/CMS: `src/lib/content/{india,saudi}.js` → `src/lib/content-store.js` → Neon (`src/lib/db.js`), edited via `/admin`.

## Verification
1. Static design lint on changed files (skill `isarva-design-lint`).
2. `npm run lint` — only if an ESLint config exists (none yet; it would start an interactive setup, so skip).
3. `npm run build` once at the end of a feature/batch, not after every small edit.

## Mandatory Design Rules
- Fonts: `Cabinet Grotesk` headings, `Satoshi` body (self-hosted from `src/app/fonts/` via `next/font/local` in `layout.js`; the CSS variables keep their old names `--font-space-grotesk` = headings, `--font-inter` = body) — inherited from `@layer base` in `globals.css`. Never set fonts per element.
- On `<h1>`–`<h6>` and `<p>`: zero font-size / weight / tracking / leading / color classes (layout classes like `truncate`, `mb-4`, `max-w-*` are fine).
- Zero arbitrary Tailwind values (`text-[13px]`, `py-[50px]`, `leading-[1.1]`, `text-[#hex]`). Use standard tokens.
- Zero `.section-title` / `.section-subtitle` / `.card-title` classes.
- Always use: `.site-container`, `.section-padding` / `.section-padding-sm`, `.section-header` + `.section-eyebrow` + `<h2>` + `<p>`, semantic `<h3>` on cards.
- Flags: `<FlagIcon country="IN" />` / `"SA"`, never flag emojis.
- Cards: colored `.card-shadow-*` glows; never flat `shadow-md` / `shadow-lg` / `shadow-xl`.
- Buttons: reuse `.btn-brand-primary` / `.btn-brand-outline` / `.btn-brand-secondary` / `.btn-{pos,billsoft,hrms,crm,industry}`.
- Alignment: hero split = `text-center items-center` <1024px → `lg:text-left lg:items-start` (CTAs `justify-center lg:justify-start`); `.section-header` centered; cards, accordions, lists always `text-left`.
- Responsive: no horizontal overflow at 375px.
- Every `page.jsx` exports full `metadata` (OG + Twitter); `"use client"` files never export `metadata`.

## Project Skills (load on demand)
| Skill | Use when |
|---|---|
| `isarva-erp-architecture` | Need exact class names, typography scale, tokens, CMS overview |
| `isarva-section-builder` | Building a new section or page |
| `isarva-design-lint` | Before build / after edits — grep check on changed files |
| `isarva-seo-og-management` | Adding/editing page metadata, OG images, sitemap |
| `isarva-cms-data-sync` | Adding/updating products, industries, FAQs, country content |
| `isarva-visual-review` | "Does it look good/modern?" — screenshot rubric vs current B2B SaaS sites |
| `vercel-react-best-practices` | Writing or reviewing React/Next.js code — including layouts, sections and design components (rendering, animation, images, bundle size, data fetching). Read `SKILL.md` + only the specific `rules/*.md` needed; never read `AGENTS.md` (~27k tokens). The Mandatory Design Rules above win on styling. Ask before adding any package it suggests. |

Long-form source specs: `GEMINI.md`, `.agents/rules/`, `.agents/skills/isarva-erp-architecture/SKILL.md`.
