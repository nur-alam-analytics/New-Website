# Website asset register

This register classifies assets in `nur-alam-analytics/New-Website`. It is deliberately separate from the live page paths so the repository can be organised without breaking published URLs.

## Shared, active resources

| Path | Responsibility | Used by |
|---|---|---|
| `assets/css/site-consistency.css` | Final shared typography and component consistency layer | All 12 pages |
| `assets/css/site-polish.css` | Shared interior visual refinements | Interior pages |
| `assets/css/nuralam-interior.css` | Interior-page layout, navigation and base visual system | Interior pages |
| `assets/css/nuralam-tokens.css` | Shared interior design tokens | Interior pages |
| `assets/js/site-polish.js` | Shared navigation and interactive behaviours | All 12 pages |
| `favicon.svg` | Shared browser/site icon | All 12 pages |
| `CNAME` | Custom domain declaration | GitHub Pages |
| `robots.txt` | Crawler instructions and sitemap pointer | Site-wide |
| `sitemap.xml` | Published URL inventory | Site-wide |

## Page-owned stylesheets

| Page | Stylesheet |
|---|---|
| Home | `assets/css/fresh-home.css` |
| Work With Me | `assets/css/pages/work-with-me.css`; `assets/css/pages/work-with-me-refinements.css` |
| Case Studies overview | `assets/css/pages/case-studies.css` |
| CDNOW | `assets/css/pages/case-study-cdnow.css` |
| Rossmann | `assets/css/pages/case-study-rossmann.css` |
| StockSense | `assets/css/pages/case-study-stocksense.css` |
| Zephyr | `assets/css/pages/case-study-zephyr.css` |
| Insights / Blog | `assets/css/pages/blog.css` |
| Free Tools | `assets/css/pages/free-ecom-tools.css` |
| Sample Analysis | `assets/css/pages/sample-analysis.css` |
| Contact | `assets/css/pages/contact.css` |
| Privacy | `assets/css/pages/privacy.css` |

## Image ownership

| Path | Owner | Status |
|---|---|---|
| `assets/images/home/hero-portrait.png` | Home | Active homepage portrait; stored under page-owned image folder |
| `assets/images/case-studies/stocksense/forecast_vs_actual.png` | StockSense | Active local chart image |
| `assets/images/case-studies/stocksense/business_impact.png` | StockSense | Active local chart image |
| `assets/nur-a-alam-portrait.jpg` | Unassigned | Review-only; preserve until metadata, CSS and history are checked |
| `favicon.svg` | Site-wide | Active |

## JavaScript

| Path | Status | Notes |
|---|---|---|
| `assets/js/site-polish.js` | Active | Referenced by all 12 current pages |
| `assets/js/fresh-home.js` | Review-only | Not referenced by the 12 current HTML entry pages in the current source scan; do not delete until history and inline dependencies are reviewed |

## Review-only / historical CSS

These files are present but are not directly linked by the 12 current HTML pages:

- `assets/css/nuralam-homepage.css`
- `assets/css/pages/home.css`

Preserve both. They may be useful historical references, but should not be treated as active page styles unless a current dependency is found.

## Rules for future additions

- Put a page-specific stylesheet in `assets/css/pages/` and name it for the page.
- Put a page-specific image in `assets/images/<page-or-section>/`.
- Keep genuinely shared assets directly under `assets/css/` or `assets/js/`.
- Do not duplicate shared files into each page folder.
- Do not use raw GitHub URLs from another repository for production images or scripts; copy required assets into this repository and use local paths.
- Before removing an asset, search every HTML, CSS, JS, metadata and sitemap reference and check Git history.


## Home page asset ownership

The homepage portrait is stored at `assets/images/home/hero-portrait.png`. The homepage HTML references this local path. The previous root-level portrait path was removed from the current tree after the page reference was updated.

The homepage's old `assets/js/fresh-home.js` remains review-only because the current page loads the shared `assets/js/site-polish.js` instead. Preserve the old script until its history and any external consumers have been checked.


## Work With Me ownership

- Page CSS: `assets/css/pages/work-with-me.css` and `assets/css/pages/work-with-me-refinements.css`.
- Shared CSS dependencies: `assets/css/nuralam-tokens.css`, `assets/css/site-polish.css`, `assets/css/nuralam-interior.css`, and `assets/css/site-consistency.css`.
- Shared JS: `assets/js/site-polish.js`.
- Page-owned images: none found in the current HTML reference scan (the shared favicon is not page-owned).

See `docs/pages/WORK-WITH-ME.md` for the exact stylesheet order and maintenance boundaries.


## Case Studies overview ownership

- HTML: `case-studies/index.html`.
- Page CSS: `assets/css/pages/case-studies.css`.
- Shared CSS: `assets/css/nuralam-tokens.css`, `assets/css/site-polish.css`, `assets/css/nuralam-interior.css`, `assets/css/site-consistency.css`.
- Shared JS: `assets/js/site-polish.js`.
- Page-owned images: none found in the overview HTML; detail pages own their chart and case-study imagery.

See `docs/pages/CASE-STUDIES.md` for the dependency order and route ownership.
