// GROQ projections return the same shapes as lib/types.ts.
// Sanity returns null (not []) for an empty or missing array, and a reference to a deleted or unpublished
// document dereferences to null. `list()` turns both into a clean array, so components can call .map/.length
// safely and a half-filled document in the Studio can't break the build.
const list = (expr: string) => `coalesce(${expr}, [])[defined(@)]`
const refs = (expr: string) => `coalesce(${expr}, [])[defined(slug)]`
const img = `{"url": asset->url, alt, "assetId": asset->_id, crop, hotspot}`
const seo = `"seo": seo{title, description, "image": image${img}}`
const card = `{"slug": slug.current, name, typeLabel, "category": category->{"slug": slug.current, name}, "image": gallery[0]${img}, isNew, order}`

export const settingsQuery = `*[_id == "siteSettings"][0]{"siteName": coalesce(siteName, "Bellaquattro"), tagline, ctaTitle, ctaButton, copyright, "whatsappNumber": coalesce(whatsappNumber, ""), whatsappTemplate, whatsappGeneral, address, "openingHours": ${list("openingHours[]{days, time}")}, email, instagram, mapsUrl, mapsEmbedUrl, footerNote, ${seo}}`

export const categoriesQuery = `*[_type == "category"] | order(order asc){"slug": slug.current, name, description, "coverImage": coverImage${img}, order}`

export const productCardsQuery = `*[_type == "product"] | order(order asc)${card}`

export const productsQuery = `*[_type == "product"] | order(order asc){
  ...${card},
  description,
  "gallery": ${list(`gallery[]${img}`)},
  specs,
  isDesignersPick,
  "relatedProducts": ${refs(`relatedProducts[]->${card}`)},
  "projects": *[_type == "project" && references(^._id)] | order(date desc){"slug": slug.current, name, "location": location->name, "image": gallery[0]${img}}
}`

export const locationsQuery = `*[_type == "location"] | order(order asc){"slug": slug.current, name, order}`

export const projectsQuery = `*[_type == "project"] | order(date desc){
  "slug": slug.current, name, "location": location->{"slug": slug.current, name}, date, status, "projectTypes": ${list('projectTypes')},
  workingArea, areasCovered, workingHours, description, "gallery": ${list(`gallery[]${img}`)},
  "productsUsed": ${refs(`productsUsed[]->${card}`)}, showOnHome, order
}`

export const partnersQuery = `*[_type == "partner"] | order(order asc){name, url, "logo": logo${img}}`

export const homePageQuery = `*[_id == "homePage"][0]{..., "heroImage": heroImage${img}, "heroVideo": heroVideo.asset->url, "heroMusic": heroMusic.asset->url, ${seo}}`

export const projectsPageQuery = `*[_id == "projectsPage"][0]{title, text, ${seo}}`

export const aboutPageQuery = `*[_id == "aboutPage"][0]{..., "heroImage": heroImage${img}, "featureImage": featureImage${img}, "stats": ${list('stats')}, "reasons": ${list('reasons')}, "services": ${list(`services[]{title, text, "image": image${img}}`)}, ${seo}}`

export const contactPageQuery = `*[_id == "contactPage"][0]{..., "image": image${img}, ${seo}}`
