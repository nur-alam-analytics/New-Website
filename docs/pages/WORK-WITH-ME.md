# Work With Me — page ownership and maintenance notes

**Published route:** `/work-with-me/`  
**HTML entry:** `work-with-me/index.html`  
**Page-specific stylesheets:** `assets/css/pages/work-with-me.css`, `assets/css/pages/work-with-me-refinements.css`  
**Shared script:** `assets/js/site-polish.js`

## Dependency order

The HTML currently loads stylesheets in this exact order:

1. `assets/css/pages/work-with-me.css` — page structure, hero, engagement options, process, FAQs and CTA.
2. `assets/css/nuralam-tokens.css` — shared design variables.
3. `assets/css/site-polish.css` — large shared interior-site styling layer.
4. `assets/css/pages/work-with-me-refinements.css` — later page-specific refinements; its position after site-polish is intentional.
5. `assets/css/nuralam-interior.css` — shared interior layout, navigation and typography rules.
6. `assets/css/site-consistency.css` — final shared consistency layer.

**Do not reorder or merge these files casually.** The refinements file currently loads after the shared site-polish layer, so moving its contents into the first page stylesheet would change cascade precedence. Any consolidation must first preserve the current computed style order and be checked at desktop and mobile widths.

## Page structure

The current page contains ten main sections:

1. Hero
2. Engagement options
3. Decision guardrails
4. Focus / working principles
5. Sample preview
6. Process
7. Deliverables
8. Fit / qualification
9. FAQ
10. Closing CTA

The page uses no page-specific content image beyond the shared favicon. Do not create empty image folders for this page.

## JavaScript

The page loads `../assets/js/site-polish.js`, which provides the shared responsive navigation behaviour. There is no page-specific JavaScript file currently loaded by this page.

## Maintenance boundaries

- Edit `work-with-me/index.html` only for this page's content, semantics, section order, and internal links.
- Put Work With Me-only visual rules in `assets/css/pages/work-with-me.css` or the existing refinements file until their cascade can be safely consolidated.
- Do not put a one-page fix into `assets/css/site-polish.css`; it is a shared interior stylesheet and currently contains a very large collection of rules used across multiple pages.
- Shared typography and global component rules belong in the shared consistency layer only when they genuinely apply to the whole site.
- Preserve the current published route and navigation destinations.

## Audit findings

- The page-specific style responsibility is split between two CSS files, with the refinements file loaded later than the shared site-polish stylesheet.
- The shared interior stylesheet is approximately 183 KB in the current repository snapshot; it is not a suitable place for isolated Work With Me changes.
- Several page-specific text-size overrides exist in the primary Work With Me stylesheet, while the shared consistency stylesheet adds a final readability layer. Future edits should remove obsolete duplicate declarations only after comparing their selectors and media-query effects.
- The page's current JavaScript dependency is the shared navigation script only.
- No page-owned image dependency was found in the current HTML reference scan.

This document records ownership and load order. It does not claim a visual redesign or a live-browser appearance verification.
