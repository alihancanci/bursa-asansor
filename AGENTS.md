<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# Bursa Kiralık Asansör CNC — Agent Rules & Skill Configuration

## Project Identity

- **Site:** bursakiralikasansor.com
- **Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, react-i18next
- **Deployment:** Vercel (auto-deploy from `main` branch on GitHub: `alihancanci/bursa-asansor`)
- **Business:** Local elevator rental & moving service covering all 17 Bursa districts
- **Phone/WhatsApp:** +90 505 608 07 00
- **Primary Goal:** Rank #1 in Google/Yandex for "Bursa kiralık asansör" and "Bursa evden eve nakliyat"

## Analytics Stack (Always Preserve)

- Google Analytics 4: `G-J2E99G4FY2`
- Yandex Metrica: `108502604` (Webvisor enabled)
- Microsoft Clarity: `wa8h3s7r2r`
- All tracking fires via `src/lib/analytics.ts` — never duplicate or remove existing events

## Skill Activation & Token Efficiency Rules

To prevent wasting 20,000+ tokens per turn, **DO NOT** pre-load 5–8 external `SKILL.md` files on routine edits. Core rules are already embedded below; only read an external `SKILL.md` on-demand when genuinely needed for a specialized audit or unfamiliar framework workflow:

- **Next.js / Code Changes:** Check `node_modules/next/dist/docs/` only when touching unfamiliar or breaking Next.js APIs. Optionally load `nextjs-best-practices` or `code-reviewer` only for major architectural changes (>100 lines).
- **SEO (Pages, Metadata, Schema, Sitemap):** Every page MUST have a unique `<title>` (≤60 chars), unique `<meta description>` (≤155 chars, never truncated mid-phone-number), self-referencing canonical, and valid `LocalBusiness` / `MovingCompany` or `Service` JSON-LD. Optionally load `seo-audit` or `schema-markup` only for full-site audits.
- **Blog Posts & Landing Pages:** Write natural, field-authentic Turkish prose (no AI clichés; load `avoid-ai-writing` only when auditing long new copy). Every blog post MUST include `Article` JSON-LD, visible HTML Q&A headings (`<h2>` + direct answers, **NO** `FAQPage` or `HowTo` JSON-LD), target keyword in H1/intro/one H2/meta/slug, and ≥3 internal links to district pages.
- **UI/UX & Mobile:** Primary traffic is mobile. Preserve dark mode compatibility, `sr-only` `data-nosnippet="true"` AI Fact Sheet div, above-the-fold Phone/WhatsApp CTAs, and `CTASection.tsx` analytics handlers.
- **Debugging & Build:** Investigate root causes directly before guessing (`systematic-debugging` on complex bugs) and run `npm run build` before pushing structural changes to `main`.
- **Multi-Step Planning & Subagents / Codex:**
  - Request user approval before executing plans touching 5+ files.
  - **Low-Token Codex / Subagent Protocol:** Never spawn 3 parallel agents for routine checks. When consulting `codex exec`, pass `--effort low --verbosity low`, provide targeted `git diff` or line ranges (`sed -n 'X,Yp'`), and explicitly forbid reading entire monolithic files unless required.

## Critical File Map (Never Break These)

| File | Purpose | Rules |
|------|---------|-------|
| `src/app/layout.tsx` | Root layout, all analytics scripts, AI Fact Sheet | Never remove analytics IDs or GEO div |
| `src/lib/analytics.ts` | Event tracking hub | All new buttons must use `trackPhoneClick` or `trackWhatsAppClick` |
| `src/data/index.ts` | DISTRICTS, SERVICES, PHONE_NUMBER, WHATSAPP_LINK | Source of truth — no hardcoding elsewhere |
| `src/app/robots.ts` | SEO crawl rules | Never re-add `locations.kml` to sitemap directives |
| `src/app/sitemap.ts` | XML sitemap | Every new page must be added here with appropriate priority |
| `src/app/[slug]/page.tsx` | Programmatic district+service pages | ISR enabled — preserve `generateStaticParams` |

## SEO Non-Negotiables (Quality Gates)

Before ANY commit touching SEO-related files, verify:

- [ ] No page has a duplicate `<title>` or `<meta description>`
- [ ] All new pages are added to `sitemap.ts`
- [ ] Canonical URLs use absolute paths (`https://bursakiralikasansor.com/...`)
- [ ] Schema JSON-LD is valid (no broken `@id` references)
- [ ] `robots.ts` does not block any new routes
- [ ] Internal links use relative paths, not hardcoded absolute URLs

## Commit Message Convention

Always use this format:
```
<category>: <short description>

Categories: SEO, Analytics, UI, Content, Fix, Refactor, GEO, Perf
Examples:
  SEO: Add /nilüfer-kiralik-mobil-asansor to sitemap with 0.9 priority
  Analytics: Add WhatsApp click event to blog CTA buttons
  Content: Add evden-eve-nakliye-bursa landing page with FAQPage schema
  GEO: Upgrade AI Fact Sheet with 7-section structured knowledge base
```

## Known Issues & Gotchas

- `.kml` files are NOT valid sitemaps — never add `locations.kml` to `robots.ts` sitemap directive
- `react-i18next` requires `"use client"` on any component using `useTranslation()`
- `ServiceMap` component must stay dynamically imported with `ssr: false` — it uses browser-only Leaflet APIs
- Image components must use Next.js `<Image>` — no raw `<img>` tags for content images
- `data-nosnippet="true"` must remain on the GEO AI Fact Sheet div — prevents Google from showing it as a snippet

## Agent Behavior Expectations

- **Read targeted line ranges** — use `StartLine`/`EndLine` or `grep` instead of reading 1,500-line files end-to-end
- **Only load external `SKILL.md` files on-demand** when a task genuinely requires a specialized runbook
- **Never assume** — check actual file contents before making edits
- **Verify before commit** — run `npm run build` if structural changes were made
- **Ask before big changes** — any plan touching 5+ files needs user approval first
- **Preserve existing SEO** — never remove schema, meta tags, or canonical links without explicit instruction
