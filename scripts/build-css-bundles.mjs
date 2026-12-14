import { readFile, writeFile } from "node:fs/promises";

const checkOnly = process.argv.includes("--check");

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

const staleBundles = [];

for (const [output, sources] of Object.entries(bundles)) {
  const duplicateSources = sources.filter((source, index) => sources.indexOf(source) !== index);
  if (duplicateSources.length) {
    throw new Error(`${output} lists duplicate source(s): ${duplicateSources.join(", ")}`);
  }

  const sections = await Promise.all(
    sources.map(async (source) => {
      const css = await readFile(source, "utf8");
      return `/* === Preserved source: ${source} === */\n${css}`;
    }),
  );
  const expected = sections.join("\n");

  if (checkOnly) {
    let actual;
    try {
      actual = await readFile(output, "utf8");
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }

    if (actual !== expected) {
      staleBundles.push(output);
      process.stdout.write(`STALE ${output}\n`);
    } else {
      process.stdout.write(`Verified ${output} (${sources.length} ordered sources).\n`);
    }
  } else {
    await writeFile(output, expected, "utf8");
    process.stdout.write(`Built ${output} from ${sources.length} ordered stylesheets.\n`);
  }
}

if (checkOnly && staleBundles.length) {
  throw new Error(`Generated CSS bundle(s) are missing or stale: ${staleBundles.join(", ")}. Run node scripts/build-css-bundles.mjs to rebuild them.`);
}
