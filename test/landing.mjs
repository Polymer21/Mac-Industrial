import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import test from "node:test";

const page = "dist/index.html";
const base = "/Mac-Industrial/";

test("built page keeps the brief copy, links, and palette", () => {
  assert.ok(existsSync(page), "run npm run build before tests");
  const html = readFileSync(page, "utf8");

  assert.match(html, /data-palette="hoyt-industrial"/);
  assert.match(html, /Keep your shop running\./);
  assert.match(html, /Fix it right the first time\./);
  assert.match(html, /\[YRS\]/);
  assert.match(html, /\[Photo placeholder: Current job 1\]/);
  assert.match(html, /\[Photo placeholder: Previous job 3\]/);
  assert.match(html, /tel:8018986529/);
  assert.match(html, /mailto:thoyt70@gmail.com/);
  assert.match(html, /© 2026 Tim Hoyt/);
  assert.doesNotMatch(html, /Sidebite/);
  assert.doesNotMatch(html, /#426849/i);
  assert.doesNotMatch(html, /formspree|typeform|getform/i);
});

test("built assets and links sit under the GitHub Pages base", () => {
  assert.ok(existsSync(page), "run npm run build before tests");
  const html = readFileSync(page, "utf8");
  const urls = [];
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) urls.push(match[1]);
  for (const match of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of match[1].split(",")) urls.push(part.trim().split(/\s+/)[0]);
  }

  const rooted = urls.filter((url) => url.startsWith("/"));
  assert.ok(rooted.length > 0, "expected rooted asset urls");
  for (const url of rooted) {
    assert.ok(url.startsWith(base), `${url} is missing the /Mac-Industrial/ base`);
  }
  assert.ok(rooted.some((url) => url.startsWith(`${base}fonts/fonts.css`)));
  assert.ok(rooted.some((url) => url.startsWith(`${base}favicon.png`)));
  assert.ok(rooted.some((url) => url.includes("/_astro/") && url.includes("logo")));
  assert.ok(rooted.some((url) => url.includes("/_astro/") && /shop-hero/.test(url)));

  assert.ok(existsSync("dist/.nojekyll"));
  assert.ok(existsSync("dist/fonts/fonts.css"));
  assert.ok(readdirSync("dist/fonts").some((name) => name.endsWith(".woff2")));

  const cssFiles = readdirSync("dist/_astro").filter((name) => name.endsWith(".css"));
  assert.ok(cssFiles.length > 0);
  for (const name of cssFiles) {
    const css = readFileSync(`dist/_astro/${name}`, "utf8");
    assert.doesNotMatch(css, /#426849/i);
  }
});
