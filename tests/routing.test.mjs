import assert from "node:assert/strict";
import test from "node:test";

const baseUrl = process.env.TEST_BASE_URL || "http://localhost:3000";

test("French pages use unprefixed URLs and Arabic pages retain their prefix", async () => {
  for (const path of ["/", "/contact", "/specialites/dermatologie-medicale/acne", "/ar", "/ar/contact"]) {
    const response = await fetch(`${baseUrl}${path}`, { redirect: "manual" });
    assert.equal(response.status, 200, path);
  }
});

test("old French URLs redirect permanently without losing query parameters", async () => {
  for (const [path, destination] of [
    ["/fr", "/"],
    ["/fr/contact?test=oui", "/contact?test=oui"],
    ["/fr/specialites/dermatologie-medicale/acne", "/specialites/dermatologie-medicale/acne"],
  ]) {
    const response = await fetch(`${baseUrl}${path}`, { redirect: "manual" });
    assert.equal(response.status, 308, path);
    assert.equal(response.headers.get("location"), destination, path);
  }
});

test("canonical URLs, language alternates and sitemap use public URLs", async () => {
  const response = await fetch(`${baseUrl}/contact`);
  const html = await response.text();
  assert.match(html, /rel="canonical" href="https:\/\/dermazanouni\.ma\/contact"/);
  assert.match(html, /hrefLang="ar-MA" href="https:\/\/dermazanouni\.ma\/ar\/contact"/);

  const sitemap = await (await fetch(`${baseUrl}/sitemap.xml`)).text();
  assert.match(sitemap, /<loc>https:\/\/dermazanouni\.ma\/contact<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/dermazanouni\.ma\/ar\/contact<\/loc>/);
  assert.doesNotMatch(sitemap, /https:\/\/dermazanouni\.ma\/fr(?:\/|<)/);
});

test("assets, missing pages and WhatsApp booking keep working", async () => {
  assert.equal((await fetch(`${baseUrl}/images/embleme.webp`)).status, 200);
  assert.equal((await fetch(`${baseUrl}/inexistant`)).status, 404);
  const response = await fetch(`${baseUrl}/rendez-vous`, { redirect: "manual" });
  assert.equal(response.status, 307);
  assert.match(response.headers.get("location") || "", /^https:\/\/wa\.me\/212663330653\?text=/);
});
