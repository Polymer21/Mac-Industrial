import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";

const page = "dist/index.html";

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
