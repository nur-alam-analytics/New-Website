# Case Studies overview — page ownership and maintenance notes

**Published route:** `/case-studies/`  
**HTML entry:** `case-studies/index.html`  
**Page stylesheet:** `assets/css/pages/case-studies.css`  
**Shared stylesheets:** `assets/css/nuralam-tokens.css`, `assets/css/site-polish.css`, `assets/css/nuralam-interior.css`, `assets/css/site-consistency.css`  
**Shared script:** `assets/js/site-polish.js`

## Dependency order

The current HTML loads stylesheets in this order:

1. `assets/css/pages/case-studies.css`
2. `assets/css/nuralam-tokens.css`
3. `assets/css/site-polish.css`
4. `assets/css/nuralam-interior.css`
5. `assets/css/site-consistency.css`

The page uses the shared navigation script at `../assets/js/site-polish.js`. No page-specific JavaScript is loaded.

## Structure and linked case studies

The current page has three top-level sections:

1. Case Studies hero
2. Portfolio overview statistics
3. Case study listing area

The public listing links to four evidence-backed studies: Repeat Revenue, CDNOW, StockSense and Rossmann. The Zephyr exploratory exercise remains at its existing route but is unlisted and marked `noindex` while its dataset provenance and event horizon are unverified.

## Images

The current overview HTML references the shared favicon only. No page-owned image is loaded directly by this page. Individual case study pages own their own visual evidence and chart/image assets.

## Maintenance boundaries

- Edit `case-studies/index.html` for overview copy, listing order and links.
- Keep overview-only styles in `assets/css/pages/case-studies.css`.
- Keep each case study detail page's styling in its own page stylesheet.
- Do not add detail-page chart assets to the overview's assets.
- Shared interior styles are not a location for one-off case study card changes.
- Preserve the `/case-studies/` route and the four detail-page routes.

## Audit findings

- The overview page has one page-owned stylesheet and the common four-file interior stylesheet stack.
- It uses the same shared navigation script as the other interior pages.
- It has no page-owned image or page-specific JavaScript dependency.
- Its current structure is a concise overview/listing page; the detail pages are separate HTML entry points.

This is a resource ownership record, not a visual redesign or live-browser appearance verification.


## Full-site audit — 12 December 2026

- The public portfolio now features four studies whose source data and analysis boundaries are documented: the educational Repeat Revenue dataset, historical CDNOW transactions, public StockSense/UCI data, and public Rossmann competition data.
- The Zephyr churn exercise is retained at `/case-studies/zephyr/` for route stability, but removed from homepage and Case Studies listings, marked `noindex,follow`, removed from the XML sitemap, and given a visible provenance warning. It should return to the public portfolio only after its dataset source, licence, observation date and future churn horizon are documented.
- No existing case-study route or supporting asset was deleted.
