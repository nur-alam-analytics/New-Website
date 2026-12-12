# Website asset register

**Repository:** `nur-alam-analytics/New-Website`  
**Branch:** `main`  
**Current inventory:** 14 published HTML pages, checked 12 December 2026.

## Shared active resources

| Path | Responsibility | Used by |
|---|---|---|
| `assets/css/site-consistency.css` | Final site-wide typography, colour, spacing and component overrides | All 14 pages |
| `assets/js/site-polish.js` | Shared mobile navigation and page interactions | All 14 pages |
| `favicon.svg` | Browser/site icon | All 14 pages |
| `CNAME` | Custom domain declaration | GitHub Pages |
| `robots.txt` | Crawler instructions and sitemap pointer | Site-wide |
| `sitemap.xml` | Published URL inventory | Site-wide |

## Page stylesheets and additional shared layers

| Page | Active stylesheet files, in HTML load order |
|---|---|
| Home | `assets/css/fresh-home.css`; `assets/css/site-consistency.css` |
| Work With Me | `assets/css/pages/work-with-me.css`; `assets/css/pages/work-with-me-refinements.css`; `assets/css/pages/work-with-me-shell.css`; `assets/css/site-consistency.css` |
| Services | `assets/css/pages/work-with-me.css`; `assets/css/pages/work-with-me-shell.css`; `assets/css/pages/services.css`; `assets/css/site-consistency.css` |
| Case Studies overview | `assets/css/pages/case-studies.css`; `assets/css/site-consistency.css` |
| CDNOW | `assets/css/pages/case-study-cdnow.css`; `assets/css/site-consistency.css` |
| Repeat Revenue | `assets/css/pages/case-study-repeat-revenue.css`; `assets/css/site-consistency.css` |
| Rossmann | `assets/css/pages/case-study-rossmann.css`; `assets/css/site-consistency.css` |
| StockSense | `assets/css/pages/case-study-stocksense.css`; `assets/css/site-consistency.css` |
| Zephyr | `assets/css/pages/case-study-zephyr.css`; `assets/css/site-consistency.css` |
| Insights / Blog | `assets/css/pages/blog.css`; `assets/css/site-consistency.css` |
| Free Tools | `assets/css/pages/free-ecom-tools.css`; `assets/css/site-consistency.css` |
| Sample Analysis | `assets/css/pages/sample-analysis.css`; `assets/css/nuralam-tokens.css`; `assets/css/site-polish.css`; `assets/css/nuralam-interior.css`; `assets/css/site-consistency.css` |
| Contact | `assets/css/pages/contact.css`; `assets/css/site-consistency.css` |
| Privacy | `assets/css/pages/privacy.css`; `assets/css/site-consistency.css` |

## Active image assets

| Path | Used by | Notes |
|---|---|---|
| `assets/nur-alam-professional-portrait-3507x4035-Photoroom (1).png` | Home | Main portrait; approximately 4.6 MB. High-priority performance optimisation candidate. |
| `assets/Repeat Purchase & Retention Analytics.png` | Home | Service visual; approximately 1.6 MB. |
| `assets/Customer Value & Segmentation Dashboard.png` | Home | Service visual; approximately 1.5 MB. |
| `assets/Marketing & Demand Analytics.png` | Home | Service visual; approximately 1.6 MB. |
| `assets/01-customer-cohort-analytics.png` | Home | Portfolio thumbnail. |
| `assets/02-customer-retention-risk.png` | Home | Portfolio thumbnail. |
| `assets/03-demand-inventory-forecasting.png` | Home | Portfolio thumbnail. |
| `assets/04-retail-sales-analytics.png` | Home | Portfolio thumbnail. |
| `assets/Repeat Purchase Cohort Analytics.png` | Work With Me | Demonstration cohort visual; not client data. |
| `assets/images/case-studies/stocksense/forecast_vs_actual.png` | StockSense | Local case-study chart. |
| `assets/images/case-studies/stocksense/business_impact.png` | StockSense | Local case-study chart. |
| `favicon.svg` | All pages | Site icon. |

## Review-only image assets

- `assets/images/home/hero-portrait.png` — not referenced by the current homepage HTML. Preserve until visual/history checks establish whether it is still needed.
- `assets/nur-a-alam-portrait.jpg` — not referenced by the current page HTML scan. Preserve as an archive/reference asset until confirmed.
  
## Review-only / historical CSS

- `assets/css/no-black-panels.css` — present but not directly linked by current HTML.
- Any CSS files not listed in the active stylesheet table should be treated as review-only until HTML, CSS, JavaScript and Git history dependencies have been checked.

## JavaScript

- `assets/js/site-polish.js` — active on all 14 pages. It controls the shared navigation state and additional page interactions.
- No `assets/js/fresh-home.js` file exists in the current repository tree. Older audit notes that describe it as an active or preserved file are outdated.

## Performance observations

The current repository contains several large PNG assets. The homepage portrait is approximately 4.6 MB, and three homepage service visuals are each approximately 1.5–1.6 MB. The portrait is loaded with high fetch priority; the service visuals are lazy-loaded. Convert suitable large raster images to appropriately sized WebP or AVIF variants and update their HTML references only after visual comparison confirms that portrait detail, transparency and layout are preserved.

## Maintenance rules

- Keep page-specific styles in `assets/css/pages/` and genuinely shared styles in `assets/css/`.
- Preserve published HTML paths and current local asset references.
- Do not delete review-only files until all HTML, CSS, JavaScript, metadata and history references have been checked.
- After changing a shared stylesheet or script, regression-check all 14 pages at desktop and mobile widths.
- Verify the GitHub Pages deployment before describing source changes as live.
