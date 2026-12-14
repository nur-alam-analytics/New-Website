# Site-wide structure audit

**Audit date:** 14 December 2026  
**Repository:** `nur-alam-analytics/New-Website`  
**Baseline:** `5434023fb96b05031d6ea7022aba7117775a8a07`

## Scope and checks

The audit covered all 16 HTML pages in the repository, their linked local stylesheets and scripts, the shared navigation and footer markup, and the active CSS foundations.

- Checked local `href` and `src` references against the repository tree: no missing internal targets were found.
- Counted stylesheet stacks and compared repeated header/footer markup.
- Identified CSS files that were not loaded by any HTML page and were not referenced by the resource documentation.
- Preserved page-owned layouts, analytical charts, dashboards, and interactive scripts.

## Current page stylesheet footprint

| Page | Stylesheets |
|---|---:|
| Home | 24 |
| Work With Me | 14 |
| Sample Analysis | 8 |
| Services | 6 |
| Blog, Contact, Free E-commerce Tools, Privacy, Case Studies Zephyr | 5 each |
| Case Studies overview and four current story pages | 3 each |
| Sample Diagnostic and Customer Economics Dashboard | 3 each |

Counts above include the new shared shell stylesheet. Before that addition, the homepage and Work With Me page had 23 and 13 stylesheets respectively. They remain the largest stacks. These are the highest-priority candidates for a controlled cascade refactor, but their active rules must be consolidated without changing order or breaking motion, charts, responsive layouts, or page-specific sections.

## Structural inconsistencies found

1. **Competing brand foundations.** The repository contains older blue/teal design rules, newer orange/violet rules, and page-specific theme layers. In particular, `brand-system.css`, `premium-brand-refresh.css`, `site-consistency.css`, and `site-wide-design-unification.css` do not yet form one clearly owned design foundation.
2. **Header variants.** The 16 pages currently contain 10 distinct header-markup variants. Older routes do not all use the same header classes and shell structure as the homepage.
3. **Footer variants.** The 16 pages currently contain 7 distinct footer-markup variants. The homepage and Case Studies pages share one footer, while Services, Work With Me, legacy content pages, and portfolio tools use variants.
4. **CSS ownership is unclear.** Some stylesheets are page-owned; others are broad override layers. The homepage and Work With Me stacks are especially difficult to audit because later files repeatedly refine earlier rules.
5. **Case Studies improvement.** The five current Case Studies pages now share a common brand stylesheet. Their individual layouts and charts remain page-specific.

## Cleanup completed in this phase

Removed 10 confirmed unreferenced legacy stylesheets from the repository:

- `case-studies-final-consistency.css`
- `case-studies-homepage-parity.css`
- `case-studies-unified-theme.css`
- `case-study-homepage-theme.css`
- `case-study-storytelling.css`
- `services-finish.css`
- `services-foundation.css`
- `services-hero-conversion.css`
- `services-page-shell.css`
- `services-upgrade.css`

None of these files was linked from the 16 HTML pages or referenced by the resource documents inspected. The active Services and Case Studies stylesheets were not removed. The existing page content, analytical charts, dashboards, and interaction scripts were preserved.

A canonical site shell is now applied to all 16 HTML pages:
- One shared header structure and navigation order, with the correct active route where applicable.
- One shared footer structure and link hierarchy.
- Consistent CTA accessibility text and decorative-arrow handling.
- One final shared stylesheet, `assets/css/site-shell.css`, controls header/footer layout, contrast, responsive navigation, focus states, and mobile footer layout.
- Page-specific footer descriptors remain in the bottom line, including synthetic-data disclosures on the educational portfolio pages.

The shared shell is source-validated on all 16 pages. Browser-rendered and device-level validation is still required before treating the visual refactor as complete.

## Remaining structural work

### Phase 2 — shared site shell
- Completed in this branch across all 16 HTML pages.
- One canonical header/footer structure, shared CSS, route-aware active navigation, and preserved page-specific footer descriptors.

### Phase 3 — CSS foundations and ownership
- Establish one authoritative token layer for typography, colour, surfaces, spacing, borders, and focus states.
- Remove conflicting legacy palette declarations only after checking page-owned overrides.
- Reduce the homepage and Work With Me cascade in controlled groups.
- Keep layout, animation, chart and data-visualisation rules with their owning page/component.

### Phase 4 — responsive and accessibility validation
- Check mobile navigation, focus visibility, reduced-motion behaviour, contrast, overflow, chart sizing, and footer layout.
- Validate all local links and assets again after each structural change.
- Perform rendered-browser checks before declaring visual consistency complete.

## Verification limitation

This audit is source-level. No rendered-browser screenshots or cross-device visual tests were available during this pass. Therefore, it does not claim that every page is visually verified or that all legacy styling has already been removed.
