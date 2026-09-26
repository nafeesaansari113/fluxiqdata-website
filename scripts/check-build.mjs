import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { routes, SITE } from "../.prerender/entry-server.js";
const titles = new Set();
for (const path of routes) {
  const file = "dist/" + (path === "/" ? "index" : path.slice(1)) + ".html";
  const html = await readFile(file, "utf8");
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${path}: one h1`);
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert.ok(title && !titles.has(title), `${path}: unique title`);
  titles.add(title);
  assert.ok(
    html.includes(`rel="canonical" href="${SITE + path}"`),
    `${path}: canonical`,
  );
  assert.ok(!html.includes("noindex"), `${path}: indexable`);
  const schema = JSON.parse(
    html.match(
      /<script id="site-schema" type="application\/ld\+json">(.*?)<\/script>/s,
    )[1],
  );
  assert.equal(schema["@context"], "https://schema.org");
  for (const [, href] of html.matchAll(/href="(\/[^"?#]*)(?:[^" ]*)?"/g)) {
    if (href.startsWith("/assets/") || href === "/favicon.svg")
      await access("dist" + href);
    else assert.ok(routes.includes(href), `${path}: broken link ${href}`);
  }
  assert.ok(!html.includes("monoline-full"), `${path}: no template styles`);
}
const sitemap = await readFile("dist/sitemap.xml", "utf8");
assert.equal((sitemap.match(/<loc>/g) || []).length, routes.length);
for (const path of routes)
  assert.ok(sitemap.includes(`<loc>${SITE + path}</loc>`));
const missing = await readFile("dist/404.html", "utf8");
assert.ok(missing.includes("noindex,follow"));
await access("dist/social-card.png");
await access("dist/logo.svg");
console.log(
  `PASS: ${routes.length} HTML pages, unique titles, headings, canonicals, schema, internal links, sitemap and 404.`,
);
