import { defineConfig } from "astro/config";

/**
 * GitHub Pages project site. No custom domain yet, so the site root is the
 * repository path under polymer21.github.io.
 */
export default defineConfig({
  site: "https://polymer21.github.io",
  base: "/Mac-Industrial",
  output: "static",
  build: {
    format: "directory",
  },
});
