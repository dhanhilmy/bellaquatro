# Bellaquattro — concept site

A portfolio build of a showroom website for premium architectural surface materials (Polyrock, Textured Paper, HPL Bendable and more), based on an Adobe XD design by Gerdy Ade Irfandi. Products and projects are managed in **Sanity**. The site is a **Next.js static export** served as static assets on **Cloudflare Workers**.

- Live site: https://bellaquatro.dhanhilmy.workers.dev
- Sanity Studio: https://bellaquatro.sanity.studio (login required)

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

Without `NEXT_PUBLIC_SANITY_PROJECT_ID`, the site reads the local seed (`studio/seed/content.json`). To build against the live content instead, create `web/.env.local` from `web/.env.example` and set `NEXT_PUBLIC_SANITY_PROJECT_ID=w6gdd0ds`.

`npm run build` first runs a `prebuild` script that clears `.next/cache/fetch-cache`. Next.js caches the Sanity responses there, and the cache survives between builds, so without this a rebuild would reuse old content.

## Sanity

The project ID (`w6gdd0ds`) and the Studio hostname are set in `studio/sanity.cli.ts` and `studio/sanity.config.ts`. A project ID is not a secret, and the `production` dataset is public (read-only for visitors).

```bash
cd studio
npm install
npx sanity login --provider google   # or github; the interactive menu needs a real terminal
npm run dev                          # Studio at http://localhost:3333
npm run deploy                       # https://bellaquatro.sanity.studio
npm run seed                         # rebuild seed/data.ndjson and import it into "production"
```

`npm run seed` replaces documents with the same IDs, so it overwrites edits made in the Studio. Use it only to reset the content.

Seed document IDs use dashes (`product-polyrock-a`). Sanity treats an ID with a dot (`product.polyrock-a`) as a path, and such documents are not readable on a public dataset without a token.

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

## Deploy (Cloudflare Workers)

The site is deployed by Workers Builds, which is connected to this GitHub repo. Every push to `main` triggers a build.

| Setting (Worker → Settings → Builds) | Value |
| --- | --- |
| Root directory | `web` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Build variables | `NODE_VERSION=22`, `NEXT_PUBLIC_SANITY_PROJECT_ID=w6gdd0ds`, `NEXT_PUBLIC_SANITY_DATASET=production`, `NEXT_PUBLIC_SITE_URL=https://bellaquatro.dhanhilmy.workers.dev` |

`web/wrangler.jsonc` tells Wrangler to upload `out/` as static assets and to serve `out/404.html` for unknown URLs. Without this file, `wrangler deploy` detects Next.js, tries to set up OpenNext (server rendering), and fails, because this site is a static export.

`NEXT_PUBLIC_*` values are baked into the HTML at build time. After changing one, rebuild.

**Rebuild on publish:** a Cloudflare **Deploy Hook** (Settings → Builds → Deploy Hooks, branch `main`) is registered as a **Sanity webhook** (sanity.io/manage → project → API → Webhooks). It is set to dataset `production`, triggers on create, update and delete, has drafts **off** and uses `POST`. Publishing in the Studio updates the live site in about two minutes. Each publish of each document triggers one build. Check deliveries with `npx sanity hook logs "Bellaquatro Publish"`.

Some Indonesian ISPs' DNS servers redirect `*.workers.dev`. If the site does not open, try mobile data or Chrome's secure DNS (1.1.1.1). A custom domain avoids the issue.

## Features

- Catalog with category tiles, sidebar navigation, search, filter and sort popups (state kept in the URL)
- Product detail with gallery lightbox, spec table, and two WhatsApp order buttons with pre-filled messages
- Project portfolio with hero slider, location and status filters, stats panel, and product links
- Demo contact form with validation (sends nothing)
