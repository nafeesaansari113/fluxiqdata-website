# FluxIQ Data — Website

Premium, modern SaaS-style marketing site for FluxIQ Data, an AI & Data Automation agency.

## Tech Stack
- React 19 + Vite
- Tailwind CSS v4
- Framer Motion
- React Router
- Lucide Icons + React Icons

## Getting Started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Project Structure

```
src/
  components/   Reusable UI (Navbar, Footer, cards, buttons, animated background...)
  pages/        Home, About, Services, Projects, Contact
  data/         Content for services, projects, tech stack, testimonials, stats
  hooks/        useCountUp animated counter hook
  index.css     Tailwind v4 theme tokens + global styles
```

## Editing Content
- Company services: `src/data/services.js`
- Portfolio projects: `src/data/projects.js`
- Tech stack badges: `src/data/techStack.js`
- Testimonials: `src/data/testimonials.js`
- Contact details (email/phone) live in `src/components/Footer.jsx` and `src/pages/Contact.jsx`

## Contact Form
The form in `src/pages/Contact.jsx` currently simulates a submission. Wire it up to a real
endpoint (Formspree, an n8n webhook, or your own API route) inside the `handleSubmit` function.

## Deployment
The site is a static build (`npm run build` → `dist/`) and deploys as-is to Vercel, Netlify,
Cloudflare Pages, or any static host. For client-side routing to work on a static host,
make sure unknown routes fall back to `index.html` (Vercel/Netlify do this automatically for SPAs
with a rewrite rule; see `vercel.json` / `netlify.toml` if you add one).

## SEO
Meta tags, Open Graph, Twitter cards, canonical URLs, `robots.txt`, and `sitemap.xml` are
already configured for `fluxiqdata.com`. Update the domain if it changes.
