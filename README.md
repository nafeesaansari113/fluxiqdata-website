# FluxIQ Data

Responsive React marketing website with a custom FluxIQ identity, six core service pages, the existing 19 industry service URLs, example workflows and practical research guides.

## Develop and build

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run check:build
```

The build creates the client assets, renders all 35 known routes to HTML, adds per-page metadata and structured data, generates a sitemap, and produces a noindex 404 page. `dist/` is the deployment output; `.prerender/` is temporary build output. Page content is present before JavaScript runs. React hydrates that content for navigation, search and form interactions.

## Content and branding

- `src/data/site.js`: service copy, resource guides, route inventory and page metadata.
- `src/data/industryServices.js`: existing industry scopes; public views omit internal budget/rating fields.
- `src/App.jsx`: shared layout and page views.
- `src/index.css`: responsive visual system and reduced-motion support.
- `src/data/metadata.js`: Organization, WebSite, WebPage, Service, Article and breadcrumb data.
- `public/favicon.svg`, `public/logo.svg`: vector brand assets.
- `public/social-card.svg` and `.png`: editable source and social sharing image.

The live domain remains `https://fluxiqdata.com`, as configured in the original repository. Update `SITE` and `public/robots.txt` if that domain changes. The sitemap in `dist/` is generated from the route inventory on every build.

Example workflows and illustrative dataset rows are labelled as examples. Do not publish client names, testimonials or numerical performance claims without supporting evidence and permission.

## Contact delivery

The form POSTs to the existing `/api/contact` Vercel function. Success is shown only when the API confirms `{ "ok": true }`. It includes a honeypot, an in-flight state, a timeout, accessible error feedback and an email fallback.

Configure these server-side variables in the deployment environment:

- `ZOHO_SMTP_USER`
- `ZOHO_SMTP_PASS`
- `CONTACT_TO_EMAIL` (defaults to the SMTP user)
- `ZOHO_SMTP_HOST` (defaults to `smtp.zoho.in`)
- `ZOHO_SMTP_PORT` (defaults to `465`)

Never expose SMTP credentials through `VITE_*` variables. The existing API rate limiter is in-memory and therefore best-effort across serverless instances. For higher traffic, use a persistent limiter or provider-level bot controls.

A build does not verify mailbox configuration or email delivery. Send one authorized end-to-end enquiry on the deployed environment to confirm delivery.

## Deployment and SEO

Vercel serves the pre-rendered `.html` pages through `cleanUrls`; there is intentionally no catch-all rewrite to the homepage. Unknown paths use `404.html`, rather than returning the homepage with a 200 response. Old `.html` URLs are handled by Vercel clean URLs; `/index.html` redirects to `/`. Existing industry service paths remain intact.

The bundled legacy `monoline-full` template is omitted from deployment output. Old unused components and source files remain available in the repository for reference but are not imported by the redesigned application.

After deployment:

1. Confirm that `fluxiqdata.com` is the intended production domain and redirects resolve to it.
2. Verify the domain in Google Search Console and submit `/sitemap.xml`.
3. Inspect representative service URLs and their rendered content in Search Console.
4. Validate the contact endpoint with the configured mailbox.
5. Add real, approved project evidence as it becomes available; maintain useful guides and monitor search queries.

These changes improve crawlability, content structure and the user experience. Rankings still depend on relevance, competition, reputation and ongoing content; no position is guaranteed.
