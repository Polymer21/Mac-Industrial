import assert from "node:assert/strict";
import test from "node:test";
import { serviceRequestMailto } from "../src/lib/mailto.ts";

test("service request builds a prefilled mailto and nothing else", () => {
  const href = serviceRequestMailto({
    name: "Ada Lovelace",
    company: "Analytical",
    contact: "ada@example.com",
    message: "Band saw is down.",
  });
  const url = new URL(href);
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, "thoyt70@gmail.com");
  assert.equal(url.searchParams.get("subject"), "Service request");
  const body = url.searchParams.get("body");
  assert.match(body, /Name: Ada Lovelace/);
  assert.match(body, /Company: Analytical/);
  assert.match(body, /Phone or email: ada@example.com/);
  assert.match(body, /Band saw is down\./);
  assert.doesNotMatch(href, /formspree|typeform|getform|supabase/i);
});
