import { SITE, services, industries, guides, pageMeta } from "./site";
export function structuredData(path) {
  const org = {
    "@type": "Organization",
    "@id": SITE + "/#organization",
    name: "FluxIQ Data",
    url: SITE,
    logo: SITE + "/logo.svg",
    email: "hello@fluxiqdata.com",
  };
  const website = {
    "@type": "WebSite",
    "@id": SITE + "/#website",
    url: SITE,
    name: "FluxIQ Data",
    publisher: { "@id": org["@id"] },
  };
  const meta = pageMeta(path);
  const graph = [
    org,
    website,
    {
      "@type": "WebPage",
      "@id": SITE + path + "#page",
      url: SITE + path,
      name: meta.title,
      description: meta.description,
      isPartOf: { "@id": website["@id"] },
    },
  ];
  const service =
    services.find((s) => path === "/services/" + s.slug) ||
    industries.find((s) => path === "/services/" + s.slug);
  if (service)
    graph.push({
      "@type": "Service",
      name: service.title,
      description: service.description || service.summary,
      url: SITE + path,
      provider: { "@id": org["@id"] },
    });
  const guide = guides.find((g) => path === "/resources/" + g.slug);
  if (guide)
    graph.push({
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      author: { "@id": org["@id"] },
      publisher: { "@id": org["@id"] },
      mainEntityOfPage: SITE + path,
    });
  if (path !== "/" && !meta.noindex) {
    const parent = service
      ? { name: "Services", path: "/services" }
      : guide
        ? { name: "Resources", path: "/resources" }
        : null;
    const parts = [
      { name: "Home", path: "/" },
      ...(parent ? [parent] : []),
      { name: meta.title.replace(" | FluxIQ Data", ""), path },
    ];
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: parts.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        item: SITE + p.path,
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
