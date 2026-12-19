# KOHINA website (kohina.eu)

Astro static site, Finnish (default, no prefix) + English (`/en/`). Hosted on Cloudflare Workers (static assets, Workers Builds connected to GitHub; config in `wrangler.jsonc`). `main` = production, other branches = preview URLs.

## Where things are
- `src/brand.config.ts`: logo files, Adobe Fonts kit id, company facts, social links. **New logo/fonts go here + `public/brand/`.**
- `src/styles/tokens.css`: all colours and font stacks (design tokens). Change look here only.
- `src/content/projects/<slug>.yaml`: one reference story per file, FI and EN side by side, five-part structure (before, change, result + nums, quotes, insight). Slug = URL (`/tyo/<slug>/`, `/en/work/<slug>/`). Images in `src/assets/projects/`, referenced relatively.
- `src/content/archive/*.yaml`: smaller projects listed in the index without a page.
- `src/content/stories/<lang>-<slug>.md`: Tarinat / Stories articles (`translationOf` links language versions).
- `src/data/site.ts`: pillar texts, services, questions, awards, jury quote, client list.
- `src/i18n/ui.ts`: routes for both languages and UI strings.
- `src/views/*.astro`: page templates; `src/pages/` only wires routes to views.
- `src/views/Privacy.astro`: tietosuojaseloste / privacy statement. Update it if analytics, a contact form or newsletter is added.
- `public/_redirects`: 301s from the old WordPress URLs. Keep when adding/removing pages.

## Content rules (from the client, Susanna Kallio)
- Use only verified facts, numbers, awards and quotes (kohina.eu, Kohina reference list, Susanna's LinkedIn posts, or what she confirms). Never invent. Leave a field out rather than guess.
- **Never name Valtioneuvoston linna or K2-kortteli** anywhere on the site until Susanna allows it.
- Tone: Warm Editorial. Senses and human moments first, facts after. No unverifiable superlatives.
- Quotes: verbatim. English translations of quotes need the speaker's approval before launch.
- Photographer names are not published (Susanna 2026-12-19).

## Workflow
1. Branch, edit, `npm run build` (must pass), push → Cloudflare preview URL → Susanna approves → merge to `main`.
2. Indexing is off unless the build has `PUBLIC_LIVE=true` (set only in the production environment at launch).
3. Do not touch kohina.eu DNS or email (MX) records without Susanna's explicit approval.
