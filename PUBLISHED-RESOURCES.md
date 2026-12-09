# Published Website Resource Inventory

**Repository:** `nur-alam-analytics/New-Website`  
**Branch:** `main`  
**Custom domain file:** `CNAME` → `nuralamanalytics.com`  
**Inventory date:** 2026-12-09

## Scope and working rule

This repository is the single working destination for the website. Start with resources already in this repository. Consult another repository only when a specific missing reference or asset is needed; copy the approved material into this repository before using it. Do not edit or deploy from other repositories.

This inventory is a classification, not a deletion or migration. No existing file has been moved or deleted. Keep URLs and relative paths stable while auditing.

## Website pages currently present

These 12 HTML entry pages are in the repository root/page folders:

| Page | Repository path | Role |
|---|---|---|
| Homepage | `index.html` | Main landing page |
| Work With Me | `work-with-me/index.html` | Services and engagement |
| Case studies | `case-studies/index.html` | Portfolio index |
| CDNOW | `case-studies/cdnow/index.html` | Case study |
| Rossmann | `case-studies/rossmann/index.html` | Case study |
| StockSense | `case-studies/stocksense/index.html` | Case study |
| Zephyr | `case-studies/zephyr/index.html` | Case study |
| Insights / Blog | `blog/index.html` | Articles and insights |
| Free e-commerce tools | `free-ecom-tools/index.html` | Tools |
| Sample analysis | `sample-analysis/index.html` | Demonstration analysis |
| Contact | `contact/index.html` | Contact page |
| Privacy | `privacy/index.html` | Privacy information |

## Shared assets and site support files

- `assets/js/site-polish.js` — shared site interactions (referenced by interior pages).
- `assets/js/fresh-home.js` — homepage interaction script.
- `assets/css/site-polish.css` — shared interior-page visual layer.
- `assets/css/nuralam-interior.css` — shared interior-page navigation/layout layer.
- `assets/css/nuralam-tokens.css` — design tokens.
- `assets/css/fresh-home.css` — homepage stylesheet.
- `assets/css/pages/*.css` — page-specific stylesheets; see active/needs-review list below.
- `assets/nur-a-alam-portrait.jpg` and `assets/professional-man-navy-suit-glasses.png` — image assets; verify usage before treating either as removable.
- `favicon.svg` — site icon.
- `CNAME` — custom domain declaration.
- `robots.txt` and `sitemap.xml` — crawler discovery.
- `README.md` — repository and publishing notes.

## CSS usage audit from current HTML references

### Directly referenced by current HTML

- `assets/css/fresh-home.css`
- `assets/css/nuralam-interior.css`
- `assets/css/nuralam-tokens.css`
- `assets/css/site-polish.css`
- `assets/css/pages/blog.css`
- `assets/css/pages/case-studies.css`
- `assets/css/pages/case-study-cdnow.css`
- `assets/css/pages/case-study-rossmann.css`
- `assets/css/pages/case-study-stocksense.css`
- `assets/css/pages/case-study-zephyr.css`
- `assets/css/pages/contact.css`
- `assets/css/pages/free-ecom-tools.css`
- `assets/css/pages/privacy.css`
- `assets/css/pages/sample-analysis.css`
- `assets/css/pages/work-with-me.css`
- `assets/css/pages/work-with-me-refinements.css`

### Present but not directly referenced by the 12 current HTML pages

- `assets/css/nuralam-homepage.css`
- `assets/css/pages/home.css`

These are **review-only / possible legacy stylesheets**, not approved for deletion. Check CSS imports, scripts, history and visual dependencies before changing them.

## Page-level script references

- `assets/js/fresh-home.js` is referenced by `index.html`.
- `assets/js/site-polish.js` is referenced by the interior pages that use shared interactions.
- Keep both until their functionality has been verified.

## Important boundaries

1. Do not delete the portrait, hero image, case studies, page content, CSS or JavaScript as part of this inventory.
2. Do not move files simply to make folders look tidy: current pages use root-relative and relative URLs. Any later restructuring must include a complete link/path update and validation.
3. Do not assume an asset is unused merely because it is not referenced in the first HTML scan; inspect CSS backgrounds, JavaScript, metadata and historical dependencies first.
4. Treat the 12 listed HTML pages as the current page inventory in this repository. Recheck the GitHub Pages publishing source/settings before making claims about exactly what the public deployment includes.
5. Keep the existing custom-domain configuration intact unless a deliberate cutover plan is approved.

## Next audit sequence

1. Confirm the GitHub Pages publishing source and deployment workflow.
2. Verify all local links, images, stylesheets and scripts resolve.
3. Trace CSS/JS dependencies and mark files as active, duplicate, legacy or unknown.
4. Consolidate the design system only after dependencies are mapped.
5. Build and verify the new site in this repository before changing any live-domain settings.


## Second audit — local references and crawler files (2026-12-09)

### Results

- Checked local `href` and `src` references across all 12 HTML pages.
- The local page routes referenced by navigation, page content and footer links map to HTML pages present in this repository.
- The referenced local CSS and JavaScript paths exist in the repository.
- The homepage references `assets/professional-man-navy-suit-glasses.png` as its hero portrait asset.
- No CSS `@import` or `url(...)` asset dependencies were found in the CSS files checked, apart from a non-asset selector/comment match in the shared stylesheet scan.
- `sitemap.xml` contains all 12 current page URLs, including the sample-analysis page.
- `robots.txt` allows crawling and points to `https://nuralamanalytics.com/sitemap.xml`.
- `CNAME` contains `nuralamanalytics.com`.

### Items still requiring review

- `assets/nur-a-alam-portrait.jpg` was not identified in the HTML `href/src` scan or CSS asset URL scan. Keep it; it may still be used in metadata or historical content.
- `assets/css/nuralam-homepage.css` and `assets/css/pages/home.css` remain present but are not directly linked by the current HTML pages. Keep them classified as possible legacy until history and other dependencies are checked.
- Google Fonts, the external booking calendar, LinkedIn, GitHub and the contact email are external dependencies/links; they are not missing local files.
- The repository contains a root `index.html` and a root `CNAME`. GitHub Actions history confirms a `pages build and deployment` workflow is active: the previous inventory commit's Pages run completed successfully, while the run for this second-audit commit was still queued when checked. No custom workflow file appears in the repository tree. The exact Pages source setting (branch/folder) remains unverified because the repository Pages settings endpoint was not available through the current connection.

### Decision

No file moves, deletions, URL changes or live-domain changes are justified by this audit. Preserve the current structure while the remaining dependency and publishing checks are completed.
