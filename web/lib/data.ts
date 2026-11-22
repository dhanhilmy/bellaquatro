// Data access used by every page at build time.
// If NEXT_PUBLIC_SANITY_PROJECT_ID is set, data comes from Sanity; otherwise from the local seed
// (studio/seed/content.json), so the site can be built and previewed before Sanity is connected.
import {cache} from 'react'
import fs from 'node:fs'
import path from 'node:path'
import {createClient} from '@sanity/client'
import * as Q from './queries'
import type {
  AboutPage,
  Category,
  ContactPage,
  HomePage,
  Location,
  Partner,
  Product,
  ProductCard,
  Project,
  ProjectsPage,
  Settings,
} from './types'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const usingSanity = Boolean(projectId)

const client = projectId
  ? createClient({projectId, dataset, apiVersion: '2025-01-01', useCdn: false, perspective: 'published'})
  : null

type Local = {
  settings: Settings
  categories: Category[]
  products: Product[]
  locations: Location[]
  projects: Project[]
  partners: Partner[]
  homePage: HomePage
  projectsPage: ProjectsPage
  aboutPage: AboutPage
  contactPage: ContactPage
}

const local = cache((): Local => {
  const file = path.join(process.cwd(), '..', 'studio', 'seed', 'content.json')
  return JSON.parse(fs.readFileSync(file, 'utf8'))
})

// Next.js caches these responses in .next/cache/fetch-cache. The `prebuild` script in
// package.json clears that folder so every build reads fresh content from Sanity.
const fetchOr = async <K extends keyof Local>(query: string, key: K): Promise<Local[K]> =>
  client ? client.fetch<Local[K]>(query) : local()[key]

export const getSettings = cache(() => fetchOr(Q.settingsQuery, 'settings'))
export const getCategories = cache(() => fetchOr(Q.categoriesQuery, 'categories'))
export const getProducts = cache(() => fetchOr(Q.productsQuery, 'products'))
export const getLocations = cache(() => fetchOr(Q.locationsQuery, 'locations'))
export const getProjects = cache(() => fetchOr(Q.projectsQuery, 'projects'))
export const getPartners = cache(() => fetchOr(Q.partnersQuery, 'partners'))
export const getHomePage = cache(() => fetchOr(Q.homePageQuery, 'homePage'))
export const getProjectsPage = cache(() => fetchOr(Q.projectsPageQuery, 'projectsPage'))
export const getAboutPage = cache(() => fetchOr(Q.aboutPageQuery, 'aboutPage'))
export const getContactPage = cache(() => fetchOr(Q.contactPageQuery, 'contactPage'))

export const toCard = (p: Product): ProductCard => ({
  slug: p.slug,
  name: p.name,
  typeLabel: p.typeLabel,
  category: p.category,
  image: p.gallery?.[0] ?? p.image,
  isNew: p.isNew,
  order: p.order,
})

export const getProductCards = cache(async () => (await getProducts()).map(toCard))

export const getProduct = async (category: string, slug: string) =>
  (await getProducts()).find((p) => p.slug === slug && p.category.slug === category)

export const getProject = async (slug: string) => (await getProjects()).find((p) => p.slug === slug)
