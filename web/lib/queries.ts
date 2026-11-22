// GROQ projections return the same shapes as lib/types.ts
const img = `{"url": asset->url, alt}`
const card = `{"slug": slug.current, name, typeLabel, "category": category->{"slug": slug.current, name}, "image": gallery[0]${img}, isNew, order}`

export const settingsQuery = `*[_id == "siteSettings"][0]{siteName, tagline, ctaTitle, ctaButton, copyright, whatsappNumber, whatsappTemplate, whatsappGeneral, address, openingHours[]{days, time}, email, instagram, mapsUrl, mapsEmbedUrl, footerNote, seo}`

export const categoriesQuery = `*[_type == "category"] | order(order asc){"slug": slug.current, name, description, "coverImage": coverImage${img}, order}`

export const productCardsQuery = `*[_type == "product"] | order(order asc)${card}`

export const productsQuery = `*[_type == "product"] | order(order asc){
  ...${card},
  description,
  "gallery": gallery[]${img},
  specs,
  isDesignersPick,
  "relatedProducts": relatedProducts[]->${card},
  "projects": *[_type == "project" && references(^._id)] | order(date desc){"slug": slug.current, name, "location": location->name, "image": gallery[0]${img}}
}`

export const locationsQuery = `*[_type == "location"] | order(order asc){"slug": slug.current, name, order}`

export const projectsQuery = `*[_type == "project"] | order(date desc){
  "slug": slug.current, name, "location": location->{"slug": slug.current, name}, date, status, projectTypes,
  workingArea, areasCovered, workingHours, description, "gallery": gallery[]${img},
  "productsUsed": productsUsed[]->${card}, showOnHome, order
}`

export const partnersQuery = `*[_type == "partner"] | order(order asc){name, url, "logo": logo${img}}`

export const homePageQuery = `*[_id == "homePage"][0]{..., "heroImage": heroImage${img}}`

export const projectsPageQuery = `*[_id == "projectsPage"][0]{title, text}`

export const aboutPageQuery = `*[_id == "aboutPage"][0]{..., "heroImage": heroImage${img}, "featureImage": featureImage${img}, "services": services[]{title, text, "image": image${img}}}`

export const contactPageQuery = `*[_id == "contactPage"][0]{..., "image": image${img}}`
