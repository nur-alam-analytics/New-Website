# CSS bundle ownership

The homepage, Work With Me, Services, and Sample Analysis pages use generated, ordered CSS bundles to reduce stylesheet requests without changing the original cascade.

## Build

Run from the repository root:

```sh
node scripts/build-css-bundles.mjs
```

Do not edit the generated bundles directly. Edit the source stylesheets listed in the build script, then regenerate all bundles. Keep each source list in its existing order: later files intentionally override earlier declarations.

## Page entry points

- `index.html` loads `assets/css/homepage-bundle.css`.
- `work-with-me/index.html` loads `assets/css/work-with-me-bundle.css`.
- `services/index.html` loads `assets/css/services-bundle.css`.
- `case-studies/zephyr/`, `contact/`, `blog/`, `free-ecom-tools/`, and `privacy/` use `assets/css/site-foundation-bundle.css` after their page-specific CSS.
- `sample-analysis/` uses one generated `assets/css/sample-analysis-bundle.css` containing its page styles followed by the shared interior layers.
- `sample-diagnostic/` and `customer-economics-dashboard/` use `assets/css/site-core-bundle.css`.
- Case Studies overview and story pages retain their page-owned stylesheets and shared layers.
- Other informational pages retain their page-specific stylesheet stacks until their selectors and responsive dependencies have been audited.

## Legacy asset cleanup

Ten CSS files with no page references, no code-search references, and no documentation ownership were removed. Documented legacy resources were retained rather than deleted solely because they are not currently linked.

## Scope and safeguards

This is a delivery-layer consolidation, not a claim that the underlying CSS has been fully deduplicated. The original source files remain available for controlled refactoring. Preserve page-specific chart geometry, animations, reduced-motion behaviour, responsive rules, and data visualisations when making future changes.
