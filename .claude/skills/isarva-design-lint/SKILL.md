---
name: isarva-design-lint
description: Zero-LLM-waste static grep check of changed JSX/JS files against ISARVA design rules (typography classes on headings/paragraphs, arbitrary Tailwind values, flat shadows, flag emojis, forbidden title classes, metadata in client files). Run before npm run build; reports file:line issues only.
user-invocable: true
---

# ISARVA Design Lint

Run as ONE Bash call; report only the hits as `file:line — rule`. Do not read files that pass. Default scope = changed files; pass paths to lint specific files; use `src` for a full sweep.

```bash
cd "$(git rev-parse --show-toplevel)"
F=$( { git diff --name-only HEAD; git ls-files --others --exclude-standard; } | grep -E '^src/.*\.(jsx?|tsx?)$' | sort -u | while read f; do [ -f "$f" ] && echo "$f"; done )
[ -z "$F" ] && { echo "No changed source files."; exit 0; }
chk(){ out=$(grep -nE "$2" $F 2>/dev/null); [ -n "$out" ] && printf '\n## %s\n%s\n' "$1" "$out"; }
chk "Typography classes on h1-h6/p" '<(h[1-6]|p)[ >][^>]*className=["{`][^"`}]*\b(text-(xs|sm|base|lg|[2-9]?xl|\[)|text-(slate|gray|zinc|neutral|black|white|emerald|brand)[-a-z0-9/]*|font-(thin|light|normal|medium|semibold|bold|extrabold|black)|tracking-|leading-)'
chk "Arbitrary Tailwind values" '\b[a-z:-]*(text|p[xytblr]?|m[xytblr]?|w|h|min-[wh]|max-[wh]|gap|leading|tracking|rounded|bg|border|top|left|right|bottom|inset|shadow)-\[[^]]+\]'
chk "Flat gray shadows (use .card-shadow-*)" '\bshadow-(sm|md|lg|xl|2xl)\b'
chk "Forbidden title classes" '\b(section-title|section-subtitle|card-title)\b'
chk "Flag emojis (use <FlagIcon/>)" $'\xF0\x9F\x87[\xA6-\xBF]'
for f in $F; do head -3 "$f" | grep -qE "^['\"]use client" && grep -nHE 'export (const metadata|(async )?function generateMetadata)' "$f" | sed 's/$/  ← metadata in "use client" file/'; done
echo; echo "Lint done."
```

## Reading results
- Typography hit: strip size/weight/tracking/leading/color from the `<hN>`/`<p>`; keep layout classes (`truncate`, `mb-*`, `max-w-*`, `mx-auto`). Multi-line `className` may escape the single-line regex — fine, the build-time review catches the rest.
- Arbitrary value: swap for nearest standard token or theme color (`brand-500`, `billsoft`, `crm-light`). `max-w-[1560px]` inside `globals.css` is allowed (CSS is not linted).
- Shadow: replace with matching `.card-shadow-*`. Small non-card UI (dropdowns, tooltips, the navbar) may keep `shadow-sm`/`shadow-lg`; flag only cards/feature grids.
- `"use client"` + metadata: move metadata to a server `page.jsx` or sibling `layout.js`.

## Then
- Fix hits inline, re-run once, then `npm run build` (once per batch).
- Report: count per rule + `file:line` list. No prose if clean — just "Design lint clean."
