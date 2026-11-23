import type {PortableTextBlock} from '@portabletext/react'

// Sanity images also carry their asset id and the editor's crop and hotspot, which lib/image.ts uses
// to frame the image around the hotspot. Local seed images (Unsplash) only have url and alt.
export type Img = {
  url: string
  alt?: string
  assetId?: string
  crop?: {top: number; bottom: number; left: number; right: number}
  hotspot?: {x: number; y: number; width: number; height: number}
}

export type Seo = {title?: string; description?: string; image?: Img}

export type Settings = {
  siteName: string
  tagline?: string
  ctaTitle?: string
  ctaButton?: string
  copyright?: string
  whatsappNumber: string
  whatsappTemplate: string
  whatsappGeneral: string
  address: string
  openingHours: {days: string; time: string}[]
  email: string
  instagram: string
  mapsUrl: string
  mapsEmbedUrl?: string
  footerNote: string
  seo?: Seo
}

export type Category = {slug: string; name: string; description?: string; coverImage?: Img; order: number}

export type ProductCard = {
  slug: string
  name: string
  typeLabel?: string
  category: {slug: string; name: string}
  image?: Img
  isNew?: boolean
  order: number
}

export type Specs = Partial<
  Record<'materials' | 'color' | 'weight' | 'type' | 'installation' | 'thickness' | 'finishing', string>
>

export type ProjectCard = {slug: string; name: string; location: string; image?: Img}

export type Product = ProductCard & {
  description?: PortableTextBlock[]
  gallery: Img[]
  specs?: Specs
  isDesignersPick?: boolean
  relatedProducts: ProductCard[]
  projects: ProjectCard[]
}

export type Location = {slug: string; name: string; order: number}

export type Project = {
  slug: string
  name: string
  location: {slug: string; name: string}
  date?: string
  status: 'ongoing' | 'finished'
  projectTypes?: string[]
  workingArea?: number
  areasCovered?: number
  workingHours?: number
  description?: PortableTextBlock[]
  gallery: Img[]
  productsUsed: ProductCard[]
  showOnHome?: boolean
  order: number
}

export type HomePage = {
  heroTitle?: string
  heroImage?: Img
  heroButtonLabel?: string
  heroButtonLink?: string
  heroVideo?: string | null // file URL
  heroMusic?: string | null // file URL
  projectsTitle?: string
  projectsText?: string
  partnersTitle?: string
  whatsNewTitle?: string
  whatsNewText?: string
  designersPickTitle?: string
  designersPickText?: string
  seo?: Seo
}

export type ProjectsPage = {title?: string; text?: string; seo?: Seo}

export type AboutPage = {
  heroTitle?: string
  heroText?: string
  heroImage?: Img
  stats: {value: string; label: string}[]
  featureImage?: Img
  reasonsTitle?: string
  reasonsText?: string
  reasons: {title: string; text: string}[]
  serviceTitle?: string
  serviceText?: string
  services: {title: string; text: string; image?: Img}[]
  seo?: Seo
}

export type ContactPage = {mapTitle?: string; title?: string; intro?: string; image?: Img; successMessage?: string; seo?: Seo}

export type Partner = {name: string; url?: string; logo: Img}
