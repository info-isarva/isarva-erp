---
name: isarva-visual-review
description: Screenshot-based visual quality review of an ISARVA ERP page against current-generation B2B SaaS sites — scores each section on a fixed rubric and returns ranked "make it feel premium" fixes. Use after a page/section passes design lint and build, or when asked "does this look good / modern?".
user-invocable: true
---

# ISARVA Visual Review

Rule compliance is `isarva-design-lint` / `designer`. This skill judges **how good it looks**. Run it inline (main session, browser pane) — not in a subagent.

## Setup (once per run)
1. Dev server up: port 3000 listening, else `preview_start` name `next-dev` (`.claude/launch.json`). Never run `npm run build` while it's running.
2. Show the pane (`show_pane` "preview") — hidden panes give stale screenshots.
3. Open the page; neutralise AOS so nothing is mid-fade:
   `document.head.insertAdjacentHTML('beforeend','<style>[data-aos]{opacity:1!important;transform:none!important;transition:none!important}</style>')`
4. Move with `computer` `scroll` actions only — JS `scrollTo` gets reset and screenshots go stale.
5. Budget: ≤ 1 screenshot per section per viewport, `scale` 0.6. Desktop = 1280×800, mobile = `mobile` preset. Reset viewport to `desktop` at the end.
6. Optional comparison: one screenshot of the same section type on the live `/` page.

## Rubric (score each section 1–5)
| # | Criterion | 5 looks like |
|---|---|---|
| 1 | Hierarchy & focal point | One obvious focal element; eye path headline → proof → CTA |
| 2 | Whitespace & rhythm | Consistent vertical rhythm; sections breathe; no cramped clusters or dead voids |
| 3 | Typography | Clear size contrast h1/h2/h3/p; line lengths 45–75ch; no orphans/widows in headlines |
| 4 | Imagery | Crisp, real product UI, consistent framing/aspect; no awkward crops or mixed styles |
| 5 | Depth & surface | Purposeful layering (colored `.card-shadow-*`, subtle borders, tinted backgrounds); not flat, not noisy |
| 6 | Color discipline | Emerald brand leads; module colors only as accents; contrast ≥ AA |
| 7 | Interaction & motion | Clear hover/active/focus states; motion subtle and consistent |
| 8 | CTA clarity | One primary action per view; secondary visibly subordinate |
| 9 | Trust & proof | Metrics, logos, compliance badges, testimonials placed where doubt arises |
| 10 | Mobile craft | Thumb-friendly targets (≥ 44px), no cramped grids, sensible stacking order |

Benchmark bar: current B2B SaaS marketing sites (Stripe, Linear, Vercel, Zoho, Freshworks) — clean hierarchy, generous whitespace, real product UI, restrained motion. Judge against that bar, not against "it renders".

## Fix rules
- Every fix must stay inside `CLAUDE.md` (no arbitrary values, no new fonts, reuse `globals.css` utilities, `.card-shadow-*`, module tokens).
- Prefer composition/spacing/copy/order changes over new CSS.
- Mark each fix **Impact** (H/M/L) and **Effort** (S/M/L); lead with high-impact, small-effort.

## Output (≤ 30 lines)
```
Page: /route   Overall: x.x/5 (desktop) · x.x/5 (mobile)
| Section | 1 2 3 4 5 6 7 8 9 10 | Avg |
Top fixes (ranked):
1. [H/S] file:line — what feels off — concrete fix
...
Keep (what already feels premium): 2–3 bullets max
```
Then ask which fixes to apply; apply inline, re-screenshot only the changed sections.
