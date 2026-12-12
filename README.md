# Nuralam Analytics Website

Public website for Nuralam Analytics, published with GitHub Pages at https://nuralamanalytics.com.

## Source of truth

This repository (`nur-alam-analytics/New-Website`, branch `main`) is the only working and publishing source for the website. Make all website edits here. If a resource is needed from another repository, copy it into this repository first and update the page to use the local copy.

## Site page routes

The HTML paths are intentionally kept stable:

The Zephyr exploratory churn exercise remains at its original route for reference, but is unlisted, marked `noindex`, and excluded from the sitemap until its dataset provenance and prediction horizon are documented.

- `index.html` — Home
- `work-with-me/index.html` — Work With Me
- `services/index.html` — Services
- `case-studies/index.html` — Case Studies overview
- `case-studies/repeat-revenue/index.html` — Repeat Revenue & Retention
- `case-studies/cdnow/index.html` — CDNOW
- `case-studies/rossmann/index.html` — Rossmann
- `case-studies/stocksense/index.html` — StockSense
- `case-studies/zephyr/index.html` — retained exploratory churn exercise (unlisted and `noindex` pending data-provenance verification)
- `blog/index.html` — Insights / Blog
- `free-ecom-tools/index.html` — Free Tools
- `sample-analysis/index.html` — Sample Analysis
- `contact/index.html` — Contact
- `privacy/index.html` — Privacy

## Repository guide

- `assets/css/` — shared site stylesheets and design tokens
- `assets/css/pages/` — page-owned stylesheets
- `assets/js/` — shared site behaviour
- `assets/images/` — page-owned images and charts
- `docs/PAGE-BY-PAGE-RESOURCE-MAP.md` — exact page-to-file ownership and stylesheet loading order
- `docs/ASSET-REGISTER.md` — active shared assets, page-specific assets and review-only legacy candidates
- `PUBLISHED-RESOURCES.md` — audit history and publishing inventory
- `CNAME` — custom domain
- `robots.txt` and `sitemap.xml` — crawler discovery

## How to work on the website

1. Open the page's HTML path in the page map.
2. Check that page's exact CSS loading order before changing styles.
3. Keep page-specific edits in that page's stylesheet.
4. Change shared styles only when the rule genuinely applies across pages.
5. Check all 14 pages after a shared change.
6. Preserve current public paths and do not delete review-only files without dependency checks.
7. Verify the GitHub Pages deployment before describing a change as published.

## Content integrity

Portfolio studies use public datasets or explicitly fictionalised scenarios. They are not presented as client engagements, realised savings, or guaranteed business outcomes. Update claims only when supporting evidence is available.
