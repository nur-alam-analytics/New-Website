# Published Website Resource Inventory

**Repository:** `nur-alam-analytics/New-Website`  
**Branch:** `main`  
**Custom domain file:** `CNAME` → `nuralamanalytics.com`  
**Inventory date:** 2026-12-12

## Scope and working rule

This repository is the single working destination for the website. Start with resources already in this repository. Consult another repository only when a specific missing reference or asset is needed; copy the approved material into this repository before using it. Do not edit or deploy from other repositories.

This inventory is a classification, not a deletion or migration. No existing file has been moved or deleted. Keep URLs and relative paths stable while auditing.

## Website pages currently present

These 14 HTML entry pages are in the current repository:

| Page | Repository path | Role |
|---|---|---|
| Homepage | `index.html` | Main landing page |
| Work With Me | `work-with-me/index.html` | Engagement and project process |
| Services | `services/index.html` | Service overview and pricing |
| Case studies | `case-studies/index.html` | Portfolio index |
| Repeat Revenue | `case-studies/repeat-revenue/index.html` | Repeat revenue and retention analysis |
| CDNOW | `case-studies/cdnow/index.html` | Customer value case study |
| Rossmann | `case-studies/rossmann/index.html` | Retail forecasting case study |
| StockSense | `case-studies/stocksense/index.html` | Demand planning case study |
| Zephyr | `case-studies/zephyr/index.html` | Unlisted exploratory churn exercise; `noindex` pending source verification |
| Insights / Blog | `blog/index.html` | Articles and insights |
| Free e-commerce tools | `free-ecom-tools/index.html` | Browser-based calculators |
| Sample analysis | `sample-analysis/index.html` | Worked repeat-revenue report |
| Contact | `contact/index.html` | Email and booking links |
| Privacy | `privacy/index.html` | Privacy information |

## Shared assets and site support files

- `assets/js/site-polish.js` — active shared navigation and page interactions on all 14 pages.
- `assets/css/site-consistency.css` — final shared design and typography layer on all 14 pages.
- `assets/css/fresh-home.css` — homepage layout and visual system.
- `assets/css/pages/*.css` — page-owned stylesheets; see `docs/ASSET-REGISTER.md` for the current exact stack.
- `favicon.svg` — site icon.
- `CNAME` — custom domain declaration.
- `robots.txt` and `sitemap.xml` — crawler discovery.
- `README.md` — repository and publishing notes.

## CSS usage audit from current HTML references

### Directly referenced by current HTML

- `assets/css/fresh-home.css`
- `assets/css/site-consistency.css`
- `assets/css/nuralam-tokens.css`
- `assets/css/site-polish.css`
- `assets/css/nuralam-interior.css`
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
- `assets/css/pages/services.css`
- `assets/css/pages/work-with-me.css`
- `assets/css/pages/work-with-me-refinements.css`
- `assets/css/pages/work-with-me-shell.css`

### Present but not directly referenced by current HTML

- `assets/css/no-black-panels.css`
- `assets/images/home/hero-portrait.png`
- `assets/nur-a-alam-portrait.jpg`

These are review-only candidates, not approved for deletion. Check CSS, JavaScript, metadata and history before changing them.

## Current page-level script references

- `assets/js/site-polish.js` is referenced by all 14 current HTML pages.
- `assets/js/fresh-home.js` is not present in the current repository tree. Earlier inventory notes describing it as an active or preserved file are superseded by this source check.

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


## Third audit — stylesheet architecture and historical classification (2026-12-09)

### Current stylesheet loading pattern

- Homepage `index.html` loads `assets/css/fresh-home.css` as its site stylesheet. It does not load the interior-page `site-polish.css` or `nuralam-interior.css` layers.
- Interior pages load their own page stylesheet, then shared tokens, then `site-polish.css`, then `nuralam-interior.css` (some pages also load a page refinement stylesheet). The shared interior layer is therefore deliberately separate from the homepage layer.
- The homepage script is `assets/js/fresh-home.js`; interior pages use `assets/js/site-polish.js`.

### Typography and cascade findings

- `fresh-home.css`: approximately 21 KB, with 62 font-size declarations found in the scan.
- `nuralam-interior.css`: approximately 11 KB, with 36 font-size declarations.
- `site-polish.css`: approximately 183 KB, with 301 font-size declarations. It contains repeated and breakpoint-specific overrides, so it is the main file to inspect carefully before any typography cleanup.
- The interior base rules set body text around 16–17px and primary navigation around 14–15px, but later declarations can override those values. Small labels and metadata are intentionally smaller; they should not be globally enlarged without checking their role.
- The homepage has a separate stylesheet and does not inherit the interior typography cascade. This explains why a single global CSS adjustment would not reliably standardize the entire site.

### Legacy candidates — evidence from Git history

- `assets/css/nuralam-homepage.css` is not loaded by the current homepage. Its latest relevant history is from the earlier homepage design/token-centralization work on 2026-12-08.
- `assets/css/pages/home.css` is also not loaded by the current homepage. Git history shows it was created during the earlier CSS extraction work on 2026-12-08; the current homepage now loads `fresh-home.css`.
- Both are now classified as **historical/legacy candidates**, but remain in the repository as preservation copies. Do not delete until the final visual and dependency comparison is complete.
- The current homepage HTML references `assets/professional-man-navy-suit-glasses.png`. The separate `assets/nur-a-alam-portrait.jpg` is not referenced by the current HTML or the CSS asset URL scan; keep it as an archived/reference asset pending final confirmation.

### Next safe action

Audit navigation markup and stylesheet order across all 12 pages, then build a page-by-page typography comparison. Do not consolidate CSS or alter menu/font styling until that comparison is complete.


## Fourth audit — navigation markup across all 12 pages (2026-12-09)

### Consistent routes and labels

All 12 page headers contain the same six primary destinations and the same external booking CTA:
Home, Work With Me, Case Studies, Insights, Free Tools, Contact, and Book a fit review. Relative links are adjusted for each folder depth and point to the expected site routes.

### Header variants

- The homepage uses `.site-header`, `.nav-shell`, `.primary-nav`, and `.menu-toggle`.
- Ten interior pages use the shared `.wrap.nav`, `.navlinks`, and `.menu` structure with the same link order and booking CTA.
- `sample-analysis/index.html` is the exception: it has no menu-toggle button. Its own mobile CSS keeps the links in a horizontally scrollable row and hides the booking CTA. This is a distinct mobile-navigation treatment, not a missing page link.
- The homepage and interior pages use different class names and different CSS/JavaScript navigation implementations. The visible labels and destinations match, but the underlying markup is not yet one shared component.

### Typography consistency finding

- The homepage's final desktop navigation rule sets menu links to 14px; the interior stylesheet's later final navigation lock sets its menu links to 15px. Mobile rules also differ by stylesheet history.
- This confirms a real source of the perceived menu typography inconsistency. The next visual pass should standardize the final computed desktop/mobile sizes and weights across both header variants, without changing the six routes or CTA.
- Do not change the sample-analysis horizontal-scroll pattern in this resource-inventory stage. Decide whether to align it with the other interior pages during the visual/accessibility pass.

### Navigation behavior

- Homepage menu JavaScript toggles `.primary-nav.is-open`, matching its homepage CSS.
- Interior shared JavaScript toggles `.navlinks.open`; the shared interior polish stylesheet includes the corresponding open-state rule.
- The sample-analysis page intentionally has no menu button and does not depend on the shared toggle interaction.

### Decision

The navigation destinations are consistent, but header markup, mobile treatment, and final typography are not fully standardized. Preserve the current links and page paths. The next safe change should be a controlled navigation/typography standardization after the full page-by-page visual comparison.


## Fifth audit — page typography overrides (2026-12-09)

### Findings

The shared interior stylesheet includes a readable base for paragraphs and lists, but page-specific selectors often have greater CSS specificity and retain smaller values. The final appearance therefore varies by page.

Examples found in page CSS:

- Case Studies index: supporting section copy is 14px; metric labels and notes are 10–12px.
- Individual CDNOW, Rossmann and Zephyr studies: explanatory copy includes 12–13px declarations; chart labels, metric labels and source notes use 10–12px.
- StockSense study: supporting copy includes 12–13px declarations; some navigation and chart labels use 10–11px.
- Blog: card paragraphs and principle copy use 14px; metadata uses 12px.
- Free Tools: tool descriptions use 13px; field labels and result notes use 10–11px.
- Sample Analysis: section and decision copy uses 12–13px; chart labels and explanatory notes use 10–11px.
- Work With Me: several lists and FAQ/supporting text use 12–14px, with some engagement details at 11px.
- Privacy: body paragraphs and lists use 14px.
- Contact: field labels and explanatory notes use 11–12px.

### Distinguish reading text from compact interface text

Not every small value should be enlarged. Chart axes, metric labels, timestamps, legal notes, field hints and footer metadata can remain compact when legible and clearly secondary. The priority is prose, card descriptions, list items, FAQ answers, form instructions and other text users need to read to understand or act.

### Safe implementation plan

1. Standardize the shared reading-text scale across all page templates.
2. Raise page-specific prose overrides where they conflict with that scale.
3. Keep chart/visualization labels, metric captions, metadata and legal disclaimers as a separate secondary scale with adequate contrast and line-height.
4. Check desktop and mobile separately, including long navigation labels and narrow cards.
5. Test every page after CSS changes; do not delete or consolidate legacy stylesheets as part of this typography fix.

No visual CSS was changed in this audit commit. This entry records the specific override patterns to guide the controlled implementation.


## Sixth audit — homepage typography correction (2026-12-09)

Implemented a targeted homepage-only reading-text adjustment in `assets/css/fresh-home.css`. Supporting section copy, service descriptions, work-card descriptions, approach steps, about copy, closing copy and specialties now use 16px with improved line-height; service list text is 15px. The homepage body uses 17px desktop / 16px mobile. Small metadata and decorative labels remain separate. Supporting links and footer navigation were raised where appropriate. The homepage stylesheet cache version was updated in `index.html`.

Interior pages already load the shared final readability rules in `site-polish.css`; this change brings the separately styled homepage closer to that reading scale without changing page content, navigation destinations, images, or layout structure. This is a source-level correction; responsive browser rendering still needs a final visual check.


## Seventh audit — Work With Me and Free Tools readability fixes (2026-12-09)

- Work With Me: raised engagement-card list items to 15px, supporting detail paragraphs to 14px, and engagement links to 14px. These were explicit page-level overrides that bypassed the shared 17px body scale.
- Free Tools: raised calculator descriptions to 16px, field labels to 13px, result helper text and notes to 12px, and the privacy explanation to 13px. These are actionable instructions and controls, so they should not be rendered at 9–11px.
- Kept compact decorative tags and calculator result values distinct; no page copy, calculator logic, navigation, imagery or URLs were changed.

The homepage, Work With Me and Free Tools have now received targeted source-level typography corrections. Remaining compact chart labels, metric captions and source annotations on case-study/report pages are retained as data-visualization metadata rather than body prose. A responsive browser visual pass is still required before describing the typography work as fully verified.


## Eighth audit — remaining page-level readability exceptions (2026-12-09)

Reviewed the remaining case-study, Insights, Sample Analysis, Contact and Privacy templates against the shared interior reading rules.

Targeted corrections:
- Case Studies overview: enlarged the explanatory hero aside and portfolio-process step copy to 15px, improved its process footer, and raised card action links to 13px. Compact metric captions and chart labels remain intentionally secondary.
- Insights: enlarged editorial card decision prompts to 15px and text links/buttons to 14px.
- Contact: enlarged the consent instruction to 14px with improved line-height.

The shared interior stylesheet already raises ordinary paragraph/list prose, including case-study methodology and limitations, Sample Analysis readouts and Privacy content. Small chart axes, metric labels, timestamps and compact data annotations remain separate from prose.

No HTML content, navigation destinations, calculator logic, imagery, or published URLs were changed. These are source-level CSS corrections; live responsive browser verification remains outstanding.


## Ninth audit — page-by-page repository organisation (2026-12-09)

The repository now has a dedicated page-to-resource map and asset register under `docs/`. The root README links to these documents. The published HTML paths have deliberately not been moved: the page folders and URLs remain stable while ownership and dependencies are documented explicitly.

The current scan confirms that all 12 HTML pages include a menu toggle and load `assets/js/site-polish.js`. This supersedes the earlier fourth-audit note that described Sample Analysis as having no menu toggle; that note reflected an earlier source state.

The StockSense page previously depended on two image URLs hosted in the separate `nur-alam-analytics/stocksense` repository. Both images have been copied into `assets/images/case-studies/stocksense/` in this repository, and the StockSense HTML now references the local copies. New-Website is therefore the source for those published chart assets.

Review-only files remain preserved: `assets/css/nuralam-homepage.css`, `assets/css/pages/home.css`, `assets/js/fresh-home.js`, and `assets/nur-a-alam-portrait.jpg`. No unverified deletion or page-path move was made.


## Tenth audit — Home page resource organisation (2026-12-09)

Completed the first page in the page-by-page sequence. The homepage remains at `index.html`. Its active stylesheet stack is `assets/css/fresh-home.css` then `assets/css/site-consistency.css`; its active navigation script is `assets/js/site-polish.js`. The old `assets/js/fresh-home.js` is not referenced by the current homepage and remains preserved as review-only.

Moved the homepage portrait from the root of `assets/` to `assets/images/home/hero-portrait.png` and updated the homepage image reference. The homepage now has a clear page-owned image location. No public URL, navigation destination, booking link, page content, or section anchor was intentionally changed.


## Eleventh audit — Work With Me page ownership (2026-12-09)

Completed the second page in the page-by-page sequence. Added `docs/pages/WORK-WITH-ME.md` to record its ten-section structure, exact stylesheet order, shared JavaScript dependency, lack of page-owned images, and safe maintenance boundaries. No page content, public route, stylesheet ordering, or visual styles were changed during this documentation pass.


## Twelfth audit — Case Studies overview ownership (2026-12-09)

Added `docs/pages/CASE-STUDIES.md` to record the overview page's stylesheet stack, shared navigation script, three-section structure, and links to the four detail pages. No published page route, page content, or visual styles were changed in this documentation pass.


## Tenth audit — shared brand identity and cache refresh (2026-12-09)

- Work With Me header and footer now use the same Nuralam Analytics monogram and wordmark as the homepage instead of the older text-only “NUR A ALAM.” treatment.
- Added the shared brand-mark and wordmark rules to the canonical `assets/css/site-consistency.css` layer, which remains the last stylesheet on the page.
- Refreshed the shared stylesheet cache key from `20261209-v4` to `20261209-v5` on all 12 published HTML entry pages so browsers request the updated shared CSS rather than a cached copy.
- No page URLs, navigation destinations, service copy, or page layouts were changed.

GitHub source verification is complete. The latest Pages deployment was queued when checked; live desktop/mobile visual verification remains outstanding.


## Sixth audit — full source consistency review (2026-12-12)

### Confirmed and corrected

- The current source contains 14 published HTML pages, including the Services page. The current sitemap contains exactly those 14 page URLs.
- The repository guide, page resource map and asset register have been updated to include Services and the current stylesheet/script loading order.
- The Privacy Policy previously described an on-page enquiry form and FormSubmit, but the Contact page currently offers email and an external booking link. The policy now describes the actual email and booking flow.
- The Sample Analysis footer now includes the Services route and booking link used by the rest of the site.
- The Insights page's featured article heading now follows the H1 with an H2, preserving its smaller visual scale.
- Two case-study links previously targeted the missing `#areas-of-work` fragment on Work With Me. They now point to the existing `#engagements` section.
- The shared navigation script now toggles both `open` and `is-open` classes so it matches the two state selectors used by the current styles.

### Source checks

- All 14 pages have a canonical URL, page title, meta description, viewport declaration, favicon reference and a working skip-link target.
- JSON-LD blocks parsed successfully where present.
- Heading levels were checked; the Insights page heading skip was corrected.
- The sitemap and CNAME match the current custom domain. `robots.txt` points to the sitemap.
- Local page routes and the repaired in-page anchors were checked against the current source tree.
- CSS files checked have balanced opening and closing braces.

### Remaining risks and checks

- The homepage portrait PNG is approximately 4.6 MB. Three homepage service visuals are approximately 1.5–1.6 MB each. These are strong candidates for responsive WebP/AVIF optimisation, but replacement assets should be visually compared before deployment.
- The shared `site-consistency.css` is approximately 133 KB and contains many accumulated overrides. It is a maintainability and regression risk; consolidate only after computed-style and responsive visual comparisons.
- The homepage has no explicit Open Graph image metadata. Social previews may therefore use a platform-selected image or text-only preview.
- Static source checks cannot confirm actual browser rendering, mobile menu operation, hover/focus states, image loading, layout shifts, Core Web Vitals or successful GitHub Pages deployment. These still require a live browser check.


## Full-site audit — 12 December 2026

### Portfolio integrity

- Removed the Zephyr churn exercise from the homepage selected-work cards and public Case Studies index because the detail page itself states that dataset provenance and the churn event horizon are undocumented.
- Kept the original Zephyr route and supporting assets intact for reference, added a visible publication-status notice, set `noindex,follow`, and removed the route from `sitemap.xml`.
- Updated the Case Studies overview count, ordering, structured data and public descriptions to reflect the four remaining studies.
- The remaining public portfolio studies document their source data and analysis limitations. No client results or unverified commercial uplift claims were added.

### Site-wide checks

- Checked all 14 HTML entry pages for local stylesheet, script and image references against the repository tree; referenced local resources resolve.
- Checked local navigation and in-page anchors, image alt attributes, canonical metadata, sitemap coverage and the shared navigation script references.
- Confirmed the Contact page offers working email and booking links and accurately discloses that it does not currently collect an on-page enquiry form.
- Updated the privacy notice to describe the current local image hosting and Google Fonts dependency more accurately.
- Kept public page paths, custom-domain configuration, existing project assets and shared navigation behaviour intact.

### Remaining live verification

- The live domain could not be rendered by the available browser inspection service during this audit. Desktop/mobile visual QA, real-device keyboard checks and an end-to-end booking/email test remain required after GitHub Pages publishes the changes.
