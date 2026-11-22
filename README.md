# Bellaquatro — concept site

A portfolio build of a showroom website for premium architectural surface materials (Polyrock, Textured Paper, HPL Bendable and more), based on an Adobe XD design. Products and projects are managed in **Sanity**. The site is a **Next.js static export** hosted on **Cloudflare Pages**.

> Concept project. The company details, figures and projects are sample data, and all photos are free Unsplash images.

## Structure

```
web/      Next.js 15 (App Router, static export) + Tailwind CSS 4
studio/   Sanity Studio 3: schemas, desk structure, seed data
```

## Run locally

```bash
cd web
npm install
npm run dev          # http://localhost:3000
```

Without `NEXT_PUBLIC_SANITY_PROJECT_ID`, the site reads the local seed (`studio/seed/content.json`), so it works before Sanity is set up.

## Connect Sanity

```bash
cd studio
npm install
npx sanity login
npx sanity init --env          # creates a project, writes SANITY_STUDIO_PROJECT_ID to .env
npm run seed                   # builds seed/data.ndjson and imports it into the "production" dataset
npm run dev                    # Studio at http://localhost:3333
npm run deploy                 # hosts the Studio at https://<name>.sanity.studio
```

Then create `web/.env.local` from `web/.env.example` with the same project ID.

### Content model

| Type | Notes |
| --- | --- |
| Product | category, type (A/B/C), gallery, fixed spec fields, `new`, `Designer's Pick`, related products |
| Product category | Polyrock, Textured Paper, HPL Bendable, Easy Roster, Glazier Box, Natura Rock, Flexo Rock |
| Project | location, date, status, project types, stats, gallery, products used, `Show on Home` |
| Project location | used by the project filter and sidebar |
| Partner | logo slider on Home |
| Home / Projects / About / Contact page | one document per page (singletons) |
| Site settings | WhatsApp number and order template, address, hours, socials, CTA, SEO |

Product ↔ project links are two-way: a project's "What We're Using" lists products, and each product page lists the projects that reference it.

## Deploy (Cloudflare Pages)

| Setting | Value |
| --- | --- |
| Root directory | `web` |
| Build command | `npm run build` |
| Output directory | `out` |
| Env vars | `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET=production`, `NEXT_PUBLIC_SITE_URL=https://<project>.pages.dev`, `NODE_VERSION=20` |

To rebuild on publish, create a **Deploy hook** in Cloudflare Pages and add it as a **Sanity webhook** (Manage → API → Webhooks, trigger on create/update/delete). Also add the Pages domain to Sanity's CORS origins.

## Features

- Catalog with category tiles, sidebar navigation, search, filter and sort popups (state kept in the URL)
- Product detail with gallery lightbox, spec table, and two WhatsApp order buttons with pre-filled messages
- Project portfolio with hero slider, location and status filters, stats panel, and product links
- Demo contact form with validation (sends nothing)
