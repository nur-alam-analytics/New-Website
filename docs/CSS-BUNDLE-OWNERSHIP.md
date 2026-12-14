# CSS bundle ownership

The site uses six generated CSS bundles. Four are page entry bundles; two are shared interior foundations. Bundling reduces stylesheet requests while preserving the original source order and cascade. It does **not** mean the source CSS has been fully deduplicated.

## Build and verify

Run from the repository root:

```sh
node scripts/build-css-bundles.mjs
node scripts/build-css-bundles.mjs --check
```

The default command rebuilds every generated bundle. The `--check` command is read-only: it verifies that every declared source exists, no bundle lists the same source twice, and each generated file exactly matches its ordered source list.

Do not edit generated bundles directly. Edit the source stylesheets listed in the build script, then regenerate all bundles. Keep each source list in its existing order: later files intentionally override earlier declarations.

## Page entry points

- `index.html` loads `assets/css/homepage-bundle.css`.
- `work-with-me/index.html` loads `assets/css/work-with-me-bundle.css`.
- `services/index.html` loads `assets/css/services-bundle.css`.
- `sample-analysis/index.html` loads `assets/css/sample-analysis-bundle.css`.
- `sample-diagnostic/` and `customer-economics-dashboard/` use `assets/css/site-core-bundle.css`.
- `case-studies/zephyr/`, `contact/`, `blog/`, `free-ecom-tools/`, and `privacy/` use `assets/css/site-foundation-bundle.css` after their page-specific CSS.
- Case Studies overview and story pages retain their page-owned stylesheets and shared Case Studies layer.
- Other informational pages retain their page-specific stylesheet stacks until their selectors and responsive dependencies have been audited.

## Known structural debt

The generated bundles preserve legacy source files such as `site-consistency.css` and `site-polish.css`. Those files contain accumulated overrides and repeated selectors. Some repetition is intentional across breakpoints; some is historical layering. Do not remove repeated selectors or broad rules without checking their media-query context and every page that imports the source.

The next safe refactoring stage is to separate homepage-only rules from shared interior rules, then consolidate the remaining global design tokens and navigation states. That work requires page-by-page responsive and visual checks; this delivery-layer change does not claim it is complete.

## Legacy asset cleanup

Ten CSS files with no page references, no code-search references, and no documentation ownership were removed. Documented legacy resources were retained rather than deleted solely because they are not currently linked.

## Scope and safeguards

Preserve page-specific chart geometry, animations, reduced-motion behaviour, responsive rules, and data visualisations when making future changes. Confirm the generated bundles with `--check` after every source edit.


## Homepage-only rule separation (2026-12-14)

The shared `site-consistency.css` layer no longer carries rules scoped exclusively to `body.home-page`. The homepage loads its own dedicated bundle and does not import the shared interior foundation; the other pages that import the shared layer do not use the `home-page` body class. Homepage-only selectors were therefore dead code in this shared source. The cleanup removed those selectors while retaining non-homepage selectors from mixed selector groups, including shared footer and focus states. The generated `site-core`, `site-foundation`, `sample-analysis`, and `work-with-me` bundles were regenerated with the updated source in its original cascade position. Page-specific styling and chart rules were not intentionally changed.

## Shared brand accent and navigation alignment (2026-12-14)

The canonical `brand-system.css` layer now uses violet (`#7c3aed`) for shared accent, active-navigation, hover, and focus states, with orange (`#ff9a3d`) retained as the secondary accent token. The legacy royal-blue values were removed from this canonical layer. The source was propagated to the homepage, Sample Analysis, site-core, site-foundation, and Work With Me generated bundles without changing page-specific chart rules or layout selectors. Cache keys were refreshed on pages using those bundles. Services retains its page-owned violet/orange treatment.


## Shared interior token alignment (2026-12-14)

The legacy token aliases in `nuralam-tokens.css` and the shared brand tokens in `site-consistency.css` and `premium-brand-refresh.css` now use violet (`#7c3aed`) as the primary accent and orange (`#ff9a3d`) as the secondary accent. Shared navigation, focus, button-hover, link, and generic primary-fill rules were aligned to the same palette. The four generated bundles that include these sources (`sample-analysis`, `site-core`, `site-foundation`, and `work-with-me`) were regenerated, and their page cache keys were refreshed. Service chart series definitions and chart-specific styles in `site-polish.css` and `premium-brand-refresh.css` were intentionally left unchanged; this pass targets shared brand tokens and chrome, not data-series colour semantics.
