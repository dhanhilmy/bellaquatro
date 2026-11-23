// Builds:
//   seed/data.ndjson      -> `sanity dataset import` (npm run seed)
//   seed/content.json     -> local-data mode for the web app (same shape as the GROQ query results)
//   seed/logos/*.svg      -> fictional partner logos (also copied to web/public/partners)
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import * as C from './content.mjs'

const dir = path.dirname(fileURLToPath(import.meta.url))
const webPublic = path.resolve(dir, '../../web/public/partners')
fs.mkdirSync(path.join(dir, 'logos'), {recursive: true})
fs.mkdirSync(webPublic, {recursive: true})

let k = 0
const key = () => `k${(k++).toString(36).padStart(6, '0')}`
const blocks = (paras) =>
  paras.map((text) => ({
    _type: 'block',
    _key: key(),
    style: 'normal',
    markDefs: [],
    children: [{_type: 'span', _key: key(), text, marks: []}],
  }))

// ---------- partner logos ----------
const xml = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const logoSvg = (name, i) => {
  const shapes = [
    '<circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" stroke-width="4"/>',
    '<rect x="10" y="10" width="28" height="28" fill="none" stroke="currentColor" stroke-width="4"/>',
    '<path d="M8 38 L24 10 L40 38 Z" fill="none" stroke="currentColor" stroke-width="4"/>',
    '<path d="M10 24h28M24 10v28" stroke="currentColor" stroke-width="4"/>',
    '<circle cx="18" cy="24" r="9" fill="currentColor"/><circle cx="32" cy="24" r="9" fill="none" stroke="currentColor" stroke-width="3"/>',
    '<path d="M10 34 Q24 4 38 34" fill="none" stroke="currentColor" stroke-width="4"/>',
  ]
  const w = 60 + name.length * 13
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="48" viewBox="0 0 ${w} 48" color="#313325">${
    shapes[i % shapes.length]
  }<text x="54" y="31" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="20" font-weight="700" fill="currentColor">${xml(name)}</text></svg>`
}
for (const [i, p] of C.partners.entries()) {
  const svg = logoSvg(p.name, i)
  fs.writeFileSync(path.join(dir, 'logos', `${p.slug}.svg`), svg)
  fs.writeFileSync(path.join(webPublic, `${p.slug}.svg`), svg)
}

// ---------- local content.json (query-result shape) ----------
const catBySlug = Object.fromEntries(C.categories.map((c) => [c.slug, c]))
const locBySlug = Object.fromEntries(C.locations.map((l) => [l.slug, l]))
const prodBySlug = Object.fromEntries(C.products.map((p) => [p.slug, p]))
const catRef = (slug) => ({slug, name: catBySlug[slug].name})
const productCard = (p) => ({
  slug: p.slug,
  name: p.name,
  typeLabel: p.typeLabel,
  category: catRef(p.category),
  image: p.gallery[0],
  isNew: p.isNew,
  order: p.order,
})

const local = {
  settings: C.settings,
  categories: C.categories.map((c, i) => ({slug: c.slug, name: c.name, description: c.description, coverImage: c.cover, order: i})),
  products: C.products.map((p) => ({
    ...p,
    category: catRef(p.category),
    description: blocks(p.description),
    relatedProducts: p.relatedProducts.map((s) => productCard(prodBySlug[s])),
    projects: C.projects
      .filter((pr) => pr.productsUsed.includes(p.slug))
      .map((pr) => ({slug: pr.slug, name: pr.name, location: locBySlug[pr.location].name, image: pr.gallery[0]})),
  })),
  locations: C.locations,
  projects: C.projects.map((p) => ({
    ...p,
    location: {slug: p.location, name: locBySlug[p.location].name},
    description: blocks(p.description),
    productsUsed: p.productsUsed.map((s) => productCard(prodBySlug[s])),
  })),
  partners: C.partners.map((p) => ({name: p.name, url: p.url, logo: {url: `/partners/${p.slug}.svg`, alt: p.name}})),
  homePage: C.homePage,
  projectsPage: C.projectsPage,
  aboutPage: C.aboutPage,
  contactPage: C.contactPage,
}
fs.writeFileSync(path.join(dir, 'content.json'), JSON.stringify(local, null, 2))

// ---------- Sanity NDJSON ----------
const asset = (image) =>
  image && {
    _type: 'imageWithAlt',
    alt: image.alt,
    _sanityAsset: `image@${image.url.startsWith('http') ? `${image.url}?w=2000&q=85&fm=jpg` : image.url}`,
  }
const fileAsset = (url) => url && {_type: 'file', _sanityAsset: `file@${url}`}
const withKey = (o) => ({_key: key(), ...o})
const ref = (id) => ({_type: 'reference', _ref: id})
const refK = (id) => ({_key: key(), ...ref(id)})
const slug = (current) => ({_type: 'slug', current})

const docs = []
for (const [i, c] of C.categories.entries()) {
  docs.push({_id: `category-${c.slug}`, _type: 'category', name: c.name, slug: slug(c.slug), description: c.description, coverImage: asset(c.cover), order: i})
}
for (const p of C.products) {
  docs.push({
    _id: `product-${p.slug}`,
    _type: 'product',
    name: p.name,
    slug: slug(p.slug),
    category: ref(`category-${p.category}`),
    typeLabel: p.typeLabel,
    description: blocks(p.description),
    gallery: p.gallery.map((g) => withKey(asset(g))),
    specs: p.specs,
    isNew: p.isNew,
    isDesignersPick: p.isDesignersPick,
    relatedProducts: p.relatedProducts.map((s) => refK(`product-${s}`)),
    order: p.order,
  })
}
for (const l of C.locations) {
  docs.push({_id: `location-${l.slug}`, _type: 'location', name: l.name, slug: slug(l.slug), order: l.order})
}
for (const p of C.projects) {
  docs.push({
    _id: `project-${p.slug}`,
    _type: 'project',
    name: p.name,
    slug: slug(p.slug),
    location: ref(`location-${p.location}`),
    date: p.date,
    status: p.status,
    projectTypes: p.projectTypes,
    workingArea: p.workingArea,
    areasCovered: p.areasCovered,
    workingHours: p.workingHours,
    description: blocks(p.description),
    gallery: p.gallery.map((g) => withKey(asset(g))),
    productsUsed: p.productsUsed.map((s) => refK(`product-${s}`)),
    showOnHome: p.showOnHome,
    order: p.order,
  })
}
for (const p of C.partners) {
  docs.push({
    _id: `partner-${p.slug}`,
    _type: 'partner',
    name: p.name,
    url: p.url,
    order: p.order,
    logo: {_type: 'image', _sanityAsset: `image@file://${path.join(dir, 'logos', `${p.slug}.svg`)}`},
  })
}
const H = C.homePage
docs.push({_id: 'homePage', _type: 'homePage', ...H, heroImage: asset(H.heroImage), heroVideo: fileAsset(H.heroVideo), heroMusic: fileAsset(H.heroMusic)})
docs.push({_id: 'projectsPage', _type: 'projectsPage', ...C.projectsPage})
const A = C.aboutPage
docs.push({
  _id: 'aboutPage',
  _type: 'aboutPage',
  ...A,
  heroImage: asset(A.heroImage),
  featureImage: asset(A.featureImage),
  stats: A.stats.map((s) => withKey({_type: 'stat', ...s})),
  reasons: A.reasons.map((r) => withKey({_type: 'reason', ...r})),
  services: A.services.map((r) => withKey({_type: 'service', ...r, image: asset(r.image)})),
})
docs.push({_id: 'contactPage', _type: 'contactPage', ...C.contactPage, image: asset(C.contactPage.image)})
docs.push({
  _id: 'siteSettings',
  _type: 'siteSettings',
  ...C.settings,
  openingHours: C.settings.openingHours.map((h) => withKey({_type: 'hours', ...h})),
})

fs.writeFileSync(path.join(dir, 'data.ndjson'), docs.map((d) => JSON.stringify(d)).join('\n') + '\n')
console.log(`Wrote ${docs.length} documents to seed/data.ndjson, content.json and ${C.partners.length} partner logos.`)
