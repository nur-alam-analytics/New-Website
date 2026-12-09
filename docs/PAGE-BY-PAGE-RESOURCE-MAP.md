# Page-by-page resource map

**Repository:** `nur-alam-analytics/New-Website`  
**Branch:** `main`  
**Purpose:** identify the exact HTML, CSS, JavaScript and image resources for every published page before making page changes.

## Working rules

1. This repository is the only source of truth for the published website.
2. Each page's HTML stays at its current URL path. Do not move published HTML or active assets just to make the tree look tidier; that can break GitHub Pages routes and relative links.
3. Page-specific styles belong in `assets/css/pages/`. Site-wide styles belong in `assets/css/`. Page-owned images belong in a descriptive subfolder under `assets/images/`.
4. Shared assets are changed once and then checked against all 12 pages. Page-specific changes must be limited to the page named in the change.
5. Before editing a page, read its row below and inspect its complete stylesheet stack in the listed order. The last stylesheet can override earlier declarations.
6. Do not delete files marked **review-only** until all references and history have been checked.
7. Any resource needed from another repository must be copied into this repository before the published page uses it.

## Published page ownership

| Page | Published HTML (keep path) | Page-owned CSS | Shared CSS loaded by page | JavaScript | Page-owned images |
|---|---|---|---|---|---|
| Home | `index.html` | `assets/css/fresh-home.css` | `assets/css/site-consistency.css` | `assets/js/site-polish.js` | `assets/images/home/hero-portrait.png` |
| Work With Me | `work-with-me/index.html` | `assets/css/pages/work-with-me.css`; `assets/css/pages/work-with-me-refinements.css` | `assets/css/nuralam-tokens.css`; `assets/css/site-polish.css`; `assets/css/nuralam-interior.css`; `assets/css/site-consistency.css` | `assets/js/site-polish.js` | Favicon only |
| Case Studies overview | `case-studies/index.html` | `assets/css/pages/case-studies.css` | tokens, site-polish, nuralam-interior, site-consistency | `assets/js/site-polish.js` | Favicon only |
| CDNOW | `case-studies/cdnow/index.html` | `assets/css/pages/case-study-cdnow.css` | tokens, site-polish, nuralam-interior, site-consistency | `assets/js/site-polish.js` | Favicon only |
| Rossmann | `case-studies/rossmann/index.html` | `assets/css/pages/case-study-rossmann.css` | tokens, site-polish, nuralam-interior, site-consistency | `assets/js/site-polish.js` | Favicon only |
| StockSense | `case-studies/stocksense/index.html` | `assets/css/pages/case-study-stocksense.css` | tokens, site-polish, nuralam-interior, site-consistency | `assets/js/site-polish.js` | `assets/images/case-studies/stocksense/forecast_vs_actual.png`; `assets/images/case-studies/stocksense/business_impact.png` |
| Zephyr | `case-studies/zephyr/index.html` | `assets/css/pages/case-study-zephyr.css` | tokens, site-polish, nuralam-interior, site-consistency | `assets/js/site-polish.js` | Favicon only |
| Insights / Blog | `blog/index.html` | `assets/css/pages/blog.css` | tokens, site-polish, nuralam-interior, site-consistency | `assets/js/site-polish.js` | Favicon only |
| Free Tools | `free-ecom-tools/index.html` | `assets/css/pages/free-ecom-tools.css` | tokens, site-polish, nuralam-interior, site-consistency | `assets/js/site-polish.js` | Favicon only |
| Sample Analysis | `sample-analysis/index.html` | `assets/css/pages/sample-analysis.css` | tokens, site-polish, nuralam-interior, site-consistency | `assets/js/site-polish.js` | Favicon only |
| Contact | `contact/index.html` | `assets/css/pages/contact.css` | tokens, site-polish, nuralam-interior, site-consistency | `assets/js/site-polish.js` | Favicon only |
| Privacy | `privacy/index.html` | `assets/css/pages/privacy.css` | tokens, site-polish, nuralam-interior, site-consistency | `assets/js/site-polish.js` | Favicon only |

*The shorthand shared-CSS names above expand to the paths in the Asset register. The actual HTML link order is authoritative; see the next section.*

## Exact stylesheet load order

The order matters because later rules can override earlier rules.

- **Home:** `assets/css/fresh-home.css` → `assets/css/site-consistency.css`. The shared `assets/js/site-polish.js` controls the header menu; the old `assets/js/fresh-home.js` is not loaded by the current homepage and remains review-only.
- **Work With Me:** `pages/work-with-me.css` → `nuralam-tokens.css` → `site-polish.css` → `pages/work-with-me-refinements.css` → `nuralam-interior.css` → `site-consistency.css`.
- **Case Studies overview:** `pages/case-studies.css` → `nuralam-tokens.css` → `site-polish.css` → `nuralam-interior.css` → `site-consistency.css`.
- **CDNOW:** `pages/case-study-cdnow.css` → `nuralam-tokens.css` → `site-polish.css` → `nuralam-interior.css` → `site-consistency.css`.
- **Rossmann:** `pages/case-study-rossmann.css` → `nuralam-tokens.css` → `site-polish.css` → `nuralam-interior.css` → `site-consistency.css`.
- **StockSense:** `pages/case-study-stocksense.css` → `nuralam-tokens.css` → `site-polish.css` → `nuralam-interior.css` → `site-consistency.css`.
- **Zephyr:** `pages/case-study-zephyr.css` → `nuralam-tokens.css` → `site-polish.css` → `nuralam-interior.css` → `site-consistency.css`.
- **Insights / Blog:** `pages/blog.css` → `nuralam-tokens.css` → `site-polish.css` → `nuralam-interior.css` → `site-consistency.css`.
- **Free Tools:** `pages/free-ecom-tools.css` → `nuralam-tokens.css` → `site-polish.css` → `nuralam-interior.css` → `site-consistency.css`.
- **Sample Analysis:** `pages/sample-analysis.css` → `nuralam-tokens.css` → `site-polish.css` → `nuralam-interior.css` → `site-consistency.css`.
- **Contact:** `nuralam-tokens.css` → `site-polish.css` → `pages/contact.css` → `nuralam-interior.css` → `site-consistency.css`.
- **Privacy:** `nuralam-tokens.css` → `site-polish.css` → `pages/privacy.css` → `nuralam-interior.css` → `site-consistency.css`.

All 12 pages currently load the shared `site-consistency.css?v=20261209-v4` cache version. The homepage has a different base stylesheet from interior pages; it must be included explicitly in any site-wide visual audit.

## Navigation and shared behaviour

- All 12 page headers currently include a menu toggle and the same seven destinations: Home, Work With Me, Case Studies, Insights, Free Tools, Contact, and Book a fit review.
- All pages currently reference `assets/js/site-polish.js`; relative prefixes differ according to folder depth.
- The shared script toggles the interior `.navlinks.open` state. The homepage uses its own header classes, so its markup and CSS must be checked alongside the interior rules.
- Do not change menu labels, route destinations, or the external booking URL while reorganising resources.

## StockSense image ownership correction

The StockSense HTML previously loaded two chart images directly from the separate `nur-alam-analytics/stocksense` repository. They have now been copied into this website repository under:

- `assets/images/case-studies/stocksense/forecast_vs_actual.png`
- `assets/images/case-studies/stocksense/business_impact.png`

The StockSense page now references these local copies. This keeps the published site self-contained and means future website deployment does not depend on the separate repository's raw-file URLs.

## Safe page-by-page work sequence

1. Home
2. Work With Me
3. Case Studies overview
4. CDNOW
5. Rossmann
6. StockSense
7. Zephyr
8. Insights / Blog
9. Free Tools
10. Sample Analysis
11. Contact
12. Privacy

For each page: verify HTML content and links → inspect its exact CSS stack → check JavaScript and image dependencies → make only that page's changes → verify desktop and mobile → verify local paths → then move to the next page. Shared CSS changes require a regression check across all 12 pages.

## Publishing and support files

- `CNAME`, `sitemap.xml`, and `robots.txt` are site-level publishing/support files; do not place them inside page folders.
- `favicon.svg` is shared by all pages.
- The 12 HTML entry paths remain unchanged so existing public URLs remain stable.
- See [Asset register](ASSET-REGISTER.md) for active shared files, page CSS, image ownership, and review-only candidates.


## Home page audit — completed first

- Published entry point remains `index.html`; its public URL and all navigation destinations are unchanged.
- The homepage has eight primary content sections: hero, intro band, services, selected work, approach, about, insights, and closing CTA.
- Its active stylesheets are exactly `assets/css/fresh-home.css` followed by `assets/css/site-consistency.css`. The homepage uses a distinct visual/layout stylesheet from interior pages by design; shared typography is layered on last.
- Its active JavaScript is `assets/js/site-polish.js`. `assets/js/fresh-home.js` is not referenced by the current homepage and remains preserved as review-only; do not load both scripts because they implement different menu class conventions.
- The homepage portrait has been moved into the explicit page-owned image folder `assets/images/home/`. The HTML now references the local file in this repository.
- The homepage currently uses Google Fonts externally (DM Sans and DM Mono) and an external Google Calendar booking link. These are intentional external dependencies; do not copy them as local assets without a deliberate font/licensing or booking migration.
- The existing public page path, page content, nav labels, booking URL, and section anchors were not changed by this organization pass.


## Work With Me page audit — completed second

The dedicated maintenance notes are in `docs/pages/WORK-WITH-ME.md`. The page has ten main content sections, two page-specific CSS files, four shared CSS files, and one shared navigation script. It has no page-owned content image. The exact six-file stylesheet order is recorded in that document because cascade order matters: the refinements stylesheet currently loads after the large shared `site-polish.css` layer. Do not merge or reorder these files without a deliberate cascade-preserving regression check.


## Case Studies overview audit — completed third

Added `docs/pages/CASE-STUDIES.md`. The overview page has one page-specific stylesheet, four shared stylesheets, and the shared navigation script. It links to the four individual case-study pages and does not load page-owned imagery. The detail pages retain separate HTML and CSS ownership.
