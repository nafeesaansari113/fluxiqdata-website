import { useEffect } from "react";
import { SITE } from "../data/site";
import { structuredData } from "../data/metadata";
export default function SEO({ title, description, path, noindex }) {
  useEffect(() => {
    document.title = title;
    const set = (key, value, attribute = "name") => {
      let el = document.head.querySelector(`meta[${attribute}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attribute, key);
        document.head.appendChild(el);
      }
      el.content = value;
    };
    set("description", description);
    set("robots", noindex ? "noindex,follow" : "index,follow");
    for (const [key, value] of Object.entries({
      "og:title": title,
      "og:description": description,
      "og:url": SITE + path,
      "og:type": path.startsWith("/resources/") ? "article" : "website",
      "og:site_name": "FluxIQ Data",
      "og:image": SITE + "/social-card.png",
    }))
      set(key, value, "property");
    set("twitter:card", "summary_large_image");
    set("twitter:title", title);
    set("twitter:description", description);
    set("twitter:image", SITE + "/social-card.png");
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = SITE + path;
    let schema = document.getElementById("site-schema");
    if (!schema) {
      schema = document.createElement("script");
      schema.id = "site-schema";
      schema.type = "application/ld+json";
      document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify(structuredData(path));
  }, [title, description, path, noindex]);
  return null;
}
