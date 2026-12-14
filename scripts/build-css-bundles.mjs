import { readFile, writeFile } from "node:fs/promises";

const bundles = {
  "assets/css/homepage-bundle.css": [
    "assets/css/fresh-home.css",
    "assets/css/homepage-clean.css",
    "assets/css/hero-premium.css",
    "assets/css/services-premium.css",
    "assets/css/premium-conversion-details.css",
    "assets/css/homepage-layout-rhythm.css",
    "assets/css/brand-system.css",
    "assets/css/homepage-brand-refinement.css",
    "assets/css/homepage-editorial.css",
    "assets/css/homepage-motion.css",
    "assets/css/homepage-premium-motion-v2.css",
    "assets/css/homepage-client-dashboard.css",
    "assets/css/homepage-black-neon.css",
    "assets/css/orbit-core-contrast.css",
    "assets/css/homepage-final-contrast.css",
    "assets/css/customer-journey-motion.css",
    "assets/css/customer-journey-data-story.css",
    "assets/css/interactive-analytics-questions.css",
    "assets/css/brand-dark-violet.css",
    "assets/css/footer-pure-black.css",
    "assets/css/site-wide-design-unification.css",
    "assets/css/consistent-typography-scale.css",
    "assets/css/home-dashboard-alignment.css",
  ],
  "assets/css/services-bundle.css": [
    "assets/css/pages/services-homepage-aligned.css",
    "assets/css/brand-dark-violet.css",
    "assets/css/footer-pure-black.css",
    "assets/css/site-wide-design-unification.css",
    "assets/css/consistent-typography-scale.css",
  ],
  "assets/css/sample-analysis-bundle.css": [
    "assets/css/pages/sample-analysis.css",
    "assets/css/nuralam-tokens.css",
    "assets/css/site-polish.css",
    "assets/css/nuralam-interior.css",
    "assets/css/site-consistency.css",
    "assets/css/premium-brand-refresh.css",
    "assets/css/brand-system.css",
  ],
  "assets/css/site-core-bundle.css": [
    "assets/css/site-consistency.css",
    "assets/css/brand-system.css",
  ],
  "assets/css/site-foundation-bundle.css": [
    "assets/css/site-consistency.css",
    "assets/css/premium-brand-refresh.css",
    "assets/css/brand-system.css",
  ],
  "assets/css/work-with-me-bundle.css": [
    "assets/css/pages/work-with-me.css",
    "assets/css/pages/work-with-me-refinements.css",
    "assets/css/pages/work-with-me-shell.css",
    "assets/css/site-consistency.css",
    "assets/css/premium-brand-refresh.css",
    "assets/css/premium-conversion-details.css",
    "assets/css/pages/work-with-me-homepage-match.css",
    "assets/css/brand-system.css",
    "assets/css/pages/work-with-me-profile.css",
    "assets/css/footer-pure-black.css",
    "assets/css/site-wide-design-unification.css",
    "assets/css/consistent-typography-scale.css",
    "assets/css/work-with-me-theme-alignment.css",
  ],
};

for (const [output, sources] of Object.entries(bundles)) {
  const sections = await Promise.all(
    sources.map(async (source) => {
      const css = await readFile(source, "utf8");
      return `/* === Preserved source: ${source} === */\n${css}`;
    }),
  );
  await writeFile(output, sections.join("\n"), "utf8");
  process.stdout.write(`Built ${output} from ${sources.length} ordered stylesheets.\n`);
}
