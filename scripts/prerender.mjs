import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import {
  render,
  routes,
  pageMeta,
  SITE,
  structuredData,
} from "../.prerender/entry-server.js";
const template = await readFile("dist/index.html", "utf8");
const escape = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
for (const route of [...routes, "/404"]) {
  const m = pageMeta(route),
    title = escape(m.title),
    desc = escape(m.description),
    url = SITE + route;
  const head = `<title>${title}</title><meta name="description" content="${desc}"/><meta name="robots" content="${m.noindex ? "noindex,follow" : "index,follow"}"/><link rel="canonical" href="${url}"/><meta property="og:title" content="${title}"/><meta property="og:description" content="${desc}"/><meta property="og:url" content="${url}"/><meta property="og:type" content="${route.startsWith("/resources/") ? "article" : "website"}"/><meta property="og:site_name" content="FluxIQ Data"/><meta property="og:image" content="${SITE}/social-card.png"/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content="${title}"/><meta name="twitter:description" content="${desc}"/><meta name="twitter:image" content="${SITE}/social-card.png"/><script id="site-schema" type="application/ld+json">${JSON.stringify(structuredData(route)).replaceAll("<", "\\u003c")}</script>`;
  const file = join(
    "dist",
    route === "/" ? "index.html" : route.slice(1) + ".html",
  );
  await mkdir(join(file, ".."), { recursive: true });
  await writeFile(
    file,
    template
      .replace("<!--app-head-->", head)
      .replace("<!--app-html-->", render(route)),
  );
}
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((r) => `<url><loc>${SITE + r}</loc></url>`).join("")}</urlset>\n`,
);
// Template demo pages are not part of the public marketing site.
await rm("dist/monoline-full", { recursive: true, force: true });
console.log(
  `Prerendered ${routes.length} pages and a 404 page; sitemap generated.`,
);
