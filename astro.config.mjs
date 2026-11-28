import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";

/**
 * Pages prerender to static HTML. Same Astro 5 + Vercel adapter setup as
 * Polymer21/sideBiteSites. No serverless routes in this brochure.
 */
export default defineConfig({
  output: "static",
  adapter: vercel(),
  build: {
    format: "directory",
  },
});
